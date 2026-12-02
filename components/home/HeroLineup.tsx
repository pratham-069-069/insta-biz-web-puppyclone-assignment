"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { objectPosition } from "@/lib/puppies";
import type { Puppy } from "@/data/types";

export interface LineupCard {
  p: Puppy;
  /** width / height in rem at desktop size */
  w: number;
  h: number;
  hideSm: boolean;
  tilt: number;
}

/**
 * The row of arched puppy photos peeking over the hero blanket.
 * - Each card is a link; hover/focus lifts the photo and shows its name tag.
 * - While idle, every ~1.8s a random card ducks behind the blanket and pops
 *   back up showing its name.
 * - Once the hero scrolls away (data-here="false") all cards sink behind the
 *   blanket, and rise again when you scroll back (reversible).
 */
export function HeroLineup({ left, right, children }: { left: LineupCard[]; right: LineupCard[]; children: React.ReactNode }) {
  const all = [...left, ...right];
  const [state, setState] = useState<{ i: number; phase: "duck" | "pop" } | null>(null);
  const [tag, setTag] = useState<number | null>(null);
  const [here, setHere] = useState(true);
  const hovered = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // Hero "here" flag: false once scrolled ~30% of a screen past the top.
  useEffect(() => {
    const onScroll = () => setHere(window.scrollY < window.innerHeight * 0.33);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Idle duck → pop loop (skipped for reduced motion and while hovering).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = -1;
    const timers: number[] = [];
    const tick = () => {
      if (hovered.current === null && window.scrollY < window.innerHeight * 0.33) {
        let i = Math.floor(Math.random() * all.length);
        if (i === last) i = (i + 1) % all.length;
        // Phones show fewer cards; skip hidden ones.
        if (all[i].hideSm && window.innerWidth < 640) i = all.findIndex((c) => !c.hideSm);
        last = i;
        setState({ i, phase: "duck" });
        timers.push(
          window.setTimeout(() => {
            setState({ i, phase: "pop" });
            setTag(i);
          }, 420),
          window.setTimeout(() => setState(null), 1100),
        );
      }
    };
    const id = window.setInterval(tick, 1800);
    timers.push(window.setTimeout(tick, 1400));
    return () => {
      window.clearInterval(id);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [all.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const renderGroup = (items: LineupCard[], offset: number) => (
    <ul className="flex flex-1 items-end justify-around gap-1 md:gap-3">
      {items.map(({ p, w, h, hideSm, tilt }, k) => {
        const i = offset + k;
        const st = state?.i === i ? state.phase : undefined;
        const showTag = tag === i;
        return (
          <li
            key={p.slug}
            className={`relative ${hideSm ? "hidden sm:block" : ""}`}
            style={{ width: `clamp(4rem, ${w}vw, ${w}rem)`, rotate: `${tilt}deg` }}
          >
            <span
              className="tp-lineup__name tag-hand pointer-events-none absolute -top-9 left-1/2 z-20 hidden whitespace-nowrap md:block"
              data-show={showTag ? "true" : "false"}
            >
              {p.breed}
            </span>
            <span className="tp-lineup__ghost block" style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={`/puppies/${p.slug}`}
                aria-label={`Meet ${p.name ? `${p.name}, ` : ""}${p.breed}`}
                className="tp-lineup__pup tp-pop block rounded-t-full"
                style={{ animationDelay: `${0.62 + i * 0.09}s` }}
                data-state={st}
                onPointerEnter={() => {
                  hovered.current = i;
                  setTag(i);
                }}
                onPointerLeave={() => {
                  hovered.current = null;
                }}
                onFocus={() => setTag(i)}
              >
                <span
                  className="tp-lineup__photo relative block overflow-hidden rounded-t-full border-[3px] border-b-0 border-cocoa bg-honey-soft shadow-[inset_0_0_0_4px_var(--color-milk)]"
                  style={{ height: `clamp(4.5rem, ${h + 2}vw, ${h}rem)` }}
                >
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    fill
                    sizes="(min-width: 768px) 170px, 90px"
                    className="object-cover"
                    style={{ objectPosition: objectPosition(p.cover.focal), backgroundColor: p.cover.color }}
                    priority
                  />
                </span>
              </Link>
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div ref={root} className="tp-lineup mx-auto flex max-w-[90rem] items-end justify-between gap-2 px-1 md:gap-4 md:px-12" data-here={here ? "true" : "false"}>
      {renderGroup(left, 0)}
      {children}
      {renderGroup(right, left.length)}
    </div>
  );
}
