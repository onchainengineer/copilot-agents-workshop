# Workshop quiz — question bank

The question source for the **Quizmaster** agent
(`.github/chatmodes/quizmaster.chatmode.md`).

## How to play

In Copilot Chat, select the **quizmaster** mode (or run `/quiz`). The
Quizmaster reads this file, asks questions one at a time, and you answer
directly in chat.

**Answering is forgiving** — reply with the letter (`B`, `b`, or `B)`) *or*
the option text, in any capitalisation. Typos and partial answers are accepted
where the intent is clear.

Thirty questions, five categories, three difficulties (Easy 10 pts /
Medium 20 / Hard 30). Questions are **conceptual** — they test transferable
GitHub Copilot and engineering knowledge, not facts about this specific repo.
The `> Answer` / `> Why` lines are for the Quizmaster only; it hides them until
you have answered.

---

## Instructions

### I1 · Instructions · Easy

Which file holds GitHub Copilot's always-on, repo-wide custom instructions?

- A. `.github/copilot-instructions.md`
- B. `.vscode/settings.json`
- C. `README.md`
- D. `.github/workflows/ci.yml`

> **Answer:** A — `.github/copilot-instructions.md`
> **Why:** It is the one file Copilot loads into every request in the repo. The others configure the editor, document the project, or run CI.

### I2 · Instructions · Easy

A good repo-wide custom-instructions file is…

- A. as long and exhaustive as possible
- B. short, stable, and universally true for the repo
- C. a copy of the README
- D. different for every developer

> **Answer:** B — short, stable, and universally true
> **Why:** It is loaded into *every* request, so bloat crowds out the user's actual code. Anything language- or path-specific belongs elsewhere.

### I3 · Instructions · Medium

What does the `applyTo` frontmatter key do in an instruction file?

- A. Picks the AI model
- B. Sets the file's priority
- C. Scopes the instructions to files matching a glob pattern
- D. Enables the file in CI

> **Answer:** C — scopes the instructions to a glob
> **Why:** `applyTo: 'src/**/*.ts'` means the instructions apply only when a matching file is in context.

### I4 · Instructions · Medium

A rule that should apply only to Python files belongs in…

- A. A path-scoped instructions file with an `applyTo` glob for Python
- B. The repo-wide `copilot-instructions.md`
- C. A prompt file
- D. A commit message

> **Answer:** A — a path-scoped instructions file
> **Why:** Language- or path-specific rules go in `instructions/` with an `applyTo` glob, so they only load when relevant.

### I5 · Instructions · Medium

Path-scoped instructions take effect when…

- A. The editor launches
- B. CI passes
- C. You open the command palette
- D. A file matching their `applyTo` glob is in context

> **Answer:** D — a matching file is in context
> **Why:** Unlike the always-on repo-wide file, path-scoped instructions activate only for files their glob matches.

### I6 · Instructions · Hard

How should a path-scoped instruction relate to the repo-wide one?

- A. Fully replace it
- B. Refine it, and never contradict it
- C. Ignore it
- D. Duplicate it word for word

> **Answer:** B — refine, never contradict
> **Why:** The layers are concentric. More specific layers add detail; they must stay consistent with the broader rules above them.

---

## Chat Modes & Prompts

### C1 · Chat Modes · Easy

A custom chat mode is best described as…

- A. A git branch
- B. A keyboard shortcut
- C. A saved persona — a system prompt plus an allowed tool set
- D. A CI pipeline

> **Answer:** C — a saved persona with a tool set
> **Why:** A chat mode packages a role, instructions, and the tools that role may use, selectable from the chat mode dropdown.

### C2 · Chat Modes · Easy

How do you invoke a prompt file in Copilot Chat?

- A. Type it as a `/slash` command
- B. It runs automatically on every message
- C. Mention it with `@`
- D. Add it to `.gitignore`

> **Answer:** A — as a `/slash` command
> **Why:** A file `new-feature.prompt.md` becomes the `/new-feature` command in the chat picker.

### C3 · Chat Modes · Medium

