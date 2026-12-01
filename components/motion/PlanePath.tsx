"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * A little plane flying Korea → Dubai along a dotted path, bobbing as it goes.
 * Runs only while visible; reduced motion parks the plane at the destination.
 */
export function PlanePath({
  d,
  viewBox,
  from,
  to,
  duration = 6,
  className,
}: {
  d: string;
  viewBox: string;
  from: { x: number; y: number; label: string };
  to: { x: number; y: number; label: string };
  duration?: number;
  className?: string;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const inView = useInView(svg, { amount: 0.3 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const p = path.current;
    const g = plane.current;
    if (!p || !g) return;
    const len = p.getTotalLength();
    const placeAt = (t: number, bob = 0) => {
      const a = p.getPointAtLength(len * t);
      const b = p.getPointAtLength(Math.min(len, len * t + 1));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      g.setAttribute("transform", `translate(${a.x} ${a.y + bob}) rotate(${angle})`);
    };
    if (reduced || !inView) {
      placeAt(reduced ? 0.98 : 0.02);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const s = ((now - start) / 1000) % (duration + 1.2);
      const t = Math.min(1, s / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      placeAt(0.02 + eased * 0.96, Math.sin(now / 260) * 3);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, duration]);

  return (
    <svg ref={svg} viewBox={viewBox} className={className} aria-hidden="true">
      <path ref={path} d={d} fill="none" stroke="#a3491c" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
      <circle cx={from.x} cy={from.y} r="7" fill="#a3491c" />
      <circle cx={to.x} cy={to.y} r="7" fill="#a3491c" />
      <text x={from.x - 20} y={from.y + 26} fontSize="16" fill="#2a170e" style={{ fontFamily: "var(--font-hand)" }}>
        {from.label}
      </text>
      <text x={to.x - 24} y={to.y + 28} fontSize="16" fill="#2a170e" style={{ fontFamily: "var(--font-hand)" }}>
        {to.label}
      </text>
      <g ref={plane}>
        <g transform="translate(-40 -26)">
          <path d="M22 22 10 0h14l22 22Z" fill="#c0602c" stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
          <path d="M42 32 30 58H18l8-26Z" fill="#a3491c" stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="40" cy="26" rx="40" ry="14" fill="#fffdf8" stroke="#2a170e" strokeWidth="3.5" />
          <circle cx="52" cy="26" r="8" fill="#d58a3c" stroke="#2a170e" strokeWidth="3" />
        </g>
      </g>
    </svg>
  );
}
