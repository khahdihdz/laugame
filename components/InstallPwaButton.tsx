"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type State = "unknown" | "can-install" | "installed" | "ios" | "unsupported";

export default function InstallPwaButton() {
  const [state, setState] = useState<State>("unknown");
  const [showHelp, setShowHelp] = useState(false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    const ua = window.navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && "ontouchend" in document);
    const initial: State = standalone ? "installed" : isIos ? "ios" : "unsupported";
    const raf = requestAnimationFrame(() => setState(initial));

    function onBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      setState("can-install");
    }
    function onInstalled() {
      setDeferred(null);
      setState("installed");
    }
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!deferred) {
      setShowHelp((v) => !v);
      return;
    }
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setState("installed");
    setDeferred(null);
  }

  if (state === "installed") {
    return (
      <p className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-4 text-sm font-bold" role="status">
        ✓ Đã cài đặt — chơi offline được sau lần mở đầu.
      </p>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button
          type="button"
          onClick={install}
          className="min-h-11 shrink-0 rounded-xl bg-accent px-5 font-extrabold text-accentink"
        >
          ⬇ Cài đặt ứng dụng
        </button>
        <p className="min-w-0 flex-1 text-xs leading-5 text-muted">
          Miễn phí. Android/máy tính (Chrome/Edge): bấm nút cài. iPhone/iPad (Safari): Chia sẻ →
          Thêm vào Màn hình chính.
        </p>
      </div>
      {state === "ios" && (
        <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-xs leading-5">
          <li>Mở trang này bằng Safari.</li>
          <li>Bấm nút Chia sẻ (hình vuông có mũi tên lên).</li>
          <li>Chọn “Thêm vào Màn hình chính”, rồi bấm Thêm.</li>
        </ol>
      )}
      {state !== "ios" && showHelp && (
        <p className="mt-2 text-xs leading-5">
          Trình duyệt chưa hiện nút cài tự động. Hãy bấm menu ⋮ rồi chọn “Cài đặt ứng dụng” hoặc
          “Thêm vào màn hình chính”. Không thấy mục này thì trình duyệt của bạn chưa hỗ trợ cài
          PWA — bạn vẫn chơi trực tiếp trên trang này bình thường.
        </p>
      )}
    </div>
  );
}
