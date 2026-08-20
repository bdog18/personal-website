#!/usr/bin/env bash
# Write pass: applies everything that can be fixed automatically.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

echo "✨ Auto-fixing with Ruff (lint + imports)..."
ruff check . --fix
ruff format .

echo "🎨 Auto-formatting with Black..."
black .

echo
echo "✅ Code has been auto-formatted and cleaned!"
