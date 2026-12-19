@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0Start-NyayaGuide.ps1" %*
set "launch_status=%errorlevel%"
if not "%launch_status%"=="0" (
    echo.
    echo NyayaGuide could not start. See the message above.
    if "%~1"=="" pause
)
exit /b %launch_status%
