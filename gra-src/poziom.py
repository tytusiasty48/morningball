"""Dane jednego poziomu gry z zapisu ESPN (data/pbp): wyciąga akcję i zapisuje na stałe w gra-src/poziomy/<numer>.json, razem z logami klubów i ścieżką parkietu.
Numery ze składów ESPN, sylwetki z gra-src/people.json, parkiet z src/floors3d.
Użycie: python3 gra-src/poziom.py <numer> <data/pbp/data.json.gz> <gospodarze> <kwarta> <sekundy> [blok]
Najlepsze akcje nocy do wyboru: python3 gra-src/topplays.py <data/pbp/data.json.gz>"""
import gzip
import json
import os
import sys

import people
import topplays
from akcje import build, parkiet, reel_play, team_cols

HERE = os.path.dirname(os.path.abspath(__file__))


def poziom(nr, pbp, home, q, sec, block=False):
    """block=True: dopisuje blok i zbiórkę tuż przed kontrą (p["bl"]): kto rzucał, skąd, kto zablokował i chwile z ESPN."""
    N = json.load(gzip.open(pbp, "rt", encoding="utf-8")); M = next(m for m in N["games"] if m["home"] == home); TT = N["types"]; q, sec = int(q), float(sec)
    ids = people.team_ids(); num = {}
    for t in (M["away"], M["home"]):
        for a in json.loads(people._get(people.ROSTER % ids[t])).get("athletes", []):
            num[str(a["id"])] = a.get("jersey") or ""
    c = next(c for c in topplays.scan(M, TT, num) if c["q"] == q and c["s"] == sec)
    W = team_cols(c["t"], M["home"] if c["t"] == M["away"] else M["away"], M["home"], M["away"])
    ar = build.HOME_ARENA[M["home"]]; ci = build.CITY[M["home"]]
    W.update(reel=1, t=c["t"], away=M["away"], home=M["home"], side=c["side"], arena=ar, city=ci, short="", j="", id="", n=0, plays=[reel_play(c, 1)],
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
    out = {"nr": int(nr), "date": os.path.basename(pbp)[:10], "floor": "src/floors3d/" + os.path.basename(parkiet(M["home"], ar)), "game": W, "logos": {t: ".L%s{background-image:url(%s)}" % (t, build.LOGO[t]) for t in (W["away"], W["home"])},
           "pbp": [{"s": r[1], "team": r[2], "type": TT.get(str(r[3]), ""), "who": [M["players"][i][1] for i in r[4] if i < len(M["players"])], "pts": r[5], "made": bool(r[6]), "x": r[7], "y": r[8], "a": r[9], "h": r[10]} for r in rows if r[0] == q and sec <= float(r[1]) <= sec + 9]}
    json.dump(out, open(os.path.join(HERE, "poziomy", nr + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(json.dumps(p, ensure_ascii=False), "\n", {k: v for k, v in W.items() if k not in ("plays", "ppl")}, len(W["ppl"]), out["pbp"])


if __name__ == "__main__":
    poziom(*sys.argv[1:6], block="blok" in sys.argv[6:])
