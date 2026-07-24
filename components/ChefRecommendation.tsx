"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { LuxuryButton } from "@/components/LuxuryButton";

export function ChefRecommendation() {
  return (
    <section className="relative overflow-hidden bg-card py-28 md:py-40">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "linear-gradient(115deg, transparent 20%, rgba(212,175,55,0.5) 50%, transparent 80%)",
          backgroundSize: "200% 100%",
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6 md:col-start-7 md:order-2">
          <AnimatedSection direction="right" className="relative">
            <div className="relative aspect-[3/4] w-full max-w-lg overflow-hidden rounded-sm md:ml-auto">
              <Image
                src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1400&auto=format&fit=crop"
                alt="The chef's recommended dish, finished tableside"
                fill
                sizes="(min-width: 768px) 45vw, 90vw"
                className="object-cover rounded-sm"
              />
            </div>
          </AnimatedSection>
        </div>

        <div className="md:col-span-6 md:col-start-1 md:order-1">
          <AnimatedSection direction="left">
            <span className="text-[11px] uppercase tracking-widest2 text-accent">
              Chef&rsquo;s Recommendation
            </span>
            <blockquote className="mt-6 font-display text-balance text-[clamp(1.9rem,3.4vw,3rem)] font-medium italic leading-tight text-ink">
              &ldquo;This is the dish I cook when I want someone to remember
              this restaurant.&rdquo;
            </blockquote>
            <p className="mt-8 max-w-md leading-relaxed text-ink-secondary">
              The 45-day dry-aged ribeye is finished tableside over live
              coals and rested in brown butter. Chef Voss recommends it
              paired with the 2018 Ridge Cabernet.
            </p>
            <div className="mt-10">
              <LuxuryButton href="#reservation" variant="outline">
                Request This Table
              </LuxuryButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
