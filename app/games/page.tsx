import type { Metadata } from "next";
import GameExplorer from "@/components/GameExplorer";
import { PUBLISHED_GAMES } from "@/lib/games";
import { SITE_NAME, SITE_SHARE_IMAGE, siteUrl } from "@/lib/site";

const GAMES_DESCRIPTION =
  "Toàn bộ game trên Lẩu Game: game chơi trực tiếp trên trình duyệt và game Android việt hóa tải APK, lọc theo thể loại, ngôn ngữ, định dạng và chơi offline.";

export const metadata: Metadata = {
  title: "Tất cả game",
  description: GAMES_DESCRIPTION,
  alternates: { canonical: "/games" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    url: `${siteUrl()}/games`,
    title: `Tất cả game | ${SITE_NAME}`,
    description: GAMES_DESCRIPTION,
    images: [
      {
        url: SITE_SHARE_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE_NAME} — Tất cả game`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Tất cả game | ${SITE_NAME}`,
    description: GAMES_DESCRIPTION,
    images: [SITE_SHARE_IMAGE],
  },
};

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Tất cả game</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Lọc theo thể loại, ngôn ngữ, định dạng, chơi offline hay online.
        Tìm kiếm gõ không dấu cũng ra kết quả.
      </p>
      <div className="mt-6">
        <GameExplorer games={PUBLISHED_GAMES} />
      </div>
    </div>
  );
}
