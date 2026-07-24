"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "scale" | "none";

const variantsFor = (direction: Direction, distance: number): Variants => {
  const base = { opacity: 0 };
  switch (direction) {
    case "up":
      return {
        hidden: { ...base, y: distance },
        visible: { opacity: 1, y: 0 },
      };
    case "left":
      return {
        hidden: { ...base, x: -distance },
        visible: { opacity: 1, x: 0 },
      };
    case "right":
      return {
        hidden: { ...base, x: distance },
        visible: { opacity: 1, x: 0 },
      };
    case "scale":
      return {
        hidden: { ...base, scale: 0.92 },
        visible: { opacity: 1, scale: 1 },
      };
    default:
      return { hidden: base, visible: { opacity: 1 } };
  }
};

export function AnimatedSection({
  children,
  className,
  direction = "up",
  distance = 40,
  delay = 0,
  duration = 0.9,
  once = true,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "span";
}) {
  const MotionTag =
    Tag === "section" ? motion.section : Tag === "span" ? motion.span : motion.div;

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      variants={variantsFor(direction, distance)}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.12,
  delayChildren = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  distance = 24,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
