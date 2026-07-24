import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";

const LINKS = [
  { href: "#story", label: "Story" },
  { href: "#dishes", label: "Menu" },
  { href: "#experience", label: "Experience" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reservation", label: "Reserve" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-bg py-16">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="#top"
              className="font-display text-2xl font-semibold tracking-wide text-ink"
            >
              SAL<span className="text-accent">MA</span>N
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              12 Ember Lane, New York, NY &mdash; an evening built around one
              hearth and a short list of farms we trust.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs uppercase tracking-widest2 text-ink-secondary transition-colors hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-4">
            <Link
              href="#"
              aria-label="Salman on Instagram"
              className="flex h-10 w-10 items-center justify-center border border-line text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <Instagram className="h-4 w-4" />
            </Link>
            <Link
              href="#"
              aria-label="Salman on Facebook"
              className="flex h-10 w-10 items-center justify-center border border-line text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <Facebook className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="divider-gold mt-14" />

        <div className="mt-8 flex flex-col gap-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Salman. All rights reserved.</p>
          <p>Designed for an unforgettable evening.</p>
        </div>
      </div>
    </footer>
  );
}
