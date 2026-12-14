import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import ReportButton from "@/components/ReportButton";
import { ShareButton } from "@/components/ShareAndCopy";
import {
  formatDate,
  getAllPosts,
  getPost,
  postCategoryName,
  relatedPosts,
} from "@/lib/posts";
import { SITE_NAME, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/bai-viet/${post.slug}` },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
      images: [{ url: post.thumbnail, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.thumbnail],
    },
  };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  const canonical = `${siteUrl()}/bai-viet/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `${siteUrl()}${post.thumbnail}`,
    url: canonical,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    articleSection: postCategoryName(post.category),
    keywords: post.tags.join(", "),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Đường dẫn" className="text-sm text-muted">
        <Link href="/" className="hover:underline">Trang chủ</Link> {" / "}
        <Link href="/bai-viet" className="hover:underline">Bài viết</Link> {" / "}
        <Link href={`/chuyen-muc/${post.category}`} className="hover:underline">
          {postCategoryName(post.category)}
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-black leading-tight [overflow-wrap:anywhere] sm:text-4xl">
        {post.title}
      </h1>
      {post.description && (
        <p className="mt-3 text-lg leading-relaxed text-muted">{post.description}</p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.readingMinutes} phút đọc</span>
        <Link
          href={`/chuyen-muc/${post.category}`}
          className="rounded-full bg-chip px-2.5 py-1 text-xs font-semibold text-ink hover:bg-surface2"
        >
          {postCategoryName(post.category)}
        </Link>
        <span className="ml-auto">
          <ShareButton title={`${post.title} trên ${SITE_NAME}`} />
        </span>
      </div>

      <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl border border-line bg-surface2">
        <Image
          src={post.thumbnail}
          alt={`Ảnh bìa bài viết ${post.title}`}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      <article
        className="post-body mt-8 min-w-0"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {post.tags.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Thẻ bài viết">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-chip px-3 py-1 text-xs font-semibold">
              #{tag}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-6 text-right text-sm text-muted">
        Nguồn:{" "}
        {post.sourceUrl ? (
          <a
            href={post.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline"
          >
            {post.source}
          </a>
        ) : (
          <Link href={canonical} className="font-semibold text-accent underline">
            {post.source}
          </Link>
        )}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-5 text-sm">
        <span>Bài viết có chỗ chưa đúng hoặc link trong bài bị hỏng?</span>
        <ReportButton label="Báo lỗi qua Facebook" />
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold">Bài viết liên quan</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
