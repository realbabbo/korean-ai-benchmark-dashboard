@echo off
chcp 65001 >nul
echo Stopping processes using port 8080...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":8080 .*LISTENING"') do (
  echo Stopping PID %%a
  taskkill /PID %%a /F
)
echo Done.
pause
