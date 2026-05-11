"use strict";

/**
 * Per-country NFT generator — SAFE, ALWAYS RESUME-AWARE.
 *
 * This script NEVER wipes build/.
 * buildSetupKeepExisting() creates dirs if missing but touches nothing if present.
 * startCreatingResume() handles BOTH cases:
 *   - Nothing in build/ yet  → behaves exactly like a fresh startCreating()
 *   - Partial build present  → reconstructs DNA, resumes from last good edition
 *
 * index.js moves build/ → 2026_All_Generated_NFTS/<Country>/ after completion,
 * so stale data from a previous country can never be present here.
 */

const basePath = process.cwd();
const {
  getResumeState,
  buildSetupKeepExisting,
  startCreatingResume,
} = require(`${basePath}/src/main.js`);

(async () => {
  // Always safe: creates dirs if missing, leaves existing data untouched
  buildSetupKeepExisting();

  // Detect state: fresh (startFrom=1, empty sets) or partial (startFrom=N, pre-loaded sets)
  const { startFrom, dnaSet, existingMetadata } = getResumeState();

  if (existingMetadata.length > 0) {
    console.log(`\n[RESUME MODE] Found ${existingMetadata.length} completed editions — resuming from #${startFrom}\n`);
  } else {
    console.log(`\n[FRESH START] No existing editions — starting from #1\n`);
  }

  await startCreatingResume(startFrom, dnaSet, existingMetadata);
})();
