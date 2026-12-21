// Địa chỉ của nội dung đã bị loại bỏ khỏi Lẩu Game luôn trả 404,
// kể cả khi file tĩnh cũ còn sót trong repo (snapshot push không xóa file).
export function GET() {
  return new Response("Not Found", { status: 404 });
}

export function POST() {
  return new Response("Not Found", { status: 404 });
}
