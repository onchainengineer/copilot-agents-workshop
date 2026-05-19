# ADR-0007: Use a token-bucket rate limiter for the orders API

- Status: Accepted
- Date: 2026-05-12
- Deciders: Architect, Security Auditor

## Context

The orders endpoint is unauthenticated for read traffic and has no request
throttling. A single client can exhaust backend capacity. We need a limiter
that is fair under bursty traffic and cheap to evaluate per request.

## Decision

We will implement a token-bucket limiter, keyed by client IP, with a
configurable refill rate and burst size, evaluated in-process before the
handler runs.

## Alternatives considered

- **Fixed-window counter** — simplest, but allows a 2x burst at window edges
  and is unfair to clients arriving mid-window. Rejected for the edge burst.
- **Leaky-bucket queue** — smooths output well but adds latency and a queue to
  manage. Rejected as heavier than the problem needs.
- **Gateway-level limiting** — correct long-term home, but no gateway exists
  yet. Deferred; this ADR is explicitly an in-process interim measure.

## Consequences

- Positive: bounded backend load; burst tolerance tunable per environment.
- Negative: per-instance state — limits are not shared across replicas, so the
  effective limit scales with instance count. Documented as a known limitation.
- New constraint: deployment scaling now affects the effective rate limit;
  this must be revisited when a shared store or gateway is introduced.
