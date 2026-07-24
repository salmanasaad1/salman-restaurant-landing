import { cn } from "@/lib/utils";
import { AnimatedSection } from "@/components/AnimatedSection";

export function SectionTitle({
  eyebrow,
  title,
  align = "left",
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <AnimatedSection direction="left" distance={16}>
        <div
          className={cn(
            "mb-5 flex items-center gap-4 text-[11px] uppercase tracking-widest2 text-accent",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          {eyebrow}
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.08}>
        <h2
          className={cn(
            "font-display text-balance text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.05] text-ink",
            titleClassName
          )}
        >
          {title}
        </h2>
      </AnimatedSection>
    </div>
  );
}
