import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, Camera, Palette, PenLine, Ruler, Sparkles } from "lucide-react";
import Link from "next/link";
import ProductGrid, { ProductGridSkeleton } from "@/components/catalog/ProductGrid";
import ResinSearch from "@/components/catalog/ResinSearch";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { site } from "@/config/site";
import { T } from "@/i18n/LanguageProvider";
import type { Key } from "@/i18n/dict";
import { cn } from "@/lib/utils";
import { getCatalog, type ProductCardData } from "@/server/queries/catalog";

/** What a customer can personalise in a section. Every section can be made in any colour. */
type Custom = "name" | "letter" | "photo";
/** cover: the card photo, from public/images/resin-art/covers/. Without one, the first product's photo. */
type Section = { category: string; title: Key; id: string; custom?: Custom[]; cover?: string };
type Tab = { id: string; title: Key; sections: Section[]; cover?: string };
const COVER = (file: string) => `/images/resin-art/covers/${file}`;

/**
 * Tabs across the top, and inside each tab one category card per section, in this order.
 * Clicking a card shows every product in that category, with its sizes and what can be personalised.
 * Put a product in one of these categories (prisma/data/resin.ts or the admin panel) to show it.
 * Empty sections are hidden.
 */
const TABS: Tab[] = [
  {
    id: "keychains",
    title: "resin.tabKeychains",
    cover: COVER("alphabet-keychains.jpg"),
    sections: [
      { category: "resin-keychains", title: "resin.keychains", id: "keychains", custom: ["letter"] },
      {
        category: "resin-embossed-keychains",
        title: "resin.embossedKeychains",
        id: "embossed-sticker",
        custom: ["letter"],
      },
      {
        category: "resin-name-keychains",
        title: "resin.nameKeychains",
        id: "with-names",
        custom: ["letter", "name"],
        cover: COVER("alphabet-name-keychains.jpg"),
      },
      {
        category: "resin-circle-name-keychains",
        title: "resin.circleNameKeychains",
        id: "circle-with-names",
        custom: ["name"],
      },
      {
        category: "resin-circle-name-charm-keychains",
        title: "resin.circleNameCharmKeychains",
        id: "circle-with-names-and-charms",
        custom: ["name"],
      },
      { category: "resin-charm-keychains", title: "resin.charmKeychains", id: "with-charms", custom: ["letter"] },
      {
        category: "resin-name-charm-keychains",
        title: "resin.nameCharmKeychains",
        id: "with-names-and-charms",
        custom: ["letter", "name"],
      },
      { category: "resin-double-decker", title: "resin.doubleDecker", id: "double-decker", custom: ["letter", "name"] },
      { category: "resin-couple-keychains", title: "resin.coupleKeychains", id: "couple", custom: ["name"] },
      {
        category: "resin-photo-keychains",
        title: "resin.photoKeychains",
        id: "photo",
        custom: ["photo"],
        cover: COVER("photo-keychains.jpg"),
      },
      {
        category: "resin-spotify-keychains",
        title: "resin.spotifyKeychains",
        id: "spotify",
        custom: ["photo", "name"],
      },
      { category: "resin-baby-foot-keychains", title: "resin.babyFootKeychains", id: "baby-foot", custom: ["name"] },
    ],
  },
  {
    id: "rose",
    title: "resin.tabRose",
    cover: COVER("rose-preservation.jpg"),
    sections: [
      { category: "resin-rose-keychains", title: "resin.roseKeychains", id: "rose-keychains", custom: ["letter"] },
      {
        category: "resin-rose-name-charm-keychains",
        title: "resin.roseNameCharmKeychains",
        id: "rose-with-names-and-charms",
        custom: ["letter", "name"],
      },
      {
        category: "resin-rose-circle-keychains",
        title: "resin.roseCircleKeychains",
        id: "rose-circle",
        custom: ["name"],
      },
      {
        category: "resin-rose-circle-charm-keychains",
        title: "resin.roseCircleCharmKeychains",
        id: "rose-circle-with-charms",
        custom: ["name"],
      },
    ],
  },
  {
    id: "frames",
    title: "resin.tabFrames",
    sections: [
      { category: "resin-heart-frames", title: "resin.heartFrames", id: "heart", custom: ["photo", "name"] },
      { category: "resin-agate-frames", title: "resin.agateFrames", id: "agate", custom: ["photo", "name"] },
      {
        category: "resin-small-agate-frames",
        title: "resin.smallAgateFrames",
        id: "small-agate",
        custom: ["photo", "name"],
      },
      { category: "resin-circle-frames", title: "resin.circleFrames", id: "circle", custom: ["photo", "name"] },
      {
        category: "resin-big-circle-frames",
        title: "resin.bigCircleFrames",
        id: "big-circle",
        custom: ["photo", "name"],
      },
      { category: "resin-hexagon-frames", title: "resin.hexagonFrames", id: "hexagon", custom: ["photo", "name"] },
      { category: "resin-square-frames", title: "resin.squareFrames", id: "square", custom: ["photo", "name"] },
    ],
  },
  {
    id: "bookmarks",
    title: "resin.tabBookmarks",
    sections: [{ category: "resin-bookmarks", title: "resin.bookmarks", id: "bookmarks", custom: ["name"] }],
  },
  {
    id: "clocks",
    title: "resin.tabClocks",
    sections: [{ category: "resin-clocks", title: "resin.clocks", id: "clocks", custom: ["photo", "name"] }],
  },
  {
    id: "decor",
    title: "resin.tabDecor",
    sections: [
      { category: "resin-stands-led", title: "resin.standsLed", id: "stands-led", custom: ["name"] },
      { category: "resin-stands", title: "resin.stands", id: "stands", custom: ["name"] },
      { category: "resin-decor", title: "resin.decor", id: "decor" },
      { category: "resin-coasters", title: "resin.coasters", id: "coasters" },
    ],
  },
  {
    id: "bulk",
    title: "resin.tabBulk",
    sections: [{ category: "resin-bulk", title: "resin.bulk", id: "bulk", custom: ["name"] }],
  },
];

