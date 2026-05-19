---
name: threat-model
description: Produce a STRIDE threat model for a design or feature. Use when assessing the security of a system design before implementation.
---

# Threat modeling (STRIDE)

A procedure for systematically finding security threats in a design before any
code is written.

## Steps

1. **Draw the system** — list the components, the data stores, and the
   **trust boundaries** between them (where data crosses from less- to
   more-trusted, or vice versa).
2. **Identify entry points** — every place external input enters: endpoints,
   queues, file uploads, webhooks, CLI args, env vars.
3. **Enumerate threats with STRIDE** — for each entry point and data flow, ask
   each category below.
4. **Rate** each threat: likelihood × impact → Critical / High / Medium / Low.
5. **Mitigate** — name a concrete control for every High and Critical. Accept,
   transfer, or document the rest.

## STRIDE categories

| Letter | Threat | Asks | Typical control |
|---|---|---|---|
| **S** | Spoofing | Can an actor fake an identity? | Authentication |
| **T** | Tampering | Can data be modified in transit/at rest? | Integrity checks, signing |
| **R** | Repudiation | Can an actor deny an action? | Audit logging |
| **I** | Information disclosure | Can data leak to the wrong party? | Encryption, access control |
| **D** | Denial of service | Can the system be exhausted? | Rate limiting, quotas |
| **E** | Elevation of privilege | Can an actor gain unintended rights? | Authorization checks |

## Output

A table: `entry point | STRIDE category | threat scenario | rating | mitigation`.
Plus a short list of the residual risks being knowingly accepted.

## Rules

- Threats are concrete scenarios, not categories — "an unauthenticated user
  replays a captured order request", not "tampering possible".
- Every Critical/High threat must have a named mitigation or an explicit,
  signed-off acceptance.
- Trust boundaries are where most real threats live — spend time there.

## Why a skill

STRIDE is a checklist discipline. Without a fixed procedure, security reviews
drift to whatever the reviewer thought of first. This skill enforces full
coverage.
