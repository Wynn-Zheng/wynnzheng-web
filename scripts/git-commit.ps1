# Daily git commit (author = you only, no Cursor Co-authored-by)
#
# Double-click 日常提交.bat  -> Auto + Push (no prompts)
# Manual:
#   powershell -File .\scripts\git-commit.ps1 -Message "fix: xxx" -Push
#   powershell -File .\scripts\git-commit.ps1 -Auto -Push

param(
  [string]$Message,
  [switch]$Push,
  [switch]$NoAdd,
  [switch]$Auto
)

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Set-Location -LiteralPath $ProjectRoot

function Write-Step([string]$Text) {
  Write-Host $Text -ForegroundColor Cyan
}

function Push-IfNeeded {
  if (-not $Push) {
    Write-Host "Not pushed. To push later: git push" -ForegroundColor DarkGray
    return
  }
  $branch = (git branch --show-current).Trim()
  if (-not $branch) {
    Write-Host "Cannot detect branch. Skipping push." -ForegroundColor Red
    exit 1
  }
  Write-Step "==> git push origin $branch"
  git push origin $branch
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Write-Host "OK Pushed to origin/$branch" -ForegroundColor Green
}

Write-Step "==> Repo: $ProjectRoot"
Write-Host ""
git status -sb
Write-Host ""

$changes = git status --porcelain
if (-not $changes) {
  Write-Host "Nothing to commit. Working tree clean." -ForegroundColor Yellow
  Push-IfNeeded
  exit 0
}

if (-not $NoAdd) {
  Write-Step "==> git add -A"
  git add -A
}

# After add, CRLF-only "changes" may disappear (nothing left to commit)
$staged = git diff --cached --name-only
if (-not $staged) {
  Write-Host "Nothing to commit after git add." -ForegroundColor Yellow
  Write-Host "(Often only line-ending noise; repo is already up to date.)" -ForegroundColor DarkGray
  Push-IfNeeded
  exit 0
}

Write-Host ""
git diff --cached --stat
Write-Host ""

if (-not $Message) {
  if ($Auto) {
    $Message = "chore: update " + (Get-Date -Format "yyyy-MM-dd HH:mm")
  }
  else {
    $Message = Read-Host "Commit message"
  }
}

if ([string]::IsNullOrWhiteSpace($Message)) {
  Write-Host "Cancelled: empty commit message." -ForegroundColor Red
  exit 1
}

Write-Host "Message: $Message" -ForegroundColor DarkGray

if (-not $Auto) {
  $confirm = Read-Host "Commit? [Y/n]"
  if ($confirm -match '^[Nn]') {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit 0
  }
}

$msgFile = New-TemporaryFile
try {
  $utf8NoBom = New-Object System.Text.UTF8Encoding $false
  [System.IO.File]::WriteAllText($msgFile.FullName, $Message, $utf8NoBom)
  git commit -F $msgFile.FullName
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
finally {
  Remove-Item -LiteralPath $msgFile.FullName -Force -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "OK Committed." -ForegroundColor Green
git log -1 --format="  %h %s (%an <%ae>)"
Write-Host ""

Push-IfNeeded
