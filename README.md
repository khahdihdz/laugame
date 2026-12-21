# Lẩu Game

**Mỗi game một món, nhúng vào là chơi**
Game thật chơi trực tiếp trên trình duyệt — rõ phiên bản, rõ dung lượng, rõ nguồn.

Website game tiếng Việt: menu chơi ngay tại `/choi` cài được thành PWA và chơi offline sau lần mở đầu, tìm kiếm không dấu, lọc theo thể loại/ngôn ngữ/định dạng/offline, trang chi tiết từng game với phiên bản, dung lượng, SHA-256 và changelog. Hiện có 2 game thật (Cờ Tỷ Phú 3D và Nhảy Qua Mây), cả hai chơi trực tiếp trên trình duyệt; không cần tài khoản, không cần database.

## Công nghệ

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Dữ liệu game trong `data/games.json`, trang game static-generate khi build
- Game Web nằm trong `public/choi/<slug>/index.html`; nếu sau này đăng game APK/XAPK thì không host file cài đặt trong repo/Vercel, chỉ giữ metadata và link tải ngoài (GitHub Releases, Gofile, Pixeldrain, trang chính thức)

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
2. Bỏ ảnh vào `public/images/games/<slug>/` gồm `icon`, `banner` và các `shot-*.svg` (hoặc `.webp`/`.png` thật, sửa đường dẫn tương ứng trong JSON). Thiếu ảnh thì chạy `npm run generate:placeholders` để tạo ảnh SVG tạm cho file còn thiếu — script không bao giờ ghi đè ảnh đã có.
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
  "packageName": "com.ten-nha-phat-trien.ten-game",
  "fileType": "APK",
  "fileSizeBytes": 104857600,
  "minAndroid": "8.0",
  "architectures": ["arm64-v8a"],
  "languages": ["vi", "en"],
  "offline": true,
  "hasAds": false,
  "hasInAppPurchases": false,
  "rating": null,
  "downloads": 0,
  "releasedAt": "2026-01-01",
  "updatedAt": "2026-01-15",
  "sha256": null,
  "sourceUrl": "https://trang-chinh-thuc-cua-game/",
  "downloadLinks": [
    { "label": "Link chính", "provider": "GitHub Releases", "url": "https://link-tai-that-cua-game/ten-game.apk" }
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
- `fileType`: `Web` (chơi trực tiếp, `downloadLinks[].url` là đường dẫn local `/choi/<slug>/index.html`), `APK`, `XAPK` hoặc `APKS`. `fileSizeBytes`: dung lượng file tính bằng byte (web tự hiển thị MB/GB).
- `sha256`: mã SHA-256 thật của file tải (64 ký tự hex) hoặc `null` nếu chưa có — web sẽ ghi “Chưa cập nhật”, không bịa mã.
- `downloadLinks[].url`: game Web dùng đường dẫn local trong `public/`; game tải ngoài bắt buộc HTTPS thật. Link đầu tiên là nút chính, các link sau là dự phòng.
- `rating`/`downloads`: chỉ điền số liệu thật; chưa có thì để `rating: null`, `downloads: 0` — web ghi “Chưa có đánh giá”/“Chưa ghi nhận lượt tải”, không hiển thị số bịa.
- Chỉ đăng game bạn có quyền chia sẻ, game miễn phí/mã nguồn mở, hoặc link tới nguồn chính thức.

## Đăng bài viết

Web có chuyên mục bài viết như blog: danh sách ở `/bai-viet` (tìm kiếm không dấu, lọc chuyên mục, phân trang 6 bài/trang), chi tiết ở `/bai-viet/<slug>`, chuyên mục ở `/chuyen-muc/<slug>`, RSS ở `/rss.xml`. Bốn chuyên mục: **Tin game** (`tin-game`), **Hướng dẫn** (`huong-dan`), **Việt hóa** (`viet-hoa`), **Cập nhật** (`cap-nhat`). Ba bài khởi đầu ngày 14/12/2026 sửa/xóa thoải mái trong `/admin`.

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

1. Tạo repo GitHub trống tên `laugame` (public hoặc private đều được), nhánh chính `main`, không thêm README/.gitignore/license có sẵn nếu sẽ push code của dự án lên.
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
├─ app/                        # Trang chủ, /choi, /games, /the-loai/[slug], /game/[slug],
│                              # /tim-kiem, hướng dẫn, điều khoản, giới thiệu, 404,
│                              # sitemap.ts, robots.ts, manifest.ts
├─ components/                 # Header, Footer, GameCard, GameExplorer (lọc/sắp xếp),
│                              # Gallery, ShareAndCopy, LatestGames
├─ data/games.json             # Toàn bộ dữ liệu game
├─ lib/                        # Đọc dữ liệu, tìm kiếm không dấu, format dung lượng/ngày
├─ public/choi/<slug>/         # file game Web chơi trực tiếp
├─ public/images/games/<slug>/ # icon, banner, screenshot từng game
├─ public/sw.js                # service worker PWA (tăng VERSION khi đổi dữ liệu game)
├─ public/icon.svg, og-image.svg
├─ scripts/validate-games.mjs  # Kiểm tra dữ liệu
├─ scripts/generate-placeholders.mjs
├─ .env.example                # NEXT_PUBLIC_SITE_URL + OAUTH_GITHUB_CLIENT_ID/SECRET (chỉ tên biến)
└─ package.json
```

## Kiểm tra trước khi công khai thêm game

- [x] Danh sách game chỉ gồm 2 game Web thật chơi trực tiếp trong `data/games.json`: Cờ Tỷ Phú 3D và Nhảy Qua Mây (cập nhật 21/12/2026).
- [x] Không còn link tải/nguồn giả; mọi game đều mở chơi được ngay trên web.
- [x] `sha256` thật cho từng file game; `rating: null`, `downloads: 0` khi chưa có số liệu thật.
- [x] Nút báo lỗi trỏ về Facebook `https://facebook.com/khahdihdz` (footer, trang giới thiệu và trang chi tiết game).
- [ ] Khi thêm game mới: chỉ đăng game bạn có quyền chia sẻ, điền link/nguồn thật, chạy `npm run validate:games`, và tăng `VERSION` trong `public/sw.js` nếu đổi danh sách game.
- [ ] Đặt `NEXT_PUBLIC_SITE_URL` trên Vercel bằng domain chính thức rồi redeploy (nếu chưa đặt).

## Giới hạn hiện tại

- Chưa có backend đếm lượt chơi/lượt tải thật: `downloads` là số ghi trong dữ liệu, sửa tay khi có số liệu thật.
- Thêm/sửa game bằng cách sửa `data/games.json` rồi push (trang quản trị `/admin` hiện chỉ quản lý bài viết, chưa quản lý game). Đăng nhập `/admin` cần quản trị viên tự tạo GitHub OAuth App và đặt `OAUTH_GITHUB_CLIENT_ID`/`OAUTH_GITHUB_CLIENT_SECRET` trên Vercel theo mục Đăng bài viết; chưa làm bước đó thì đăng bài bằng file Markdown trong `content/posts`.
- Báo link hỏng qua nút Facebook `https://facebook.com/khahdihdz`, chưa có form gửi dữ liệu vì chưa có backend.
- PWA có manifest + service worker (`public/sw.js`) cache menu `/choi` và file game để chơi offline sau lần mở đầu; khi đổi danh sách game phải tăng `VERSION` trong `sw.js` để người dùng cũ nhận bản mới.
