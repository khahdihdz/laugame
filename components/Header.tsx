"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { SITE_NAME } from "@/lib/site";

const NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/choi", label: "🎮 Chơi ngay" },
  { href: "/#moi-cap-nhat", label: "Game mới" },
  { href: "/#game-hot", label: "Game hot" },
  { href: "/#the-loai", label: "Thể loại" },
  { href: "/bai-viet", label: "Bài viết" },
  { href: "/huong-dan-cai-dat", label: "Hướng dẫn cài đặt" },
];

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => true,
  );

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("laugame-theme", next ? "dark" : "light");
    } catch {
      // Trình duyệt chặn lưu trữ: vẫn đổi theme cho phiên hiện tại.
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex min-h-11 min-w-0 shrink items-center gap-2 font-extrabold text-lg" aria-label={`${SITE_NAME} — về trang chủ`}>
          <Image src="/logo.png" alt="" width={36} height={36} className="rounded-lg" />
          <span className="truncate">{SITE_NAME}</span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-surface2">
              {item.label}
            </Link>
          ))}
        </nav>

        <form action="/tim-kiem" method="get" role="search" className="ml-auto hidden min-w-0 flex-1 max-w-xs sm:flex">
          <label className="sr-only" htmlFor="header-search">Tìm game</label>
          <input
            id="header-search"
            name="q"
            type="search"
            placeholder="Tìm game… (gõ không dấu cũng được)"
            className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted"
          />
          <button type="submit" className="ml-2 min-h-11 shrink-0 rounded-lg bg-accent px-4 text-sm font-bold text-accentink">
            Tìm
          </button>
        </form>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
          className="ml-auto flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-surface text-base sm:ml-0"
        >
          {dark ? "☀" : "☾"}
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Mở hoặc đóng menu"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-surface text-base lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-4 py-3 lg:hidden">
          <form action="/tim-kiem" method="get" role="search" className="mb-3 flex sm:hidden">
            <label className="sr-only" htmlFor="mobile-search">Tìm game</label>
            <input
              id="mobile-search"
              name="q"
              type="search"
              placeholder="Tìm game… (gõ không dấu cũng được)"
              className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted"
            />
            <button type="submit" className="ml-2 min-h-11 shrink-0 rounded-lg bg-accent px-4 text-sm font-bold text-accentink">
              Tìm
            </button>
          </form>
          <nav className="grid grid-cols-1 gap-1" aria-label="Điều hướng trên điện thoại">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-surface2"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
