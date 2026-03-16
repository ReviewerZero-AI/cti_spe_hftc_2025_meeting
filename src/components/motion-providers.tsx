"use client";

import { MotionConfig } from "motion/react";

interface MotionProvidersProps {
  children: React.ReactNode;
}

/**
 * Wraps the app with MotionConfig to respect prefers-reduced-motion.
 * Must be a client component because MotionConfig uses React context.
 */
export function MotionProviders({ children }: MotionProvidersProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
