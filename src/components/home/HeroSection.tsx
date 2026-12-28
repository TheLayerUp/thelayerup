import Link from "next/link";
import { Boxes, Heart, Leaf, ShieldCheck, Truck } from "lucide-react";
import { reels } from "@/config/showcase";
import { site } from "@/config/site";
import { videoPoster } from "@/lib/media";
import type { ProductCardData } from "@/server/queries/catalog";
import ReelCarousel, { type ReelTile } from "./ReelCarousel";
import ReelStrip from "./ReelStrip";
import { T } from "@/i18n/LanguageProvider";
import type { Key } from "@/i18n/dict";

type Tile = ReelTile;

const trust: { icon: typeof Truck; title: Key; sub: Key }[] = [
  { icon: Truck, title: "trust.ship", sub: "trust.shipSub" },
  { icon: Boxes, title: "trust.custom", sub: "trust.customSub" },
  { icon: ShieldCheck, title: "trust.quality", sub: "trust.qualitySub" },
  { icon: Leaf, title: "trust.eco", sub: "trust.ecoSub" },
  { icon: Heart, title: "trust.india", sub: "trust.indiaSub" },
];

/** Five quick reassurances under the hero. */
export function TrustList() {
  return (
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
      {trust.map(({ icon: Icon, title, sub }) => (
        <li key={title} className="flex items-start gap-3">
          <Icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.4} aria-hidden />
          <span className="leading-snug">
            <span className="block font-medium">
              <T k={title} />
            </span>
            <span className="block text-sm text-muted-foreground">
              <T k={sub} />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function HeroSection({
  products,
  liveReelProducts = [],
}: {
  products: ProductCardData[];
  /** Reel product slugs that are live; their reels link to the product page. */
  liveReelProducts?: string[];
}) {
  const productTiles: Tile[] = products.map((p) => ({
    key: p.id,
    href: `/products/${p.slug}`,
    label: p.name,
    image: p.image,
  }));
  // Real Instagram clips take over the carousel once they're added to showcase.ts.
  const deskTiles: Tile[] = reels.length
    ? reels.map((r, i) => {
        const productHref = r.product && liveReelProducts.includes(r.product) ? `/products/${r.product}` : undefined;
        return {
          key: `reel-${i}`,
          href: productHref ?? r.instagram,
          label: r.caption,
          image: r.poster,
          video: r.video,
          play: r.full
            ? {
                src: r.full,
                poster: videoPoster(r.full) ?? r.poster,
                caption: r.caption,
                productHref,
                instagram: r.instagram,
              }
            : undefined,
        };
      })
    : productTiles;

  return (
    <section className="overflow-x-clip">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8 sm:pt-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:pt-12 xl:px-16">
        <div>
          <h1 className="hero-title font-normal">
            <T k="hero.h1a" /> <T k="hero.h1b" /> <T k="hero.h1c" />
          </h1>
          <p className="mt-6 max-w-[27rem] text-lg leading-relaxed text-balance text-muted-foreground">
            <T k="hero.sub" />
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/products"
              className="inline-flex h-13 items-center justify-center rounded-full bg-foreground px-8 font-medium whitespace-nowrap text-background transition-opacity hover:opacity-85 active:opacity-75 lg:px-6 xl:px-8"
            >
              <T k="hero.shop" />
            </Link>
            <Link
              href="/customize"
              className="inline-flex h-13 items-center justify-center rounded-full border border-foreground/25 px-8 font-medium whitespace-nowrap transition-colors hover:border-foreground active:bg-surface lg:px-6 xl:px-8"
            >
              <T k="nav.design" />
            </Link>
          </div>
          <div className="mt-9 space-y-1 text-sm text-muted-foreground">
            <p>
              <T k={site.features.pricing ? "hero.note" : "hero.noteChat"} />
            </p>
            <p className="lg:hidden">
              <T k="hero.badge" />
            </p>
            <p className="hidden lg:block">
              <T k="hero.eyebrow" />
            </p>
          </div>
        </div>

        {/* Desktop: a filmstrip that starts beside the text and runs off the right edge of the page */}
        {deskTiles.length > 0 && (
          <div className="hero-bleed hidden lg:block">
            <ReelCarousel tiles={deskTiles} />
          </div>
        )}
      </div>

      {/* Phones & tablets: a strip to swipe through */}
      {deskTiles.length > 0 && <ReelStrip tiles={deskTiles} />}
    </section>
  );
}
