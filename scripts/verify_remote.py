#!/usr/bin/env python3
"""Checks every library entry against the live font service. Needs network and fonttools.
For each family: listed in the public catalogue, weights match, every weight's served file has the Persian glyphs."""
import io, json, re, sys, urllib.request
from pathlib import Path
from fontTools.ttLib import TTFont

FONTS = [json.loads(x) for x in re.findall(r"^  (\{.*\}),$", Path("src/data/fonts.ts").read_text(), re.M)]
NEED = "اآبپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئ۰۱۲۳۴۵۶۷۸۹"

# Listed by the catalogue but left off the site: the served file has no Persian glyphs at that weight.
OMITTED = {"Cairo": {1000}, "Cairo Play": {1000}}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Python-urllib"}), timeout=60) as r:
        return r.read()


raw = get("https://fonts.google.com/metadata/fonts").decode()
catalogue = {f["family"]: f for f in json.loads(raw[raw.index("{"):])["familyMetadataList"]}

lines, failures = [], 0
for font in FONTS:
    name, problems = font["name"], []
    entry = catalogue.get(name)
    if font.get("source"):
        try:
            get(font["source"])
        except Exception as error:
            problems.append(f"source page: {error}")
    elif not entry:
        problems.append("not in the public catalogue (download page unconfirmed)")
    else:
        listed = {int(k) for k in entry["fonts"] if k.isdigit()}
        axis = next((a for a in entry.get("axes", []) if a["tag"] == "wght"), None)
        if axis:
            listed |= {w for w in range(100, 1001, 100) if axis["min"] <= w <= axis["max"]}
        listed -= OMITTED.get(name, set())
        if listed != set(font["weights"]):
            problems.append(f"weights differ: site {font['weights']} catalogue {sorted(listed)}")
    for weight in font["weights"]:
        try:
            query = name.replace(" ", "+") + ("" if weight == 400 else f":wght@{weight}")
            css = get(f"https://fonts.googleapis.com/css2?family={query}").decode()
            covered = set()
            for url in re.findall(r"url\((https://[^)]+)\)", css):
                covered |= set(TTFont(io.BytesIO(get(url))).getBestCmap())
            missing = [c for c in NEED if ord(c) not in covered]
            if missing:
                problems.append(f"weight {weight} missing {''.join(missing)}")
        except Exception as error:
            problems.append(f"weight {weight}: {error}")
    failures += bool(problems)
    lines.append(f"{'FAIL' if problems else 'PASS'} | {name} | {len(font['weights'])} weights | {'; '.join(problems)}")

report = "\n".join(lines + [f"TOTAL {len(FONTS)} PASSED {len(FONTS) - failures} FAILED {failures}"])
print(report)
Path("report").mkdir(exist_ok=True)
Path("report/fonts.txt").write_text(report + "\n")
sys.exit(1 if failures else 0)
