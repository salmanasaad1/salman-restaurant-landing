"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { FloatingElements } from "@/components/FloatingElements";
import { useMouseParallax } from "@/hooks/useMouseParallax";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const { ref: parallaxRef, x, y } = useMouseParallax<HTMLDivElement>();
  const imgX = useTransform(x, (v) => v * -14);
  const imgYMouse = useTransform(y, (v) => v * -14);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[720px] w-full items-end overflow-hidden bg-bg"
    >
      <div ref={parallaxRef} className="absolute inset-0">
        <motion.div
          style={{ y: imageY, scale: imageScale, x: imgX }}
          className="absolute inset-0"
        >
          <motion.div style={{ y: imgYMouse }} className="absolute inset-[-4%]">
            <Image
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2400&auto=format&fit=crop"
              alt="A signature plated dish at Salman, lit by warm candlelight"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/40" />
        <div className="absolute inset-0 bg-radial-gold opacity-60" />
      </div>

      <FloatingElements />

      {/* awards badge */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-6 top-28 hidden flex-col items-center gap-2 text-center md:right-10 md:flex"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 text-[9px] uppercase leading-tight tracking-widest text-accent">
          Michelin
          <br />
          One Star
        </div>
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full px-6 pb-16 md:px-10 md:pb-24"
      >
        <div className="mx-auto max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-accent"
          >
            <span className="h-px w-10 bg-accent/70" />
            Est. 2014 &mdash; New York
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(3.2rem,11vw,9.5rem)] font-medium leading-[0.92] text-ink"
            >
              A Table
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(3.2rem,11vw,9.5rem)] font-medium italic leading-[0.92] text-accent"
            >
              Set in Gold
            </motion.h1>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md text-balance font-body text-base leading-relaxed text-ink-secondary md:text-lg"
            >
              Nine courses, one hearth, and ingredients pulled from farms
              within a day&rsquo;s drive. Salman is a slow, deliberate evening
              &mdash; not a meal you rush.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-5"
            >
              <div className="flex items-center gap-2 text-sm text-ink-secondary">
                <div className="flex gap-0.5 text-accent" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-accent" />
                  ))}
                </div>
                <span>4.9 &middot; 482 evenings reviewed</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <LuxuryButton href="#reservation" variant="solid">
              Reserve a Table
            </LuxuryButton>
            <LuxuryButton href="#dishes" variant="ghost" icon={false}>
              View the Menu
            </LuxuryButton>
          </motion.div>
        </div>
      </motion.div>

      {/* floating chef signature */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute left-6 top-28 hidden md:left-10 md:block"
      >
        <p className="font-display text-3xl italic text-ink/80">
          &mdash; Chef Elior Voss
        </p>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-ink-muted"
        >
          <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
