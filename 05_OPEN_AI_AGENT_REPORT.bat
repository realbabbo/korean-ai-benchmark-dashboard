@echo off
chcp 65001 >nul
cd /d "%~dp0"
if exist "%~dp0site\ai_agent_update_latest.html" (
  start "" "%~dp0site\ai_agent_update_latest.html"
) else (
  echo ERROR: site\ai_agent_update_latest.html was not found.
  pause
  exit /b 1
)
