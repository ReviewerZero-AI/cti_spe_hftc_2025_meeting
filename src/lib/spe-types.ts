/**
 * Types for SPE HFTC 2025 manuscript review data.
 * Matches the output of scripts/convert-spe-data.mjs.
 */

export interface SPEAuthor {
  name: string;
  affiliation: string;
  email: string | null;
}

export interface SPEIssue {
  title: string;
  description: string;
  impact: string;
  solution: string;
  priority: string;
  reference: string | null;
}

export interface SPEAdditionalComment {
  title: string;
  description: string;
  reference: string | null;
}

export interface SPEAITextDetection {
  classification: string;
  ai_paragraph_count: number;
  total_paragraphs: number;
}

export interface SPEPlagiarismDetection {
  plagiarism_detected: boolean;
  percent_plagiarized: number;
  plagiarized_paragraphs: number;
  total_paragraphs: number;
}

export interface SPEReference {
  title: string;
  authors: string;
  year: string;
  venue: string;
  doi: string | null;
  url: string | null;
  is_retracted: boolean;
  cited_by_count: number;
  search_successful: boolean;
}

export interface SPEReviewerZero {
  summary: string;
  issues: SPEIssue[];
  additional_comments: SPEAdditionalComment[];
  ai_text_detection?: SPEAITextDetection;
  plagiarism_detection?: SPEPlagiarismDetection;
  references?: SPEReference[];
}

export interface SPEItem {
  manuscriptId: string;
  controlNumber: number;
  title: string;
  authors: SPEAuthor[];
  numPages: number;
  ReviewerZero: SPEReviewerZero;
}

export type AIClassification = "human" | "ai" | "mixed";

export interface ManuscriptListEntry {
  id: string;
  title: string;
  authorNames: string;
  institution: string | null;
  numPages: number;
  aiClassification: AIClassification | null;
  plagiarismDetected: boolean;
  hasHighOrMajorIssue: boolean;
  highOrMajorIssueCount: number;
}
