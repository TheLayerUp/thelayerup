import "server-only";
import { z } from "zod";
import type { MakerWorldModel } from "@/lib/makerworld";

// MakerWorld's pages sit behind a browser check, but the JSON its apps read is public.
// It isn't a documented API, so everything we don't strictly need is optional here.
const API = "https://api.bambulab.com/v1/design-service/design";
const PHOTO_HOSTS = ["makerworld.bblmw.com", "public-cdn.bblmw.com", "public-cdn.bambulab.com"];
const MAX_PHOTOS = 8;
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;

const picture = z.object({ url: z.string() });
const plate = z.object({ filaments: z.array(z.object({ type: z.string() })).nullish() });

const designSchema = z.object({
  id: z.number(),
  title: z.string(),
  titleTranslated: z.string().nullish(),
  summary: z.string().nullish(),
  summaryTranslated: z.string().nullish(),
  slug: z.string().nullish(),
  coverUrl: z.string().nullish(),
  tags: z.array(z.string()).nullish(),
  tagsTranslated: z.array(z.string()).nullish(),
  categories: z.array(z.object({ name: z.string() })).nullish(),
  designCreator: z.object({ name: z.string() }).nullish(),
  license: z.string().nullish(),
  defaultInstanceId: z.number().nullish(),
  designExtension: z.object({ design_pictures: z.array(picture).nullish() }).nullish(),
  instances: z
    .array(
      z.object({
        id: z.number(),
        weight: z.number().nullish(),
        extention: z.object({ modelInfo: z.object({ plates: z.array(plate).nullish() }).nullish() }).nullish(),
      })
    )
    .nullish(),
});

/** An import problem with a message that's safe and useful to show the admin. */
export class ImportError extends Error {}

export function toModel(json: unknown): MakerWorldModel {
  const parsed = designSchema.safeParse(json);
  if (!parsed.success || !parsed.data.title) {
    throw new ImportError("This model is private, removed or not readable. Check that the link opens on MakerWorld.");
  }
  const d = parsed.data;
  const instance = d.instances?.find((i) => i.id === d.defaultInstanceId) ?? d.instances?.[0];
  const materials = new Set(
    instance?.extention?.modelInfo?.plates?.flatMap((p) => p.filaments?.map((f) => f.type.trim()) ?? []) ?? []
  );
  const photos = [d.coverUrl, ...(d.designExtension?.design_pictures ?? []).map((p) => p.url)];
  return {
    id: String(d.id),
    url: `https://makerworld.com/en/models/${d.id}${d.slug ? `-${d.slug}` : ""}`,
    title: d.titleTranslated || d.title,
    summaryHtml: d.summaryTranslated || d.summary || "",
    tags: d.tagsTranslated?.length ? d.tagsTranslated : (d.tags ?? []),
    categories: (d.categories ?? []).map((c) => c.name),
    creator: d.designCreator?.name || null,
    license: d.license || null,
    photoUrls: [...new Set(photos.filter((u): u is string => Boolean(u) && isPhotoUrl(u!)))].slice(0, MAX_PHOTOS),
    weightGrams: instance?.weight && instance.weight > 0 ? Math.round(instance.weight) : null,
    material: [...materials].filter(Boolean).join(" + ") || null,
  };
}

function isPhotoUrl(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && PHOTO_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}

export async function fetchModel(id: string): Promise<MakerWorldModel> {
  const request = () =>
    fetch(`${API}/${id}`, {
      // Asks for MakerWorld's English translation of titles and descriptions.
      headers: { Accept: "application/json", "Accept-Language": "en-US", "x-bbl-language": "en" },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  // One retry: a dropped connection usually works the second time.
  const res = await request()
    .catch(request)
    .catch((e: unknown) => {
      console.error("[makerworld] unreachable", e);
      throw new ImportError("Couldn't reach MakerWorld. Try again in a minute.");
    });
  if (res.status === 404) throw new ImportError("MakerWorld has no model at this link. It may have been removed.");
  if (!res.ok) {
    console.error("[makerworld] unexpected status", res.status);
    throw new ImportError(`MakerWorld refused the request (${res.status}). Try again later, or add it by hand.`);
  }
  const json: unknown = await res.json().catch(() => null);
  return toModel(json);
}

/** Downloads one photo. The host is re-checked and redirects are refused, so only MakerWorld is ever contacted. */
export async function fetchPhoto(url: string): Promise<Buffer | null> {
  if (!isPhotoUrl(url)) return null;
  // Originals run to several MB; their CDN can send a web-sized copy instead.
  const resized = new URL(url);
  resized.search = "?x-oss-process=image/resize,w_1600";
  return (await download(resized.href)) ?? download(url);
}

async function download(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000) });
    if (!res.ok || Number(res.headers.get("content-length") ?? 0) > MAX_PHOTO_BYTES) return null;
    const data = Buffer.from(await res.arrayBuffer());
    return data.length <= MAX_PHOTO_BYTES ? data : null;
  } catch {
    return null;
  }
}
