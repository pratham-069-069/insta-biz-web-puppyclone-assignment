"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

interface Anchor {
  el: HTMLElement;
  x: number; // viewport x (px) of the stop's centre
  y: number; // document y (px) where the stop is reached
  say?: string;
  act?: string;
}

type Mode = "walk" | "sit";

/**
 * Teddy walks along a "ground line" near the bottom of the screen for the whole
 * home page. Each scene marks a stop with [data-pup-stop]; scrolling moves him
 * between stops (he waits at a stop, then trots to the next) and leaves paw
 * prints behind. Scrolling back up plays it in reverse, so he walks back facing
 * left. In the pinned hallway ([data-pin-range]) he walks on the spot while the
 * floor and doors slide past. At the very end he climbs into the footer basket
 * ([data-act="basket"]) and settles down; scrolling up, he hops out again.
 * Reduced motion: not rendered (the scenes keep their static Teddys).
 */
export function Mascot() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [small, setSmall] = useState(false);
  const anchors = useRef<Anchor[]>([]);
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 80, damping: 17, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 110, damping: 18, mass: 0.6 });
  const w = useMotionValue(136);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [say, setSay] = useState<string | undefined>();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("walk");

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
    const groundOffset = small ? 86 : Math.round(window.innerHeight * 0.04);
    let lastY = window.scrollY;
    let lastX = rawX.get();
    let printX = lastX;
    let stopTimer = 0;
    let raf = 0;
    let sitting = false;

    const groundTop = () => window.innerHeight - groundOffset - size;

    const measure = () => {
      const els = [
        ...document.querySelectorAll<HTMLElement>(
          "[data-pup-stop]:not([data-pup-stop='static']):not([data-pup-stop='skip'])",
        ),
      ];
      // The last reachable focus point; stops below it are pulled up so the
      // final one (the basket) can actually be reached.
      const maxFocus = document.documentElement.scrollHeight - window.innerHeight * (1 - 0.62) - 24;
      anchors.current = els
        .map((el) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const act = el.dataset.act;
          return {
            el,
            // Phones: Teddy hugs the left edge, half peeking in (like the reference) except at the basket.
            x:
              small && act !== "basket"
                ? size * 0.22
                : Math.min(Math.max(cx, size / 2 + 6), window.innerWidth - size / 2 - 6),
            y: Math.min(r.top + r.height / 2 + window.scrollY, maxFocus),
            say: el.dataset.say,
            act,
          };
        })
        .sort((a, b) => a.y - b.y);
    };

    const walkFor = (ms: number) => {
      setWalking(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => setWalking(false), ms);
    };

    const sitIn = (on: boolean) => {
      if (sitting === on) return;
      sitting = on;
      setMode(on ? "sit" : "walk");
      w.set(on ? 0 : size);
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
          sitIn(false);
          rawX.set(Math.max(vw * 0.13, 140) - size / 2);
          rawY.set(groundTop());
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
      let py = groundTop();
      let near: Anchor | undefined;
      const i = a.findIndex((p) => p.y > focus) - 1;
      const last = a[a.length - 1];
      if (i === -1) {
        px = a[0].x;
        near = a[0];
      } else if (i < -1 || i >= a.length - 1) {
        px = last.x;
        near = last;
      } else {
        const A = a[i];
        const B = a[i + 1];
        const t = (focus - A.y) / (B.y - A.y);
        const k = Math.min(1, Math.max(0, (t - 0.3) / 0.45));
        const e = k * k * (3 - 2 * k);
        px = A.x + (B.x - A.x) * e;
        near = e < 0.04 ? A : e > 0.96 ? B : undefined;
        // Heading for the basket: climb from the ground line up to its rim.
        if (B.act === "basket") {
          const r = B.el.getBoundingClientRect();
          const rim = r.top + r.height * 0.18 - size * 0.62;
          const lift = Math.min(1, Math.max(0, (e - 0.55) / 0.45));
          py = py + (rim - py) * lift;
          px = A.x + (r.left + r.width / 2 - A.x) * e;
        }
      }

      if (near?.act === "basket") {
        // Arrived: settle into the basket (exactly over the footer's basket).
        const r = near.el.getBoundingClientRect();
        sitIn(true);
        x.jump(r.left);
        y.jump(r.top);
        rawX.set(r.left);
        rawY.set(r.top);
        w.set(r.width);
        setSay(undefined);
        setVisible(true);
        return;
      }
      if (sitting) {
        // Hop out of the basket from where he was sitting.
        sitIn(false);
        setFacing(-1);
      }
      rawX.set(px - size / 2);
      rawY.set(py);
      setVisible(sy > vh * 0.35);
      setSay(near?.say);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Walk cycle, facing and paw prints from the smoothed horizontal movement.
    const unsub = x.on("change", (v) => {
      const dx = v - lastX;
      lastX = v;
      if (sitting) return;
      if (Math.abs(dx) > 0.35) {
        setFacing(dx > 0 ? 1 : -1);
        walkFor(140);
      }
      if (Math.abs(v - printX) > size * 0.32) {
        printX = v;
        window.dispatchEvent(
          new CustomEvent("tp:print", {
            detail: { x: v + size / 2, y: y.get() + size * 0.95, angle: dx > 0 ? Math.PI / 2 : -Math.PI / 2 },
          }),
        );
      }
    });

    measure();
    rawY.set(groundTop());
    y.jump(groundTop());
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
  }, [enabled, small, rawX, rawY, x, y, w]);

  if (!enabled) return null;
  const size = small ? 92 : 136;
  const sit = mode === "sit";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 will-change-transform"
      style={{
        x,
        y,
        width: sit ? w : size,
        height: sit ? undefined : size,
        opacity: visible ? 1 : 0,
        transition: "opacity .35s",
      }}
    >
      {sit ? (
        <div key="sit" className="tp-settle">
          <Teddy pose="basket" className="teddy--alive block w-full" />
          <span className="tp-zzz absolute -top-4 right-2 font-hand text-lg text-honey">z</span>
        </div>
      ) : (
        <div key="walk" className={`tp-mascot ${walking ? "is-walking" : "is-idle"}`} style={{ transform: `scaleX(${facing})` }}>
          <Teddy pose="sit" className="h-full w-full" />
        </div>
      )}
      {say && !walking && !sit && (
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
