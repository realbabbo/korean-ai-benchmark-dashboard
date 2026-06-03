@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "TASK_NAME=SOTA Daily Update Agent"
set "UPDATE_BAT=%~dp003_UPDATE_NOW_AI_AGENT.bat"

echo ============================================================
echo Install daily update at 06:00, AhnLab-safe, no PowerShell
echo ============================================================
echo.
if not exist "%UPDATE_BAT%" (
  echo ERROR: update bat not found: %UPDATE_BAT%
  pause
  exit /b 1
)

echo Registering Windows Task Scheduler job...
schtasks /Create /TN "%TASK_NAME%" /SC DAILY /ST 06:00 /TR "\"%UPDATE_BAT%\"" /F
if errorlevel 1 (
  echo.
  echo ERROR: Failed to register scheduled task.
  echo Try running this file as Administrator if Windows denies permission.
  pause
  exit /b 1
)

echo.
echo OK: Installed scheduled task: %TASK_NAME%
echo Update basis time: 06:00 KST, using your Windows local time.
echo.
schtasks /Query /TN "%TASK_NAME%" /V /FO LIST
echo.
pause
