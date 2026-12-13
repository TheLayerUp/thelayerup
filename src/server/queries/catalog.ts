import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/server/db";
import { site } from "@/config/site";
import { firstImage, photoOnly } from "@/lib/media";

export const PLACEHOLDER_IMAGE = "/images/placeholder-product.svg";
const NEW_FOR_DAYS = 30;

const cardSelect = {
  id: true,
  name: true,
  nameHi: true,
  slug: true,
  price: true,
  compareAtPrice: true,
  stock: true,
  material: true,
  dimensions: true,
  isFeatured: true,
  createdAt: true,
  category: { select: { name: true, nameHi: true, slug: true } },
  images: { select: { url: true }, where: photoOnly, orderBy: { displayOrder: "asc" }, take: 1 },
} satisfies Prisma.ProductSelect;

type CardRow = Prisma.ProductGetPayload<{ select: typeof cardSelect }>;

export type ProductCardData = {
  id: string;
  name: string;
  /** Optional Hindi name (shown when the store is in हिं). */
  nameHi: string | null;
  slug: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  material: string | null;
  /** Shown in place of the price on products that have no price yet. */
  dimensions: string | null;
  image: string;
  category: string;
  categoryHi: string | null;
  isNew: boolean;
};

function toCard(p: CardRow, now: number): ProductCardData {
  return {
    id: p.id,
    name: p.name,
    nameHi: p.nameHi,
    slug: p.slug,
    price: site.features.pricing ? p.price : 0,
    compareAtPrice: site.features.pricing ? p.compareAtPrice : null,
    stock: p.stock,
    material: p.material,
    dimensions: p.dimensions,
    image: p.images[0]?.url ?? PLACEHOLDER_IMAGE,
    category: p.category.name,
    categoryHi: p.category.nameHi,
    isNew: now - p.createdAt.getTime() < NEW_FOR_DAYS * 86_400_000,
  };
}

export type CatalogSort = "featured" | "newest" | "price-asc" | "price-desc";

export type CatalogQuery = {
  category?: string;
  q?: string;
  material?: string;
  sort?: CatalogSort;
  inStock?: boolean;
  /** Leave out Resin Art: it has its own page, so the Shop shows 3D prints only. */
  excludeResin?: boolean;
  /** Only Resin Art: the search on the Resin Art page. */
  onlyResin?: boolean;
};

const orderByFor: Record<CatalogSort, Prisma.ProductOrderByWithRelationInput[]> = {
  featured: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  newest: [{ createdAt: "desc" }],
  "price-asc": [{ price: "asc" }],
  "price-desc": [{ price: "desc" }],
};

/** Every Resin Art category's slug starts with this. */
export const RESIN_PREFIX = "resin-";

export async function getCatalog(query: CatalogQuery) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const where: Prisma.ProductWhereInput = {
    isActive: true,
    ...(query.category
      ? { category: { slug: query.category } }
      : query.excludeResin
        ? { category: { NOT: { slug: { startsWith: RESIN_PREFIX } } } }
        : query.onlyResin && { category: { slug: { startsWith: RESIN_PREFIX } } }),
    ...(query.material && { material: { equals: query.material, mode: "insensitive" } }),
    ...(query.inStock && { stock: { gt: 0 } }),
    ...(query.q && {
      OR: [
        { name: { contains: query.q, mode: "insensitive" } },
        { nameHi: { contains: query.q } },
        { description: { contains: query.q, mode: "insensitive" } },
        { category: { name: { contains: query.q, mode: "insensitive" } } },
      ],
    }),
  };

  const sort =
    !site.features.pricing && (query.sort === "price-asc" || query.sort === "price-desc")
      ? "featured"
      : (query.sort ?? "featured");

  const rows = await prisma.product.findMany({
    where,
    select: cardSelect,
    orderBy: orderByFor[sort],
  });
  const now = Date.now();
  return rows.map((r) => toCard(r, now));
}

export async function getFeaturedProducts(limit = 8) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const rows = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    select: cardSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  const now = Date.now();
  return rows.map((r) => toCard(r, now));
}