A chat mode's `tools` list controls…

- A. The editor colour theme
- B. Which tools and actions the mode is allowed to use
- C. The commit message format
- D. The file's location on disk

> **Answer:** B — the mode's allowed tools
> **Why:** The tool set *is* the capability boundary. A review-only mode omits file-editing tools, so it cannot change code.

### C4 · Chat Modes · Medium

In a prompt file, what does `${input:name:hint}` do?

- A. Imports another file
- B. Defines a variable in code
- C. Asks the user to supply a value when the prompt runs
- D. Sets the AI model

> **Answer:** C — collects a value from the user
> **Why:** Placeholders make a prompt file reusable and parameterised at run time.

### C5 · Chat Modes · Medium

A chat mode is the better choice over a prompt file when you want…

- A. A one-shot, throwaway task
- B. A standing persona you switch into and converse with
- C. To edit a single line
- D. To reformat a file

> **Answer:** B — a standing persona
> **Why:** Chat modes are personas you work *in*; prompt files are one-shot parameterised tasks you *run*.

### C6 · Chat Modes · Hard

A prompt file can be pinned to run inside a specific persona using which frontmatter key?

- A. `applyTo`
- B. `tools`
- C. `persona`
- D. `mode`

> **Answer:** D — `mode`
> **Why:** Setting `mode:` in a prompt file's frontmatter makes the prompt run in that chat mode automatically.

---

## Skills

### K1 · Skills · Easy

A skill is defined by a file named…

- A. `skill.json`
- B. `SKILL.md`
- C. `AGENTS.md`
- D. `index.md`

> **Answer:** B — `SKILL.md`
> **Why:** Each skill is a directory containing a `SKILL.md` with frontmatter and a procedure.

### K2 · Skills · Easy

Which two frontmatter keys does a `SKILL.md` require?

- A. `title` and `author`
- B. `tools` and `model`
- C. `name` and `description`
- D. `applyTo` and `scope`

> **Answer:** C — `name` and `description`
> **Why:** `name` identifies the skill; `description` tells the agent when to use it.

### K3 · Skills · Medium

A skill's `description` field matters most because…

- A. It sets a file-size limit
- B. It is the trigger text an agent matches a task against
- C. It is shown in the README
- D. It names the author

> **Answer:** B — it is the trigger
> **Why:** The agent scans short skill descriptions and loads a skill's full body only when a task matches. A vague description means the skill never fires.

### K4 · Skills · Medium

How does a skill differ from an instruction file?

- A. Skills are always on; instructions load on demand
- B. They are identical
- C. Instructions are always on; a skill loads on demand when a task matches it
- D. Skills only run in CI

> **Answer:** C — instructions always on, skills on demand
> **Why:** That is the point of a skill: package a procedure that is only relevant to some tasks, so it costs nothing until needed.

### K5 · Skills · Medium

Long reference material that supports a skill should be…

- A. Pasted into the repo-wide instructions
- B. Kept in separate files that the `SKILL.md` links to
- C. Deleted
- D. Put in a commit message

> **Answer:** B — in linked files
> **Why:** Keep `SKILL.md` short; move worked examples and long detail into sibling files it references.

### K6 · Skills · Hard

Why is it best to keep `SKILL.md` itself short?

- A. GitHub rejects long files
- B. Shorter files execute faster
- C. Agents read only short descriptions until a skill matches, so loading detail only when needed keeps context cost low
- D. It has no effect

> **Answer:** C — to keep context cost low
> **Why:** Detail loaded eagerly bloats context for every task; loaded lazily, it costs nothing until the skill is actually used.

---

## Coding Agent & Automation

### G1 · Coding Agent · Easy

An asynchronous AI coding agent typically delivers its finished work as…

- A. A chat message
- B. A pull request
- C. An email
- D. A console log

> **Answer:** B — a pull request
> **Why:** The agent works in the background on a branch and opens a PR for humans to review.

### G2 · Coding Agent · Easy

Which file is the cross-tool contract that an automated coding agent reads?

