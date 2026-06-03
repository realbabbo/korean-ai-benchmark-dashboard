@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ============================================================
echo SOTA Local Dashboard - One Click Start and Verify, AhnLab-safe
echo ============================================================
echo.
echo [1/5] Checking required local files...
if not exist "%~dp0site\index.html" (
  echo ERROR: site\index.html not found.
  pause
  exit /b 1
)
if not exist "%~dp0site\methodology.html" (
  echo ERROR: site\methodology.html not found.
  pause
  exit /b 1
)
if not exist "%~dp0site\ai_agent_update_latest.html" (
  echo ERROR: site\ai_agent_update_latest.html not found.
  pause
  exit /b 1
)

echo [2/5] Stopping any old process that is using port 8080...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":8080 .*LISTENING"') do (
  echo   Stopping old PID %%a
  taskkill /PID %%a /F >nul 2>nul
)

echo [3/5] Starting local server on http://localhost:8080 without PowerShell...
start "SOTA Local Server 8080 - KEEP THIS WINDOW OPEN" cmd /k call "%~dp0scripts\run_server_cmd_safe.bat" 8080

echo [4/5] Waiting until the server answers...
set "PY_CMD=python"
where python >nul 2>nul
if errorlevel 1 set "PY_CMD=py -3"
%PY_CMD% "%~dp0scripts\check_localhost.py" "http://127.0.0.1:8080/methodology.html" 30
if errorlevel 1 (
  echo.
  echo WARNING: localhost:8080 did not answer.
  echo Opening direct files instead. The dashboard will still be viewable, but localhost links need the server window.
  start "" "%~dp0site\index.html"
  start "" "%~dp0site\methodology.html"
  start "" "%~dp0site\ai_agent_update_latest.html"
  echo.
  pause
  exit /b 1
)

echo [5/5] Server verified. Opening dashboard...
start "" "http://localhost:8080"
echo.
echo OK: Dashboard is running at http://localhost:8080
echo OK: Korean benchmark menu is available at http://localhost:8080/#korean
echo OK: Methodology is available at http://localhost:8080/methodology.html
echo OK: AI Agent Report is available at http://localhost:8080/ai_agent_update_latest.html
echo.
echo Keep the black server window open while using localhost.
echo You can close this setup window.
timeout /t 3 /nobreak >nul
exit /b 0
