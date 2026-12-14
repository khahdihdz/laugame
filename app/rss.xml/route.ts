import { getAllPosts, postCategoryName } from "@/lib/posts";
import { SITE_NAME, SITE_SUBTITLE, siteUrl } from "@/lib/site";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const base = siteUrl();
  const items = getAllPosts()
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}/bai-viet/${p.slug}</link>
      <guid>${base}/bai-viet/${p.slug}</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(postCategoryName(p.category))}</category>
      ${p.date ? `<pubDate>${new Date(`${p.date}T00:00:00+07:00`).toUTCString()}</pubDate>` : ""}
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_NAME)} — Bài viết</title>
    <link>${base}/bai-viet</link>
    <description>${esc(SITE_SUBTITLE)}</description>
    <language>vi-VN</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
