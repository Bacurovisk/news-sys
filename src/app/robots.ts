import type { MetadataRoute } from "next";

// Cloudflare prepends its managed content-signals block to this file.
export default function robots(): MetadataRoute.Robots {
  const base = process.env.SITE_URL ?? "https://news.neojr.com";
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${base}/sitemap.xml` };
}
