"use client";

import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

type Phase = "idle" | "intro" | "lifting";

const PRINTS = Array.from({ length: 9 }, (_, i) => i);

/**
 * Scalloped quilt curtain with a little runner pup trotting across and
 * leaving paw prints. Shown once on the first visit of a session ("intro"),
 * then on every route change it covers the new page and lifts away.
 * Skipped entirely for reduced motion.
 */
export function PageCurtain() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const first = useRef(true);
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let t: number | undefined;
    if (first.current) {
      first.current = false;
      let seen = false;
      try {
        seen = sessionStorage.getItem("tp-intro") === "1";
        sessionStorage.setItem("tp-intro", "1");
      } catch {}
      if (seen) return;
      setPhase("intro");
      t = window.setTimeout(() => setPhase("idle"), 1500);
    } else {
      setPhase("lifting");
      setRun((r) => r + 1);
      t = window.setTimeout(() => setPhase("idle"), 950);
    }
    return () => window.clearTimeout(t);
  }, [pathname, reduced]);

  if (phase === "idle") return null;

  return (
    <div key={run} aria-hidden="true" className="tp-curtain pointer-events-none fixed inset-0 z-[65]" data-state={phase}>
      <div className="tp-curtain__blanket absolute inset-x-0 top-0 h-[112vh] will-change-transform">
        <div className="tp-quilt h-[calc(100%-36px)]" />
        <svg width="100%" height="36" preserveAspectRatio="none" className="block">
          <defs>
            <pattern id="curtain-scallop" width="76" height="36" patternUnits="userSpaceOnUse">
              <path d="M0 0H76A38 30 0 0 1 0 0Z" fill="#fdeed2" stroke="#2a170e" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="100%" height="36" fill="url(#curtain-scallop)" />
        </svg>
        <div className="absolute inset-x-0 top-[46vh]">
          <p className="text-center font-hand text-2xl text-rust">every puppy is family</p>
          <div className="relative mx-auto mt-6 h-24 max-w-xl">
            {PRINTS.map((i) => (
              <span
                key={i}
                className="tp-curtain__print absolute bottom-1 size-3.5 rounded-full bg-cocoa/25"
                style={{ left: `${6 + i * 10.5}%`, translate: `0 ${i % 2 ? -10 : 0}px`, animationDelay: `${i * 70}ms` }}
              />
            ))}
            <div className="tp-curtain__runner absolute bottom-2 left-0 w-24">
              <div className="tp-mascot is-walking">
                <Teddy pose="sit" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
