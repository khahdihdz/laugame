// Đường dẫn cũ đã chuyển sang /play (xem redirects trong next.config.ts).
// File stub này thay bản cũ còn sót trong repo vì snapshot push không xóa file.
import { notFound } from "next/navigation";

export default function OldPlayMenuPage() {
  notFound();
}
