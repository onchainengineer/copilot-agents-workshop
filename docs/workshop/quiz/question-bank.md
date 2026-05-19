# Workshop quiz — question bank

The question source for the **Quizmaster** agent
(`.github/chatmodes/quizmaster.chatmode.md`).

## How to play

In Copilot Chat, either select **quizmaster** from the mode dropdown, or run
the `/quiz` prompt. The Quizmaster reads this file, asks questions one at a
time, and you answer directly in chat. It scores you and reveals a rank.

Thirty questions, five categories, three difficulties (Easy 10 pts /
Medium 20 / Hard 30). Each question shows four options; the `> Answer` /
`> Why` lines are for the Quizmaster only — it hides them until you answer.

---

## Foundations

### F1 · Foundations · Easy

Which file does GitHub Copilot load into the context of **every** request in a repo?

- A. `.github/chatmodes/orchestrator.chatmode.md`
- B. `.github/copilot-instructions.md`
- C. `AGENTS.md`
- D. `.vscode/settings.json`

> **Answer:** B — `.github/copilot-instructions.md`
> **Why:** It is the only always-on, repo-wide instruction file. Chat modes are opt-in, `AGENTS.md` targets the async coding agent, and `settings.json` only wires the editor.

### F2 · Foundations · Easy

What filename suffix marks a custom chat mode?

- A. `.agent.md`
- B. `.mode.json`
- C. `.chatmode.md`
- D. `.copilot.md`

> **Answer:** C — `.chatmode.md`
> **Why:** Files like `orchestrator.chatmode.md` in `.github/chatmodes/` appear in the Copilot Chat mode dropdown.

### F3 · Foundations · Medium

Which frontmatter key restricts an instruction file to certain paths?

- A. `scope`
- B. `applyTo`
- C. `paths`
- D. `glob`

> **Answer:** B — `applyTo`
> **Why:** `applyTo: 'src/ts/**/*.ts'` tells Copilot to apply that instruction file only when a matching file is in context.

### F4 · Foundations · Medium

How do you invoke a prompt file inside Copilot Chat?

- A. Mention it with `@`
- B. It runs automatically on every message
- C. Type it as a `/slash` command
- D. Paste its contents manually

> **Answer:** C — type it as a `/slash` command
> **Why:** A file `new-feature.prompt.md` becomes the `/new-feature` command in the chat picker.

### F5 · Foundations · Medium

Which two frontmatter keys are required in a `SKILL.md`?

- A. `title` and `body`
- B. `name` and `description`
- C. `tools` and `model`
- D. `applyTo` and `scope`

> **Answer:** B — `name` and `description`
> **Why:** `scripts/validate-customizations.mjs` fails any skill missing either key.

### F6 · Foundations · Hard

A skill's `description` field matters most because…

- A. it is shown in the repo README
- B. it sets the skill's file size budget
- C. it is the trigger text the agent matches a task against
- D. it picks the model the skill runs on

> **Answer:** C — it is the trigger the agent matches against
> **Why:** The agent reads only short skill descriptions until a task matches one, then loads that skill's full body. A vague description means the skill never fires.

---

## The Agent Team

### A1 · Agents · Easy

Which agent should you start with for work that spans multiple SDLC phases?

- A. Implementer
- B. Orchestrator
- C. Reviewer
- D. Planner

> **Answer:** B — Orchestrator
> **Why:** The Orchestrator classifies the request, builds a routing plan, and manages handoffs. It never does the specialist work itself.

### A2 · Agents · Easy

Which agent turns a vague request into requirements and acceptance criteria?

- A. Architect
- B. Planner
- C. Docs Writer
- D. Tester

> **Answer:** B — Planner
> **Why:** The Planner produces problem statement, user stories, and falsifiable acceptance criteria — and writes no code.

### A3 · Agents · Medium

Which two agents are **read-only** — they review but never edit files?

- A. Implementer and Tester
- B. Planner and Architect
- C. Reviewer and Security Auditor
- D. Debugger and Release Manager

> **Answer:** C — Reviewer and Security Auditor
> **Why:** Their `tools` arrays omit `editFiles`. They produce findings; the Implementer applies the fixes.

### A4 · Agents · Medium

Which agent owns reproduction and root-cause analysis of a bug?

