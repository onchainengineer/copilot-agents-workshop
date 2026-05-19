# SDLC agent map

How the agent team (the chat modes in `.github/chatmodes/`) maps onto the
software development lifecycle, and the legal handoffs between them.

## Phase → agent

| # | SDLC phase | Agent | Primary deliverable |
|---|---|---|---|
| 1 | Plan | `planner` | Requirements + acceptance criteria |
| 2 | Design | `architect` | Design doc + ADR |
| 3 | Build | `implementer` | Production code |
| 4 | Test | `tester` | Test suite + coverage |
| 5 | Review | `reviewer` | Structured review findings |
| 6 | Secure | `security-auditor` | Threat model + security findings |
| 7 | Release | `release-manager` | Version, changelog, release notes |
| 8 | Operate | `debugger` | Root-cause analysis + fix proposal |
| 9 | Document | `docs-writer` | User & developer docs |
| — | Coordinate | `orchestrator` | Routing plan + handoff tracking |

## Handoff graph

The arrows below are the *legal* handoffs. They are enforced by
`scripts/agent-handoff.mjs` — run it to validate a routing decision.

```
orchestrator ──> (any agent)

planner ─────────> architect ───> implementer ───> tester ───> reviewer
                       │              ▲   │                       │
                       └─> security-auditor                       │
                                      │   └──────────────┐        │
reviewer ──> implementer              │                  ▼        ▼
reviewer ──> security-auditor         │             debugger   release-manager
reviewer ──> release-manager          │                │            │
security-auditor ──> implementer      └────────────────┘            ▼
security-auditor ──> release-manager                          docs-writer
debugger ──> implementer | tester                                   │
docs-writer ──> reviewer | release-manager                          ▼
release-manager ──> docs-writer | orchestrator                 orchestrator
```

## Typical flows

**New feature**
```
orchestrator → planner → architect → implementer → tester → reviewer
            → security-auditor → docs-writer → release-manager
```

**Bug fix**
```
orchestrator → debugger → implementer → tester → reviewer → release-manager
```

**Security question**
```
orchestrator → security-auditor → (implementer to remediate) → security-auditor
```

**Docs-only change**
```
orchestrator → docs-writer → reviewer → release-manager
```

## Rules of engagement

1. The **Orchestrator** owns routing. When in doubt, return to it.
2. An agent never silently does another agent's job. If the Implementer finds
   the design is wrong, it routes back to the Architect.
3. Acceptance criteria from the Planner are the contract — they travel with the
   work through every phase unchanged.
4. The deterministic gates (`scripts/`) must pass before the Release Manager
   ships. No exceptions.
