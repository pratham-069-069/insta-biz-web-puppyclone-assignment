"use client";

import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Teddy } from "@/components/ui/Teddy";
import { PUP_PATH } from "@/data/pup-path";

type Mode = "peek" | "walk" | "sitdown" | "basket" | "corner";

const SCENES = ["hero", "meet", "paths", "chat", "passport", "dusk", "night", "home"];
const ART_RATIO = 230 / 240; // height / width of the standing artwork
const FEET = 0.865; // paws sit this far down the standing artwork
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
const SAYS: Record<number, string> = { 2: "this way!", 3: "ooh, photos!", 4: "ooh, a passport!", 5: "so many friends!", 6: "hmm?", 7: "coming?" };

/** Linear interpolation of the measured path at scene coordinate u. */
function sample(u: number) {
  const P = PUP_PATH;
  if (u <= P[0][0]) return P[0];
  for (let i = 1; i < P.length; i++) {
    if (u <= P[i][0]) {
      const a = P[i - 1];
      const b = P[i];
      const t = (u - a[0]) / (b[0] - a[0] || 1);
      return [u, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t, t < 0.5 ? a[4] : b[4], t < 0.5 ? a[5] : b[5], t < 0.5 ? a[6] : b[6]] as const;
    }
  }
  return P[P.length - 1];
}

/**
 * Teddy, the walking mascot on the home page.
 *
 * His position follows a path measured from the reference design: for every
 * scene, where he stands on screen (x as a share of the width, paws as a share
 * of the height), how big he is, and when he holds still or sits. The current
 * scroll position is turned into a scene coordinate (scene index + progress,
 * using the middle of the screen), and the path is read at that point. It is
 * a pure function of scroll, so scrolling up retraces it exactly, and there is
 * no spring lag (Lenis already smooths the scroll itself).
 * - Hero: peeks over the blanket, then hops out and walks.
 * - Hallway: walks on the spot while the doors slide past.
 * - Sits at the signpost, the chat phone and the passport, like the reference.
 * - Footer: climbs into the basket.
 * - Click for a trick; hover his face and he squints happily.
 * - Phones: peeks in from the bottom-left corner, looking at you.
 * Reduced motion: not rendered (each scene keeps its static Teddy).
 */
