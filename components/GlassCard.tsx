import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border border-line bg-card/70 backdrop-blur-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BackgroundGlow({
  className,
  size = 600,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        "pointer-events-none absolute rounded-full bg-radial-gold blur-3xl",
        className
      )}
    />
  );
}
