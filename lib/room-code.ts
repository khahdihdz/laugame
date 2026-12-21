/**
 * Mã phòng chờ Cờ Tỷ Phú 3D: đúng định dạng máy chủ phòng chấp nhận
 * (5 ký tự chữ hoa/số, xem signaling worker: /^[A-Z0-9]{5}$/).
 * Trả về mã đã chuẩn hoá chữ hoa, hoặc null nếu không hợp lệ —
 * mã rác không bao giờ được phản chiếu vào metadata/ảnh chia sẻ.
 */
export function normalizeRoomCode(raw: string | string[] | undefined): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  const code = value.trim().toUpperCase();
  return /^[A-Z0-9]{5}$/.test(code) ? code : null;
}
