// Product media lists mix photos and videos: any URL ending in a video
// extension is played in the gallery, everything else is an image.

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;

export function isVideoUrl(url: string) {
  return VIDEO_EXT.test(url);
}

/**
 * Poster frame for a video: the same path as a .webp for files under /public
 * (the reel script writes one next to each clip), Cloudinary's .jpg frame otherwise.
 */
export function videoPoster(url: string) {
  if (url.startsWith("/")) return url.replace(VIDEO_EXT, ".webp");
  if (url.includes("res.cloudinary.com")) return url.replace(VIDEO_EXT, ".jpg");
  return undefined;
}

/** First photo in a media list, for cards, thumbnails and share previews. */
export function firstImage(urls: string[]) {
  return urls.find((u) => !isVideoUrl(u));
}

/** Prisma `where` for ProductImage rows that are photos, so `take: 1` finds the cover. */
export const photoOnly = {
  NOT: ["mp4", "webm", "mov", "m4v"].map((ext) => ({ url: { endsWith: `.${ext}`, mode: "insensitive" as const } })),
};
