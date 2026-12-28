import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { allTools } from "@/data/tools-index";

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mytoolverse.vercel.app").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/contact", "/categories", "/privacy-policy", "/terms-of-service"].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.5,
  }));

  const categoryPages = categories
    .filter((category) => allTools.some((tool) => tool.category === category.slug && tool.isLive))
    .map((cat) => ({
      url: `${BASE_URL}/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // Only publish genuinely working tools in the XML sitemap. Coming-soon pages
  // remain accessible to visitors but are marked noindex in their metadata.
  const toolPages = allTools.filter((tool) => tool.isLive).map((tool) => ({
    url: `${BASE_URL}/tools/${tool.category}/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
