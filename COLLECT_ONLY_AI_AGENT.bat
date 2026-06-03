@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "PY_CMD=python"
where python >nul 2>nul
if errorlevel 1 set "PY_CMD=py -3"
%PY_CMD% "%~dp0agent\sota_score_agent.py" collect --root "%~dp0" --config "%~dp0agent\agent_config.json" --no-apply
pause
