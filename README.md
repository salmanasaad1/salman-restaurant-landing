# Salman — Luxury Restaurant Landing Page

A cinematic, editorial landing page for a fine-dining restaurant, built with
Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8)
![License](https://img.shields.io/badge/license-MIT-D4AF37)

![screenshot](./screenshot.png)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- Next.js 15 (App Router, Server Components by default)
- TypeScript (strict mode)
- Tailwind CSS (design tokens in `tailwind.config.ts`)
- Framer Motion (scroll-linked parallax, reveals, stagger)
- lucide-react (icons)
- next/image (all imagery, remote-optimized from Unsplash)
- next/font (Playfair Display + Inter, self-hosted via next/font/google)

## Structure

```
app/
  layout.tsx       Root layout, fonts, SEO metadata, JSON-LD
  page.tsx          Section composition
  globals.css        Design tokens, focus states, reduced-motion handling
components/         One file per section + shared primitives
hooks/               useMouseParallax
lib/                 cn() class utility
```

## Notes

- Replace the Unsplash image URLs in `Hero.tsx`, `Story.tsx`,
  `SignatureDishes.tsx`, `ChefRecommendation.tsx`, `Gallery.tsx`,
  `Reservation.tsx`, and `Testimonials.tsx` with your own photography before
  shipping to production — Unsplash hotlinks are for prototyping only.
- The signature element is the **Golden Thread**: a scroll-progress filament
  running down the left edge (`components/GoldenThread.tsx`), tracing the
  guest's path through the page the way a tasting menu strings courses
  together. Hidden on small screens to keep mobile clean.
- Reduced motion is respected globally via `prefers-reduced-motion` in
  `globals.css`.
- Update the reservation link (`Reservation.tsx`, `LuxuryButton` `href="#"`)
  to your real booking provider.

## License

MIT — see [LICENSE](./LICENSE).
