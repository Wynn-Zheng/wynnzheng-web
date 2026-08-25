# Build dist/, optional -Zip
# powershell -ExecutionPolicy Bypass -File .\scripts\pack-upload.ps1
# powershell -ExecutionPolicy Bypass -File .\scripts\pack-upload.ps1 -Zip

param(
  [switch]$Zip
)

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$NodeHome = "D:\projects\nashida-space\_local\tools\node-v24.7.0-win-x64"
$NodeExe = Join-Path $NodeHome "node.exe"
$NpmCmd = Join-Path $NodeHome "npm.cmd"
$Dist = Join-Path $ProjectRoot "dist"

Write-Host "========================================"
Write-Host "  Build studio site"
Write-Host "  Project: $ProjectRoot"
Write-Host "  Output:  $Dist"
Write-Host "========================================"

if (-not (Test-Path -LiteralPath $NodeExe)) {
  Write-Host "[ERROR] Portable Node not found: $NodeExe" -ForegroundColor Red
  Write-Host "Edit NodeHome in scripts/pack-upload.ps1 if needed."
  exit 1
}

$env:PATH = "$NodeHome;$env:PATH"
Set-Location -LiteralPath $ProjectRoot

if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot "node_modules\astro"))) {
  Write-Host "[info] Installing dependencies..."
  & $NpmCmd install
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host "[info] Building (npm run build)..."
& $NpmCmd run build
if ($LASTEXITCODE -ne 0) {
  Write-Host "[ERROR] build failed" -ForegroundColor Red
  exit 1
}

if (-not (Test-Path -LiteralPath (Join-Path $Dist "index.html"))) {
  Write-Host "[ERROR] dist\index.html missing after build" -ForegroundColor Red
  exit 1
}

$fileCount = (Get-ChildItem -LiteralPath $Dist -Recurse -File).Count
Write-Host "[OK] Built $fileCount files in dist\"

if ($Zip) {
  $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
  $zipPath = Join-Path $ProjectRoot "web-dist-$stamp.zip"
  if (Test-Path -LiteralPath $zipPath) {
    Remove-Item -LiteralPath $zipPath -Force
  }
  Compress-Archive -Path (Join-Path $Dist "*") -DestinationPath $zipPath -Force
  Write-Host "[OK] Zip: $zipPath"
}

Write-Host ""
Write-Host "Done. Upload CONTENTS of dist\ to server site root." -ForegroundColor Green
Write-Host "  Local:  $Dist"
Write-Host "  Server: /www/wwwroot/web.wynnzheng.icu/"
Write-Host ""
