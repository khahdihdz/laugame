import type { Metadata } from "next";
import GameExplorer from "@/components/GameExplorer";
import { PUBLISHED_GAMES } from "@/lib/games";

export const metadata: Metadata = {
  title: "Tất cả game Android",
  description: "Toàn bộ kho game Android trên Lẩu Game: lọc theo thể loại, ngôn ngữ, định dạng APK/XAPK/APKS, phiên bản Android, offline và mua trong ứng dụng.",
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Tất cả game</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Lọc theo thể loại, ngôn ngữ, định dạng file, phiên bản Android của máy bạn, chơi offline hay online.
        Tìm kiếm gõ không dấu cũng ra kết quả.
      </p>
      <div className="mt-6">
        <GameExplorer games={PUBLISHED_GAMES} />
      </div>
    </div>
  );
}
