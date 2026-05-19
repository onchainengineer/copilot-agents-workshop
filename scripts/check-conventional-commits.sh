#!/usr/bin/env bash
# Validate commit-message subject lines against the Conventional Commits grammar.
#
# Why a script: exact-grammar matching is a job for a regex, not a model.
#
# Usage:
#   echo "feat(scope): message" | bash scripts/check-conventional-commits.sh -
#   bash scripts/check-conventional-commits.sh "fix: a single message"
#   git log --format=%s main..HEAD | bash scripts/check-conventional-commits.sh -

set -euo pipefail

# type(optional-scope)(optional !): description
PATTERN='^(feat|fix|docs|test|refactor|perf|build|ci|chore|revert)(\([a-z0-9_-]+\))?!?: .+'

fail=0
checked=0

check_line() {
  local line="$1"
  # Skip blanks and merge commits.
  [[ -z "$line" ]] && return 0
  [[ "$line" == Merge* ]] && return 0
  checked=$((checked + 1))
  if [[ ! "$line" =~ $PATTERN ]]; then
    echo "  FAIL  $line"
    echo "        does not match: <type>(scope)!: <description>"
    fail=1
  elif [[ ${#line} -gt 72 ]]; then
    echo "  FAIL  $line"
    echo "        subject is ${#line} chars (max 72)"
    fail=1
  else
    echo "  ok    $line"
  fi
}

if [[ $# -gt 0 && "$1" != "-" ]]; then
  check_line "$1"
else
  while IFS= read -r line; do
    check_line "$line"
  done
fi

echo ""
echo "Checked $checked commit subject(s)."
if [[ $fail -ne 0 ]]; then
  echo "Conventional Commits check failed."
  exit 1
fi
echo "All commit subjects are valid."
