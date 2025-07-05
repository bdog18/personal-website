# backend/fix.ps1

Set-Location -Path $PSScriptRoot

Write-Host "✨ Auto-fixing with Ruff (lint + imports)..."
ruff check . --fix
ruff format .

Write-Host "🎨 Auto-formatting with Black..."
black .

Write-Host "`n✅ Code has been auto-formatted and cleaned!"
