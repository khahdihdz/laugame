import { ImageResponse } from "next/og";
import { normalizeRoomCode } from "@/lib/room-code";

/**
 * Ảnh thumbnail phòng chờ Cờ Tỷ Phú 3D (1200×630 PNG) sinh theo mã phòng
 * trong URL: /phong-cho/ABC12. Mã không hợp lệ trả 404, không sinh ảnh
 * chứa mã rác. Font Be Vietnam Pro tải lúc chạy để chữ tiếng Việt có dấu
 * hiển thị đúng trong ảnh; lỗi tải font thì dùng font mặc định.
 */

async function loadFont(weight: 700 | 900): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@${weight}&display=swap`,
      // Không gửi User-Agent trình duyệt mới: Google Fonts trả TTF,
      // định dạng bộ sinh ảnh (Satori) đọc được; woff2 sẽ lỗi.
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => (r.ok ? r.text() : ""));
    const url = css.match(/src: url\((https:[^)]+)\) format\('truetype'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

function Dice({ size, dots, rotate }: { size: number; dots: [number, number][]; rotate: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        backgroundColor: "#ffffff",
        display: "flex",
        position: "relative",
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 18px 40px rgba(15,23,42,0.45)",
      }}
    >
      {dots.map(([x, y], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x * size - size * 0.11,
            top: y * size - size * 0.11,
            width: size * 0.22,
            height: size * 0.22,
            borderRadius: "50%",
            backgroundColor: "#dc2626",
          }}
        />
      ))}
    </div>
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code: rawCode } = await params;
  const code = normalizeRoomCode(rawCode.replace(/\.png$/i, ""));
  if (!code) return new Response("Mã phòng không hợp lệ", { status: 404 });

  const [bold, black] = await Promise.all([loadFont(700), loadFont(900)]);
  const fonts = [
    ...(bold
      ? [{ name: "Be Vietnam Pro", data: bold, weight: 700 as const, style: "normal" as const }]
      : []),
    ...(black
      ? [{ name: "Be Vietnam Pro", data: black, weight: 900 as const, style: "normal" as const }]
      : []),
  ];

  const tiles = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(180deg, #172554 0%, #0369a1 52%, #f97316 86%, #fde68a 100%)",
          fontFamily: "Be Vietnam Pro, sans-serif",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Hàng ô đất màu quanh bàn cờ */}
        <div style={{ display: "flex", position: "absolute", top: 0, left: 0, right: 0 }}>
          {tiles.map((c) => (
            <div key={c} style={{ flex: 1, height: 26, backgroundColor: c }} />
          ))}
        </div>
        <div style={{ display: "flex", position: "absolute", bottom: 0, left: 0, right: 0 }}>
          {[...tiles].reverse().map((c) => (
            <div key={c} style={{ flex: 1, height: 26, backgroundColor: c }} />
          ))}
        </div>

        <div style={{ position: "absolute", left: 64, top: 150, display: "flex" }}>
          <Dice size={128} rotate={-12} dots={[[0.28, 0.28], [0.72, 0.72]]} />
        </div>
        <div style={{ position: "absolute", right: 64, top: 150, display: "flex" }}>
          <Dice
            size={128}
            rotate={12}
            dots={[[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]]}
          />
        </div>

        <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.1, textShadow: "0 4px 0 #7c2d12" }}>
          Cờ Tỷ Phú 3D
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 44,
            fontWeight: 900,
            letterSpacing: 14,
            color: "#fde68a",
          }}
        >
          PHÒNG CHỜ
        </div>
        <div
          style={{
            marginTop: 26,
            display: "flex",
            alignItems: "center",
            backgroundColor: "#ffffff",
            borderRadius: 28,
            padding: "18px 54px",
            boxShadow: "0 20px 44px rgba(15,23,42,0.5)",
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, color: "#92400e", marginRight: 26 }}>
            Mã phòng
          </div>
          <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: 16, color: "#7c2d12", lineHeight: 1 }}>
            {code}
          </div>
        </div>
        <div
          style={{
            marginTop: 34,
            fontSize: 34,
            fontWeight: 700,
            backgroundColor: "rgba(124,45,18,0.92)",
            borderRadius: 999,
            padding: "14px 42px",
          }}
        >
          Bấm link để vào phòng · Chơi ngay trên trình duyệt
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fonts.length > 0 ? fonts : undefined,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable",
      },
    },
  );
}
