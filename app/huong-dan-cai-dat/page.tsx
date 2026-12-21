import { notFound } from "next/navigation";

// Trang hướng dẫn cài đặt đã bị loại bỏ khỏi Lẩu Game (21/12/2026):
// web chỉ còn game chơi trực tiếp trên trình duyệt. Stub này giữ địa chỉ cũ trả 404.
export default function RemovedInstallGuidePage() {
  notFound();
}
