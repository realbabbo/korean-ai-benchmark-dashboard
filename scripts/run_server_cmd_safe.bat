@echo off
chcp 65001 >nul
setlocal
set "PORT=%~1"
if "%PORT%"=="" set "PORT=8080"
set "SITE_ROOT=%~dp0..\site"

if not exist "%SITE_ROOT%\index.html" (
  echo ERROR: site\index.html was not found.
  echo SITE_ROOT=%SITE_ROOT%
  pause
  exit /b 1
)

echo SOTA local dashboard server
echo URL: http://localhost:%PORT%
echo Site root: %SITE_ROOT%
echo.
echo This AhnLab-safe launcher uses Python directly, not PowerShell.
echo Keep this window open while using localhost.
echo.
cd /d "%SITE_ROOT%"
where python >nul 2>nul
if not errorlevel 1 (
  python -m http.server %PORT% --bind 127.0.0.1
  exit /b %ERRORLEVEL%
)
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -m http.server %PORT% --bind 127.0.0.1
  exit /b %ERRORLEVEL%
)

echo ERROR: Python was not found.
echo Install Python and enable Add python.exe to PATH.
pause
exit /b 1
