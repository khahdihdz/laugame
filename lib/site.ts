export const SITE_NAME = "Lẩu Game";
export const SITE_TAGLINE = "Mỗi game một món, nhúng vào là chơi";
export const SITE_SUBTITLE =
  "Kho tải game Android — rõ phiên bản, rõ dung lượng, rõ nguồn tải";
export const FACEBOOK_URL = "https://facebook.com/khahdihdz";

export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "https://laugame.vercel.app";
}
