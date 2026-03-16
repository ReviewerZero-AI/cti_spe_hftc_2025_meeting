import { Suspense } from "react";
import { getManuscriptListEntries } from "@/lib/spe-data";
import { SessionListFilter } from "@/components/session-list-filter";
import { HeroSection } from "@/components/hero-section";

export default function Home() {
  const entries = getManuscriptListEntries();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <HeroSection />
      <Suspense fallback={<SessionListFilterSkeleton />}>
        <SessionListFilter entries={entries} />
      </Suspense>
    </div>
  );
}

function SessionListFilterSkeleton() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-6">
      <div className="h-10 w-full animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-700" />
      <ul className="flex flex-col gap-4">
        {[1, 2, 3].map((i) => (
          <li
            key={i}
            className="h-28 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-700"
          />
        ))}
      </ul>
    </div>
  );
}
