"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n/LanguageProvider";

import { useReelPlayer, type PlayableReel } from "./ReelPlayer";

export type ReelTile = {
  key: string;
  href: string;
  label: string;
  image: string;
  video?: string;
  /** Full reel to play on-site when the tile is clicked (instead of following `href`). */
  play?: PlayableReel;
};

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** How long the leading clip stays in focus before the carousel moves on. */
const AUTO_MS = 4500;
/** The clips waiting to the right are this much smaller than the leading one. */
const REST_SCALE = 0.78;
/** Space between cards, as a fraction of the leading card's width. */
const GAP = 0.05;
/** Cards from this position on sit past the page edge, where the loop can wrap out of sight. */
const VISIBLE = 4;

/** Left edge and size of a card, `p` steps from the lead. Positions are in card widths. */
function place(p: number) {
  const t = Math.min(Math.max(p, 0), 1);
  return {
    x: p <= 1 ? p * (1 + GAP) : 1 + GAP + (p - 1) * (REST_SCALE + GAP),
    scale: 1 - t * (1 - REST_SCALE),
  };
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

function canAutoplayVideo() {
  const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  return !(
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    net?.saveData ||
    /(^|-)2g$/.test(net?.effectiveType ?? "")
  );
}

/** A clip that only downloads and plays while its card is the one in focus. */
function CardVideo({ src, poster, play }: { src: string; poster: string; play: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!play) {
      el.pause();
      return;
    }
    if (!canAutoplayVideo()) return;
    // Autoplay policies require the muted *property*, which React doesn't always set.
    el.muted = true;
    if (!el.getAttribute("src")) el.src = src;
    el.play().catch(() => {});
  }, [play, src]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      // Media extensions stamp their own data-* attributes on <video> before hydration.
      suppressHydrationWarning
    />
  );
}

/**
 * Desktop hero filmstrip: the leading clip is large and plays, the next ones
 * wait smaller to its right. Auto-advances, and can be paused, dragged, swiped,
 * clicked or driven with the arrow keys. Rests on hover, while dragging and off-screen.
 */
export default function ReelCarousel({ tiles }: { tiles: ReelTile[] }) {
  const t = useT();
  const { open, player, isOpen: playerOpen } = useReelPlayer();
  // Repeat the list so there are always hidden cards either side for the loop to wrap through.
  const cards = useMemo(() => {
    let out = tiles;
    while (out.length > 0 && out.length < 8) out = [...out, ...tiles];
    return out;
  }, [tiles]);
  const n = cards.length;
  const count = tiles.length;

  const [active, setActive] = useState(0);
  /** Live drag distance, in card steps. */
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; step: number; id: number } | null>(null);
  /** Set once a press turns into a drag, so the click that follows doesn't open a link. */
  const moved = useRef(false);

  const go = (delta: number) => setActive((a) => mod(a + delta, n));

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || hovered || dragging || playerOpen || n < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => mod(a + 1, n)), AUTO_MS);
    return () => clearTimeout(id);
  }, [active, inView, paused, hovered, dragging, playerOpen, n]);

  if (n === 0) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    gesture.current = { x: e.clientX, step: (cardRef.current?.offsetWidth ?? 400) * (1 + GAP), id: e.pointerId };
    moved.current = false;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!moved.current) {
      if (Math.abs(dx) < 6) return;
      // Only capture once it's clearly a drag, so plain clicks still reach the links.
      moved.current = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(dx / g.step);
  };

  const endGesture = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (!moved.current) return;
    // Snap to the nearest card; a short flick still moves by one.
    let steps = Math.round(-drag);
    if (steps === 0 && Math.abs(drag) > 0.12) steps = drag < 0 ? 1 : -1;
    go(steps);
    setDrag(0);
    setDragging(false);
  };

  const goToTile = (tile: number) =>
    setActive((a) => {
      let k = mod(tile - mod(a, count), count);
      if (k > count / 2) k -= count;
      return mod(a + k, n);
    });

  const activeTile = mod(active, count);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("hero.carousel")}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // Keyboard users get the same pause as a mouse hover.
      onFocus={(e) => e.target.matches(":focus-visible") && setHovered(true)}
      onBlur={() => setHovered(false)}
      className="rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-foreground"
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = false;
          }
        }}
        className={cn(
          "relative h-[calc(var(--card)*1.25)] touch-pan-y overflow-hidden select-none [--card:clamp(19rem,29vw,27.5rem)]",
          dragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {cards.map((tile, i) => {
          let offset = mod(i - active, n);
          if (offset > n / 2) offset -= n;
          const p = offset + drag;
          const focused = offset === 0;
          const hidden = p <= -1 || p >= VISIBLE;
          const { x, scale } = place(p);

          return (
            <div
              key={`${tile.key}-${i}`}
              ref={focused ? cardRef : undefined}
              aria-hidden={!focused}
              className={cn(
                "absolute bottom-0 left-0 w-[var(--card)] origin-bottom-left",
                !dragging && "transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
                hidden && "pointer-events-none"
              )}
              style={{
                transform: `translateX(${x * 100}%) scale(${scale})`,
                opacity: hidden ? 0 : p < 0 ? 1 + p : 1,
              }}
            >
              <Link
                href={tile.href}
                draggable={false}
                tabIndex={focused ? 0 : -1}
                onClick={(e) => {
                  // A waiting card moves into the lead first; the leading one opens.
                  if (!focused) {
                    e.preventDefault();
                    go(offset);
                  } else if (tile.play) {
                    e.preventDefault();
                    open(tile.play);
                  }
                }}
                className="block"
                aria-label={tile.label}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-2">
                  {tile.video ? (
                    <CardVideo
                      src={tile.video}
                      poster={tile.image}
                      play={focused && inView && !paused && !playerOpen}
                    />
                  ) : (
                    <Image
                      src={tile.image}
                      alt=""
                      fill
                      sizes="440px"
                      draggable={false}
                      loading={i < 3 ? "eager" : "lazy"}
                      className="object-cover"
                    />
                  )}
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-6 pr-8 xl:pr-16">
        <p className="min-w-44 font-display text-xl" aria-live={paused ? "polite" : "off"}>
          {cards[active]?.label}
        </p>
        {n > 1 && (
          <>
            <div className="flex">
              {tiles.map((tile, i) => (
                <button
                  key={tile.key}
                  type="button"
                  onClick={() => goToTile(i)}
                  aria-label={`Show ${tile.label}`}
                  aria-current={i === activeTile}
                  className="group flex h-8 w-8 cursor-pointer items-center px-0.5"
                >
                  <span
                    className={cn(
                      "block h-0.5 w-full transition-colors duration-300",
                      i === activeTile ? "bg-primary" : "bg-foreground/20 group-hover:bg-foreground/50"
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {[
                { label: "Previous clip", icon: ArrowLeft, onClick: () => go(-1) },
                {
                  label: paused ? "Play clips" : "Pause clips",
                  icon: paused ? Play : Pause,
                  onClick: () => setPaused((v) => !v),
                },
                { label: "Next clip", icon: ArrowRight, onClick: () => go(1) },
              ].map(({ label, icon: Icon, onClick }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  aria-label={label}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-surface-2"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      {player}
    </div>
  );
}
