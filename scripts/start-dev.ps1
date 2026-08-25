# 妄言工作室官网 · 本地开发启动
# 用法: powershell -ExecutionPolicy Bypass -File .\scripts\start-dev.ps1

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$NodeHome = "D:\projects\nashida-space\_local\tools\node-v24.7.0-win-x64"
$NodeExe = Join-Path $NodeHome "node.exe"
$NpmCmd = Join-Path $NodeHome "npm.cmd"

if (-not (Test-Path -LiteralPath $NodeExe)) {
    Write-Host "找不到便携 Node: $NodeExe" -ForegroundColor Red
    Write-Host "请确认 nashida-space 已下载 Node，或修改本脚本中的 NodeHome。"
    exit 1
}

$env:PATH = "$NodeHome;$env:PATH"
Set-Location -LiteralPath $ProjectRoot

if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot "node_modules\astro"))) {
    Write-Host "==> 首次运行，安装依赖…" -ForegroundColor Cyan
    & $NpmCmd install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host ""
Write-Host "妄言工作室官网 · 本地开发" -ForegroundColor Green
Write-Host "目录: $ProjectRoot"
Write-Host "浏览器打开终端提示的地址（一般为 http://localhost:4321）"
Write-Host "按 Ctrl+C 停止"
Write-Host ""

& $NpmCmd run dev
