@echo off
chcp 65001 >nul
echo Opening AI Agent Report through localhost:8080 ...
echo If the browser shows ERR_CONNECTION_REFUSED, first run 01_START_SITE_8080.bat and keep the black server window open.
start "" "http://localhost:8080/ai_agent_update_latest.html"
pause
