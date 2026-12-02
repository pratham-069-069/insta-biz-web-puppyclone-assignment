import Image from "next/image";
import Link from "next/link";
import { hasVideo, metaParts, objectPosition } from "@/lib/puppies";
import type { Puppy } from "@/data/types";
import { HeartIcon, PawIcon, SparkleIcon } from "@/components/ui/Icons";

const DOODLES = [SparkleIcon, HeartIcon, PawIcon];
const DOODLE_POS = ["-left-[4%] top-[30%]", "-right-[6%] top-[46%]", "left-[2%] -top-[2%]", "-right-[2%] bottom-[8%]"];

const BLOBS = ["#f6d9a6", "#d7e6f2", "#f8d6cf", "#e9dcc6"];

/** Sketchbook-style card: round photo inside a hand-drawn ring. */
export function PuppyCard({ puppy: p, index = 0 }: { puppy: Puppy; index?: number }) {
  const gone = p.status === "gone-home";
  return (
    <article className={`group relative text-center ${index % 2 ? "sm:mt-6" : ""}`}>
      <Link href={`/puppies/${p.slug}`} className="block focus-visible:outline-none">
        <div className="relative mx-auto aspect-square w-[88%] transition-[rotate,scale] duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[3deg] group-hover:scale-[1.02]">
          {/* colour wash + sketch ring */}
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-[-4%] translate-y-[5%] rounded-full"
            style={{ background: BLOBS[index % BLOBS.length] }}
          />
          <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -inset-[6%] h-[112%] w-[112%] text-cocoa">
            <path
              d="M100 6c52 0 94 40 94 92s-40 96-92 96S6 154 6 100 46 8 100 6Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M28 40c20-24 50-34 80-32" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".6" />
          </svg>
          <span className="tp-sketch-photo absolute inset-[6%] overflow-hidden rounded-full border-[3px] border-cocoa bg-honey-soft">
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 80vw"
              className={`object-cover transition-transform duration-500 group-hover:scale-105 ${gone ? "saturate-[.8]" : ""}`}
              style={{ objectPosition: objectPosition(p.cover.focal), backgroundColor: p.cover.color }}
            />
          </span>
          {(() => {
            const Doodle = DOODLES[index % DOODLES.length];
            return (
              <Doodle
                aria-hidden="true"
                className={`tp-doodle absolute size-7 text-rust ${DOODLE_POS[index % DOODLE_POS.length]}`}
              />
            );
          })()}
          <span className="tag-hand tp-tag absolute top-[4%] right-[-2%] rotate-6">
            {gone ? "gone home ♥" : "Available"}
          </span>
          {hasVideo(p) && (
            <span className="absolute bottom-[12%] left-[8%] rounded-full border-2 border-cocoa bg-milk px-2 py-0.5 text-[0.7rem] font-bold">
              ▶ video
            </span>
          )}
        </div>
        <h3 className="mt-5 font-plush text-2xl leading-tight font-black transition-colors group-hover:text-rust">
          {p.displayName}
        </h3>
        <p className="mt-1 text-sm text-cocoa-soft">{metaParts(p).join(" · ")}</p>
      </Link>
    </article>
  );
}
