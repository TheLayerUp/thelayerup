import "server-only";
import { Prisma } from "@prisma/client";
import { prisma } from "@/server/db";
import { RESIN_PREFIX } from "@/server/queries/catalog";
import { fetchModel, fetchPhoto, ImportError } from "@/server/makerworld";
import { processPhoto, savePhoto, withoutRepeats, type Photo } from "@/server/media";
import { aiEnabled, writeListing } from "@/server/ai/product-copy";
import {
  allowsSelling,
  cleanCopy,
  guessCategory,
  isReadableName,
  licenseLabel,
  parseModelId,
  productSlug,
} from "@/lib/makerworld";
import { photoOnly } from "@/lib/media";

/** Made to order, so this only keeps the product from reading as sold out. */
const DEFAULT_STOCK = 10;
const SMALL_PHOTO_PX = 600;

export type ImportedProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string | null;
  isActive: boolean;
  /** The licence forbids selling prints and nobody has confirmed permission yet. */
  needsPermission: boolean;
  license: string;
};

export type ImportResult =
  { ok: true; existed: boolean; product: ImportedProduct; notes: string[] } | { ok: false; message: string };

const summarySelect = {
  id: true,
  slug: true,
  name: true,
  description: true,
  isActive: true,
  sourceModelId: true,
  sourceLicense: true,
  licenseConfirmedAt: true,
  category: { select: { name: true } },
  images: { select: { url: true }, where: photoOnly, orderBy: { displayOrder: "asc" }, take: 1 },
} satisfies Prisma.ProductSelect;

/** Products added before the importer have no licence on record and are left alone. */
export function needsPermission(p: {
  sourceModelId: string | null;
  sourceLicense: string | null;
  licenseConfirmedAt: Date | null;
}) {
  return Boolean(p.sourceModelId && p.sourceLicense && !p.licenseConfirmedAt && !allowsSelling(p.sourceLicense));
}

function summarize(p: Prisma.ProductGetPayload<{ select: typeof summarySelect }>): ImportedProduct {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category.name,
    description: p.description,
    image: p.images[0]?.url ?? null,
    isActive: p.isActive,
    needsPermission: needsPermission(p),
    license: licenseLabel(p.sourceLicense),
  };
}

export async function getImported(where: Prisma.ProductWhereUniqueInput) {
  const p = await prisma.product.findUnique({ where, select: summarySelect });
  return p && summarize(p);
}

/** Creates a product from a MakerWorld link: live when it's ready to sell, otherwise a hidden draft. */
export async function importFromMakerWorld(link: string): Promise<ImportResult> {
  const modelId = parseModelId(link);
  if (!modelId) {
    return { ok: false, message: "That isn't a MakerWorld model link. It should look like makerworld.com/en/models/…" };
  }
  const existing = await getImported({ sourceModelId: modelId });
  if (existing) return { ok: true, existed: true, product: existing, notes: [] };

  try {
    return await createFromModel(modelId);
  } catch (e) {
    if (e instanceof ImportError) return { ok: false, message: e.message };
    // Two imports of one link at the same moment: the other one won.
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      const product = await getImported({ sourceModelId: modelId });
      if (product) return { ok: true, existed: true, product, notes: [] };
    }
    console.error("[import]", modelId, e);
    return { ok: false, message: "Something went wrong while adding this one. Try it again." };
  }
}

async function createFromModel(modelId: string): Promise<ImportResult> {
  const [model, categories] = await Promise.all([
    fetchModel(modelId),
    prisma.category.findMany({
      where: { NOT: { slug: { startsWith: RESIN_PREFIX } } },
      select: { id: true, slug: true, name: true },
      orderBy: { displayOrder: "asc" },
    }),
  ]);
  if (categories.length === 0) throw new ImportError("Add at least one shop category first.");

  const downloaded = await Promise.all(
    model.photoUrls.map(async (url) => {
      const file = await fetchPhoto(url);
      return file && processPhoto(file);
    })
  );
  let photos: Photo[] = withoutRepeats(downloaded.filter((p): p is Photo => p !== null));

  const cleaned = cleanCopy(model);
  const written = await writeListing({
    title: model.title,
    sourceText: htmlToPlain(model.summaryHtml),
    tags: model.tags,
    photos: photos.map((p) => p.data),
    categories,
  });

  const notes: string[] = [];
  if (written?.photoOrder.length) photos = written.photoOrder.map((i) => photos[i]);
  else if (written && photos.length) notes.push("None of the photos look good enough. Add your own.");
  if (photos.length === 0) notes.push("No photos came through. Add your own.");
  else if (Math.max(photos[0].width, photos[0].height) < SMALL_PHOTO_PX) notes.push("The cover photo is small.");
  if (!written && !cleaned.thin) notes.push("This is MakerWorld's own text, tidied up. Read it before publishing.");
  if (!written && cleaned.thin) notes.push("The description on MakerWorld wasn't usable, so this has a basic one.");
  if (!written && aiEnabled())
    notes.push("The free AI was busy or out of requests for today. Choose Edit, then Rewrite, to try again.");
  if (!written && !isReadableName(cleaned.name)) notes.push("The name needs translating.");

  const copy = written ?? cleaned;
  const categorySlug =
    written?.categorySlug ??
    guessCategory(
      model,
      categories.map((c) => c.slug)
    );
  const category = categories.find((c) => c.slug === categorySlug) ?? categories[0];
  const photosReady = photos.length > 0 && !(written && written.photoOrder.length === 0);

  const urls: string[] = [];
  for (const p of photos) urls.push(await savePhoto(p));

  const slug = productSlug(copy.name, model.id);
  const taken = await prisma.product.findUnique({ where: { slug }, select: { id: true } });

  const created = await prisma.product.create({
    data: {
      name: copy.name,
      slug: taken ? `${slug}-${model.id}` : slug,
      description: copy.description,
      features: copy.features,
      price: 0,
      stock: DEFAULT_STOCK,
      material: model.material,
      weightGrams: model.weightGrams,
      // Text we only tidied can still hold assembly or repair instructions, so someone reads it first.
      isActive: written !== null && photosReady && allowsSelling(model.license),
      categoryId: category.id,
      sourceUrl: model.url,
      sourceModelId: model.id,
      sourceCreator: model.creator,
      // Never null for an import, so an unstated licence still asks for permission.
      sourceLicense: model.license ?? "Not stated",
      images: { create: urls.map((url, i) => ({ url, altText: copy.name, displayOrder: i })) },
    },
    select: summarySelect,
  });
  return { ok: true, existed: false, product: summarize(created), notes };
}

function htmlToPlain(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 6000);
}
