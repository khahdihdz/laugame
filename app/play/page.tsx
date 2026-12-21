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
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-extrabold sm:text-3xl">🎮 Chơi ngay trên trình duyệt</h1>
      <p className="mt-2 max-w-3xl text-muted">
        Menu game như màn hình chính điện thoại: chạm vào biểu tượng hoặc nút “Chơi ngay” là vào
        chơi luôn, không cần tải file cài đặt.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-surface p-4 text-sm sm:grid-cols-2">
        <p><b>{games.length} game</b> chơi trực tiếp trên trình duyệt.</p>
        <p>
          Dung lượng tải lần đầu ước tính khoảng <b>{formatSize(totalBytes)}</b> cho toàn bộ{" "}
          {games.length} game (ước tính từ dung lượng từng game, chưa gồm giao diện trang).
        </p>
        <p>Chơi <b>offline sau lần mở đầu</b> khi trình duyệt đã lưu bộ nhớ đệm hoặc đã cài ứng dụng.</p>
        <p><b>Không tài khoản, không quảng cáo</b>, không mua trong ứng dụng ở các game trong menu này.</p>
        <div className="sm:col-span-2">
          <InstallPwaButton />
        </div>
      </div>

      <div className="mt-6">
        <PlayMenu games={games} />
      </div>
    </div>
  );
}
