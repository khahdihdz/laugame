import type { Metadata } from "next";
import Link from "next/link";
import PostExplorer from "@/components/PostExplorer";
import { POST_CATEGORIES, getAllPosts } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bài viết",
  description: `Tin game, hướng dẫn cài đặt, Việt hóa và cập nhật trên ${SITE_NAME}.`,
  alternates: { canonical: "/bai-viet" },
};

export default function PostsPage() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Bài viết</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Tin game, hướng dẫn cài đặt, bản Việt hóa và thông báo cập nhật — mỗi bài một món,
        nhúng chung một nồi với kho game.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Chuyên mục bài viết">
        {POST_CATEGORIES.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/chuyen-muc/${cat.slug}`}
              className="inline-flex min-h-11 items-center rounded-full bg-chip px-4 text-sm font-semibold hover:bg-surface2"
            >
              {cat.name}
            </Link>
          </li>
        ))}
        <li>
          <a
            href="/rss.xml"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold hover:bg-surface2"
          >
            RSS
          </a>
        </li>
      </ul>
      <div className="mt-8">
        <PostExplorer posts={posts} />
      </div>
    </div>
  );
}
