import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlayFrame from "@/components/PlayFrame";
import { PUBLISHED_GAMES, getGame } from "@/lib/games";
import { SITE_NAME, siteUrl } from "@/lib/site";

const CONTROLS: Record<string, string> = {
  "co-ty-phu-3d": "Chọn 2–4 người chơi (đấu bot, chung máy hoặc online bằng mã phòng), chọn quân cờ 3D rồi bấm Bắt đầu. Tới lượt bấm Tung xúc xắc, mua đất, xây nhà theo bộ màu và dùng nút Toàn bàn / Theo quân 3D để đổi góc camera.",
  "nhay-qua-may": "Chạm màn hình, bấm chuột, Space hoặc phím ↑ để nhảy; giữ lâu nhảy cao hơn. Ăn sao +25 điểm, tốc độ tăng dần tới trần 2,0×.",
};

export function generateStaticParams() {
  return PUBLISHED_GAMES.filter((g) => g.fileType === "Web").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game || game.fileType !== "Web") return { title: "Không tìm thấy game" };
  const title = `Chơi ${game.name} trên trình duyệt — không cần cài đặt`;
  if (!game.shareImage && !game.shareDescription) {
    return { title: `Chơi ${game.name}`, description: game.shortDescription };
  }
  const shareDescription = game.shareDescription ?? game.shortDescription;
  const shareImage = game.shareImage ?? game.banner;
  return {
    title,
    description: shareDescription,
    alternates: { canonical: `/choi/${game.slug}` },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url: `${siteUrl()}/choi/${game.slug}`,
      title,
      description: shareDescription,
      images: [{ url: shareImage, width: 1200, height: 630, alt: `${game.name} trên ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shareDescription,
      images: [shareImage],
    },
  };
}

export default async function PlayGamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game || game.fileType !== "Web") notFound();
  return <PlayFrame slug={game.slug} name={game.name} controls={CONTROLS[game.slug] ?? game.shortDescription} />;
}
