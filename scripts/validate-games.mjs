#!/usr/bin/env node
// Kiểm tra data/games.json trước khi build/push. Chạy: npm run validate:games
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const games = JSON.parse(readFileSync(join(root, "data/games.json"), "utf8"));

const CATEGORY_SLUGS = new Set([
  "hanh-dong", "nhap-vai", "chien-thuat", "dua-xe", "giai-do",
  "mo-phong", "the-thao", "phieu-luu", "indie", "viet-hoa",
]);
const FILE_TYPES = new Set(["APK", "XAPK", "APKS", "Web"]);
const errors = [];
const seenSlugs = new Set();

function fail(slug, message) {
  errors.push(`[${slug || "?"}] ${message}`);
}
function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
function checkLocalImage(slug, field, path) {
  if (typeof path !== "string" || !path.startsWith("/")) {
    fail(slug, `${field} phải là đường dẫn local bắt đầu bằng "/" (đang là: ${path})`);
    return;
  }
  // shareImage có thể là PNG sinh động qua route /thumbnail/<slug>.png
  // (app/thumbnail/[slug]/route.tsx) thay vì file tĩnh trong public/.
  const cleanPath = path.split("?")[0];
  if (field === "shareImage" && cleanPath === `/thumbnail/${slug}.png`) {
    if (!existsSync(join(root, "app", "thumbnail", "[slug]", "route.tsx"))) {
      fail(slug, `${field} trỏ route thumbnail động nhưng thiếu app/thumbnail/[slug]/route.tsx`);
    }
    return;
  }
  if (!existsSync(join(root, "public", cleanPath))) {
    fail(slug, `${field} không tồn tại trong public/: ${path}`);
  }
}

if (!Array.isArray(games) || games.length === 0) {
  console.error("data/games.json phải là mảng có ít nhất 1 game.");
  process.exit(1);
}

for (const game of games) {
  const slug = game.slug;
  if (typeof slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail(slug, "slug chỉ gồm chữ thường không dấu, số và dấu gạch ngang.");
  }
  if (seenSlugs.has(slug)) fail(slug, "slug bị trùng.");
  seenSlugs.add(slug);

  const requiredFields = ["name", "developer", "shortDescription", "description", "version"];
  if (game.fileType !== "Web") requiredFields.push("packageName", "minAndroid");
  for (const field of requiredFields) {
    if (typeof game[field] !== "string" || game[field].trim() === "") {
      fail(slug, `thiếu trường bắt buộc: ${field}`);
    }
  }
  if (!Array.isArray(game.categories) || game.categories.length === 0) {
    fail(slug, "categories phải có ít nhất 1 thể loại.");
  } else {
    for (const cat of game.categories) {
      if (!CATEGORY_SLUGS.has(cat)) fail(slug, `thể loại không hợp lệ: ${cat}`);
    }
  }
  if (!FILE_TYPES.has(game.fileType)) fail(slug, `fileType phải là APK/XAPK/APKS/Web (đang là: ${game.fileType})`);
  if (typeof game.fileSizeBytes !== "number" || !Number.isFinite(game.fileSizeBytes) || game.fileSizeBytes <= 0) {
    fail(slug, "fileSizeBytes phải là số byte dương.");
  }
  if (!isValidDate(game.releasedAt)) fail(slug, `releasedAt sai định dạng YYYY-MM-DD: ${game.releasedAt}`);
  if (!isValidDate(game.updatedAt)) fail(slug, `updatedAt sai định dạng YYYY-MM-DD: ${game.updatedAt}`);
  if (game.sha256 !== null && game.sha256 !== undefined) {
    if (typeof game.sha256 !== "string" || !/^[0-9a-fA-F]{64}$/.test(game.sha256)) {
      fail(slug, "sha256 phải đúng 64 ký tự hex hoặc để null.");
    }
  }
  if (game.rating !== null && game.rating !== undefined) {
    if (typeof game.rating !== "number" || game.rating < 0 || game.rating > 5) {
      fail(slug, "rating phải trong khoảng 0–5 hoặc để null.");
    }
  }
  if (typeof game.downloads !== "number" || game.downloads < 0) {
    fail(slug, "downloads phải là số không âm.");
  }
  if (!["published", "draft"].includes(game.status)) {
    fail(slug, `status phải là "published" hoặc "draft" (đang là: ${game.status})`);
  }
  if (!Array.isArray(game.downloadLinks) || game.downloadLinks.length === 0) {
    fail(slug, "thiếu link tải (downloadLinks rỗng).");
  } else {
    for (const link of game.downloadLinks) {
      if (!link.label || !link.provider) fail(slug, "mỗi link tải cần label và provider.");
      if (game.fileType === "Web" && typeof link.url === "string" && link.url.startsWith("/")) {
        if (!existsSync(join(root, "public", link.url))) {
          fail(slug, `link chơi Web không tồn tại trong public/: ${link.url}`);
        }
        continue;
      }
      let url;
      try {
        url = new URL(link.url);
      } catch {
        fail(slug, `link tải không phải URL hợp lệ: ${link.url}`);
        continue;
      }
      if (url.protocol !== "https:") fail(slug, `link tải phải dùng HTTPS: ${link.url}`);
    }
  }
  if (game.sourceUrl) {
    try {
      if (new URL(game.sourceUrl).protocol !== "https:") fail(slug, "sourceUrl phải dùng HTTPS.");
    } catch {
      fail(slug, `sourceUrl không phải URL hợp lệ: ${game.sourceUrl}`);
    }
  }
  checkLocalImage(slug, "icon", game.icon);
  checkLocalImage(slug, "banner", game.banner);
  if (game.shareImage !== undefined) checkLocalImage(slug, "shareImage", game.shareImage);
  if (game.shareDescription !== undefined && (typeof game.shareDescription !== "string" || game.shareDescription.trim() === "")) {
    fail(slug, "shareDescription phải là chuỗi không rỗng khi có mặt.");
  }
  if (!Array.isArray(game.screenshots) || game.screenshots.length === 0) {
    fail(slug, "cần ít nhất 1 ảnh chụp màn hình.");
  } else {
    game.screenshots.forEach((shot, i) => checkLocalImage(slug, `screenshots[${i}]`, shot));
  }
  if (!Array.isArray(game.changelog)) fail(slug, "changelog phải là mảng.");
  else {
    for (const entry of game.changelog) {
      if (!entry.version || !isValidDate(entry.date) || !Array.isArray(entry.notes)) {
        fail(slug, `changelog sai cấu trúc: ${JSON.stringify(entry)}`);
      }
    }
  }
}

const published = games.filter((g) => g.status === "published").length;
const drafts = games.length - published;

if (errors.length > 0) {
  console.error(`validate:games THẤT BẠI với ${errors.length} lỗi:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(
  `validate:games OK — ${games.length} mục (${published} đã đăng, ${drafts} nháp bị ẩn khỏi web và sitemap), link tải HTTPS hoặc link chơi Web local, ảnh local đầy đủ.`,
);
