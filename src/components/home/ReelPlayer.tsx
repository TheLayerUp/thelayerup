"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import { useT } from "@/i18n/LanguageProvider";

export type PlayableReel = {
  src: string;
  poster: string;
  caption: string;
  /** Product page, when that product is live. */
  productHref?: string;
  instagram: string;
};

/**
 * Full-screen player for a hero reel. Opened from a click, so it can start with
 * sound. Closes on Escape, the backdrop or the close button, and stops the video.
 */
function ReelPlayer({ reel, onClose }: { reel: PlayableReel; onClose: () => void }) {
  const t = useT();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    // Some browsers refuse unmuted autoplay even after a click; fall back to muted.
    const v = videoRef.current;
    v?.play().catch(() => {
      if (!v) return;
      v.muted = true;
      v.play().catch(() => {});
    });
    return () => {
      document.body.style.overflow = "";
      // Next keeps a page you navigate away from mounted but hidden; a modal
      // <dialog> would stay on screen over the next page, so close it here.
      v?.pause();
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={reel.caption}
      // Ignore the close from a dev-mode effect re-run, which reopens the dialog straight away.
      onClose={(e) => {
        if (!e.currentTarget.open) onClose();
      }}
      // Keep keys (seeking, space) and clicks from reaching the carousel this is rendered in.
      onKeyDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        // A click on the backdrop lands on the <dialog> itself.
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 outline-none backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div
        className="pointer-events-none flex h-full flex-col items-center justify-center gap-3 p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="pointer-events-auto relative aspect-[9/16] h-[min(78dvh,calc((100vw-2rem)*16/9))] overflow-hidden rounded-2xl bg-black shadow-2xl">
          <video
            ref={videoRef}
            src={reel.src}
            poster={reel.poster}
            controls
            playsInline
            loop
            preload="auto"
            className="h-full w-full object-contain"
            suppressHydrationWarning
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t("reel.close")}
            className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="pointer-events-auto flex w-full max-w-sm flex-col items-center gap-2 text-white">
          <p className="font-hand text-2xl leading-none font-bold">{reel.caption}</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {reel.productHref && (
              <Link
                href={reel.productHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {t("reel.view")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <a
              href={reel.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-medium text-white/90 transition-colors hover:border-white hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
              {t("reel.insta")}
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** `open(reel)` shows the player; render `player` once anywhere in the component. */
export function useReelPlayer() {
  const [reel, setReel] = useState<PlayableReel | null>(null);
  const open = useCallback((r: PlayableReel) => setReel(r), []);
  const player = reel ? <ReelPlayer key={reel.src} reel={reel} onClose={() => setReel(null)} /> : null;
  return { open, player, isOpen: reel !== null };
}
