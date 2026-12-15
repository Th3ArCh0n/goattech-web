import type { MetadataRoute } from "next";
import { sitemapPaths, siteUrl } from "@/lib/site-seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
