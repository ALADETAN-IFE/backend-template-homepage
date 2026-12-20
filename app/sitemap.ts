import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { GUIDES } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/builder", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/docs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/docs/architecture", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/docs/authentication", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/docs/validation-and-security", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/docs/deployment", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/guides", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/changelog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/discussions", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" as const },
  ];

  const guideRoutes = GUIDES.map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...guideRoutes,
  ];
}
