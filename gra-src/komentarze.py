"""Wykrywa kod połknięty przez komentarz // w środku wiersza (uruchamia go npm run build)."""
import glob
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
bad = 0
for f in glob.glob(os.path.join(HERE, "silnik", "*.js")) + glob.glob(os.path.join(HERE, "*.js")):
    for n, l in enumerate(open(f, encoding="utf-8"), 1):
        m = re.search(r"(?<![:\"'/])//(?!/)(.*)$", l)
        if m and re.search(r"(\bconst |\blet |\bvar |\breturn |\bfor \(|\bif \(|=> |\w+\(\w[^)]*\);|[\w\])] = [\w\[(\"'].*;)", m.group(1)): print("UWAGA", f.split("/")[-1], n, m.group(1)[:140]); bad += 1
sys.exit(1 if bad else 0)
