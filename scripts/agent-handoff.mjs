#!/usr/bin/env node
// Validates and visualizes handoffs in the SDLC agent team.
//
// Why a script: the legal handoff graph is fixed. Asking a model to recall it
// from memory invites drift. This is the single source of truth, and the
// Orchestrator chat mode is told to consult it.
//
// Usage:
//   node scripts/agent-handoff.mjs               # print the graph
//   node scripts/agent-handoff.mjs <from> <to>   # validate one handoff

// from -> [allowed next agents]
const GRAPH = {
  orchestrator: ["planner", "architect", "implementer", "tester", "reviewer",
                 "security-auditor", "release-manager", "docs-writer", "debugger"],
  planner: ["architect", "implementer"],
  architect: ["implementer", "security-auditor"],
  implementer: ["tester", "architect"],
  tester: ["reviewer", "debugger"],
  reviewer: ["implementer", "security-auditor", "release-manager"],
  "security-auditor": ["implementer", "release-manager"],
  "release-manager": ["docs-writer", "orchestrator"],
  "docs-writer": ["reviewer", "release-manager"],
  debugger: ["implementer", "tester"],
};

const [from, to] = process.argv.slice(2);

if (!from) {
  console.log("SDLC agent handoff graph\n");
  for (const [agent, nexts] of Object.entries(GRAPH)) {
    console.log(`  ${agent.padEnd(18)} -> ${nexts.join(", ")}`);
  }
  console.log("\nValidate a handoff:  node scripts/agent-handoff.mjs <from> <to>");
  process.exit(0);
}

if (!to) {
  console.error("Provide both <from> and <to>, or no arguments to print the graph.");
  process.exit(2);
}

if (!(from in GRAPH)) {
  console.error(`Unknown agent: "${from}". Known: ${Object.keys(GRAPH).join(", ")}`);
  process.exit(1);
}

if (GRAPH[from].includes(to)) {
  console.log(`OK: "${from}" -> "${to}" is a valid handoff.`);
  process.exit(0);
}

console.error(
  `INVALID: "${from}" does not hand off to "${to}".\n` +
    `"${from}" may hand off to: ${GRAPH[from].join(", ")}.\n` +
    `Route through "orchestrator" if you need a different path.`,
);
process.exit(1);
