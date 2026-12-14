# Lẩu Game

**Mỗi game một món, nhúng vào là chơi**
Kho tải game Android — rõ phiên bản, rõ dung lượng, rõ nguồn tải.

Website tải game mobile Android bằng tiếng Việt: tìm kiếm không dấu, lọc theo thể loại/ngôn ngữ/định dạng APK-XAPK-APKS/phiên bản Android/offline, trang chi tiết từng game với phiên bản, dung lượng, SHA-256, changelog và hướng dẫn cài đặt. Không cần tài khoản, không cần database.

> **Lưu ý dữ liệu mẫu:** toàn bộ 10 game đang hiển thị là **dữ liệu mẫu hư cấu** (tên có chữ “(Mẫu)”), ảnh SVG tự tạo, link tải dạng `https://example.com/THAY_LINK_TAI_THAT...`, điểm đánh giá và lượt tải là số liệu mẫu. Xem mục “Cần thay trước khi công khai” ở cuối file.

## Công nghệ

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Dữ liệu game trong `data/games.json`, trang game static-generate khi build
- Không host file APK/XAPK trong repo/Vercel: web chỉ giữ metadata và link tải ngoài (GitHub Releases, Gofile, Pixeldrain, trang chính thức)

## Chạy ở máy local

Yêu cầu Node.js 20 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000

Các lệnh kiểm tra:

```bash
npm run validate:games   # kiểm tra data/games.json: trùng slug, link HTTPS, ảnh tồn tại, SHA-256...
npm run lint
npm run typecheck
npm run build            # build production
npm run start            # chạy bản production sau khi build
```

## Thêm game mới

1. Thêm một mục vào mảng trong `data/games.json` (xem ví dụ đầy đủ bên dưới).
2. Bỏ ảnh vào `public/images/games/<slug>/` gồm `icon`, `banner` và các `shot-*.svg` (hoặc `.webp`/`.png` thật, sửa đường dẫn tương ứng trong JSON). Muốn tạo nhanh ảnh SVG mẫu cho game mới: `npm run generate:placeholders`.
3. Chạy `npm run validate:games` — phải báo OK mới commit.
4. Commit và push lên nhánh `main`; Vercel tự deploy bản mới.

Trường `status: "draft"` sẽ ẩn game khỏi website và sitemap; đổi thành `"published"` khi sẵn sàng đăng.

Ví dụ một mục game đầy đủ:

```json
{
  "slug": "ten-game-khong-dau",
  "name": "Tên game",
  "developer": "Nhà phát triển",
  "publisher": null,
  "categories": ["hanh-dong"],
  "tags": ["offline", "viet-hoa"],
  "shortDescription": "Mô tả ngắn 1-2 câu.",
  "description": "Mô tả đầy đủ.\n\nCó thể nhiều đoạn, cách nhau bằng dòng trống.",
  "features": ["Tính năng 1", "Tính năng 2"],
  "icon": "/images/games/ten-game-khong-dau/icon.svg",
  "banner": "/images/games/ten-game-khong-dau/banner.svg",
  "screenshots": ["/images/games/ten-game-khong-dau/shot-1.svg"],
  "version": "1.0.0",
  "versionCode": 100,
  "packageName": "com.example.game",
  "fileType": "APK",
  "fileSizeBytes": 104857600,
  "minAndroid": "8.0",
  "architectures": ["arm64-v8a"],
  "languages": ["vi", "en"],
  "offline": true,
  "hasAds": false,
  "hasInAppPurchases": false,
  "rating": 4.5,
  "downloads": 0,
  "releasedAt": "2026-01-01",
  "updatedAt": "2026-01-15",
  "sha256": null,
  "sourceUrl": "https://example.com/trang-chinh-thuc",
  "downloadLinks": [
    { "label": "Link chính", "provider": "GitHub Releases", "url": "https://example.com/THAY_LINK_TAI_THAT.apk" }
  ],
  "changelog": [
    { "version": "1.0.0", "date": "2026-01-15", "notes": ["Phát hành đầu tiên."] }
  ],
  "featured": false,
  "status": "published"
}
```

Quy ước dữ liệu:

- `slug`: duy nhất, chữ thường không dấu, số và dấu gạch ngang; là URL `/game/<slug>`.
- `categories`: một hoặc nhiều trong `hanh-dong`, `nhap-vai`, `chien-thuat`, `dua-xe`, `giai-do`, `mo-phong`, `the-thao`, `phieu-luu`, `indie`, `viet-hoa`.
- `fileType`: `APK`, `XAPK` hoặc `APKS`. `fileSizeBytes`: dung lượng file tính bằng byte (web tự hiển thị MB/GB).
- `sha256`: mã SHA-256 thật của file tải (64 ký tự hex) hoặc `null` nếu chưa có — web sẽ ghi “Chưa cập nhật”, không bịa mã.
- `downloadLinks[].url`: bắt buộc HTTPS. Link đầu tiên là nút tải chính, các link sau là dự phòng.
- Chỉ đăng game bạn có quyền chia sẻ, game miễn phí/mã nguồn mở, hoặc link tới nguồn chính thức.

