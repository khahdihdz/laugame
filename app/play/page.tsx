import type { Metadata } from "next";
import InstallPwaButton from "@/components/InstallPwaButton";
import GameCard from "@/components/GameCard";
import PlayMenu from "@/components/PlayMenu";
import { PUBLISHED_GAMES, formatSize } from "@/lib/games";
import { SITE_NAME, SITE_SHARE_IMAGE, siteUrl } from "@/lib/site";

const PLAY_TITLE = "Chơi ngay — Menu game trên trình duyệt";
const PLAY_DESCRIPTION =
  "Chơi game trực tiếp trên trình duyệt tại Lẩu Game: không cần cài đặt, không tài khoản, không quảng cáo, chơi offline sau lần mở đầu và cài được thành ứng dụng PWA.";

export const metadata: Metadata = {
  title: PLAY_TITLE,
  description: PLAY_DESCRIPTION,
  alternates: { canonical: "/play" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    url: `${siteUrl()}/play`,
    title: `${PLAY_TITLE} | ${SITE_NAME}`,
    description: PLAY_DESCRIPTION,
    images: [
      {
        url: SITE_SHARE_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE_NAME} — Chơi ngay trên trình duyệt`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PLAY_TITLE} | ${SITE_NAME}`,
    description: PLAY_DESCRIPTION,
    images: [SITE_SHARE_IMAGE],
  },
};

export default function PlayPage() {
  const games = PUBLISHED_GAMES.filter((g) => g.fileType === "Web");
  const androidGames = PUBLISHED_GAMES.filter((g) => g.fileType !== "Web");
  const totalBytes = games.reduce((sum, g) => sum + g.fileSizeBytes, 0);
  const chips = [
    `${games.length} game chơi trực tiếp`,
    `~${formatSize(totalBytes)} tải lần đầu`,
    "Offline sau lần mở đầu",
    "Không tài khoản · Không quảng cáo",
  ];
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:py-6">
      <h1 className="text-2xl font-extrabold sm:text-3xl">🎮 Chơi ngay trên trình duyệt</h1>
      <p className="mt-1 text-sm text-muted">
        Chạm vào biểu tượng hoặc nút “Chơi ngay” là vào chơi luôn, không cần tải file cài đặt.
      </p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Thông tin menu game">
        {chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold"
          >
            {chip}
          </li>
        ))}
      </ul>

      <div className="mt-3">
        <InstallPwaButton />
      </div>

      <div className="mt-4">
        <PlayMenu games={games} />
      </div>

      {androidGames.length > 0 && (
        <section aria-label="Game Android việt hóa" className="mt-10">
          <h2 className="text-xl font-extrabold sm:text-2xl">📱 Game Android việt hóa — tải APK</h2>
          <p className="mt-1 text-sm text-muted">
            Các game này không chơi trên trình duyệt: bấm vào thẻ để xem giới thiệu, dung lượng,
            SHA-256 và tải file APK về cài trên Android.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
            {androidGames.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
