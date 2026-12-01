"use client";

import Image from "next/image";
import { useState } from "react";
import { objectPosition } from "@/lib/puppies";
import { Lightbox } from "@/components/ui/Lightbox";
import type { FamilyPhoto } from "@/data/types";
import { InView } from "@/components/motion/Reveal";
import { PawIcon } from "@/components/ui/Icons";

const TILTS = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1", "rotate-3", "-rotate-3"];

/** Masonry wall of polaroids; each opens in a lightbox. */
export function FamilyWall({ photos }: { photos: FamilyPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
        {photos.map((f, i) => (
          <li key={f.src} className={`mb-6 break-inside-avoid ${TILTS[i % TILTS.length]}`}>
            <InView once={false} amount={0.15} className="relative">
            <PawIcon
              aria-hidden="true"
              className="tp-wall-paw absolute -top-3 -right-2 z-10 size-7 text-moon drop-shadow"
              style={{ "--d": `${(i % 4) * 0.07}s` } as React.CSSProperties}
            />
            <button
              style={{ "--d": `${(i % 4) * 0.07}s` } as React.CSSProperties}
              type="button"
              onClick={() => setOpen(i)}
              className="tp-print group block w-full bg-[#fffdf8] p-2 pb-3 text-cocoa shadow-[3px_5px_0_rgb(42_23_14/0.25)] transition-transform hover:-translate-y-1 hover:rotate-0"
              aria-label={`Open photo ${i + 1}${f.caption ? `: ${f.caption}` : ""}`}
            >
              <span className="relative block overflow-hidden" style={{ aspectRatio: `${f.width} / ${f.height}` }}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(f.focal), backgroundColor: f.color }}
                />
              </span>
              {f.caption && <span className="mt-2 block text-center font-hand text-sm">{f.caption}</span>}
            </button>
            </InView>
          </li>
        ))}
      </ul>
      <Lightbox
        images={photos.map((p) => ({ ...p }))}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
