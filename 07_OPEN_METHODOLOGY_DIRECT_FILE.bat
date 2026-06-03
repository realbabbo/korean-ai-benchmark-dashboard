@echo off
chcp 65001 >nul
if exist "%~dp0site\methodology.html" (
  start "" "%~dp0site\methodology.html"
) else (
  echo ERROR: site\methodology.html was not found.
  pause
)
