import type { Metadata } from "next";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import LatestGames from "@/components/LatestGames";
import { ACTIVE_CATEGORIES, PUBLISHED_GAMES, gamesByCategory, siteStats } from "@/lib/games";
import { SITE_NAME, SITE_SHARE_IMAGE, SITE_SUBTITLE, SITE_TAGLINE, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} — ${SITE_TAGLINE}` },
  description: `${SITE_SUBTITLE}. Chơi ngay trên trình duyệt hoặc tải APK Android việt hóa.`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    url: `${siteUrl()}/`,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_SUBTITLE,
    images: [
      {
        url: SITE_SHARE_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_SUBTITLE,
    images: [SITE_SHARE_IMAGE],
  },
};

function Section({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const featured = PUBLISHED_GAMES.filter((g) => g.featured);
  const recentlyUpdated = [...PUBLISHED_GAMES]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
  const hot = [...PUBLISHED_GAMES]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
  const latest = [...PUBLISHED_GAMES].sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));

  const { total, offline, updatedLast30Days } = siteStats();
  const stats = [
    { value: total, label: "game trong kho" },
    { value: offline, label: "game chơi offline" },
    { value: updatedLast30Days, label: "game cập nhật trong 30 ngày" },
  ];

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:py-16">
          <h1 className="text-4xl font-black sm:text-5xl">{SITE_NAME}</h1>
          <p className="mt-3 text-xl font-bold text-accent">{SITE_TAGLINE}</p>
          <p className="mx-auto mt-2 max-w-2xl text-muted">{SITE_SUBTITLE}.</p>

          <form action="/tim-kiem" method="get" role="search" className="mx-auto mt-7 flex max-w-xl">
            <label className="sr-only" htmlFor="hero-search">Tìm game</label>
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder="Tìm game… ví dụ: co ty phu, nhay qua may"
              className="min-h-12 w-full min-w-0 rounded-l-xl border border-line bg-bg px-4 text-ink placeholder:text-muted"
            />
            <button type="submit" className="min-h-12 shrink-0 rounded-r-xl bg-accent px-5 font-bold text-accentink">
              Tìm game
            </button>
          </form>

          <dl className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="min-w-0 rounded-2xl border border-line bg-bg px-2 py-4">
                <dt className="order-2 mt-1 block text-xs text-muted">{s.label}</dt>
                <dd className="text-2xl font-black">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">
            Số liệu tính trực tiếp từ {total} game thật đang đăng trên web.
          </p>
        </div>
      </section>

      <Section id="noi-bat" title="Game nổi bật" description="Những món được chọn đưa lên đầu nồi.">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
          {featured.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </Section>

      <Section id="moi-cap-nhat" title="Mới cập nhật" description="Sắp xếp theo ngày cập nhật phiên bản mới nhất.">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
          {recentlyUpdated.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </Section>

      <Section
        id="game-hot"
        title="Game hot"
        description="Ưu tiên game nổi bật, sau đó theo ngày cập nhật gần nhất."
      >
        <ol className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
          {hot.map((game, i) => (
            <li key={game.slug} className="relative h-full min-w-0">
              <span
                aria-hidden="true"
                className="absolute left-1 -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-accent2 text-xs font-black text-white shadow"
              >
                {i + 1}
              </span>
              <GameCard game={game} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="the-loai" title="Thể loại" description="Chọn món theo khẩu vị của bạn.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ACTIVE_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/the-loai/${cat.slug}`}
              className="min-w-0 rounded-2xl border border-line bg-surface p-4 hover:bg-surface2"
            >
              <span className="font-bold">{cat.name}</span>
              <span className="mt-1 block text-xs text-muted">{cat.description}</span>
              <span className="mt-2 block text-xs font-semibold text-accent">
                {gamesByCategory(cat.slug).length} game
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Game mới nhất" description="Theo ngày phát hành, bấm Xem thêm để tải tiếp danh sách.">
        <LatestGames games={latest} />
        <p className="mt-6 text-center text-sm">
          Muốn lọc theo thể loại, dung lượng, offline?{" "}
          <Link href="/games" className="font-bold text-accent underline">
            Mở trang tất cả game
          </Link>
        </p>
      </Section>

    </>
  );
}
