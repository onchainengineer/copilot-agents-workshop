---
description: 'How tests must be written, any language'
applyTo: '**/test/**,**/tests/**,**/*.test.ts,**/test_*.py'
---

# Testing instructions

Applies to all test files regardless of language.

## Principles

- **Test behavior, not implementation.** Assert on observable outcomes, not
  private internals.
- **One reason to fail per test.** A test name should describe the scenario:
  `returns_error_when_quantity_is_negative`.
- **Arrange–Act–Assert.** Separate the three phases with blank lines.
- **Deterministic.** No real network, no real clock, no random without a seed.
  Inject these as dependencies.

## Coverage expectations

- Every exported/public function: at least one happy-path and one failure-path
  test.
- Bug fixes ship with a regression test that fails before the fix.
- The coverage gate is enforced by `node scripts/coverage-gate.mjs`. Do not
  lower the threshold to pass — add tests.

## What not to do

- Do not mock the unit under test.
- Do not assert on log output as a proxy for behavior.
- Do not write tests that pass regardless of the code (tautological assertions).
