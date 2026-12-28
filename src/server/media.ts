import "server-only";
import sharp from "sharp";
import { prisma } from "@/server/db";

const MAX_EDGE = 1600;
const MEDIA_PATH = /^\/media\/([a-z0-9]+)\.webp$/;

export type Photo = { data: Buffer; width: number; height: number; hash: bigint };

/** Re-encodes an image as a web-sized WebP, or returns null when it isn't a usable image. */
export async function processPhoto(input: Buffer): Promise<Photo | null> {
  try {
    const { data, info } = await sharp(input, { limitInputPixels: 80_000_000 })
      .rotate() // honour the phone's orientation flag, which WebP output drops
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height, hash: await differenceHash(data) };
  } catch {
    return null;
  }
}

/** 64-bit fingerprint that stays nearly the same when a picture is resized or recompressed. */
async function differenceHash(image: Buffer) {
  const px = await sharp(image).greyscale().resize(9, 8, { fit: "fill" }).raw().toBuffer();
  let hash = BigInt(0);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) hash = (hash << BigInt(1)) | BigInt(px[y * 9 + x] > px[y * 9 + x + 1] ? 1 : 0);
  }
  return hash;
}

/** Drops repeats of the same picture; the cover is usually also in the gallery. */
export function withoutRepeats(photos: Photo[]): Photo[] {
  const kept: Photo[] = [];
  for (const p of photos) {
    const repeat = kept.some((k) => (k.hash ^ p.hash).toString(2).replace(/0/g, "").length <= 4);
    if (!repeat) kept.push(p);
  }
  return kept;
}

export async function savePhoto(photo: Photo): Promise<string> {
  const { id } = await prisma.mediaAsset.create({
    data: { data: new Uint8Array(photo.data), contentType: "image/webp" },
    select: { id: true },
  });
  return `/media/${id}.webp`;
}

export async function readPhoto(path: string) {
  const id = MEDIA_PATH.exec(path)?.[1];
  return id ? prisma.mediaAsset.findUnique({ where: { id } }) : null;
}

/** Deletes photos nothing uses: uploads that were never saved, or that were taken off a product. */
export function deleteUnusedPhotos(before: Date) {
  return prisma.$executeRaw`
    DELETE FROM "MediaAsset" m
    WHERE m."createdAt" < ${before}
      AND NOT EXISTS (SELECT 1 FROM "ProductImage" i WHERE i."url" = '/media/' || m."id" || '.webp')
      AND NOT EXISTS (SELECT 1 FROM "OrderItem" o WHERE o."productImage" = '/media/' || m."id" || '.webp')`;
}
