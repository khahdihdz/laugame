import Link from "next/link";
import ReportButton from "@/components/ReportButton";
import { SITE_NAME, SITE_SUBTITLE, SITE_TAGLINE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">{SITE_NAME}</p>
          <p className="mt-1 font-medium">{SITE_TAGLINE}</p>
          <p className="mt-2 text-sm text-muted">{SITE_SUBTITLE}. Không cần tài khoản để xem và tải game.</p>
        </div>
        <nav aria-label="Liên kết cuối trang" className="grid min-w-0 grid-cols-1 content-start gap-1 text-sm">
          <Link className="flex min-h-11 items-center font-bold hover:underline" href="/choi">🎮 Chơi ngay trên trình duyệt</Link>
          <Link className="flex min-h-11 items-center hover:underline" href="/games">Tất cả game</Link>
          <Link className="flex min-h-11 items-center hover:underline" href="/bai-viet">Bài viết</Link>
          <Link className="flex min-h-11 items-center hover:underline" href="/huong-dan-cai-dat">Hướng dẫn cài đặt</Link>
          <Link className="flex min-h-11 items-center hover:underline" href="/gioi-thieu">Giới thiệu</Link>
          <Link className="flex min-h-11 items-center hover:underline" href="/dieu-khoan">Điều khoản &amp; quyền sở hữu</Link>
        </nav>
        <div className="text-sm text-muted">
          <p>
            {SITE_NAME} chỉ đăng game do quản trị viên có quyền chia sẻ, game miễn phí/mã nguồn mở,
            hoặc link tới nguồn chính thức. Quyền sở hữu game thuộc về nhà phát triển.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span>Gặp link hỏng?</span>
            <ReportButton label="Báo lỗi qua Facebook" />
          </div>
          <p className="mt-3">Dữ liệu game hiện tại là dữ liệu mẫu hư cấu để kiểm tra giao diện.</p>
        </div>
      </div>
    </footer>
  );
}
