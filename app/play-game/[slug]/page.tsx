// Đường dẫn nội bộ cho trang chơi: trên Vercel, file tĩnh
// public/play/co-ty-phu-3d/index.html chiếm mất địa chỉ /play/co-ty-phu-3d
// (trả thẳng file game, mất thẻ chia sẻ phòng chờ), nên next.config.ts
// rewrite /play/<slug> sang đây trước khi kiểm tra file tĩnh.
// Nội dung trang dùng chung với app/play/[slug]/page.tsx.
export { default, generateMetadata, generateStaticParams } from "../../play/[slug]/page";
