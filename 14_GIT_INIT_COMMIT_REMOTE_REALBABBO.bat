@echo off
setlocal
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed or not available in PATH.
  echo Install Git for Windows first, or upload files through the GitHub browser interface.
  pause
  exit /b 1
)

echo This script will initialize a local Git repository and connect it to:
echo https://github.com/realbabbo/korean-ai-benchmark-dashboard.git
echo.
echo It will NOT ask for or store your GitHub password.
echo If GitHub asks for authentication during push, use GitHub's official authentication flow.
echo.
pause

git init
git branch -M main
git add .
git commit -m "Initial public release with Korean benchmark dashboard and source attribution"
git remote remove origin 2>nul
git remote add origin https://github.com/realbabbo/korean-ai-benchmark-dashboard.git
echo.
echo Local repository is ready.
echo Next command will push to GitHub. Make sure the GitHub repository already exists.
echo.
pause
git push -u origin main
pause
