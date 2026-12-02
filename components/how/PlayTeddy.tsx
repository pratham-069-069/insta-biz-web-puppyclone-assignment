"use client";

import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

const TRICKS = [
  { name: "beg", say: "treat, please?" },
  { name: "woof", say: "woof woof!" },
  { name: "spin", say: "wheee!" },
  { name: "hop", say: "boing!" },
  { name: "love", say: "I like you!" },
];

/**
 * "Ready to play" Teddy for the How it works call-to-action: a play bow
 * (front down, tail up, happy eyes), breathing with a wagging tail. Every few
 * seconds he tilts his head and wonders "hm?". Click (or Enter) for a trick.
 * Reduced motion: the pose stays, the idle loop is skipped.
 */
export function PlayTeddy() {
  const [tilt, setTilt] = useState(false);
  const [trick, setTrick] = useState<{ name: string; say: string; n: number } | null>(null);
  const n = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const id = window.setInterval(() => {
      setTilt(true);
      timers.push(window.setTimeout(() => setTilt(false), 1700));
    }, 5200);
    return () => {
      window.clearInterval(id);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const doTrick = () => {
    const t = TRICKS[n.current % TRICKS.length];
    n.current += 1;
    const k = n.current;
    setTrick({ ...t, n: k });
    window.setTimeout(() => setTrick((c) => (c && c.n === k ? null : c)), 1800);
  };
  const bubble = trick?.say ?? (tilt ? "hm?" : undefined);

  return (
    <div className="relative mx-auto w-44 md:w-48">
      <button
        type="button"
        onClick={doTrick}
        aria-label="Teddy, ready to play. Click for a trick."
        className={`tp-pet tp-bow relative block w-full rounded-[40%] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
          trick ? `trick-${trick.name}` : tilt ? "trick-tilt" : ""
        }`}
      >
        <span className="block" style={{ transform: "scaleX(-1)" }}>
          <Teddy pose="sit" className="block w-full" />
        </span>
      </button>
      {bubble && (
        <p key={bubble + (trick?.n ?? 0)} role="status" className="tp-bubble-in tag-hand pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
          {bubble}
        </p>
      )}
    </div>
  );
}
