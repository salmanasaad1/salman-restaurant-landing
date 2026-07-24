"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { LuxuryButton } from "@/components/LuxuryButton";

const HOURS = [
  { day: "Tuesday \u2013 Thursday, Sunday", time: "5:30 PM \u2013 10:30 PM" },
  { day: "Friday \u2013 Saturday", time: "5:30 PM \u2013 11:30 PM" },
  { day: "Monday", time: "Closed" },
];

export function Reservation() {
  return (
    <section id="reservation" className="relative overflow-hidden bg-bg py-28 md:py-40">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2000&auto=format&fit=crop"
          alt="The private dining room set for the evening"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/90 to-bg" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mx-auto max-w-3xl">
          <AnimatedSection direction="scale" className="border border-line bg-card/80 p-8 backdrop-blur-md md:p-14">
            <span className="text-[11px] uppercase tracking-widest2 text-accent">
              Reservation
            </span>
            <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-tight text-ink">
              The table is set. <span className="italic text-accent">Join us.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink-secondary">
              Seatings are limited to twenty-two guests each evening. We
              recommend booking two to three weeks ahead for weekends.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
              <div>
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                <dl className="mt-3 space-y-1.5">
                  {HOURS.map((h) => (
                    <div key={h.day} className="text-xs">
                      <dt className="text-ink-muted">{h.day}</dt>
                      <dd className="text-ink-secondary">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm text-ink-secondary">
                  12 Ember Lane
                  <br />
                  New York, NY 10014
                </p>
              </div>
              <div>
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="mt-3 text-sm text-ink-secondary">
                  (212) 555-0142
                  <br />
                  reservations@Salman.nyc
                </p>
              </div>
            </div>

            <div className="mt-10">
              <LuxuryButton href="#" variant="solid" className="w-full justify-center sm:w-auto">
                Reserve a Table
              </LuxuryButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
