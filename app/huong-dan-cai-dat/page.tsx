import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hướng dẫn cài đặt game APK, XAPK, APKS",
  description: "Cách cài game Android từ file APK, XAPK, APKS, kiểm tra mã SHA-256 và xử lý lỗi ứng dụng chưa được cài đặt, khác chữ ký, thiếu dung lượng.",
  alternates: { canonical: "/huong-dan-cai-dat" },
};

const TOC = [
  ["#cai-apk", "Cài file APK"],
  ["#cai-xapk-apks", "Cài file XAPK / APKS"],
  ["#kiem-tra-sha256", "Kiểm tra mã SHA-256"],
  ["#loi-thuong-gap", "Lỗi thường gặp"],
];

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black">Hướng dẫn cài đặt</h1>
      <p className="mt-2 text-muted">
        Ba định dạng bạn sẽ gặp trên Lẩu Game: APK cài trực tiếp, còn XAPK/APKS là gói nhiều file con
        cần trình cài split APK. Đọc đúng mục của định dạng bạn đã tải.
      </p>

      <nav aria-label="Mục lục" className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-extrabold">Mục lục</h2>
        <ul className="mt-2 grid grid-cols-1 gap-1 text-sm">
          {TOC.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="flex min-h-11 items-center font-semibold text-accent underline">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="cai-apk" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Cài file APK</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
          <li>Tải file APK về máy, mở thư mục Tải xuống và bấm vào file.</li>
          <li>Nếu máy chặn, vào Cài đặt → Ứng dụng → quyền “Cài đặt ứng dụng không rõ nguồn gốc”, chỉ bật cho trình duyệt hoặc trình quản lý file bạn đang dùng.</li>
          <li>Bấm Cài đặt, chờ xong rồi mở game. Cài xong bạn có thể tắt lại quyền ở bước 2.</li>
        </ol>
      </section>

      <section id="cai-xapk-apks" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Cài file XAPK / APKS</h2>
        <p className="mt-3 leading-relaxed text-muted">
          XAPK và APKS đóng gói file APK chính cùng các file con (split APK) theo kiến trúc CPU, ngôn ngữ,
          mật độ màn hình. Trình cài mặc định của Android không mở trực tiếp các gói này.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
          <li>Cài một trình cài split APK uy tín, ví dụ SAI (Split APKs Installer) từ nguồn chính thức của nó.</li>
          <li>Mở trình cài, chọn file XAPK/APKS vừa tải, kiểm tra danh sách file con rồi bấm Cài đặt.</li>
          <li>Chỉ cấp quyền “Cài đặt ứng dụng không rõ nguồn gốc” cho trình cài đó; cài xong có thể tắt lại.</li>
          <li>Không trộn file con của nhiều nguồn hoặc nhiều phiên bản khác nhau, game sẽ báo lỗi thiếu file hoặc khác chữ ký.</li>
        </ol>
      </section>

      <section id="kiem-tra-sha256" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Kiểm tra mã SHA-256</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Mỗi trang game có mục SHA-256 (nếu quản trị viên đã cập nhật). Sau khi tải, hãy tính mã SHA-256
          của file trên máy bằng ứng dụng quản lý file có tính năng kiểm tra mã băm, rồi so với mã trên web.
          Hai mã giống hệt nhau mới cài; khác nhau nghĩa là file bị lỗi hoặc không đúng nguồn, hãy xóa và tải lại.
        </p>
      </section>

      <section id="loi-thuong-gap" className="mt-10 scroll-mt-24">
        <h2 className="text-2xl font-extrabold">Lỗi thường gặp</h2>
        <dl className="mt-4 space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="font-bold">“Ứng dụng chưa được cài đặt”</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              Thường do file tải chưa xong, thiếu dung lượng trống, hoặc máy Android thấp hơn yêu cầu tối thiểu
              ghi trên trang game. Tải lại file, giải phóng bộ nhớ và kiểm tra lại phiên bản Android.
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="font-bold">Khác chữ ký với bản đang cài</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              Bản mới được ký bằng khóa khác bản cũ nên Android không cho cài đè. Hãy tải bản cùng nguồn với
              bản đang dùng, hoặc gỡ bản cũ rồi cài mới (lưu ý: gỡ game sẽ mất dữ liệu chưa sao lưu).
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="font-bold">Thiếu dung lượng</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              Game cần dung lượng trống lớn hơn kích thước file tải vì còn giải nén khi cài. Hãy để trống
              ít nhất gấp đôi dung lượng ghi trên trang game.
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="font-bold">Android quá cũ hoặc sai kiến trúc CPU</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              Kiểm tra mục “Android tối thiểu” và “Kiến trúc CPU” trong bảng thông tin game. Hầu hết điện thoại
              hiện nay là arm64-v8a; máy rất cũ có thể là armeabi-v7a.
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-sm">
          Vẫn không cài được? Quay lại{" "}
          <Link href="/games" className="font-semibold text-accent underline">kho game</Link>{" "}
          và báo link hỏng ở trang của game đó để quản trị viên kiểm tra.
        </p>
      </section>
    </div>
  );
}
