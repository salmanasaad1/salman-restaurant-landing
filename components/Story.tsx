"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionTitle } from "@/components/SectionTitle";
import { BackgroundGlow } from "@/components/GlassCard";

const TIMELINE = [
  {
    year: "2011",
    title: "A wood-fired kitchen, borrowed",
    text: "Chef Elior Voss began testing recipes in a friend's shuttered bakery after hours, cooking entirely over embers.",
  },
  {
    year: "2014",
    title: "Salman opens its doors",
    text: "Twenty-two seats, one tasting menu, no à la carte. The room was built around the hearth, not the other way around.",
  },
  {
    year: "2019",
    title: "The Michelin star",
    text: "Recognized for a menu that changes with the farms, not the calendar.",
  },
  {
    year: "2024",
    title: "The chef's table",
    text: "A four-seat counter opened facing the fire, for guests who want to watch every course begin.",
  },
];

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-bg py-28 md:py-40">
      <BackgroundGlow className="-left-40 top-0 opacity-40" size={700} />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
          {/* portrait, offset */}
          <div className="relative md:col-span-5 md:col-start-1">
            <AnimatedSection direction="scale" className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm md:mt-16">
                <Image
                  src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=1400&auto=format&fit=crop"
                  alt="Chef Elior Voss plating a dish beside the hearth"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-line" />
              </div>
              <div className="absolute -bottom-10 -right-6 hidden w-56 rounded-sm border border-line bg-card/90 p-6 backdrop-blur-sm md:block">
                <p className="font-display text-lg italic leading-snug text-ink">
                  &ldquo;Cook the ingredient, not the trend.&rdquo;
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-widest2 text-accent">
                  Chef Elior Voss
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* text + timeline, offset right and down */}
          <div className="md:col-span-6 md:col-start-7">
            <SectionTitle
              eyebrow="The Story"
              title={
                <>
                  Built around a{" "}
                  <span className="italic text-accent">single hearth</span>
                </>
              }
            />
            <AnimatedSection delay={0.15}>
              <p className="mt-8 max-w-xl text-balance leading-relaxed text-ink-secondary">
                Salman keeps no walk-in freezer and no printed seasonal menu
                &mdash; only a fire that has stayed lit since opening night
                and a short list of farms we trust completely. What arrives
                on the table is decided that morning.
              </p>
            </AnimatedSection>

            <div className="mt-16 space-y-0">
              {TIMELINE.map((item, i) => (
                <AnimatedSection
                  key={item.year}
                  direction="left"
                  distance={20}
                  delay={i * 0.06}
                  className="group flex gap-6 border-t border-line py-7 last:border-b"
                >
                  <span className="font-display text-sm text-accent">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                      {item.text}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
