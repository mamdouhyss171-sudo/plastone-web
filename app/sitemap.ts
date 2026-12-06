import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/specs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl;
  const now = new Date();

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: `${base}/en`,
          ar: `${base}/ar`,
        },
      },
    },
    {
      url: `${base}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${base}/en`,
          ar: `${base}/ar`,
        },
      },
    },
    {
      url: `${base}/ar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: `${base}/en`,
          ar: `${base}/ar`,
        },
      },
    },
  ];
}
