import Image from "next/image";
import Link from "next/link";
import {
  categoryName,
  formatDate,
  formatSize,
  isVietnamese,
  type Game,
} from "@/lib/games";

export default function GameCard({ game }: { game: Game }) {
  const badges: string[] = [];
  if (game.featured) badges.push("Nổi bật");
  if (isVietnamese(game)) badges.push("Việt hóa");
  if (game.offline) badges.push("Offline");

  return (
    <article className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <Link href={`/game/${game.slug}`} className="relative block aspect-video bg-surface2" aria-label={`Xem chi tiết ${game.name}`}>
        <Image
          src={game.banner}
          alt={`Ảnh bìa ${game.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start gap-3">
          <Image src={game.icon} alt="" width={48} height={48} className="shrink-0 rounded-xl" />
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-bold leading-snug">
              <Link href={`/game/${game.slug}`} className="hover:underline">{game.name}</Link>
            </h3>
            <p className="mt-0.5 text-xs text-muted">
              {game.categories.map(categoryName).join(" · ")}
            </p>
          </div>
        </div>

        {badges.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Nhãn game">
            {badges.map((b) => (
              <li key={b} className="rounded-full bg-chip px-2.5 py-1 text-xs font-semibold">{b}</li>
            ))}
          </ul>
        )}

        <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted [&>div]:min-w-0 [&>div]:[overflow-wrap:anywhere]">
          <div>Phiên bản <span className="font-semibold text-ink">{game.version}</span></div>
          <div>Dung lượng <span className="font-semibold text-ink">{formatSize(game.fileSizeBytes)}</span></div>
          {game.fileType === "Web" ? (
            <div>Nền tảng <span className="font-semibold text-ink">Web</span></div>
          ) : (
            <div>Android <span className="font-semibold text-ink">{game.minAndroid}+</span></div>
          )}
          <div>Cập nhật <span className="font-semibold text-ink">{formatDate(game.updatedAt)}</span></div>
        </dl>

        <div className="mt-auto flex gap-2 pt-2">
          <Link
            href={`/game/${game.slug}`}
            className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-line px-3 text-sm font-semibold hover:bg-surface2"
          >
            Xem chi tiết
          </Link>
          <Link
            href={`/game/${game.slug}#tai-xuong`}
            className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-accent px-3 text-sm font-bold text-accentink"
          >
            {game.fileType === "Web" ? "Chơi ngay" : `Tải ${game.fileType}`}
          </Link>
        </div>
      </div>
    </article>
  );
}
