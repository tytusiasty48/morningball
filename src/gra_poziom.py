"""Dane jednego poziomu gry: wyciąga akcję z wydania strony (Akcje nocy) i zapisuje na stałe w src/gra/poziomy/<numer>.json, razem z logami klubów i ścieżką parkietu.
Gra nie zależy potem od tego wydania. Użycie: python3 src/gra_poziom.py <numer> <plik html> <gospodarze> <nazwisko strzelca>
albo z zapisu ESPN: python3 src/gra_poziom.py <numer> <data/pbp/data.json.gz> <gospodarze> <kwarta> <sekundy> <plik html z logami> [blok]"""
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


def z_pbp(nr, pbp, home, q, sec, page, block=False):
    """Poziom z dowolnej akcji w data/pbp (także takiej, której nie było w Akcjach nocy). Numery ze składów ESPN, sylwetki z data/people.json, logo z wydania strony.
    block=True: dopisuje blok i zbiórkę tuż przed kontrą (p["bl"]): kto rzucał, skąd, kto zablokował i chwile z ESPN."""
    import build
    import people
    import topplays
    N = json.load(gzip.open(pbp, "rt", encoding="utf-8")); M = next(m for m in N["games"] if m["home"] == home); TT = N["types"]; q, sec = int(q), float(sec)
    ids = people.team_ids(); num = {}
    for t in (M["away"], M["home"]):
        for a in json.loads(people._get(people.ROSTER % ids[t])).get("athletes", []):
            num[str(a["id"])] = a.get("jersey") or ""
    c = next(c for c in topplays.scan(M, TT, num) if c["q"] == q and c["s"] == sec)
    W = build.team_cols(c["t"], M["home"] if c["t"] == M["away"] else M["away"], M["home"], M["away"])
    ar = build.HOME_ARENA[M["home"]]; ci = build.CITY[M["home"]] if hasattr(build, "CITY") else ""
    W.update(reel=1, t=c["t"], away=M["away"], home=M["home"], side=c["side"], arena=ar, city=ci, short="", j="", id="", n=0, plays=[build.reel_play(c, 1)],
             ledw=[x for x in ("MORNINGBALL", "AKCJE NOCY", ar.upper(), ci.upper()) if x], fa=M["final"][0], fh=M["final"][1],
             led=[[x, k] for x, k in ((ar.upper(), "#ffffff"), (ci.upper(), "#9aa4b5"), (build.NAMES[M["home"]].upper(), build.vis(M["home"])), ("MORNINGBALL", "#fbbf24")) if x])
    p = W["plays"][0]; rows = M["plays"]; k = next(i for i, r in enumerate(rows) if r[0] == q and float(r[1]) == sec and r[6])
    if block:
        b = next(r for r in rows[k - 1::-1] if r[5] and not r[6] and len(r[4]) == 2); o, d = (M["players"][i] for i in b[4])
        n = o[1].split(" ", 1)[1]
        p["bl"] = {"o": [num.get(str(o[0]), ""), n, str(o[0]), topplays.GRP(o[3])], "by": str(d[0]), "g": [b[7], b[8]], "p": b[5], "clk": [float(b[1]), sec]}
        p["tr"]["o"] = p["bl"]["o"]
        for key in ("dd", "op"):  # zablokowany jest już w scenie, nie może stać drugi raz
            p[key] = [x for x in p[key] if x[2] != str(o[0])]
        if len(p["dd"]) < 2:
            p["dd"].append(p["op"].pop(0)[:3])
        p["bl"]["rv"] = p["op"].pop(0)  # rywal wracający przed kontrą (jest na parkiecie; jego bieg i zwód przy nim są umowne)
    W = people.enrich(W)
    src = open(page, encoding="utf-8").read()
    fl = next(f for f in sorted(os.listdir(os.path.join(ROOT, "src", "floors3d"))) if f.startswith(M["home"] + "-"))
    out = {"nr": int(nr), "date": os.path.basename(pbp)[:10], "floor": "src/floors3d/" + fl, "game": W, "logos": {t: re.search(r"\.L%s\{[^}]*\}" % t, src).group(0) for t in (W["away"], W["home"])},
           "pbp": [{"s": r[1], "team": r[2], "type": TT.get(str(r[3]), ""), "who": [M["players"][i][1] for i in r[4] if i < len(M["players"])], "pts": r[5], "made": bool(r[6]), "x": r[7], "y": r[8], "a": r[9], "h": r[10]} for r in rows if r[0] == q and sec <= float(r[1]) <= sec + 9]}
    json.dump(out, open(os.path.join(ROOT, "src", "gra", "poziomy", nr + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(json.dumps(p, ensure_ascii=False), "\n", {k: v for k, v in W.items() if k not in ("plays", "ppl")}, len(W["ppl"]), out["pbp"])


if __name__ == "__main__":
    if sys.argv[2].endswith(".gz"):
        z_pbp(*sys.argv[1:7], block="blok" in sys.argv[7:])
    else:
        main(*sys.argv[1:5])
