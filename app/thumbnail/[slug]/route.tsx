import { ImageResponse } from "next/og";
import { loadModelImage, ModelGirl } from "@/lib/share-model";

/**
 * Ảnh thumbnail chia sẻ PNG 1200×630 cho từng game, sinh động tại
 * /thumbnail/<slug>.png. Facebook/Zalo không hiện ảnh xem trước SVG nên
 * shareImage/OG/Twitter trỏ vào đây; banner trên web vẫn là thumbnail.svg.
 * Slug lạ trả 404. Font Be Vietnam Pro tải lúc chạy (cùng cách route
 * phòng chờ) để chữ tiếng Việt có dấu hiển thị đúng.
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

function House({ x, y, scale, roof }: { x: number; y: number; scale: number; roof: string }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width: 44 * scale,
          height: 44 * scale,
          backgroundColor: roof,
          transform: "rotate(45deg)",
          borderRadius: 6 * scale,
          marginBottom: -22 * scale,
        }}
      />
      <div
        style={{
          width: 52 * scale,
          height: 46 * scale,
          backgroundColor: "#fff7ed",
          borderRadius: 6 * scale,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 16 * scale, height: 26 * scale, backgroundColor: "#92400e", borderRadius: `${8 * scale}px ${8 * scale}px 0 0` }} />
      </div>
    </div>
  );
}

function CoTyPhu({ model }: { model: string | null }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        backgroundImage: "linear-gradient(180deg, #1a0505 0%, #450a0a 45%, #7f1d1d 78%, #b45309 100%)",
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

      <div style={{ marginTop: 36, marginLeft: 52, fontSize: 80, fontWeight: 900, lineHeight: 1.1, textShadow: "0 5px 0 #7c2d12" }}>
        Cờ Tỷ Phú 3D
      </div>

      {/* Bàn cờ: khung kem, ô đất màu quanh viền, sân xanh ở giữa */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 176,
          width: 640,
          height: 322,
          backgroundColor: "#fef3c7",
          borderRadius: 28,
          border: "10px solid #92400e",
          display: "flex",
          boxShadow: "0 28px 56px rgba(15,23,42,0.5)",
        }}
      >
        <div style={{ display: "flex", position: "absolute", top: 0, left: 44, right: 44 }}>
          {TILES.map((c) => (
            <div key={c} style={{ flex: 1, height: 40, backgroundColor: c, border: "3px solid #fef3c7" }} />
          ))}
        </div>
        <div style={{ display: "flex", position: "absolute", bottom: 0, left: 44, right: 44 }}>
          {[...TILES].reverse().map((c) => (
            <div key={c} style={{ flex: 1, height: 40, backgroundColor: c, border: "3px solid #fef3c7" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", top: 40, bottom: 40, left: 0, width: 44 }}>
          {TILES.slice(0, 5).map((c) => (
            <div key={c} style={{ flex: 1, backgroundColor: c, border: "3px solid #fef3c7" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", position: "absolute", top: 40, bottom: 40, right: 0, width: 44 }}>
          {TILES.slice(3).map((c) => (
            <div key={c} style={{ flex: 1, backgroundColor: c, border: "3px solid #fef3c7" }} />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            top: 60,
            bottom: 60,
            backgroundColor: "#86efac",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 900, color: "#14532d", letterSpacing: 4 }}>LẨU GAME</div>
        </div>
        <House x={96} y={52} scale={1} roof="#dc2626" />
        <House x={196} y={52} scale={0.85} roof="#2563eb" />
        <House x={404} y={46} scale={1.15} roof="#7c3aed" />
        {/* Quân cờ ô tô */}
        <div style={{ position: "absolute", left: 238, bottom: 34, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 74, height: 36, backgroundColor: "#0ea5e9", borderRadius: "22px 22px 6px 6px" }} />
          <div
            style={{
              width: 128,
              height: 38,
              backgroundColor: "#0284c7",
              borderRadius: 18,
              marginTop: -8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              padding: "0 14px",
            }}
          >
            <div style={{ width: 30, height: 30, borderRadius: "50%", backgroundColor: "#1e293b", marginBottom: -12 }} />
            <div style={{ width: 30, height: 30, borderRadius: "50%", backgroundColor: "#1e293b", marginBottom: -12 }} />
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 612, top: 128, display: "flex" }}>
        <Dice size={104} rotate={12} dots={[[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]]} />
      </div>
      <ModelGirl src={model} right={34} top={92} width={396} height={396} accent="#f59e0b" />

      <div
        style={{
          position: "absolute",
          left: 52,
          bottom: 28,
          fontSize: 30,
          fontWeight: 700,
          backgroundColor: "rgba(124,45,18,0.94)",
          borderRadius: 999,
          padding: "13px 34px",
        }}
      >
        Chơi online bằng mã phòng · Miễn phí trên trình duyệt
      </div>
    </div>
  );
}

function Cloud({ x, y, w, opacity }: { x: number; y: number; w: number; opacity: number }) {
  const h = w * 0.34;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, display: "flex", opacity }}>
      <div style={{ position: "absolute", left: 0, bottom: 0, width: w * 0.55, height: h * 0.72, borderRadius: "50%", backgroundColor: "#ffffff" }} />
      <div style={{ position: "absolute", left: w * 0.28, bottom: h * 0.18, width: w * 0.5, height: h * 0.82, borderRadius: "50%", backgroundColor: "#ffffff" }} />
      <div style={{ position: "absolute", right: 0, bottom: 0, width: w * 0.48, height: h * 0.66, borderRadius: "50%", backgroundColor: "#ffffff" }} />
      <div style={{ position: "absolute", left: w * 0.08, bottom: 0, width: w * 0.84, height: h * 0.5, borderRadius: 999, backgroundColor: "#ffffff" }} />
    </div>
  );
}

function Lantern({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 4, height: 54, backgroundColor: "rgba(255,255,255,0.75)" }} />
      <div
        style={{
          width: 62,
          height: 78,
          borderRadius: "50%",
          backgroundColor: color,
          border: "5px solid #fde68a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: "#fef9c3" }} />
      </div>
    </div>
  );
}

function Pagoda() {
  const tiers = [
    { roof: 150, body: 92 },
    { roof: 196, body: 128 },
    { roof: 244, body: 164 },
  ];
  return (
    <div style={{ position: "absolute", left: 22, top: 266, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 10, height: 40, backgroundColor: "#fbbf24", borderRadius: 5 }} />
      {tiers.map((t, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: t.roof, height: 26, backgroundColor: "#581c87", borderRadius: "50% 50% 12px 12px" }} />
          <div
            style={{
              width: t.body,
              height: 52,
              backgroundColor: "#fef3c7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 30, height: 38, backgroundColor: "#92400e", borderRadius: "15px 15px 0 0" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Cat() {
  return (
    <div style={{ position: "absolute", left: 292, top: 282, width: 300, height: 260, display: "flex" }}>
      {/* Đuôi */}
      <div
        style={{
          position: "absolute",
          left: 6,
          top: 118,
          width: 130,
          height: 34,
          borderRadius: 999,
          backgroundColor: "#f59e0b",
          transform: "rotate(-32deg)",
        }}
      />
      {/* Thân */}
      <div style={{ position: "absolute", left: 78, top: 96, width: 168, height: 122, borderRadius: "50%", backgroundColor: "#fb923c" }} />
      <div style={{ position: "absolute", left: 112, top: 140, width: 104, height: 74, borderRadius: "50%", backgroundColor: "#ffedd5" }} />
      {/* Chân */}
      <div style={{ position: "absolute", left: 104, top: 206, width: 66, height: 30, borderRadius: 999, backgroundColor: "#f59e0b", transform: "rotate(18deg)" }} />
      <div style={{ position: "absolute", left: 196, top: 200, width: 66, height: 30, borderRadius: 999, backgroundColor: "#f59e0b", transform: "rotate(-24deg)" }} />
      {/* Tai */}
      <div style={{ position: "absolute", left: 132, top: 6, width: 52, height: 52, backgroundColor: "#fb923c", transform: "rotate(45deg)", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 216, top: 6, width: 52, height: 52, backgroundColor: "#fb923c", transform: "rotate(45deg)", borderRadius: 10 }} />
      {/* Đầu */}
      <div
        style={{
          position: "absolute",
          left: 118,
          top: 22,
          width: 164,
          height: 146,
          borderRadius: "50%",
          backgroundColor: "#fdba74",
          display: "flex",
        }}
      >
        <div style={{ position: "absolute", left: 38, top: 56, width: 22, height: 30, borderRadius: "50%", backgroundColor: "#1e293b" }} />
        <div style={{ position: "absolute", right: 38, top: 56, width: 22, height: 30, borderRadius: "50%", backgroundColor: "#1e293b" }} />
        <div style={{ position: "absolute", left: 72, top: 92, width: 20, height: 14, borderRadius: "50%", backgroundColor: "#e11d48" }} />
        <div style={{ position: "absolute", left: 18, top: 88, width: 34, height: 20, borderRadius: "50%", backgroundColor: "#fda4af" }} />
        <div style={{ position: "absolute", right: 18, top: 88, width: 34, height: 20, borderRadius: "50%", backgroundColor: "#fda4af" }} />
      </div>
      {/* Khăn quàng đỏ + chuông */}
      <div style={{ position: "absolute", left: 128, top: 158, width: 150, height: 34, borderRadius: 999, backgroundColor: "#dc2626", transform: "rotate(-6deg)" }} />
      <div style={{ position: "absolute", left: 192, top: 186, width: 30, height: 30, borderRadius: "50%", backgroundColor: "#facc15", border: "4px solid #a16207" }} />
    </div>
  );
}

function NhayQuaMay({ model }: { model: string | null }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        backgroundImage: "linear-gradient(180deg, #24104d 0%, #5f7fce 42%, #ff8f6b 74%, #ffd194 100%)",
        fontFamily: "Be Vietnam Pro, sans-serif",
        color: "#ffffff",
        position: "relative",
      }}
    >
      {/* Mặt trời hoàng hôn */}
      <div
        style={{
          position: "absolute",
          left: 430,
          top: 210,
          width: 190,
          height: 190,
          borderRadius: "50%",
          backgroundImage: "radial-gradient(circle, #fff7cc 0%, #ffd166 55%, #ff9a7a 100%)",
        }}
      />
      <Lantern x={692} y={0} color="#f97316" />
      
      <Pagoda />

      <div style={{ marginTop: 38, marginLeft: 52, fontSize: 84, fontWeight: 900, lineHeight: 1.1, textShadow: "0 5px 0 #581c87" }}>
        Nhảy Qua Mây
      </div>
      <div style={{ marginTop: 10, marginLeft: 56, fontSize: 32, fontWeight: 700, textShadow: "0 2px 8px rgba(36,16,77,0.8)" }}>
        Chạm · Giữ · Nhảy qua mây hoàng hôn
      </div>

      <Cat />

      {/* Sao +25 */}
      <div style={{ position: "absolute", left: 548, top: 252, display: "flex", alignItems: "center" }}>
        {/* Sao vàng vẽ bằng hai hình vuông xoay chồng nhau (font thiếu ký tự ★) */}
        <div style={{ position: "relative", width: 96, height: 96, display: "flex" }}>
          <div style={{ position: "absolute", left: 14, top: 14, width: 68, height: 68, backgroundColor: "#facc15", border: "5px solid #a16207", borderRadius: 12 }} />
          <div style={{ position: "absolute", left: 14, top: 14, width: 68, height: 68, backgroundColor: "#facc15", border: "5px solid #a16207", borderRadius: 12, transform: "rotate(45deg)" }} />
          <div style={{ position: "absolute", left: 38, top: 38, width: 20, height: 20, borderRadius: "50%", backgroundColor: "#fef9c3" }} />
        </div>
        <div style={{ fontSize: 46, fontWeight: 900, color: "#ffffff", textShadow: "0 3px 0 #92400e", marginLeft: 10 }}>+25</div>
      </div>

      <ModelGirl src={model} right={34} top={92} width={396} height={396} accent="#fda4af" />
      <Cloud x={-40} y={492} w={420} opacity={0.95} />
      <Cloud x={330} y={522} w={520} opacity={1} />
      <Cloud x={820} y={492} w={440} opacity={0.95} />
      <Cloud x={120} y={404} w={240} opacity={0.55} />
      <Cloud x={900} y={420} w={260} opacity={0.5} />
    </div>
  );
}

function Palm({ x, y, s }: { x: number; y: number; s: number }) {
  const fronds: [number, number][] = [[-64, -26], [-38, -58], [2, -68], [42, -54], [66, -22], [-70, 8], [72, 10]];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 10, height: 10, display: "flex" }}>
      {fronds.map(([dx, dy], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: dx * s,
            top: dy * s,
            width: 74 * s,
            height: 17 * s,
            borderRadius: 999,
            backgroundColor: "#15803d",
            transform: `rotate(${Math.atan2(dy, dx) * (180 / Math.PI)}deg)`,
          }}
        />
      ))}
      <div style={{ position: "absolute", left: -15 * s, top: -15 * s, width: 30 * s, height: 30 * s, borderRadius: "50%", backgroundColor: "#854d0e" }} />
    </div>
  );
}

