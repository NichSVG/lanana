import type { MetadataRoute } from "next";
import { getSuiteSlugs } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getSuiteSlugs();
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    ...slugs.map((slug) => ({ url: `${siteUrl}/rooms/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
