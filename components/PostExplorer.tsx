"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PostCard from "@/components/PostCard";
import { POST_CATEGORIES, postCategoryName } from "@/lib/post-categories";
import { normalizeText } from "@/lib/text";
import type { PostMeta } from "@/lib/posts";

// 6 bài mỗi trang, giống Lẩu Blog.
export const POST_PAGE_SIZE = 6;

function matches(post: PostMeta, query: string): boolean {
  const q = normalizeText(query);
  if (!q) return true;
  const haystack = normalizeText(
    [post.title, post.description, postCategoryName(post.category), ...post.tags].join(" "),
  );
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export default function PostExplorer({
  posts,
  initialCategory = "",
}: {
  posts: PostMeta[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) => (!category || p.category === category) && matches(p, query),
      ),
    [posts, category, query],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / POST_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filtered.slice(
    (safePage - 1) * POST_PAGE_SIZE,
    safePage * POST_PAGE_SIZE,
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [safePage]);

  const inputClass =
    "min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted";

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0">
          <label className="sr-only" htmlFor="post-search">
            Tìm bài viết
          </label>
          <input
            id="post-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Tìm bài viết… (gõ không dấu cũng được)"
            className={inputClass}
          />
        </div>
        <div className="min-w-0">
          <label className="sr-only" htmlFor="post-category">
            Lọc theo chuyên mục
          </label>
          <select
            id="post-category"
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            className={inputClass}
          >
            <option value="">Tất cả chuyên mục</option>
            {POST_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" role="status">
        {filtered.length} bài viết
        {category ? ` trong chuyên mục ${postCategoryName(category)}` : ""}
        {query ? ` khớp “${query}”` : ""}.
        {(query || category) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("");
              setPage(1);
            }}
            className="ml-2 font-semibold text-accent underline"
          >
            Xóa bộ lọc
          </button>
        )}
      </p>

      {pagePosts.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-line bg-surface p-6 text-center text-muted">
          Chưa có bài viết nào phù hợp. Thử từ khóa khác hoặc xóa bộ lọc nhé.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pagePosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Phân trang bài viết"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
            className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2 disabled:opacity-40"
          >
            ← Trang trước
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === safePage ? "page" : undefined}
              onClick={() => setPage(n)}
              className={
                n === safePage
                  ? "min-h-11 min-w-11 rounded-lg bg-accent px-3 text-sm font-bold text-accentink"
                  : "min-h-11 min-w-11 rounded-lg border border-line px-3 text-sm font-semibold hover:bg-surface2"
              }
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage(safePage + 1)}
            className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2 disabled:opacity-40"
          >
            Trang sau →
          </button>
        </nav>
      )}
    </div>
  );
}