function Jeep() {
  return (
    <div style={{ position: "absolute", left: 352, top: 292, width: 190, height: 300, display: "flex" }}>
      {[[0, 26], [158, 26], [0, 226], [158, 226]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: 32, height: 62, borderRadius: 13, backgroundColor: "#1f2937" }} />
      ))}
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 0,
          width: 142,
          height: 300,
          borderRadius: 28,
          backgroundColor: "#4d7c0f",
          border: "7px solid #365314",
          display: "flex",
          boxShadow: "0 24px 44px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: 128, height: 66, borderRadius: "21px 21px 0 0", backgroundColor: "#65a30d", display: "flex" }}>
          <div style={{ position: "absolute", left: 14, top: 16, width: 28, height: 19, borderRadius: 6, backgroundColor: "#fef9c3" }} />
          <div style={{ position: "absolute", right: 14, top: 16, width: 28, height: 19, borderRadius: 6, backgroundColor: "#fef9c3" }} />
        </div>
        <div style={{ position: "absolute", left: 13, top: 80, width: 102, height: 44, borderRadius: 10, backgroundColor: "#164e63", border: "5px solid #0e7490", display: "flex" }} />
        {/* Tài xế + xạ thủ */}
        <div style={{ position: "absolute", left: 18, top: 142, width: 44, height: 44, borderRadius: "50%", backgroundColor: "#f2c49b", display: "flex" }}>
          <div style={{ position: "absolute", left: 0, top: -4, width: 44, height: 22, borderRadius: "22px 22px 0 0", backgroundColor: "#365314" }} />
          <div style={{ position: "absolute", left: 3, top: 17, width: 38, height: 10, borderRadius: 5, backgroundColor: "#111827" }} />
        </div>
        <div style={{ position: "absolute", right: 16, top: 146, width: 42, height: 42, borderRadius: "50%", backgroundColor: "#e8b088", display: "flex" }}>
          <div style={{ position: "absolute", left: 0, top: -4, width: 42, height: 21, borderRadius: "21px 21px 0 0", backgroundColor: "#365314" }} />
        </div>
        <div style={{ position: "absolute", right: 30, top: 52, width: 15, height: 96, borderRadius: 7, backgroundColor: "#111827" }} />
        {/* Ngôi sao vàng sau xe */}
        <div style={{ position: "absolute", left: 44, bottom: 22, width: 40, height: 40, display: "flex" }}>
          <div style={{ position: "absolute", left: 4, top: 4, width: 32, height: 32, backgroundColor: "#facc15", border: "4px solid #a16207", borderRadius: 7 }} />
          <div style={{ position: "absolute", left: 4, top: 4, width: 32, height: 32, backgroundColor: "#facc15", border: "4px solid #a16207", borderRadius: 7, transform: "rotate(45deg)" }} />
        </div>
      </div>
    </div>
  );
}

