import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlayFrame from "@/components/PlayFrame";
import { PUBLISHED_GAMES, getGame } from "@/lib/games";
import { SITE_NAME, siteUrl } from "@/lib/site";
import { normalizeRoomCode } from "@/lib/room-code";

const CONTROLS: Record<string, string> = {
  "co-ty-phu-3d": "Chọn 2–4 người chơi (đấu bot, chung máy hoặc online bằng mã phòng), chọn quân cờ 3D rồi bấm Bắt đầu. Tới lượt bấm Tung xúc xắc, mua đất, xây nhà theo bộ màu và dùng nút Toàn bàn / Theo quân 3D để đổi góc camera.",
  "nhay-qua-may": "Chạm màn hình, bấm chuột, Space hoặc phím ↑ để nhảy; giữ lâu nhảy cao hơn. Ăn sao +25 điểm, tốc độ tăng dần tới trần 2,0×.",
  "jackal-2d": "Cảm ứng: kéo cần lái ảo bên trái để lái xe, giữ nút BẮN và chạm LỰU ĐẠN bên phải (đa chạm). Máy tính: WASD lái xe, J bắn, K ném lựu đạn. Phá nhà giam cứu tù binh, chở về bãi đáp H; tù binh ★ và thùng ★ nâng cấp tên lửa.",
};

export function generateStaticParams() {
  return PUBLISHED_GAMES.filter((g) => g.fileType === "Web").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ room?: string | string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game || game.fileType !== "Web") return { title: "Không tìm thấy game" };
  // Link mời vào phòng chờ Cờ Tỷ Phú 3D (?room=XXXXX): thẻ chia sẻ riêng
  // cho phòng, mã hợp lệ mới dùng, mã rác rơi về thẻ game thường ở dưới.
  const roomCode =
    game.slug === "co-ty-phu-3d" ? normalizeRoomCode((await searchParams).room) : null;
  if (roomCode) {
    const title = `Vào phòng chờ Cờ Tỷ Phú 3D — Mã phòng ${roomCode} | ${SITE_NAME}`;
    const description = `Bạn được mời vào phòng chờ Cờ Tỷ Phú 3D trên ${SITE_NAME}. Bấm link để vào phòng ${roomCode}, chọn quân cờ và chờ chủ phòng bắt đầu — chơi ngay trên trình duyệt, miễn phí, không cần cài đặt.`;
    const image = {
      url: `${siteUrl()}/phong-cho/${roomCode}`,
      width: 1200,
      height: 630,
      type: "image/png",
      alt: `Phòng chờ Cờ Tỷ Phú 3D — mã phòng ${roomCode}`,
    };
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/play/${game.slug}?room=${roomCode}` },
      openGraph: {
        type: "website",
        locale: "vi_VN",
        siteName: SITE_NAME,
        url: `${siteUrl()}/play/${game.slug}?room=${roomCode}`,
        title,
        description,
        images: [image],
      },
      twitter: { card: "summary_large_image", title, description, images: [image.url] },
    };
  }
  const title = `Chơi ${game.name} trên trình duyệt — không cần cài đặt`;
  if (!game.shareImage && !game.shareDescription) {
    return { title: `Chơi ${game.name}`, description: game.shortDescription };
  }
  const shareDescription = game.shareDescription ?? game.shortDescription;
  const shareImage = game.shareImage ?? game.banner;
  return {
    title,
    description: shareDescription,
    alternates: { canonical: `/play/${game.slug}` },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url: `${siteUrl()}/play/${game.slug}`,
      title,
      description: shareDescription,
      images: [{ url: shareImage, width: 1200, height: 630, type: "image/png", alt: `${game.name} trên ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: [shareImage],
    },
  };
}

export default async function PlayGamePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ room?: string | string[] }>;
}) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game || game.fileType !== "Web") notFound();
  const roomCode =
    game.slug === "co-ty-phu-3d" ? normalizeRoomCode((await searchParams).room) : null;
  return (
    <PlayFrame
      slug={game.slug}
      name={game.name}
      controls={CONTROLS[game.slug] ?? game.shortDescription}
      roomCode={roomCode}
    />
  );
}
