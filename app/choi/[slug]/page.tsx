// Đường dẫn cũ đã chuyển sang /play/<slug> (xem redirects trong next.config.ts).
import { notFound } from "next/navigation";

export default function OldPlayGamePage() {
  notFound();
}
