# ONE-TIME: remove Cursor Co-authored-by, then force push
# Called by Chinese bat: 清除cursor提交人.bat

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path (Join-Path $PSScriptRoot "..") "..")).Path
Set-Location -LiteralPath $ProjectRoot

$FilterScript = Join-Path $PSScriptRoot "_filter-msg.ps1"

Write-Host ""
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "  Remove Cursor Co-authored-by (ONE-TIME)" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "Repo: $ProjectRoot"
Write-Host ""
Write-Host "WARNING: Rewrites history. Solo repos only." -ForegroundColor Red
Write-Host ""

$hasCoauthor = git log --format="%B" | Select-String -Pattern "Co-authored-by:\s*Cursor" -Quiet
if (-not $hasCoauthor) {
  Write-Host "No Co-authored-by: Cursor found. Nothing to do." -ForegroundColor Green
  Write-Host "Refresh GitHub Contributors, then delete this one-time folder." -ForegroundColor Yellow
  Write-Host ""
  exit 0
}

$confirm = Read-Host "Type YES to continue"
if ($confirm -ne "YES") {
  Write-Host "Cancelled." -ForegroundColor Yellow
  exit 0
}

if (-not (Test-Path -LiteralPath $FilterScript)) {
  Write-Host "Missing filter script." -ForegroundColor Red
  exit 1
}

$env:FILTER_BRANCH_SQUELCH_WARNING = "1"
$filterPath = ($FilterScript -replace "\\", "/")

Write-Host ""
Write-Host "==> Rewriting history..." -ForegroundColor Cyan
$msgFilter = 'powershell -NoProfile -ExecutionPolicy Bypass -File "' + $filterPath + '"'
git filter-branch -f --msg-filter $msgFilter HEAD
if ($LASTEXITCODE -ne 0) {
  Write-Host "filter-branch failed." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host ""
Write-Host "==> Cleaning refs..." -ForegroundColor Cyan
git for-each-ref --format="%(refname)" refs/original/ | ForEach-Object { git update-ref -d $_ }
git reflog expire --expire=now --all
git gc --prune=now

$branch = (git branch --show-current).Trim()
if (-not $branch) {
  Write-Host "Cannot detect branch." -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "==> force push origin $branch ..." -ForegroundColor Cyan
git push --force origin $branch
if ($LASTEXITCODE -ne 0) {
  Write-Host "Push failed." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host ""
Write-Host "[OK] Done. Refresh GitHub Contributors." -ForegroundColor Green
Write-Host "Then delete this one-time folder under scripts/." -ForegroundColor Yellow
Write-Host ""
