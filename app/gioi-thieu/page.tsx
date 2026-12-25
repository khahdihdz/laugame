import type { Metadata } from "next";
import Link from "next/link";
import ReportButton from "@/components/ReportButton";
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
          ngôn ngữ và nguồn để bạn biết rõ trước khi bấm chơi hoặc tải APK — không cần đăng ký tài khoản.
        </p>
        <p>
          Bạn có thể tìm game không dấu, lọc theo thể loại, chơi offline hay online,
          cài menu chơi ngay thành ứng dụng PWA, hoặc tải game Android việt hóa từ trang chi tiết của từng game.
        </p>
        <h2 className="pt-2 text-xl font-extrabold text-ink">Báo lỗi game</h2>
        <p>
          Phát hiện game không còn mở được hoặc chơi bị lỗi? Hãy nhắn qua Facebook kèm tên game,
          phiên bản và mô tả lỗi để mình kiểm tra và cập nhật.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ReportButton label="Nhắn Facebook cho Lẩu Game" />
          <span>
            hoặc quay lại{" "}
            <Link href="/games" className="font-semibold text-accent underline">kho game</Link>.
          </span>
        </div>
      </div>
    </div>
  );
}
