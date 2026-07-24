"use client";

import {
  Users,
  Heart,
  Wine,
  Flame as FlameIcon,
  Sprout,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { StaggerGroup, StaggerItem } from "@/components/AnimatedSection";

const EXPERIENCES = [
  {
    icon: Users,
    title: "Private Dining",
    text: "A curtained room off the main hall, seating up to twelve.",
  },
  {
    icon: Heart,
    title: "Romantic Evenings",
    text: "Corner tables reserved nightly for two, lit only by candle.",
  },
  {
    icon: Wine,
    title: "Wine Selection",
    text: "Six hundred labels, chosen by our sommelier, poured by the glass.",
  },
  {
    icon: FlameIcon,
    title: "Live Cooking",
    text: "Watch every course begin at the four-seat hearth-side counter.",
  },
  {
    icon: Sprout,
    title: "Organic Ingredients",
    text: "Sourced from twelve partner farms within a day's drive.",
  },
  {
    icon: UtensilsCrossed,
    title: "Chef's Table",
    text: "A tasting menu narrated course by course by Chef Voss himself.",
  },
  {
    icon: Sparkles,
    title: "Luxury Service",
    text: "One host per four guests, from the first pour to the last.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative bg-bg py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionTitle
          eyebrow="The Experience"
          align="center"
          title={
            <>
              Every evening, <span className="italic text-accent">designed</span>
            </>
          }
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.map((exp) => (
            <StaggerItem key={exp.title}>
              <div className="group flex h-full flex-col gap-5 bg-bg p-8 transition-colors duration-500 hover:bg-card">
                <exp.icon
                  className="h-6 w-6 text-accent transition-transform duration-500 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl text-ink">{exp.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {exp.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
