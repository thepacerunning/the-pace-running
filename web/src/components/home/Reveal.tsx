"use client";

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
  className,
}: RevealProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
