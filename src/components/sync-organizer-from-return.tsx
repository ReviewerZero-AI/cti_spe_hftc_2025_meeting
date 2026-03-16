"use client";

import { useEffect } from "react";
import { useQueryState } from "nuqs";
import {
  organizerAiParser,
  organizerAllHighParser,
  organizerParser,
  organizerPlagiarismParser,
  returnToParser,
} from "@/lib/nuqs-parsers";

/** Parses organizer params from returnTo (e.g. "/?type=...&organizer=true&organizer_ai=true"). */
function getOrganizerParamsFromReturnTo(returnTo: string | null): {
  organizer: boolean;
  organizerAi: boolean;
  organizerPlagiarism: boolean;
  organizerAllHigh: boolean;
} {
  if (!returnTo?.includes("organizer=")) {
    return { organizer: false, organizerAi: false, organizerPlagiarism: false, organizerAllHigh: false };
  }
  const idx = returnTo.indexOf("?");
  const query = idx >= 0 ? returnTo.slice(idx + 1) : "";
  const params = new URLSearchParams(query);
  const v = params.get("organizer");
  const organizer = v === "true" || v === "1";
  return {
    organizer,
    organizerAi: organizer && (params.get("organizer_ai") === "true" || params.get("organizer_ai") === "1"),
    organizerPlagiarism: organizer && (params.get("organizer_plagiarism") === "true" || params.get("organizer_plagiarism") === "1"),
    organizerAllHigh: organizer && (params.get("organizer_all_high") === "true" || params.get("organizer_all_high") === "1"),
  };
}

/**
 * When the session URL has organizer only inside returnTo (e.g. from an old
 * or shared link), syncs organizer params to the top-level query so the navbar
 * toggle and nuqs show the correct state. Ensures all state is in nuqs.
 */
export function SyncOrganizerFromReturn() {
  const [returnTo] = useQueryState("returnTo", returnToParser);
  const [organizer, setOrganizer] = useQueryState("organizer", organizerParser);
  const [organizerAi, setOrganizerAi] = useQueryState("organizer_ai", organizerAiParser);
  const [organizerPlagiarism, setOrganizerPlagiarism] = useQueryState(
    "organizer_plagiarism",
    organizerPlagiarismParser
  );
  const [organizerAllHigh, setOrganizerAllHigh] = useQueryState(
    "organizer_all_high",
    organizerAllHighParser
  );

  useEffect(() => {
    const fromReturn = getOrganizerParamsFromReturnTo(returnTo || null);
    if (!fromReturn.organizer) return;

    const needsSync =
      !organizer ||
      organizerAi !== fromReturn.organizerAi ||
      organizerPlagiarism !== fromReturn.organizerPlagiarism ||
      organizerAllHigh !== fromReturn.organizerAllHigh;
    if (!needsSync) return;

    setOrganizer(true);
    setOrganizerAi(fromReturn.organizerAi);
    setOrganizerPlagiarism(fromReturn.organizerPlagiarism);
    setOrganizerAllHigh(fromReturn.organizerAllHigh);
  }, [returnTo, organizer, organizerAi, organizerPlagiarism, organizerAllHigh, setOrganizer, setOrganizerAi, setOrganizerPlagiarism, setOrganizerAllHigh]);

  return null;
}
