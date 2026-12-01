"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

interface Anchor {
  x: number; // viewport x (px) of the stop's centre
  y: number; // document y (px) where the stop sits
  say?: string;
}

/**
 * Teddy walks along a "ground line" near the bottom of the screen for the whole
 * home page. Each scene marks a stop with [data-pup-stop]; scrolling moves him
 * between stops (he waits at a stop, then trots to the next). Scrolling back up
 * plays it in reverse, so he walks back facing left. Inside the pinned hallway
 * ([data-pin-range]) he walks on the spot while the floor and doors slide past.
 * Reduced motion: not rendered (the scenes keep their static Teddys).
 */
export function Mascot() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [small, setSmall] = useState(false);
  const anchors = useRef<Anchor[]>([]);
  const rawX = useMotionValue(-300);
  const x = useSpring(rawX, { stiffness: 80, damping: 17, mass: 0.7 });
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [say, setSay] = useState<string | undefined>();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setEnabled(!reduced);
      setSmall(mq.matches);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.dataset.mascot = "on";
    return () => {
      delete document.documentElement.dataset.mascot;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const size = small ? 92 : 136;
    let lastY = window.scrollY;
    let lastX = rawX.get();
    let stopTimer = 0;
    let raf = 0;

    const measure = () => {
      const els = [
        ...document.querySelectorAll<HTMLElement>(
          "[data-pup-stop]:not([data-pup-stop='static']):not([data-pup-stop='skip'])",
        ),
      ];
      anchors.current = els
        .map((el) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          return {
            // Phones: Teddy hugs the left edge, half peeking in, like the reference.
            x: small ? size * 0.22 : Math.min(Math.max(cx, size / 2 + 6), window.innerWidth - size / 2 - 6),
            y: r.top + r.height / 2 + window.scrollY,
            say: el.dataset.say,
          };
        })
        .sort((a, b) => a.y - b.y);
    };

    const walkFor = (ms: number) => {
      setWalking(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => setWalking(false), ms);
    };

    const update = () => {
      raf = 0;
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const dir = Math.sign(sy - lastY);
      lastY = sy;

      // Pinned hallway: walk on the spot near the left while the floor moves.
      const pin = document.querySelector<HTMLElement>("[data-pin-range]");
      if (pin) {
        const r = pin.getBoundingClientRect();
        if (r.top <= 1 && r.bottom >= vh - 1) {
          rawX.set(Math.max(vw * 0.13, 140) - size / 2);
          setSay(undefined);
          setVisible(true);
          if (dir) {
            setFacing(dir > 0 ? 1 : -1);
            walkFor(180);
          }
          return;
        }
      }

      const a = anchors.current;
      if (!a.length) return;
      const focus = sy + vh * 0.62;
      let px: number;
      let near: Anchor | undefined;
      const i = a.findIndex((p) => p.y > focus) - 1;
      if (i === -1) {
        px = a[0].x;
        near = a[0];
      } else if (i < -1 || i >= a.length - 1) {
        px = a[a.length - 1].x;
        near = a[a.length - 1];
      } else {
        const A = a[i];
        const B = a[i + 1];
        const t = (focus - A.y) / (B.y - A.y);
        const k = Math.min(1, Math.max(0, (t - 0.3) / 0.45));
        const e = k * k * (3 - 2 * k);
        px = A.x + (B.x - A.x) * e;
        near = e < 0.04 ? A : e > 0.96 ? B : undefined;
      }
      rawX.set(px - size / 2);
      setVisible(sy > vh * 0.35);
      setSay(near?.say);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Walk cycle + facing from the (spring-smoothed) horizontal movement.
    const unsub = x.on("change", (v) => {
      const dx = v - lastX;
      lastX = v;
      if (Math.abs(dx) > 0.35) {
        setFacing(dx > 0 ? 1 : -1);
        walkFor(140);
      }
    });

    measure();
    update();
    const ro = new ResizeObserver(() => {
      measure();
      schedule();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      unsub();
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [enabled, small, rawX, x]);

  if (!enabled) return null;
  const size = small ? 92 : 136;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 z-30 will-change-transform"
      style={{
        x,
        bottom: small ? 86 : "4vh",
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        transition: "opacity .35s",
      }}
    >
      <div className={`tp-mascot ${walking ? "is-walking" : "is-idle"}`} style={{ transform: `scaleX(${facing})` }}>
        <Teddy pose="sit" className="h-full w-full" />
      </div>
      {say && !walking && (
        <motion.p
          key={say}
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="tag-hand absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          {say}
        </motion.p>
      )}
    </motion.div>
  );
}
