# Local development (portable Node)
# powershell -ExecutionPolicy Bypass -File .\scripts\start-dev.ps1

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$NodeHome = "D:\projects\nashida-space\_local\tools\node-v24.7.0-win-x64"
$NodeExe = Join-Path $NodeHome "node.exe"
$NpmCmd = Join-Path $NodeHome "npm.cmd"

if (-not (Test-Path -LiteralPath $NodeExe)) {
  Write-Host "[ERROR] Portable Node not found: $NodeExe" -ForegroundColor Red
  Write-Host "Edit NodeHome in scripts/start-dev.ps1 if needed."
  exit 1
}

$env:PATH = "$NodeHome;$env:PATH"
Set-Location -LiteralPath $ProjectRoot

if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot "node_modules\astro"))) {
  Write-Host "==> npm install ..." -ForegroundColor Cyan
  & $NpmCmd install
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host ""
Write-Host "Local dev server" -ForegroundColor Green
Write-Host "Dir: $ProjectRoot"
Write-Host "Open http://localhost:4321 (see terminal)"
Write-Host "Ctrl+C to stop"
Write-Host ""

& $NpmCmd run dev
