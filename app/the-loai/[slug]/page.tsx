import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameExplorer from "@/components/GameExplorer";
import { CATEGORIES, PUBLISHED_GAMES, gamesByCategory } from "@/lib/games";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return { title: "Không tìm thấy thể loại" };
  return {
    title: `Game ${cat.name} cho Android`,
    description: `${cat.description} Tải game ${cat.name} cho Android với thông tin rõ phiên bản, dung lượng và nguồn tải.`,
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
  if (!cat) notFound();
  const games = gamesByCategory(slug);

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
