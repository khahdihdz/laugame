import { ImageResponse } from "next/og";
import { loadModelImage, ModelGirl } from "@/lib/share-model";

/**
 * Ảnh thumbnail chia sẻ PNG 1200×630 cho trang chủ / menu Lẩu Game,
 * sinh động tại /share/laugame.png. Thay cho og-image.png tĩnh cũ
 * (chữ "KHO TẢI GAME ANDROID" + tên miền cũ) và đổi hẳn URL để
 * Facebook/Zalo quét lại thay vì giữ thẻ cache không ảnh.
 * Mẫu nữ mặc định lấy từ asset logo.png như thumbnail từng game.
 */

async function loadFont(weight: 700 | 900): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@${weight}&display=swap`,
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

const TILES = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  const [model, font700, font900] = await Promise.all([
    loadModelImage(origin),
    loadFont(700),
    loadFont(900),
  ]);
  const fonts = [
    ...(font700 ? [{ name: "Be Vietnam Pro", data: font700, weight: 700 as const }] : []),
    ...(font900 ? [{ name: "Be Vietnam Pro", data: font900, weight: 900 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          backgroundImage:
            "linear-gradient(135deg, #160404 0%, #3f0a0a 45%, #7f1d1d 78%, #991b1b 100%)",
          fontFamily: "Be Vietnam Pro, sans-serif",
          color: "#ffffff",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", position: "absolute", top: 0, left: 0, right: 0 }}>
          {TILES.map((c) => (
            <div key={c} style={{ flex: 1, height: 22, backgroundColor: c }} />
          ))}
        </div>

        <div
          style={{
            marginTop: 64,
            marginLeft: 56,
            display: "flex",
            backgroundColor: "#dc2626",
            borderRadius: 999,
            padding: "10px 26px",
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          CHƠI GAME TRÊN TRÌNH DUYỆT
        </div>

        <div
          style={{
            marginTop: 26,
            marginLeft: 56,
            fontSize: 118,
            fontWeight: 900,
            lineHeight: 1.05,
            textShadow: "0 6px 0 rgba(0,0,0,0.35)",
          }}
        >
          Lẩu Game
        </div>

        <div
          style={{
            marginTop: 14,
            marginLeft: 56,
            width: 620,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.3,
            color: "#fde68a",
          }}
        >
          Mỗi game một món, nhúng vào là chơi
        </div>

        <div style={{ marginTop: 30, marginLeft: 56, display: "flex", gap: 10 }}>
          {["Không cần cài đặt", "Không tài khoản · Không quảng cáo"].map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                border: "3px solid rgba(255,255,255,0.45)",
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 23,
                fontWeight: 700,
              }}
            >
              {chip}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 44,
            display: "flex",
            backgroundColor: "#052e16",
            border: "3px solid #22c55e",
            borderRadius: 999,
            padding: "12px 30px",
            fontSize: 34,
            fontWeight: 900,
            color: "#86efac",
          }}
        >
          play.laublog.cv
        </div>

        <ModelGirl src={model} right={52} top={64} width={372} height={502} accent="#ef4444" />
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined },
  );
}
