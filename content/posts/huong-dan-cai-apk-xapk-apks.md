---
title: "Hướng dẫn cài APK, XAPK và APKS trên Android"
date: 2026-12-14
category: huong-dan
description: "Phân biệt APK, XAPK, APKS và cách cài từng định dạng trên Android: cấp quyền cài ứng dụng không rõ nguồn gốc, dùng trình cài split APK và xử lý lỗi thường gặp."
thumbnail: "/og-image.png"
tags: ["apk", "xapk", "apks", "cai-dat", "android"]
draft: false
source: "Lẩu Game"
---

Game Android tải ngoài cửa hàng ứng dụng thường có ba định dạng: **APK**, **XAPK** và **APKS**. Bài này tóm tắt cách cài từng loại; hướng dẫn đầy đủ kèm cách xử lý lỗi nằm ở trang [Hướng dẫn cài đặt](/huong-dan-cai-dat).

> Đây là bài viết khởi đầu, quản trị viên có thể sửa hoặc xóa trong trang quản trị `/admin`.

## APK — cài trực tiếp

APK là một file cài đặt duy nhất.

1. Tải file `.apk` về máy.
2. Mở file bằng trình quản lý file hoặc trình duyệt, bấm **Cài đặt**.
3. Nếu máy hỏi, chỉ cho phép **“Cài đặt ứng dụng không rõ nguồn gốc”** đối với ứng dụng bạn đang dùng để mở file. Cài xong có thể tắt lại quyền này.

## XAPK và APKS — cần trình cài split APK

XAPK/APKS là gói gồm nhiều file APK con (split APK: file chính, file theo kiến trúc CPU, file ngôn ngữ, file tài nguyên…). Trình cài mặc định của Android **không** mở trực tiếp được hai định dạng này.

1. Cài một trình cài split APK, ví dụ **SAI (Split APKs Installer)**.
2. Mở file `.xapk` hoặc `.apks` bằng trình cài đó và bấm cài đặt.
3. Chỉ cấp quyền “Cài đặt ứng dụng không rõ nguồn gốc” cho trình cài split APK.
4. Tải trọn gói từ **một nguồn duy nhất**, đừng trộn file con của nhiều nguồn khác nhau vì dễ lỗi thiếu file hoặc khác chữ ký.

Trên trang chi tiết của mỗi game, Lẩu Game ghi rõ định dạng file ngay ở nút tải, ví dụ “Tải XAPK”, để bạn chuẩn bị đúng cách cài.

## Lỗi thường gặp

- **“Ứng dụng chưa được cài đặt”**: thường do file tải chưa trọn vẹn, máy thiếu dung lượng, hoặc bản đang cài trên máy khác chữ ký với bản mới. Hãy tải lại file, kiểm tra dung lượng trống, và nếu khác chữ ký thì gỡ bản cũ trước khi cài (lưu ý gỡ game sẽ mất dữ liệu chưa sao lưu).
- **Android quá cũ**: so sánh “Android tối thiểu” trên trang game với phiên bản Android của máy trong Cài đặt → Giới thiệu điện thoại.
- **Thiếu file con khi cài XAPK/APKS**: tải lại đủ gói từ một nguồn, không đổi tên hay giải nén rồi cài lẻ từng file.
- **Kiến trúc CPU không khớp**: máy Android phổ biến hiện nay dùng `arm64-v8a`; thông tin này có trong bảng thông tin của từng game.

## Trước khi cài, kiểm tra nhanh

- Đối chiếu **phiên bản** và **dung lượng** file đã tải với thông tin trên trang game.
- Nếu game có mã **SHA-256**, hãy kiểm tra mã của file tải về có khớp không — cách làm chi tiết nằm trong bài [Cách kiểm tra SHA-256 và nguồn tải trước khi cài game](/bai-viet/kiem-tra-sha256-va-nguon-tai).
- Chỉ tải từ link chính hoặc link dự phòng ghi rõ nguồn trên Lẩu Game; gặp link hỏng, bấm nút **Báo lỗi qua Facebook** ở trang của game.

Xem thêm hướng dẫn đầy đủ tại [trang Hướng dẫn cài đặt](/huong-dan-cai-dat).
