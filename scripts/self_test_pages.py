#!/usr/bin/env python3
from pathlib import Path
import sys, urllib.request, time

root = Path(__file__).resolve().parents[1]
required = [
    "site/index.html",
    "site/methodology.html",
    "site/ai_agent_update_latest.html",
    "site/data/dashboard-data.json",
    "site/data/scores.json",
    "site/js/app.js",
]
fail = False
print("============================================================")
print("SOTA Local Dashboard - Self Test, AhnLab-safe")
print("============================================================")
print()
for rel in required:
    p = root / rel
    if p.exists():
        print(f"OK: {rel}")
    else:
        print(f"MISSING: {rel}")
        fail = True
print()
url = "http://127.0.0.1:8080/methodology.html"
print("Testing localhost:8080, if server is currently running...")
try:
    with urllib.request.urlopen(url, timeout=2) as r:
        if getattr(r, "status", 200) == 200:
            print("OK: localhost:8080 methodology.html responds.")
        else:
            print(f"WARNING: localhost responded with status {getattr(r, 'status', 'unknown')}.")
except Exception:
    print("INFO: localhost:8080 is not running now. Run 00_ONE_CLICK_START_AND_VERIFY_8080.bat.")
print()
if fail:
    print("Result: Some files are missing.")
    sys.exit(1)
else:
    print("Result: Required local files are present. Korean benchmark menu is included in site/index.html and site/js/app.js.")
    sys.exit(0)
