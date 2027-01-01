import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const lastModified = "2027-01-01";

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/tentang/", changeFrequency: "monthly", priority: 0.9 },
    { path: "/ekosistem/", changeFrequency: "weekly", priority: 0.9 },
    { path: "/komunitas/", changeFrequency: "monthly", priority: 0.85 },
    { path: "/program/", changeFrequency: "weekly", priority: 0.85 },
    { path: "/nilai/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/perjalanan/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/bergabung/", changeFrequency: "weekly", priority: 0.95 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
