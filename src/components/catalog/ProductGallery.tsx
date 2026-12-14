"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { isVideoUrl, videoPoster } from "@/lib/media";
import ShareImage from "./ShareImage";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="w-full min-w-0 space-y-3 lg:sticky lg:top-28 lg:self-start">
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface-2">
        {isVideoUrl(current) ? (
          // key: a fresh element per clip, so switching thumbnails stops the old one.
          <video
            key={current}
            src={current}
            poster={videoPoster(current)}
            controls
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full bg-black object-contain"
            aria-label={`${name} — video`}
            suppressHydrationWarning
          />
        ) : (
          <Image
            src={current}
            alt={`${name} — image ${active + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        )}
      </div>
      {!isVideoUrl(current) && <ShareImage src={current} name={name} />}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {images.map((src, i) => {
            const video = isVideoUrl(src);
            const thumb = video ? videoPoster(src) : src;
            return (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={video ? `Play video` : `Show image ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-surface-2",
                  i === active ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                {thumb && <Image src={thumb} alt="" fill sizes="80px" className="object-cover" />}
                {video && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <Play className="h-6 w-6 fill-white text-white drop-shadow" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
