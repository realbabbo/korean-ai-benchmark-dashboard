@echo off
chcp 65001 >nul
setlocal
set "TASK_NAME=SOTA Daily Update Agent"
echo ============================================================
echo Check daily update status, AhnLab-safe, no PowerShell
echo ============================================================
echo.
schtasks /Query /TN "%TASK_NAME%" /V /FO LIST
if errorlevel 1 (
  echo.
  echo INFO: Scheduled task was not found. Run 02_INSTALL_DAILY_UPDATE_6AM_KST.bat first.
)
echo.
pause
