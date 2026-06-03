@echo off
chcp 65001 >nul
call "%~dp0START_HERE_WINDOWS.bat"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080/ai_agent_update_latest.html"
