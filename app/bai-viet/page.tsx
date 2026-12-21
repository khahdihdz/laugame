import { notFound } from "next/navigation";

// Hệ thống bài viết đã bị loại bỏ khỏi Lẩu Game (21/12/2026).
// File stub này giữ để địa chỉ cũ trả 404 thay vì hiển thị nội dung cũ.
export default function RemovedPage() {
  notFound();
}
