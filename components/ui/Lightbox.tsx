"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

export interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** Modal image viewer built on <dialog>: Esc closes, arrows navigate, focus is trapped by the browser. */
export function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: LightboxImage[];
  index: number | null;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = useCallback(
    (dir: number) => {
      if (index === null) return;
      onChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const img = index !== null ? images[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="Photo viewer"
      className="m-auto max-h-[92vh] w-[min(92vw,56rem)] overflow-visible bg-transparent p-0 backdrop:bg-cocoa/80 backdrop:backdrop-blur-sm"
    >
      {img && (
        <figure className="relative rounded-[1.25rem] border-[3px] border-cocoa bg-milk p-3 pb-4 shadow-2xl">
          <div className="relative mx-auto" style={{ aspectRatio: `${img.width} / ${img.height}`, maxHeight: "74vh" }}>
            <Image src={img.src} alt={img.alt} fill sizes="90vw" className="rounded-xl object-contain" />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-3 font-hand text-cocoa">
            <span>{img.caption || img.alt}</span>
            <span className="text-sm opacity-70">
              {(index ?? 0) + 1} / {images.length}
            </span>
          </figcaption>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute -top-4 -right-4 grid size-11 place-items-center rounded-full border-[3px] border-cocoa bg-milk"
          >
            <CloseIcon className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="absolute top-1/2 -left-4 grid size-11 -translate-y-1/2 place-items-center rounded-full border-[3px] border-cocoa bg-milk text-xl font-bold sm:-left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photo"
            className="absolute top-1/2 -right-4 grid size-11 -translate-y-1/2 place-items-center rounded-full border-[3px] border-cocoa bg-milk text-xl font-bold sm:-right-6"
          >
            ›
          </button>
        </figure>
      )}
    </dialog>
  );
}
