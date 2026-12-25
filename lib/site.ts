export const SITE_NAME = "Lẩu Game";
export const SITE_TAGLINE = "Mỗi game một món, nhúng vào là chơi";
export const SITE_SUBTITLE =
  "Game chơi trực tiếp trên trình duyệt và game Android việt hóa — rõ phiên bản, rõ dung lượng, rõ nguồn";
export const FACEBOOK_URL = "https://facebook.com/khahdihdz";

/**
 * Ảnh thumbnail chia sẻ 1200×630 cho trang chủ/menu (PNG sinh động,
 * có mẫu nữ). Đổi URL hẳn khỏi /og-image.png cũ để Facebook/Zalo
 * quét lại thay vì giữ thẻ cache không ảnh.
 */
export const SITE_SHARE_IMAGE = "/share/laugame.png?v=2";

/**
 * Tên miền chính thức của Lẩu Game. Canonical, og:url, og:image,
 * sitemap và robots đều chốt về đây để khi chia sẻ link (dù mở từ
 * laugame.vercel.app hay play.laublog.cv) thẻ chia sẻ luôn trỏ một
 * địa chỉ duy nhất kèm thumbnail PNG của game. Link tên miền cũ vẫn
 * mở bình thường. Đổi tên miền chính bằng biến NEXT_PUBLIC_SITE_URL.
 */
export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  return "https://play.laublog.cv";
}
