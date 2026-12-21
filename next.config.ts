import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ảnh game là SVG trong public/; cho phép next/image phục vụ SVG an toàn.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
