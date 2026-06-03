@echo off
chcp 65001 >nul
if exist "%~dp0site\index.html" (
  start "" "%~dp0site\index.html"
) else (
  echo ERROR: site\index.html was not found.
  pause
)
