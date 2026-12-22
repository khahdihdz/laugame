"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Beacon thống kê ẩn danh: đếm lượt xem + số người đang online cho
// lệnh /online của bot Telegram. Chỉ gửi ID ngẫu nhiên tự sinh trên máy
// người xem, không gửi dữ liệu cá nhân; lỗi thì im lặng bỏ qua.
const STATS_BASE = "https://laugame-stats.khahdihdz.workers.dev";

function randomId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

function storedId(storage: Storage, key: string): string {
  try {
    let id = storage.getItem(key);
    if (!id) {
      id = randomId();
      storage.setItem(key, id);
    }
    return id;
  } catch {
    return randomId();
  }
}

function send(path: string, body: Record<string, string>) {
  try {
    fetch(STATS_BASE + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Thống kê lỗi không ảnh hưởng trải nghiệm chơi game.
  }
}

export default function StatsBeacon() {
  const pathname = usePathname();
  const sessionRef = useRef<string>("");

  // Nhịp hiện diện: ping ngay khi vào và mỗi 30 giây.
  useEffect(() => {
    if (!sessionRef.current) {
      sessionRef.current = storedId(sessionStorage, "laugame-stats-session");
    }
    const sessionId = sessionRef.current;
    send("/ping", { sessionId });
    const timer = setInterval(() => send("/ping", { sessionId }), 30000);
    return () => clearInterval(timer);
  }, []);

  // Lượt xem: lần tải đầu và mỗi lần chuyển trang phía client.
  useEffect(() => {
    const visitorId = storedId(localStorage, "laugame-stats-visitor");
    send("/hit", { visitorId });
  }, [pathname]);

  return null;
}
