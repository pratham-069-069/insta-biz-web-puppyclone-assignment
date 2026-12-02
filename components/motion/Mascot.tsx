"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";

/** A place Teddy walks to. His paws are planted on the bottom centre of `el`. */
interface Stop {
  el: HTMLElement;
  /** Document y used to decide when we are "at" this stop while scrolling. */
  y: number;
  /** Fixed x for virtual stops (hallway); otherwise the element's centre. */
  x?: number;
  say?: string;
  act?: string; // "peek" | "basket"
  pose?: string; // "sitdown"
  floor?: boolean; // paws on the element's TOP edge (the hallway floorboards)
}

type Mode = "peek" | "walk" | "sitdown" | "basket" | "corner";

const FEET = 0.865; // paws sit this far down the 240x230 artwork
const TRICKS: { name: string; say: string }[] = [
  { name: "woof", say: "woof woof!" },
  { name: "spin", say: "wheee!" },
  { name: "tilt", say: "hm?" },
  { name: "hop", say: "boing!" },
  { name: "love", say: "I like you!" },
  { name: "beg", say: "treat, please?" },
  { name: "sneeze", say: "achoo!" },
  { name: "bow", say: "play with me!" },
];

/**
 * Teddy, the walking mascot on the home page.
 *
 * Every scene marks a stop with [data-pup-stop]. Teddy's paws are planted on
 * the stop (so he rides along with the page while "holding" there), and
 * between stops he walks along the line from one stop's paws to the next, so
 * he always stands on something. Everything is derived from the scroll
 * position, so scrolling up replays the same path backwards.
 * - Hero: he starts peeking over the blanket; after ~1/3 of a screen he hops
 *   out and walks.
 * - Hallway ([data-pin-range]): walks on the spot on the floorboards.
 * - Passport stop (data-pose="sitdown"): sits down on the page.
 * - Footer basket (data-act="basket"): climbs in and settles.
 * - Click him for a trick; hover his face and he squints happily.
 * - Phones: he peeks in from the bottom-left corner, looking at you.
 * Reduced motion: not rendered (each scene keeps its static Teddy).
 */
