import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { SITE } from "@/lib/seo";

// Every page Google should find: shop pages, categories, collections and each product with its photos.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, categories, collections } = await getCatalog();
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "daily") => ({ url: `${SITE}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("", 1),
    page("/shop", 0.9),
    ...categories.map((c) => page(`/jewellery/${c.slug}`, 0.9)),
    page("/new-arrivals", 0.8), page("/best-sellers", 0.8), page("/men", 0.8), page("/kids", 0.8), page("/gifts", 0.8),
    page("/silver-rate", 0.8),
    ...collections.map((c) => page(`/collections/${c.slug}`, 0.7, "weekly")),
    ...products.map((p) => ({
      url: `${SITE}/product/${p.slug}`,
      lastModified: p.created_at ? new Date(p.created_at) : now,
      changeFrequency: "daily" as const,
      priority: 0.7,
      // Image addresses go into the XML as they are, so "&" must be escaped.
      images: (p.images ?? []).slice(0, 5).map((u) => u.replace(/&/g, "&amp;")),
    })),
    page("/about", 0.5, "monthly"), page("/contact", 0.6, "monthly"), page("/faq", 0.5, "monthly"), page("/delivery-returns", 0.4, "monthly"),
    page("/terms", 0.2, "monthly"), page("/privacy", 0.2, "monthly"),
  ];
}
export const revalidate = 3600;
