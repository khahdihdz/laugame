"use client";

import { useMemo, useState } from "react";
import GameCard from "@/components/GameCard";
import { CATEGORIES, languageName, matchesQuery, type Game } from "@/lib/games";

type SortKey = "updated" | "name" | "size-asc" | "size-desc" | "rating";

const BASE_SORTS: { value: SortKey; label: string }[] = [
  { value: "updated", label: "Mới cập nhật" },
  { value: "name", label: "Tên A–Z" },
  { value: "size-asc", label: "Dung lượng nhỏ nhất" },
  { value: "size-desc", label: "Dung lượng lớn nhất" },
];

const ANDROID_OPTIONS = ["7.0", "8.0", "9.0", "10.0", "11.0", "12.0", "13.0"];

function androidValue(v: string): number {
  const [major, minor = "0"] = v.split(".");
  return Number(major) * 100 + Number(minor);
}

const selectClass =
  "min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink";
const labelClass = "mb-1 block text-xs font-bold uppercase tracking-wide text-muted";

export default function GameExplorer({
  games,
  initialQuery = "",
  initialCategory = "",
  lockCategory = false,
}: {
  games: Game[];
  initialQuery?: string;
  initialCategory?: string;
  lockCategory?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [language, setLanguage] = useState("");
  const [fileType, setFileType] = useState("");
  const [android, setAndroid] = useState("");
  const [iap, setIap] = useState("");
  const [offline, setOffline] = useState("");
  const [sort, setSort] = useState<SortKey>("updated");

  // Chỉ hiện lựa chọn lọc thật sự có game tương ứng trong dữ liệu hiện tại.
  const availableCategories = CATEGORIES.filter((c) =>
    games.some((g) => g.categories.includes(c.slug)),
  );
  const availableLanguages = [...new Set(games.flatMap((g) => g.languages))];
  const availableFileTypes = [...new Set(games.map((g) => g.fileType))];
  const hasAndroidGames = games.some((g) => g.fileType !== "Web");
  const hasNoIapGames = games.some((g) => !g.hasInAppPurchases);
  const hasIapGames = games.some((g) => g.hasInAppPurchases);
  const hasOfflineGames = games.some((g) => g.offline);
  const hasOnlineGames = games.some((g) => !g.offline);
  const sorts = games.some((g) => g.rating !== null)
    ? [...BASE_SORTS, { value: "rating" as SortKey, label: "Đánh giá cao nhất" }]
    : BASE_SORTS;

  const results = useMemo(() => {
    const filtered = games.filter((g) => {
      if (!matchesQuery(g, query)) return false;
      if (category && !g.categories.includes(category)) return false;
      if (language && !g.languages.includes(language)) return false;
      if (fileType && g.fileType !== fileType) return false;
      if (android && g.fileType !== "Web" && androidValue(g.minAndroid) > androidValue(android)) return false;
      if (iap === "no" && g.hasInAppPurchases) return false;
      if (iap === "yes" && !g.hasInAppPurchases) return false;
      if (offline === "offline" && !g.offline) return false;
      if (offline === "online" && g.offline) return false;
      return true;
    });
    const sorted = [...filtered];
    switch (sort) {
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "vi"));
        break;
      case "size-asc":
        sorted.sort((a, b) => a.fileSizeBytes - b.fileSizeBytes);
        break;
      case "size-desc":
        sorted.sort((a, b) => b.fileSizeBytes - a.fileSizeBytes);
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      default:
        sorted.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }
    return sorted;
  }, [games, query, category, language, fileType, android, iap, offline, sort]);

  const hasFilters = Boolean(query || (category && !lockCategory) || language || fileType || android || iap || offline);

  function clearFilters() {
    setQuery("");
    if (!lockCategory) setCategory("");
    setLanguage("");
    setFileType("");
    setAndroid("");
    setIap("");
    setOffline("");
    setSort("updated");
  }

  return (
    <div>
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0 sm:col-span-2">
            <label className={labelClass} htmlFor="explorer-q">Từ khóa</label>
            <input
              id="explorer-q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ví dụ: co ty phu, nhay qua may…"
              className={selectClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="explorer-sort">Sắp xếp</label>
            <select id="explorer-sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={selectClass}>
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          {!lockCategory && (
            <div>
              <label className={labelClass} htmlFor="explorer-cat">Thể loại</label>
              <select id="explorer-cat" value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
                <option value="">Tất cả thể loại</option>
                {availableCategories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="explorer-lang">Ngôn ngữ</label>
            <select id="explorer-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className={selectClass}>
              <option value="">Mọi ngôn ngữ</option>
              {availableLanguages.map((code) => (
                <option key={code} value={code}>{languageName(code)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="explorer-file">Định dạng file</label>
            <select id="explorer-file" value={fileType} onChange={(e) => setFileType(e.target.value)} className={selectClass}>
              <option value="">{availableFileTypes.join(" / ")}</option>
              {availableFileTypes.map((type) => (
                <option key={type} value={type}>
                  {type === "Web" ? "Web — chơi trên trình duyệt" : type}
                </option>
              ))}
            </select>
          </div>
          {hasAndroidGames && (
          <div>
            <label className={labelClass} htmlFor="explorer-android">Máy của bạn chạy Android</label>
            <select id="explorer-android" value={android} onChange={(e) => setAndroid(e.target.value)} className={selectClass}>
              <option value="">Không giới hạn</option>
              {ANDROID_OPTIONS.map((v) => (
                <option key={v} value={v}>Android {v} (chỉ hiện game cài được)</option>
              ))}
            </select>
          </div>
          )}
          <div>
            <label className={labelClass} htmlFor="explorer-iap">Mua trong ứng dụng</label>
            <select id="explorer-iap" value={iap} onChange={(e) => setIap(e.target.value)} className={selectClass}>
              <option value="">Tất cả</option>
              {hasNoIapGames && <option value="no">Không mua trong ứng dụng</option>}
              {hasIapGames && <option value="yes">Có mua trong ứng dụng</option>}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="explorer-offline">Chơi offline / online</label>
            <select id="explorer-offline" value={offline} onChange={(e) => setOffline(e.target.value)} className={selectClass}>
              <option value="">Tất cả</option>
              {hasOfflineGames && <option value="offline">Chơi offline</option>}
              {hasOnlineGames && <option value="online">Cần mạng (online)</option>}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-sm font-semibold" role="status">
            Tìm thấy {results.length} game
          </p>
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2">
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="text-lg font-bold">Chưa có game nào khớp bộ lọc này</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Thử bỏ bớt điều kiện, đổi từ khóa (gõ không dấu cũng được) hoặc xem toàn bộ kho game.
          </p>
          <button type="button" onClick={clearFilters} className="mt-4 min-h-11 rounded-lg bg-accent px-5 font-bold text-accentink">
            Xóa bộ lọc, xem tất cả
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6 xl:grid-cols-8">
          {results.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
