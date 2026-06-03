@echo off
echo Stopping any process using localhost:8080...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080 ^| findstr LISTENING') do (
    echo Killing PID %%a
    taskkill /PID %%a /F
)
echo Done.
pause
