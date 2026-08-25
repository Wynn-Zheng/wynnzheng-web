@echo off
cd /d "%~dp0"
echo.
echo Building studio site (output: dist\)...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0pack-upload.ps1"
if errorlevel 1 (
  echo.
  echo FAILED. See messages above.
  pause
  exit /b 1
)
echo.
echo Done. Upload the CONTENTS of the dist\ folder to the server site root.
echo.
pause
