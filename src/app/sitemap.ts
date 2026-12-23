import type { MetadataRoute } from "next";
import { pageLastModified } from "@/data/page-lastmod";
import { siteConfig } from "@/data/site";
import { getAllProjectSlugs } from "@/lib/projects";

function pageEntry(
  path: string,
  changeFrequency: "monthly" | "yearly",
  priority: number,
): MetadataRoute.Sitemap[number] {
  const lastModified = pageLastModified[path || "/"];

  return {
    url: `${siteConfig.url}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/work",
    "/services",
    "/services/commercial-video-production",
    "/services/music-video-production",
    "/services/fashion-sports-campaign-production",
    "/services/automotive-video-production",
    "/services/film-episodic-production",
    "/about",
    "/contact",
  ].map((path) => pageEntry(path, "monthly", path === "" ? 1 : 0.8));

  const projectPages = getAllProjectSlugs().map((slug) =>
    pageEntry(`/work/${slug}`, "yearly", 0.6),
  );

  return [...staticPages, ...projectPages];
}
