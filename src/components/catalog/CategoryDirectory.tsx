import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { L, T } from "@/i18n/LanguageProvider";

const RESIN_PREFIX = "resin-";

type Category = {
  id: string;
  slug: string;
  name: string;
  nameHi: string | null;
  description: string | null;
  emoji: string | null;
  _count: { products: number };
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CategoryDirectory({
  categories,
  searchParams,
}: {
  categories: Category[];
  searchParams: SearchParams;
}) {
  const activeSlug = one((await searchParams).category);
  const visible = categories.filter(
    (category) => category._count.products > 0 && !category.slug.startsWith(RESIN_PREFIX)
  );
  const resinCount = categories
    .filter((category) => category._count.products > 0 && category.slug.startsWith(RESIN_PREFIX))
    .reduce((total, category) => total + category._count.products, 0);
  if (visible.length === 0 && resinCount === 0) return null;

  return (
    <section aria-labelledby="category-directory-title" className="mb-2">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary-strong uppercase">
            <T k="shop.startHere" />
          </p>
          <h2 id="category-directory-title" className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            <T k="shop.findQuestion" />
          </h2>
        </div>
        {activeSlug && (
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            <T k="shop.showEverything" /> <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className="-mx-4 mt-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-6 [&::-webkit-scrollbar]:hidden">
        <Link
          href="/products"
          aria-current={!activeSlug ? "page" : undefined}
          className={cn(
            "group flex min-w-[10.5rem] snap-start flex-col justify-between rounded-2xl border p-4 transition-all sm:min-h-36 sm:min-w-0",
            !activeSlug
              ? "border-foreground bg-foreground text-background shadow-lg"
              : "border-border bg-surface hover:-translate-y-0.5 hover:border-foreground"
          )}
        >
          <LayoutGrid
            className={cn("h-5 w-5", !activeSlug ? "text-background" : "text-primary-strong")}
            strokeWidth={1.8}
          />
          <span className="mt-8">
            <span className="block font-semibold">
              <T k="shop.allPrints" />
            </span>
            <span className={cn("mt-1 block text-xs", !activeSlug ? "text-background/65" : "text-muted-foreground")}>
              <T k="shop.allPrintsSub" />
            </span>
          </span>
        </Link>

        {visible.map((category) => {
          const active = category.slug === activeSlug;
          return (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex min-w-[10.5rem] snap-start flex-col justify-between rounded-2xl border p-4 transition-all sm:min-h-36 sm:min-w-0",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "border-border bg-surface hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              )}
            >
              <span className="text-2xl leading-none" aria-hidden>
                {category.emoji ?? "✨"}
              </span>
              <span className="mt-6">
                <span className="block leading-tight font-semibold">
                  <L en={category.name} hi={category.nameHi} />
                </span>
                <span
                  className={cn("mt-1 block text-xs", active ? "text-primary-foreground/75" : "text-muted-foreground")}
                >
                  {category._count.products} <T k={category._count.products === 1 ? "shop.design" : "shop.designs"} />
                </span>
              </span>
            </Link>
          );
        })}

        {resinCount > 0 && (
          <Link
            href="/resin-art"
            className="group flex min-w-[10.5rem] snap-start flex-col justify-between rounded-2xl border border-border bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md sm:min-h-36 sm:min-w-0"
          >
            <span className="text-2xl leading-none" aria-hidden>
              🌊
            </span>
            <span className="mt-6">
              <span className="block leading-tight font-semibold">
                <T k="nav.resin" />
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {resinCount} <T k={resinCount === 1 ? "shop.design" : "shop.designs"} />
              </span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
