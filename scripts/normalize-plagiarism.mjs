#!/usr/bin/env node
/**
 * Normalizes plagiarism_detected in SPE HFTC reviewed JSON.
 * Plagiarism is declared when more than 5% of the text is flagged.
 *
 * Usage: node scripts/normalize-plagiarism.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, "..", "data", "SPE");

const PLAGIARISM_THRESHOLD_PERCENT = 5;

function normalizePlagiarism(items) {
  let updated = 0;
  for (const item of items) {
    const pd = item?.ReviewerZero?.plagiarism_detection;
    if (!pd) continue;

    const percent = pd.percent_plagiarized ?? 0;
    const shouldDetect = percent > PLAGIARISM_THRESHOLD_PERCENT;

    if (pd.plagiarism_detected !== shouldDetect) {
      pd.plagiarism_detected = shouldDetect;
      updated++;
    }
  }
  return updated;
}

function processFile(filename) {
  const path = join(DATA_DIR, filename);
  const data = JSON.parse(readFileSync(path, "utf-8"));
  const updated = normalizePlagiarism(data);
  if (updated > 0) {
    writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf-8");
    console.log(`${filename}: updated ${updated} entries`);
  } else {
    console.log(`${filename}: no changes needed`);
  }
  return updated;
}

const files = ["SPE_HFTC_2025_reviewed.json"];

let total = 0;
for (const f of files) {
  total += processFile(f);
}
console.log(`Done. Total entries normalized: ${total}`);
