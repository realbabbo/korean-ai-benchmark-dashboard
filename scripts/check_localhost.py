#!/usr/bin/env python3
import sys, time, urllib.request, urllib.error

url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8080/methodology.html"
tries = int(sys.argv[2]) if len(sys.argv) > 2 else 30
for i in range(tries):
    try:
        with urllib.request.urlopen(url, timeout=1) as r:
            if getattr(r, "status", 200) == 200:
                print(f"OK: {url} responds.")
                raise SystemExit(0)
    except Exception:
        time.sleep(0.5)
print(f"WARNING: {url} did not respond.")
raise SystemExit(1)
