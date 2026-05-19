#!/usr/bin/env python3
"""Enforce a size budget on Copilot instruction files.

Instruction files are loaded into the context window of *every* request. If
they bloat, they crowd out the user's actual code and quietly degrade every
answer. Models cannot reliably count their own context use, so this is a
deterministic gate.

Exits non-zero if any file exceeds its budget.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# (glob, max_lines, max_chars) — budgets are deliberately generous but finite.
BUDGETS: list[tuple[str, int, int]] = [
    (".github/copilot-instructions.md", 120, 6000),
    (".github/instructions/*.instructions.md", 90, 4500),
    (".github/chatmodes/*.chatmode.md", 110, 6000),
    (".github/prompts/*.prompt.md", 60, 3000),
    (".github/skills/*/SKILL.md", 150, 8000),
]


def main() -> int:
    failures = 0
    checked = 0

    for pattern, max_lines, max_chars in BUDGETS:
        for path in sorted(ROOT.glob(pattern)):
            checked += 1
            text = path.read_text(encoding="utf-8")
            lines = text.count("\n") + 1
            chars = len(text)
            rel = path.relative_to(ROOT)
            if lines > max_lines or chars > max_chars:
                failures += 1
                print(f"  FAIL  {rel}")
                print(f"        {lines} lines (max {max_lines}), "
                      f"{chars} chars (max {max_chars})")
            else:
                print(f"  ok    {rel}  ({lines} lines, {chars} chars)")

    print(f"\nChecked {checked} instruction file(s).")
    if failures:
        print(f"{failures} file(s) over budget. Trim them or move detail into "
              f"a skill or linked doc.")
        return 1
    print("All instruction files are within the context budget.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
