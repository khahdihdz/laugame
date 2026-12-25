import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều khoản & quyền sở hữu",
  description: "Chính sách quyền sở hữu và gỡ bỏ nội dung trên Lẩu Game — game trình duyệt và game Android việt hóa.",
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
            Lẩu Game đăng game chơi trực tiếp trên trình duyệt và bản việt hóa game Android; bản việt hóa/MOD ghi rõ người thực hiện, phiên bản và nguồn tải.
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
          <h2 className="text-xl font-extrabold text-ink">Game trên Lẩu Game</h2>
          <p className="mt-2">
            Các game đang đăng trên Lẩu Game gồm game chơi trực tiếp trên trình duyệt và game Android tải APK.
            Phiên bản, dung lượng và nguồn của từng game được ghi trên trang chi tiết;
            khi chưa có đánh giá hoặc số lượt chơi ghi nhận, web ghi rõ là chưa có thay vì hiển thị số liệu không có căn cứ.
          </p>
        </section>
      </div>
    </div>
  );
}
