"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  distance?: number;
  direction?: "up" | "left" | "right" | "scale";
  duration?: number;
  once?: boolean;
  amount?: number;
  className?: string;
};

export function Reveal({
  children,
  delay = 0,
  distance = 28,
  direction = "up",
  duration = 0.56,
  once = true,
  amount = 0.16,
  className,
}: RevealProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: distance }
      : direction === "right"
        ? { opacity: 0, x: -distance }
        : direction === "scale"
          ? { opacity: 0, scale: 0.96, y: 10 }
          : { opacity: 0, y: distance };

  const animate =
    direction === "scale"
      ? { opacity: 1, scale: 1, y: 0 }
      : direction === "left" || direction === "right"
        ? { opacity: 1, x: 0 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
