---
description: 'Conventions for TypeScript source in src/ts'
applyTo: 'src/ts/**/*.ts'
---

# TypeScript instructions

These rules apply only to TypeScript files. They extend, and never contradict,
the repo-wide `.github/copilot-instructions.md`.

## Language

- `strict` mode is on. Never use `any`; use `unknown` plus a narrowing guard.
- Prefer `type` aliases for unions and `interface` for object shapes.
- No non-null assertions (`!`). Handle the `undefined` case explicitly.
- Use `readonly` for data that should not mutate after construction.

## Modules & style

- ESM only. Use `import`/`export`, never `require`.
- Named exports only — no default exports.
- One concern per file. Co-locate types with the code that owns them.

## Errors

- Throw `Error` subclasses, never strings.
- Validate external input at the boundary; trust internal calls.
- Functions that can fail predictably return a discriminated result
  (`{ ok: true, value }` / `{ ok: false, error }`) rather than throwing.

## Testing

- Vitest. Test files end in `.test.ts` and live in `src/ts/test/`.
- Cover the happy path and at least one failure path per exported function.

## Async

- `async/await` only — no raw `.then()` chains.
- Never leave a floating promise; `await` it or explicitly `void` it.
