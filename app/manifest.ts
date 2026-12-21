import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Chơi ngay`,
    short_name: SITE_NAME,
    description:
      "Menu game chơi trực tiếp trên trình duyệt: không cần cài đặt, không tài khoản, không quảng cáo, chơi offline sau lần mở đầu.",
    id: "/choi",
    lang: "vi",
    dir: "ltr",
    start_url: "/play",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#0b1020",
    theme_color: "#0b1020",
    categories: ["games", "entertainment"],
    icons: [
      { src: "/logo.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/logo.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
    shortcuts: [
      {
        name: "Menu game chơi ngay",
        short_name: "Chơi ngay",
        description: "Mở menu game chơi trực tiếp trên trình duyệt",
        url: "/play",
        icons: [{ src: "/logo.png", sizes: "512x512", type: "image/png" }],
      },
      {
        name: "Nhảy Qua Mây",
        short_name: "Nhảy Qua Mây",
        description: "Chơi Nhảy Qua Mây ngay",
        url: "/play/nhay-qua-may",
        icons: [{ src: "/images/games/nhay-qua-may/icon.svg", sizes: "any", type: "image/svg+xml" }],
      },
    ],
  };
}
