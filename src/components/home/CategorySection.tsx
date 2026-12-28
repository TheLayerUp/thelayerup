import Image from "next/image";
import Link from "next/link";
import { getCategories, RESIN_PREFIX } from "@/server/queries/catalog";
import { categoryCovers } from "@/config/showcase";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import { L } from "@/i18n/LanguageProvider";

export default async function CategorySection() {
  // Empty categories ("0 designs") are dead ends; only show ones with live products.
  // Resin Art has its own dedicated gallery page, so group all resin-* subcategories into one card.
  const allCategories = (await getCategories()).filter((c) => c._count.products > 0);
  const printCategories = allCategories.filter((c) => !c.slug.startsWith(RESIN_PREFIX));
  const resinCount = allCategories
    .filter((c) => c.slug.startsWith(RESIN_PREFIX))
    .reduce((sum, c) => sum + c._count.products, 0);

  const cards = [
    ...printCategories.map((cat) => ({
      id: cat.id,
      href: `/products?category=${cat.slug}`,
      name: cat.name,
      nameHi: cat.nameHi,
      description: cat.description,
      image: cat.image ? { src: cat.image, position: "center", zoom: undefined } : categoryCovers[cat.slug],
      count: cat._count.products,
    })),
    ...(resinCount > 0
      ? [
          {
            id: "resin-art-collection",
            href: "/resin-art",
            name: "Resin Art",
            nameHi: "रेज़िन आर्ट",
            description: "Hand-poured keepsakes, keychains, frames & more",
            image: categoryCovers["resin-art"],
            count: resinCount,
          },
        ]
      : []),
  ];

  if (cards.length === 0) return null;

  // The first card is a 2×2 lead; the last one stretches to finish its row, whatever the number of categories.
  const last = cards.length - 1;
  const lastSpan = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][(last + 3) % 4];

  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <SectionHeading
          label="Categories"
          title="Shop by category"
          action={
            <Link
              href="/products"
              className="py-2 font-medium underline decoration-foreground/30 underline-offset-8 transition-colors hover:decoration-primary"
            >
              Browse everything
            </Link>
          }
        />

        <div className="grid auto-rows-[15.5rem] grid-cols-2 gap-x-3 gap-y-7 sm:auto-rows-[21rem] sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {cards.map((cat, i) => {
            const lead = i === 0;
            const wide = lead || i === last;
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={cn(
                  "group flex min-w-0 flex-col",
                  lead && "col-span-2 row-span-2",
                  !lead && i === last && cn(last % 2 === 1 && "col-span-2", lastSpan)
                )}
              >
                {cat.image && (
                  <span className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-surface-2">
                    <Image
                      src={cat.image.src}
                      alt=""
                      fill
                      sizes={wide ? "(max-width: 1024px) 100vw, 650px" : "(max-width: 1024px) 50vw, 320px"}
                      className="object-cover"
                      style={{
                        objectPosition: cat.image.position,
                        transformOrigin: cat.image.position,
                        scale: cat.image.zoom,
                      }}
                    />
                  </span>
                )}
                <span className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
                  <h3
                    className={cn(
                      "leading-tight font-normal decoration-primary decoration-1 underline-offset-4 group-hover:underline",
                      lead ? "text-xl sm:text-3xl" : "text-lg sm:text-xl"
                    )}
                  >
                    <L en={cat.name} hi={cat.nameHi} />
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {cat.count} {cat.count === 1 ? "design" : "designs"}
                  </span>
                </span>
                {cat.description && (
                  <span className="mt-0.5 hidden truncate text-sm text-muted-foreground sm:block">
                    {cat.description}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
