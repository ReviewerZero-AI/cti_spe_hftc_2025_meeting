"use client";

import { motion, useReducedMotion } from "motion/react";

const CONTAINER_MAP = {
  ul: motion.ul,
  ol: motion.ol,
  div: motion.div,
} as const;

const ITEM_MAP = {
  li: motion.li,
  div: motion.div,
} as const;

interface AnimatedStaggerListProps {
  children: React.ReactNode;
  as?: keyof typeof CONTAINER_MAP;
  className?: string;
  /** Delay between each child (seconds) */
  staggerDelay?: number;
}

const containerVariants = (reduceMotion: boolean, staggerDelay: number) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: reduceMotion ? 0 : staggerDelay,
      staggerChildren: reduceMotion ? 0 : 0.06,
    },
  },
});

const itemVariants = (reduceMotion: boolean) => ({
  hidden: {
    opacity: 0,
    y: reduceMotion ? 0 : 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
  },
});

/**
 * List whose children animate in with a stagger effect.
 * Respects prefers-reduced-motion.
 */
export function AnimatedStaggerList({
  children,
  as = "ul",
  className,
  staggerDelay = 0.08,
}: AnimatedStaggerListProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = CONTAINER_MAP[as];

  return (
    <MotionComponent
      variants={containerVariants(!!shouldReduceMotion, staggerDelay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-32px 0px -32px 0px" }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

interface AnimatedStaggerItemProps {
  children: React.ReactNode;
  as?: keyof typeof ITEM_MAP;
  className?: string;
}

export function AnimatedStaggerItem({
  children,
  as = "li",
  className,
}: AnimatedStaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = ITEM_MAP[as];

  return (
    <MotionComponent
      variants={itemVariants(!!shouldReduceMotion)}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
