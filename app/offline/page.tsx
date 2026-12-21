import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Đang offline" };

export default function OfflinePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-16 text-center">
      <p className="text-5xl" aria-hidden="true">📴</p>
      <h1 className="mt-4 text-2xl font-extrabold">Bạn đang offline</h1>
      <p className="mt-2 text-muted">
        Trang này chưa được lưu trên máy. Các game bạn đã mở trước đó vẫn chơi offline được từ
        menu game.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/play" className="flex min-h-11 items-center rounded-xl bg-accent px-5 font-extrabold text-accentink">
          🎮 Về menu game
        </Link>
        <Link href="/play" className="flex min-h-11 items-center rounded-xl border border-line bg-surface px-5 font-bold">
          ↻ Thử lại
        </Link>
      </div>
    </div>
  );
}
