import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import ReportButton from "@/components/ReportButton";
import GameCard from "@/components/GameCard";
import { CopyButton, ShareButton } from "@/components/ShareAndCopy";
import {
  PUBLISHED_GAMES,
  categoryName,
  formatDate,
  formatNumber,
  formatSize,
  getGame,
  isVietnamese,
  languageName,
  relatedGames,
  type Game,
} from "@/lib/games";
import { SITE_NAME, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return PUBLISHED_GAMES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return { title: "Không tìm thấy game" };
  const title =
    game.fileType === "Web"
      ? `Chơi ${game.name} trên trình duyệt — không cần cài đặt`
      : `Tải ${game.name} ${game.version} cho Android (${game.fileType}, ${formatSize(game.fileSizeBytes)})`;
  const shareDescription = game.shareDescription ?? game.shortDescription;
  const shareImage = game.shareImage
    ? { url: game.shareImage, width: 1200, height: 630, alt: `${game.name} trên ${SITE_NAME}` }
    : { url: game.banner, width: 1200, height: 675, alt: `Ảnh bìa ${game.name}` };
  return {
    title,
    description: shareDescription,
    alternates: { canonical: `/game/${game.slug}` },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      ...(game.shareImage ? { url: `${siteUrl()}/game/${game.slug}` } : {}),
      title,
      description: shareDescription,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: [shareImage.url],
    },
  };
}

