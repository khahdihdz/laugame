/**
 * Mẫu nữ mặc định của Lẩu Game cho ảnh thumbnail chia sẻ.
 * Dùng chính asset public/logo.png đã có trên web (không tạo ảnh mới,
 * không thêm file binary vào repo): tải từ origin của request rồi nhúng
 * dạng data URI vào ImageResponse. Khung cắt chỉ lấy phần trên của logo
 * (mặt, thân trên, tay cầm), bỏ nồi lẩu và chữ LG ở phía dưới.
 */

export async function loadModelImage(origin: string): Promise<string | null> {
  try {
    const res = await fetch(`${origin}/logo.png`);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export function ModelGirl({
  src,
  right,
  top,
  width,
  height,
  accent,
}: {
  src: string | null;
  right: number;
  top: number;
  width: number;
  height: number;
  accent: string;
}) {
  if (!src) return null;
  // Logo vuông: phóng to rồi cắt bằng khung overflow hidden.
  // Chiều cao khung bằng ~62% cạnh ảnh đã phóng nên chỉ thấy tới eo,
  // phía trên nồi lẩu và chữ LG.
  const imgSize = Math.round(height / 0.62);
  return (
    <div
      style={{
        position: "absolute",
        right,
        top,
        width,
        height,
        borderRadius: 36,
        overflow: "hidden",
        border: `6px solid ${accent}`,
        backgroundColor: "#2a0505",
        display: "flex",
        boxShadow: "0 28px 56px rgba(0,0,0,0.55)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={imgSize}
        height={imgSize}
        style={{
          position: "absolute",
          left: Math.round((width - imgSize) / 2),
          top: -6,
        }}
      />
    </div>
  );
}
