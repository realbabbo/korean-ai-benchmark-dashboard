AI Agent Report opening fix

Recommended order:
1) 00_STOP_8080_THEN_START_SITE.bat  (optional, if 8080 is confused)
2) 01_START_SITE_8080.bat
3) 05_OPEN_AI_AGENT_REPORT.bat       (opens the report directly, no server dependency)

Localhost URL only works while the black PowerShell server window is open:
http://localhost:8080/ai_agent_update_latest.html

Direct file report always works:
site\ai_agent_update_latest.html
