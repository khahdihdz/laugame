import Image from "next/image";
import Link from "next/link";
import { categoryName, formatSize, isVietnamese, type Game } from "@/lib/games";

/**
 * Ô icon game kiểu màn hình chính điện thoại: icon lớn bo góc ở trên,
 * tên game ở dưới, một dòng thông tin ngắn và nút hành động nhanh.
 * Toàn bộ chi tiết (phiên bản, Android, ngày cập nhật…) nằm ở trang game.
 */
export default function GameCard({ game }: { game: Game }) {
  const badges: string[] = [];
  if (game.featured) badges.push("Nổi bật");
  if (isVietnamese(game)) badges.push("Việt hóa");
  if (game.offline) badges.push("Offline");

  const isWeb = game.fileType === "Web";
  const playUrl = game.downloadLinks[0]?.url ?? `/game/${game.slug}`;

  return (
    <article className="flex h-full w-full min-w-0 flex-col items-center rounded-3xl border border-line bg-surface px-2 py-3 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-accent sm:px-3 sm:py-4">
      <Link
        href={`/game/${game.slug}`}
        className="flex w-full min-w-0 flex-col items-center"
        aria-label={`Xem chi tiết ${game.name}`}
      >
        <Image
          src={game.icon}
          alt=""
          width={96}
          height={96}
          sizes="(max-width: 640px) 64px, (max-width: 1024px) 80px, 96px"
          className="h-16 w-16 shrink-0 rounded-[22%] shadow-md ring-1 ring-line sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        />
        <h3 className="mt-2 line-clamp-2 min-h-10 w-full text-sm font-bold leading-snug [overflow-wrap:anywhere] sm:text-base">
          {game.name}
        </h3>
        <p className="mt-0.5 w-full truncate text-xs text-muted">
          {game.categories[0] ? `${categoryName(game.categories[0])} · ` : ""}
          {formatSize(game.fileSizeBytes)}
        </p>
      </Link>

      {badges.length > 0 && (
        <ul className="mt-1.5 flex flex-wrap justify-center gap-1" aria-label="Nhãn game">
          {badges.map((b) => (
            <li
              key={b}
              className="rounded-full bg-chip px-1.5 py-0.5 text-[10px] font-semibold leading-tight"
            >
              {b}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto w-full pt-2.5">
        <Link
          href={isWeb ? playUrl : `/game/${game.slug}#tai-xuong`}
          aria-label={isWeb ? `Chơi ngay ${game.name}` : `Tải ${game.fileType} ${game.name}`}
          className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-accent px-2 text-sm font-bold text-accentink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {isWeb ? "Chơi ngay" : `Tải ${game.fileType}`}
        </Link>
      </div>
    </article>
  );
}
