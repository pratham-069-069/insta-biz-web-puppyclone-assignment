"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A scalloped cream blanket that briefly covers the screen and lifts away
 * whenever the route changes. Skipped on first load and for reduced motion.
 */
export function PageCurtain() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const first = useRef(true);
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced) return;
    // Show the curtain for this navigation; it removes itself after lifting.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setKey(pathname);
    const t = window.setTimeout(() => setKey(null), 650);
    return () => window.clearTimeout(t);
  }, [pathname, reduced]);

  return (
    <AnimatePresence>
      {key && (
        <motion.div
          key={key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[115vh] will-change-transform"
          initial={{ y: "0%" }}
          animate={{ y: "-115%" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.05 }}
        >
          <div className="tp-quilt h-[calc(100%-36px)] bg-butter" />
          <svg width="100%" height="36" preserveAspectRatio="none" className="block">
            <defs>
              <pattern id="curtain-scallop" width="76" height="36" patternUnits="userSpaceOnUse">
                <path d="M0 0H76A38 30 0 0 1 0 0Z" fill="#fdeed2" stroke="#2a170e" strokeWidth="3" />
              </pattern>
            </defs>
            <rect width="100%" height="36" fill="url(#curtain-scallop)" />
          </svg>
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-hand text-2xl text-rust">
            every puppy is family
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
