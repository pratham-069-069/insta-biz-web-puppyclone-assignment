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
  }, [all.length]);

  // Seat layout measured from the reference (x = % of width, w in rem, peek = visible fraction).
  const SEATS = [
    { x: 9, w: 8.6, peek: 0.62, tilt: -5, xm: 8, pm: 1.18, z: 1 },
    { x: 22.5, w: 10.4, peek: 0.8, tilt: 3, xm: 21, pm: 1.3, z: 2 },
    { x: 35, w: 9.2, peek: 0.7, tilt: -2, xm: 33.5, pm: 1.12, z: 3 },
    { x: 65, w: 9.4, peek: 0.74, tilt: 3, xm: 66.5, pm: 1.12, z: 3 },
    { x: 77.5, w: 10.6, peek: 0.82, tilt: -3, xm: 79, pm: 1.3, z: 2 },
    { x: 91, w: 8.4, peek: 0.6, tilt: 4, xm: 92, pm: 1.18, z: 1 },
  ];

  return (
    <div ref={root} className="tp-lineup absolute inset-x-0 bottom-0 h-full" data-here={here ? "true" : "false"}>
      <ul>
        {all.map(({ p }, i) => {
          const seat = SEATS[i];
          const st = state?.i === i ? state.phase : undefined;
          return (
            <li
              key={p.slug}
              className="tp-seat"
              style={
                {
                  "--x": `${seat.x}%`,
                  "--xm": `${seat.xm}%`,
                  "--w": `${seat.w}rem`,
                  "--peek": seat.peek,
                  "--pm": seat.pm,
                  "--tilt": `${seat.tilt}deg`,
                  zIndex: seat.z,
                } as React.CSSProperties
              }
            >
              <span className="tp-lineup__name tag-hand pointer-events-none absolute -top-9 left-1/2 z-20 hidden whitespace-nowrap md:block" data-show={tag === i ? "true" : "false"}>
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
                  <span className="tp-lineup__photo tp-seat__photo relative block overflow-hidden rounded-t-full border-[3px] border-b-0 border-cocoa bg-honey-soft shadow-[inset_0_0_0_4px_var(--color-milk)]">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 768px) 180px, 80px"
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
      {children}
    </div>
  );
}
