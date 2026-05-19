#!/usr/bin/env node
// Coverage gate. Reads a coverage summary JSON and fails below threshold.
//
// Why a script: models cannot reliably compute or compare percentages, and
// "looks covered enough" is not a gate. This is.
//
// Usage:
//   node scripts/coverage-gate.mjs [path-to-coverage-summary.json]
//
// Expects an Istanbul-style coverage-summary.json:
//   { "total": { "lines": { "pct": 87.5 }, ... } }
// If the file is absent, the gate is skipped with a clear notice (so the
// repo's stub state does not block CI before real tests exist).

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const THRESHOLD = 80; // percent
const ROOT = join(import.meta.dirname, "..");

const candidates = [
  process.argv[2],
  join(ROOT, "src/ts/coverage/coverage-summary.json"),
  join(ROOT, "src/py/coverage-summary.json"),
].filter(Boolean);

const found = candidates.find((p) => existsSync(p));

if (!found) {
  console.log("coverage-gate: no coverage summary found — skipping.");
  console.log(`(looked for: ${candidates.join(", ")})`);
  console.log("Generate one with `npm test -- --coverage` and re-run.");
  process.exit(0);
}

const summary = JSON.parse(readFileSync(found, "utf8"));
const pct = summary?.total?.lines?.pct;

if (typeof pct !== "number") {
  console.error(`coverage-gate: ${found} has no total.lines.pct field.`);
  process.exit(1);
}

console.log(`coverage-gate: line coverage ${pct}% (threshold ${THRESHOLD}%)`);

if (pct < THRESHOLD) {
  console.error(
    `FAIL: coverage ${pct}% is below the ${THRESHOLD}% threshold.\n` +
      "Add tests. Do not lower the threshold to pass.",
  );
  process.exit(1);
}

console.log("PASS: coverage meets the threshold.");
