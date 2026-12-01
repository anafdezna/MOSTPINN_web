"""Builds content/manifest.json: the list of all files inside content/.
Run automatically by the GitHub Action on every change (you never need to run it).
It can also be run by hand:  python3 tools/build_manifest.py
"""
import json, os, datetime
files = []
for root, dirs, names in os.walk("content"):
    dirs.sort()
    for n in sorted(names):
        if n == "manifest.json" or n.startswith("."):
            continue
        files.append(os.path.join(root, n).replace(os.sep, "/"))
with open("content/manifest.json", "w", encoding="utf-8") as f:
    json.dump({"generated": datetime.datetime.utcnow().isoformat() + "Z", "files": files}, f, indent=1)
print(f"{len(files)} files listed in content/manifest.json")
