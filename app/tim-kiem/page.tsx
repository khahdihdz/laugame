"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import GameExplorer from "@/components/GameExplorer";
import { PUBLISHED_GAMES } from "@/lib/games";

function SearchContent() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Tìm kiếm game</h1>
      <p className="mt-2 max-w-2xl text-muted">
        {q ? (
          <>
            Kết quả cho từ khóa <strong className="text-ink">“{q}”</strong>. Gõ không dấu vẫn tìm được,
            ví dụ “co ty phu” ra “Cờ Tỷ Phú 3D”.
          </>
        ) : (
          "Nhập từ khóa hoặc dùng bộ lọc bên dưới. Gõ không dấu vẫn tìm được."
        )}
      </p>
      <div className="mt-6">
        <GameExplorer key={q} games={PUBLISHED_GAMES} initialQuery={q} />
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-black">Tìm kiếm game</h1>
          <p className="mt-2 text-muted">Đang tải bộ tìm kiếm…</p>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