- A. Tester
- B. Reviewer
- C. Debugger
- D. Implementer

> **Answer:** C — Debugger
> **Why:** The Debugger reproduces, localizes, confirms the root cause with evidence, and proposes a minimal fix plus a regression test.

### A5 · Agents · Medium

After the Planner, which agent takes over for a non-trivial technical decision?

- A. Architect
- B. Implementer
- C. Release Manager
- D. Orchestrator

> **Answer:** A — Architect
> **Why:** The Architect weighs trade-offs, sketches interfaces, and records the decision in an ADR before any code is written.

### A6 · Agents · Hard

What enforces that an Orchestrator handoff (e.g. Planner → Release Manager) is legal?

- A. `copilot-instructions.md`
- B. `scripts/agent-handoff.mjs`
- C. the CI workflow
- D. nothing — handoffs are freeform

> **Answer:** B — `scripts/agent-handoff.mjs`
> **Why:** It holds the handoff graph as the single source of truth. `Planner → Release Manager` is rejected; the Planner may only hand to Architect or Implementer.

---

## Git & Checkpoints

### G1 · Git · Easy

Which branch is the workshop's starting point?

- A. `main`
- B. `checkpoint-06-final`
- C. `checkpoint-01-boilerplate`
- D. `develop`

> **Answer:** C — `checkpoint-01-boilerplate`
> **Why:** It holds only the project skeleton — no Copilot config. Participants build the rest lab by lab.

### G2 · Git · Easy

Which checkpoint does `main` point at?

- A. `checkpoint-01-boilerplate`
- B. `checkpoint-03-chatmodes`
- C. `checkpoint-06-final`
- D. none — `main` is separate

> **Answer:** C — `checkpoint-06-final`
> **Why:** `main` is the finished reference repo, which is exactly the last checkpoint.

### G3 · Git · Medium

You fell behind during a lab. How do you instantly catch up to the group?

- A. Delete your repo and re-clone
- B. `git checkout` the checkpoint branch for the current lab
- C. Ask the instructor to email you the files
- D. `git merge main`

> **Answer:** B — check out the relevant checkpoint branch
> **Why:** Each checkpoint is a complete, known-good repo state. Checking it out puts you exactly where everyone else is.

### G4 · Git · Medium

Why should you never commit directly onto a `checkpoint-*` branch?

- A. Git forbids it
- B. They are read-only references everyone syncs to — keep them pristine
- C. It would trigger CI
- D. The branch would be deleted

> **Answer:** B — they are shared read-only references
> **Why:** Always work on your own branch (`git checkout -b my-work`). If checkpoints stay clean, anyone can sync to them at any time.

### G5 · Git · Medium

Technically, what *is* a git branch?

- A. A full copy of the repository
- B. A movable pointer to a single commit
- C. A compressed archive of files
- D. A remote server

> **Answer:** B — a movable pointer to a commit
> **Why:** That is why creating six checkpoint branches is cheap: each is just a name pointing at one commit in the history.

### G6 · Git · Hard

Which command shows how your attempt at a lab differs from the reference solution?

- A. `git status`
- B. `git log checkpoint-03-chatmodes`
- C. `git diff checkpoint-03-chatmodes -- .github/`
- D. `git branch -a`

> **Answer:** C — `git diff checkpoint-03-chatmodes -- .github/`
> **Why:** Diffing your branch against the next checkpoint shows exactly what the official lab output adds — so checkpoints double as an answer key.

---

## SDLC & Process

### S1 · SDLC · Easy

Which commit-message convention does this repo enforce?

- A. Gitmoji
- B. Conventional Commits
- C. free-form messages
- D. Jira ticket IDs only

> **Answer:** B — Conventional Commits
> **Why:** `scripts/check-conventional-commits.sh` and CI validate every commit subject against the `type(scope): description` grammar.

### S2 · SDLC · Easy

A commit typed `feat:` implies which Semantic Versioning bump?

- A. major
- B. minor
- C. patch
- D. none

> **Answer:** B — minor
> **Why:** `feat:` adds a capability → minor. `fix:` → patch. A breaking change → major.

### S3 · SDLC · Medium

Why does the repo ship deterministic scripts in `scripts/`?

