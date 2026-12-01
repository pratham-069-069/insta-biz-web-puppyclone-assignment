"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Fades + rises its children the first time they scroll into view.
 * Server and client render the same element (no hydration mismatch); with
 * reduced motion, MotionConfig drops the movement and keeps a gentle fade.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span";
  /** false: hides again when scrolled back above it (reversible). */
  once?: boolean;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/**
 * Sets data-in="true" on its element once it has been in view, so plain CSS
 * can run keyframes (stamps thumping, doors opening, tags swinging).
 */
export function InView({
  children,
  className,
  amount = 0.4,
  margin,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  margin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const inView = useInView(ref, { amount, once, margin: margin as any });
  return (
    <div ref={ref} data-in={inView ? "true" : "false"} data-revealed={inView ? "true" : "false"} className={className}>
      {children}
    </div>
  );
}