const CUSTOM_NOTE: Record<Custom, { k: Key; icon: typeof Palette }> = {
  letter: { k: "resin.customLetter", icon: PenLine },
  name: { k: "resin.customName", icon: PenLine },
  photo: { k: "resin.customPhoto", icon: Camera },
};

import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Resin Art & Memory Keepsakes",
  description:
    "Personalised resin art, ocean wall clocks, floral preservation, photo frames and handmade gifts from Chennai, shipped across India.",
  path: "/resin-art",
  banner: "resinArt",
  keywords: [
    "resin art Chennai",
    "handmade resin gifts India",
    "resin ocean wall clock",
    "flower preservation resin India",
    "personalised resin keychains",
  ],
});

const COLLECTIONS_URL = "/resin-art#collection";
const tabUrl = (tab: Tab) => `/resin-art?tab=${tab.id}#collection`;

export default function ResinArtPage({ searchParams }: PageProps<"/resin-art">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Intro />

      <section id="collection" className="scroll-mt-24 pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            <T k="resin.collectionTitle" />
          </h2>
          <p className="mt-3 text-muted-foreground">
            <T k="resin.collectionText" />
          </p>
        </div>

        {/* Which collection is open is request data, so it streams in. */}
        <Suspense
          fallback={
            <>
              <ResinSearch />
              <ProductGridSkeleton />
            </>
          }
        >
          <Collection searchParams={searchParams} />
        </Suspense>
      </section>

      <About />
    </div>
  );
}

