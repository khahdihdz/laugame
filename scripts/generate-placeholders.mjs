#!/usr/bin/env node
// Tạo ảnh SVG tạm (icon/banner/screenshot) CHỈ cho file còn thiếu của game
// trong data/games.json. Script không bao giờ ghi đè ảnh đã có, nên chạy lại
// an toàn: npm run generate:placeholders
// Khi có ảnh thật, thay file trong public/images/games/<slug>/ bằng tay.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const games = JSON.parse(readFileSync(join(root, "data/games.json"), "utf8"));

const PALETTES = [
  ["#0f766e", "#134e4a"], ["#b91c1c", "#7f1d1d"], ["#1d4ed8", "#172554"],
  ["#7c3aed", "#3b0764"], ["#15803d", "#052e16"], ["#c2410c", "#431407"],
  ["#0e7490", "#083344"], ["#be185d", "#500724"], ["#4d7c0f", "#1a2e05"],
  ["#334155", "#020617"],
];

function esc(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function initials(name) {
  const words = name.replace(/\(.*?\)/g, "").trim().split(/\s+/);
  return (words[0]?.[0] ?? "L") + (words[1]?.[0] ?? "");
}
function svg(width, height, colors, title, subtitle) {
  const [from, to] = colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
  <rect width="${width}" height="${height}" fill="url(#g)"/>
  <circle cx="${width * 0.82}" cy="${height * 0.2}" r="${height * 0.34}" fill="#ffffff" opacity="0.12"/>
  <circle cx="${width * 0.12}" cy="${height * 0.88}" r="${height * 0.26}" fill="#ffffff" opacity="0.1"/>
  <text x="50%" y="47%" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="${Math.round(height * 0.16)}" font-weight="800" fill="#ffffff">${esc(title)}</text>
  <text x="50%" y="63%" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="${Math.round(height * 0.055)}" fill="#ffffff" opacity="0.85">${esc(subtitle)}</text>
</svg>
`;
}

let created = 0;
let skipped = 0;

function writeIfMissing(relativePath, content) {
  const target = join(root, "public", relativePath.replace(/^\//, ""));
  if (existsSync(target)) {
    skipped += 1;
    return;
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  created += 1;
}

games.forEach((game, index) => {
  const colors = PALETTES[index % PALETTES.length];
  writeIfMissing(game.icon, svg(512, 512, colors, initials(game.name), "Lẩu Game"));
  writeIfMissing(game.banner, svg(1200, 675, colors, game.name, "Ảnh bìa — Lẩu Game"));
  game.screenshots.forEach((shot, i) => {
    writeIfMissing(shot, svg(1200, 675, colors, `${game.name} · ${i + 1}`, "Ảnh chụp màn hình"));
  });
});

// Icon và ảnh OG của website: cũng chỉ tạo khi còn thiếu.
writeIfMissing(
  "/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Lẩu Game">
  <rect width="512" height="512" rx="96" fill="#0b1020"/>
  <path d="M96 240h320a160 140 0 0 1-320 0z" fill="#b91c1c"/>
  <rect x="80" y="216" width="352" height="28" rx="14" fill="#f59e0b"/>
  <path d="M176 168c0-28 24-28 24-56M256 168c0-28 24-28 24-56M336 168c0-28 24-28 24-56" stroke="#10b981" stroke-width="22" stroke-linecap="round" fill="none"/>
  <circle cx="256" cy="322" r="34" fill="#ffffff" opacity="0.9"/>
</svg>
`,
);
writeIfMissing(
  "/og-image.svg",
  svg(1200, 630, ["#0f766e", "#0b1020"], "Lẩu Game", "Mỗi game một món, nhúng vào là chơi"),
);
console.log(`Đã tạo ${created} file SVG còn thiếu, giữ nguyên ${skipped} file đã có (không ghi đè).`);
