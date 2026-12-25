"use client";

import Link from "next/link";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProductCardData } from "@/server/queries/catalog";
import { T } from "@/i18n/LanguageProvider";

interface ProductGridProps {
  products: ProductCardData[];
  eyebrow?: string;
  title?: React.ReactNode;
  viewAllHref?: string;
  initialVisible?: number;
}

export default function ProductGrid({
  products,
  eyebrow,
  title,
  viewAllHref,
  initialVisible = products.length,
}: ProductGridProps) {
  const [visibleCount, setVisibleCount] = useState(initialVisible);
  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <section>
      {title && (
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            {eyebrow && <p className="text-sm font-semibold tracking-wider text-primary-strong uppercase">{eyebrow}</p>}
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
          </div>
          {viewAllHref && (
            <Link href={viewAllHref} className="text-sm font-medium text-muted-foreground hover:text-foreground">
              View all →
            </Link>
          )}
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        {visibleProducts.map((product, i) => (
          // The first row is above the fold on the catalogue page, so load it eagerly.
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => Math.min(count + 12, products.length))}
            className="min-h-11 rounded-full border border-border bg-surface px-5 text-sm font-semibold transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <T k="shop.showMore" amount={String(products.length - visibleCount)} />
          </button>
        </div>
      )}
    </section>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>
          <Skeleton className="aspect-square rounded-3xl" />
          <Skeleton className="mt-3 h-3 w-1/3" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <Skeleton className="mt-2 h-4 w-1/4" />
        </div>
      ))}
    </div>
  );
}
