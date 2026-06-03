@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
echo ============================================================
echo SOTA AI Agent - Update Now, AhnLab-safe
echo ============================================================
echo.
set "PY_CMD=python"
where python >nul 2>nul
if errorlevel 1 set "PY_CMD=py -3"
%PY_CMD% "%~dp0agent\sota_score_agent.py" run --apply --root "%~dp0" --config "%~dp0agent\agent_config.json"
if errorlevel 1 (
  echo.
  echo ERROR: AI Agent update failed.
  pause
  exit /b 1
)
echo.
echo OK: AI Agent update finished.
echo Report: site\ai_agent_update_latest.html
echo.
pause
exit /b 0
