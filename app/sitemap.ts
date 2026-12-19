import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site-identity";
import { workIds } from "./lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    ...workIds.map((slug) => ({ url: `${siteUrl}/work/${slug}` })),
  ];
}
