import Image from "next/image";
import Link from "next/link";
import { categoryName, formatSize, type Game } from "@/lib/games";

/**
 * Thẻ game: ảnh thumbnail 1200×630 (cảnh game kèm mẫu nữ) phủ đầu thẻ
 * đúng tỉ lệ, không cắt; dưới là tên, một dòng thông tin ngắn, nhãn và
 * nút hành động nhanh. Icon vuông lớn bỏ đi để thẻ không quá dài —
 * thumbnail đã mang tên game và hình ảnh nhận diện.
 */
export default function GameCard({ game }: { game: Game }) {
  const badges: string[] = [];
  if (game.featured) badges.push("Nổi bật");
  if (game.offline) badges.push("Offline");

  const isWeb = game.fileType === "Web";
  const playUrl = game.downloadLinks[0]?.url ?? `/game/${game.slug}`;

  return (
    <article className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-surface text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-accent">
      <Link
        href={`/game/${game.slug}`}
        className="flex w-full min-w-0 flex-col items-center"
        aria-label={`Xem chi tiết ${game.name}`}
      >
        <span className="relative block w-full shrink-0">
        <Image
          src={game.banner}
          alt={`Ảnh thumbnail ${game.name}`}
          width={1200}
          height={630}
          sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 220px"
          className="aspect-[1200/630] w-full shrink-0 object-cover"
        />
        {game.tags.includes("18+") && (
          <span
            aria-label="Chỉ dành cho người từ 18 tuổi"
            className="absolute bottom-1.5 right-1.5 grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-red-600 text-[11px] font-black text-white shadow-lg sm:h-10 sm:w-10 sm:text-xs"
          >
            18+
          </span>
        )}
        </span>
        <div className="flex w-full min-w-0 flex-col items-center px-2 pt-2 sm:px-3">
          <h3 className="line-clamp-2 min-h-10 w-full text-sm font-bold leading-snug [overflow-wrap:anywhere] sm:text-base">
            {game.name}
          </h3>
          <p className="mt-0.5 w-full truncate text-xs text-muted">
            {game.categories[0] ? `${categoryName(game.categories[0])} · ` : ""}
            {formatSize(game.fileSizeBytes)}
          </p>
        </div>
      </Link>

      {badges.length > 0 && (
        <ul className="mt-1.5 flex flex-wrap justify-center gap-1 px-2" aria-label="Nhãn game">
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

      <div className="mt-auto w-full px-2 pb-2.5 pt-2.5 sm:px-3 sm:pb-3">
        <Link
          href={isWeb ? playUrl : `/game/${game.slug}#tai-xuong`}
          aria-label={isWeb ? `Chơi ngay ${game.name}` : `Tải ${game.fileType} ${game.name}`}
          className="flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-accent px-2 text-sm font-bold text-accentink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {isWeb
            ? "Chơi ngay"
            : game.downloadLinks.length === 0
              ? "Link cập nhật sau"
              : `Tải ${game.fileType}`}
        </Link>
      </div>
    </article>
  );
}
