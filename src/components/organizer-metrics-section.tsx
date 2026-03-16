"use client";

import { useQueryState } from "nuqs";
import { Suspense } from "react";
import type { AIClassification } from "@/lib/spe-types";
import { AnimatedMetricsDashboard } from "@/components/animated-metrics-dashboard";
import { AnimatedSection } from "@/components/animated-section";
import { organizerParser } from "@/lib/nuqs-parsers";

interface OrganizerMetricsSectionProps {
  aiClassification: AIClassification | null;
  plagiarismDetected: boolean;
  percentPlagiarized: number;
}

/**
 * Renders the AI and plagiarism metrics section only when organizer mode is active.
 * Reads organizer from URL (?organizer=true) via nuqs.
 */
function OrganizerMetricsSectionInner({
  aiClassification,
  plagiarismDetected,
  percentPlagiarized,
}: OrganizerMetricsSectionProps) {
  const [organizer] = useQueryState("organizer", organizerParser);

  if (!organizer) return null;

  return (
    <AnimatedSection delay={0.05} className="space-y-4">
      <h2 className="font-heading text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        ReviewerZero Assessment
      </h2>
      <AnimatedMetricsDashboard
        aiClassification={aiClassification}
        plagiarismDetected={plagiarismDetected}
        percentPlagiarized={percentPlagiarized}
      />
    </AnimatedSection>
  );
}

export function OrganizerMetricsSection(props: OrganizerMetricsSectionProps) {
  return (
    <Suspense fallback={null}>
      <OrganizerMetricsSectionInner {...props} />
    </Suspense>
  );
}