export function Mascot() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [small, setSmall] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(0);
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
    let current: Mode = "peek";
    let face: 1 | -1 = 1;
    let lastY = window.scrollY;
    let lastX: number | null = null;
    // Paw prints are left on the PAGE (document coordinates) so they trail behind as you scroll.
    let lastDoc: { x: number; y: number } | null = null;
    let travelled = 0;
    let side: 1 | -1 = 1;
    const layer = document.createElement("div");
    layer.className = "tp-prints";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    const sizeLayer = () => {
      layer.style.height = `${document.documentElement.scrollHeight}px`;
    };
    const stamp = (px: number, py: number, angle: number) => {
      const el = document.createElement("span");
      el.className = "tp-print-paw";
      el.style.transform = `translate(${px - 10}px, ${py - 10}px) rotate(${angle}rad)`;
      el.addEventListener("animationend", () => el.remove(), { once: true });
      layer.appendChild(el);
      while (layer.childElementCount > 28) layer.firstElementChild?.remove();
    };
    let stopTimer = 0;
    let raf = 0;
    let tops: number[] = [];
    let heights: number[] = [];
    let peekEl: HTMLElement | null = null;
    let basketEl: HTMLElement | null = null;

    const setPose = (m: Mode) => {
      if (current !== m) {
        current = m;
        setMode(m);
      }
    };
    const turn = (d: 1 | -1) => {
      if (face !== d) {
        face = d;
        setFacing(d);
      }
    };
    const walkFor = (ms: number) => {
      setWalking(true);
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => setWalking(false), ms);
    };
    const snap = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      x.set(r.left);
      y.set(r.top);
      boxW.set(r.width);
      boxH.set(r.height);
    };

    const measure = () => {
      const els = SCENES.map((s) => document.querySelector<HTMLElement>(`[data-scene="${s}"]`));
      const footer = document.querySelector<HTMLElement>("footer");
      const all = [...els, footer].filter(Boolean) as HTMLElement[];
      tops = all.map((el) => el.getBoundingClientRect().top + window.scrollY);
      heights = all.map((el) => el.offsetHeight);
      peekEl = document.querySelector<HTMLElement>('[data-pup-stop][data-act="peek"]');
      basketEl = document.querySelector<HTMLElement>('[data-pup-stop][data-act="basket"]');
    };

    const sceneU = (sy: number, vh: number) => {
      const line = sy + vh * 0.5;
      let i = tops.length - 1;
      for (let k = 0; k < tops.length - 1; k++) {
        if (line < tops[k + 1]) {
          i = k;
          break;
        }
      }
      return i + Math.max(0, (line - tops[i]) / (heights[i] || 1));
    };

    const update = () => {
      raf = 0;
      if (!tops.length) return;
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const dir = Math.sign(sy - lastY);
      lastY = sy;

      // Hero: peek over the blanket while the hero is still in view (as long as the reference holds).
      const uNow = sceneU(sy, vh);
      if (peekEl && (sy < vh * 0.28 || sample(uNow)[6])) {
        lastDoc = null;
        setPose("peek");
        snap(peekEl);
        setSay(undefined);
        lastX = null;
        return;
      }

      // End of the page: settle in the footer basket.
      if (basketEl) {
        const br = basketEl.getBoundingClientRect();
        const bottom = document.documentElement.scrollHeight - vh - sy;
        if (br.top < vh - br.height * 0.6 && bottom < vh * 0.6) {
          lastDoc = null;
          setPose("basket");
          snap(basketEl);
          setSay(undefined);
          lastX = null;
          return;
        }
      }

      // Phones: sit in the bottom-left corner looking at you.
      if (small) {
        const s = 96;
        setPose("corner");
        x.set(-s * 0.12);
        y.set(vh - 84 - s * 0.78);
        boxW.set(s);
        boxH.set(s * 0.8);
        setSay(undefined);
        return;
      }

      const u = sceneU(sy, vh);
      const [, fx, fy, width, hold, sit] = sample(u);
      const w = width * 0.72; // the reference measures its whole 300x240 artboard; the pup fills ~72% of it
      const h = w * ART_RATIO;
      const cx = fx * vw;
      const feetY = fy * vh;

      setPose(sit ? "sitdown" : "walk");
      x.set(cx - w / 2);
      y.set(feetY - h * FEET);
      boxW.set(w);
      boxH.set(h);

      const scene = Math.floor(u);
      setSay(hold || sit ? SAYS[scene] : undefined);

      // Facing + walk cycle: from horizontal movement, or the scroll direction while walking on the spot.
      if (lastX !== null) {
        const dx = cx - lastX;
        if (Math.abs(dx) > 1.5) turn(dx > 0 ? 1 : -1);
        else if (hold && scene === 1 && dir) turn(dir > 0 ? 1 : -1);
        if (!sit && (Math.abs(dx) > 0.3 || (dir !== 0 && (!hold || scene === 1)))) walkFor(170);
      }
      lastX = cx;

      // Paw prints: only while really walking (not holding, sitting, peeking or in the basket).
      // Measure travel along the path in page coordinates; every stride, stamp a print
      // beside the paws, alternating left/right and pointing the way he is going.
      const doc = { x: cx, y: feetY - 3 + sy };
      if (!hold && !sit && lastDoc) {
        const dx = doc.x - lastDoc.x;
        const dy = doc.y - lastDoc.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 400) {
          travelled += d;
          if (travelled >= 46) {
            travelled = 0;
            side = side === 1 ? -1 : 1;
            const a = Math.atan2(dy, dx);
            const ox = -Math.sin(a) * 7 * side;
            const oy = Math.cos(a) * 7 * side;
            stamp(doc.x + ox, doc.y + oy, a + Math.PI / 2);
          }
        }
      }
      lastDoc = hold || sit ? null : doc;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    update();
    sizeLayer();
    const ro = new ResizeObserver(() => {
      sizeLayer();
      measure();
      schedule();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      layer.remove();
      cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [enabled, small, x, y, boxW, boxH]);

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
          <span className="block h-full w-full">
            <Teddy pose="peek" className="tp-peek-rise block w-full" />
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