/** Same-category products first, then others from the same side: Resin Art with resin, 3D prints with prints. */
export async function getRelatedProducts(productId: string, categoryId: string, resin: boolean, limit = 4) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const sameCategory = await prisma.product.findMany({
    where: { isActive: true, categoryId, id: { not: productId } },
    select: cardSelect,
    take: limit,
  });
  let rows = sameCategory;
  if (rows.length < limit) {
    const filler = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { notIn: [productId, ...rows.map((r) => r.id)] },
        category: resin ? { slug: { startsWith: RESIN_PREFIX } } : { NOT: { slug: { startsWith: RESIN_PREFIX } } },
      },
      select: cardSelect,
      orderBy: { isFeatured: "desc" },
      take: limit - rows.length,
    });
    rows = [...rows, ...filler];
  }
  const now = Date.now();
  return rows.map((r) => toCard(r, now));
}

export async function getProductBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", `product:${slug}`);

  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: {
      category: true,
      images: { orderBy: { displayOrder: "asc" } },
      reviews: {
        where: { isPublished: true },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  });
  if (!product) return null;

  const ratingAgg = await prisma.review.aggregate({
    where: { productId: product.id, isPublished: true },
    _avg: { rating: true },
    _count: true,
  });

  return {
    ...product,
    imageUrls: product.images.length ? product.images.map((i) => i.url) : [PLACEHOLDER_IMAGE],
    coverImage: firstImage(product.images.map((i) => i.url)) ?? PLACEHOLDER_IMAGE,
    rating: ratingAgg._avg.rating ?? 0,
    reviewCount: ratingAgg._count,
  };
}

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories", "products");

  return prisma.category.findMany({
    orderBy: { displayOrder: "asc" },
    include: {
      _count: { select: { products: { where: { isActive: true } } } },
    },
  });
}

export async function getMaterials() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const rows = await prisma.product.findMany({
    where: { isActive: true, material: { not: null } },
    distinct: ["material"],
    select: { material: true },
    orderBy: { material: "asc" },
  });
  return rows.map((r) => r.material!).filter(Boolean);
}

export async function getAllProductSlugs() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const rows = await prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true, updatedAt: true },
  });
  return rows;
}

/** Real, published 4★+ reviews with a comment — powers the homepage social proof. */
export async function getHighlightReviews(limit = 3) {
  "use cache";
  cacheLife("hours");
  cacheTag("reviews", "products");

  return prisma.review.findMany({
    where: { isPublished: true, rating: { gte: 4 }, comment: { not: null } },
    orderBy: [{ isVerifiedPurchase: "desc" }, { createdAt: "desc" }],
    take: limit,
    select: {
      id: true,
      rating: true,
      comment: true,
      isVerifiedPurchase: true,
      user: { select: { name: true } },
      product: { select: { name: true, slug: true } },
    },
  });
}

export type SearchSuggestion = Pick<
  ProductCardData,
  "id" | "name" | "nameHi" | "slug" | "image" | "category" | "categoryHi"
> & { price?: number };

/** Type-ahead results for the navbar search. `q` is normalised by the caller. */
export async function searchSuggestions(q: string, limit = 6): Promise<SearchSuggestion[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  const rows = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { nameHi: { contains: q } },
        { category: { name: { contains: q, mode: "insensitive" } } },
        { material: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ],
    },
    select: cardSelect,
    // Name matches feel most relevant, so featured items lead within them.
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
    take: limit * 2,
  });
  const needle = q.toLowerCase();
  const now = Date.now();
  return rows
    .map((r) => toCard(r, now))
    .sort((a, b) => {
      const hit = (p: ProductCardData) => p.name.toLowerCase().includes(needle) || Boolean(p.nameHi?.includes(q));
      return Number(hit(b)) - Number(hit(a));
    })
    .slice(0, limit)
    .map(({ id, name, nameHi, slug, price, image, category, categoryHi }) => ({
      id,
      name,
      nameHi,
      slug,
      ...(site.features.pricing ? { price } : {}),
      image,
      category,
      categoryHi,
    }));
}

/** A user's saved products (per-user, so never cached). Archived products drop out. */
export async function getWishlist(userId: string) {
  const items = await prisma.wishlistItem.findMany({
    where: { userId, product: { isActive: true } },
    orderBy: { addedAt: "desc" },
    select: { product: { select: cardSelect } },
  });
  const now = Date.now();
  return items.map((i) => toCard(i.product, now));
}

/** Which of these product slugs are live, so the hero player only links to real pages. */
export async function getLiveProductSlugs(slugs: string[]) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  if (slugs.length === 0) return [];
  const rows = await prisma.product.findMany({
    where: { isActive: true, slug: { in: slugs } },
    select: { slug: true },
  });
  return rows.map((r) => r.slug);
}
