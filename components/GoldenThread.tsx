"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * The Golden Thread — Salman's signature element.
 * A single filament of gold runs down the left edge of the page,
 * tracing the guest's path from arrival to the final course, exactly
 * the way a tasting menu is a single thread strung through many courses.
 */
export function GoldenThread() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });

  return (
    <div
      className="fixed left-0 top-0 z-50 hidden h-screen w-[3px] md:block"
      aria-hidden="true"
    >
      <div className="relative h-full w-full bg-line/40">
        <motion.div
          style={{ scaleY }}
          className="absolute left-0 top-0 h-full w-full origin-top bg-gradient-to-b from-accent via-accent to-accent-dim shadow-[0_0_12px_rgba(212,175,55,0.65)]"
        />
      </div>
    </div>
  );
}
