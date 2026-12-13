import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ảnh mẫu của dự án là SVG tự tạo trong public/; cho phép next/image phục vụ SVG an toàn.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
