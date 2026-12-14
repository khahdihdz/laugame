import Image from "next/image";
import Link from "next/link";
import { postCategoryName } from "@/lib/post-categories";
import { formatDate } from "@/lib/text";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <Link
        href={`/bai-viet/${post.slug}`}
        className="relative block aspect-video bg-surface2"
        aria-label={`Đọc bài ${post.title}`}
      >
        <Image
          src={post.thumbnail}
          alt={`Ảnh bìa bài viết ${post.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <Link
            href={`/chuyen-muc/${post.category}`}
            className="rounded-full bg-chip px-2.5 py-1 font-semibold text-ink hover:bg-surface2"
          >
            {postCategoryName(post.category)}
          </Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingMinutes} phút đọc</span>
        </p>
        <h3 className="line-clamp-2 font-bold leading-snug [overflow-wrap:anywhere]">
          <Link href={`/bai-viet/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        {post.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">
            {post.description}
          </p>
        )}
        <p className="mt-auto pt-2">
          <Link
            href={`/bai-viet/${post.slug}`}
            className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2"
          >
            Đọc tiếp
          </Link>
        </p>
      </div>
    </article>
  );
}
