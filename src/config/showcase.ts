// Instagram clips shown as the floating "windows" in the homepage hero.
//
// To add one:
//   1. Put the original reel (MOV/MP4, any size) in media-src/reels/ (git-ignored, never deployed).
//   2. Add it to CLIPS in scripts/compress-reels.mjs (start time + length of the best moment).
//   3. npm run reels:compress  → public/media/reels/<slug>.mp4 + .webp (a few hundred KB).
//   4. Add an entry below with `reel(slug, caption, productSlug)`.
//
// Clicking a window plays the full reel (with sound) in an on-site player, with a
// button to the product page.
//
// Videos never block the page: only posters load up front, and a clip starts
// downloading when it scrolls into view (never on Save-Data or reduced motion).
// With an empty list, the hero falls back to featured product photos with a CSS timelapse.

import { site } from "./site";

export type Reel = {
  /** Poster image shown before (or instead of) the video. Required. */
  poster: string;
  /** Optional short silent loop for the hero window. Leave out to show a still. */
  video?: string;
  /** Whole reel with sound, played in the on-site player when the window is clicked. */
  full?: string;
  caption: string;
  /** Slug of the product shown in the clip; the player links to its page. */
  product?: string;
  /** Instagram post (or profile) for the "Watch on Instagram" link. */
  instagram: string;
};

// `product` must match a product slug in the admin. Once that product is live,
// the player shows a "View product" button and the window links to the product page.
const reel = (slug: string, caption: string, product?: string, instagram: string = site.social.instagram): Reel => ({
  poster: `/media/reels/${slug}.webp`,
  video: `/media/reels/${slug}.mp4`,
  full: `/media/reels/${slug}-full.mp4`,
  caption,
  product,
  instagram,
});

export const reels: Reel[] = [
  reel("swirl-lamp", "Swirl Lamp", "swirl-lamp"),
  reel("one-piece-coasters", "One Piece Coasters", "one-piece-coasters"),
  reel("gopuram-glow", "Gopuram Glow", "gopuram-glow"),
  reel("wavy-clock", "Wavy Clock", "wavy-clock"),
  reel("name-sign", "Name Sign", "name-sign"),
];
