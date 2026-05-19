#!/usr/bin/env node
// Validates the .github/ Copilot customization files.
//
// Why this is a script and not a job for the model: validating that every
// file in four directories carries the right frontmatter keys is exact,
// boring, and unforgiving — exactly the kind of work an LLM does inconsistently.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const GH = join(ROOT, ".github");

let errors = 0;
let checked = 0;

function fail(file, msg) {
  errors++;
  console.error(`  FAIL  ${file}\n        ${msg}`);
}

/** Extract a YAML-ish frontmatter block. Returns { keys:Set, raw } or null. */
function frontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return null;
  const block = text.slice(3, end).trim();
  const keys = new Set();
  for (const line of block.split("\n")) {
    const m = line.match(/^([A-Za-z0-9_-]+):/);
    if (m) keys.add(m[1]);
  }
  return { keys, raw: block };
}

function listFiles(dir, suffix) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(suffix))
    .map((f) => join(dir, f));
}

function checkFrontmatterFile(file, required, label) {
  checked++;
  const text = readFileSync(file, "utf8");
  const fm = frontmatter(text);
  const rel = file.replace(ROOT + "/", "");
  if (!fm) {
    fail(rel, `${label} must start with a --- frontmatter block`);
    return;
  }
  for (const key of required) {
    if (!fm.keys.has(key)) fail(rel, `missing required frontmatter key: "${key}"`);
  }
  if (!/^#\s+\S/m.test(text)) {
    fail(rel, "missing a top-level Markdown heading (# Title)");
  }
}

console.log("Validating .github/ customization files\n");

// 1. Repo-wide instructions must exist.
const repoInstr = join(GH, "copilot-instructions.md");
checked++;
if (!existsSync(repoInstr)) {
  fail(".github/copilot-instructions.md", "required file is missing");
} else if (!/^#\s+\S/m.test(readFileSync(repoInstr, "utf8"))) {
  fail(".github/copilot-instructions.md", "missing a top-level heading");
}

// 2. Path-scoped instructions: need description + applyTo.
for (const f of listFiles(join(GH, "instructions"), ".instructions.md")) {
  checkFrontmatterFile(f, ["description", "applyTo"], "instruction file");
}

// 3. Chat modes: need description + tools.
for (const f of listFiles(join(GH, "chatmodes"), ".chatmode.md")) {
  checkFrontmatterFile(f, ["description", "tools"], "chat mode");
}

// 4. Prompt files: need description.
for (const f of listFiles(join(GH, "prompts"), ".prompt.md")) {
  checkFrontmatterFile(f, ["description"], "prompt file");
}

// 5. Skills: each subdir of skills/ must hold a SKILL.md with name + description.
const skillsDir = join(GH, "skills");
if (existsSync(skillsDir)) {
  for (const entry of readdirSync(skillsDir)) {
    const dir = join(skillsDir, entry);
    if (!statSync(dir).isDirectory()) continue;
    const skill = join(dir, "SKILL.md");
    if (!existsSync(skill)) {
      fail(`.github/skills/${entry}`, "skill directory has no SKILL.md");
      continue;
    }
    checkFrontmatterFile(skill, ["name", "description"], "skill");
  }
}

console.log(`\nChecked ${checked} file(s).`);
if (errors > 0) {
  console.error(`\n${errors} problem(s) found.`);
  process.exit(1);
}
console.log("All customization files are valid.");
