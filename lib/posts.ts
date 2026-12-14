import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { normalizeText } from "./text";

export { normalizeText, formatDate } from "./text";

export {
  POST_CATEGORIES,
  postCategoryBySlug,
  postCategoryName,
  type PostCategory,
} from "./post-categories";
import { postCategoryName } from "./post-categories";

export interface PostMeta {
  slug: string;
  title: string;
  /** Ngày đăng dạng YYYY-MM-DD. */
  date: string;
  description: string;
  category: string;
  tags: string[];
  thumbnail: string;
  draft: boolean;
  source: string;
  sourceUrl: string;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
}

const postsDir = path.join(process.cwd(), "content", "posts");
export const DEFAULT_THUMBNAIL = "/og-image.png";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Bài viết chỉ do quản trị viên đăng qua /admin hoặc file Markdown trong
// repo, nhưng vẫn escape HTML thô và chặn link javascript:/data: để một
// bài copy từ nguồn ngoài không chèn được script vào trang.
interface MarkedHtmlToken { text?: string; raw?: string }
interface MarkedLinkToken {
  href?: string;
  title?: string | null;
  text?: string;
  tokens?: unknown[];
}
interface MarkedRendererThis {
  parser?: { parseInline: (tokens: unknown[]) => string };
}

// marked 12 chạy renderer theo token nhưng type khai báo vẫn là chữ ký cũ,
// nên ép kiểu tại điểm đăng ký này; hành vi đã kiểm chứng bằng node trực tiếp.
marked.use({
  renderer: {
    html(token: MarkedHtmlToken | string) {
      const text = typeof token === "string" ? token : token.text ?? token.raw ?? "";
      return escapeHtml(text);
    },
    link(this: MarkedRendererThis, token: MarkedLinkToken) {
      const href = token.href ?? "";
      const safe = /^(https?:\/\/|mailto:|\/|#)/i.test(href) ? href : "#";
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : "";
      const external = /^https?:\/\//i.test(safe)
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      const inner =
        this.parser && token.tokens
          ? this.parser.parseInline(token.tokens)
          : escapeHtml(token.text ?? "");
      return `<a href="${escapeHtml(safe)}"${title}${external}>${inner}</a>`;
    },
  } as never,
});

function readingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): PostMeta {
  const rawDate = data.date;
  const date =
    rawDate instanceof Date
      ? rawDate.toISOString().slice(0, 10)
      : String(rawDate ?? "").slice(0, 10);
  return {
    slug,
    title: String(data.title ?? slug),
    date,
    description: String(data.description ?? ""),
    category: String(data.category ?? "tin-game"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    thumbnail: String(data.thumbnail ?? data.image ?? DEFAULT_THUMBNAIL),
    draft: data.draft === true,
    source: String(data.source ?? "Lẩu Game"),
    sourceUrl: String(data.sourceUrl ?? ""),
    readingMinutes: readingMinutes(content),
  };
}

/** Toàn bộ bài đã đăng (bỏ bài nháp), mới nhất trước. */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];
  const posts = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
      const { data, content } = matter(raw);
      return toMeta(slug, data as Record<string, unknown>, content);
    })
    .filter((p) => !p.draft);
  posts.sort((a, b) => b.date.localeCompare(a.date));
  return posts;
}

/** Một bài theo slug; bài nháp hoặc không tồn tại trả null (trang 404). */
export function getPost(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const meta = toMeta(slug, data as Record<string, unknown>, content);
  if (meta.draft) return null;
  return { ...meta, html: marked.parse(content) as string };
}

export function postsByCategory(categorySlug: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === categorySlug);
}

export function relatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
}

/** Tìm bài không dấu theo tiêu đề, mô tả, chuyên mục và thẻ. */
export function postMatchesQuery(post: PostMeta, query: string): boolean {
  const q = normalizeText(query);
  if (!q) return true;
  const haystack = normalizeText(
    [post.title, post.description, postCategoryName(post.category), ...post.tags].join(" "),
  );
  return q.split(/\s+/).every((word) => haystack.includes(word));
}
