"use client";

import { useRef, useState } from "react";
import { ImagePlus, Play, Star, X } from "lucide-react";
import { uploadPhoto } from "@/server/actions/product-import";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { firstImage, isVideoUrl, videoPoster } from "@/lib/media";

const MAX_EDGE = 1600;

/** Shrinks a phone photo in the browser so uploads stay quick and under the request limit. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // JPEG has no transparency
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode failed"))), "image/jpeg", 0.88)
  );
}

export function toUrls(text: string) {
  return [
    ...new Set(
      text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
    ),
  ];
}

/** Product photos: upload, choose the cover, remove. Links can still be pasted underneath. */
export default function PhotoManager({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (update: (current: string) => string) => void;
  error?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [problem, setProblem] = useState<string | null>(null);
  const urls = toUrls(value);
  const cover = firstImage(urls);

  async function upload(files: File[]) {
    setProblem(null);
    setUploading(files.length);
    for (const file of files) {
      try {
        const body = new FormData();
        body.set("photo", await shrink(file), file.name);
        const result = await uploadPhoto(body);
        if (result.ok) onChange((current) => [...toUrls(current), result.url].join("\n"));
        else setProblem(result.message);
      } catch {
        setProblem(`Couldn't upload ${file.name}. Use a JPG, PNG or WebP photo and try again.`);
      }
      setUploading((n) => n - 1);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold">Photos</h2>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          tabIndex={-1}
          aria-label="Upload photos"
          onChange={(e) => {
            const files = [...(e.target.files ?? [])];
            e.target.value = "";
            if (files.length) void upload(files);
          }}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          isLoading={uploading > 0}
          onClick={() => input.current?.click()}
        >
          {uploading === 0 && <ImagePlus className="h-4 w-4" />}
          {uploading > 0 ? `Uploading ${uploading}` : "Upload photos"}
        </Button>
      </div>
      {problem && (
        <p className="mt-2 text-sm text-destructive" role="alert">
          {problem}
        </p>
      )}

      {urls.length > 0 && (
        <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
          {urls.map((url, i) => {
            const thumb = isVideoUrl(url) ? videoPoster(url) : url;
            return (
              <li key={url} className="min-w-0">
                <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface-2">
                  {/* A plain img: a link pasted below may be from a host next/image would throw on. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {thumb && <img src={thumb} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />}
                  {isVideoUrl(url) && (
                    <Play className="absolute inset-0 m-auto h-7 w-7 fill-white text-white drop-shadow" aria-hidden />
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onChange((current) =>
                        toUrls(current)
                          .filter((u) => u !== url)
                          .join("\n")
                      )
                    }
                    aria-label={`Remove photo ${i + 1}`}
                    className="absolute top-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-surface text-foreground shadow-sm hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {url === cover ? (
                  <p className="flex h-9 items-center gap-1.5 text-xs font-semibold text-primary-strong">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden /> Cover
                  </p>
                ) : (
                  !isVideoUrl(url) && (
                    <button
                      type="button"
                      onClick={() =>
                        onChange((current) => [url, ...toUrls(current).filter((u) => u !== url)].join("\n"))
                      }
                      className="h-9 cursor-pointer rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      Make cover
                    </button>
                  )
                )}
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-5">
        <Label htmlFor="imageUrls">Photos &amp; videos as links (one per line)</Label>
        <Textarea
          id="imageUrls"
          name="imageUrls"
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            onChange(() => next);
          }}
          className="min-h-20 font-mono text-xs"
          placeholder="https://res.cloudinary.com/…"
          error={error}
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Uploads appear here by themselves. Links ending in .mp4 or .webm play as videos in the gallery.
        </p>
      </div>
    </div>
  );
}