function installNotes(game: Game): string[] {
  const fileType = game.fileType;
  if (fileType === "Web") {
    if (game.slug === "co-ty-phu-3d") {
      return [
        "Bấm “Chơi ngay”, chọn 2–4 người chơi (đấu bot hoặc chơi chung máy) và mẫu quân cờ 3D, rồi bấm Bắt đầu để camera hạ thấp xuống sau quân.",
        "Tới lượt, bấm Tung xúc xắc; xúc xắc hiện rõ kết quả rồi quân tự nhảy từng ô, camera chạy theo sau quân ở góc nhìn thứ ba.",
        "Dừng ở ô đất trống thì chọn mua hoặc bỏ qua để đấu giá; đủ bộ màu mới xây được nhà, xây đều tối đa 4 nhà rồi nâng khách sạn.",
        "Chạm vào ô để xem tên, giá và tiền thuê; dùng nút Toàn bàn để xem tổng thể, Theo quân 3D để quay lại sau quân, và giảm Chất lượng nếu máy yếu.",
      ];
    }
    if (game.slug === "nhay-qua-may") {
      return [
        "Bấm “Chơi ngay” để mở game ngay trên trình duyệt, không cần tải hay cài đặt gì thêm.",
        "Chạm màn hình, bấm chuột hoặc nhấn Space/phím ↑ để nhảy; giữ lâu hơn để nhảy cao hơn.",
        "Ăn sao được +25 điểm, tốc độ tăng dần tới trần 2,0×; rơi khỏi mây là thua, bấm chơi lại để vào ván mới.",
        "Bạn có thể bật Toàn màn hình, tạm dừng, tắt âm thanh hoặc chọn Đồ họa Thấp nếu máy yếu; kỷ lục được lưu trên máy của bạn.",
      ];
    }
    return [
      "Bấm “Chơi ngay” để mở game ngay trên trình duyệt, không cần tải hay cài đặt gì thêm.",
      "Điều khiển bằng chạm màn hình, chuột hoặc bàn phím theo hướng dẫn hiện trong game.",
      "Sau lần mở đầu, game chơi offline được khi trình duyệt còn giữ bộ nhớ đệm hoặc đã cài ứng dụng PWA.",
    ];
  }
  if (fileType === "APK") {
    return [
      "Tải file APK về máy, mở file và bấm Cài đặt.",
      "Nếu máy hỏi, chỉ cho phép “Cài đặt ứng dụng không rõ nguồn gốc” đối với trình duyệt hoặc trình quản lý file bạn đang dùng; cài xong có thể tắt lại.",
      "Nếu báo khác chữ ký với bản đang cài, hãy gỡ bản cũ trước (lưu ý mất dữ liệu game) hoặc tải đúng bản cùng nguồn.",
    ];
  }
  return [
    `File ${fileType} là gói gồm nhiều file APK con (split APK), không cài trực tiếp bằng trình cài mặc định của Android.`,
    "Hãy dùng trình cài split APK như SAI (Split APKs Installer) hoặc trình cài XAPK/APKS tương thích để mở file và cài.",
    "Chỉ cho phép “Cài đặt ứng dụng không rõ nguồn gốc” đối với trình cài bạn đang dùng; cài xong có thể tắt lại.",
    "Nếu báo thiếu file con hoặc khác chữ ký, tải lại đủ gói từ một nguồn duy nhất, đừng trộn file của nhiều nguồn.",
  ];
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();
  const related = relatedGames(game);

  const isWeb = game.fileType === "Web";
  const info: [string, string][] = isWeb
    ? [
        ["Phiên bản", game.version],
        ["Nền tảng", "Trình duyệt web (điện thoại và máy tính)"],
        ["Định dạng", "Web — chơi trực tiếp, không cần cài đặt"],
        ["Dung lượng", formatSize(game.fileSizeBytes)],
        ["Ngôn ngữ", game.languages.map(languageName).join(", ")],
        ["Chơi offline", game.offline ? "Có, chơi offline được" : "Không, cần kết nối mạng để mở game"],
        ["Quảng cáo", game.hasAds ? "Có quảng cáo" : "Không quảng cáo"],
        ["Mua trong ứng dụng", game.hasInAppPurchases ? "Có" : "Không"],
        ["Nhà phát triển", game.developer],
        ["Nhà phát hành", game.publisher ?? "Chưa cập nhật"],
        ["Ngày phát hành", formatDate(game.releasedAt)],
        ["Ngày cập nhật", formatDate(game.updatedAt)],
      ]
    : [
        ["Phiên bản", game.version],
        ["Version code", game.versionCode !== null ? String(game.versionCode) : "Chưa cập nhật"],
        ["Package name", game.packageName],
        ["Dung lượng", formatSize(game.fileSizeBytes)],
        ["Định dạng file", game.fileType],
        ["Android tối thiểu", `Android ${game.minAndroid} trở lên`],
        ["Kiến trúc CPU", game.architectures.join(", ")],
        ["Ngôn ngữ", game.languages.map(languageName).join(", ")],
        ["Chơi offline", game.offline ? "Có, chơi offline được" : "Không, cần kết nối mạng"],
        ["Quảng cáo", game.hasAds ? "Có quảng cáo" : "Không quảng cáo"],
        ["Mua trong ứng dụng", game.hasInAppPurchases ? "Có" : "Không"],
        ["Nhà phát triển", game.developer],
        ["Nhà phát hành", game.publisher ?? "Chưa cập nhật"],
        ["Ngày phát hành", formatDate(game.releasedAt)],
        ["Ngày cập nhật", formatDate(game.updatedAt)],
      ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.name,
    description: game.shortDescription,
    url: `${siteUrl()}/game/${game.slug}`,
    image: `${siteUrl()}${game.banner}`,
    author: { "@type": "Organization", name: game.developer },
    genre: game.categories.map(categoryName),
    gamePlatform: isWeb ? "Web browser" : "Android",
    applicationCategory: "GameApplication",
    operatingSystem: isWeb ? "Any (web browser)" : `Android ${game.minAndroid}+`,
    softwareVersion: game.version,
    ...(game.rating !== null
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: game.rating, ratingCount: 1 } }
      : {}),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Đường dẫn" className="text-sm text-muted">
        <Link href="/" className="hover:underline">Trang chủ</Link> {" / "}
        <Link href="/games" className="hover:underline">Tất cả game</Link> {" / "}
        <span className="text-ink">{game.name}</span>
      </nav>

      <div className="relative mt-4 aspect-video overflow-hidden rounded-2xl border border-line bg-surface2">
        <Image src={game.banner} alt={`Ảnh bìa ${game.name}`} fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
      </div>

      <div className="mt-6 flex flex-wrap items-start gap-4">
        <Image src={game.icon} alt="" width={84} height={84} className="rounded-2xl border border-line" />
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-black leading-tight [overflow-wrap:anywhere]">{game.name}</h1>
          <p className="mt-1 text-muted">
            {game.developer} · {game.categories.map(categoryName).join(" · ")}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {isWeb ? (
              <span className="font-semibold text-accent">Chơi trực tiếp trên trình duyệt</span>
            ) : (
              <>
                {game.rating !== null && <span>★ {String(game.rating).replace(".", ",")} (đánh giá mẫu)</span>}
                <span>{formatNumber(game.downloads)} lượt tải ghi nhận (số liệu mẫu)</span>
              </>
            )}
            {isVietnamese(game) && <span className="font-semibold text-accent">Có tiếng Việt</span>}
            {game.offline && <span className="font-semibold text-accent">Chơi offline</span>}
          </p>
        </div>
        <ShareButton title={`${game.name} trên ${SITE_NAME}`} />
      </div>

      <section id="tai-xuong" className="mt-8 scroll-mt-24 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-xl font-extrabold">{isWeb ? "Chơi ngay" : "Tải xuống"}</h2>
        <p className="mt-1 text-sm text-muted">
          {isWeb
            ? `Phiên bản ${game.version} · ${formatSize(game.fileSizeBytes)} · Web — chơi trực tiếp trên trình duyệt điện thoại và máy tính, không cần cài đặt.`
            : `Phiên bản ${game.version} · ${formatSize(game.fileSizeBytes)} · ${game.fileType} · Android ${game.minAndroid} trở lên. Link tải hiện là link mẫu, sẽ thay bằng link thật khi đăng game chính thức.`}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {game.downloadLinks.map((link, i) => (
            <a
              key={`${link.provider}-${i}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                i === 0
                  ? "flex min-h-14 flex-col items-center justify-center rounded-xl bg-accent px-4 py-3 text-center font-bold text-accentink"
                  : "flex min-h-14 flex-col items-center justify-center rounded-xl border border-line px-4 py-3 text-center font-bold hover:bg-surface2"
              }
            >
              <span>
                {isWeb ? link.label : i === 0 ? `Tải ${game.fileType}` : link.label} — {link.provider}
              </span>
              <span className="text-xs font-medium opacity-80">
                v{game.version} · {formatSize(game.fileSizeBytes)}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">SHA-256:</span>
          {game.sha256 ? (
            <>
              <code className="min-w-0 flex-1 break-all rounded-lg bg-surface2 px-3 py-2 text-xs">{game.sha256}</code>
              <CopyButton text={game.sha256} label="Sao chép SHA-256" />
            </>
          ) : (
            <span className="text-muted">Chưa cập nhật — hãy kiểm tra nguồn tải trước khi cài.</span>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span>{isWeb ? "Game không mở được? Nhắn kèm tên game và phiên bản giúp mình nhé." : "Link không tải được? Nhắn kèm tên game và phiên bản giúp mình nhé."}</span>
          <ReportButton label="Báo lỗi qua Facebook" />
          {game.sourceUrl && (
            <a href={game.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
              Nguồn / trang chính thức
            </a>
          )}
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <section>
            <h2 className="text-xl font-extrabold">Giới thiệu game</h2>
            {game.description.split(/\n\n+/).map((para, i) => (
              <p key={i} className="mt-3 leading-relaxed text-muted">{para}</p>
            ))}
            <h3 className="mt-6 font-bold">Tính năng nổi bật</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {game.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-extrabold">Ảnh chụp màn hình</h2>
            <div className="mt-4">
              <Gallery screenshots={game.screenshots} gameName={game.name} />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-extrabold">Có gì mới</h2>
            <div className="mt-4 space-y-4">
              {game.changelog.map((entry) => (
                <article key={entry.version} className="rounded-2xl border border-line bg-surface p-4">
                  <h3 className="font-bold">
                    Phiên bản {entry.version} <span className="text-sm font-medium text-muted">· {formatDate(entry.date)}</span>
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                    {entry.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-extrabold">{isWeb ? "Cách chơi" : `Hướng dẫn cài đặt ${game.fileType}`}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
              {installNotes(game).map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
            {!isWeb && (
              <p className="mt-3 text-sm">
                Xem hướng dẫn đầy đủ và cách xử lý lỗi tại{" "}
                <Link href="/huong-dan-cai-dat" className="font-semibold text-accent underline">
                  trang Hướng dẫn cài đặt
                </Link>
                .
              </p>
            )}
          </section>
        </div>

        <aside className="h-fit min-w-0 rounded-2xl border border-line bg-surface p-5">
          <h2 className="text-lg font-extrabold">Thông tin game</h2>
          <dl className="mt-3 divide-y divide-line text-sm">
            {info.map(([label, value]) => (
              <div key={label} className="flex gap-3 py-2.5">
                <dt className="w-28 shrink-0 font-semibold text-muted sm:w-36">{label}</dt>
                <dd className="min-w-0 [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold">Game liên quan</h2>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
            {related.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
