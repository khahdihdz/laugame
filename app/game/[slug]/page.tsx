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
  formatSize,
  getGame,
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
      : `Tải ${game.name} ${game.fileType} việt hóa cho Android`;
  const shareDescription = game.shareDescription ?? game.shortDescription;
  const shareImage = {
    url: game.shareImage ?? game.banner,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: `${game.name} trên ${SITE_NAME}`,
  };
  return {
    title,
    description: shareDescription,
    alternates: { canonical: `/game/${game.slug}` },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url: `${siteUrl()}/game/${game.slug}`,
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

function howToPlay(game: Game): string[] {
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
  if (game.slug === "jackal-2d") {
    return [
      "Bấm “Chơi ngay”, chọn độ khó rồi bấm Xuất phát để lái xe jeep tiến về phía pháo đài địch.",
      "Trên điện thoại, kéo cần lái ảo bên trái để lái, giữ nút BẮN và chạm LỰU ĐẠN bên phải; trên máy tính dùng WASD để lái, J bắn và K ném lựu đạn.",
      "Phá nhà giam để cứu tù binh, chở tối đa 8 người về bãi đáp H; cứu đủ 5 người bạn được thêm một xe dự bị.",
      "Nhặt tù binh ★ và thùng ★ để nâng cấp lựu đạn thành tên lửa, rồi đánh sập lõi pháo đài ở cuối bản đồ để thắng trận.",
    ];
  }
  if (game.slug === "co-dau-giay-9") {
    return [
      "Bấm “Tải APK — Gofile” hoặc “Link dự phòng — Pixeldrain” ở mục Tải xuống, tải file CoDauGiay9_GiacMongLaPhu_VI-MOD-v10.apk về điện thoại Android 7.0 trở lên rồi cài đặt (cho phép cài từ trình duyệt/tệp nếu Android hỏi).",
      "Nếu máy đang có bản gốc tiếng Trung, hãy sao lưu dữ liệu nếu có thể rồi gỡ bản gốc trước khi cài, vì bản việt hóa khác chữ ký. Đang dùng bản VI-MOD cũ thì cài đè để giữ dữ liệu.",
      "Mở game và chờ màn hình chờ tự vào game, đừng bấm vội khi game đang khởi tạo. Chạm để đọc thoại, khám phá cảnh, nhặt vật phẩm và dùng manh mối để giải đố.",
      "Nút MOD nhỏ ở mép màn hình kéo thả được: chạm để mở bảng, chỉ bật tính năng bạn muốn dùng; không tính năng nào tự bật.",
    ];
  }
  if (game.slug === "neighbours-back-from-hell") {
    return [
      "Link tải đang được cập nhật sau tại mục Tải xuống ở đầu bài. Khi có link, tải file Neighbours-back-From-Hell-1.4-VI-MOD.apk (khoảng 1,5 GB, đã gồm dữ liệu OBB) bằng Wi-Fi rồi cài đặt; nếu máy đang có bản gốc/bản khác chữ ký, gỡ bản cũ trước vì bản việt hóa khác chữ ký và dữ liệu lưu cũ có thể mất.",
      "Mở game, nếu giao diện đang ở ngôn ngữ khác thì vào tùy chọn ngôn ngữ và chọn Tiếng Việt.",
      "Trong mỗi màn, quan sát thói quen của ông hàng xóm, nhặt đồ vật quanh nhà, bày trò nghịch ở các điểm tương tác rồi trốn vào tủ/điểm ẩn nấp trước khi ông ta quay lại; bị tóm sẽ mất mạng.",
      "Nút MOD bo tròn bán trong suốt kéo thả được: chạm để mở bảng, chỉ bật tính năng bạn muốn dùng; không tính năng nào tự bật.",
    ];
  }
  if (game.slug === "norikas-case") {
    return [
      "Bấm “Tải APK” ở mục Tải xuống, tải file NorikasCase-1.1-VI-MOD-v2.apk (khoảng 1,3 GB) từ MediaFire bằng Wi-Fi rồi cài đặt; kiểm tra SHA-256 trên trang này sau khi tải.",
      "Đang dùng bản VI-MOD v1 thì cài đè để giữ dữ liệu chơi. Nếu máy đang có bản gốc, gỡ bản gốc trước vì bản việt hóa khác chữ ký và dữ liệu lưu của bản gốc có thể mất.",
      "Mở game là tiếng Việt mặc định. Chạm để đọc thoại, đưa ra lựa chọn (lựa chọn tốt nhất được đánh dấu ★) và quản lý tiền, kinh doanh, quan hệ giữa các chương điều tra.",
      "Nút MOD nhỏ ở góc màn hình kéo thả được: chạm để mở bảng, chỉ bật tính năng bạn muốn dùng; không tính năng nào tự bật. Chỉ dành cho người chơi từ 18 tuổi trở lên.",
    ];
  }
  if (game.fileType !== "Web") {
    return [
      `Bấm nút tải ${game.fileType} ở mục Tải xuống, tải file về điện thoại Android rồi cài đặt.`,
      "Kiểm tra phiên bản, dung lượng và SHA-256 trên trang này trước khi cài.",
      "Mở game và chơi theo hướng dẫn hiện trong game.",
    ];
  }
  return [
    "Bấm “Chơi ngay” để mở game ngay trên trình duyệt, không cần tải hay cài đặt gì thêm.",
    "Điều khiển bằng chạm màn hình, chuột hoặc bàn phím theo hướng dẫn hiện trong game.",
    "Sau lần mở đầu, game chơi offline được khi trình duyệt còn giữ bộ nhớ đệm hoặc đã cài ứng dụng PWA.",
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
  const info: [string, string][] = [
    ["Phiên bản", game.version],
    ...(game.versionCode ? [["Mã phiên bản", String(game.versionCode)] as [string, string]] : []),
    ["Nền tảng", isWeb ? "Trình duyệt web (điện thoại và máy tính)" : `Android ${game.minAndroid} trở lên`],
    ["Định dạng", isWeb ? "Web — chơi trực tiếp, không cần cài đặt" : `${game.fileType} — tải về cài trên Android`],
    ...(game.packageName ? [["Tên gói", game.packageName] as [string, string]] : []),
    ["Dung lượng", formatSize(game.fileSizeBytes)],
    ["Ngôn ngữ", game.languages.map(languageName).join(", ")],
    ["Chơi offline", game.offline ? "Có, phần chơi chính chơi offline được" : "Không, cần kết nối mạng để mở game"],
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
    image: `${siteUrl()}${game.shareImage ?? game.banner}`,
    author: { "@type": "Organization", name: game.developer },
    genre: game.categories.map(categoryName),
    gamePlatform: isWeb ? "Web browser" : "Android",
    applicationCategory: "GameApplication",
    operatingSystem: isWeb ? "Any (web browser)" : `Android ${game.minAndroid}+`,
    softwareVersion: game.version,
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Đường dẫn" className="flex items-center gap-1.5 text-sm text-muted">
        <Link href="/" className="shrink-0 hover:underline">Trang chủ</Link>
        <span aria-hidden="true">/</span>
        <Link href="/games" className="shrink-0 hover:underline">Tất cả game</Link>
        <span aria-hidden="true">/</span>
        <span className="min-w-0 truncate text-ink">{game.name}</span>
      </nav>

      <div className="relative mt-4 aspect-[1200/630] overflow-hidden rounded-2xl border border-line bg-surface2">
        <Image src={game.banner} alt={`Ảnh bìa ${game.name}`} fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
        {game.tags.includes("18+") && (
          <span
            aria-label="Chỉ dành cho người từ 18 tuổi"
            className="absolute bottom-3 right-3 grid h-14 w-14 place-items-center rounded-full border-[3px] border-white bg-red-600 text-base font-black text-white shadow-xl sm:h-16 sm:w-16 sm:text-lg"
          >
            18+
          </span>
        )}
      </div>

      <div className="mt-5 flex items-start gap-3 sm:mt-6 sm:gap-4">
        <Image
          src={game.icon}
          alt=""
          width={84}
          height={84}
          className="h-[72px] w-[72px] shrink-0 rounded-2xl border border-line object-cover sm:h-[84px] sm:w-[84px]"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-balance text-2xl font-black leading-snug sm:text-3xl">{game.name}</h1>
          <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
            {game.developer} · {game.categories.map(categoryName).join(" · ")}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-surface2 px-2.5 py-1 text-xs font-semibold text-accent sm:px-3 sm:text-sm">
              {isWeb ? (
                <>
                  <span className="sm:hidden">Chơi trên trình duyệt</span>
                  <span className="hidden sm:inline">Chơi trực tiếp trên trình duyệt</span>
                </>
              ) : (
                <>
                  <span className="sm:hidden">{game.fileType} · Android {game.minAndroid}+</span>
                  <span className="hidden sm:inline">Tải {game.fileType} cho Android {game.minAndroid}+</span>
                </>
              )}
            </span>
            {game.tags.includes("18+") && (
              <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-black text-white sm:px-3 sm:text-sm">
                18+ · Chỉ dành cho người từ 18 tuổi
              </span>
            )}
            {game.offline && (
              <span className="rounded-full bg-surface2 px-2.5 py-1 text-xs font-semibold text-accent sm:px-3 sm:text-sm">
                <span className="sm:hidden">Offline</span>
                <span className="hidden sm:inline">Chơi offline</span>
              </span>
            )}
            <span className="ml-auto">
              <ShareButton title={`${game.name} trên ${SITE_NAME}`} />
            </span>
          </div>
        </div>
      </div>

      <section
        id={isWeb ? "choi-ngay" : "tai-xuong"}
        className="mt-6 scroll-mt-24 rounded-2xl border border-line bg-surface p-4 sm:mt-8 sm:p-5"
      >
        <h2 className="text-xl font-extrabold">{isWeb ? "Chơi ngay" : "Tải xuống"}</h2>
        <p className="mt-1 text-sm text-muted">
          {isWeb
            ? `Phiên bản ${game.version} · ${formatSize(game.fileSizeBytes)} · Web — chơi trực tiếp trên trình duyệt điện thoại và máy tính, không cần cài đặt.`
            : `Phiên bản ${game.version} · ${formatSize(game.fileSizeBytes)} · ${game.fileType} cho Android ${game.minAndroid} trở lên. Kiểm tra SHA-256 bên dưới sau khi tải.`}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {game.downloadLinks.length === 0 && !isWeb && (
            <div
              aria-disabled="true"
              className="flex min-h-14 flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface2 px-4 py-3 text-center font-bold text-muted sm:col-span-2"
            >
              <span>Link tải cập nhật sau</span>
              <span className="text-xs font-medium opacity-80">
                Bài đăng đã lên kèm ảnh màn hình, link {game.fileType} sẽ bổ sung ngay tại đây khi sẵn sàng
              </span>
            </div>
          )}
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
                {link.label} — {link.provider}
              </span>
              <span className="text-xs font-medium opacity-80">
                v{game.version} · {formatSize(game.fileSizeBytes)}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-surface2 px-3 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold">SHA-256</span>
            {game.sha256 && <CopyButton text={game.sha256} label="Sao chép" />}
          </div>
          {game.sha256 ? (
            <code className="mt-1 block break-all font-mono text-[11px] leading-relaxed text-muted">
              {game.sha256}
            </code>
          ) : (
            <span className="mt-1 block text-sm text-muted">Chưa cập nhật.</span>
          )}
        </div>
        <div className="mt-4 flex flex-col items-start gap-2.5 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <span>Game không mở được? Nhắn kèm tên game và phiên bản giúp mình nhé.</span>
          <ReportButton label="Báo lỗi qua Facebook" />
          {game.sourceUrl && (
            <a href={game.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
              {game.sourceUrl.includes("laublog.vercel.app") ? "Bài giới thiệu trên Lẩu Blog" : "Nguồn / trang chính thức"}
            </a>
          )}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 items-start gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
        <div className="min-w-0 space-y-4 sm:space-y-6">
          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-xl font-extrabold">Giới thiệu game</h2>
            {game.description.split(/\n\n+/).map((para, i) => (
              <p key={i} className="mt-3 text-justify leading-relaxed text-muted">{para}</p>
            ))}
            <h3 className="mt-6 font-bold">Tính năng nổi bật</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-justify leading-relaxed text-muted">
              {game.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-xl font-extrabold">Ảnh chụp màn hình</h2>
            <div className="mt-4">
              <Gallery screenshots={game.screenshots} gameName={game.name} portrait={!isWeb} />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-xl font-extrabold">Có gì mới</h2>
            <div className="mt-4 space-y-4">
              {game.changelog.map((entry) => (
                <article key={entry.version} className="rounded-xl bg-surface2 p-4">
                  <h3 className="font-bold">
                    Phiên bản {entry.version} <span className="text-sm font-medium text-muted">· {formatDate(entry.date)}</span>
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-justify text-sm leading-relaxed text-muted">
                    {entry.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-xl font-extrabold">Cách chơi</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-justify leading-relaxed text-muted">
              {howToPlay(game).map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="h-fit min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-extrabold">Thông tin game</h2>
          <dl className="mt-3 divide-y divide-line text-sm">
            {info.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-3 py-2.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                <dt className="font-semibold text-muted">{label}</dt>
                <dd className="min-w-0 text-right leading-relaxed [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold">Game liên quan</h2>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5">
            {related.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
