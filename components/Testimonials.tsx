"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { ReviewCard, type Review } from "@/components/ReviewCard";

const REVIEWS: Review[] = [
  {
    name: "Marguerite L.",
    role: "Guest, Anniversary Dinner",
    quote:
      "Every course felt like it had been considered for weeks. The ribeye alone is worth the trip back.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Daniel K.",
    role: "Guest, Chef's Table",
    quote:
      "Watching Chef Voss work the hearth from four feet away changed how I think about a tasting menu.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Priya R.",
    role: "Guest, Private Dining",
    quote:
      "Booked the private room for eight and the pacing was flawless. Nobody wanted to leave.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section className="relative bg-bg py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Guest Experience"
            title={
              <>
                Words from the <span className="italic text-accent">table</span>
              </>
            }
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-16 h-[340px] md:h-[280px]">
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 max-w-2xl"
            >
              <ReviewCard review={REVIEWS[index]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex gap-2">
          {REVIEWS.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-accent" : "w-4 bg-line"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
