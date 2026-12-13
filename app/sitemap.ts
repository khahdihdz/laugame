import type { MetadataRoute } from "next";
import { CATEGORIES, PUBLISHED_GAMES } from "@/lib/games";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPages = ["", "/games", "/huong-dan-cai-dat", "/gioi-thieu", "/dieu-khoan"];
  return [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...CATEGORIES.map((cat) => ({
      url: `${base}/the-loai/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // Chỉ game đã đăng mới vào sitemap; game nháp bị loại bởi PUBLISHED_GAMES.
    ...PUBLISHED_GAMES.map((game) => ({
      url: `${base}/game/${game.slug}`,
      lastModified: new Date(`${game.updatedAt}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
