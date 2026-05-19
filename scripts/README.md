# Deterministic scripts

These scripts exist because **large language models are unreliable at tasks
that demand exactness** — counting tokens, validating a schema field-by-field,
computing a coverage percentage, byte-diffing a file. The agents in this repo
are instructed (via `copilot-instructions.md` and `AGENTS.md`) to *call* these
tools rather than attempt the work themselves.

This is a core workshop lesson: **give the model an escape hatch to determinism**.

| Script | Does | Why a script and not the model |
|---|---|---|
| `validate-customizations.mjs` | Checks every `.github/` chatmode, instruction, prompt, and skill file for required frontmatter and structure. | Models hallucinate schema fields and miss files. |
| `context-budget.py` | Reports the size of instruction files and fails if any exceeds the budget. | Models cannot reliably count lines or characters. |
| `coverage-gate.mjs` | Reads a coverage summary and fails below threshold. | Models cannot compute percentages reliably. |
| `check-conventional-commits.sh` | Validates commit messages against the Conventional Commits grammar. | Exact regex matching, not vibes. |
| `agent-handoff.mjs` | Prints the SDLC agent graph and validates a requested handoff is legal. | Deterministic lookup beats recalled-from-memory routing. |

## Usage

```bash
node   scripts/validate-customizations.mjs
python3 scripts/context-budget.py
node   scripts/coverage-gate.mjs
echo "feat(x): do a thing" | bash scripts/check-conventional-commits.sh -
node   scripts/agent-handoff.mjs planner architect
```

Each script exits non-zero on failure so CI can gate on it.
