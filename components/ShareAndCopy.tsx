"use client";

import { useState } from "react";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  return (
    <button
      type="button"
      className="min-h-11 shrink-0 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2"
      onClick={async () => {
        setState((await copyText(text)) ? "ok" : "fail");
        window.setTimeout(() => setState("idle"), 2500);
      }}
    >
      {state === "ok" ? "Đã sao chép ✓" : state === "fail" ? "Không sao chép được" : label}
    </button>
  );
}

export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  return (
    <button
      type="button"
      className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface2"
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
            return;
          } catch {
            // Người dùng hủy chia sẻ: không báo lỗi.
            return;
          }
        }
        setState((await copyText(url)) ? "ok" : "fail");
        window.setTimeout(() => setState("idle"), 2500);
      }}
    >
      {state === "ok" ? "Đã sao chép link ✓" : state === "fail" ? "Không sao chép được" : "Chia sẻ"}
    </button>
  );
}
