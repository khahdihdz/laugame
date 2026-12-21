export const SITE_NAME = "Lẩu Game";
export const SITE_TAGLINE = "Mỗi game một món, nhúng vào là chơi";
export const SITE_SUBTITLE =
  "Game thật chơi trực tiếp trên trình duyệt — rõ phiên bản, rõ dung lượng, rõ nguồn";
export const FACEBOOK_URL = "https://facebook.com/khahdihdz";

export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "https://laugame.vercel.app";
}
