"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import LazyVideo from "./LazyVideo";
import type { ReelTile } from "./ReelCarousel";
import { useReelPlayer, type PlayableReel } from "./ReelPlayer";

function fileName(label: string, video: boolean) {
  const base = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 14)
    .replace(/-$/, "");
  return `${base}.${video ? "mov" : "stl"}`;
}

/** Phone-sized "app window" used in the drifting strip on phones and tablets. */
function Window({
  tile,
  className,
  priority,
  delay = 0,
  onPlay,
}: {
  tile: ReelTile;
  className?: string;
  priority?: boolean;
  /** Offsets the print timelapse so the windows don't all print in sync. */
  delay?: number;
  onPlay: (reel: PlayableReel) => void;
}) {
  return (
    <Link
      href={tile.href}
      onClick={(e) => {
        if (tile.play) {
          e.preventDefault();
          onPlay(tile.play);
        }
      }}
      aria-label={tile.label}
      className={cn("group block", className)}
    >
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_18px_40px_-18px_rgb(var(--foreground)/0.35)] transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-2/60 px-2.5 py-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative aspect-[4/5] bg-surface-2">
          {tile.video ? (
            <LazyVideo src={tile.video} poster={tile.image} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            // No clip yet: play a CSS "print timelapse" of the product photo instead.
            <>
              <div className="animate-timelapse absolute inset-0" style={{ animationDelay: `${delay}s` }}>
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  priority={priority}
                  sizes="208px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span
                className="animate-timelapse-nozzle absolute inset-x-0 h-[3px] -translate-y-1/2 bg-primary shadow-[0_0_12px_2px_rgb(var(--primary)/0.7)]"
                style={{ animationDelay: `${delay}s` }}
                aria-hidden
              />
            </>
          )}
        </div>
      </div>
      <p className="mt-2 truncate text-center font-mono text-[11px] text-muted-foreground">
        {fileName(tile.label, Boolean(tile.video))}
      </p>
    </Link>
  );
}

/** Phones & tablets: a gently drifting strip of windows; tapping one plays the full reel. */
export default function ReelStrip({ tiles }: { tiles: ReelTile[] }) {
  const { open, player } = useReelPlayer();

  return (
    <div className="relative pb-8 lg:hidden">
      <div className="animate-marquee flex w-max gap-4 px-2 [animation-duration:45s]">
        {[...tiles, ...tiles].map((t, i) => (
          <Window
            key={`${t.key}-${i}`}
            tile={t}
            priority={i < 2}
            delay={-i * 1.3}
            onPlay={open}
            className={cn("w-36 shrink-0 sm:w-44", i % 2 ? "rotate-2" : "-rotate-2")}
          />
        ))}
      </div>
      {player}
    </div>
  );
}
