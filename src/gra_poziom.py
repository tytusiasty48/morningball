"""Dane jednego poziomu gry: wyciąga akcję z wydania strony (Akcje nocy) i zapisuje na stałe w src/gra/poziomy/<numer>.json, razem z logami klubów i ścieżką parkietu.
Gra nie zależy potem od tego wydania. Użycie: python3 src/gra_poziom.py <numer> <plik html> <gospodarze> <nazwisko strzelca>"""
import gzip
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main(nr, page, home, name):
    src = open(page, encoding="utf-8").read()
    D = next(d for d in (json.loads(html.unescape(m)) for m in re.findall(r'data-j="([^"]*)"', src)) if "order" in d)
    FL = json.loads(html.unescape(re.search(r'data-floors="([^"]*)"', src).group(1)))
    g, i = next((g, i) for g, i in D["order"] if D["games"][g]["home"] == home and D["games"][g]["plays"][i]["n"] == name)
    W = D["games"][g]
    out = {"nr": int(nr), "date": D["date"], "floor": FL[g], "game": dict(W, plays=[W["plays"][i]]),
           "logos": {t: re.search(r"\.L%s\{[^}]*\}" % t, src).group(0) for t in (W["away"], W["home"])}}
    pb = os.path.join(os.path.dirname(os.path.abspath(page)), "..", "data", "pbp", D["date"] + ".json.gz")  # zdarzenia tuż przed akcją z play-by-play (do sprawdzenia opisów)
    if os.path.exists(pb):
        N = json.load(gzip.open(pb, "rt", encoding="utf-8")); M = next(m for m in N["games"] if m["home"] == home); p = out["game"]["plays"][0]
        out["pbp"] = [{"s": r[1], "team": r[2], "type": N["types"].get(str(r[3]), ""), "who": [M["players"][k][1] for k in r[4] if k < len(M["players"])], "pts": r[5], "made": bool(r[6]), "x": r[7], "y": r[8], "a": r[9], "h": r[10]}
                      for r in M["plays"] if r[0] == p["q"] and p["s"] <= float(r[1]) <= p["s"] + 9]
    os.makedirs(os.path.join(ROOT, "src", "gra", "poziomy"), exist_ok=True)
    json.dump(out, open(os.path.join(ROOT, "src", "gra", "poziomy", nr + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(nr, out["date"], W["away"], "@", W["home"], W["plays"][i]["d"], W["plays"][i]["w"], out["floor"])


if __name__ == "__main__":
    main(*sys.argv[1:5])
