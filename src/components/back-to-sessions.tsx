"use client";

import Link from "next/link";
import { useQueryState } from "nuqs";
import { motion, useReducedMotion } from "motion/react";
import {
  organizerAiParser,
  organizerAllHighParser,
  organizerParser,
  organizerPlagiarismParser,
  returnToParser,
} from "@/lib/nuqs-parsers";
import { mergeReturnHref } from "@/lib/return-url";

/**
 * Back link that navigates to the session list. Reads returnTo from the URL
 * (via nuqs) and merges current organizer state so filters and organizer mode
 * are preserved. All state is managed via nuqs.
 */
export function BackToSessions() {
  const [returnTo] = useQueryState("returnTo", returnToParser);
  const [organizer] = useQueryState("organizer", organizerParser);
  const [organizerAi] = useQueryState("organizer_ai", organizerAiParser);
  const [organizerPlagiarism] = useQueryState(
    "organizer_plagiarism",
    organizerPlagiarismParser
  );
  const [organizerAllHigh] = useQueryState(
    "organizer_all_high",
    organizerAllHighParser
  );
  const href = mergeReturnHref(returnTo || null, {
    organizer,
    organizerAi,
    organizerPlagiarism,
    organizerAllHigh,
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link
      href={href}
      className="inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
    >
      <motion.span
        className="inline-block"
        whileHover={{ x: shouldReduceMotion ? 0 : -3 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
      >
        ← Back to sessions
      </motion.span>
    </Link>
  );
}
