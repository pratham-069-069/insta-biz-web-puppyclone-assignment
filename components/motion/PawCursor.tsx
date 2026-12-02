"use client";

import { useEffect, useRef } from "react";

const STRIDE = 46; // px of pointer travel between prints
const LIFE = 1200; // ms a print takes to fade
const MAX_PRINTS = 40;

interface Print {
  x: number;
  y: number;
  angle: number;
  side: 1 | -1;
  born: number;
}

/** Draws one paw print centred at (0,0), pointing up (-y). */
const PARTS: [number, number, number, number, number][] = [
  [0, 3, 5.2, 4.4, 0], // main pad
  [-5.6, -3.2, 2, 2.5, -0.35], // toes
  [-2, -6.6, 2, 2.6, -0.1],
  [2, -6.6, 2, 2.6, 0.1],
  [5.6, -3.2, 2, 2.5, 0.35],
];
function drawPaw(ctx: CanvasRenderingContext2D) {
  for (const [x, y, rx, ry, rot] of PARTS) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Puppy-paw cursor trail: as the mouse moves, little paw prints are left
 * behind (alternating left/right, rotated to the direction of travel) and
 * fade out. Fine pointers only and never with reduced motion. The canvas is
 * pointer-events-none; the rAF loop stops when there is nothing to draw.
 */
export function PawCursor() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    // The paw cursor itself only makes sense with a mouse; the canvas also
    // draws the prints Teddy leaves while walking (on every device).
    if (fine) document.documentElement.dataset.paw = "on";
    const prints: Print[] = [];
    let last: { x: number; y: number } | null = null;
    let travelled = 0;
    let side: 1 | -1 = 1;
    let raf = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(window.innerWidth * dpr);
      el.height = Math.round(window.innerHeight * dpr);
      el.style.width = `${window.innerWidth}px`;
      el.style.height = `${window.innerHeight}px`;
    };
    resize();

    const frame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = prints.length - 1; i >= 0; i--) {
        const p = prints[i];
        const age = (now - p.born) / LIFE;
        if (age >= 1) {
          prints.splice(i, 1);
          continue;
        }
        const pop = Math.min(1, (now - p.born) / 120); // quick press-in
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.translate(p.side * 7, 0);
        ctx.scale(0.75 + 0.25 * pop, 0.75 + 0.25 * pop);
        ctx.globalAlpha = 0.42 * (1 - age) * pop;
        ctx.fillStyle = "#7e4a2a";
        drawPaw(ctx);
        ctx.restore();
      }
      raf = prints.length ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const pt = { x: e.clientX, y: e.clientY };
      if (!last) {
        last = pt;
        return;
      }
      const dx = pt.x - last.x;
      const dy = pt.y - last.y;
      const d = Math.hypot(dx, dy);
      travelled += d;
      if (travelled >= STRIDE && d > 0.5) {
        travelled = 0;
        side = side === 1 ? -1 : 1;
        // Prints point along the direction of travel (+90° because the paw is drawn pointing up).
        prints.push({ x: pt.x, y: pt.y, angle: Math.atan2(dy, dx) + Math.PI / 2, side, born: performance.now() });
        if (prints.length > MAX_PRINTS) prints.shift();
        wake();
      }
      last = pt;
    };
    const onLeave = () => {
      last = null;
    };

    const onTeddyPrint = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number; angle: number }>).detail;
      side = side === 1 ? -1 : 1;
      prints.push({ x: d.x, y: d.y, angle: d.angle, side, born: performance.now() });
      if (prints.length > MAX_PRINTS) prints.shift();
      wake();
    };
    window.addEventListener("tp:print", onTeddyPrint);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      delete document.documentElement.dataset.paw;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("tp:print", onTeddyPrint);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]" />;
}
