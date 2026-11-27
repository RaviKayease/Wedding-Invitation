"use client";

import { motion } from "motion/react";
import { EASE_SOFT } from "@/lib/motion";

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);
const DOTS = Array.from({ length: 24 }, (_, i) => i * 15);

/** Geometric floral rosette in thin gold lines. When `drawn`, its lines draw themselves in. */
export function Rosette({ drawn, className }: { drawn: boolean; className?: string }) {
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: drawn ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    transition: { pathLength: { duration: 1.8, delay, ease: EASE_SOFT }, opacity: { duration: 0.3, delay } },
  });

  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <motion.circle r={95} strokeWidth={0.9} {...draw(0)} />
      <motion.circle r={89} strokeWidth={0.5} {...draw(0.1)} />
      {PETALS.map((angle, i) => (
        <motion.path
          key={`outer-${angle}`}
          d="M0 -22 C16 -42 16 -66 0 -84 C-16 -66 -16 -42 0 -22Z"
          transform={`rotate(${angle})`}
          strokeWidth={1}
          {...draw(0.2 + i * 0.05)}
        />
      ))}
      {PETALS.map((angle, i) => (
        <motion.path
          key={`inner-${angle}`}
          d="M0 -14 C8 -24 8 -36 0 -46 C-8 -36 -8 -24 0 -14Z"
          transform={`rotate(${angle + 15})`}
          strokeWidth={0.8}
          {...draw(0.55 + i * 0.04)}
        />
      ))}
      <motion.circle r={16} strokeWidth={0.9} {...draw(0.9)} />
      <motion.circle r={8} strokeWidth={0.9} {...draw(1)} />
      {DOTS.map((angle) => (
        <motion.circle
          key={`dot-${angle}`}
          cy={-92}
          r={1.3}
          fill="currentColor"
          stroke="none"
          transform={`rotate(${angle})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: drawn ? 1 : 0 }}
          transition={{ delay: 1.4 + angle / 900, duration: 0.4 }}
        />
      ))}
    </svg>
  );
}
