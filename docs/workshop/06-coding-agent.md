# Lab 06 — The Copilot coding agent

**Goal:** understand how the asynchronous GitHub Copilot **coding agent**
differs from Copilot Chat, and how this repo configures it.

## Chat vs. coding agent

| | Copilot Chat | Copilot coding agent |
|---|---|---|
| Where | Your editor | GitHub, in the background |
| Trigger | You, interactively | Assign an issue / PR to Copilot |
| Output | Suggestions in your session | A pull request |
| Reads | `copilot-instructions.md`, modes, prompts | `AGENTS.md` + `copilot-instructions.md` |
| Environment | Your machine | A GitHub Actions runner |

The coding agent works unattended, so its guardrails must be written down — it
cannot ask you mid-task.

## How this repo configures it

1. **`AGENTS.md`** — the agent contract. Setup commands, golden rules,
   validation gates, PR conventions, safety boundaries. The coding agent reads
   this automatically. It is the superset of `copilot-instructions.md`.
2. **`.github/workflows/copilot-setup-steps.yml`** — runs *before* the agent
   starts, so its runner has Node, Python, and dependencies ready. The job
   **must** be named `copilot-setup-steps`.
3. **`.vscode/mcp.json`** — example MCP servers that extend the agent's tools.

## Steps (read-along — needs a GitHub repo with Copilot enabled)

1. Read `AGENTS.md` top to bottom. Every rule there exists because the agent
   cannot ask for clarification — ambiguity becomes a bad PR.
2. Read `.github/workflows/copilot-setup-steps.yml`. Note the job name and that
   it installs both language stacks.
3. On GitHub, you would assign an issue to Copilot. It would: read `AGENTS.md`,
   run the setup workflow, make the change on a branch, run the validation
   gates, and open a PR using `.github/PULL_REQUEST_TEMPLATE.md`.
4. The PR then flows back into the **interactive** team — `reviewer` and
   `security-auditor` modes review it.

## Exercise

Open an issue using `.github/ISSUE_TEMPLATE/feature_request.yml`. Write it as
if the coding agent will pick it up: precise problem statement, explicit
out-of-scope list. Ask yourself — *could an agent act on this with no
follow-up questions?* If not, tighten it.

## Checkpoint

- You can explain why `AGENTS.md` is more defensive than `copilot-instructions.md`.
- You know why the setup workflow's job name is fixed.
- You can write an issue precise enough for an unattended agent.

That completes the workshop. Back to the [overview](00-overview.md).
