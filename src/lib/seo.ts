import type { Metadata } from "next";
import { site } from "@/config/site";
import { isVideoUrl } from "@/lib/media";

export interface OgBanner {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: "image/jpeg";
}

export const OG_BANNERS = {
  home: {
    url: "/images/og/home.jpg",
    width: 1200,
    height: 630,
    alt: `${site.name} — 3D printed lamps, decor, resin art & custom prints from Chennai, India`,
    type: "image/jpeg",
  },
  about: {
    url: "/images/og/about.jpg",
    width: 1200,
    height: 630,
    alt: `Meet the ${site.name} crew — Born at 2 AM in Chennai, printed with heart`,
    type: "image/jpeg",
  },
  shop: {
    url: "/images/og/shop.jpg",
    width: 1200,
    height: 630,
    alt: `Shop 3D printed lamps, clocks, desk decor & gifts at ${site.name}`,
    type: "image/jpeg",
  },
  resinArt: {
    url: "/images/og/resin-art.jpg",
    width: 1200,
    height: 630,
    alt: `Handcrafted resin art, ocean clocks, floral preservation & personalised gifts by ${site.name}`,
    type: "image/jpeg",
  },
  customize: {
    url: "/images/og/customize.jpg",
    width: 1200,
    height: 630,
    alt: `Design your own 3D printed keychain or upload an STL file for a custom print quote at ${site.name}`,
    type: "image/jpeg",
  },
  bulkOrders: {
    url: "/images/og/bulk-orders.jpg",
    width: 1200,
    height: 630,
    alt: `Bulk & corporate 3D printed gifts, event giveaways and branded merch from ${site.name}`,
    type: "image/jpeg",
  },
} as const satisfies Record<string, OgBanner>;

export type OgBannerKey = keyof typeof OG_BANNERS;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  banner?: OgBannerKey;
  image?: { url: string; alt: string; width?: number; height?: number };
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  robots?: Metadata["robots"];
  /** Use when setting the root/home title directly without the `%s | TheLayerUp` template. */
  absoluteTitle?: boolean;
}

/**
 * Resolves a product or custom image for Open Graph / Twitter cards.
 * Social scrapers (WhatsApp, X, Facebook, LinkedIn) do not render SVG or video URLs,
 * so those fall back cleanly to a 1200x630 raster banner.
 */
export function resolveSocialImage(url: string | null | undefined, fallback: OgBannerKey = "shop") {
  if (!url || isVideoUrl(url) || /\.svg(\?.*)?$/i.test(url)) {
    return OG_BANNERS[fallback];
  }
  return { url };
}

export function createPageMetadata({
  title,
  description,
  path,
  banner = "home",
  image,
  keywords,
  type = "website",
  publishedTime,
  robots,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const socialImage = image ?? OG_BANNERS[banner];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    ...(robots ? { robots } : {}),
    openGraph: {
      type,
      locale: "en_IN",
      siteName: site.name,
      url: canonical,
      title: fullTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
  };
}

/** Safely serialize JSON-LD so `</script>` sequences can never break out of the script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "OnlineStore"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/images/logo.png`,
      width: 640,
      height: 640,
    },
    image: `${site.url}${OG_BANNERS.home.url}`,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    sameAs: [site.social.instagram],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.contact.phone,
      email: site.contact.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil", "Hindi"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${site.url}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}