function Jackal({ model }: { model: string | null }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        backgroundImage: "linear-gradient(180deg, #14532d 0%, #166534 55%, #3f6212 100%)",
        fontFamily: "Be Vietnam Pro, sans-serif",
        color: "#ffffff",
        position: "relative",
      }}
    >
      {/* Đường đất dọc */}
      <div style={{ position: "absolute", left: 322, top: 0, width: 252, height: 630, backgroundColor: "#b45309", display: "flex" }}>
        <div style={{ position: "absolute", left: 58, top: 0, width: 17, height: 630, backgroundColor: "rgba(146,64,14,0.65)" }} />
        <div style={{ position: "absolute", right: 58, top: 0, width: 17, height: 630, backgroundColor: "rgba(146,64,14,0.65)" }} />
      </div>
      <Palm x={104} y={196} s={1} />
      <Palm x={686} y={168} s={0.85} />
      <Palm x={96} y={520} s={0.9} />
      {/* Nhà giam */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 356,
          width: 216,
          height: 168,
          borderRadius: 12,
          backgroundColor: "#a8a29e",
          border: "7px solid #57534e",
          display: "flex",
          boxShadow: "0 22px 40px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ position: "absolute", left: -8, top: -34, width: 218, height: 36, borderRadius: 10, backgroundColor: "#7f1d1d" }} />
        <div style={{ position: "absolute", left: 26, top: 16, width: 150, height: 30, borderRadius: 7, backgroundColor: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, fontWeight: 900, color: "#7f1d1d" }}>
          NHÀ GIAM
        </div>
        <div style={{ position: "absolute", left: 24, top: 58, width: 154, height: 92, backgroundColor: "#292524", display: "flex" }}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} style={{ position: "absolute", left: 10 + i * 21, top: 0, width: 9, height: 92, backgroundColor: "#4b5563" }} />
          ))}
          <div style={{ position: "absolute", left: 58, top: 30, width: 38, height: 38, borderRadius: "50%", backgroundColor: "#f2c49b" }} />
        </div>
      </div>
      {/* Bao cát + vụ nổ */}
      <div style={{ position: "absolute", left: 614, top: 392, display: "flex" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 62, height: 34, borderRadius: "50%", backgroundColor: "#b45309", border: "4px solid #92400e", marginLeft: i === 0 ? 0 : -14 }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 618, top: 226, width: 110, height: 110, display: "flex" }}>
        <div style={{ position: "absolute", left: 14, top: 14, width: 82, height: 82, backgroundColor: "#f97316", border: "5px solid #c2410c", borderRadius: 14 }} />
        <div style={{ position: "absolute", left: 14, top: 14, width: 82, height: 82, backgroundColor: "#f97316", border: "5px solid #c2410c", borderRadius: 14, transform: "rotate(45deg)" }} />
        <div style={{ position: "absolute", left: 33, top: 33, width: 44, height: 44, borderRadius: "50%", backgroundColor: "#facc15" }} />
      </div>
      <Jeep />
      <ModelGirl src={model} right={34} top={92} width={396} height={396} accent="#f59e0b" />
      <div style={{ marginTop: 30, marginLeft: 52, fontSize: 92, fontWeight: 900, lineHeight: 1.1, textShadow: "0 5px 0 #14532d" }}>
        Jackal 2D
      </div>
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 140,
          fontSize: 30,
          fontWeight: 700,
          backgroundColor: "rgba(127,29,29,0.94)",
          borderRadius: 999,
          padding: "13px 34px",
        }}
      >
        Lái jeep · Giải cứu tù binh
      </div>
    </div>
  );
}

