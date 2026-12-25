"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({
  screenshots,
  gameName,
  portrait = false,
}: {
  screenshots: string[];
  gameName: string;
  portrait?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <div className="no-scrollbar flex max-w-full snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
        {screenshots.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={
              portrait
                ? "relative aspect-[3/4] w-[68%] shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface2 sm:w-[38%] lg:w-[31%]"
                : "relative aspect-video w-[82%] shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface2 sm:w-[46%] lg:w-[32%]"
            }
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
          <div
            className={
              portrait
                ? "relative h-[86dvh] w-full max-w-md overflow-hidden rounded-xl bg-surface2"
                : "relative aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-surface2"
            }
          >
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
