"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string; span: string };

const SHOTS: Shot[] = [
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1400&auto=format&fit=crop",
    alt: "The dining room at dusk, candles lit",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1000&auto=format&fit=crop",
    alt: "Close plating detail with gold leaf",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000&auto=format&fit=crop",
    alt: "The wine cellar and sommelier's selection",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1000&auto=format&fit=crop",
    alt: "The open hearth kitchen mid-service",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop",
    alt: "A private dining table set for two",
    span: "row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
    alt: "Guests seated at the chef's counter",
    span: "row-span-1",
  },
];

export function Gallery() {
  const [active, setActive] = useState<Shot | null>(null);

  return (
    <section id="gallery" className="relative bg-bg py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionTitle
          eyebrow="Gallery"
          title={
            <>
              The room, <span className="italic text-accent">in light</span>
            </>
          }
        />

        <div className="mt-16 grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
          {SHOTS.map((shot, i) => (
            <motion.button
              type="button"
              key={shot.src}
              onClick={() => setActive(shot)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
              className={cn(
                "group relative overflow-hidden rounded-sm text-left",
                shot.span
              )}
              aria-label={`View larger image: ${shot.alt}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/0 to-bg/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 translate-y-2 text-xs text-ink-secondary opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {shot.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/95 p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              <p className="absolute -bottom-9 left-0 text-sm text-ink-muted">
                {active.alt}
              </p>
            </motion.div>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute right-6 top-6 text-ink hover:text-accent"
            >
              <X className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
