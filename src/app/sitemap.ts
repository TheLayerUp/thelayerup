import type { MetadataRoute } from "next";
import { getAllProductSlugs } from "@/server/queries/catalog";
import { site } from "@/config/site";
import { posts } from "@/content/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProductSlugs();
  const staticPaths = [
    "",
    "/products",
    "/resin-art",
    "/customize",
    "/custom-order",
    "/bulk-orders",
    ...(site.features.blog ? ["/blog"] : []),
    "/about",
    "/contact",
    "/track",
    "/policies/shipping",
    "/policies/refunds",
    "/policies/privacy",
    "/policies/terms",
  ];
  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}` })),
    ...(site.features.blog ? posts : []).map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
    })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
