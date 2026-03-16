"use client";

import { useQueryState } from "nuqs";
import { AlertTriangle } from "lucide-react";
import type { SPEItem } from "@/lib/spe-types";
import { SessionSection } from "@/components/session-section";
import { organizerParser } from "@/lib/nuqs-parsers";

interface OrganizerDetailSectionsProps {
  item: SPEItem;
}

export function OrganizerDetailSections({ item }: OrganizerDetailSectionsProps) {
  const [organizer] = useQueryState("organizer", organizerParser);

  if (!organizer) return null;

  const r = item.ReviewerZero;
  const issuesByPriority = r.issues.reduce(
    (acc, i) => {
      const p = (i.priority ?? "unknown").toLowerCase();
      acc[p] = (acc[p] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const highOrMajorIssueCount = r.issues.filter((i) =>
    ["high", "major"].includes((i.priority ?? "").toLowerCase())
  ).length;
  const hasHighOrMajorIssue = highOrMajorIssueCount > 0;

  return (
    <>
      {r.issues.length > 0 && (
        <SessionSection
          title="Issues summary"
          icon={<AlertTriangle className="h-4 w-4" />}
        >
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(issuesByPriority).map(([priority, count]) => (
              <span
                key={priority}
                className="inline-flex rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200"
              >
                {count} {priority}
              </span>
            ))}
            {hasHighOrMajorIssue && (
              <span className="inline-flex rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">
                {highOrMajorIssueCount >= 2
                  ? "2+ high/major issues"
                  : "1 high/major issue"}
              </span>
            )}
          </div>
        </SessionSection>
      )}
    </>
  );
}
