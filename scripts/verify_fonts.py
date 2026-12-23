#!/usr/bin/env python3
"""Re-check Persian coverage.  Usage: python3 verify_fonts.py <folder with .ttf files>
Requires: pip install fonttools. Font files are only read for testing; never commit them."""
import sys, pathlib
from fontTools.ttLib import TTFont

LETTERS = "اآبپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئ"
DIGITS = "۰۱۲۳۴۵۶۷۸۹"
failed = 0
for path in sorted(pathlib.Path(sys.argv[1]).glob("*.ttf")):
    font = TTFont(path)
    cmap = font.getBestCmap()
    missing = [c for c in LETTERS + DIGITS if ord(c) not in cmap]
    tags = {r.FeatureTag for r in font["GSUB"].table.FeatureList.FeatureRecord} if "GSUB" in font else set()
    ok = not missing and {"init", "medi", "fina"} <= tags
    failed += not ok
    print(("PASS" if ok else "FAIL"), path.name, " ".join(missing))
sys.exit(1 if failed else 0)
