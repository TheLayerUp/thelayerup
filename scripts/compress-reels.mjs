// Turns full-size Instagram reels into tiny looping clips for the homepage hero.
//
//   1. Put the original video (MOV/MP4, any size) in media-src/reels/ (git-ignored).
//   2. Add a line to CLIPS below: which file, and the segment(s) to keep in seconds.
//   3. npm run reels:compress   (needs ffmpeg on PATH)
//   4. List the clip in src/config/showcase.ts.
//
// Output: public/media/reels/<slug>.mp4 (H.264, 540×675, 30 fps, silent, ~0.1–0.5 MB)
// and <slug>.webp (poster; `poster` = seconds into the finished clip), cropped to
// the hero's 4:5 windows. Several segments are joined in order, so dark or
// talking-head stretches in the middle of a reel can be skipped.
//
// Also writes the whole reel for the on-site player and product pages:
// public/media/reels/<slug>-full.mp4 (H.264 720×1280 with sound, a few MB),
// <slug>-full.webp (its poster) and public/images/products/<slug>.webp
// (a square product photo taken at the same moment). Pass --no-full to skip.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";

const CLIPS = [
  // Glow in the dark, then (skipping the dark gap) lights on: a Zoro coaster in daylight.
  {
    src: "Onepiece Coasters.mov",
    slug: "one-piece-coasters",
    segments: [
      [30.5, 34.0],
      [35.6, 38.6],
    ],
    poster: 5,
  },
  { src: "Wavy Clock.mp4", slug: "wavy-clock", segments: [[14, 20]] },
  { src: "gopuram.mov", slug: "gopuram-glow", segments: [[11, 18]] },
  // photoX: where the square product photo is cropped from, 0 = left edge, 1 = right (default 0.5).
  { src: "lamp.mov", slug: "swirl-lamp", segments: [[17, 23.5]], photoX: 0.8 },
  { src: "order001.mov", slug: "name-sign", segments: [[23.4, 26.2]], poster: 1.5 },
];

const root = process.cwd();
const inDir = path.join(root, "media-src", "reels");
const outDir = path.join(root, "public", "media", "reels");
mkdirSync(outDir, { recursive: true });
const photoDir = path.join(root, "public", "images", "products");
const withFull = !process.argv.includes("--no-full");

// Centre-crop any frame to 4:5, then scale to 540 px wide.
const crop = "crop='min(iw,ih*4/5)':'min(ih,iw*5/4)',scale=540:-2";

for (const c of CLIPS) {
  const input = path.join(inDir, c.src);
  if (!existsSync(input)) {
    console.warn(`skip ${c.slug}: ${c.src} not found in media-src/reels`);
    continue;
  }
  const mp4 = path.join(outDir, `${c.slug}.mp4`);
  const webp = path.join(outDir, `${c.slug}.webp`);

  // trim each segment, then concatenate them into one stream
  const parts = c.segments
    .map(([from, to], i) => `[0:v]trim=start=${from}:end=${to},setpts=PTS-STARTPTS,${crop},fps=30[s${i}]`)
    .join(";");
  const join = c.segments.map((_, i) => `[s${i}]`).join("");
  const graph = `${parts};${join}concat=n=${c.segments.length}:v=1:a=0,format=yuv420p[v]`;

  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    // Seek near the first segment so long reels decode quickly; trim times are then relative.
    "-ss",
    String(Math.max(0, c.segments[0][0] - 1)),
    "-i",
    input,
    "-filter_complex",
    graph.replaceAll(/trim=start=([\d.]+):end=([\d.]+)/g, (_, a, b) => {
      const base = Math.max(0, c.segments[0][0] - 1);
      return `trim=start=${(Number(a) - base).toFixed(3)}:end=${(Number(b) - base).toFixed(3)}`;
    }),
    "-map",
    "[v]",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "28",
    "-profile:v",
    "main",
    "-maxrate",
    "1500k",
    "-bufsize",
    "3000k",
    "-movflags",
    "+faststart",
    "-an",
    mp4,
  ]);
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-ss",
    String(c.poster ?? 0.5),
    "-i",
    mp4,
    "-frames:v",
    "1",
    "-quality",
    "75",
    webp,
  ]);
  console.log(
    `${c.slug}: ${(statSync(mp4).size / 1024).toFixed(0)} KB video, ${(statSync(webp).size / 1024).toFixed(0)} KB poster`
  );

  if (!withFull) continue;
  // Moment in the original reel that the hero poster shows (`poster` counts through the
  // joined segments); reused for the full poster and product photo.
  let t = c.poster ?? 0.5;
  let still = c.segments[0][0] + t;
  for (const [from, to] of c.segments) {
    if (t <= to - from) {
      still = from + t;
      break;
    }
    t -= to - from;
  }
  const photoX = c.photoX ?? 0.5;
  const full = path.join(outDir, `${c.slug}-full.mp4`);
  const fullPoster = path.join(outDir, `${c.slug}-full.webp`);
  const photo = path.join(photoDir, `${c.slug}.webp`);
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-i",
    input,
    "-map",
    "0:v:0",
    "-map",
    "0:a:0?",
    "-vf",
    "scale=720:-2,fps=30,format=yuv420p",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "27",
    "-profile:v",
    "high",
    "-maxrate",
    "2000k",
    "-bufsize",
    "4000k",
    "-c:a",
    "aac",
    "-b:a",
    "96k",
    "-movflags",
    "+faststart",
    full,
  ]);
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-ss",
    String(still),
    "-i",
    input,
    "-frames:v",
    "1",
    "-vf",
    "scale=720:-2",
    "-quality",
    "78",
    fullPoster,
  ]);
  execFileSync("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-ss",
    String(still),
    "-i",
    input,
    "-frames:v",
    "1",
    "-vf",
    `crop='min(iw,ih)':'min(iw,ih)':'(iw-min(iw,ih))*${photoX}':'(ih-min(iw,ih))/2',scale=1080:1080`,
    "-quality",
    "82",
    photo,
  ]);
  console.log(`${c.slug}: ${(statSync(full).size / 1048576).toFixed(1)} MB full video`);
}
