import type { MetadataRoute } from "next";
import { getCategories } from "@/lib/articles";
import { filtersToSearch } from "@/lib/filters";

// Read from the DB on each request: the build has no database.
export const dynamic = "force-dynamic";

// Only stable pages: home, one page per category, /fontes and /doar. "Carregar mais" (?cursor=) and searches stay out.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL ?? "https://news.neojr.com";
  const categories = await getCategories();
  return [
    { url: `${base}/`, changeFrequency: "hourly", priority: 1 },
    ...categories.map((c) => ({ url: `${base}/${filtersToSearch({ cat: c.slug })}`, changeFrequency: "hourly" as const, priority: 0.8 })),
    { url: `${base}/fontes`, changeFrequency: "weekly", priority: 0.3 },
    { url: `${base}/doar`, changeFrequency: "monthly", priority: 0.2 },
  ];
}
