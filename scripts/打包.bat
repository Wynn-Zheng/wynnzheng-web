@echo off
cd /d "%~dp0"
echo.
echo Building studio site...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0pack-upload.ps1" %*
if errorlevel 1 goto fail
echo.
echo DONE OK - upload CONTENTS of dist\
goto end
:fail
echo.
echo FAILED - read messages above
:end
pause