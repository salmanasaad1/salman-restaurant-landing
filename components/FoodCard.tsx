"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Clock } from "lucide-react";

export type Dish = {
  name: string;
  story: string;
  price: string;
  calories: string;
  time: string;
  popularity: number; // 0-100
  image: string;
};

export function FoodCard({ dish, index }: { dish: Dish; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden border border-line bg-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        <div className="absolute right-4 top-4 rounded-full border border-accent/50 bg-bg/70 px-3 py-1 text-xs font-medium text-accent backdrop-blur-sm">
          {dish.price}
        </div>

        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-sm leading-relaxed text-ink-secondary">
            {dish.story}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-2xl text-ink">{dish.name}</h3>

        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span className="flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {dish.calories} kcal
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {dish.time}
          </span>
        </div>

        <div>
          <div
            className="h-[3px] w-full overflow-hidden rounded-full bg-line"
            role="img"
            aria-label={`${dish.popularity} percent of guests order this dish`}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${dish.popularity}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-accent"
            />
          </div>
          <p className="mt-1.5 text-[10px] uppercase tracking-widest text-ink-muted">
            {dish.popularity}% of guests order this
          </p>
        </div>
      </div>
    </motion.div>
  );
}
