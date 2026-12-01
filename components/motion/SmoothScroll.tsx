"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

/**
 * Global smooth scrolling (Lenis) + motion defaults. Lenis drives the native
 * window scroll, so position: sticky and motion's useScroll keep working.
 * Users who prefer reduced motion get plain native scrolling.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {reduced ? children : (
        <ReactLenis root options={{ lerp: 0.12, wheelMultiplier: 1, anchors: { offset: -90 } }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
