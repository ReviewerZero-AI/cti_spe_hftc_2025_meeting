#!/usr/bin/env node
/**
 * Converts 60 individual SPE HFTC review JSON files into a single merged
 * JSON array for the Next.js static site.
 *
 * Source: reviewerzero_infra/web_app/data/cti_meeting/SPE_HFTC_2025_Manuscripts_only/review_results_json/
 * Output: data/SPE/SPE_HFTC_2025_reviewed.json
 */

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SOURCE_DIR = join(
  __dirname,
  "..",
  "..",
  "reviewerzero_infra",
  "web_app",
  "data",
  "cti_meeting",
  "SPE_HFTC_2025_Manuscripts_only",
  "review_results_json"
);
const OUTPUT_DIR = join(__dirname, "..", "data", "SPE");
const OUTPUT_FILE = join(OUTPUT_DIR, "SPE_HFTC_2025_reviewed.json");

const PLAGIARISM_THRESHOLD_PERCENT = 5;

function extractTitle(teiXmlString) {
  try {
    const tei = JSON.parse(teiXmlString);
    for (const child of tei.children ?? []) {
      for (const sub of child.children ?? []) {
        if (sub.block_type === "SectionHeader" && sub.html) {
          const h1Match = /<h1>(.*?)<\/h1>/is.exec(sub.html);
          if (h1Match) return h1Match[1].replace(/<[^>]+>/g, "").trim();
        }
      }
    }
  } catch {
    // fall through
  }
  return null;
}

function extractAuthors(fileData) {
  return (fileData.authors ?? [])
    .sort((a, b) => (a.authorOrder ?? 0) - (b.authorOrder ?? 0))
    .map((a) => ({
      name: a.name ?? "",
      affiliation: a.affiliation ?? "",
      email: a.email ?? null,
    }));
}

function extractControlNumber(filename) {
  const match = /25HFTC_(\d+)_/.exec(filename);
  return match ? parseInt(match[1], 10) : 0;
}

function findReport(reports, type) {
  return reports.find((r) => r.reportType === type)?.reportData ?? null;
}

function computeAiDetection(fileData) {
  const detections = fileData.aiParagraphDetections ?? [];
  if (detections.length === 0) return undefined;

  const total = detections.length;
  const aiCount = detections.filter((d) => d.isLikelyAI).length;
  const ratio = aiCount / total;

  let classification;
  if (ratio === 0) classification = "human";
  else if (ratio > 0.5) classification = "ai";
  else classification = "mixed";

  return {
    classification,
    ai_paragraph_count: aiCount,
    total_paragraphs: total,
  };
}

function computePlagiarism(fileData) {
  const detections = fileData.plagiarismParagraphDetections ?? [];
  if (detections.length === 0) return undefined;

  const total = detections.length;
  const plagiarized = detections.filter((d) => d.plagiarismDetected).length;

  const totalWords = detections.reduce(
    (s, d) => s + (d.paragraphWordCount ?? 0),
    0
  );
  const plagiarizedWords = detections
    .filter((d) => d.plagiarismDetected)
    .reduce(
      (s, d) => s + (d.paragraphWordCount ?? 0) * ((d.percentPlagiarized ?? 0) / 100),
      0
    );
  const percentPlagiarized =
    totalWords > 0 ? Math.round((plagiarizedWords / totalWords) * 10000) / 100 : 0;

  return {
    plagiarism_detected: percentPlagiarized > PLAGIARISM_THRESHOLD_PERCENT,
    percent_plagiarized: percentPlagiarized,
    plagiarized_paragraphs: plagiarized,
    total_paragraphs: total,
  };
}

function extractReferences(reportData) {
  if (!reportData) return [];
  return (reportData.validation_results ?? []).map((ref) => ({
    title: ref.title ?? "",
    authors: ref.authors ?? "",
    year: ref.year ?? "",
    venue: ref.venue ?? "",
    doi: ref.doi ?? null,
    url: ref.url ?? null,
    is_retracted: ref.is_retracted ?? false,
    cited_by_count: ref.cited_by_count ?? 0,
    search_successful: ref.search_successful ?? false,
  }));
}

function processFile(filename) {
  const raw = JSON.parse(readFileSync(join(SOURCE_DIR, filename), "utf-8"));
  const project = raw.project ?? {};
  const integrity = raw.integrity ?? {};
  const reports = project.reports ?? [];
  const files = integrity.files ?? [];
  const fileData = files[0] ?? {};

  const title = extractTitle(fileData.teiXml ?? "{}") ?? project.name ?? filename.replace(".json", "");
  const authors = extractAuthors(fileData);
  const controlNumber = extractControlNumber(filename);
  const rawName = project.name ?? filename.replace(".json", "");
  const manuscriptId = rawName.replace(/\.\w+$/, "");

  const reviewReport = findReport(reports, "review");
  const refReport = findReport(reports, "references");

  return {
    manuscriptId,
    controlNumber,
    title,
    authors,
    numPages: fileData.numPages ?? 0,
    ReviewerZero: {
      summary: reviewReport?.summary ?? "",
      issues: (reviewReport?.issues ?? []).map((issue) => ({
        title: issue.title ?? "",
        description: issue.description ?? "",
        impact: issue.impact ?? "",
        solution: issue.solution ?? "",
        priority: issue.priority ?? "low",
        reference: issue.reference ?? null,
      })),
      additional_comments: (reviewReport?.additional_comments ?? []).map((c) => ({
        title: c.title ?? "",
        description: c.description ?? "",
        reference: c.reference ?? null,
      })),
      ai_text_detection: computeAiDetection(fileData),
      plagiarism_detection: computePlagiarism(fileData),
      references: extractReferences(refReport),
    },
  };
}

// --- Main ---
const jsonFiles = readdirSync(SOURCE_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

console.log(`Processing ${jsonFiles.length} files from ${SOURCE_DIR}`);

const results = [];
for (const file of jsonFiles) {
  try {
    results.push(processFile(file));
    console.log(`  ✓ ${file}`);
  } catch (err) {
    console.error(`  ✗ ${file}: ${err.message}`);
  }
}

results.sort((a, b) => a.controlNumber - b.controlNumber);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JSON.stringify(results, null, 2) + "\n", "utf-8");
console.log(`\nWrote ${results.length} manuscripts to ${OUTPUT_FILE}`);
