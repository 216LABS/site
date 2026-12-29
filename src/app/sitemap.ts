import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { sitePages } from "@/content/pages";
import { postPath, publishedResearch, publishedWriting } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...sitePages.map((page) => ({
      url: `${site.url}${page.path}`,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    { url: `${site.url}/writing`, changeFrequency: "weekly", priority: 0.6 },
    ...publishedWriting().map((p) => ({
      url: `${site.url}${postPath(p)}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${site.url}/research`, changeFrequency: "weekly", priority: 0.6 },
    ...publishedResearch().map((p) => ({
      url: `${site.url}${postPath(p)}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
