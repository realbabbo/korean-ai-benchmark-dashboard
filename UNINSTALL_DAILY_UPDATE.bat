@echo off
chcp 65001 >nul
setlocal
set "TASK_NAME=SOTA Daily Update Agent"
echo Removing scheduled task: %TASK_NAME%
schtasks /Delete /TN "%TASK_NAME%" /F
echo.
pause
