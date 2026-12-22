"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, categoryName, formatSize, matchesQuery, type Game } from "@/lib/games";

export default function PlayMenu({ games }: { games: Game[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("tat-ca");
  const usedCategories = CATEGORIES.filter((c) => games.some((g) => g.categories.includes(c.slug)));
  const visible = games.filter(
    (g) => (category === "tat-ca" || g.categories.includes(category)) && matchesQuery(g, query),
  );

  return (
    <section aria-label="Menu game chơi trực tiếp">
      <div className="flex items-center gap-2 sm:gap-3">
        <label className="sr-only" htmlFor="play-search">Tìm game chơi ngay</label>
        <input
          id="play-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm game… (gõ không dấu cũng được)"
          className="min-h-11 w-full min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 text-ink placeholder:text-muted"
        />
        <label className="sr-only" htmlFor="play-category">Lọc theo thể loại</label>
        <select
          id="play-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="min-h-11 w-32 shrink-0 rounded-xl border border-line bg-surface px-2 text-sm text-ink sm:w-auto sm:px-3 sm:text-base"
        >
          <option value="tat-ca">Tất cả thể loại</option>
          {usedCategories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-line bg-surface p-6 text-center">
          <p className="font-bold">Không tìm thấy game nào khớp.</p>
          <p className="mt-1 text-sm text-muted">Thử gõ ngắn hơn, bỏ dấu, hoặc chọn lại “Tất cả thể loại”.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setCategory("tat-ca"); }}
            className="mt-4 min-h-11 rounded-xl bg-accent px-5 font-extrabold text-accentink"
          >
            Xem tất cả game
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5" role="list">
          {visible.map((game) => (
            <li key={game.slug} className="h-full min-w-0">
              <div className="flex h-full min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-line bg-surface text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-accent">
                <Link href={`/play/${game.slug}`} aria-label={`Chơi ngay ${game.name}`} className="block w-full">
                  <Image
                    src={game.banner}
                    alt={`Ảnh thumbnail ${game.name} kèm mẫu nữ giới thiệu game`}
                    width={1200}
                    height={630}
                    sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 220px"
                    className="aspect-[1200/630] w-full object-cover"
                  />
                </Link>
                <p className="mt-2 line-clamp-2 min-h-10 w-full px-2 text-sm font-bold leading-snug [overflow-wrap:anywhere] sm:px-3 sm:text-base">{game.name}</p>
                <p className="mt-0.5 w-full truncate px-2 text-xs text-muted sm:px-3">
                  {game.categories[0] ? `${categoryName(game.categories[0])} · ` : ""}
                  {formatSize(game.fileSizeBytes)}
                </p>
                {game.offline && (
                  <span className="mt-1.5 rounded-full bg-chip px-1.5 py-0.5 text-[10px] font-semibold leading-tight">Offline</span>
                )}
                <div className="h-2.5 shrink-0" aria-hidden="true" />
                <div className="mt-auto w-full px-2 pb-2.5 sm:px-3 sm:pb-3">
                  <Link
                    href={`/play/${game.slug}`}
                    className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-accent px-2 text-sm font-extrabold text-accentink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span aria-hidden="true">▶&nbsp;</span>Chơi ngay
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
