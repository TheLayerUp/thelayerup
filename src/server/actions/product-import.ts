"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { prisma } from "@/server/db";
import { assertAdmin } from "@/server/session";
import { processPhoto, readPhoto, savePhoto } from "@/server/media";
import { aiEnabled, writeListing } from "@/server/ai/product-copy";
import {
  getImported,
  importFromMakerWorld,
  needsPermission,
  type ImportedProduct,
  type ImportResult,
} from "@/server/services/product-import";

function refresh(slug: string) {
  updateTag("products");
  updateTag("categories");
  updateTag(`product:${slug}`);
  revalidatePath("/admin/products");
}

export async function importProduct(link: string): Promise<ImportResult> {
  await assertAdmin();
  const parsed = z.string().max(500).safeParse(link);
  if (!parsed.success) return { ok: false, message: "That link is too long." };
  const result = await importFromMakerWorld(parsed.data);
  if (result.ok && !result.existed) refresh(result.product.slug);
  return result;
}

/** Shows or hides a product. Going live needs a licence that allows selling, or the admin's word that we may. */
export async function setProductLive(input: {
  id: string;
  live: boolean;
  permissionConfirmed?: boolean;
}): Promise<ImportedProduct> {
  await assertAdmin();
  const { id, live, permissionConfirmed } = z
    .object({ id: z.string().min(1), live: z.boolean(), permissionConfirmed: z.boolean().optional() })
    .parse(input);
  const p = await prisma.product.findUniqueOrThrow({ where: { id } });
  const confirming = live && needsPermission(p);
  if (confirming && !permissionConfirmed) throw new Error("Permission to sell this model isn't confirmed");
  await prisma.product.update({
    where: { id },
    data: { isActive: live, ...(confirming && { licenseConfirmedAt: new Date() }) },
  });
  refresh(p.slug);
  return (await getImported({ id }))!;
}

export type UploadResult = { ok: true; url: string } | { ok: false; message: string };

export async function uploadPhoto(formData: FormData): Promise<UploadResult> {
  await assertAdmin();
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose a photo first." };
  const photo = await processPhoto(Buffer.from(await file.arrayBuffer()));
  if (!photo) return { ok: false, message: `${file.name} isn't a photo we can read. Use JPG, PNG or WebP.` };
  return { ok: true, url: await savePhoto(photo) };
}

export type RewriteResult =
  { ok: true; name: string; description: string; features: string[] } | { ok: false; message: string };

const rewriteSchema = z.object({
  name: z.string().max(200),
  description: z.string().max(6000),
  features: z.string().max(3000),
  request: z.string().max(500),
  imageUrls: z.array(z.string()).max(50),
});

/** Rewrites a listing from what's in the form and the product's stored photos. Nothing is saved. */
export async function rewriteListing(input: z.infer<typeof rewriteSchema>): Promise<RewriteResult> {
  await assertAdmin();
  if (!aiEnabled()) return { ok: false, message: "Add a free GEMINI_API_KEY to turn on AI writing." };
  const d = rewriteSchema.parse(input);
  const stored = await Promise.all(d.imageUrls.slice(0, 4).map(readPhoto));
  const written = await writeListing({
    title: d.name,
    sourceText: `${d.description}\n${d.features}`,
    photos: stored.flatMap((p) => (p ? [p.data] : [])),
    request: d.request.trim() || undefined,
  });
  if (!written)
    return { ok: false, message: "The free AI is busy or out of requests for today. Try again in a minute." };
  return { ok: true, name: written.name, description: written.description, features: written.features };
}
