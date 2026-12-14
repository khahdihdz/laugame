// Chuyên mục bài viết của Lẩu Game — file thuần, dùng được cả client/server.
// slug dùng trong URL /chuyen-muc/<slug> và frontmatter (category).
export interface PostCategory {
  slug: string;
  name: string;
  description: string;
}

export const POST_CATEGORIES: PostCategory[] = [
  {
    slug: "tin-game",
    name: "Tin game",
    description: "Tin tức, giới thiệu và điểm qua các game đáng chơi trên Android.",
  },
  {
    slug: "huong-dan",
    name: "Hướng dẫn",
    description: "Hướng dẫn cài đặt, kiểm tra file và xử lý lỗi khi tải game.",
  },
  {
    slug: "viet-hoa",
    name: "Việt hóa",
    description: "Bản Việt hóa, tiến độ dịch và cách cài bản tiếng Việt.",
  },
  {
    slug: "cap-nhat",
    name: "Cập nhật",
    description: "Thông báo cập nhật phiên bản game và thay đổi trên Lẩu Game.",
  },
];

export function postCategoryBySlug(slug: string): PostCategory | null {
  return POST_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function postCategoryName(slug: string): string {
  return postCategoryBySlug(slug)?.name ?? slug;
}
