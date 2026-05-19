# Copilot Agents Workshop

A production-grade reference repository that demonstrates **every customization
surface of GitHub Copilot** wired together into a coordinated **team of agents**
that covers the full software development lifecycle (SDLC).

This is a *workshop* repo. It is intentionally not a single application — the
"product" here is the `.github/` configuration: a set of specialized Copilot
chat modes, instruction files, prompt files, skills, review templates, and
deterministic helper scripts, all orchestrated end to end.

---

## What is in here

| Capability | Location | GitHub Copilot feature |
|---|---|---|
| Repo-wide instructions | [`.github/copilot-instructions.md`](.github/copilot-instructions.md) | Custom instructions |
| Path-scoped instructions | [`.github/instructions/`](.github/instructions/) | `*.instructions.md` with `applyTo` |
| Agent personas | [`.github/chatmodes/`](.github/chatmodes/) | `*.chatmode.md` custom chat modes |
| Reusable prompts | [`.github/prompts/`](.github/prompts/) | `*.prompt.md` prompt files |
| Agent skills | [`.github/skills/`](.github/skills/) | `SKILL.md` Agent Skills |
| Coding agent config | [`AGENTS.md`](AGENTS.md), [`.github/workflows/copilot-setup-steps.yml`](.github/workflows/copilot-setup-steps.yml) | Copilot coding agent |
| Review templates | [`docs/review-templates/`](docs/review-templates/) | Structured review checklists |
| Deterministic scripts | [`scripts/`](scripts/) | Tools for things LLMs are bad at |
| Editor wiring | [`.vscode/`](.vscode/) | VS Code Copilot settings & MCP |

## The agent team

These chat modes form an SDLC pipeline. The **Orchestrator** routes work and
manages handoffs between the specialists.

```
                        ┌──────────────────┐
                        │   Orchestrator   │  routing + handoffs
                        └────────┬─────────┘
        ┌───────────┬───────────┼───────────┬───────────┬───────────┐
        ▼           ▼           ▼           ▼           ▼           ▼
   ┌─────────┐ ┌─────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐
   │ Planner │ │Architect│ │Implementer│ │ Tester │ │ Reviewer │ │ Security │
   └─────────┘ └─────────┘ └──────────┘ └────────┘ └──────────┘ └──────────┘
        │           │           │           │           │           │
        └───────────┴─────┬─────┴───────────┴───────────┴───────────┘
                          ▼
              ┌────────────────────┐   ┌────────────┐
              │  Release Manager   │   │  Debugger  │
              └────────────────────┘   └────────────┘
                          │
                  ┌──────────────┐
                  │  Docs Writer │
                  └──────────────┘
```

See [`docs/sdlc-agent-map.md`](docs/sdlc-agent-map.md) for the SDLC-phase
to agent mapping.

## Quick start

1. Open this repo in VS Code with the GitHub Copilot extension installed.
2. Open the Copilot Chat panel and click the **mode dropdown** — every file in
   `.github/chatmodes/` appears as a selectable mode.
3. Start with **Orchestrator** mode and describe a piece of work
   ("add rate limiting to the orders API"). It will route you to the right
   specialist and tell you how to hand off.
4. Try a prompt file: type `/new-feature` in chat.
5. Run the workshop labs in [`docs/workshop/`](docs/workshop/).

## Workshop checkpoints

The repo is scaffolded as **checkpoint branches** — one per lab. Start at the
boilerplate and build up; if you fall behind, check out a later checkpoint to
rejoin the group instantly.

```bash
git checkout checkpoint-01-boilerplate   # start here
git checkout -b my-work                  # your own working branch
```

| Branch | Adds |
|---|---|
| `checkpoint-01-boilerplate` | Skeleton: `src/`, `docs/`, `scripts/`. No Copilot config. |
| `checkpoint-02-instructions` | `copilot-instructions.md` + `instructions/` |
| `checkpoint-03-chatmodes` | the ten-agent `chatmodes/` |
| `checkpoint-04-prompts` | `prompts/` |
| `checkpoint-05-skills` | `skills/` |
| `checkpoint-06-final` | `AGENTS.md`, workflows, repo metadata — the finished state (`main`) |

Full guide: [`docs/workshop/checkpoints.md`](docs/workshop/checkpoints.md).

## Workshop labs

| Lab | Topic |
|---|---|
| [00 — Overview](docs/workshop/00-overview.md) | The customization surfaces |
| [01 — Instructions](docs/workshop/01-instructions.md) | Repo-wide & path-scoped instructions |
| [02 — Chat modes](docs/workshop/02-chatmodes.md) | Building agent personas |
| [03 — Prompts](docs/workshop/03-prompts.md) | Reusable prompt files |
| [04 — Skills](docs/workshop/04-skills.md) | Agent Skills (`SKILL.md`) |
| [05 — Orchestration](docs/workshop/05-orchestration.md) | Multi-agent handoffs |
| [06 — Coding agent](docs/workshop/06-coding-agent.md) | The async Copilot coding agent |

## Bonus — workshop quiz

Test what you learned without leaving the editor. Select the **quizmaster**
chat mode (or run `/quiz`) and play an interactive trivia game — you answer
the agent directly in chat and it scores you, tracks your streak, and awards a
rank from *Copilot Apprentice* to *Copilot Grandmaster*.

- 30 questions, 5 categories, 3 difficulties
- Question bank: [`docs/workshop/quiz/question-bank.md`](docs/workshop/quiz/question-bank.md)

```text
/quiz  →  category? Mixed  →  length? Standard (10)
Quizmaster: Question 1 of 10 · Instructions · Easy
Which file holds Copilot's always-on, repo-wide instructions?
  A) copilot-instructions.md   B) settings.json   C) README.md   D) ci.yml
You: a              ← lowercase, "A)", or the option text all count
Quizmaster: 🎉 Correct! +10 · Streak: 1 ...
```

Answers are matched leniently — letter or text, any capitalisation, typos
forgiven — so playing in a plain chat box stays frictionless.

## Repository layout

```
.
├── .github/
│   ├── copilot-instructions.md      # always-on, repo-wide instructions
│   ├── instructions/                # path-scoped instructions (applyTo globs)
│   ├── chatmodes/                   # the agent team (custom chat modes)
│   ├── prompts/                     # reusable slash-command prompts
│   ├── skills/                      # Agent Skills (SKILL.md + resources)
│   ├── workflows/                   # CI + Copilot coding agent environment
│   ├── ISSUE_TEMPLATE/              # structured issue forms
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── CODEOWNERS
│   └── dependabot.yml
├── .vscode/                         # editor wiring for Copilot + MCP
├── docs/
│   ├── workshop/                    # hands-on labs
│   ├── review-templates/            # code/arch/security review checklists
│   └── sdlc-agent-map.md
├── scripts/                         # deterministic helpers (LLM weak spots)
├── src/                             # minimal polyglot stubs (TS + Python)
├── AGENTS.md                        # cross-tool agent contract
└── README.md
```

## Why deterministic scripts?

LLMs are unreliable at exact counting, schema validation, and byte-level
diffing. The [`scripts/`](scripts/) folder contains small deterministic tools
the agents are instructed to *call* instead of doing the work themselves —
token budgeting, frontmatter validation, coverage gating, commit linting.
See [`scripts/README.md`](scripts/README.md).

## License

MIT — see [LICENSE](LICENSE).
