import type { MetadataRoute } from "next";
import { ACTIVE_CATEGORIES, PUBLISHED_GAMES } from "@/lib/games";
import { POST_CATEGORIES, getAllPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPages = ["", "/choi", "/games", "/bai-viet", "/huong-dan-cai-dat", "/gioi-thieu", "/dieu-khoan"];
  return [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...ACTIVE_CATEGORIES.map((cat) => ({
      url: `${base}/the-loai/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...POST_CATEGORIES.map((cat) => ({
      url: `${base}/chuyen-muc/${cat.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // Chỉ bài đã đăng mới vào sitemap; bài nháp bị loại bởi getAllPosts().
    ...getAllPosts().map((post) => ({
      url: `${base}/bai-viet/${post.slug}`,
      lastModified: post.date ? new Date(`${post.date}T00:00:00Z`) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PUBLISHED_GAMES.filter((g) => g.fileType === "Web").map((game) => ({
      url: `${base}/choi/${game.slug}`,
      lastModified: new Date(`${game.updatedAt}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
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
