@echo off
setlocal

set "SCRIPTS=%~dp0"
for %%I in ("%SCRIPTS%..") do set "ROOT=%%~fI"

set "NODE_HOME=D:\projects\nashida-space\_local\tools\node-v24.7.0-win-x64"

if not exist "%NODE_HOME%\node.exe" (
  echo [ERROR] Portable Node not found:
  echo   %NODE_HOME%\node.exe
  pause
  exit /b 1
)

set "PATH=%NODE_HOME%;%PATH%"
cd /d "%ROOT%"

if not exist "%ROOT%\dist\index.html" (
  echo [INFO] dist missing, building...
  call "%NODE_HOME%\npm.cmd" run build
  if errorlevel 1 (
    echo [ERROR] build failed
    pause
    exit /b 1
  )
)

echo.
echo Preview production build at http://localhost:4321
echo Do NOT double-click dist\index.html - CSS paths need a local server.
echo.

call "%NODE_HOME%\npm.cmd" run preview
echo.
pause
