# Move to the script's directory (ensures relative paths work even if run from root)
Set-Location -Path $PSScriptRoot

Write-Host "🔍 Running Ruff (lint)..."
ruff check .
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "🧹 Running Ruff (format check)..."
ruff format . --check
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "🎨 Running Black (format check)..."
black . --check --diff
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "📏 Running Mypy (type check)..."
mypy . --pretty --show-error-codes
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "`n✅ All checks passed!"
