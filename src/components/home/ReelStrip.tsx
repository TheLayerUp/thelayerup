"use client";

import Image from "next/image";
import Link from "next/link";
import LazyVideo from "./LazyVideo";
import type { ReelTile } from "./ReelCarousel";
import { useReelPlayer } from "./ReelPlayer";

/** Phones & tablets: clips to swipe through; tapping one plays the full reel. */
export default function ReelStrip({ tiles }: { tiles: ReelTile[] }) {
  const { open, player } = useReelPlayer();

  return (
    <div className="mt-10 lg:hidden">
      <ul className="flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto px-5 sm:scroll-px-8 sm:gap-5 sm:px-8 [&::-webkit-scrollbar]:hidden">
        {tiles.map((tile, i) => (
          <li key={tile.key} className="w-[68vw] max-w-80 shrink-0 snap-start">
            <Link
              href={tile.href}
              onClick={(e) => {
                if (tile.play) {
                  e.preventDefault();
                  open(tile.play);
                }
              }}
              className="block"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-surface-2">
                {tile.video ? (
                  <LazyVideo
                    src={tile.video}
                    poster={tile.image}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    loading={i < 2 ? "eager" : "lazy"}
                    sizes="(max-width: 480px) 68vw, 320px"
                    className="object-cover"
                  />
                )}
              </span>
              <span className="mt-3 block font-display text-lg">{tile.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {player}
    </div>
  );
}
