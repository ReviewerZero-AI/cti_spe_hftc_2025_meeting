"use client";

import { useQueryState } from "nuqs";
import { organizerParser } from "@/lib/nuqs-parsers";

interface OrganizerFrameProps {
  children: React.ReactNode;
}

/**
 * Wraps the entire page and applies Organizer mode frame when enabled.
 * When on: full-page animated moving & blowing border, tinted background.
 */
export function OrganizerFrame({ children }: OrganizerFrameProps) {
  const [organizer] = useQueryState("organizer", organizerParser);

  return (
    <div
      className={`relative flex min-h-screen flex-1 flex-col transition-[background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        organizer ? "bg-indigo-50/40 dark:bg-indigo-950/25" : ""
      }`}
    >
      {/* Animated moving & blowing border - wraps entire page when organizer is on */}
      {organizer && (
        <div
          className="organizer-animated-border pointer-events-none fixed inset-0 z-[9999] rounded-none"
          aria-hidden
        >
          <div
            className="absolute inset-0 rounded-none"
            style={{
              padding: "8px",
              background:
                "conic-gradient(from var(--organizer-angle), rgb(99 102 241), rgb(129 140 248), rgb(165 180 252), rgb(99 102 241))",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          />
        </div>
      )}
      {children}
    </div>
  );
}
