import Image from "next/image";
import Link from "next/link";
import { formatSize, isVietnamese, type Game } from "@/lib/games";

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
    <article className="flex h-full w-full min-w-0 flex-col items-center rounded-2xl border border-line bg-surface px-1 py-2 text-center shadow-sm sm:rounded-3xl sm:px-3 sm:py-4">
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
          sizes="(max-width: 640px) 48px, 96px"
          className="h-12 w-12 shrink-0 rounded-[22%] shadow-md ring-1 ring-line sm:h-24 sm:w-24"
        />
        <h3 className="mt-1.5 line-clamp-2 min-h-7 w-full text-[11px] font-bold leading-tight [overflow-wrap:anywhere] sm:mt-2 sm:min-h-10 sm:text-base sm:leading-snug">
          {game.name}
        </h3>
        <p className="mt-0.5 w-full truncate text-[10px] text-muted sm:text-xs">
          <span className="hidden sm:inline">{game.fileType} · </span>
          {formatSize(game.fileSizeBytes)}
        </p>
      </Link>

      {badges.length > 0 && (
        <ul className="mt-1 flex flex-wrap justify-center gap-0.5 sm:mt-1.5 sm:gap-1" aria-label="Nhãn game">
          {badges.map((b) => (
            <li
              key={b}
              className="rounded-full bg-chip px-1 py-0.5 text-[9px] font-semibold leading-tight sm:px-1.5 sm:text-[10px]"
            >
              {b}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto w-full pt-1.5 sm:pt-2.5">
        <Link
          href={isWeb ? playUrl : `/game/${game.slug}#tai-xuong`}
          aria-label={isWeb ? `Chơi ngay ${game.name}` : `Tải ${game.fileType} ${game.name}`}
          className="flex min-h-9 w-full items-center justify-center whitespace-nowrap rounded-full bg-accent px-0.5 text-[11px] font-bold text-accentink sm:min-h-10 sm:px-2 sm:text-sm"
        >
          {isWeb ? "Chơi ngay" : `Tải ${game.fileType}`}
        </Link>
      </div>
    </article>
  );
}
