"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** The dusk sun: sinks behind the skyline and warms up as the section scrolls past. */
export function ScrollSun({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-70, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.9, 1.15]);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.div
        style={{ y, scale }}
        className="size-28 rounded-full bg-[#ffd27a] shadow-[0_0_80px_30px_rgb(255_210_122/0.35)] will-change-transform md:size-40"
      />
    </div>
  );
}
