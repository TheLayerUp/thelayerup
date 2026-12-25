import { Suspense } from "react";
import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import Link from "next/link";
import ProductGrid, { ProductGridSkeleton } from "@/components/catalog/ProductGrid";
import CatalogFilters from "@/components/catalog/CatalogFilters";
import CategoryDirectory from "@/components/catalog/CategoryDirectory";
import { buttonVariants } from "@/components/ui/button";
import { T } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { getCatalog, getCategories, RESIN_PREFIX, type CatalogSort } from "@/server/queries/catalog";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Shop 3D Printed Products",
  description:
    "Browse 3D printed lamps, desk clocks, planters, organisers, keychains and unique gifts — printed to order in Chennai and shipped across India.",
  path: "/products",
  banner: "shop",
  keywords: [
    "buy 3D printed products India",
    "3D printed lamps",
    "3D printed desk decor",
    "3D printed gifts Chennai",
    "PLA+ 3D prints",
  ],
});

const SORTS: CatalogSort[] = site.features.pricing
  ? ["featured", "newest", "price-asc", "price-desc"]
  : ["featured", "newest"];

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary-strong uppercase">
          <T k="shop.catalogueKicker" />
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          <T k="shop.findTitle" />
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <T k="shop.catalogueSub" />
        </p>
      </header>

      <div className="mt-10">
        <Suspense fallback={<div className="h-36 animate-pulse rounded-2xl bg-surface-2" />}>
          <CategoryDirectory categories={categories} searchParams={searchParams} />
        </Suspense>
      </div>

      <Suspense fallback={<div className="my-8 h-24 animate-pulse rounded-2xl bg-surface-2" />}>
        <CatalogFilters />
      </Suspense>

      <Suspense fallback={<ProductGridSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/products">, "searchParams">) {
  const sp = await searchParams;
  const sort = one(sp.sort) as CatalogSort | undefined;
  // Resin Art has its own page. Keep it out of the general Shop catalogue.
  const category = one(sp.category);
  const products = await getCatalog({
    category: category?.startsWith(RESIN_PREFIX) ? undefined : category,
    excludeResin: true,
    q: one(sp.q)?.slice(0, 80),
    sort: sort && SORTS.includes(sort) ? sort : "featured",
  });

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-20 text-center">
        <PackageSearch className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-lg font-medium">
          <T k="shop.noMatch" />
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          <T k="shop.noMatchSub" />
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/products" className={buttonVariants({ variant: "outline" })}>
            <T k="shop.clear" />
          </Link>
          <Link href="/customize#custom-print" className={buttonVariants()}>
            <T k="nav.custom" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-muted-foreground">
        {products.length} <T k={products.length === 1 ? "shop.product" : "shop.products"} />
      </p>
      <ProductGrid products={products} initialVisible={12} />
    </>
  );
}
