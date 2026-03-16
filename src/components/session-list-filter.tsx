"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQueryState } from "nuqs";
import type { ManuscriptListEntry } from "@/lib/spe-types";
import {
  organizerAiParser,
  organizerAllHighParser,
  organizerParser,
  organizerPlagiarismParser,
  searchParser,
} from "@/lib/nuqs-parsers";
import { buildReturnToValue } from "@/lib/return-url";
import { AIClassificationBadge } from "@/components/ai-classification-badge";
import { PlagiarismBadge } from "@/components/plagiarism-badge";

interface SessionListFilterProps {
  entries: ManuscriptListEntry[];
}

function matchesQuery(entry: ManuscriptListEntry, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  const title = entry.title.toLowerCase();
  const authors = entry.authorNames.toLowerCase();
  const institution = (entry.institution ?? "").toLowerCase();
  return title.includes(q) || authors.includes(q) || institution.includes(q);
}

const ORGANIZER_FILTER_LABELS = {
  ai: "AI-generated content",
  plagiarism: "Plagiarism detected",
  allHigh: "2+ high/major issues",
} as const;

export function SessionListFilter({ entries }: SessionListFilterProps) {
  const [query, setQuery] = useQueryState("q", searchParser);
  const [organizer] = useQueryState("organizer", organizerParser);
  const [organizerAi, setOrganizerAi] = useQueryState(
    "organizer_ai",
    organizerAiParser
  );
  const [organizerPlagiarism, setOrganizerPlagiarism] = useQueryState(
    "organizer_plagiarism",
    organizerPlagiarismParser
  );
  const [organizerAllHigh, setOrganizerAllHigh] = useQueryState(
    "organizer_all_high",
    organizerAllHighParser
  );

  const returnTo = useMemo(
    () => buildReturnToValue({ q: query || undefined }),
    [query]
  );

  const filtered = useMemo(
    () => entries.filter((e) => matchesQuery(e, query)),
    [entries, query]
  );

  const organizerFiltered = useMemo(() => {
    if (!organizer) return filtered;
    let result = filtered;
    if (organizerAi) {
      result = result.filter(
        (e) =>
          e.aiClassification === "ai" || e.aiClassification === "mixed"
      );
    }
    if (organizerPlagiarism) {
      result = result.filter((e) => e.plagiarismDetected);
    }
    if (organizerAllHigh) {
      result = result.filter((e) => e.highOrMajorIssueCount >= 2);
    }
    return result;
  }, [
    filtered,
    organizer,
    organizerAi,
    organizerPlagiarism,
    organizerAllHigh,
  ]);

  const displayList = organizer ? organizerFiltered : filtered;

  return (
    <div className="flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="session-filter"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Filter by title, authors, or institution
          </label>
          <div className="mt-2 sm:mt-0">
            <input
              id="session-filter"
              type="search"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-3 pr-3 text-zinc-900 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-400"
              aria-label="Filter manuscripts by title, authors, or institution"
            />
          </div>
        </div>
      </div>

      {organizer && (
        <div className="flex flex-wrap gap-3 rounded-lg border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-800/50 dark:bg-indigo-950/30">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Filter by:
          </span>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={organizerAi}
              onChange={(e) => setOrganizerAi(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 dark:border-zinc-600"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              {ORGANIZER_FILTER_LABELS.ai}
            </span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={organizerPlagiarism}
              onChange={(e) => setOrganizerPlagiarism(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 dark:border-zinc-600"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              {ORGANIZER_FILTER_LABELS.plagiarism}
            </span>
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={organizerAllHigh}
              onChange={(e) => setOrganizerAllHigh(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 dark:border-zinc-600"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              {ORGANIZER_FILTER_LABELS.allHigh}
            </span>
          </label>
        </div>
      )}

      <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {displayList.length === 1
          ? "1 result"
          : `${displayList.length} results`}
      </p>

      <ul className="flex flex-col gap-4" role="list">
        {displayList.length === 0 ? (
          <li className="rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-8 text-center text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            No manuscripts match your filter.
          </li>
        ) : (
          displayList.map((entry) => {
            const sessionParams = new URLSearchParams();
            sessionParams.set("returnTo", returnTo);
            if (organizer) sessionParams.set("organizer", "true");
            if (organizerAi) sessionParams.set("organizer_ai", "true");
            if (organizerPlagiarism)
              sessionParams.set("organizer_plagiarism", "true");
            if (organizerAllHigh)
              sessionParams.set("organizer_all_high", "true");
            const sessionHref = `/session/${entry.id}?${sessionParams.toString()}`;
            return (
              <li key={entry.id}>
                <Link
                  href={sessionHref}
                  className="block rounded-xl border border-zinc-200 bg-white px-5 py-4 shadow-sm transition-all hover:border-zinc-400 hover:bg-zinc-50 hover:shadow dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-500 dark:hover:bg-zinc-750"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200">
                      {entry.numPages} pages
                    </span>
                    {organizer && (
                      <>
                        {entry.aiClassification &&
                          (entry.aiClassification === "ai" ||
                            entry.aiClassification === "mixed") && (
                            <AIClassificationBadge
                              classification={entry.aiClassification}
                              showLabel
                            />
                          )}
                        {entry.plagiarismDetected && (
                          <PlagiarismBadge detected showLabel />
                        )}
                        {entry.highOrMajorIssueCount >= 2 && (
                          <span className="inline-flex rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">
                            2+ high/major
                          </span>
                        )}
                      </>
                    )}
                  </div>
                  <h2 className="font-heading font-semibold text-zinc-900 dark:text-zinc-100">
                    {entry.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {entry.authorNames}
                    {entry.institution ? ` · ${entry.institution}` : ""}
                  </p>
                </Link>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
