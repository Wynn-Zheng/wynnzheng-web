@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0git-commit.ps1" -Auto -Push %*
if errorlevel 1 goto fail
echo.
echo DONE OK - committed and pushed
goto end
:fail
echo.
echo FAILED - read messages above
:end
pause