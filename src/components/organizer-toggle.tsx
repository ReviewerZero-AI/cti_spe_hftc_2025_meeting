"use client";

import { useQueryState } from "nuqs";
import { organizerParser } from "@/lib/nuqs-parsers";

interface OrganizerToggleProps {
  className?: string;
}

/**
 * Toggle for Organizer view. Persists state in URL via nuqs (?organizer=true).
 */
export function OrganizerToggle({ className }: OrganizerToggleProps) {
  const [organizer, setOrganizer] = useQueryState("organizer", organizerParser);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={organizer}
      aria-label="Toggle organizer mode"
      onClick={() => setOrganizer(!organizer)}
      className={`inline-flex cursor-pointer items-center gap-3 rounded-full px-4 py-2.5 font-medium shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900 ${
        className ?? ""
      } ${
        organizer
          ? "bg-indigo-600 text-white shadow-indigo-500/25 ring-2 ring-indigo-500/30 dark:bg-indigo-600 dark:shadow-indigo-600/20 dark:ring-indigo-500/40"
          : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
      }`}
    >
      <span
        className={`relative flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
          organizer ? "bg-indigo-400/50" : "bg-zinc-400/50 dark:bg-zinc-500/50"
        }`}
      >
        <span
          className={`block h-5 w-5 shrink-0 rounded-full bg-white shadow-md transition-transform duration-200 ${
            organizer ? "translate-x-6" : "translate-x-0.5"
          }`}
        />
      </span>
      <span className="text-sm font-semibold">Organizer mode</span>
    </button>
  );
}
