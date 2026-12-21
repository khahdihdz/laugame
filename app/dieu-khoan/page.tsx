import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều khoản & quyền sở hữu",
  description: "Chính sách quyền sở hữu, gỡ bỏ nội dung và trách nhiệm kiểm tra nguồn tải trên Lẩu Game.",
  alternates: { canonical: "/dieu-khoan" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black">Điều khoản &amp; quyền sở hữu</h1>
      <div className="mt-6 space-y-6 leading-relaxed text-muted">
        <section>
          <h2 className="text-xl font-extrabold text-ink">Quyền sở hữu game</h2>
          <p className="mt-2">
            Mọi game, tên gọi, hình ảnh và thương hiệu thuộc về nhà phát triển/nhà phát hành tương ứng.
            Lẩu Game chỉ đăng game do quản trị viên có quyền chia sẻ, game miễn phí/mã nguồn mở,
            hoặc liên kết tới nguồn chính thức. Website không tự lưu trữ file cài đặt của bên thứ ba.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-ink">Yêu cầu gỡ bỏ</h2>
          <p className="mt-2">
            Nếu bạn là chủ sở hữu quyền và cho rằng một mục trên web xâm phạm quyền của bạn, hãy gửi email
            kèm bằng chứng sở hữu và đường link cụ thể. Quản trị viên sẽ kiểm tra và gỡ bỏ hoặc sửa liên kết
            trong thời gian sớm nhất khi yêu cầu hợp lệ.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-ink">Trách nhiệm khi tải và cài đặt</h2>
          <p className="mt-2">
            Trước khi cài, hãy kiểm tra nguồn tải, phiên bản, dung lượng và mã SHA-256 (nếu có) trên trang game.
            Chỉ cấp quyền “Cài đặt ứng dụng không rõ nguồn gốc” cho ứng dụng bạn tin tưởng và tắt lại sau khi cài.
            Lẩu Game không chịu trách nhiệm cho file bạn tải từ nguồn ngoài khác với link được ghi trên web.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-ink">Game trên Lẩu Game</h2>
          <p className="mt-2">
            Các game đang đăng trên Lẩu Game là game thật chơi trực tiếp trên trình duyệt.
            Phiên bản, dung lượng và nguồn của từng game được ghi trên trang chi tiết;
            khi chưa có đánh giá hoặc số lượt chơi ghi nhận, web ghi rõ là chưa có thay vì hiển thị số liệu không có căn cứ.
          </p>
        </section>
      </div>
    </div>
  );
}
