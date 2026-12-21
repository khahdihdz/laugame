import type { Metadata } from "next";
import InstallPwaButton from "@/components/InstallPwaButton";
import PlayMenu from "@/components/PlayMenu";
import { PUBLISHED_GAMES, formatSize } from "@/lib/games";

export const metadata: Metadata = {
  title: "Chơi ngay — Menu game trên trình duyệt",
  description:
    "Chơi game trực tiếp trên trình duyệt tại Lẩu Game: không cần cài đặt, không tài khoản, không quảng cáo, chơi offline sau lần mở đầu và cài được thành ứng dụng PWA.",
};

export default function PlayPage() {
  const games = PUBLISHED_GAMES.filter((g) => g.fileType === "Web");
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
    </div>
  );
}
