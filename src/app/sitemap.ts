import type { MetadataRoute } from "next";
import { getAllProductSlugs } from "@/server/queries/catalog";
import { site } from "@/config/site";
import { posts } from "@/content/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProductSlugs();
  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/products", changeFrequency: "daily", priority: 0.9 },
    { path: "/resin-art", changeFrequency: "weekly", priority: 0.9 },
    { path: "/customize", changeFrequency: "weekly", priority: 0.85 },
    { path: "/bulk-orders", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.75 },
    ...(site.features.blog ? [{ path: "/blog", changeFrequency: "weekly" as const, priority: 0.7 }] : []),
    { path: "/track", changeFrequency: "monthly", priority: 0.3 },
    { path: "/policies/shipping", changeFrequency: "yearly", priority: 0.3 },
    { path: "/policies/refunds", changeFrequency: "yearly", priority: 0.3 },
    { path: "/policies/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/policies/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const latestProductUpdate = products.reduce<Date | undefined>(
    (latest, p) => (!latest || p.updatedAt > latest ? p.updatedAt : latest),
    undefined
  );

  return [
    ...staticRoutes.map(({ path, changeFrequency, priority }) => ({
      url: `${site.url}${path}`,
      ...(latestProductUpdate && (path === "" || path === "/products" || path === "/resin-art")
        ? { lastModified: latestProductUpdate }
        : {}),
      changeFrequency,
      priority,
    })),
    ...(site.features.blog ? posts : []).map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...products.map((p) => ({
      url: `${site.url}/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
