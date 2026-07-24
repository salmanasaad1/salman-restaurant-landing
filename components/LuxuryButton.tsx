"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function LuxuryButton({
  href,
  children,
  variant = "solid",
  className,
  icon = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  icon?: boolean;
}) {
  const base =
    "group relative inline-flex items-center gap-2.5 overflow-hidden px-8 py-4 text-[11px] font-body font-medium uppercase tracking-widest2 transition-colors duration-500";

  const styles = {
    solid: "bg-accent text-bg",
    outline: "border border-accent/50 text-ink hover:border-accent",
    ghost: "text-ink hover:text-accent",
  };

  return (
    <Link href={href} className={cn(base, styles[variant], className)}>
      {variant === "solid" && (
        <motion.span
          aria-hidden="true"
          initial={{ x: "-100%" }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-ink"
        />
      )}
      <span className="relative z-10 group-hover:text-inherit">
        {children}
      </span>
      {icon && (
        <ArrowUpRight
          className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