- A. `LICENSE`
- B. `.gitignore`
- C. `AGENTS.md`
- D. `package.json`

> **Answer:** C — `AGENTS.md`
> **Why:** `AGENTS.md` is a tool-neutral convention describing setup, conventions, and guardrails for automated agents.

### G3 · Coding Agent · Medium

How does an asynchronous coding agent differ from interactive chat assistance?

- A. It is simply slower to type
- B. It runs unattended in the background and opens a PR, rather than giving live suggestions
- C. It cannot read code
- D. It only works offline

> **Answer:** B — it runs unattended and produces a PR
> **Why:** Chat is interactive and in-editor; the coding agent is autonomous and asynchronous.

### G4 · Coding Agent · Medium

Why must an automated agent's guardrails be written down explicitly?

- A. Purely for legal reasons
- B. It works unattended and cannot ask for clarification mid-task
- C. To make the repository larger
- D. They do not need to be

> **Answer:** B — it cannot ask mid-task
> **Why:** An unattended agent turns ambiguity into a bad result, so rules and boundaries must be explicit up front.

### G5 · Coding Agent · Hard

What does MCP (Model Context Protocol) provide to an agent?

- A. A faster model
- B. A code formatter
- C. A standard way to connect extra tools and data sources
- D. A license key

> **Answer:** C — a standard way to connect tools/data
> **Why:** MCP servers expose tools (files, APIs, databases) that an agent can call through one common protocol.

### G6 · Coding Agent · Hard

An automated agent's environment — runtimes and dependencies — is best prepared by…

- A. Guessing at run time
- B. A setup step or workflow that runs before the agent starts work
- C. The developer's laptop
- D. The README

> **Answer:** B — a setup step that runs first
> **Why:** Preparing the environment beforehand means the agent starts with dependencies installed and tools available.

---

## Engineering Practice

### P1 · Practice · Easy

The Conventional Commits subject format is…

- A. `description (type)`
- B. `type(optional scope): description`
- C. `[TICKET] description`
- D. Free-form prose

> **Answer:** B — `type(optional scope): description`
> **Why:** For example `feat(api): add pagination` — a machine-readable type, an optional scope, then the description.

### P2 · Practice · Easy

A commit typed `feat:` implies which Semantic Versioning bump?

- A. Major
- B. Minor
- C. Patch
- D. None

> **Answer:** B — minor
> **Why:** `feat:` adds a capability → minor. `fix:` → patch. A breaking change → major.

### P3 · Practice · Medium

A breaking change in Conventional Commits is signalled by…

- A. Writing the message in capitals
- B. A special branch name
- C. A `!` after the type/scope plus a `BREAKING CHANGE:` footer
- D. A very long description

> **Answer:** C — `!` plus a `BREAKING CHANGE:` footer
> **Why:** e.g. `feat(api)!: drop v1 endpoints` with a `BREAKING CHANGE:` footer — it forces a major version bump.

### P4 · Practice · Medium

An Architecture Decision Record (ADR) captures…

- A. The full source code
- B. A significant technical decision, its context, and its consequences
- C. The contributor list
- D. The test results

> **Answer:** B — a decision, its context, and consequences
> **Why:** An ADR records *why* a choice was made so future readers understand the trade-off — including the negative consequences.

### P5 · Practice · Medium

Why pair an LLM with deterministic scripts for tasks like exact counting or schema validation?

- A. Scripts look more professional
- B. LLMs are unreliable at exact, deterministic work — a script gives a dependable result
- C. GitHub requires it
- D. It makes the model faster

> **Answer:** B — LLMs are unreliable at exact work
> **Why:** Counting, byte-diffing, and field-by-field validation should be delegated to deterministic tools, not estimated by a model.

### P6 · Practice · Hard

In STRIDE threat modeling, what does the "E" stand for?

- A. Encryption
- B. Exposure
- C. Exploitation
- D. Elevation of privilege

> **Answer:** D — Elevation of privilege
> **Why:** STRIDE = Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.
