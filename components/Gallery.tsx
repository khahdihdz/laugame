"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ screenshots, gameName }: { screenshots: string[]; gameName: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {screenshots.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="relative aspect-video w-[82%] shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface2 sm:w-[46%] lg:w-[32%]"
            aria-label={`Xem lớn ảnh chụp màn hình ${i + 1} của ${gameName}`}
          >
            <Image src={src} alt={`Ảnh chụp màn hình ${i + 1} của ${gameName}`} fill sizes="(max-width: 640px) 82vw, 33vw" className="object-cover" />
          </button>
        ))}
      </div>
      <p className="mt-1 text-xs text-muted">Vuốt ngang để xem thêm ảnh, bấm vào ảnh để xem lớn.</p>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Ảnh chụp màn hình ${openIndex + 1} của ${gameName}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpenIndex(null)}
        >
          <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-surface2">
            <Image
              src={screenshots[openIndex]}
              alt={`Ảnh chụp màn hình ${openIndex + 1} của ${gameName}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Đóng ảnh lớn"
            className="absolute right-4 top-4 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-surface text-lg font-bold text-ink"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
