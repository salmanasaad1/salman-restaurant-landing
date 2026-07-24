import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { GoldenThread } from "@/components/GoldenThread";
import { Cursor } from "@/components/Cursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://Salman-restaurant.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Salman — A Table Set in Gold",
    template: "%s · Salman",
  },
  description:
    "Salman is an intimate fine-dining room built around fire, patience, and ingredients grown within a day's drive. Reserve a table for an unforgettable evening.",
  keywords: [
    "Salman",
    "fine dining",
    "luxury restaurant",
    "chef's table",
    "tasting menu",
    "private dining",
  ],
  authors: [{ name: "Salman" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Salman — A Table Set in Gold",
    description:
      "An intimate fine-dining room built around fire, patience, and ingredients grown within a day's drive.",
    url: siteUrl,
    siteName: "Salman",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Candlelit table at Salman restaurant",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salman — A Table Set in Gold",
    description:
      "An intimate fine-dining room built around fire, patience, and ingredients grown within a day's drive.",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Salman",
  image:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
  servesCuisine: ["Contemporary", "Fire Cookery", "Tasting Menu"],
  priceRange: "$$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12 Ember Lane",
    addressLocality: "New York",
    addressRegion: "NY",
    postalCode: "10014",
    addressCountry: "US",
  },
  telephone: "+1-212-555-0142",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Sunday"],
      opens: "17:30",
      closes: "22:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:30",
      closes: "23:30",
    },
  ],
  acceptsReservations: "True",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "482",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-ink font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-bg focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <GoldenThread />
        <Cursor />
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
