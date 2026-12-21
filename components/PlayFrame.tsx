"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function PlayFrame({
  slug,
  name,
  controls,
  roomCode,
}: {
  slug: string;
  name: string;
  controls: string;
  roomCode?: string | null;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [barOpen, setBarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    function onChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await frameRef.current?.requestFullscreen();
      }
    } catch {
      // Trình duyệt không cho toàn màn hình: game vẫn chơi trong khung phủ kín chiều cao.
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-2 pb-4 sm:px-4">
      <div className="flex min-h-11 flex-wrap items-center gap-2 py-2">
        <Link href="/play" className="flex min-h-11 items-center rounded-lg border border-line bg-surface px-3 text-sm font-bold">
          ← Menu game
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-base font-extrabold sm:text-lg">{name}</h1>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-pressed={isFullscreen}
          className="min-h-11 rounded-lg bg-accent px-3 text-sm font-extrabold text-accentink"
        >
          {isFullscreen ? "⛶ Thoát toàn màn hình" : "⛶ Toàn màn hình"}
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
        src={`/play/${slug}/index.html${roomCode ? `?room=${roomCode}` : ""}`}
        title={`Chơi ${name}`}
        allow="fullscreen"
        allowFullScreen
        className="play-frame block h-[calc(100dvh-132px)] min-h-[420px] w-full rounded-2xl border border-line bg-black"
      />
      <p className="pt-2 text-xs text-muted">
        Bấm Bắt đầu trong game, màn chơi tự chuyển toàn màn hình; nút Toàn màn hình để bật/tắt
        thủ công. Game chạy ngay trong trình duyệt, không cần tài khoản, không quảng cáo. Sau lần
        mở đầu, game chơi offline được khi đã cài ứng dụng hoặc trình duyệt còn giữ bộ nhớ đệm.
      </p>
    </div>
  );
}
