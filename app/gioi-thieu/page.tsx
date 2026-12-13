import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_SUBTITLE, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: `${SITE_NAME} — ${SITE_SUBTITLE}.`,
  alternates: { canonical: "/gioi-thieu" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black">Giới thiệu {SITE_NAME}</h1>
      <p className="mt-3 text-lg font-bold text-accent">{SITE_TAGLINE}</p>
      <div className="mt-4 space-y-4 leading-relaxed text-muted">
        <p>
          {SITE_NAME} là {SITE_SUBTITLE.toLowerCase()}. Mỗi game đều ghi rõ phiên bản, dung lượng,
          định dạng file APK/XAPK/APKS, yêu cầu Android tối thiểu, kiến trúc CPU, ngôn ngữ và nguồn tải
          để bạn quyết định trước khi bấm tải — không cần đăng ký tài khoản.
        </p>
        <p>
          Bạn có thể tìm game không dấu, lọc theo thể loại, máy Android của mình, chơi offline hay online,
          và xem hướng dẫn cài đặt cho từng định dạng file.
        </p>
        <h2 className="pt-2 text-xl font-extrabold text-ink">Gửi game hoặc báo link hỏng</h2>
        <p>
          Muốn giới thiệu một game bạn có quyền chia sẻ, hoặc phát hiện link tải không còn hoạt động?
          Hãy gửi email kèm tên game, phiên bản và link nguồn chính thức. Địa chỉ liên hệ hiện là địa chỉ mẫu,
          sẽ được cập nhật khi web công khai chính thức.
        </p>
        <p>
          <a
            href="mailto:baolinkhong@example.com?subject=G%E1%BB%ADi%20game%20%2F%20b%C3%A1o%20link%20h%E1%BB%8Fng%20cho%20L%E1%BA%A9u%20Game"
            className="font-semibold text-accent underline"
          >
            Gửi email cho Lẩu Game
          </a>{" "}
          hoặc quay lại{" "}
          <Link href="/games" className="font-semibold text-accent underline">kho game</Link>.
        </p>
      </div>
    </div>
  );
}