## Đăng bài viết

Web có chuyên mục bài viết như blog: danh sách ở `/bai-viet` (tìm kiếm không dấu, lọc chuyên mục, phân trang 6 bài/trang), chi tiết ở `/bai-viet/<slug>`, chuyên mục ở `/chuyen-muc/<slug>`, RSS ở `/rss.xml`. Bốn chuyên mục: **Tin game** (`tin-game`), **Hướng dẫn** (`huong-dan`), **Việt hóa** (`viet-hoa`), **Cập nhật** (`cap-nhat`). Ba bài khởi đầu ngày 14/12/2026 là bài mẫu thật, sửa/xóa thoải mái trong `/admin`.

### Cách 1: Đăng qua trang quản trị `/admin` (Decap CMS)

Trang quản trị đã có sẵn tại https://laugame.vercel.app/admin — đăng nhập bằng GitHub, viết bài trên điện thoại, bấm Công bố là bài được commit vào `content/posts` và Vercel tự deploy. **Nhưng đăng nhập chỉ hoạt động sau khi quản trị viên tự thiết lập GitHub OAuth App một lần** (bước này cần tài khoản GitHub của bạn nên không ai làm thay được):

1. Vào GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Điền: Application name `Lẩu Game Admin`, Homepage URL `https://laugame.vercel.app`, Authorization callback URL `https://laugame.vercel.app/api/callback`. Bấm **Register application**.
3. Copy **Client ID**, bấm **Generate a new client secret** và copy **Client Secret** (chỉ hiện một lần).
4. Vào Vercel → project **laugame** → **Settings → Environment Variables**, thêm hai biến cho môi trường **Production**:
   - `OAUTH_GITHUB_CLIENT_ID` = Client ID vừa copy.
   - `OAUTH_GITHUB_CLIENT_SECRET` = Client Secret vừa copy.
5. Vào **Deployments**, bấm **Redeploy** bản production mới nhất để biến môi trường có hiệu lực.
6. Mở https://laugame.vercel.app/admin, bấm đăng nhập GitHub, cấp quyền cho OAuth App. Từ đó đăng bài trực tiếp trên web được.

Không dán Client Secret vào chat, vào code hay vào `.env.example`; chỉ đặt trên Vercel. Nếu chưa làm bước này, mở `/admin` vẫn thấy giao diện quản trị nhưng bấm đăng nhập sẽ hiện trang giải thích thiếu cấu hình — web và bài viết vẫn chạy bình thường.

### Cách 2: Thêm file Markdown rồi push (dùng được ngay, không cần OAuth)

Tạo file `content/posts/<slug-khong-dau>.md` với frontmatter:

```markdown
---
title: "Tiêu đề bài viết"
date: 2026-12-14
category: tin-game
description: "Mô tả ngắn hiện trên thẻ bài và khi chia sẻ."
thumbnail: "/og-image.png"
tags: ["android", "huong-dan"]
draft: false
source: "Lẩu Game"
sourceUrl: ""
---

Nội dung bài viết bằng Markdown…
```

- `category` là một trong: `tin-game`, `huong-dan`, `viet-hoa`, `cap-nhat`.
- `draft: true` thì bài bị ẩn khỏi web, sitemap và RSS; mở trực tiếp URL bài nháp trả 404.
- `thumbnail` để trống hoặc `/og-image.png` nếu chưa có ảnh riêng; ảnh tải lên qua `/admin` nằm ở `public/images/posts`, đường dẫn trên web là `/images/posts/<ten-anh>`.
- `source`/`sourceUrl`: bài gốc để `Lẩu Game` và `sourceUrl` trống; bài sưu tầm/dịch lại ghi tên nguồn và link đúng bài gốc.
- Push lên nhánh `main` là Vercel tự deploy; bài mới hiện ở `/bai-viet`, trang chủ mục Bài viết mới nhất, sitemap và RSS.

## Deploy Vercel qua Import GitHub

