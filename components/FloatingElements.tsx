"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  left: Math.round((i * 137.5) % 100),
  size: 1.5 + ((i * 7) % 5) * 0.6,
  delay: (i % 9) * 0.6,
  duration: 6 + (i % 6),
  drift: 12 + (i % 5) * 6,
}));

/**
 * Slow-rising embers — evokes the wood-fire hearth at the heart of Salman's
 * kitchen without resorting to literal smoke or generic sparkle.
 */
export function FloatingElements() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-accent/70 shadow-[0_0_6px_2px_rgba(212,175,55,0.5)]"
          style={{
            left: `${p.left}%`,
            bottom: "-5%",
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -520],
            x: [0, p.drift, -p.drift, 0],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
