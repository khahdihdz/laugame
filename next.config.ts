import type { NextConfig } from "next";

const REMOVED_GAME_SLUGS =
  "ran-san-moi|ghep-so-2048|tri-nho-lat-the|do-min|dua-xe-duong-pho-mau|hiep-si-rong-mau|chien-thuat-de-che-mau|giai-do-keo-ngot-mau|nong-trai-xanh-mau|bong-da-duong-pho-mau|phieu-luu-rung-sau-mau|ban-sung-khong-gian-mau|indie-pixel-knight-mau|thanh-pho-mo-phong-mau|game-nhap-mau";

const nextConfig: NextConfig = {
  async redirects() {
    // Đường dẫn cũ /choi (đã chia sẻ + PWA đã cài) chuyển sang /play,
    // giữ nguyên query ?room=XXXXX của link mời phòng chờ.
    return [
      { source: "/choi", destination: "/play", permanent: true },
      {
        source: "/choi/:slug(co-ty-phu-3d|nhay-qua-may)",
        destination: "/play/:slug",
        permanent: true,
      },
      {
        source: "/choi/:slug(co-ty-phu-3d|nhay-qua-may)/index.html",
        destination: "/play/:slug/index.html",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Trang chơi phải thắng file tĩnh public/play/<slug>/index.html trên
        // Vercel, nếu không /play/co-ty-phu-3d trả thẳng file game và mất
        // thẻ chia sẻ phòng chờ (?room=XXXXX). File game vẫn mở ở
        // /play/<slug>/index.html cho iframe.
        {
          source: "/play/:slug(co-ty-phu-3d|nhay-qua-may)",
          destination: "/play-game/:slug",
        },
        // Game demo/mini và trang quản trị bài viết đã bị loại bỏ:
        // chặn cả URL trực tiếp tới file tĩnh cũ còn sót trong repo.
        { source: `/play/:slug(${REMOVED_GAME_SLUGS})`, destination: "/removed" },
        { source: `/play/:slug(${REMOVED_GAME_SLUGS})/:path*`, destination: "/removed" },
        { source: `/choi/:slug(${REMOVED_GAME_SLUGS})`, destination: "/removed" },
        { source: `/choi/:slug(${REMOVED_GAME_SLUGS})/:path*`, destination: "/removed" },
        { source: `/images/games/:slug(${REMOVED_GAME_SLUGS})/:path*`, destination: "/removed" },
        { source: "/admin/:path*", destination: "/removed" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    // Ảnh game là SVG trong public/; cho phép next/image phục vụ SVG an toàn.
    dangerouslyAllowSVG: true,
    // Khi khai localPatterns, Next chỉ tối ưu ảnh local khớp một pattern:
    // phải liệt kê đủ logo, ảnh chia sẻ mặc định, icon web và ảnh game
    // (icon/ảnh chụp không có query, banner thumbnail mang ?v=2 bỏ cache cũ).
    // Thiếu pattern nào là ảnh đó vỡ (400) trên web, như logo từng bị.
    localPatterns: [
      { pathname: "/logo.png" },
      { pathname: "/og-image.png" },
      { pathname: "/icon.svg" },
      { pathname: "/images/games/**" },
      { pathname: "/images/games/**", search: "?v=2" },
    ],
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