1. Tạo repo GitHub trống tên `laugame` (public hoặc private đều được), nhánh chính `main`, không thêm README/.gitignore/license mẫu nếu sẽ push code có sẵn lên.
2. Push toàn bộ mã nguồn lên repo; kiểm tra không có secret, không có file APK/XAPK lớn, không có `node_modules` hoặc `.next` (đã có trong `.gitignore`).
3. Vào Vercel → **Add New… → Project** → **Import Git Repository** → chọn repo `laugame` (cấp quyền GitHub cho Vercel nếu được hỏi).
4. Framework Preset để **Next.js** (Vercel tự nhận diện), Root Directory để `./`, Build Command mặc định `npm run build`, Output Directory mặc định của Next.js, Install Command mặc định.
5. Environment Variables: đặt `NEXT_PUBLIC_SITE_URL` bằng domain chính thức nếu đã có, ví dụ `https://laugame.vercel.app`. Chưa có domain thì bỏ trống ở lần deploy đầu; web tự suy ra domain Vercel được cấp. Sau khi biết domain chính thức, thêm biến rồi redeploy để canonical/OG/sitemap đúng tuyệt đối.
6. Bấm **Deploy**, chờ build xanh, mở domain `*.vercel.app` được cấp và kiểm tra trang chủ, một trang thể loại, một trang chi tiết game, tìm kiếm, `/sitemap.xml`, `/robots.txt`.
7. Từ đó mỗi lần push lên nhánh `main`, Vercel tự deploy bản mới; push nhánh khác tạo Preview Deployment. Cập nhật game chỉ cần sửa `data/games.json`, thêm ảnh, commit và push.
8. Gắn domain riêng: Vercel → Project → Settings → Domains → thêm domain, cấu hình DNS theo hướng dẫn Vercel hiển thị, chờ SSL tự cấp, rồi cập nhật `NEXT_PUBLIC_SITE_URL` và redeploy.

Không cần token Vercel, không cần Vercel CLI, không cần server riêng.

### Lỗi deploy thường gặp

- **Sai Root Directory:** nếu code nằm ở thư mục gốc repo thì Root Directory phải là `./`.
- **Lỗi TypeScript/lint khi build:** chạy `npm run typecheck` và `npm run lint` ở local, sửa hết rồi push lại.
- **Ảnh không hiện:** đường dẫn trong `games.json` phải khớp file thật trong `public/`; chạy `npm run validate:games` để bắt lỗi này trước.
- **Trùng slug:** `validate:games` sẽ báo; đổi slug của game mới.
- **Canonical/sitemap sai domain:** đặt `NEXT_PUBLIC_SITE_URL` đúng domain chính thức rồi redeploy.

## Cấu trúc thư mục

```text
laugame/
├─ app/                        # Trang chủ, /games, /the-loai/[slug], /game/[slug],
│                              # /tim-kiem, hướng dẫn, điều khoản, giới thiệu, 404,
│                              # sitemap.ts, robots.ts, manifest.ts
├─ components/                 # Header, Footer, GameCard, GameExplorer (lọc/sắp xếp),
│                              # Gallery, ShareAndCopy, LatestGames
├─ data/games.json             # Toàn bộ dữ liệu game
├─ lib/                        # Đọc dữ liệu, tìm kiếm không dấu, format dung lượng/ngày
├─ public/images/games/<slug>/ # icon, banner, screenshot từng game
├─ public/icon.svg, og-image.svg
├─ scripts/validate-games.mjs  # Kiểm tra dữ liệu
├─ scripts/generate-placeholders.mjs
├─ .env.example                # NEXT_PUBLIC_SITE_URL + OAUTH_GITHUB_CLIENT_ID/SECRET (chỉ tên biến)
└─ package.json
```

## Cần thay trước khi công khai

- [ ] Thay 10 game mẫu trong `data/games.json` bằng game thật bạn có quyền chia sẻ (hoặc xóa game mẫu, thêm game thật).
- [ ] Thay mọi link `https://example.com/THAY_LINK_TAI_THAT...` và `THAY_LINK_NGUON_THAT` bằng link tải/nguồn thật.
- [ ] Thay ảnh SVG mẫu trong `public/images/games/<slug>/` bằng icon/banner/screenshot thật.
- [ ] Điền `sha256` thật cho từng file tải; cập nhật `rating`/`downloads` theo số liệu thật hoặc để `rating: null`, `downloads: 0`.
- [x] Nút báo lỗi link tải trỏ về Facebook `https://facebook.com/khahdihdz` (footer, trang giới thiệu và trang chi tiết game).
- [ ] Xóa hoặc hoàn thiện game nháp `game-nhap-mau` trong `data/games.json`.
- [ ] Đặt `NEXT_PUBLIC_SITE_URL` trên Vercel bằng domain chính thức rồi redeploy.

## Giới hạn hiện tại

- Chưa có backend đếm lượt tải thật: `downloads` là số ghi trong dữ liệu, sửa tay khi cập nhật game.
- Thêm/sửa game bằng cách sửa `data/games.json` rồi push (trang quản trị `/admin` hiện chỉ quản lý bài viết, chưa quản lý game). Đăng nhập `/admin` cần quản trị viên tự tạo GitHub OAuth App và đặt `OAUTH_GITHUB_CLIENT_ID`/`OAUTH_GITHUB_CLIENT_SECRET` trên Vercel theo mục Đăng bài viết; chưa làm bước đó thì đăng bài bằng file Markdown trong `content/posts`.
- Báo link hỏng qua nút Facebook `https://facebook.com/khahdihdz`, chưa có form gửi dữ liệu vì chưa có backend.
- Manifest PWA cơ bản để thêm vào màn hình chính; không có service worker cache trang tải game, tránh hiển thị link cũ.