- A. To replace CI entirely
- B. Because LLMs are unreliable at exact counting, schema checks, and diffing
- C. To make the repo look bigger
- D. GitHub requires them

> **Answer:** B — LLMs are unreliable at exact work; scripts are not
> **Why:** Agents are told to *call* the scripts for token budgeting, frontmatter validation, coverage math, and commit linting instead of doing it by hand.

### S4 · SDLC · Medium

What must be true before the Release Manager ships a change?

- A. The Orchestrator approves it
- B. All validation gates pass
- C. It is a Friday
- D. The PR has 100 lines or fewer

> **Answer:** B — all validation gates pass
> **Why:** The Release Manager never ships around a red gate, and never weakens a gate to make a release pass.

### S5 · SDLC · Hard

How is a breaking change marked in a Conventional Commit?

- A. Write `BREAKING` in capitals anywhere
- B. A `!` after the type/scope, plus a `BREAKING CHANGE:` footer
- C. Tag the commit `v2`
- D. Use the `break:` type

> **Answer:** B — `!` after type/scope and a `BREAKING CHANGE:` footer
> **Why:** For example `feat(py)!: drop Python 3.10` with a `BREAKING CHANGE:` footer — it forces a major version bump.

### S6 · SDLC · Hard

In the STRIDE threat-model skill, what does the **E** stand for?

- A. Encryption
- B. Exposure
- C. Elevation of privilege
- D. Exploitation

> **Answer:** C — Elevation of privilege
> **Why:** STRIDE = Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.

---

## Deep Cuts

### D1 · Deep Cuts · Hard

What is the key difference between `AGENTS.md` and `.github/copilot-instructions.md`?

- A. They are identical; one is a backup
- B. `AGENTS.md` is the contract for the async coding agent; `copilot-instructions.md` is for interactive chat
- C. `AGENTS.md` is only for Python
- D. `copilot-instructions.md` is deprecated

> **Answer:** B — `AGENTS.md` targets the async coding agent
> **Why:** The coding agent runs unattended, so `AGENTS.md` is the more defensive superset — setup commands, gates, safety boundaries. `copilot-instructions.md` is the always-on context for chat.

### D2 · Deep Cuts · Hard

The Copilot coding agent's setup workflow job must be named exactly what?

- A. `setup`
- B. `build`
- C. `copilot-setup-steps`
- D. `agent-init`

> **Answer:** C — `copilot-setup-steps`
> **Why:** The coding agent looks for that exact job name to prepare its runner before it starts work.

### D3 · Deep Cuts · Medium

The `db-migration` skill teaches which pattern for safe schema changes?

- A. Drop-and-recreate
- B. Expand / contract
- C. Big-bang migration
- D. Snapshot / restore

> **Answer:** B — expand / contract
> **Why:** Add the new structure (expand), backfill and switch over, then remove the old structure (contract) — never a breaking change in one step.

### D4 · Deep Cuts · Medium

Why does the `scripts/` folder live at the repo root and not inside `.github/`?

- A. GitHub bans scripts in `.github/`
- B. `.github/` is only for GitHub-recognized metadata; scripts are ordinary tooling used by CI, humans, and agents
- C. Scripts run faster from the root
- D. It is a mistake in this repo

> **Answer:** B — `.github/` is only for platform-recognized metadata
> **Why:** Putting `scripts/` under `.github/` activates zero features and is misleading. It is general dev tooling, so it belongs at the root.

### D5 · Deep Cuts · Medium

What does a chat mode's `tools` array actually do?

- A. Lists the files the mode can read
- B. Defines the boundary of what the agent is allowed to do
- C. Picks the AI model
- D. Nothing — it is documentation only

> **Answer:** B — it defines the agent's capability boundary
> **Why:** The Planner has no `editFiles`, so it cannot write code; the Implementer does. The tool set *is* the guardrail.

### D6 · Deep Cuts · Hard

Concentric scopes: which customization layer is the **most specific** / narrowest?

- A. `copilot-instructions.md`
- B. path-scoped `instructions/`
- C. chat modes
- D. skills (matched per task)

> **Answer:** D — skills, matched per task
> **Why:** The scopes nest: repo-wide instructions → path instructions → chat mode (per conversation) → prompt (per message) → skill (per matched task). Lower layers refine, never contradict, the ones above.
