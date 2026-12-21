import type { NextConfig } from "next";

const REMOVED_GAME_SLUGS =
  "ran-san-moi|ghep-so-2048|tri-nho-lat-the|do-min|dua-xe-duong-pho-mau|hiep-si-rong-mau|chien-thuat-de-che-mau|giai-do-keo-ngot-mau|nong-trai-xanh-mau|bong-da-duong-pho-mau|phieu-luu-rung-sau-mau|ban-sung-khong-gian-mau|indie-pixel-knight-mau|thanh-pho-mo-phong-mau|game-nhap-mau";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        // Trang chơi phải thắng file tĩnh public/choi/<slug>/index.html trên
        // Vercel, nếu không /choi/co-ty-phu-3d trả thẳng file game và mất
        // thẻ chia sẻ phòng chờ (?room=XXXXX). File game vẫn mở ở
        // /choi/<slug>/index.html cho iframe.
        {
          source: "/choi/:slug(co-ty-phu-3d|nhay-qua-may)",
          destination: "/choi-game/:slug",
        },
        // Game demo/mini và trang quản trị bài viết đã bị loại bỏ:
        // chặn cả URL trực tiếp tới file tĩnh cũ còn sót trong repo.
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
    // Banner thumbnail mang ?v= để bỏ cache ảnh cũ khi đổi thiết kế.
    localPatterns: [{ pathname: "/images/games/**", search: "?v=2" }],
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
