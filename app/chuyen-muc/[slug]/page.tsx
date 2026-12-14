import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostExplorer from "@/components/PostExplorer";
import { POST_CATEGORIES, getAllPosts, postCategoryBySlug } from "@/lib/posts";

export function generateStaticParams() {
  return POST_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = postCategoryBySlug(slug);
  if (!cat) return { title: "Không tìm thấy chuyên mục" };
  return {
    title: `Bài viết: ${cat.name}`,
    description: cat.description,
    alternates: { canonical: `/chuyen-muc/${cat.slug}` },
  };
}

export default async function PostCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = postCategoryBySlug(slug);
  if (!cat) notFound();
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Đường dẫn" className="text-sm text-muted">
        <Link href="/" className="hover:underline">Trang chủ</Link> {" / "}
        <Link href="/bai-viet" className="hover:underline">Bài viết</Link> {" / "}
        <span className="text-ink">{cat.name}</span>
      </nav>
      <h1 className="mt-3 text-3xl font-black">{cat.name}</h1>
      <p className="mt-2 max-w-2xl text-muted">{cat.description}</p>
      <div className="mt-8">
        <PostExplorer posts={posts} initialCategory={cat.slug} />
      </div>
    </div>
  );
}
