import Image from "next/image";
import { Star, Quote } from "lucide-react";

export type Review = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex h-full flex-col justify-between border border-line bg-card p-8 md:p-10">
      <Quote className="h-8 w-8 text-accent/40" aria-hidden="true" />
      <p className="mt-6 flex-1 text-balance font-display text-xl italic leading-relaxed text-ink md:text-2xl">
        &ldquo;{review.quote}&rdquo;
      </p>
      <div className="mt-8 flex items-center gap-4">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image
            src={review.avatar}
            alt=""
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-ink">{review.name}</p>
          <p className="text-xs text-ink-muted">{review.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5 text-accent" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-accent" />
          ))}
        </div>
      </div>
    </div>
  );
}