/** A compact, practical introduction that explains the custom-order timeline. */
function Intro() {
  const whatsapp = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.name}! I'd like a custom resin piece.`
  )}`;

  return (
    <section className="overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-surface p-5 sm:p-10 lg:p-12">
      <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-primary-strong uppercase">
            <T k="resin.heroEyebrow" />
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            <T k="resin.heroTitle" />
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            <T k="resin.heroWelcome" />
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#collection" className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}>
              <T k="resin.explore" />
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg", variant: "outline", className: "w-full gap-2 sm:w-auto" })}
            >
              <WhatsAppIcon className="h-5 w-5" />
              <T k="resin.customiseWhatsApp" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background/75 p-4 shadow-sm sm:p-6">
          <p className="text-sm font-semibold tracking-wide text-primary-strong uppercase">
            <T k="resin.processTitle" />
          </p>
          <ol className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary-strong">
                1
              </span>
              <div>
                <p className="font-semibold">
                  <T k="resin.processChoose" />
                </p>
                <p className="mt-1 text-[13px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                  <T k="resin.processChooseText" />
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary-strong">
                2
              </span>
              <div>
                <p className="font-semibold">
                  <T k="resin.processMake" />
                </p>
                <p className="mt-1 text-[13px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                  <T k="resin.processMakeText" />
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary-strong">
                3
              </span>
              <div>
                <p className="font-semibold">
                  <T k="resin.processShip" />
                </p>
                <p className="mt-1 text-[13px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                  <T k="resin.processShipText" />
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

/** What we create, how to make it yours, and how ordering works. */
function About() {
  return (
    <section className="mt-20 space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold">
            <T k="resin.createTitle" />
          </h2>
          <p className="mt-4 leading-8 whitespace-pre-line">
            <T k="resin.createList" />
          </p>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold">
              <T k="resin.yoursTitle" />
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              <T k="resin.yoursText" />
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold">
              <T k="resin.orderTitle" />
            </h2>
            <p className="mt-3 leading-8 whitespace-pre-line text-muted-foreground">
              <T k="resin.orderList" />
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-primary/20 bg-primary/10 px-6 py-10 text-center sm:px-12">
        <p className="mx-auto max-w-2xl leading-relaxed text-foreground/85">
          <T k="resin.closing" />
        </p>
        <p className="mt-6 leading-8 whitespace-pre-line text-foreground/85">
          <T k="resin.facts" />
          {"\n"}📲 Instagram:{" "}
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-strong underline"
          >
            {site.social.instagramHandle}
          </a>
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-foreground/75">
          <T k="resin.support" />
        </p>
        <p className="mt-8 text-2xl font-bold tracking-wide text-foreground">{site.name.toUpperCase()}</p>
        <p className="mt-2 text-foreground/75 italic">
          <T k="resin.tagline" />
        </p>
      </div>
    </section>
  );
}

type Filled = Section & { products: ProductCardData[] };

/** A tab's sections that have products, each with its products. */
async function loadTab(tab: Tab): Promise<Filled[]> {
  const results = await Promise.all(
    tab.sections.map(async (s) => ({ ...s, products: await getCatalog({ category: s.category, sort: "featured" }) }))
  );
  return results.filter((s) => s.products.length > 0);
}

async function Collection({ searchParams }: Pick<PageProps<"/resin-art">, "searchParams">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const tab = TABS.find((t) => t.id === one(sp.tab));
  const cat = one(sp.cat);
  const q = one(sp.q)?.trim().slice(0, 80);

  return (
    <>
      <ResinSearch key={q} initial={q} />
      <Suspense fallback={<div className="mb-8 h-10" />}>
        <CollectionNav activeTab={tab?.id} />
      </Suspense>
      {q ? (
        <Suspense key={`q/${q}`} fallback={<ProductGridSkeleton />}>
          <SearchResults q={q} />
        </Suspense>
      ) : tab ? (
        <Suspense key={`${tab.id}/${cat ?? ""}`} fallback={<ProductGridSkeleton />}>
          <TabContent tab={tab} cat={cat} />
        </Suspense>
      ) : (
        <Suspense fallback={<ProductGridSkeleton />}>
          <Collections />
        </Suspense>
      )}
    </>
  );
}

/** Only the seven top-level collections live in this navigation. Subcategories appear as cards after selection. */
async function CollectionNav({ activeTab }: { activeTab?: string }) {
  const tabs = await Promise.all(TABS.map(async (t) => ({ tab: t, filled: await loadTab(t) })));
  const shown = tabs.filter((t) => t.filled.length > 0);
  return (
    <nav
      className="-mx-4 mb-10 flex max-w-5xl [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-2 sm:mx-auto sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
      aria-label="Resin art collections"
    >
      <Link
        href={COLLECTIONS_URL}
        aria-current={!activeTab ? "page" : undefined}
        className={cn(
          "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
          !activeTab
            ? "border-foreground bg-foreground text-background"
            : "border-border bg-surface text-muted-foreground hover:border-foreground/40 hover:text-foreground"
        )}
      >
        <T k="resin.allCollections" />
      </Link>
      {shown.map(({ tab }) => {
        const active = tab.id === activeTab;
        return (
          <Link
            key={tab.id}
            href={tabUrl(tab)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
              active
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-surface text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            )}
          >
            <T k={tab.title} />
          </Link>
        );
      })}
    </nav>
  );
}

/** The top level: one photo card per collection (Keychains, Rose Preservation, Frames…). */
async function Collections() {
  const tabs = await Promise.all(TABS.map(async (t) => ({ tab: t, filled: await loadTab(t) })));
  const shown = tabs.filter((t) => t.filled.length > 0);
  if (shown.length === 0) return <Empty />;

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      {shown.map(({ tab, filled }, i) => (
        <PhotoCard
          key={tab.id}
          href={tabUrl(tab)}
          image={tab.cover ?? filled[0].products[0].image}
          priority={i < 4}
          title={<T k={tab.title} />}
          badge={
            <>
              {filled.reduce((n, s) => n + s.products.length, 0)} <T k="resin.designs" />
            </>
          }
          sub={
            filled.length > 1 ? (
              <>
                {filled.length} <T k="resin.categories" />
              </>
            ) : null
          }
        />
      ))}
    </div>
  );
}

/** A square photo with a count on it and a title below: used for collections and their categories. */
function PhotoCard({
  href,
  image,
  title,
  badge,
  sub,
  priority,
}: {
  href: string;
  image: string;
  title: React.ReactNode;
  badge: React.ReactNode;
  sub?: React.ReactNode;
  priority?: boolean;
}) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface-2">
        <Image
          src={image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 bottom-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold shadow">
          {badge}
        </span>
      </div>
      <div className="px-1 pt-3">
        <h3 className="text-sm font-semibold transition-colors group-hover:text-primary-strong sm:text-lg">{title}</h3>
        {sub && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:text-sm">{sub}</p>}
      </div>
    </Link>
  );
}

function BackLink({ href, label }: { href: string; label: Key }) {
  return (
    <Link
      href={href}
      className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="h-4 w-4" />
      <T k={label} />
    </Link>
  );
}

/** Resin Art products only, matched on name, description and category. */
async function SearchResults({ q }: { q: string }) {
  const products = await getCatalog({ q, onlyResin: true, sort: "featured" });
  return (
    <section>
      <BackLink href={COLLECTIONS_URL} label="resin.allCollections" />
      <h2 className="mb-6 text-2xl font-bold">
        <T k="resin.resultsFor" /> “{q}”{" "}
        <span className="text-lg font-medium text-muted-foreground">
          ({products.length} <T k="resin.designs" />)
        </span>
      </h2>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className="text-muted-foreground">
          <T k="resin.noResults" />
        </p>
      )}
    </section>
  );
}

/** The sizes made in a category, most common first. */
function sizesOf(products: ProductCardData[]) {
  const count = new Map<string, number>();
  for (const p of products) if (p.dimensions) count.set(p.dimensions, (count.get(p.dimensions) ?? 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([d]) => d);
}

/** Inside a collection: one photo card per category, or straight to the products if there's only one. */
async function TabContent({ tab, cat }: { tab: Tab; cat?: string }) {
  const filled = await loadTab(tab);
  if (filled.length === 0) return <Empty />;

  const chosen = filled.find((s) => s.id === cat);
  if (chosen || filled.length === 1) {
    return <CategoryView tab={tab} section={chosen ?? filled[0]} inTab={filled.length > 1} />;
  }

  return (
    <>
      <BackLink href={COLLECTIONS_URL} label="resin.allCollections" />
      <h2 className="text-2xl font-bold sm:text-3xl">
        <T k={tab.title} />
      </h2>
      <p className="mt-1 mb-6 text-muted-foreground">
        <T k="resin.pickCategory" />
      </p>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {filled.map((s, i) => (
          <PhotoCard
            key={s.id}
            href={`/resin-art?tab=${tab.id}&cat=${s.id}#collection`}
            image={s.cover ?? s.products[0].image}
            priority={i < 4}
            title={<T k={s.title} />}
            badge={
              <>
                {s.products.length} <T k="resin.designs" />
              </>
            }
            sub={sizesOf(s.products).slice(0, 2).join(" · ") || null}
          />
        ))}
      </div>
    </>
  );
}

