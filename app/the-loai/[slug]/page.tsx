import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameExplorer from "@/components/GameExplorer";
import { ACTIVE_CATEGORIES, CATEGORIES, PUBLISHED_GAMES, gamesByCategory } from "@/lib/games";

export function generateStaticParams() {
  return ACTIVE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat || gamesByCategory(slug).length === 0) return { title: "Không tìm thấy thể loại" };
  return {
    title: `Game ${cat.name} chơi trực tiếp trên trình duyệt`,
    description: `${cat.description} Chơi game ${cat.name} thật trên Lẩu Game, rõ phiên bản, dung lượng và nguồn.`,
    alternates: { canonical: `/the-loai/${cat.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const games = gamesByCategory(slug);
  // Thể loại chưa có game thật thì trả 404, không hiện trang trống.
  if (!cat || games.length === 0) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Game {cat.name}</h1>
      <p className="mt-2 max-w-2xl text-muted">
        {cat.description} Hiện có {games.length} game thuộc thể loại này.
      </p>
      <div className="mt-6">
        <GameExplorer games={PUBLISHED_GAMES} initialCategory={slug} lockCategory />
      </div>
    </div>
  );
}
