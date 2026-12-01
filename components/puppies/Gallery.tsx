"use client";

import Image from "next/image";
import { useState } from "react";
import { objectPosition } from "@/lib/puppies";
import type { Media } from "@/data/types";

/** Photo/video gallery with ‹ n / m › controls and thumbnails. */
export function Gallery({ media, title }: { media: Media[]; title: string }) {
  const [i, setI] = useState(0);
  const total = media.length;
  const current = media[i];
  const go = (dir: number) => setI((n) => (n + dir + total) % total);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={`Photos of ${title}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="relative mr-2">
        {/* stacked-photo edge */}
        <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-[1.5rem] border-[3px] border-cocoa bg-milk" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border-[3px] border-cocoa bg-honey-soft" aria-live="polite">
          {current.kind === "video" ? (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={current.alt}
              className="absolute inset-0 h-full w-full bg-cocoa object-contain"
            />
          ) : (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: objectPosition(current.focal), backgroundColor: current.color }}
            />
          )}
          {total > 1 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-center justify-between px-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="pointer-events-auto grid size-10 place-items-center rounded-full border-2 border-cocoa bg-milk text-xl font-bold"
              >
                ‹
              </button>
              <span className="rounded-full bg-cocoa/80 px-3 py-1 text-sm font-semibold text-milk">
                {i + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="pointer-events-auto grid size-10 place-items-center rounded-full border-2 border-cocoa bg-milk text-xl font-bold"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      {total > 1 && (
        <ul className="mt-5 flex gap-3 overflow-x-auto pb-1">
          {media.map((m, n) => (
            <li key={m.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show ${m.kind === "video" ? "video" : `photo ${n + 1}`}`}
                aria-current={n === i ? "true" : undefined}
                className={`relative block size-16 overflow-hidden rounded-xl border-[3px] md:size-20 ${
                  n === i ? "border-rust" : "border-cocoa/40 opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={m.kind === "video" ? (m.poster ?? m.src) : m.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(m.focal) }}
                />
                {m.kind === "video" && (
                  <span className="absolute inset-0 grid place-items-center bg-cocoa/30 text-lg text-white">▶</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
