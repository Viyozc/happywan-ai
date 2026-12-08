import type { MetadataRoute } from "next";
import { NAV_LINKS } from "@/lib/constants";
import { GUIDE_LINKS } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-08");
  const tools = NAV_LINKS.map((link) => ({
    url: absoluteUrl(link.href),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const guides = GUIDE_LINKS.map((link) => ({
    url: absoluteUrl(link.href),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...tools,
    ...guides,
  ];
}
