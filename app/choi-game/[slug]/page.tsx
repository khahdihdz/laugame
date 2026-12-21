// Đường dẫn nội bộ cho trang chơi: trên Vercel, file tĩnh
// public/choi/co-ty-phu-3d/index.html chiếm mất địa chỉ /choi/co-ty-phu-3d
// (trả thẳng file game, mất thẻ chia sẻ phòng chờ), nên next.config.ts
// rewrite /choi/<slug> sang đây trước khi kiểm tra file tĩnh.
// Nội dung trang dùng chung với app/choi/[slug]/page.tsx.
export { default, generateMetadata, generateStaticParams } from "../../choi/[slug]/page";
