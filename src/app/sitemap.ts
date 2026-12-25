import type { MetadataRoute } from "next";
import { portfolioData as d } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = d.personal.siteUrl;
  const lastModified = new Date(d.lastUpdated);

  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      images: [
        `${siteUrl}/images/devaraj-hero.jpg`,
        `${siteUrl}/images/devaraj.jpg`,
        `${siteUrl}/og-image.png`,
      ],
    },
    ...d.projects.map((project) => ({
      url: `${siteUrl}/projects/${project.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [`${siteUrl}/og-image.png`],
    })),
    {
      url: `${siteUrl}${d.personal.resumeUrl}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
