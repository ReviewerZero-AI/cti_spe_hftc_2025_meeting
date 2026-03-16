"use client";

import { motion, useReducedMotion } from "motion/react";
import type { AIClassification } from "@/lib/spe-types";
import { AIClassificationBadge } from "@/components/ai-classification-badge";
import { PlagiarismBadge } from "@/components/plagiarism-badge";

interface AnimatedMetricsDashboardProps {
  aiClassification: AIClassification | null;
  plagiarismDetected: boolean;
  percentPlagiarized: number;
}

/**
 * Metrics dashboard with staggered card entrance.
 * Respects prefers-reduced-motion.
 */
export function AnimatedMetricsDashboard({
  aiClassification,
  plagiarismDetected,
  percentPlagiarized,
}: AnimatedMetricsDashboardProps) {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        delay: shouldReduceMotion ? 0 : i * 0.06,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <div
      className="grid grid-cols-2 gap-4 sm:grid-cols-2"
      aria-label="Review metrics"
    >
      {aiClassification && (
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          custom={0}
          viewport={{ once: true, margin: "-24px 0px" }}
          className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            AI
          </span>
          <div className="mt-1">
            <AIClassificationBadge
              classification={aiClassification}
              showLabel
            />
          </div>
        </motion.div>
      )}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        custom={aiClassification ? 1 : 0}
        viewport={{ once: true, margin: "-24px 0px" }}
        className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
      >
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Plagiarism
        </span>
        <div className="mt-1">
          <PlagiarismBadge
            detected={plagiarismDetected}
            percentPlagiarized={percentPlagiarized}
            showLabel
          />
        </div>
      </motion.div>
    </div>
  );
}
