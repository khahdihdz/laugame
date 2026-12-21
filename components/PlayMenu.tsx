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
        <ul className="mt-4 grid grid-cols-5 gap-2 sm:gap-4" role="list">
          {visible.map((game) => (
            <li key={game.slug} className="min-w-0">
              <div className="flex h-full min-w-0 flex-col items-center rounded-2xl border border-line bg-surface p-1.5 text-center sm:p-3">
                <Link href={`/play/${game.slug}`} aria-label={`Chơi ngay ${game.name}`} className="mx-auto block w-full max-w-12 sm:max-w-24">
                  <Image
                    src={game.icon}
                    alt=""
                    width={512}
                    height={512}
                    className="aspect-square w-full rounded-[26%] border border-line object-cover"
                  />
                </Link>
                <p className="mt-1.5 line-clamp-2 min-h-7 w-full text-[11px] font-bold leading-tight [overflow-wrap:anywhere] sm:mt-2 sm:min-h-10 sm:text-sm sm:leading-5">{game.name}</p>
                <p className="mt-1 hidden w-full truncate text-xs text-muted sm:block">
                  {game.categories.map(categoryName).slice(0, 2).join(" · ")}
                </p>
                <p className="w-full truncate text-[10px] text-muted sm:text-xs">
                  {formatSize(game.fileSizeBytes)}{game.offline ? " · Offline" : ""}
                </p>
                <Link
                  href={`/play/${game.slug}`}
                  className="mt-2 flex min-h-9 w-full items-center justify-center whitespace-nowrap rounded-xl bg-accent px-0.5 pt-0 text-[11px] font-extrabold text-accentink sm:mt-3 sm:min-h-11 sm:px-2 sm:text-sm"
                >
                  <span aria-hidden="true" className="hidden sm:inline">▶&nbsp;</span>Chơi ngay
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
