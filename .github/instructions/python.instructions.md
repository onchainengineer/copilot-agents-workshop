---
description: 'Conventions for Python source in src/py'
applyTo: 'src/py/**/*.py'
---

# Python instructions

These rules apply only to Python files. They extend, and never contradict, the
repo-wide `.github/copilot-instructions.md`.

## Language

- Target Python 3.11+.
- Full type hints on every function signature and module-level constant.
- Prefer `dataclasses` for plain data; prefer `enum.Enum` over string literals.
- No mutable default arguments.

## Style

- Follow PEP 8. Formatting is enforced by Ruff — do not hand-format.
- Module, function, and variable names are `snake_case`; classes are
  `PascalCase`.
- Keep functions short and single-purpose. Module-level docstrings required;
  function docstrings only when behavior is non-obvious.

## Errors

- Raise specific exception types, never bare `Exception`.
- Never use a bare `except:`. Catch the narrowest type you can handle.
- Validate external input at the boundary; trust internal calls.

## Testing

- pytest. Test files are `tests/test_*.py`.
- Use plain `assert`. Parametrize with `@pytest.mark.parametrize` over
  copy-pasted cases.
- Cover the happy path and at least one failure path per public function.

## Imports

- Standard library, third-party, then local — three groups, alphabetized.
- No wildcard imports.
