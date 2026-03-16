"use client";

import { motion, useReducedMotion } from "motion/react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Use for staggered entrance within a parent */
  delay?: number;
}

/**
 * Section that fades and slides in when it enters the viewport.
 * Respects prefers-reduced-motion.
 */
export function AnimatedSection({
  children,
  className,
  delay = 0,
}: AnimatedSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-24px 0px -24px 0px" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.section>
  );
}