/**
 * Ảnh chụp thật trong game (ga tàu La Phù, thoại tiếng Việt) nhúng sẵn
 * dạng JPEG trong shot-1.svg trên chính origin này; trích data URI để
 * đưa vào ImageResponse, không thêm file binary vào repo.
 */
async function loadRealShot(origin: string): Promise<string | null> {
  try {
    const res = await fetch(`${origin}/images/games/co-dau-giay-9/shot-1.svg?v=3`);
    if (!res.ok) return null;
    const svg = await res.text();
    return svg.match(/data:image\/jpeg;base64,[A-Za-z0-9+/=]+/)?.[0] ?? null;
  } catch {
    return null;
  }
}

function CoDauGiay9({ shot }: { shot: string | null }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        backgroundImage: "linear-gradient(135deg, #042f2e 0%, #134e4a 55%, #450a0a 100%)",
        fontFamily: "Be Vietnam Pro, sans-serif",
        color: "#ffffff",
        position: "relative",
      }}
    >
      <div style={{ marginTop: 52, marginLeft: 52, fontSize: 82, fontWeight: 900, lineHeight: 1.08, textShadow: "0 5px 0 #450a0a" }}>
        Cô Dâu Giấy 9
      </div>
      <div style={{ marginTop: 8, marginLeft: 56, fontSize: 40, fontWeight: 900, color: "#fde68a" }}>
        Giấc Mộng La Phù
      </div>
      <div style={{ marginTop: 14, marginLeft: 56, fontSize: 29, fontWeight: 700, color: "#ccfbf1" }}>
        Giải đố kinh dị dân gian · 16+
      </div>
      <div style={{ display: "flex", marginTop: 26, marginLeft: 52 }}>
        <div style={{ backgroundColor: "#dc2626", borderRadius: 999, padding: "12px 30px", fontSize: 28, fontWeight: 900 }}>
          VIỆT HÓA
        </div>
        <div style={{ backgroundColor: "#facc15", color: "#451a03", borderRadius: 999, padding: "12px 30px", fontSize: 28, fontWeight: 900, marginLeft: 16 }}>
          MENU MOD
        </div>
      </div>
      <div style={{ marginTop: 22, marginLeft: 56, fontSize: 25, fontWeight: 700, color: "#a7f3d0" }}>
        Ảnh chụp thật trong game
      </div>
      <div
        style={{
          position: "absolute",
          left: 52,
          bottom: 34,
          fontSize: 29,
          fontWeight: 800,
          backgroundColor: "rgba(69,10,10,0.95)",
          borderRadius: 999,
          padding: "13px 32px",
        }}
      >
        Tải APK Android · 357 MB
      </div>
      {shot ? (
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 35,
            width: 315,
            height: 560,
            borderRadius: 28,
            overflow: "hidden",
            border: "5px solid #ffffff",
            display: "flex",
            boxShadow: "0 28px 56px rgba(0,0,0,0.55)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot} alt="" width={315} height={560} />
        </div>
      ) : null}
    </div>
  );
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: rawSlug } = await params;
  const slug = rawSlug.replace(/\.png$/i, "");
  if (slug !== "co-ty-phu-3d" && slug !== "nhay-qua-may" && slug !== "jackal-2d" && slug !== "co-dau-giay-9") {
    return new Response("Không tìm thấy game", { status: 404 });
  }

  const origin = new URL(request.url).origin;
  const [bold, black, model, shot] = await Promise.all([
    loadFont(700),
    loadFont(900),
    slug === "co-dau-giay-9" ? Promise.resolve(null) : loadModelImage(origin),
    slug === "co-dau-giay-9" ? loadRealShot(origin) : Promise.resolve(null),
  ]);
  const fonts = [
    ...(bold
      ? [{ name: "Be Vietnam Pro", data: bold, weight: 700 as const, style: "normal" as const }]
      : []),
    ...(black
      ? [{ name: "Be Vietnam Pro", data: black, weight: 900 as const, style: "normal" as const }]
      : []),
  ];

  return new ImageResponse(
    slug === "co-ty-phu-3d" ? (
      <CoTyPhu model={model} />
    ) : slug === "jackal-2d" ? (
      <Jackal model={model} />
    ) : slug === "co-dau-giay-9" ? (
      <CoDauGiay9 shot={shot} />
    ) : (
      <NhayQuaMay model={model} />
    ),
    {
    width: 1200,
    height: 630,
    fonts: fonts.length > 0 ? fonts : undefined,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
