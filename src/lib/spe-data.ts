/**
 * SPE HFTC 2025 data layer. Loads JSON at build time and exposes list/get-by-id.
 * Used only during next build for static export; no runtime server.
 */

import type { SPEItem, ManuscriptListEntry } from "./spe-types";

import manuscripts from "../../data/SPE/SPE_HFTC_2025_reviewed.json";

const manuscriptList = manuscripts as SPEItem[];

/**
 * Returns a stable URL segment derived from the manuscriptId,
 * e.g. "25hftc-223510-1". Uses the full manuscriptId (not just
 * controlNumber) because multiple submissions can share one control number.
 */
export function manuscriptToId(item: SPEItem): string {
  return item.manuscriptId.replace(/_/g, "-").toLowerCase();
}

function parseId(id: string): string | null {
  const match = /^25hftc-\d+-\d+$/.exec(id);
  return match ? id : null;
}

export function getAllManuscripts(): SPEItem[] {
  return manuscriptList;
}

const HIGH_OR_MAJOR = ["high", "major"];

export function getManuscriptListEntries(): ManuscriptListEntry[] {
  return manuscriptList.map((item) => toListEntry(item));
}

function toListEntry(item: SPEItem): ManuscriptListEntry {
  const r = item.ReviewerZero;
  const authorNames = item.authors.map((a) => a.name).join(", ");
  const institution = item.authors[0]?.affiliation?.trim() ?? null;

  const rawClass = r.ai_text_detection?.classification?.toLowerCase();
  const aiClassification =
    rawClass === "human" || rawClass === "ai" || rawClass === "mixed"
      ? rawClass
      : null;

  const plagiarismDetected =
    r.plagiarism_detection?.plagiarism_detected ?? false;

  const issues = r.issues ?? [];
  const highOrMajorIssueCount = issues.filter((i) =>
    HIGH_OR_MAJOR.includes((i.priority ?? "").toLowerCase())
  ).length;

  return {
    id: manuscriptToId(item),
    title: item.title,
    authorNames,
    institution,
    numPages: item.numPages,
    aiClassification,
    plagiarismDetected,
    hasHighOrMajorIssue: highOrMajorIssueCount > 0,
    highOrMajorIssueCount,
  };
}

export function getManuscriptById(id: string): SPEItem | null {
  const parsed = parseId(id);
  if (!parsed) return null;
  return (
    manuscriptList.find((item) => manuscriptToId(item) === parsed) ?? null
  );
}
