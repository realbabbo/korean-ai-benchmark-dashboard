@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "PY_CMD=python"
where python >nul 2>nul
if errorlevel 1 set "PY_CMD=py -3"
%PY_CMD% "%~dp0scripts\self_test_pages.py"
echo.
pause
