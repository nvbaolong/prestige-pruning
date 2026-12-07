import type { MetadataRoute } from "next";
import {
  getArticlesByBrand,
  getArticleHref,
  type BrandKey,
} from "@/data/news";

const BASE_URL = "https://prestige-pruning.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const brands: BrandKey[] = ["pruning", "home-trees", "arborist-reports"];

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/home-trees`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/arborist-reports`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/news`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/home-trees/news`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/arborist-reports/news`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  for (const brand of brands) {
    for (const article of getArticlesByBrand(brand)) {
      pages.push({
        url: `${BASE_URL}${getArticleHref(brand, article.slug)}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return pages;
}
