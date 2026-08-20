#!/usr/bin/env bash
# Read-only check pass: fails on the first tool that reports a problem.
# Run ./fix.sh first if you just want the auto-fixable issues cleaned up.
set -euo pipefail

# Run from the backend directory so the tools' relative paths resolve the same
# way no matter where this is invoked from.
cd "$(dirname "${BASH_SOURCE[0]}")"

echo "🔍 Running Ruff (lint)..."
ruff check .

echo "🧹 Running Ruff (format check)..."
ruff format . --check

echo "🎨 Running Black (format check)..."
black . --check --diff

echo "📏 Running Mypy (type check)..."
mypy . --pretty --show-error-codes

echo
echo "✅ All checks passed!"
