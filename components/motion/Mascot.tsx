"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

interface Anchor {
  x: number; // viewport x (px) of the anchor's centre
  y: number; // document y (px) of the anchor's bottom
  say?: string;
}

const FOCUS = 0.62; // the line on screen (fraction of viewport height) Teddy walks along
const SIZE = 132;

/**
 * Teddy walks through the home page. Each scene marks a waypoint with
 * [data-pup-stop]; as you scroll, Teddy stays parked at a waypoint for a while,
 * then trots to the next one. A spring smooths the motion, and the walk cycle,
 * facing and speech bubbles follow the movement. Desktop (md+) only; phones and
 * reduced-motion users get the static Teddys drawn in each scene instead.
 */
export function Mascot() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const anchors = useRef<Anchor[]>([]);
  const { scrollY } = useScroll();
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, { stiffness: 90, damping: 18, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.6 });
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [say, setSay] = useState<string | undefined>();
  const [visible, setVisible] = useState(true);
  const lastX = useRef(0);
  const idleTimer = useRef<number | undefined>(undefined);

  // Only run on wide screens without reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setEnabled(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  // Tell CSS to hide the static scene mascots while this one is active.
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.dataset.mascot = "on";
    return () => {
      delete document.documentElement.dataset.mascot;
    };
  }, [enabled]);

  // Measure waypoints (document coordinates), re-measuring on resize/content changes.
  useEffect(() => {
    if (!enabled) return;
    const measure = () => {
      const els = [...document.querySelectorAll<HTMLElement>("[data-pup-stop]:not([data-pup-stop='static']):not([data-pup-stop='skip'])")];
      anchors.current = els
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: Math.min(Math.max(r.left + r.width / 2, SIZE / 2 + 8), window.innerWidth - SIZE / 2 - 8),
            y: r.bottom + window.scrollY,
            say: el.dataset.say,
          };
        })
        .sort((a, b) => a.y - b.y);
      place(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  function place(sy: number) {
    const a = anchors.current;
    if (!a.length) return;
    const vh = window.innerHeight;
    const focus = sy + vh * FOCUS;
    let i = a.findIndex((p) => p.y > focus) - 1;
    if (i === -2) i = a.length - 1; // past the last waypoint
    let px: number;
    let py: number;
    let near: Anchor | undefined;
    if (i < 0) {
      px = a[0].x;
      py = a[0].y;
      near = a[0];
    } else if (i >= a.length - 1) {
      px = a[a.length - 1].x;
      py = a[a.length - 1].y;
      near = a[a.length - 1];
    } else {
      const A = a[i];
      const B = a[i + 1];
      const t = (focus - A.y) / (B.y - A.y);
      // Park for the first 35% of the gap, travel in the middle, arrive early.
      const k = Math.min(1, Math.max(0, (t - 0.35) / 0.4));
      const e = k * k * (3 - 2 * k);
      px = A.x + (B.x - A.x) * e;
      py = A.y + (B.y - A.y) * e;
      near = e < 0.05 ? A : e > 0.95 ? B : undefined;
    }
    const vy = py - sy - SIZE; // viewport top of Teddy
    rawX.set(px - SIZE / 2);
    rawY.set(vy);
    setVisible(vy > -SIZE * 1.5 && vy < vh + SIZE);
    setSay(near?.say);
  }

  useMotionValueEvent(scrollY, "change", (v) => enabled && place(v));

  // Walk cycle + facing from horizontal velocity of the smoothed position.
  useMotionValueEvent(x, "change", (v) => {
    const dx = v - lastX.current;
    lastX.current = v;
    if (Math.abs(dx) > 0.6) {
      setWalking(true);
      setFacing(dx > 0 ? 1 : -1);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setWalking(false), 160);
    }
  });

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 will-change-transform"
      style={{ x, y, width: SIZE, height: SIZE, opacity: visible ? 1 : 0, transition: "opacity .3s" }}
    >
      <div className={`tp-mascot ${walking ? "is-walking" : "is-idle"}`} style={{ transform: `scaleX(${facing})` }}>
        <Teddy pose="sit" className="h-full w-full" />
      </div>
      {say && !walking && (
        <motion.p
          key={say}
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="tag-hand absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          {say}
        </motion.p>
      )}
    </motion.div>
  );
}
