@echo off
setlocal

set "SCRIPTS=%~dp0"
for %%I in ("%SCRIPTS%..") do set "ROOT=%%~fI"

set "NODE_HOME=D:\projects\nashida-space\_local\tools\node-v24.7.0-win-x64"

if not exist "%NODE_HOME%\node.exe" (
  echo [ERROR] Portable Node not found:
  echo   %NODE_HOME%\node.exe
  echo Edit NODE_HOME in scripts\start-dev.bat if needed.
  pause
  exit /b 1
)

set "PATH=%NODE_HOME%;%PATH%"
cd /d "%ROOT%"

if not exist "%ROOT%\node_modules\astro\" (
  echo [INFO] Installing dependencies...
  call "%NODE_HOME%\npm.cmd" install
  if errorlevel 1 (
    echo [ERROR] npm install failed
    pause
    exit /b 1
  )
)

echo.
echo WynnZheng Studio - local dev
echo Dir: %ROOT%
echo Open the URL shown below in your browser [usually http://localhost:4321]
echo Press Ctrl+C to stop
echo.

call "%NODE_HOME%\npm.cmd" run dev
echo.
pause
