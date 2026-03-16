"use client";

import { AnimatedSection } from "@/components/animated-section";

interface SessionSectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Session content section with scroll-triggered entrance animation.
 */
export function SessionSection({ title, icon, children }: SessionSectionProps) {
  return (
    <AnimatedSection className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      <h2 className="font-heading mb-4 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {icon}
        {title}
      </h2>
      {children}
    </AnimatedSection>
  );
}
