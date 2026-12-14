// Hàm thuần văn bản — an toàn cho cả client và server (không dùng fs).

/** Bỏ dấu tiếng Việt để tìm kiếm không dấu: "dua xe" khớp "Đua Xe". */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

/** "2026-12-14" -> "14/12/2026". Nhận cả ISO đầy đủ. */
export function formatDate(iso: string): string {
  const datePart = iso.slice(0, 10);
  const [y, m, d] = datePart.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}
