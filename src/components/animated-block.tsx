"use client";

import { motion, useReducedMotion } from "motion/react";

const BLOCK_MAP = {
  div: motion.div,
  header: motion.header,
  article: motion.article,
} as const;

interface AnimatedBlockProps {
  children: React.ReactNode;
  as?: keyof typeof BLOCK_MAP;
  className?: string;
  /** Delay before animation starts (seconds) */
  delay?: number;
}

/**
 * Block that fades in on mount. Use for above-the-fold content.
 * Respects prefers-reduced-motion.
 */
export function AnimatedBlock({
  children,
  as = "div",
  className,
  delay = 0,
}: AnimatedBlockProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = BLOCK_MAP[as];

  return (
    <MotionComponent
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 8,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
