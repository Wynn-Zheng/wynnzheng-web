@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0git-commit.ps1" %*
if errorlevel 1 goto fail
echo.
echo DONE OK - read messages above
goto end
:fail
echo.
echo FAILED - read messages above
:end
pause