import Link from "next/link";
import { Suspense } from "react";
import { BackToSessions } from "@/components/back-to-sessions";
import { notFound } from "next/navigation";
import {
  MessageSquare,
  AlertTriangle,
  AlertCircle,
  Lightbulb,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import {
  getAllManuscripts,
  getManuscriptById,
  manuscriptToId,
} from "@/lib/spe-data";
import type { AIClassification, SPEItem } from "@/lib/spe-types";
import { AnimatedBlock } from "@/components/animated-block";
import { AnimatedStaggerItem } from "@/components/animated-stagger-list";
import { AnimatedStaggerList } from "@/components/animated-stagger-list";
import { PriorityBadge } from "@/components/priority-badge";
import { SessionSection } from "@/components/session-section";
import { OrganizerMetricsSection } from "@/components/organizer-metrics-section";
import { SyncOrganizerFromReturn } from "@/components/sync-organizer-from-return";

export async function generateStaticParams() {
  const manuscripts = getAllManuscripts();
  return manuscripts.map((item) => ({ id: manuscriptToId(item) }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SessionPage({ params }: PageProps) {
  const { id } = await params;
  const item = getManuscriptById(id);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Suspense fallback={null}>
        <SyncOrganizerFromReturn />
      </Suspense>
      <nav className="mb-6">
        <Suspense
          fallback={
            <Link
              href="/"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              &larr; Back to manuscripts
            </Link>
          }
        >
          <BackToSessions />
        </Suspense>
      </nav>

      <Suspense fallback={<ManuscriptDetail item={item} />}>
        <ManuscriptDetail item={item} />
      </Suspense>
    </div>
  );
}

function ManuscriptDetail({ item }: { item: SPEItem }) {
  const r = item.ReviewerZero;

  const aiClass = r.ai_text_detection?.classification?.toLowerCase();
  const aiClassification: AIClassification | null =
    aiClass === "human" || aiClass === "ai" || aiClass === "mixed"
      ? aiClass
      : null;

  return (
    <article className="flex flex-col gap-8">
      <AnimatedBlock
        as="header"
        className="rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-block rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200">
            {item.numPages} pages
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {item.manuscriptId}
          </span>
        </div>
        <h1 className="font-heading text-2xl font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-100">
          {item.title}
        </h1>
        <div className="mt-4 space-y-1">
          {item.authors.map((author, i) => (
            <p
              key={i}
              className="text-sm text-zinc-800 dark:text-zinc-200"
            >
              <span className="font-semibold">{author.name}</span>
              {author.affiliation && (
                <span className="text-zinc-600 dark:text-zinc-400">
                  {" "}
                  &middot; {author.affiliation}
                </span>
              )}
            </p>
          ))}
        </div>
      </AnimatedBlock>

      <div className="space-y-8">
        <OrganizerMetricsSection
          aiClassification={aiClassification}
          plagiarismDetected={
            r.plagiarism_detection?.plagiarism_detected ?? false
          }
          percentPlagiarized={
            r.plagiarism_detection?.percent_plagiarized ?? 0
          }
        />

        <SessionSection
          title="Review summary"
          icon={<MessageSquare className="h-4 w-4" />}
        >
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            {r.summary}
          </p>
        </SessionSection>

        {r.issues.length > 0 && (
          <SessionSection
            title="Issues"
            icon={<AlertTriangle className="h-4 w-4" />}
          >
            <AnimatedStaggerList
              className="flex flex-col gap-4"
              staggerDelay={0.07}
            >
              {r.issues.map((issue, i) => (
                <AnimatedStaggerItem
                  key={i}
                  as="li"
                  className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                      {issue.title}
                    </h3>
                    <PriorityBadge priority={issue.priority} showLabel />
                  </div>
                  <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                    {issue.description}
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <div className="rounded-r border-l-2 border-rose-400/60 bg-zinc-50 py-2 pl-3 pr-2 dark:bg-zinc-800/60">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        <AlertCircle
                          className="h-3 w-3 shrink-0 text-rose-400/70"
                          aria-hidden
                        />
                        Why it matters
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {issue.impact}
                      </p>
                    </div>
                    <div className="rounded-r border-l-2 border-emerald-500/60 bg-zinc-50 py-2 pl-3 pr-2 dark:bg-zinc-800/60">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        <Lightbulb
                          className="h-3 w-3 shrink-0 text-emerald-500/70"
                          aria-hidden
                        />
                        Recommendation
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {issue.solution}
                      </p>
                    </div>
                  </div>
                  {issue.reference && (
                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
                      Ref: {issue.reference}
                    </p>
                  )}
                </AnimatedStaggerItem>
              ))}
            </AnimatedStaggerList>
          </SessionSection>
        )}

        {r.additional_comments.length > 0 && (
          <SessionSection
            title="Additional comments"
            icon={<Lightbulb className="h-4 w-4" />}
          >
            <AnimatedStaggerList className="flex flex-col gap-3">
              {r.additional_comments.map((c, i) => (
                <AnimatedStaggerItem
                  key={i}
                  as="li"
                  className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {c.description}
                  </p>
                  {c.reference && (
                    <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
                      Ref: {c.reference}
                    </p>
                  )}
                </AnimatedStaggerItem>
              ))}
            </AnimatedStaggerList>
          </SessionSection>
        )}

        {r.references && r.references.length > 0 && (
          <SessionSection
            title="References"
            icon={<BookOpen className="h-4 w-4" />}
          >
            <AnimatedStaggerList className="flex flex-col gap-3">
              {r.references.map((ref, i) => (
                <AnimatedStaggerItem
                  key={i}
                  as="li"
                  className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 text-xs font-medium text-zinc-400">
                      [{i + 1}]
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">
                        {ref.title}
                        {ref.is_retracted && (
                          <span className="ml-2 inline-flex rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900/40 dark:text-red-300">
                            RETRACTED
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {ref.authors}
                        {ref.year ? ` (${ref.year})` : ""}
                        {ref.venue ? `. ${ref.venue}` : ""}
                      </p>
                      {ref.doi && (
                        <a
                          href={`https://doi.org/${ref.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-500 underline hover:text-zinc-700 dark:hover:text-zinc-300"
                        >
                          DOI: {ref.doi}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </AnimatedStaggerItem>
              ))}
            </AnimatedStaggerList>
          </SessionSection>
        )}
      </div>
    </article>
  );
}
