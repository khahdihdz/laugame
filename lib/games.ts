import gamesData from "@/data/games.json";
import { normalizeText } from "./text";

export { normalizeText, formatDate } from "./text";

export type FileType = "APK" | "XAPK" | "APKS" | "Web";

export interface DownloadLink {
  label: string;
  provider: string;
  url: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface Game {
  slug: string;
  name: string;
  developer: string;
  publisher: string | null;
  categories: string[];
  tags: string[];
  shortDescription: string;
  description: string;
  features: string[];
  icon: string;
  banner: string;
  /** Ảnh thumbnail 1200x630 khi chia sẻ; bỏ trống thì dùng banner. */
  shareImage?: string;
  /** Mô tả thẻ chia sẻ (meta/OG/Twitter); bỏ trống thì dùng shortDescription. */
  shareDescription?: string;
  screenshots: string[];
  version: string;
  versionCode: number | null;
  packageName: string;
  fileType: FileType;
  fileSizeBytes: number;
  minAndroid: string;
  architectures: string[];
  languages: string[];
  offline: boolean;
  hasAds: boolean;
  hasInAppPurchases: boolean;
  rating: number | null;
  downloads: number;
  releasedAt: string;
  updatedAt: string;
  sha256: string | null;
  sourceUrl: string | null;
  downloadLinks: DownloadLink[];
  changelog: ChangelogEntry[];
  featured: boolean;
  status: "published" | "draft";
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  { slug: "hanh-dong", name: "Hành động", description: "Đánh đấm, bắn súng, phản xạ nhanh." },
  { slug: "nhap-vai", name: "Nhập vai (RPG)", description: "Lên cấp, rèn đồ, xây dựng nhân vật." },
  { slug: "chien-thuat", name: "Chiến thuật", description: "Điều binh, xây thành, tính toán từng nước đi." },
  { slug: "dua-xe", name: "Đua xe", description: "Tốc độ, đường phố và những pha vượt mặt." },
  { slug: "giai-do", name: "Giải đố", description: "Ghép hình, suy luận, chơi thư giãn." },
  { slug: "mo-phong", name: "Mô phỏng", description: "Nông trại, thành phố, đời sống thu nhỏ." },
  { slug: "the-thao", name: "Thể thao", description: "Bóng đá và các môn thể thao trên điện thoại." },
  { slug: "phieu-luu", name: "Phiêu lưu", description: "Khám phá thế giới, cốt truyện và kho báu." },
  { slug: "indie", name: "Indie", description: "Game độc lập, ý tưởng lạ, làm bằng đam mê." },
  { slug: "viet-hoa", name: "Việt hóa", description: "Game có tiếng Việt, dễ chơi dễ hiểu." },
];

export function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export const ALL_GAMES = gamesData as Game[];

/** Chỉ game đã đăng mới hiện ngoài web và vào sitemap; game nháp bị loại ở đây. */
export const PUBLISHED_GAMES: Game[] = ALL_GAMES.filter(
  (g) => g.status === "published",
);

export function getGame(slug: string): Game | undefined {
  return PUBLISHED_GAMES.find((g) => g.slug === slug);
}

export function gamesByCategory(slug: string): Game[] {
  return PUBLISHED_GAMES.filter((g) => g.categories.includes(slug));
}

/** Chỉ thể loại đang có game thật mới hiện trên giao diện và sitemap. */
export const ACTIVE_CATEGORIES: Category[] = CATEGORIES.filter(
  (cat) => gamesByCategory(cat.slug).length > 0,
);

export function relatedGames(game: Game, limit = 4): Game[] {
  return PUBLISHED_GAMES.filter(
    (g) => g.slug !== game.slug && g.categories.some((c) => game.categories.includes(c)),
  ).slice(0, limit);
}

export function isVietnamese(game: Game): boolean {
  return game.languages.includes("vi") || game.tags.includes("viet-hoa") || game.categories.includes("viet-hoa");
}

export function matchesQuery(game: Game, query: string): boolean {
  const q = normalizeText(query);
  if (!q) return true;
  const haystack = normalizeText(
    [
      game.name,
      game.developer,
      game.shortDescription,
      game.packageName,
      ...game.categories.map(categoryName),
      ...game.tags,
    ].join(" "),
  );
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "Chưa rõ";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const text = value >= 100 || unit === 0 ? value.toFixed(0) : value.toFixed(1).replace(".", ",");
  return `${text} ${units[unit]}`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString("vi-VN");
}

export function languageName(code: string): string {
  if (code === "vi") return "Tiếng Việt";
  if (code === "en") return "Tiếng Anh";
  return code;
}

/** Thống kê trang chủ tính trực tiếp từ dữ liệu đã đăng. */
export function siteStats(): { total: number; vietnamese: number; updatedLast30Days: number } {
  const now = Date.now();
  return {
    total: PUBLISHED_GAMES.length,
    vietnamese: PUBLISHED_GAMES.filter(isVietnamese).length,
    updatedLast30Days: PUBLISHED_GAMES.filter(
      (g) => now - new Date(`${g.updatedAt}T00:00:00Z`).getTime() <= 30 * 24 * 60 * 60 * 1000,
    ).length,
  };
}
