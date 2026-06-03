# v7.2 AhnLab-safe hotfix

This package replaces the main launch, self-test, update-now, and daily-scheduler BAT files so they do not call PowerShell and do not use `-ExecutionPolicy Bypass`.

Why:
AhnLab Safe Transaction may block BAT files that execute PowerShell with `ExecutionPolicy Bypass` or `Invoke-WebRequest`, even when the script is local utility code. The previous `06_SELF_TEST_ALL_PAGES.bat` used PowerShell only to check whether localhost responded, so this hotfix replaces that check with Python.

Recommended execution order:
1. `00_ONE_CLICK_START_AND_VERIFY_8080.bat`
2. Open `http://localhost:8080/#korean`
3. Optional self-test: `06_SELF_TEST_ALL_PAGES.bat`
4. Manual update: `03_UPDATE_NOW_AI_AGENT.bat`
5. Install daily 06:00 update: `02_INSTALL_DAILY_UPDATE_6AM_KST.bat`
6. Check schedule: `04_CHECK_DAILY_UPDATE_STATUS.bat`

Important:
Keep the server window open while using `localhost:8080`.
