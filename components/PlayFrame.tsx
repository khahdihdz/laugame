"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export default function PlayFrame({ slug, name, controls }: { slug: string; name: string; controls: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [barOpen, setBarOpen] = useState(true);

  async function fullscreen() {
    try {
      await frameRef.current?.requestFullscreen();
    } catch {
      // Trình duyệt không cho toàn màn hình: game vẫn chơi trong khung.
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-2 pb-4 sm:px-4">
      <div className="flex min-h-11 flex-wrap items-center gap-2 py-2">
        <Link href="/choi" className="flex min-h-11 items-center rounded-lg border border-line bg-surface px-3 text-sm font-bold">
          ← Menu game
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-base font-extrabold sm:text-lg">{name}</h1>
        <button type="button" onClick={fullscreen} className="min-h-11 rounded-lg bg-accent px-3 text-sm font-extrabold text-accentink">
          ⛶ Toàn màn hình
        </button>
        <button
          type="button"
          onClick={() => setBarOpen((v) => !v)}
          aria-expanded={barOpen}
          className="min-h-11 rounded-lg border border-line bg-surface px-3 text-sm font-bold"
        >
          {barOpen ? "Thu gọn" : "Điều khiển"}
        </button>
      </div>
      {barOpen && <p className="pb-2 text-sm text-muted">{controls}</p>}
      <iframe
        ref={frameRef}
        src={`/choi/${slug}/index.html`}
        title={`Chơi ${name}`}
        allow="fullscreen"
        allowFullScreen
        className="block h-[calc(100dvh-190px)] min-h-[480px] w-full rounded-2xl border border-line bg-black"
      />
      <p className="pt-2 text-xs text-muted">
        Game chạy ngay trong trình duyệt, không cần tài khoản, không quảng cáo. Sau lần mở đầu,
        game chơi offline được khi đã cài ứng dụng hoặc trình duyệt còn giữ bộ nhớ đệm.
      </p>
    </div>
  );
}
