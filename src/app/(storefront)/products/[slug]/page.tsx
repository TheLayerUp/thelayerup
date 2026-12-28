import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck, Hammer, ChevronRight, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import ProductGrid from "@/components/catalog/ProductGrid";
import ProductGallery from "@/components/catalog/ProductGallery";
import AddToCart from "@/components/catalog/AddToCart";
import WishlistButton from "@/components/catalog/WishlistButton";
import PincodeCheck from "@/components/catalog/PincodeCheck";
import ModelViewer from "@/components/catalog/ModelViewer";
import { L, T } from "@/i18n/LanguageProvider";
import type { Key } from "@/i18n/dict";
import { prisma } from "@/server/db";
import { getSession } from "@/server/session";
import { getProductBySlug, getRelatedProducts, RESIN_PREFIX } from "@/server/queries/catalog";
import { formatDate, formatPrice } from "@/lib/utils";
import { contactLinks, site, whatsappLink } from "@/config/site";
import { isVideoUrl } from "@/lib/media";
import { licenseLabel, requiresCredit } from "@/lib/makerworld";
import { breadcrumbJsonLd, createPageMetadata, resolveSocialImage, serializeJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found", robots: { index: false, follow: false } };
  const isResin = product.category.slug.startsWith(RESIN_PREFIX);
  const socialImg = resolveSocialImage(product.coverImage, isResin ? "resinArt" : "shop");
  const description = product.description.replace(/\s+/g, " ").trim().slice(0, 160);
  return createPageMetadata({
    title: product.name,
    description,
    path: `/products/${product.slug}`,
    image: {
      ...socialImg,
      alt: `${product.name} — ${site.name}`,
    },
  });
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const showPricing = site.features.pricing;
  // Resin Art is a separate made-to-order collection, while still using the shared detail route.
  const resin = product.category.slug.startsWith(RESIN_PREFIX);
  const discount =
    showPricing && product.compareAtPrice
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;
  const related = await getRelatedProducts(product.id, product.categoryId, resin);
  const productUrl = `${site.url}/products/${product.slug}`;
  const whatsappEnquiry = whatsappLink(
    `Hi ${site.name}! I'm interested in "${product.name}" (${productUrl}). Could you share the price and availability?`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.imageUrls.filter((u) => !isVideoUrl(u)).map((u) => new URL(u, site.url).toString()),
    sku: product.id,
    brand: { "@type": "Brand", name: site.name },
    ...(showPricing
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: product.price,
            availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: productUrl,
          },
        }
      : {}),
    ...(product.reviewCount > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating.toFixed(1),
        reviewCount: product.reviewCount,
      },
    }),
  };

  const breadcrumbData = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: resin ? "Resin Art" : "Shop", path: resin ? "/resin-art" : "/products" },
    { name: product.category.name, path: resin ? "/resin-art" : `/products?category=${product.category.slug}` },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  const specs = [
    { label: "pdp.material", value: product.material },
    { label: "pdp.colour", value: product.color },
    { label: "pdp.dimensions", value: product.dimensions },
    { label: "pdp.weight", value: product.weightGrams ? `${product.weightGrams} g` : null },
  ].filter((s) => s.value);

  return (
    <div className="mx-auto max-w-7xl min-w-0 px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([jsonLd, breadcrumbData]) }}
      />

      <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link href={resin ? "/resin-art" : "/products"} className="hover:text-foreground">
          {resin ? <T k="nav.resin" /> : "Shop"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={resin ? "/resin-art" : `/products?category=${product.category.slug}`}
          className="hover:text-foreground"
        >
          <L en={product.category.name} hi={product.category.nameHi} />
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="line-clamp-1 text-foreground">
          <L en={product.name} hi={product.nameHi} />
        </span>
      </nav>

      <div className="grid min-w-0 gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0 space-y-3 lg:sticky lg:top-28 lg:self-start">
          <ProductGallery images={product.imageUrls} name={product.name} />
          {product.modelUrl && <ModelViewer src={product.modelUrl} name={product.name} poster={product.coverImage} />}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            {discount > 0 && <Badge>-{discount}% off</Badge>}
            {showPricing && product.stock === 0 && <Badge variant="secondary">Sold out</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            <L en={product.name} hi={product.nameHi} />
          </h1>

          {product.reviewCount > 0 && (
            <a href="#reviews" className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Stars rating={product.rating} />
              {product.rating.toFixed(1)} · {product.reviewCount} review{product.reviewCount === 1 ? "" : "s"}
            </a>
          )}

          {showPricing ? (
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                <T k="pdp.taxes" />
              </span>
            </div>
          ) : (
            <p className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-primary/25 bg-primary/8 px-4 py-2.5 text-sm text-foreground">
              <MessageCircle className="h-4 w-4 shrink-0 text-primary" />
              <T k="pdp.priceNote" />
            </p>
          )}

          <p className="mt-6 leading-relaxed whitespace-pre-line text-muted-foreground">
            <L en={product.description} hi={product.descriptionHi} />
          </p>

          {product.features.length > 0 && (
            <ul className="mt-5 space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex-1">
              {showPricing ? (
                <>
                  <AddToCart
                    product={{
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      nameHi: product.nameHi,
                      price: product.price,
                      image: product.coverImage,
                      maxStock: product.stock,
                    }}
                  />
                  {product.stock > 0 && product.stock <= product.lowStockAt && (
                    <p className="mt-3 text-sm font-medium text-warning">
                      Only {product.stock} left — each batch is printed in small runs.
                    </p>
                  )}
                </>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappEnquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "glow", size: "xl", className: "w-full sm:flex-1" })}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <T k="pdp.inquireWhatsapp" />
                  </a>
                  <a
                    href={contactLinks.instagramDm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "outline", size: "xl", className: "w-full sm:flex-1" })}
                  >
                    <InstagramIcon className="h-5 w-5" />
                    <T k="pdp.inquireInstagram" />
                  </a>
                </div>
              )}
            </div>
            {site.features.wishlist && (
              <Suspense fallback={<WishlistButton productId={product.id} initial={false} />}>
                <WishlistToggle productId={product.id} />
              </Suspense>
            )}
          </div>

          {(product.stock > 0 || !showPricing) && <PincodeCheck productionDays={{ min: 3, max: 5 }} />}

          {specs.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-5">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    <T k={s.label as Key} />
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* CC BY licences allow selling prints as long as the designer is credited. */}
          {product.sourceUrl && product.sourceCreator && requiresCredit(product.sourceLicense) && (
            <p className="mt-4 text-xs text-muted-foreground">
              <T k="pdp.designBy" />{" "}
              <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {product.sourceCreator}
              </a>{" "}
              ({licenseLabel(product.sourceLicense)})
            </p>
          )}

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
            {[
              { icon: Truck, label: "pdp.trustShipping" },
              {
                icon: showPricing ? ShieldCheck : MessageCircle,
                label: showPricing ? "pdp.trustSecure" : "pdp.trustChat",
              },
              { icon: Hammer, label: resin ? "resin.processMake" : "pdp.trustPrinted" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-2 rounded-2xl border border-border p-3">
                <b.icon className="h-5 w-5 text-primary" />
                <T k={b.label as Key} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {!resin && (
        <section id="reviews" className="mt-16 border-t border-border pt-12">
          <h2 className="text-2xl font-bold">
            <T k="pdp.reviews" />
          </h2>
          {product.reviews.length === 0 ? (
            <p className="mt-3 text-muted-foreground">
              <T k="pdp.noReviews" />
            </p>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {product.reviews.map((r) => (
                <article key={r.id} className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <Stars rating={r.rating} />
                    <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>
                  </div>
                  {r.comment && <p className="mt-3 text-sm leading-relaxed">{r.comment}</p>}
                  <p className="mt-3 text-xs font-medium text-muted-foreground">
                    {r.user.name ?? "Customer"}
                    {r.isVerifiedPurchase && <span className="ml-2 text-success">✓ Verified purchase</span>}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {related.length > 0 && (
        <div className="mt-16 border-t border-border pt-12">
          <ProductGrid products={related} title={<T k="pdp.related" />} />
        </div>
      )}
    </div>
  );
}

/** Per-user, so it streams in after the cached product details. */
async function WishlistToggle({ productId }: { productId: string }) {
  const session = await getSession();
  const saved = session?.user?.id
    ? Boolean(
        await prisma.wishlistItem.findUnique({
          where: { userId_productId: { userId: session.user.id, productId } },
          select: { id: true },
        })
      )
    : false;
  return <WishlistButton productId={productId} initial={saved} />;
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${rating.toFixed(1)} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? "fill-primary text-primary" : "text-border"}`} />
      ))}
    </span>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
      <Skeleton className="aspect-square rounded-3xl" />
      <div className="space-y-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
    </div>
  );
}
