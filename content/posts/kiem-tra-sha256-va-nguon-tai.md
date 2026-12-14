---
title: "Cách kiểm tra SHA-256 và nguồn tải trước khi cài game"
date: 2026-12-14
category: huong-dan
description: "SHA-256 là gì, cách tính mã băm của file APK/XAPK trên điện thoại và máy tính, đối chiếu với mã trên Lẩu Game và những dấu hiệu nguồn tải không đáng tin."
thumbnail: "/og-image.png"
tags: ["sha-256", "bao-mat", "nguon-tai", "apk"]
draft: false
source: "Lẩu Game"
---

Tải game ngoài cửa hàng ứng dụng thì việc kiểm tra file trước khi cài là thói quen đáng có. Hai thứ kiểm tra nhanh nhất là **nguồn tải** và mã **SHA-256**.

> Đây là bài viết khởi đầu, quản trị viên có thể sửa hoặc xóa trong trang quản trị `/admin`.

## SHA-256 là gì?

SHA-256 là một **mã băm**: từ nội dung file, thuật toán tính ra một chuỗi 64 ký tự hex duy nhất. Chỉ cần file bị sửa một byte, mã băm sẽ khác hẳn. Vì vậy, nếu mã SHA-256 của file bạn tải về **khớp** với mã ghi trên trang game, file đó đúng là file quản trị viên đã đăng, không bị tráo hay hỏng trong lúc tải.

Trên trang chi tiết của mỗi game, mục **Tải xuống** có dòng SHA-256 kèm nút sao chép. Nếu ghi “Chưa cập nhật” nghĩa là mã chưa được điền — khi đó hãy thận trọng hơn với nguồn tải.

## Cách tính SHA-256 của file đã tải

### Trên máy tính

- **Windows (PowerShell):** `Get-FileHash .\ten-game.apk -Algorithm SHA256`
- **macOS / Linux:** `shasum -a 256 ten-game.apk` hoặc `sha256sum ten-game.apk`

### Trên điện thoại Android

Dùng một ứng dụng quản lý file có tính năng kiểm tra mã băm (hash/checksum), chọn file vừa tải, chọn thuật toán **SHA-256** và chờ ứng dụng tính xong. File càng lớn càng mất thời gian, đó là bình thường.

Sau đó dán mã vừa tính cạnh mã trên Lẩu Game và so sánh: hai chuỗi phải **giống hệt nhau từng ký tự** (không phân biệt chữ hoa/thường). Khác dù một ký tự cũng coi như không khớp — đừng cài, hãy tải lại từ link chính thức trên trang game.

## Kiểm tra nguồn tải

- Chỉ dùng **link chính** hoặc **link dự phòng** ghi rõ tên nguồn trên trang chi tiết của game.
- Đối chiếu **phiên bản**, **dung lượng** và **package name** với thông tin trên web; file tải về lệch dung lượng nhiều là dấu hiệu đáng ngờ.
- Cẩn thận với trang tải bắt cài thêm ứng dụng lạ, bắt nhập mật khẩu, hoặc nút tải giả mạo chồng chéo — đó không phải link của Lẩu Game.
- Chỉ cấp quyền “Cài đặt ứng dụng không rõ nguồn gốc” cho trình duyệt hoặc trình cài bạn đang dùng, cài xong có thể tắt lại.
- Sau khi cài, kiểm tra quyền ứng dụng yêu cầu có hợp lý với thể loại game hay không.

## Khi nào nên báo lỗi?

Link tải không mở được, file tải về không khớp SHA-256, hoặc dung lượng lệch hẳn so với thông tin trên web — hãy bấm nút **Báo lỗi qua Facebook** ở trang của game và nhắn kèm tên game, phiên bản cùng mã SHA-256 bạn tính được. Thông tin đó giúp kiểm tra và thay link nhanh hơn nhiều.

Đọc thêm: [Hướng dẫn cài APK, XAPK và APKS trên Android](/bai-viet/huong-dan-cai-apk-xapk-apks).