/** Every product in one category, with its sizes and what the customer can personalise. */
function CategoryView({ tab, section, inTab }: { tab: Tab; section: Filled; inTab: boolean }) {
  const sizes = sizesOf(section.products);
  const notes = [
    { k: "resin.customColour" as Key, icon: Palette },
    ...(section.custom ?? []).map((c) => CUSTOM_NOTE[c]),
  ];

  return (
    <section>
      <BackLink
        href={inTab ? tabUrl(tab) : COLLECTIONS_URL}
        label={inTab ? "resin.allCategories" : "resin.allCollections"}
      />
      <h2 className="text-2xl font-bold sm:text-3xl">
        <T k={section.title} />{" "}
        <span className="text-lg font-medium text-muted-foreground">
          ({section.products.length} <T k="resin.designs" />)
        </span>
      </h2>

      <div className="mt-5 mb-8 grid gap-4 rounded-2xl border border-border bg-surface p-5 md:grid-cols-2">
        {sizes.length > 0 && (
          <div>
            <p className="flex items-center gap-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              <Ruler className="h-4 w-4 text-primary" />
              <T k="resin.size" />
            </p>
            <ul className="mt-2 space-y-1 text-sm font-medium">
              {sizes.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        )}
        <ul className="space-y-2 text-sm">
          {notes.map((n) => (
            <li key={n.k} className="flex items-start gap-2.5">
              <n.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <T k={n.k} />
            </li>
          ))}
          <li className="text-muted-foreground">
            <T k="resin.customAsk" />
          </li>
        </ul>
      </div>

      <ProductGrid products={section.products} />
    </section>
  );
}

function Empty() {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-20 text-center">
      <Sparkles className="h-12 w-12 text-muted-foreground" />
      <p className="mt-4 text-lg font-medium">
        <T k="resin.empty" />
      </p>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        <T k="resin.emptySub" />
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/products" className={buttonVariants({ variant: "outline" })}>
          <T k="nav.shop" />
        </Link>
        <Link href="/customize#custom-print" className={buttonVariants()}>
          <T k="nav.custom" />
        </Link>
      </div>
    </div>
  );
}