export function Mascot() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [small, setSmall] = useState(false);
  const stops = useRef<Stop[]>([]);
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 32, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 260, damping: 32, mass: 0.6 });
  const boxW = useMotionValue(136);
  const boxH = useMotionValue(136);
  const [mode, setMode] = useState<Mode>("peek");
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [say, setSay] = useState<string | undefined>();
  const [trick, setTrick] = useState<{ name: string; say: string; n: number } | null>(null);
  const trickN = useRef(0);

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
    const size = small ? 96 : 136;
    const LEAVE = 0.33; // hero: leave the peek after a third of a screen
    let current: Mode = "peek";
    let lastY = window.scrollY;
    let lastFeetX: number | null = null;
    let printAt: number | null = null;
    let stopTimer = 0;
    let raf = 0;
    let face: 1 | -1 = 1;

    const setPose = (m: Mode) => {
      if (current !== m) {
        current = m;
        setMode(m);
      }
    };
    const walkFor = (ms: number) => {
      setWalking(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => setWalking(false), ms);
    };
    const turn = (d: 1 | -1) => {
      if (face !== d) {
        face = d;
        setFacing(d);
      }
    };
    const box = (w: number, h: number) => {
      boxW.set(w);
      boxH.set(h);
    };

    const measure = () => {
      const vh = window.innerHeight;
      const maxFocus = document.documentElement.scrollHeight - vh * (1 - 0.62) - 24;
      const list: Stop[] = [];
      document
        .querySelectorAll<HTMLElement>("[data-pup-stop]:not([data-pup-stop='static']):not([data-pup-stop='skip'])")
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          const act = el.dataset.act;
          // The hero peek "ends" exactly when he hops out of it.
          const sy = act === "peek" ? vh * LEAVE + vh * 0.62 : Math.min(r.top + r.height / 2 + window.scrollY, maxFocus);
          list.push({ el, y: sy, say: el.dataset.say, act, pose: el.dataset.pose });
        });
      // Walk onto / off the hallway floor (virtual stops at the pin's start and end).
      const pin = document.querySelector<HTMLElement>("[data-pin-range]");
      const floor = document.querySelector<HTMLElement>("[data-hall-floor]");
      if (pin && floor) {
        const r = pin.getBoundingClientRect();
        const top = r.top + window.scrollY;
        const hallX = Math.max(window.innerWidth * 0.13, 140);
        list.push(
          { el: floor, x: hallX, y: top + vh * 0.62, floor: true },
          { el: floor, x: hallX, y: top + r.height - vh + vh * 0.62, floor: true },
        );
      }
      stops.current = list.sort((a, b) => a.y - b.y);
    };

    /** Where this stop's paws are right now (viewport px). */
    const feet = (s: Stop) => {
      const r = s.el.getBoundingClientRect();
      return { x: s.x ?? r.left + r.width / 2, y: s.floor ? r.top : r.bottom };
    };

    const place = (fx: number, fy: number) => {
      rawX.set(fx - size / 2);
      rawY.set(fy - size * FEET);
      box(size, size);
    };
    const snap = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      x.jump(r.left);
      y.jump(r.top);
      rawX.set(r.left);
      rawY.set(r.top);
      box(r.width, r.height);
    };

    const update = () => {
      raf = 0;
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const dir = Math.sign(sy - lastY);
      lastY = sy;
      const list = stops.current;
      if (!list.length) return;
      const peek = list.find((s) => s.act === "peek");
      const basket = list.find((s) => s.act === "basket");

      // Hero peek (all sizes).
      if (peek && sy < vh * LEAVE) {
        setPose("peek");
        snap(peek.el);
        setSay(undefined);
        lastFeetX = null;
        return;
      }

      // Phones: sit in the bottom-left corner looking at you, until the basket.
      if (small) {
        const atBasket = basket && basket.el.getBoundingClientRect().top < vh - 60;
        if (atBasket && basket) {
          setPose("basket");
          snap(basket.el);
        } else {
          setPose("corner");
          x.jump(-size * 0.12);
          y.jump(vh - 84 - size * 0.78);
          rawX.set(-size * 0.12);
          rawY.set(vh - 84 - size * 0.78);
          box(size, size * 0.8);
        }
        setSay(undefined);
        return;
      }

      // Pinned hallway: walk on the spot on the floorboards.
      const pin = document.querySelector<HTMLElement>("[data-pin-range]");
      const floor = document.querySelector<HTMLElement>("[data-hall-floor]");
      if (pin && floor) {
        const r = pin.getBoundingClientRect();
        if (r.top <= 1 && r.bottom >= vh - 1) {
          setPose("walk");
          place(Math.max(window.innerWidth * 0.13, 140), floor.getBoundingClientRect().top);
          setSay(undefined);
          if (dir) {
            turn(dir > 0 ? 1 : -1);
            walkFor(180);
          }
          lastFeetX = null;
          return;
        }
      }

      const focus = sy + vh * 0.62;
      const i = list.findIndex((s) => s.y > focus) - 1;
      let pos: { x: number; y: number };
      let near: Stop | undefined;
      if (i === -1) {
        near = list[0];
        pos = feet(near);
      } else if (i < -1 || i >= list.length - 1) {
        near = list[list.length - 1];
        pos = feet(near);
      } else {
        const A = list[i];
        const B = list[i + 1];
        const t = Math.min(1, Math.max(0, (focus - A.y) / (B.y - A.y)));
        // Hold at A for a moment, walk, then arrive a little early at B.
        const k = Math.min(1, Math.max(0, (t - 0.22) / 0.62));
        const e = k * k * (3 - 2 * k);
        const a = feet(A);
        const b = feet(B);
        pos = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e };
        near = e < 0.03 ? A : e > 0.97 ? B : undefined;
      }

      if (near?.act === "basket") {
        setPose("basket");
        snap(near.el);
        setSay(undefined);
        lastFeetX = null;
        return;
      }
      setPose(near?.pose === "sitdown" ? "sitdown" : "walk");
      place(pos.x, pos.y);
      setSay(near && near.act !== "peek" ? near.say : undefined);

      // Walk cycle, facing (with a little hysteresis) and paw prints.
      if (lastFeetX !== null) {
        const dx = pos.x - lastFeetX;
        if (Math.abs(dx) > 1.2) turn(dx > 0 ? 1 : -1);
        if (Math.abs(dx) > 0.4 || (dir && !near)) walkFor(160);
      }
      lastFeetX = pos.x;
      if (printAt === null || Math.abs(pos.x - printAt) > size * 0.3) {
        if (printAt !== null && !near) {
          window.dispatchEvent(
            new CustomEvent("tp:print", { detail: { x: pos.x, y: pos.y - 2, angle: face > 0 ? Math.PI / 2 : -Math.PI / 2 } }),
          );
        }
        printAt = pos.x;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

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
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [enabled, small, rawX, rawY, x, y, boxW, boxH]);

  if (!enabled) return null;

  const doTrick = () => {
    const t = TRICKS[trickN.current % TRICKS.length];
    trickN.current += 1;
    const n = trickN.current;
    setTrick({ ...t, n });
    window.setTimeout(() => setTrick((cur) => (cur && cur.n === n ? null : cur)), 1700);
  };
  const bubble = trick?.say ?? (mode === "peek" ? "peekaboo!" : !walking ? say : undefined);

  return (
    <motion.div className="pointer-events-none fixed top-0 left-0 z-30 will-change-transform" style={{ x, y, width: boxW, height: boxH }}>
      <button
        type="button"
        onClick={doTrick}
        aria-label="Teddy the puppy. Click for a trick."
        className={`tp-pet pointer-events-auto relative block h-full w-full rounded-[40%] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
          trick ? `trick-${trick.name}` : ""
        }`}
      >
        {mode === "peek" && (
          <span className="block h-full w-full overflow-hidden">
            <Teddy pose="peek" className="tp-peek mt-7 block w-full" />
          </span>
        )}
        {mode === "basket" && (
          <span className="tp-settle block">
            <Teddy pose="basket" className="teddy--alive block w-full" />
            <span className="tp-zzz absolute -top-4 right-2 font-hand text-lg text-honey">z</span>
          </span>
        )}
        {mode === "corner" && (
          <span className="tp-corner block h-full w-full overflow-hidden">
            <Teddy pose="peek" className="teddy--alive block w-full" />
          </span>
        )}
        {(mode === "walk" || mode === "sitdown") && (
          <span
            className={`tp-mascot block h-full w-full ${walking && mode === "walk" ? "is-walking" : "is-idle"}`}
            style={{ transform: `scaleX(${facing})` }}
          >
            {mode === "sitdown" ? (
              <Teddy pose="sitdown" className="tp-sit-in h-full w-full" />
            ) : (
              <Teddy pose="sit" className="h-full w-full" />
            )}
          </span>
        )}
        {trick?.name === "love" && (
          <span aria-hidden="true" className="tp-hearts pointer-events-none absolute inset-x-0 -top-2 flex justify-center gap-2 text-rust">
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
          </span>
        )}
      </button>
      {bubble && (mode !== "basket" || trick) && (
        <motion.p
          key={bubble}
          role="status"
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="tag-hand pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          {bubble}
        </motion.p>
      )}
    </motion.div>
  );
}
