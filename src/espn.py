"""Dane z ESPN (site.api.espn.com) dla MorningBall — działa w chmurze, bez Maca.

Użycie:
    import espn
    for ev in espn.scoreboard("20261216"): ...
    sm = espn.summary(event_id)
    g["pog"] = espn.pog(sm)            # karta „Gracz meczu”
    espn.and_ones(sm)                  # {nazwisko: [(kwarta, "MM:SS"), ...]}
Zasada: tylko prawdziwe liczby z ESPN; jeśli czegoś brakuje — pole pomijamy, nic nie zgadujemy.
"""
import json
import urllib.request
from collections import defaultdict

BASE = "https://site.api.espn.com/apis"
ESPN2NBA = {"GS": "GSW", "NY": "NYK", "NO": "NOP", "SA": "SAS", "UTAH": "UTA", "WSH": "WAS"}
POS_PL = {"G": "Obrońca", "PG": "Rozgrywający", "SG": "Rzucający obrońca", "F": "Skrzydłowy",
          "SF": "Niski skrzydłowy", "PF": "Silny skrzydłowy", "C": "Środkowy"}


def tri(ab):
    return ESPN2NBA.get(ab, ab)


def get(url):
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.load(r)


def scoreboard(date):  # date: RRRRMMDD (czas USA)
    return get(f"{BASE}/site/v2/sports/basketball/nba/scoreboard?dates={date}")["events"]


def summary(eid):
    return get(f"{BASE}/site/v2/sports/basketball/nba/summary?event={eid}")


def _ma(s):
    a, b = s.split("-")
    return int(a), int(b)


def box(sm):
    """Wszyscy, którzy zagrali: słowniki ze statystykami z box score ESPN."""
    out = []
    for t in sm["boxscore"]["players"]:
        st = t["statistics"][0]
        lab = st["labels"]
        for a in st["athletes"]:
            if a.get("didNotPlay") or not a.get("stats"):
                continue
            v = dict(zip(lab, a["stats"]))
            fgm, fga = _ma(v["FG"]); tpm, tpa = _ma(v["3PT"]); ftm, fta = _ma(v["FT"])
            ath = a["athlete"]
            out.append({"id": ath["id"], "name": ath["displayName"], "t": tri(t["team"]["abbreviation"]),
                        "pos": (ath.get("position") or {}).get("abbreviation", ""), "jersey": ath.get("jersey", ""),
                        "starter": bool(a.get("starter")), "min": int(v["MIN"] or 0), "pts": int(v["PTS"]),
                        "fgm": fgm, "fga": fga, "tpm": tpm, "tpa": tpa, "ftm": ftm, "fta": fta,
                        "reb": int(v["REB"]), "ast": int(v["AST"]), "to": int(v["TO"]), "stl": int(v["STL"]),
                        "blk": int(v["BLK"]), "oreb": int(v["OREB"]), "dreb": int(v["DREB"]), "pf": int(v["PF"]),
                        "pm": _pm(v.get("+/-"))})
    return out


def _pm(s):
    try:
        return int(str(s).replace("+", ""))
    except (TypeError, ValueError):
        return None


def gmsc(p):  # Game Score (Hollinger) — tylko do wyboru gracza, nie pokazujemy
    return (p["pts"] + 0.4 * p["fgm"] - 0.7 * p["fga"] - 0.4 * (p["fta"] - p["ftm"]) + 0.7 * p["oreb"]
            + 0.3 * p["dreb"] + p["stl"] + 0.7 * p["ast"] + 0.7 * p["blk"] - 0.4 * p["pf"] - p["to"])


def ts_pct(p):
    d = 2 * (p["fga"] + 0.44 * p["fta"])
    return p["pts"] / d if d else 0.58


def pog_score(p, cl=None, win=None):
    """Ocena do wyboru gracza meczu (21.12): (Game Score + wartość w clutchu) × poprawka na skuteczność (TS% / 58%, 0,85–1,2)
    × 1,1 dla zwycięzców. Sam Game Score za bardzo nagradzał objętość (Tatum 11/26 wygrywał z George'em 12/18).
    Straty: −1 w Game Score, w clutchu jeszcze −1 (razem podwójnie). Plus/minus odrzucony — za losowy."""
    return ((gmsc(p) + clutch_value(cl or {})) * max(0.85, min(1.2, ts_pct(p) / 0.58))
            * (1.1 if win and p["t"] == win else 1.0))


def _secs(c):
    if ":" in c:
        m, x = c.split(":")
        return int(m) * 60 + float(x)
    return float(c)


CLUTCH_MARGIN = 12


def clutch(sm):
    """Statystyki w clutchu (ostatnie 5 min 4. kwarty/dogrywki, różnica ≤ 12 pkt przed akcją — szerzej niż NBA (≤ 5), żeby liczyć też zatrzymanie comebacku), z play-by-play ESPN.
    {zawodnik: {pts, ast, stl, blk, to, miss}}"""
    names = {p["id"]: p["name"] for p in box(sm)}
    out, pa, ph = {}, 0, 0
    for p in sm.get("plays", []):
        q, c = p["period"]["number"], _secs(p["clock"]["displayValue"])
        part = [a["athlete"]["id"] for a in p.get("participants", [])]
        if q >= 4 and c <= 300 and abs(pa - ph) <= CLUTCH_MARGIN and part:
            txt, ty = p.get("text", "").lower(), p["type"]["text"]
            def add(pid, k, v=1):
                if pid in names:
                    d = out.setdefault(names[pid], {})
                    d[k] = d.get(k, 0) + v
            if p.get("shootingPlay"):
                if p.get("scoringPlay"):
                    add(part[0], "pts", p.get("scoreValue", 0))
                elif "Free Throw" not in ty:
                    add(part[0], "miss")
                if "assists" in txt and len(part) > 1:
                    add(part[1], "ast")
                if "blocks" in txt and len(part) > 1:
                    add(part[1], "blk")
            if "Turnover" in ty:
                add(part[0], "to")
                if "steals" in txt and len(part) > 1:
                    add(part[1], "stl")
        pa, ph = p.get("awayScore", pa), p.get("homeScore", ph)
    return out


def clutch_value(s):
    return s.get("pts", 0) + 0.7 * s.get("ast", 0) + s.get("stl", 0) + s.get("blk", 0) - s.get("to", 0) - 0.5 * s.get("miss", 0)


def and_ones(sm):
    """Celny rzut + faul przy rzucie + wolny „1 of 1” tego samego zawodnika w tej samej sekundzie."""
    names = {p["id"]: p["name"] for p in box(sm)}
    grp = defaultdict(list)
    for p in sm.get("plays", []):
        grp[(p["period"]["number"], p["clock"]["displayValue"])].append(p)
    out = defaultdict(list)
    for (q, c), ps in grp.items():
        if not any(p["type"]["text"] == "Shooting Foul" for p in ps):
            continue
        ft1 = {p["participants"][0]["athlete"]["id"] for p in ps
               if p["type"]["text"] == "Free Throw - 1 of 1" and p.get("participants")}
        for m in ps:
            if m.get("shootingPlay") and m.get("scoringPlay") and "Free Throw" not in m["type"]["text"]:
                pid = m["participants"][0]["athlete"]["id"]
                if pid in ft1:
                    if ":" in c:
                        mm, ss = c.split(":"); clk = "%02d:%02d" % (int(mm), int(ss))
                    else:
                        clk = "00:%02d" % int(float(c))
                    out[names.get(pid, pid)].append((q, clk))
    return dict(out)


def season_before(aid, eid, p, game_date=None):
    """Średnie sezonu SPRZED tego meczu — liczone wprost z gamelogu ESPN (mecze sezonu zasadniczego rozegrane przed tym meczem).
    (21.12: wcześniej „sumy sezonu minus ten mecz”, ale sumy ESPN aktualizują się z opóźnieniem i nie zgadzały się z gamelogiem.)"""
    gl = gamelog(aid)
    lab = gl.get("labels", [])
    evd = {k: v.get("gameDate", "") for k, v in gl.get("events", {}).items()}
    if game_date is None:
        game_date = evd.get(eid, "9999")
    rows = [dict(zip(lab, r["stats"])) for stt in gl.get("seasonTypes", []) if "Regular" in stt.get("displayName", "")
            for c in stt.get("categories", []) for r in c.get("events", [])
            if r["eventId"] != eid and evd.get(r["eventId"], "")[:16] < game_date[:16]]
    g0 = len(rows)
    if g0 == 0:
        return {"gp": 0}
    num = lambda v: float(v) if v not in (None, "", "-") else 0.0
    tot = lambda k: sum(num(r.get(k)) for r in rows)
    def ma(k):
        m = a = 0
        for r in rows:
            v = r.get(k, "0-0")
            if "-" in str(v):
                x, y = str(v).split("-")[:2]
                m += int(x or 0); a += int(y or 0)
        return m, a
    fgm, fga = ma("FG"); tpm, tpa = ma("3PT"); ftm, fta = ma("FT")
    pct = lambda x, y: round(100 * x / y, 1) if y else None
    return {"gp": g0, "pts": round(tot("PTS") / g0, 1), "reb": round(tot("REB") / g0, 1), "ast": round(tot("AST") / g0, 1),
            "stl": round(tot("STL") / g0, 1), "blk": round(tot("BLK") / g0, 1), "to": round(tot("TO") / g0, 1),
            "min": round(tot("MIN") / g0, 1), "fg": pct(fgm, fga), "tp": pct(tpm, tpa), "ft": pct(ftm, fta),
            "tpa": round(tpa / g0, 1)}

# Poprawki użytkownika (on zna te pozycje lepiej niż heurystyka). Dopisuj tu kolejne.
KNOWN_POS = {"Victor Wembanyama": "C", "Anthony Davis": "F/C"}


def role(pos, av, name=None):
    """ESPN podaje tylko G/F/C. Gdy profil gry wskazuje pozycję pośrednią, dajemy G/F albo F/C (np. Davis: F -> F/C)."""
    if name in KNOWN_POS:
        return KNOWN_POS[name]
    if not av or not av.get("gp"):
        return pos
    reb, blk, ast = av.get("reb", 0), av.get("blk", 0), av.get("ast", 0)
    if pos == "F":
        if reb >= 8 or blk >= 1.2:
            return "F/C"  # (bez G/F dla skrzydłowych z asystami — Tatum to F, nie G/F)
    if pos == "G" and reb >= 6 and ast < 5:
        return "G/F"
    if pos == "C" and ast >= 5 and av.get("tpa", 0) >= 3:
        return "F/C"
    return pos


def pog(sm, a1=None):
    """Gracz meczu = najwyższa pog_score(). Zwraca dane karty dla build.py (g["pog"])."""
    eid = sm["header"]["id"]
    comp = sm["header"]["competitions"][0]
    sc = {tri(c["team"]["abbreviation"]): int(c["score"]) for c in comp["competitors"]}
    pl = box(sm)
    if not pl:
        return None
    win = max(sc, key=sc.get)  # premia 10% za zwycięstwo (21.12) — zwycięzca ma przewagę, ale nie wygrywa automatycznie
    cl = clutch(sm)  # premia za clutch (21.12): wartość w końcówce dodana do Game Score przed mnożnikami
    p = max(pl, key=lambda x: (pog_score(x, cl.get(x["name"]), win), x["pts"]))
    opp = [t for t in sc if t != p["t"]][0]
    top = max(pl, key=lambda x: x["pts"])["pts"]
    if a1 is None:
        a1 = and_ones(sm)
    out = {k: p[k] for k in ("name", "t", "pos", "jersey", "starter", "min", "pts", "reb", "ast", "stl", "blk",
                             "to", "fgm", "fga", "tpm", "tpa", "ftm", "fta")}
    out.update(opp=opp, res=("W" if sc[p["t"]] > sc[opp] else "L"), score="%d-%d" % (sc[p["t"]], sc[opp]),
               top_scorer=(p["pts"] == top), and1=len(a1.get(p["name"], [])),
               avg=season_before(p["id"], eid, p, comp.get("date")))
    out["pos"] = role(p["pos"], out["avg"], p["name"])
    return out


# ---------------------------------------------------------------------------
# Pełne dane nocy z ESPN (bez Maca). Claude dopisuje potem tylko część redakcyjną:
# headline, sub, rating, note, players, more, clips, alerts, potd.

PL_STATUS = {4: "", 5: "Po dogrywce", 6: "Po 2 dogrywkach", 7: "Po 3 dogrywkach"}


def clock(c):
    if ":" in c:
        mm, ss = c.split(":")
        return "%02d:%02d" % (int(mm), int(ss))
    return "00:%02d" % int(float(c))


def shots(sm):
    """Wszystkie rzuty z gry ze współrzędnymi w układzie generatora (dziesiąte części stopy, kosz = 0,0).
    ESPN: x 0–50 stóp w poprzek boiska (kosz x=25), y stopy od linii końcowej kosza. Sprawdzone na 377 rzutach z 16.12
    względem NBA.com: wartości rzutów 100% zgodne, pozycja ±0,8 stopy (ESPN podaje pełne stopy)."""
    names = {p["id"]: (p["name"], p["t"]) for p in box(sm)}
    a1 = and_ones(sm)
    out = {}
    for p in sm.get("plays", []):
        if not p.get("shootingPlay") or "Free Throw" in p["type"]["text"] or not p.get("participants"):
            continue
        if "Heave" in p["type"]["text"] and not p.get("scoringPlay"):
            continue  # niecelne rzuty „heave” z końca kwarty nie liczą się do FGA (ani ESPN, ani NBA.com)
        co = p.get("coordinate") or {}
        if co.get("x") is None or co.get("y") is None or co["x"] < -100:
            continue
        pid = p["participants"][0]["athlete"]["id"]
        if pid not in names:
            continue
        n, t = names[pid]
        q, clk = p["period"]["number"], clock(p["clock"]["displayValue"])
        made = 1 if p.get("scoringPlay") else 0
        v = p.get("pointsAttempted") or (3 if "three point" in p["text"].lower() else 2)
        import re as _re
        mft = _re.search(r"(\d+)-foot", p["text"])
        x, y = co["x"] - 25, co["y"]
        d = int(mft.group(1)) if mft else round((x * x + y * y) ** 0.5)
        is_a1 = 1 if made and (q, clk) in set(map(tuple, a1.get(n, []))) else 0
        dv = p["clock"]["displayValue"]
        try:  # rzut z ≤ 1 s na zegarze = na syrenę (mapa: czerwone światło na tablicy)
            secs = int(dv.split(":")[0]) * 60 + float(dv.split(":")[1]) if ":" in dv else float(dv)
        except ValueError:
            secs = 99
        out.setdefault(n, {"t": t, "shots": []})["shots"].append(
            [q, clk, made, v, x * 10, y * 10 - 2, d, p["type"]["text"], is_a1, 1 if secs <= 1.0 else 0])
    for p in box(sm):
        if p["name"] in out:
            out[p["name"]].update(pts=p["pts"], ft="%d/%d" % (p["ftm"], p["fta"]), pos=KNOWN_POS.get(p["name"], p["pos"]))
    return out


def team_side(sm, home_away):
    comp = sm["header"]["competitions"][0]
    c = [x for x in comp["competitors"] if x["homeAway"] == home_away][0]
    t = tri(c["team"]["abbreviation"])
    q = [int(l["displayValue"]) for l in c.get("linescores", [])]
    bx, dnp = [], []
    for tm in sm["boxscore"]["players"]:
        if tri(tm["team"]["abbreviation"]) != t:
            continue
        for a in tm["statistics"][0]["athletes"]:
            if a.get("didNotPlay") or not a.get("stats"):
                dnp.append({"name": a["athlete"]["displayName"], "reason": a.get("reason", "")})
    for p in box(sm):
        if p["t"] != t:
            continue
        bx.append({k: p[k] for k in ("name", "pts", "reb", "ast", "stl", "blk", "fgm", "fga", "tpm", "tpa", "to", "min")}
                  | {"st": 1 if p["starter"] else 0, "oreb": p["oreb"], "ftm": p["ftm"], "fta": p["fta"], "pf": p["pf"]})
    ts = {s["name"]: s["displayValue"] for tm in sm["boxscore"]["teams"] if tri(tm["team"]["abbreviation"]) == t
          for s in tm["statistics"]}
    tpm, tpa = _ma(ts["threePointFieldGoalsMade-threePointFieldGoalsAttempted"])
    bench = sum(p["pts"] for p in bx if not p["st"])
    side = {"t": t, "s": int(c["score"]), "q": q, "box": bx, "dnp": dnp,
            "ts": [int(ts.get("pointsInPaint", 0)), tpm, tpa, int(ts.get("fastBreakPoints", 0)), bench,
                   int(ts["totalRebounds"]), int(ts.get("totalTurnovers", ts.get("turnovers", 0)))],
            "_fg": _ma(ts["fieldGoalsMade-fieldGoalsAttempted"]), "_largest_lead": int(ts.get("largestLead", 0) or 0)}
    rec = [r["summary"] for r in c.get("record", []) if r.get("type") == "total"]
    if rec:
        side["record"] = rec[0]
    return side


def check(g):
    """KONTROLA przed publikacją. Zwraca listę błędów (pusta = OK)."""
    err = []
    for k in ("away", "home"):
        s = g[k]
        if sum(p["pts"] for p in s["box"]) != s["s"]:
            err.append("%s: suma PTS %d != wynik %d" % (s["t"], sum(p["pts"] for p in s["box"]), s["s"]))
        if sum(s["q"]) != s["s"]:
            err.append("%s: suma kwart != wynik" % s["t"])
        if sum(p["fgm"] for p in s["box"]) != s["_fg"][0] or sum(p["fga"] for p in s["box"]) != s["_fg"][1]:
            err.append("%s: FG z box != FG drużyny" % s["t"])
        if sum(p["tpm"] for p in s["box"]) != s["ts"][1]:
            err.append("%s: 3PM z box != drużyny" % s["t"])
        mins = sum(p["min"] for p in s["box"])
        exp = 240 + 25 * max(0, len(s["q"]) - 4)
        if abs(mins - exp) > 6:  # ESPN podaje pełne minuty
            err.append("%s: suma minut %d, oczekiwane ≈%d" % (s["t"], mins, exp))
    for n, p in g.get("shots", {}).items():
        b = [x for k in ("away", "home") for x in g[k]["box"] if x["name"] == n]
        if b and (len(p["shots"]) != b[0]["fga"] or sum(s[2] for s in p["shots"]) != b[0]["fgm"]):
            err.append("%s: rzuty w play-by-play (%d/%d) != box (%d/%d)" % (
                n, sum(s[2] for s in p["shots"]), len(p["shots"]), b[0]["fgm"], b[0]["fga"]))
    return err


def _lead_changes(sm, lead_hist):
    """Zmiany prowadzenia: oficjalna liczba ESPN (leadChanges) — liczy też zmianę przez remis, jak NBA.
    (Do 21.12 liczyliśmy tylko bezpośrednie przeskoki, np. Jazz–Cavs 20.12: 10 zamiast 12.) Zapasowo to samo z akcji."""
    for t in (sm.get("boxscore") or {}).get("teams", []):
        for s in t.get("statistics", []):
            if s.get("name") == "leadChanges":
                try:
                    return int(s.get("displayValue"))
                except (TypeError, ValueError):
                    pass
    lc, side = 0, 0
    for x in lead_hist:
        s_ = (x[2] > 0) - (x[2] < 0)
        if s_ and side and s_ != side:
            lc += 1
        if s_:
            side = s_
    return lc


def facts(sm):
    """Surowe fakty do „Warto wiedzieć” — tylko policzone z play-by-play, Claude wybiera i opisuje."""
    names = {p["id"]: (p["name"], p["t"]) for p in box(sm)}
    comp = sm["header"]["competitions"][0]
    tid = {c["team"]["id"]: tri(c["team"]["abbreviation"]) for c in comp["competitors"]}
    pq = defaultdict(lambda: defaultdict(lambda: [0, 0, 0, 0, 0]))  # pts, fgm, fga, tpm, tpa per kwarta
    runs, cur_t, cur, start = [], None, 0, None
    score = {t: 0 for t in tid.values()}
    lead_hist = []
    last = {}
    ejected = []
    for p in sm.get("plays", []):
        q = p["period"]["number"]
        txt = p["type"]["text"]
        if "ejected" in p.get("text", "").lower() or "Ejection" in txt:
            ejected.append(p.get("text"))
        if not p.get("participants"):
            continue
        pid = p["participants"][0]["athlete"]["id"]
        if pid not in names:
            continue
        n, t = names[pid]
        if p.get("shootingPlay"):
            sv = p.get("scoreValue", 0) if p.get("scoringPlay") else 0
            r = pq[n][q]
            r[0] += sv
            if "Free Throw" not in txt:
                r[2] += 1; r[1] += 1 if p.get("scoringPlay") else 0
                if (p.get("pointsAttempted") or 2) == 3:
                    r[4] += 1; r[3] += 1 if p.get("scoringPlay") else 0
            if sv:
                score[t] += sv
                if t == cur_t:
                    cur += sv
                else:
                    if cur_t and cur >= 8:
                        runs.append({"t": cur_t, "run": cur, "from": start, "to": last.get("pos")})
                    cur_t, cur, start = t, sv, (q, clock(p["clock"]["displayValue"]))
                last["pos"] = (q, clock(p["clock"]["displayValue"]))
                a, h = list(tid.values())
                lead_hist.append((q, clock(p["clock"]["displayValue"]), score[a] - score[h]))
    if cur_t and cur >= 8:
        runs.append({"t": cur_t, "run": cur, "from": start, "to": last.get("pos")})
    a, h = list(tid.values())
    max_a = max([x[2] for x in lead_hist] + [0]); max_h = -min([x[2] for x in lead_hist] + [0])
    return {"quarters": {n: {q: dict(zip(("pts", "fgm", "fga", "tpm", "tpa"), v)) for q, v in qs.items()} for n, qs in pq.items()},
            "runs": sorted(runs, key=lambda r: -r["run"])[:5],
            "max_lead": {a: max_a, h: max_h}, "ejections": ejected,
            "lead_changes": _lead_changes(sm, lead_hist)}


def last_results(team_id, t, n=5):
    """Ostatnie n wyników drużyny, od najstarszego: np. "WWLWL" (terminarz ESPN)."""
    try:
        sc = get(f"{BASE}/site/v2/sports/basketball/nba/teams/{team_id}/schedule")
    except Exception:
        return ""
    out = []
    for ev in sc.get("events", []):
        c = ev["competitions"][0]
        if not c["status"]["type"].get("completed"):
            continue
        me = [x for x in c["competitors"] if x["team"]["id"] == str(team_id)]
        if me and me[0].get("winner") is not None:
            out.append("W" if me[0]["winner"] else "L")
    return "".join(out[-n:])


def standings():
    d = get(f"{BASE}/v2/sports/basketball/nba/standings")
    out = {}
    for c in d.get("children", []):
        conf = "east" if "East" in c["name"] else "west"
        rows = []
        for e_ in c["standings"]["entries"]:
            s = {x["name"]: x.get("value") for x in e_["stats"]}
            sd = {x["name"]: x.get("displayValue") for x in e_["stats"]}
            rows.append({"t": tri(e_["team"]["abbreviation"]), "w": int(s["wins"]), "l": int(s["losses"]),
                         "seed": int(s.get("playoffSeed") or 0), "_streak": sd.get("streak", ""),
                         "ppg": round(float(s.get("avgPointsFor") or 0), 1), "opp": round(float(s.get("avgPointsAgainst") or 0), 1),
                         "last5": last_results(e_["team"]["id"], tri(e_["team"]["abbreviation"]))})
        rows.sort(key=lambda r: (r["seed"] or 99, -r["w"] / max(1, r["w"] + r["l"])))
        for i, r in enumerate(rows, 1):
            r["rank"] = i
            r.pop("seed")
        out[conf] = rows
    return out


def is_cold(p):
    """Ta sama reguła co ❄️ w build.py."""
    gs = p["pts"] + 0.4 * p["fgm"] - 0.7 * p["fga"] + 0.3 * p["reb"] + 0.7 * p["ast"] + p["stl"] + 0.7 * p["blk"] - p["to"]
    return p["min"] >= 15 and gs <= 3 and (p["fga"] >= 6 or p["to"] >= 4)


_SCHED = {}


def missed_before(aid, team_id, game_date):
    """Ile meczów drużyny zawodnik opuścił tuż przed tym meczem (0 = grał w poprzednim). Dane: gamelog + terminarz ESPN."""
    try:
        gl = gamelog(aid)
        mine = sorted(v["gameDate"][:16] for v in gl.get("events", {}).values() if v["gameDate"][:16] < game_date[:16])
        if not mine:
            return 0
        return sum(1 for d in _sched(team_id) if mine[-1] < d[:16] < game_date[:16])
    except Exception:
        return 0


def _sched(team_id):
    if team_id not in _SCHED:
        sc = get(f"{BASE}/site/v2/sports/basketball/nba/teams/{team_id}/schedule")
        _SCHED[team_id] = sorted(e_["date"] for e_ in sc.get("events", []))
    return _SCHED[team_id]


def rest_days(team_id, game_date):
    """Dni odpoczynku przed meczem (0 = back-to-back). None przy pierwszym meczu sezonu."""
    from datetime import datetime
    try:
        prev = [d for d in _sched(team_id) if d[:16] < game_date[:16]]
        if not prev:
            return None
        f = lambda x: datetime.strptime(x[:16], "%Y-%m-%dT%H:%M")
        return max(0, round((f(game_date) - f(prev[-1])).total_seconds() / 86400) - 1)
    except Exception:
        return None


def context(sm):
    """Kontekst meczu do analiz: linie bukmacherskie (przed meczem), prawdopodobieństwo wygranej w trakcie, sędziowie,
    frekwencja, seria sezonowa, odpoczynek, newsy ESPN z dnia."""
    comp = sm["header"]["competitions"][0]
    gd = comp["date"]
    out = {}
    pc = (sm.get("pickcenter") or [{}])[0]
    if pc:
        out["odds"] = {"provider": (pc.get("provider") or {}).get("name", ""), "details": pc.get("details", ""),
                       "spread": pc.get("spread"), "ou": pc.get("overUnder"),
                       "ml_away": (pc.get("awayTeamOdds") or {}).get("moneyLine"),
                       "ml_home": (pc.get("homeTeamOdds") or {}).get("moneyLine")}
    wp = sm.get("winprobability") or []
    out["wp_home"] = [round(100 * x.get("homeWinPercentage", 0)) for x in wp]  # % wygranej gospodarzy po każdej akcji
    gi = sm.get("gameInfo") or {}
    out["officials"] = [o.get("fullName", "") for o in gi.get("officials", [])]
    out["attendance"] = gi.get("attendance")
    out["city"] = ((gi.get("venue") or {}).get("address") or {}).get("city", "")
    ss = (sm.get("seasonseries") or [{}])[0]
    out["series"] = ss.get("summary", "")
    tid = {c["homeAway"]: c["team"]["id"] for c in comp["competitors"]}
    out["rest_away"], out["rest_home"] = rest_days(tid["away"], gd), rest_days(tid["home"], gd)
    # tylko newsy, które coś zmieniają: wymiany, kontuzje, zawieszenia, zwolnienia, kontrakty, afery
    KEY = ("trade", "traded", "deal", "injur", "out for", "surgery", "torn", "sprain", "fracture", "suspend", "fine",
           "waive", "sign", "extension", "fired", "investigat", "arrest", "ejected", "acquire", "buyout")
    out["news"] = [h for h in (n.get("headline", "") for n in (sm.get("news") or {}).get("articles", []))
                   if any(k in h.lower() for k in KEY)][:5]
    return out


_GL = {}


def gamelog(aid):
    """Gamelog zawodnika z ESPN (cache w obrębie przebiegu)."""
    if aid not in _GL:
        try:
            _GL[aid] = get(f"{BASE}/common/v3/sports/basketball/nba/athletes/{aid}/gamelog")
        except Exception:
            _GL[aid] = {}
    return _GL[aid]


def prefetch_gamelogs(aids, workers=8):
    from concurrent.futures import ThreadPoolExecutor
    todo = [a for a in dict.fromkeys(aids) if a not in _GL]
    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(gamelog, todo))


def stories(sm, min_minutes=10):
    """Historie z gamelogów (21.12, użytkownik woli je od „rekordów na siłę”):
    new_team = pierwszy mecz w nowej drużynie (poprzedni mecz w sezonie w innych barwach),
    vs_former = pierwszy mecz przeciw drużynie, w której grał wcześniej w tym sezonie,
    return = powrót po ≥ 3 opuszczonych meczach drużyny."""
    eid = sm["header"]["id"]
    gd = sm["header"]["competitions"][0]["date"]
    tids = {tri(t["team"]["abbreviation"]): t["team"]["id"] for t in sm["boxscore"]["players"]}
    pl = [p for p in box(sm) if p["min"] >= min_minutes]
    prefetch_gamelogs([p["id"] for p in pl])
    out = []
    for p in pl:
        ev = gamelog(p["id"]).get("events", {})
        rows = sorted(ev.values(), key=lambda v: v["gameDate"])
        prev = [v for v in rows if v["gameDate"][:16] < gd[:16] and v.get("id") != eid]
        if not prev:
            continue
        cur_team = p["t"]
        prev_team = tri((prev[-1].get("team") or {}).get("abbreviation", cur_team))
        if prev_team != cur_team:
            out.append({"type": "new_team", "name": p["name"], "t": cur_team, "from": prev_team,
                        "line": "%d PTS · %d REB · %d AST" % (p["pts"], p["reb"], p["ast"])})
        opp = [t for t in tids if t != cur_team][0]
        teams_before = {tri((v.get("team") or {}).get("abbreviation", "")) for v in prev}
        vs_before = {tri((v.get("opponent") or {}).get("abbreviation", "")) for v in prev
                     if tri((v.get("team") or {}).get("abbreviation", "")) == cur_team}
        if prev_team != cur_team and opp == prev_team:
            out[-1]["vs_former"] = True  # pierwszy mecz w nowych barwach i to od razu przeciw byłej drużynie
        elif opp in teams_before and opp != cur_team and opp not in vs_before:
            out.append({"type": "vs_former", "name": p["name"], "t": cur_team, "vs": opp,
                        "line": "%d PTS · %d REB · %d AST" % (p["pts"], p["reb"], p["ast"])})
        if prev_team == cur_team:
            n = missed_before(p["id"], tids.get(cur_team), gd)
            if n >= 3:
                out.append({"type": "return", "name": p["name"], "t": cur_team, "missed": n,
                            "line": "%d PTS w %d min" % (p["pts"], p["min"])})
    return out


def tonight(date):
    """Mecze nadchodzącej nocy (data USA RRRRMMDD) z godziną w Polsce. early = start do 1:30 czasu polskiego."""
    from datetime import datetime
    from zoneinfo import ZoneInfo
    out = []
    for ev in scoreboard(date):
        c = ev["competitions"][0]
        tm = {x["homeAway"]: tri(x["team"]["abbreviation"]) for x in c["competitors"]}
        dt = datetime.strptime(ev["date"][:16], "%Y-%m-%dT%H:%M").replace(tzinfo=ZoneInfo("UTC")).astimezone(ZoneInfo("Europe/Warsaw"))
        out.append({"a": tm["away"], "h": tm["home"], "pl": dt.strftime("%H:%M"), "day": dt.strftime("%Y-%m-%d"),
                    "early": dt.hour < 1 or (dt.hour == 1 and dt.minute <= 30) or dt.hour >= 12})
    return sorted(out, key=lambda x: (x["day"], x["pl"]))


def season_highs(sm, top=8):
    """Rekordy sezonu (sprawdzone na gamelogu ESPN): dla najlepszych zawodników meczu porównuje PTS/REB/AST/3PM/BLK/STL
    z ich wcześniejszymi meczami w tym sezonie. Zwraca [{name, t, stat, value, prev_max, games}] tylko gdy value > prev_max."""
    eid = sm["header"]["id"]
    out = []
    pl = sorted(box(sm), key=lambda p: -gmsc(p))[:top]
    for p in pl:
        gl = gamelog(p["id"])
        if not gl:
            continue
        lab = gl.get("labels", [])
        rows = [e_ for stt in gl.get("seasonTypes", []) if "Regular" in stt.get("displayName", "")
                for c in stt.get("categories", []) for e_ in c.get("events", []) if e_["eventId"] != eid]
        if len(rows) < 5:
            continue
        def col(name, r):
            v = dict(zip(lab, r["stats"])).get(name, "0")
            return int(v.split("-")[0]) if "-" in str(v) else int(float(v or 0))
        cur = {"PTS": p["pts"], "REB": p["reb"], "AST": p["ast"], "3PT": p["tpm"], "BLK": p["blk"], "STL": p["stl"]}
        floor = {"PTS": 20, "REB": 10, "AST": 8, "3PT": 4, "BLK": 3, "STL": 3}
        for k, v in cur.items():
            prev = max(col(k, r) for r in rows)
            if v > prev and v >= floor[k]:
                out.append({"name": p["name"], "t": p["t"], "stat": k, "value": v, "prev_max": prev, "games": len(rows) + 1})
    return out


# ---------------------------------------------------------------------------
# PLAY-BY-PLAY (21.12): zwarty zapis WSZYSTKICH akcji meczu — materiał do nauki (końcówki z widoku trenera, symulacje rzutów)
# i źródło krzywej meczu. Plik na noc: data/pbp/RRRR-MM-DD.json.gz (opis kolumn: data/pbp/README.md).
PBP_COLS = ["q", "sec", "team", "type", "who", "pts_att", "made", "x", "y", "away", "home", "wp"]
_NOEV = ("Substitution", "Timeout", "End Period", "End Game", "Jumpball", "Challenge", "Replay", "Ejection")
_SM = {}  # espn_id -> summary z night(), żeby save_archive nie pobierało drugi raz


def pbp_compact(sm):
    """Mecz jako zwarta tabela akcji (kolumny PBP_COLS). Zwraca (mecz, {id typu: nazwa typu ESPN})."""
    comp = sm["header"]["competitions"][0]
    tid = {c["team"]["id"]: tri(c["team"]["abbreviation"]) for c in comp["competitors"]}
    ha = {c["homeAway"]: tri(c["team"]["abbreviation"]) for c in comp["competitors"]}
    players, idx = [], {}
    for t in sm["boxscore"]["players"]:
        for a in t["statistics"][0]["athletes"]:
            ath = a["athlete"]
            idx[ath["id"]] = len(players)
            players.append([ath["id"], ath["displayName"], tri(t["team"]["abbreviation"]),
                            (ath.get("position") or {}).get("abbreviation", ""), 1 if a.get("starter") else 0])
    wp = {w["playId"]: w.get("homeWinPercentage") for w in sm.get("winprobability") or []}
    types, rows = {}, []
    for p in sm.get("plays", []):
        ty = p["type"]
        types[ty["id"]] = ty["text"].replace("\n", " ")
        who = []
        for x in p.get("participants", []):
            aid = x["athlete"]["id"]
            if aid not in idx:
                idx[aid] = len(players)
                players.append([aid, "", tid.get((p.get("team") or {}).get("id"), ""), "", 0])
            who.append(idx[aid])
        shot = bool(p.get("shootingPlay"))
        co = p.get("coordinate") or {}
        ok = co.get("x") is not None and co["x"] > -100 and co.get("y") is not None and co["y"] > -100 and (
            (shot and "Free Throw" not in ty["text"])  # rzut: miejsce rzutu (kosz rzucającego)
            or any(k in ty["text"] for k in ("Turnover", "Foul", "Traveling", "Charge")))  # 22.12: strata/faul — miejsce w połowie drużyny z piłką
        sec = _secs(p["clock"]["displayValue"])
        w = wp.get(p["id"])
        rows.append([p["period"]["number"], int(sec) if sec == int(sec) else round(sec, 1),
                     tid.get((p.get("team") or {}).get("id"), ""), int(ty["id"]), who,
                     (p.get("pointsAttempted") or (3 if "three point" in p.get("text", "").lower() else 2 if shot else 0)) if shot else 0,
                     1 if (shot and p.get("scoringPlay")) else 0,
                     co["x"] if ok else None, co["y"] if ok else None,
                     p.get("awayScore", 0), p.get("homeScore", 0), round(w, 3) if w is not None else None])
    fa, fh = (rows[-1][9], rows[-1][10]) if rows else (0, 0)
    close = 0
    for r in rows:  # wyrównana końcówka: ostatnie 2 min 4. kwarty przy różnicy ≤ 5 albo dogrywka
        if (r[0] == 4 and r[1] <= 120 and abs(r[9] - r[10]) <= 5) or r[0] > 4:
            close = 1
            break
    pts = {ha.get("away"): 0, ha.get("home"): 0}
    for r in rows:
        if r[6] and r[2] in pts:
            pts[r[2]] += r[5]
    check = 1 if [pts[ha.get("away")], pts[ha.get("home")]] == [fa, fh] else 0  # ok. 3% meczów: błędy kolejności/punktów u ESPN
    game = {"id": comp.get("id") or sm["header"].get("id"), "date": comp.get("date", ""), "away": ha.get("away"), "home": ha.get("home"),
            "final": [fa, fh], "close": close, "check": check, "players": players, "plays": rows}
    return game, types


def _el(q, sec):
    """Czas od początku meczu w sekundach (kwarty po 12 min, dogrywki po 5)."""
    return (q - 1) * 720 + 720 - sec if q <= 4 else 2880 + (q - 5) * 300 + 300 - sec


def _when(q, sec, last_q):
    if q == last_q and q >= 4 and sec < 60:
        if sec < 10 and abs(sec - round(sec)) >= 0.05:  # ESPN podaje dziesiąte części sekundy w ostatniej minucie
            return "%s s przed końcem" % ("%.1f" % sec).replace(".", ",")
        return "%d s przed końcem" % max(1, round(sec))
    m = "%d:%02d" % (int(sec) // 60, int(sec) % 60)
    if sec < 1:  # rzut równo z syreną: 0:00,5 jak na tablicy wyników (29.12: było „0:00”, choć zostało pół sekundy)
        m = "0:00,%d" % min(9, round(sec * 10))
    if q <= 4:
        return "%d. kwarta, %s" % (q, m)
    return ("dogrywka, %s" % m) if q == 5 else ("%d. dogrywka, %s" % (q - 4, m))


# rodzaj rzutu po polsku: (słowo w typie ESPN, „trafia …”, „nie trafia …”)
_SHOT_PL = [("Free Throw", "trafia rzut wolny", "nie trafia rzutu wolnego"),
            ("Heave", "trafia z połowy boiska", "nie trafia z połowy boiska"),
            ("Dunk", "kończy wsadem", "nie trafia wsadu"),
            ("Tip", "dobija piłkę", "nie trafia dobitki"), ("Putback", "dobija piłkę", "nie trafia dobitki"),
            ("Hook", "trafia rzutem hakiem", "nie trafia rzutu hakiem"),
            ("Layup", "kończy dwutaktem", "nie trafia dwutaktu"), ("Finger Roll", "kończy dwutaktem", "nie trafia dwutaktu")]


def opis(r, prev, game, types):
    """Akcja po polsku z danych (bez angielskiego opisu ESPN). r/prev = wiersze PBP_COLS (prev: akcja przed nią)."""
    q, sec, team, ty, who, pa, made = r[:7]
    tt = types.get(str(ty), "")
    nm = lambda i: game["players"][i][1] if i < len(game["players"]) else ""
    p0 = nm(who[0]) if who else ""
    p1 = nm(who[1]) if len(who) > 1 else ""
    if pa:
        if pa == 3 and "Free Throw" not in tt:
            hit, miss = "trafia trójkę", "nie trafia trójki"
        else:
            hit, miss = next(((h, m) for k, h, m in _SHOT_PL if k in tt), ("trafia z półdystansu", "nie trafia z półdystansu"))
        if made:
            return "%s %s" % (p0, hit) + ((" (asysta: %s)" % p1) if p1 and "Free Throw" not in tt else "")
        if p1:
            return "blok: %s (rzucał %s)" % (p1, p0)
        own, opp = (prev[9], prev[10]) if team == game["away"] else (prev[10], prev[9])
        gap = opp - own  # ile brakowało przed rzutem
        tail = " na remis" if gap > 0 and pa == gap else (" na prowadzenie" if 0 <= gap < pa else "")
        return "%s %s%s" % (p0, miss, tail)
    if "Turnover" in tt or "Traveling" in tt:
        return ("przechwyt: %s (strata: %s)" % (p1, p0)) if p1 else ("strata: %s" % (p0 or team))
    if "Rebound" in tt:
        kind = "w ataku" if "Offensive" in tt else "w obronie"
        return ("zbiórka %s: %s" % (kind, p0)) if p0 else ("zbiórka %s (%s)" % (kind, team))
    if "Foul" in tt:
        return "faul: %s" % (p0 or team)
    return p0 or team


def _ft_phrase(k, n):
    if n == 1:
        return "trafia rzut wolny" if k else "nie trafia rzutu wolnego"
    if k == n:
        return "trafia oba rzuty wolne" if n == 2 else "trafia wszystkie %d rzuty wolne" % n
    if k == 0:
        return "nie trafia żadnego z %d rzutów wolnych" % n
    return "trafia %d z %d rzutów wolnych" % (k, n)


def opis_akcji(cl, prev, game, types):
    """Akcja = wszystkie wiersze z tej samej sekundy (np. faul + zmiany + 2 rzuty wolne; rzut + faul + wolny = and-one).
    Zwraca (opis, dopisek, wykonawca)."""
    tt = lambda r: types.get(str(r[3]), "")
    nm = lambda i: game["players"][i][1] if i < len(game["players"]) else ""
    fts = [r for r in cl if r[5] and "Free Throw" in tt(r)]
    fgs = [r for r in cl if r[5] and "Free Throw" not in tt(r)]
    fouls = [r for r in cl if "Foul" in tt(r) and not r[5]]
    if fts and fts[0][4]:
        who = fts[0][4][0]
        own = [r for r in fts if r[4] and r[4][0] == who]
        n = len(own)
        k = sum(r[6] for r in own)
        and1 = [r for r in fgs if r[6] and r[4] and r[4][0] == who]
        if and1:
            base = opis(and1[-1], prev, game, types)
            base = base.replace(" (asysta", " z faulem (asysta", 1) if " (asysta" in base else base + " z faulem"
            return base, (" i dokłada rzut wolny" if k else ", ale nie trafia rzutu wolnego"), nm(who)
        if any("Technical" in tt(r) for r in own):
            return "%s: rzut wolny techniczny — %s" % (nm(who), "celny" if k else "niecelny"), "", nm(who)
        how = "po faulu taktycznym " if any("Take" in tt(r) for r in fouls) else ""
        lead = ("wywalcza faul i " if not how else "")
        return ("%s%s %s%s" % (how.capitalize() if how else "", nm(who), lead, _ft_phrase(k, n))).strip(), "", nm(who)
    for pick in (fgs, [r for r in cl if "Turnover" in tt(r) or "Traveling" in tt(r)], [r for r in cl if "Rebound" in tt(r)], fouls, cl):
        if pick:
            r = pick[-1]
            actor = ""
            if r[4]:
                actor = nm(r[4][1]) if (len(r[4]) > 1 and (("Turnover" in tt(r) or "Traveling" in tt(r)) or (r[5] and not r[6]))) else nm(r[4][0])
            return opis(r, prev, game, types), "", actor
    return "", "", ""


def wp_curve(game, types, min_low=0.35):
    """Krzywa szans na zwycięstwo (model ESPN) do sekcji „Przebieg meczu” + znaczniki.
    ESPN ma pojedyncze błędne wiersze (np. 58% przy +3 i 0,0 s, skoki przy końcach kwart i zmianach), więc:
    bierzemy tylko prawdziwe akcje (zmiany, przerwy, końce kwart pomijamy — ich zmiana szans przechodzi na następną akcję),
    mediana z 5 kolejnych wartości, ostatni punkt = wynik. Akcja = wszystko z tej samej sekundy (faul + zmiany + rzuty wolne
    to jedna akcja), więc wywalczone rzuty wolne też mogą być akcją meczu. Zwraca None, gdy ESPN nie ma danych."""
    rows = game["plays"]
    tt = lambda r: types.get(str(r[3]), "")
    ev = [i for i, r in enumerate(rows) if r[11] is not None and not any(k in tt(r) for k in _NOEV)]
    if len(ev) < 50:
        return None
    raw = [rows[i][11] for i in ev]
    med = [sorted(raw[max(0, k - 2):k + 3])[len(raw[max(0, k - 2):k + 3]) // 2] for k in range(len(raw))]
    fa, fh = game["final"]
    if fa == fh:
        return None
    home_won = fh > fa
    win, los = (game["home"], game["away"]) if home_won else (game["away"], game["home"])
    med[-1] = 1.0 if home_won else 0.0
    W = [m if home_won else 1 - m for m in med]
    last_q = max(r[0] for r in rows)
    T = _el(last_q, 0)
    pts = []
    for k, i in enumerate(ev):
        r = rows[i]
        t = round(_el(r[0], r[1]))
        if pts and k < len(ev) - 1 and abs(med[k] - pts[-1][1] / 1000) < 0.004 and (r[9], r[10]) == tuple(pts[-1][2:]):
            continue
        pts.append([t, round(med[k] * 1000), r[9], r[10]])
    pts.insert(0, [0, pts[0][1], 0, 0])
    pos_of = {i: k for k, i in enumerate(ev)}

    # akcje: kolejne wiersze z tą samą sekundą gry
    clusters, cur = [], []
    for i, r in enumerate(rows):
        if cur and (r[0], r[1]) != (rows[cur[0]][0], rows[cur[0]][1]):
            clusters.append(cur)
            cur = []
        cur.append(i)
    if cur:
        clusters.append(cur)
    cl_of = {i: c for c in clusters for i in c}

    def w_after(c):  # szansa zwycięzcy po akcji = po jej ostatnim prawdziwym wierszu
        ks = [pos_of[i] for i in c if i in pos_of]
        return W[ks[-1]] if ks else None

    def at_cluster(c, kind):
        last = rows[c[-1]]
        first = c[0]
        prev = rows[first - 1] if first else rows[first]
        ks = [pos_of[i] for i in c if i in pos_of]
        txt, tail, actor = opis_akcji([rows[i] for i in c], prev, game, types)
        return {"k": kind, "t": round(_el(last[0], last[1])), "w": round(med[ks[-1]] * 1000) if ks else 500,
                "when": _when(last[0], last[1], last_q), "txt": txt + tail, "who": actor, "a": last[9], "h": last[10]}

    def fav(c):
        cr = [rows[i] for i in c]
        prev = rows[c[0] - 1] if c[0] else cr[0]
        dw = (cr[-1][10] - prev[10], cr[-1][9] - prev[9]) if home_won else (cr[-1][9] - prev[9], cr[-1][10] - prev[10])
        if dw[0] != dw[1]:
            return dw[0] > dw[1]  # więcej punktów zwycięzcy w tej akcji
        for r in cr:
            if r[5] and not r[6] and r[2] == los:
                return True  # pudło przegranego
            if ("Turnover" in tt(r) or "Traveling" in tt(r)) and r[2] == los:
                return True
            if "Rebound" in tt(r) and r[2] == win:
                return True
        return False

    final_c = cl_of[ev[-1]]
    best, key = 0.0, None
    prev_w = W[0]
    for c in clusters:
        wa = w_after(c)
        if wa is None:
            continue
        dw = wa - prev_w
        if c is not final_c and dw > best and fav(c):
            best, key = dw, c
        if c is not final_c:
            prev_w = wa
    marks = []
    if key is not None:
        m = at_cluster(key, "key")
        ks = [pos_of[i] for i in key if i in pos_of]
        before = [k for k in range(len(ev)) if ev[k] < key[0]]
        m.update(w0=round((W[before[-1]] if before else W[0]) * 100), w1=round(W[ks[-1]] * 100))
        marks.append(m)
    lk = None  # akcja, po której zwycięzca prowadził już do końca
    for k2, i in enumerate(ev):
        r = rows[i]
        d = (r[10] - r[9]) * (1 if home_won else -1)
        if d > 0 and lk is None and r[6]:
            lk = i
        if d <= 0:
            lk = None
    if lk is not None and (key is None or cl_of[lk] is not key):
        marks.append(at_cluster(cl_of[lk], "lead"))
    kl = min(range(len(W) - 1), key=lambda k: W[k])
    margin = lambda r: (r[9] - r[10]) * (1 if home_won else -1)  # >0: prowadzi przegrany
    los_max = max([margin(r) for r in rows] + [0])
    if W[kl] < min_low:
        r = rows[ev[kl]]
        marks.append({"k": "low", "t": round(_el(r[0], r[1])), "w": round(med[kl] * 1000), "when": _when(r[0], r[1], last_q),
                      "a": r[9], "h": r[10], "pct": round(W[kl] * 100), "peak": round((1 - W[kl]) * 100), "lead": margin(r)})
    # serie: punkty bez odpowiedzi (≥ 10), dwie największe
    runs, cur_t, cur_p, r0, r1, sc0 = [], None, 0, None, None, (0, 0)
    prev = (0, 0)
    for r in rows:
        if r[6] and r[5] and r[2]:
            if r[2] == cur_t:
                cur_p += r[5]
                r1 = r
            else:
                if cur_t and cur_p >= 10:
                    runs.append({"team": cur_t, "pts": cur_p, "t0": round(_el(r0[0], r0[1])), "t1": round(_el(r1[0], r1[1])),
                                 "when": _span(r0, r1, last_q), "a0": sc0[0], "h0": sc0[1], "a1": r1[9], "h1": r1[10]})
                cur_t, cur_p, r0, r1, sc0 = r[2], r[5], r, r, prev
        prev = (r[9], r[10])
    if cur_t and cur_p >= 10:
        runs.append({"team": cur_t, "pts": cur_p, "t0": round(_el(r0[0], r0[1])), "t1": round(_el(r1[0], r1[1])),
                     "when": _span(r0, r1, last_q), "a0": sc0[0], "h0": sc0[1], "a1": r1[9], "h1": r1[10]})
    runs = sorted(sorted(runs, key=lambda x: (-x["pts"], x["t0"]))[:2], key=lambda x: x["t0"])
    # gorąca ręka: najwięcej punktów jednego zawodnika w jednej kwarcie (≥ 12)
    pq = {}
    for r in rows:
        if r[5] and r[4]:
            d = pq.setdefault((r[4][0], r[0]), [0, 0, 0, 0, 0, None])
            if r[6]:
                d[0] += r[5]
                d[5] = r
            if "Free Throw" not in tt(r):
                d[2] += 1
                d[1] += r[6]
                if r[5] == 3:
                    d[4] += 1
                    d[3] += r[6]
    hot = max(pq.items(), key=lambda kv: (kv[1][0], -kv[0][1]), default=None)
    if hot and hot[1][0] >= 12 and hot[1][5] is not None:
        (pi, q), (p_, fgm, fga, tpm, tpa, lr) = hot
        tm = round(_el(q, 360 if q <= 4 else 150))  # środek kwarty, której dotyczy (nie tłoczy się z końcówką)
        k = max([kk for kk in range(len(ev)) if _el(rows[ev[kk]][0], rows[ev[kk]][1]) <= tm] or [0])
        qn = ("%d. kwarcie" % q) if q <= 4 else ("dogrywce" if q == 5 else "%d. dogrywce" % (q - 4))
        marks.append({"k": "hot", "t": tm, "w": round(med[k] * 1000), "name": game["players"][pi][1],
                      "team": game["players"][pi][2], "pts": p_, "q": qn,
                      "line": "%d/%d z gry" % (fgm, fga) + ((", %d/%d za 3" % (tpm, tpa)) if tpa else "")})
    lc = ties = 0
    lead_t = {game["away"]: 0, game["home"]: 0}
    mx = {game["away"]: 0, game["home"]: 0}
    side, prev_t, prev_m = 0, 0, 0
    for r in rows:
        t = _el(r[0], r[1])
        if prev_m:
            lead_t[game["home"] if prev_m > 0 else game["away"]] += max(0, t - prev_t)
        prev_t = t
        m = r[10] - r[9]
        if m != prev_m:
            if m == 0 and (r[9] or r[10]):
                ties += 1
            s_ = (m > 0) - (m < 0)
            if s_ and side and s_ != side:
                lc += 1
            if s_:
                side = s_
            prev_m = m
        if m > 0:
            mx[game["home"]] = max(mx[game["home"]], m)
        elif m < 0:
            mx[game["away"]] = max(mx[game["away"]], -m)
    stats = {"lc": lc, "ties": ties, "max": mx, "lead_t": {k: round(v) for k, v in lead_t.items()}}
    close = game.get("close", 0) or last_q > 4
    show = bool(close or W[kl] <= 0.30 or los_max >= 10)  # końcówka/dogrywka, comeback (≤ 30%) albo załamanie (roztrwonione ≥ 10 pkt)
    return {"T": T, "p": ";".join(",".join(map(str, x)) for x in pts), "winner": win, "loser": los,
            "marks": sorted(marks, key=lambda m: m["t"]), "runs": runs, "show": show, "stats": stats,
            "why": {"close": int(bool(close)), "wmin": round(W[kl] * 100), "los_max": los_max}}


_SUFFIX = {"Jr.", "Sr.", "II", "III", "IV", "V"}


RIM_FT = 5.0  # „pod koszem”: rzut z odległości do 5 stóp (współrzędne ESPN; bez współrzędnych — po rodzaju rzutu)
_RIM_TYPES = ("Layup", "Dunk", "Tip", "Putback", "Finger Roll", "Alley Oop")


def _is_rim(r, tt):
    if r[7] is not None and r[8] is not None:
        return ((r[7] - 25) ** 2 + r[8] ** 2) ** 0.5 <= RIM_FT
    return any(k in tt for k in _RIM_TYPES)


def oncourt(game, types):
    """🛡️ Kto był na boisku (z wejść/zejść w play-by-play ESPN) i co w tym czasie robili rywale.
    Zwraca (ok, {indeks zawodnika: {"sec", "pm", "on": [rim_celne, rim_oddane, celne, oddane, pkt, posiadania],
    "off": [...]}}). ok = False, gdy zapis zmian jest niespójny (ktoś schodzi, choć go nie było, nie 5 na boisku) —
    wtedy niczego z tego meczu nie pokazujemy. Posiadania rywala = rzuty z gry − zbiórki w ataku + straty + 0,44 × wolne."""
    rows = game.get("plays") or []
    P = game["players"]
    tt = lambda r: types.get(str(r[3]), "")
    teams = (game["away"], game["home"])
    team_of = {i: p[2] for i, p in enumerate(P)}
    st = {i: {"sec": 0.0, "pm": 0, "on": [0, 0, 0, 0, 0, 0.0], "tot": None} for i in range(len(P))}
    tot = {t: [0, 0, 0, 0, 0, 0.0] for t in teams}  # co robiła drużyna t w ataku (cały mecz)
    if not rows:
        return False, {}
    periods = sorted({r[0] for r in rows})
    on = {t: set() for t in teams}
    ok, snap, snap_el, rims = True, None, None, []
    for q in periods:
        pr = [r for r in rows if r[0] == q]
        first = {}
        for r in pr:
            t_ = tt(r)
            if "Substitution" in t_ and len(r[4]) >= 2:
                first.setdefault(r[4][0], "in")
                first.setdefault(r[4][1], "out")
            elif r[4] and "Technical" not in t_ and "Ejection" not in t_:
                for i in r[4]:
                    first.setdefault(i, "act")
        for t in teams:
            if q == 1:
                s5 = {i for i, p in enumerate(P) if p[2] == t and p[4]}
            else:
                s5 = {i for i, how in first.items() if team_of.get(i) == t and how in ("out", "act")}
                if len(s5) < 5:  # nikt go nie zmieniał i nic nie zrobił: zostaje z końca poprzedniej kwarty
                    s5 |= {i for i in on[t] if first.get(i) != "in"}
            if len(s5) != 5:
                ok = False
            on[t] = set(s5)
        last_el = _el(q, 720 if q <= 4 else 300)
        for r in pr:
            el = _el(r[0], r[1])
            dt = max(0.0, el - last_el)
            for t in teams:
                for i in on[t]:
                    st[i]["sec"] += dt
            last_el = el
            t_ = tt(r)
            if "Substitution" in t_ and len(r[4]) >= 2:
                i_in, i_out = r[4][0], r[4][1]
                t = team_of.get(i_in)
                if t not in on or i_out not in on[t] or i_in in on[t]:
                    ok = False
                    if t in on:
                        on[t].discard(i_out)
                        on[t].add(i_in)
                    continue
                on[t].discard(i_out)
                on[t].add(i_in)
                continue
            if "Foul" in t_:  # rzuty wolne liczą się piątkom z chwili faulu (zmiany między wolnymi nie przenoszą punktów)
                snap, snap_el = {t: set(on[t]) for t in teams}, el
            off_t = r[2]
            if off_t not in tot:
                continue
            def_t = teams[1] if off_t == teams[0] else teams[0]
            lin = snap if (r[5] and "Free Throw" in t_ and snap is not None and snap_el == el) else on
            v = [0, 0, 0, 0, 0, 0.0]
            if r[5] and "Free Throw" not in t_:
                rim = _is_rim(r, t_)
                v[0], v[1] = (r[6], 1) if rim else (0, 0)
                v[2], v[3] = r[6], 1
                v[4] = r[5] if r[6] else 0
                v[5] = 1.0
            elif r[5]:
                v[4] = 1 if r[6] else 0
                v[5] = 0.44
            elif "Offensive Rebound" in t_ and r[4]:
                v[5] = -1.0
            elif ("Turnover" in t_ or t_ in ("Traveling", "Offensive Charge")) and not ("Offensive Foul" in t_ and "Turnover" not in t_):
                v[5] = 1.0
            if not any(v):
                continue
            for k in range(6):
                tot[off_t][k] += v[k]
            for i in lin[def_t]:
                for k in range(6):
                    st[i]["on"][k] += v[k]
            if v[1]:
                rims.append([r[7], r[8], r[6], def_t, sorted(lin[def_t])])
            if v[4]:
                for i in lin[off_t]:
                    st[i]["pm"] += v[4]
                for i in lin[def_t]:
                    st[i]["pm"] -= v[4]
        for t in teams:
            if len(on[t]) != 5:
                ok = False
    out = {}
    for i, s in st.items():
        if s["sec"] <= 0:
            continue
        t = team_of.get(i)
        opp = teams[1] if t == teams[0] else teams[0]
        if opp not in tot:
            continue
        s["off"] = [tot[opp][k] - s["on"][k] for k in range(6)]
        del s["tot"]
        out[i] = s
    game["_rims"] = rims  # rzuty rywali spod kosza: [x, y, celny, broniąca drużyna, kto bronił na boisku]
    return ok, out


def stopper(game, types, bx):
    """🛡️ Cicha obrona (22.12): kandydaci z jednego meczu. ESPN nie podaje, kto kogo krył (NBA.com ma to w danych
    śledzących, ale ich tu nie mamy), więc liczymy, co robili rywale, gdy zawodnik był na boisku i gdy siedział.
    Pokazujemy tylko zawodnika, którego odtworzony +/- zgadza się co do punktu z box score ESPN, a minuty ±1."""
    ok, oc = oncourt(game, types)
    if not oc:
        return []
    P = game["players"]
    byname = {p["name"]: p for p in bx}
    out = []
    for i, s in oc.items():
        p = byname.get(P[i][1])
        if not p or p["min"] < 20 or s["sec"] < 60 * 18:
            continue
        pm_box = p.get("pm")
        if pm_box is None or s["pm"] != pm_box or abs(s["sec"] / 60.0 - p["min"]) > 1.01:
            continue
        on_, off_ = s["on"], s["off"]
        if on_[5] < 30 or off_[5] < 12:
            continue
        r_on = on_[0] / on_[1] if on_[1] else None
        r_off = off_[0] / off_[1] if off_[1] else None
        d_on = 100.0 * on_[4] / on_[5]
        d_off = 100.0 * off_[4] / off_[5]
        sh_ = [[x, y, m, 1 if i in who else 0] for x, y, m, dt_, who in game.get("_rims", []) if dt_ == P[i][2] and x is not None]
        out.append({"name": P[i][1], "t": P[i][2], "pos": P[i][3], "min": p["min"], "pts": p["pts"], "blk": p["blk"], "rims": sh_,
                    "stl": p["stl"], "dreb": p["dreb"], "pf": p["pf"], "pm": pm_box,
                    "rim_on": on_[:2], "rim_off": off_[:2], "fg_on": on_[2:4], "fg_off": off_[2:4],
                    "pts_on": on_[4], "poss_on": round(on_[5], 1), "pts_off": off_[4], "poss_off": round(off_[5], 1),
                    "d_on": round(d_on, 1), "d_off": round(d_off, 1),
                    "rim_pct_on": r_on, "rim_pct_off": r_off})
    return out


def stopper_score(c):
    """Ile „niewidocznej” obrony: różnica skuteczności rywali pod koszem (z nim / bez niego), różnica punktów rywali
    na 100 posiadań, bloki i przechwyty. Tylko gracze, których obrona nie wychodzi w punktach (≤ 14 pkt)."""
    if c["pts"] > 14:
        return None
    rd = 0.0
    if c["rim_on"][1] >= 6 and c["rim_off"][1] >= 5:
        rd = 100.0 * (c["rim_off"][0] / c["rim_off"][1] - c["rim_on"][0] / c["rim_on"][1])
    dd = c["d_off"] - c["d_on"]
    s = 0.6 * rd + 0.5 * dd + 4 * c["blk"] + 3 * c["stl"]
    if s < 25 or (rd < 15 and dd < 15):
        return None
    return round(s, 1)


_TO_PL = [("Offensive Foul", "faul w ataku"), ("Offensive Charge", "faul w ataku"), ("Bad Pass", "złe podanie"),
          ("Lost Ball", "zgubiona piłka"), ("Traveling", "kroki"), ("Shot Clock", "koniec czasu akcji"),
          ("Step", "wyjście na aut"), ("8-Second", "8 sekund"), ("Back Court", "powrót na własną połowę"),
          ("Kicked", "noga"), ("Double Dribble", "podwójny kozioł"), ("Discontinued", "podwójny kozioł"),
          ("Offensive Goaltending", "goaltending w ataku"), ("Lane", "3 sekundy"), ("3-Second", "3 sekundy"),
          ("5-Second", "5 sekund"), ("Inbound", "5 sekund przy wznowieniu")]
L2M_SEC, L2M_GAP = 120, 5
L2M_ON = True  # ⏱️ „Ostatnie 2 minuty” (włączone 22.12): co rano przy każdej wyrównanej końcówce
DF_SECOND = 45  # 🛡️ cicha obrona (włączona 22.12): drugi zawodnik nocy tylko przy wyraźnym wyniku
NET_MIN_AST, NET_GAMES = 10, 2  # 🕸️ sieć asyst (włączona 22.12): mecze z zawodnikiem z ≥ 10 asystami, najwyżej 2 na noc


def l2m_window(game):
    """(ostatnia kwarta, wynik na wejściu w ostatnie 2 min, wiersze z ostatnich 2 min) albo None, gdy to nie wyrównana końcówka
    (różnica w żadnym momencie ostatnich 2 min ostatniej kwarty/dogrywki nie spadła do 5 pkt)."""
    rows = game.get("plays") or []
    if not rows:
        return None
    lq = max(r[0] for r in rows)
    if lq < 4:
        return None
    pre = [r for r in rows if r[0] < lq or r[1] > L2M_SEC]
    a0, h0 = (pre[-1][9], pre[-1][10]) if pre else (0, 0)
    win = [r for r in rows if r[0] == lq and r[1] <= L2M_SEC]
    if not win or min([abs(a0 - h0)] + [abs(r[9] - r[10]) for r in win]) > L2M_GAP:
        return None
    return lq, (a0, h0), win


def l2m(game, types, arch=None):
    """⏱️ Ostatnie 2 minuty (22.12): końcówka wyrównanego meczu akcja po akcji, wyłącznie z play-by-play ESPN.
    Akcja = rzut (+ zbiórka po pudle), seria rzutów wolnych (+ kto faulował), strata, przerwa na żądanie, challenge.
    Zwraca {q, start, rows: [[sek, drużyna, rodzaj, ikona, tekst, away, home, rzut|None, dopisek]], ...} albo None."""
    w = l2m_window(game)
    if not w:
        return None
    lq, (a0, h0), win = w
    P = game["players"]
    tt = lambda r: types.get(str(r[3]), "")
    nm = lambda i: P[i][1] if i < len(P) else ""
    ev, prev = [], [0, 0, "", 0, [], 0, 0, None, None, a0, h0, None]
    i = 0
    while i < len(win):
        r = win[i]
        t = tt(r)
        if r[5] and "Free Throw" not in t:  # rzut z gry
            shooter = r[4][0] if r[4] else None
            txt = opis(r, prev, game, types)
            icon = ("🎯" if r[5] == 3 else "🏀") if r[6] else ("✋" if len(r[4]) > 1 else "❌")
            e = [r[1], r[2], "fg", icon, txt, r[9], r[10],
                 [r[7], r[8], r[6], r[5]] if r[7] is not None else None, "", shooter, r[6],
                 {"blk": 1 if (not r[6] and len(r[4]) > 1) else 0, "rim": 1 if _is_rim(r, t) else 0}]
            ev.append(e)
        elif r[5]:  # rzuty wolne: cała seria jednego zawodnika
            who = r[4][0] if r[4] else None
            ser, tos = [r], []
            while i + 1 < len(win):  # cała seria: wolne tego samego zawodnika, po drodze zmiany i przerwy
                nx, tn = win[i + 1], tt(win[i + 1])
                if nx[5] and "Free Throw" in tn and nx[4] and nx[4][0] == who:
                    ser.append(nx)
                elif "Substitution" in tn:
                    pass
                elif "Rebound" in tn and any(y[5] and "Free Throw" in tt(y) and y[4] and y[4][0] == who
                                             for y in win[i + 2:i + 4]):  # „zbiórka” zespołowa między wolnymi
                    pass
                elif "Timeout" in tn and nx[1] == r[1]:
                    tos.append(nx)
                else:
                    break
                i += 1
            fts = [x for x in ser if x[5]]
            k, n = sum(x[6] for x in fts), len(fts)
            last = fts[-1]
            an = {"seq": [x[6] for x in fts], "fl": None}
            fg = next((e for e in reversed(ev) if e[2] == "fg" and e[0] == r[1] and e[9] == who and e[10]), None)
            if fg and n == 1 and "Technical" not in t:  # and-one
                fg[11]["and1"] = fts[0][6]
                fg[4] = (fg[4].replace(" (asysta", " z faulem (asysta", 1) if " (asysta" in fg[4] else fg[4] + " z faulem") \
                    + (" i dokłada rzut wolny" if k else ", ale nie trafia rzutu wolnego")
                fg[5], fg[6] = last[9], last[10]
            else:
                foul = next((e for e in reversed(ev) if e[2] == "foul" and e[0] == r[1]), None)
                how = ""
                if foul:
                    ev.remove(foul)
                    an["fl"] = foul[11]
                    how = " (faul taktyczny: %s)" % foul[9] if foul[10] == "take" else (" (faulował %s)" % foul[9] if foul[9] else "")
                if "Technical" in t:
                    txt = "%s: rzut wolny techniczny — %s" % (nm(who), "celny" if k else "niecelny")
                else:
                    txt = "%s %s%s" % (nm(who), _ft_phrase(k, n), how)
                ev.append([r[1], r[2], "ft", "🏀" if k else "❌", txt, last[9], last[10], None, "", who, last[6], an])
            for x in tos:
                if "TV" not in tt(x) and "Official" not in tt(x):
                    ev.append([x[1], x[2], "to", "⏸️", "", x[9], x[10], None, "", None, 0, None])
        elif "Rebound" in t:
            last = ev[-1] if ev else None
            # zbiórka po pudle z gry albo po niecelnym ostatnim wolnym (zbiórki „zespołowe” po 1. wolnym pomijamy)
            if last and ((last[2] == "fg" and not last[10]) or (last[2] == "ft" and not last[10])) and not last[8]:
                off = "Offensive" in t
                who_ = nm(r[4][0]) if r[4] else ""
                last[8] = ("zbiórka w ataku: %s" % (who_ or r[2])) if off else ("zbiórka: %s" % (who_ or r[2]))
        elif "Turnover" in t or t in ("Traveling", "Offensive Charge"):
            kind = next((v for k_, v in _TO_PL if k_ in t), "")
            if r[4] and len(r[4]) > 1:
                txt = "przechwyt: %s (strata: %s)" % (nm(r[4][1]), nm(r[4][0]))
            else:
                txt = "strata: %s" % (nm(r[4][0]) if r[4] else r[2])
            if ev and ev[-1][2] == "foul" and ev[-1][0] == r[1] and ev[-1][10] == "off":
                ev.pop()
            ev.append([r[1], r[2], "tov", "🔄", txt + ((" — " + kind) if kind else ""), r[9], r[10], None, "", None, 0,
                       {"xy": [r[7], r[8]] if r[7] is not None else None, "fr": r[2], "stl": 1 if (r[4] and len(r[4]) > 1) else 0}])
        elif "Foul" in t and "Technical" not in t:
            kind = "take" if ("Take" in t or "Away from Play" in t) else ("off" if "Offensive" in t else "")
            fl = nm(r[4][0]) if r[4] else ""
            txt = ("faul taktyczny: %s" % fl) if kind == "take" else ("faul w ataku: %s" % fl if kind == "off" else "faul: %s" % (fl or r[2]))
            other = game["home"] if r[2] == game["away"] else game["away"]  # z piłką: faulowany (w ataku: faulujący)
            ev.append([r[1], r[2], "foul", "🛑", txt, r[9], r[10], None, "", fl, kind,
                       {"xy": [r[7], r[8]], "fr": r[2] if kind == "off" else other} if (r[7] is not None and kind != "take") else None])
        elif "Timeout" in t and "TV" not in t and "Official" not in t:
            ev.append([r[1], r[2], "to", "⏸️", "", r[9], r[10], None, "", None, 0, None])
        elif "Challenge" in t or "Review" in t:
            res = "decyzja zmieniona" if "Overturned" in t else ("decyzja utrzymana" if ("Stands" in t or "Supported" in t) else "")
            who_ = "challenge trenera" if "Challenge" in t else "weryfikacja wideo"
            ev.append([r[1], r[2] if "Challenge" in t else "", "rev", "🎥", who_ + ((" — " + res) if res else ""), r[9], r[10], None, "", None, 0, None])
        prev = r
        i += 1
    ded = []  # ESPN czasem zapisuje przerwę/challenge dwa razy w tej samej sekundzie
    for e in ev:
        if ded and e[2] in ("to", "rev") and ded[-1][2] == e[2] and ded[-1][0] == e[0] and ded[-1][1] == e[1]:
            if len(e[4]) >= len(ded[-1][4]):
                ded[-1] = e
            continue
        ded.append(e)
    ev = ded
    fa, fh = game["final"]
    win_side = 1 if fh > fa else -1  # +1 = gospodarze
    marg = lambda a, h: (h - a) * win_side  # z perspektywy zwycięzcy
    good = None
    m_prev = marg(a0, h0)
    for k_, e in enumerate(ev):
        m = marg(e[5], e[6])
        if m > 0 and m_prev <= 0:
            good = k_
        if m <= 0:
            good = None
        m_prev = m
    lc = ties = 0  # jak oficjalne statystyki: zmiana prowadzenia także przez remis, remisy osobno
    sg = lambda a, h: (h > a) - (h < a)
    s_prev = sg(a0, h0)
    last_nz = s_prev
    for e in ev:
        s = sg(e[5], e[6])
        if s == 0 and s_prev != 0:
            ties += 1
        if s != 0:
            if last_nz and s != last_nz:
                lc += 1
            last_nz = s
        s_prev = s
    out = {"q": lq, "start": [a0, h0], "final": [fa, fh], "ot": lq > 4,
           "rows": [[e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], e[11]] for e in ev],
           "good": good, "lead_all": good is None and marg(a0, h0) > 0 and all(marg(e[5], e[6]) > 0 for e in ev),
           "lc": lc, "ties": ties}
    if arch:
        out["arch"] = {t_: arch.get(t_, {}) for t_ in (game["away"], game["home"])}
    return out


_L2M_ARCH = {}


def l2m_archive(pdir=None, skip=None):
    """Kto bierze ostatnie rzuty: z archiwum data/pbp (bez nocy `skip`, RRRR-MM-DD) zlicza rzuty z gry w ostatnich 2 min
    wyrównanych końcówek (ta sama definicja co l2m). Zwraca {drużyna: {"games": n, "since": "RRRR-MM-DD",
    "top": [[nazwisko, rzuty, celne], …]}}. Liczymy drużynę z tamtego meczu (wymiany nie mieszają)."""
    import glob, os
    pdir = pdir or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "pbp")
    key = (os.path.abspath(pdir), skip)
    if key in _L2M_ARCH:
        return _L2M_ARCH[key]
    shots_, games_, since = {}, {}, None
    for p in sorted(glob.glob(os.path.join(pdir, "*.json.gz"))):
        base = os.path.basename(p)[:10]
        if skip and base >= skip:
            continue
        since = since or base
        try:
            n = load_pbp(p)
        except Exception:
            continue
        ty = n.get("types", {})
        for g in n.get("games", []):
            if not g.get("check"):
                continue
            w = l2m_window(g)
            if not w:
                continue
            for t_ in (g["away"], g["home"]):
                games_[t_] = games_.get(t_, 0) + 1
            for r in w[2]:
                tn = ty.get(str(r[3]), "")
                if r[5] and "Free Throw" not in tn and not ("Heave" in tn and not r[6]) and r[4] and r[4][0] < len(g["players"]):
                    pl = g["players"][r[4][0]]
                    k_ = (pl[2] or r[2], pl[1])
                    v = shots_.setdefault(k_, [0, 0])
                    v[0] += 1
                    v[1] += r[6]
    out = {}
    for (t_, name), (a, m) in shots_.items():
        out.setdefault(t_, {"games": games_.get(t_, 0), "since": since, "top": []})["top"].append([name, a, m])
    for t_ in out:
        out[t_]["top"].sort(key=lambda x: (-x[1], -x[2], x[0]))
        out[t_]["top"] = out[t_]["top"][:3]
    _L2M_ARCH[key] = out
    return out


def short_name(n):
    p = n.split()
    if len(p) >= 2 and p[-1] in _SUFFIX:
        return " ".join(p[-2:])
    return p[-1] if p else n


def jerseys(sm):
    """{id zawodnika ESPN: numer koszulki} z box score podsumowania meczu."""
    jr = {}
    for tm_ in (sm.get("boxscore") or {}).get("players") or []:
        for st_ in tm_.get("statistics") or []:
            for a_ in st_.get("athletes") or []:
                at_ = a_.get("athlete") or {}
                if at_.get("id") and str(at_.get("jersey") or "").strip():
                    jr[str(at_["id"])] = str(at_["jersey"]).strip()
    return jr


def ast_net(game, types, jersey=None):
    """Sieć asyst (prototyp 21.12): dla każdej drużyny kto komu podawał przy celnych rzutach z gry.
    ESPN zapisuje asystującego jako drugiego uczestnika celnego rzutu. Węzły: [nazwisko, krótkie, pozycja, pkt, asysty,
    kosze po podaniu, numer koszulki], krawędzie: [od, do, ile]. jersey: {id ESPN: numer} z box score (opcjonalnie)."""
    P = game["players"]
    tt = lambda r: types.get(str(r[3]), "")
    out = {}
    for side in (game["away"], game["home"]):
        pts, edges, fgm = {}, {}, 0
        for r in game["plays"]:
            if not (r[5] and r[6] and r[4] and r[2] == side):
                continue
            s = r[4][0]
            pts[s] = pts.get(s, 0) + r[5]
            if "Free Throw" in tt(r):
                continue
            fgm += 1
            if len(r[4]) > 1:
                edges[(r[4][1], s)] = edges.get((r[4][1], s), 0) + 1
        ids = sorted({i for e_ in edges for i in e_}, key=lambda i: (-pts.get(i, 0), P[i][1]))
        ix = {i: k for k, i in enumerate(ids)}
        given = {i: sum(k for (a, _), k in edges.items() if a == i) for i in ids}
        got = {i: sum(k for (_, b), k in edges.items() if b == i) for i in ids}
        out[side] = {"nodes": [[P[i][1], short_name(P[i][1]), P[i][3], pts.get(i, 0), given[i], got[i],
                                str((jersey or {}).get(str(P[i][0]), ""))] for i in ids],
                     "edges": [[ix[a], ix[b], k] for (a, b), k in sorted(edges.items(), key=lambda kv: -kv[1])],
                     "ast": sum(edges.values()), "fgm": fgm}
    return out


_MOVES = [("Alley Oop", "oop", "alley-oop"), ("Cutting", "cut", "ścięcie pod kosz"), ("Driving", "drive", "wejście pod kosz"),
          ("Running", "run", "w biegu"), ("Pullup", "pull", "z kozła"), ("Step Back", "step", "step-back"),
          ("Turnaround", "turn", "z obrotu"), ("Fade Away", "fade", "z odchylenia"), ("Floating", "float", "floater"),
          ("Reverse", "rev", "z drugiej strony kosza"), ("Bank", "bank", "z tablicy")]
_FIRST = ("oop", "cut", "pull", "step", "turn", "fade", "drive", "run")  # która cecha prowadzi ruch strzelca


def sim_move(tt):
    """Typ akcji z opisu ESPN (np. „Cutting Dunk Shot”, „Running Pullup Jump Shot”) -> (ruch, wykończenie, cechy, opis PL).
    Ruch: oop/cut/drive/run/pull/step/turn/fade albo umowny, gdy ESPN nic nie mówi (spot = rzut po złapaniu,
    roll = zwykły dwutakt/wsad, post = hak, float = floater). Wykończenie: d wsad, l dwutakt, h hak, f floater, j rzut z wyskoku."""
    fin = "d" if "Dunk" in tt else ("l" if any(k in tt for k in ("Layup", "Finger Roll", "Tip", "Putback")) else
                                     ("h" if "Hook" in tt else ("f" if "Floating" in tt else "j")))
    hit = [(m, pl) for k, m, pl in _MOVES if k in tt]
    tags = [m for m, _ in hit]
    mv = next((m for m in _FIRST if m in tags), None)
    if mv is None:
        mv = {"d": "roll", "l": "roll", "h": "post", "f": "float"}.get(fin, "spot")
    return mv, fin, "".join(c for m, c in (("bank", "b"), ("rev", "r"), ("fade", "f")) if m in tags), ", ".join(pl for _, pl in hit)


def ast_sim(game, types, jersey=None):
    """🎬 Asysty na boisku (21.12): akcje najlepszego podającego meczu do animacji 2,5D.
    PRAWDZIWE (ESPN): kto podał, kto trafił, miejsce rzutu, rodzaj akcji (np. ścięcie pod kosz, wejście z piłką, alley-oop,
    rzut z kozła, z tablicy — z opisu ESPN), czas i wynik.
    UMOWNE (ESPN tego nie zapisuje): tor ruchu zawodników i miejsce podania. Podanie zwykle startuje ze średniego miejsca
    rzutów podającego w tym meczu (z drobnym rozrzutem), mniej więcej co trzecie — z typowej pozycji dla jego roli,
    żeby animacja nie była przewidywalna (losowanie stałe dla danej akcji). Bez zasłon i obrońców (brak danych).
    x/y jak w ESPN: x 0-50 w poprzek boiska, y = odległość od kosza wzdłuż boiska (stopy).
    Akcja: q kwarta, s sekundy do końca, w czas po polsku, n strzelec, r nr odbiorcy (wg liczby asyst), p pkt, x/y rzut,
    ox/oy podanie, a/h wynik gości/gospodarzy po koszu, d opis, m ruch, f wykończenie, fl cechy (b tablica, r druga strona
    kosza, f odchylenie), l typ akcji po polsku (z ESPN), v A/B (skąd podanie), j numer koszulki strzelca (ESPN).
    jersey: {id zawodnika ESPN: numer} z box score (night() podaje go z podsumowania meczu)."""
    jn = lambda i: str((jersey or {}).get(str(P[i][0]), "")) if i < len(P) else ""
    import math
    import random as _rnd
    P = game["players"]
    tt = lambda r: types.get(str(r[3]), "")
    rows = game["plays"]
    last_q = max(r[0] for r in rows) if rows else 4

    def ast(r):
        return (r[5] and r[6] and len(r[4]) > 1 and "Free Throw" not in tt(r) and r[7] is not None
                and r[4][0] < len(P) and r[4][1] < len(P) and P[r[4][0]][2] == P[r[4][1]][2])
    cnt, pts = {}, {}
    for r in rows:
        if ast(r):
            cnt[r[4][1]] = cnt.get(r[4][1], 0) + 1
            pts[r[4][1]] = pts.get(r[4][1], 0) + r[5]
    if not cnt:
        return None
    ai = max(cnt, key=lambda i: (cnt[i], pts[i], P[i][1]))
    own = [(r[7], r[8]) for r in rows if r[5] and r[4] and r[4][0] == ai and "Free Throw" not in tt(r) and r[7] is not None]
    cx, cy = (sum(x for x, _ in own) / len(own), sum(y for _, y in own) / len(own)) if own else (25.0, 22.0)
    pos = (P[ai][3] or "G").upper()
    role = "C" if pos.startswith("C") or pos == "F/C" else ("F" if "F" in pos else "G")
    recv, plays = [], []
    prev = None
    # 26.12 (3D, etap 3): piątki na parkiecie — pierwsza piątka z box score + zmiany z play-by-play (ESPN: [wchodzi, schodzi]);
    # z nich dwaj obrońcy w animacji: rywale, którzy byli wtedy na boisku (kto kogo krył — umowne, ESPN tego nie zapisuje)
    on, seen = {}, {}
    for i, p_ in enumerate(P):
        if len(p_) > 4 and p_[4]:
            on.setdefault(p_[2], set()).add(i)
    grp = lambda i: "C" if (P[i][3] or "").upper().startswith("C") else ("F" if "F" in (P[i][3] or "").upper() else "G")
    for k_, r in enumerate(rows):
        if tt(r) == "Substitution" and len(r[4]) >= 2 and r[4][0] < len(P) and r[4][1] < len(P):
            t_ = P[r[4][1]][2] or P[r[4][0]][2]
            s_ = on.setdefault(t_, set()); s_.discard(r[4][1]); s_.add(r[4][0]); seen[r[4][0]] = k_
        else:
            for i in r[4]:
                if i < len(P) and P[i][2]:
                    seen[i] = k_
                    s_ = on.setdefault(P[i][2], set())
                    if i not in s_:  # luka w danych: zawodnik w akcji, a nie na liście — dopisz, nadmiar usuń (najdawniej widziany)
                        s_.add(i)
                        while len(s_) > 5:
                            s_.discard(min((j for j in s_ if j != i), key=lambda j: seen.get(j, -1)))
        if ast(r) and r[4][1] == ai:
            sc = r[4][0]
            name = short_name(P[sc][1])
            if name not in recv:
                recv.append(name)
            sx, sy = float(r[7]), float(r[8])
            rng = _rnd.Random("mb-sim-%s-%s-%s-%s" % (game.get("id"), r[0], r[1], sc))
            var = "B" if (rng.random() < 0.33 or not own) else "A"
            if var == "B":  # typowa pozycja dla roli podającego
                if role == "C":
                    ox, oy = (19.0 if rng.random() < 0.5 else 31.0), 14.0  # łokieć / wysoki post
                elif role == "F":
                    ox, oy = (8.0 if rng.random() < 0.5 else 42.0), 18.0  # skrzydło
                else:
                    ox, oy = 25.0 + rng.choice((-4.0, 4.0)), 26.0  # szczyt
            else:  # średnie miejsce jego rzutów w tym meczu + drobny rozrzut
                ox, oy = cx + rng.uniform(-2.4, 2.4), cy + rng.uniform(-2.4, 2.4)
            if math.hypot(ox - sx, oy - sy) < 8:  # podanie nie z miejsca rzutu: przenieś na drugą stronę / dalej
                ox = 50.0 - ox if abs(ox - 25) > 5 else ox + (9.0 if sx < 25 else -9.0)
                if math.hypot(ox - sx, oy - sy) < 8:
                    oy = oy + 9.0
            ox, oy = min(47.0, max(3.0, ox)), min(38.0, max(2.0, oy))
            mv, fin, fl, lab = sim_move(tt(r))
            opp = game["home"] if P[ai][2] == game["away"] else game["away"]
            cand = sorted(i for i in on.get(opp, ()) if P[i][1])
            dd = []
            for who_ in (sc, ai):  # obrońca strzelca (ta sama pozycja, jeśli się da), potem podającego
                pool = [i for i in cand if i not in dd]
                same = [i for i in pool if grp(i) == grp(who_)]
                if pool:
                    dd.append(rng.choice(same or pool))
            # 28.12 (pełne piątki): pozostali zawodnicy na parkiecie w tej chwili — 3 koledzy podającego i 3 rywale poza obrońcami
            # z animacji (numer, nazwisko, id, pozycja G/F/C); ustawienie i ruch bez piłki w animacji umowne
            mine = P[ai][2]
            tm = [i for i in sorted(on.get(mine, ())) if i not in (ai, sc) and P[i][1]][:3]
            op = [i for i in cand if i not in dd][:3]
            pack = lambda L: [[jn(i), short_name(P[i][1]), str(P[i][0]), grp(i)] for i in L]
            dd = [[jn(i), short_name(P[i][1]), str(P[i][0])] for i in dd]
            plays.append({"q": r[0], "s": r[1], "w": _when(r[0], r[1], last_q), "n": name, "r": 0, "p": r[5],
                          "x": round(sx, 1), "y": round(sy, 1), "ox": round(ox, 1), "oy": round(oy, 1), "a": r[9], "h": r[10],
                          "d": opis(r, prev or r, game, types).split(" (asysta:")[0], "m": mv, "f": fin, "fl": fl, "l": lab, "v": var,
                          "j": jn(sc), "id": str(P[sc][0]), "dd": dd, "tm": pack(tm), "op": pack(op)})
        prev = r
    rc = {n: sum(1 for p in plays if p["n"] == n) for n in recv}
    recv = sorted(recv, key=lambda n: (-rc[n], recv.index(n)))
    for p in plays:
        p["r"] = recv.index(p["n"])
    return {"name": P[ai][1], "short": short_name(P[ai][1]), "t": P[ai][2], "side": "a" if P[ai][2] == game["away"] else "h",
            "away": game["away"], "home": game["home"], "role": role, "n": cnt[ai], "pts": pts[ai],
            "recv": [[n, rc[n], next((p["j"] for p in plays if p["n"] == n), "")] for n in recv], "plays": plays, "j": jn(ai),
            "id": str(P[ai][0])}


def _span(r0, r1, last_q):
    m = lambda s: "%d:%02d" % (int(s) // 60, int(s) % 60)
    qn = lambda q: ("%d. kwarta" % q) if q <= 4 else ("dogrywka" if q == 5 else "%d. dogrywka" % (q - 4))
    if r0[0] == r1[0]:
        return "%s, %s–%s" % (qn(r0[0]), m(r0[1]), m(r1[1]))
    return "%s, %s – %s, %s" % (qn(r0[0]), m(r0[1]), qn(r1[0]), m(r1[1]))


def night(date):
    """Surowe dane całej nocy (data USA RRRRMMDD). Zwraca (d, raporty) — d w schemacie build.py bez części redakcyjnej."""
    games, reports = [], {}
    for ev in scoreboard(date):
        if not ev["status"]["type"].get("completed"):
            continue
        sm = summary(ev["id"])
        _SM[ev["id"]] = sm
        g = {"espn_id": ev["id"], "away": team_side(sm, "away"), "home": team_side(sm, "home")}
        nq = len(g["away"]["q"])
        g["status"] = PL_STATUS.get(nq, "Po %d dogrywkach" % (nq - 4))
        g["shots"] = {n: p for n, p in shots(sm).items() if len(p["shots"]) >= 5}
        try:
            g["pog"] = pog(sm)
        except Exception as ex:  # bez karty, zamiast zgadywać
            reports.setdefault(ev["id"], []).append("pog: %s" % ex)
        reports.setdefault(ev["id"], []).extend(check(g))
        g["_facts"] = facts(sm)
        g["_all_shots"] = shots(sm)  # wszyscy zawodnicy — do archiwum
        g["_facts"]["clutch"] = {n: v for n, v in clutch(sm).items() if clutch_value(v) >= 4}  # np. „11 PTS w clutchu”
        try:  # 📈 przebieg meczu (21.12, włączone): tylko końcówki/dogrywki, comebacki i załamania
            gm, ty = pbp_compact(sm)
            cw = wp_curve(gm, ty)
            if cw and cw.get("show"):
                g["wp"] = cw
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("wp: %s" % ex)
        try:  # 🕸️ sieć asyst (włączona 22.12): kandydat, gdy ktoś miał ≥ NET_MIN_AST asyst; zostają najwyżej 2 mecze nocy
            mx_ = max([p.get("ast", 0) for s_ in ("away", "home") for p in g[s_].get("box", [])] or [0])
            if mx_ >= NET_MIN_AST:
                g["_net_c"] = (mx_, ast_net(gm, ty, jerseys(sm)))
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("net: %s" % ex)
        try:  # 🛡️ cicha obrona (włączona 22.12): kandydaci z tego meczu; zostaje 1–2 na noc
            pog_n = (g.get("pog") or {}).get("name")
            cs_ = [c for c in stopper(gm, ty, box(sm)) if c["name"] != pog_n]
            for c in cs_:
                c["score"] = stopper_score(c)
            g["_df_c"] = [c for c in cs_ if c["score"]]
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("df: %s" % ex)
        g["arena"] = ((sm.get("gameInfo") or {}).get("venue") or {}).get("fullName", "")  # hala (parkiet na mapach rzutów)
        try:  # ⏱️ ostatnie 2 minuty (włączone 22.12): wyrównane końcówki akcja po akcji
            if L2M_ON:
                lm_ = l2m(gm, ty, l2m_archive(skip="%s-%s-%s" % (date[:4], date[4:6], date[6:8])))
                if lm_:
                    lm_["arena"] = ((sm.get("gameInfo") or {}).get("venue") or {}).get("fullName", "")  # napis na parkiecie
                    g["l2m"] = lm_
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("l2m: %s" % ex)
        try:  # 🎬 asysty na boisku (21.12): kandydat z tego meczu; zostaje jeden — najlepszy podający nocy
            sc_ = ast_sim(gm, ty, jerseys(sm))
            if sc_:
                vn_ = (sm.get("gameInfo") or {}).get("venue") or {}
                sc_["tid"] = {tri(t_["team"]["abbreviation"]): t_["team"]["id"] for t_ in sm["boxscore"]["players"]}  # składy (wzrost)
                sc_["arena"] = vn_.get("fullName", "")
                sc_["city"] = (vn_.get("address") or {}).get("city", "")
            g["_sim_c"] = sc_
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("sim: %s" % ex)
        try:  # 🎬 akcje nocy (28.12): kandydaci z tego meczu (efektowne zagrania); zostaje 5 z różnych meczów
            import topplays
            vn_ = (sm.get("gameInfo") or {}).get("venue") or {}
            g["_tp_c"] = [dict(c, arena=vn_.get("fullName", ""), city=(vn_.get("address") or {}).get("city", ""))
                          for c in topplays.scan(gm, ty, jerseys(sm))]
            g["_tp_tid"] = {tri(t_["team"]["abbreviation"]): t_["team"]["id"] for t_ in sm["boxscore"]["players"]}
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("akcje nocy: %s" % ex)
        try:
            g["_facts"]["stories"] = stories(sm)
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("stories: %s" % ex)
        try:
            g["_facts"]["season_highs"] = season_highs(sm)
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("season_highs: %s" % ex)
        try:
            g["_ctx"] = context(sm)
        except Exception as ex:
            reports.setdefault(ev["id"], []).append("context: %s" % ex)
        g["_inj"] = [[tri(t["team"]["abbreviation"]), i["athlete"]["displayName"], i.get("status", ""),
                      " ".join(x for x in ((i.get("details") or {}).get(k, "") for k in ("side", "type", "detail")) if x),
                      (i.get("details") or {}).get("returnDate", "")]
                     for t in sm.get("injuries", []) for i in t.get("injuries", [])]
        # 🩹 zamiast ❄️: słaby mecz zaraz po powrocie (≥ 2 opuszczone mecze)
        gdate = sm["header"]["competitions"][0]["date"]
        tids = {tri(t["team"]["abbreviation"]): t["team"]["id"] for t in sm["boxscore"]["players"]}
        ids = {p["name"]: p["id"] for p in box(sm)}
        for k in ("away", "home"):
            for p in g[k]["box"]:
                if is_cold(p):
                    n = missed_before(ids.get(p["name"]), tids.get(g[k]["t"]), gdate)
                    if n >= 2:
                        p["back"] = n
        games.append(g)
    cands = [(g.pop("_sim_c", None), g) for g in games]
    cands = [(s_, g) for s_, g in cands if s_ and s_.get("plays") and s_["n"] >= 6]  # jedna animacja: najlepszy podający nocy
    if cands:
        s_, g = max(cands, key=lambda x: (x[0]["n"], x[0]["pts"]))
        g["sim"] = s_
        try:  # 3D, etap 3: kolor skóry (tylko kolor z oficjalnego zdjęcia ESPN) i wzrost zawodników z animacji
            import people
            people.enrich(s_)
        except Exception as ex:  # noqa: BLE001
            reports.setdefault("sim", []).append("people: %s" % ex)
    try:  # 🎬 akcje nocy: 5 najlepszych z różnych meczów + wygląd zawodników (wzrost, kolor skóry i włosów z pamięci people)
        import topplays
        tid_ = {}
        for g in games:
            tid_.update(g.pop("_tp_tid", {}) or {})
        picks = topplays.select([c for g in games for c in g.pop("_tp_c", [])], 5)
        if picks:
            fake = {"tid": tid_, "plays": [{"id": c["id"], "dd": [], "tm": c.get("tm") or [], "op": c.get("op") or [], "pa": c.get("as"),
                                            "tr": {"o": c.get("tov"), "x": c.get("st") or c.get("rb")}} for c in picks]}
            try:
                import people
                people.enrich(fake)
            except Exception as ex:  # noqa: BLE001
                reports.setdefault("reel", []).append("people: %s" % ex)
            d_reel = {"picks": picks, "ppl": fake.get("ppl", {}), "date": "%s-%s-%s" % (date[:4], date[4:6], date[6:])}
        else:
            d_reel = None
    except Exception as ex:  # noqa: BLE001
        reports.setdefault("reel", []).append(str(ex)); d_reel = None
    for g in games:
        g.pop("_tp_c", None); g.pop("_tp_tid", None)
    dfs = sorted([(c, g) for g in games for c in g.pop("_df_c", [])], key=lambda x: -x[0]["score"])
    for k, (c, g) in enumerate(dfs[:2]):  # najlepszy „cichy obrońca” nocy + drugi, jeśli też wyraźny i z innego meczu
        if k == 0 or (c["score"] >= DF_SECOND and g is not dfs[0][1]):
            g["df"] = c
    nets = sorted([(g.pop("_net_c"), g) for g in games if g.get("_net_c")], key=lambda x: -x[0][0])
    for (mx_, net_), g in nets[:NET_GAMES]:  # sieć tylko przy zawodnikach z dużą liczbą asyst, 1–2 mecze nocy
        if net_ and any((v or {}).get("edges") for v in net_.values()):
            g["net"] = net_
    d = {"date": date, "iso": "%s-%s-%s" % (date[:4], date[4:6], date[6:]), "games": games}
    if d_reel:
        d["reel"] = d_reel
    try:  # mecze nadchodzącej nocy (data USA + 1 dzień), godziny po polsku
        from datetime import datetime, timedelta
        d["tonight"] = tonight((datetime.strptime(date, "%Y%m%d") + timedelta(days=1)).strftime("%Y%m%d"))
    except Exception as ex:
        reports["tonight"] = [str(ex)]
    try:
        d["standings"] = standings()
        stk = {r["t"]: r.pop("_streak") for rows in d["standings"].values() for r in rows}
        for g in games:  # seria W/L po meczach tej nocy (ESPN, np. "W7") — jedyne źródło dla „X wygranych z rzędu”
            for k in ("away", "home"):
                g[k]["_streak"] = stk.get(g[k]["t"], "")
    except Exception as ex:
        reports["standings"] = [str(ex)]
    return d, reports



# ---------------------------------------------------------------------------
# ARCHIWUM: jeden zwarty plik JSON na noc (data/RRRR-MM-DD.json). Tabele jako listy z nagłówkiem kolumn,
# żeby było małe i łatwe do wczytania (pandas: pd.DataFrame(a["box"], columns=a["cols"]["box"])).
# Zawiera to, czego ESPN później NIE odda: dzienny stan tabeli, kontuzje z tamtego dnia, alerty/wymiany ze źródłami, klipy, oceny.

ARCH_COLS = {
    "box": ["gid", "t", "name", "st", "min", "pts", "reb", "oreb", "ast", "stl", "blk", "to", "pf",
            "fgm", "fga", "tpm", "tpa", "ftm", "fta", "back"],
    "shots": ["gid", "t", "name", "q", "clock", "made", "val", "x", "y", "ft", "type", "and1"],
    "games": ["gid", "espn_id", "away", "home", "as", "hs", "aq", "hq", "status", "rating", "pog",
              "a_ts", "h_ts", "a_rec", "h_rec", "a_streak", "h_streak", "max_lead", "lead_changes", "runs"],
    "dnp": ["gid", "t", "name", "reason"],
    "inj": ["gid", "t", "name", "status", "detail", "return"],
    "standings": ["conf", "rank", "t", "w", "l"],
    "clips": ["gid", "t", "title", "url", "ch", "len", "kind"],
    "ctx": ["gid", "spread_home", "ou", "ml_away", "ml_home", "odds_src", "rest_away", "rest_home", "officials", "attendance",
            "city", "series", "news", "wp_home"],
}


def archive(d, iso_date):
    a = {"v": 1, "date": iso_date, "headline": d.get("headline", ""), "cols": ARCH_COLS,
         "games": [], "box": [], "shots": [], "dnp": [], "inj": [], "standings": [], "clips": [], "ctx": [],
         "alerts": d.get("alerts", [])}
    for g in d["games"]:
        A, H = g["away"], g["home"]
        gid = (A["t"] + "-" + H["t"]).lower()
        f = g.get("_facts", {})
        a["games"].append([gid, g.get("espn_id"), A["t"], H["t"], A["s"], H["s"], A["q"], H["q"], g.get("status", ""),
                           g.get("rating", ""), (g.get("pog") or {}).get("name", ""), A.get("ts"), H.get("ts"),
                           A.get("record", ""), H.get("record", ""), A.get("_streak", ""), H.get("_streak", ""),
                           f.get("max_lead"), f.get("lead_changes"), f.get("runs")])
        for side in (A, H):
            for p in side["box"]:
                a["box"].append([gid, side["t"], p["name"], p.get("st", 0), p["min"], p["pts"], p["reb"], p.get("oreb", 0),
                                 p["ast"], p["stl"], p["blk"], p["to"], p.get("pf", 0), p["fgm"], p["fga"], p["tpm"], p["tpa"],
                                 p.get("ftm", 0), p.get("fta", 0), p.get("back", 0)])
            for x in side.get("dnp", []):
                a["dnp"].append([gid, side["t"], x["name"], x.get("reason", "")])
        for n, p in (g.get("_all_shots") or g.get("shots") or {}).items():
            for sh in p["shots"]:
                q, clk, m, v, x, y, dist, ty = sh[:8]
                a["shots"].append([gid, p["t"], n, q, clk, m, v, round(x), round(y), dist, ty, sh[8] if len(sh) > 8 else 0])
        c = g.get("_ctx")
        if c:
            o = c.get("odds") or {}
            a["ctx"].append([gid, o.get("spread"), o.get("ou"), o.get("ml_away"), o.get("ml_home"), o.get("provider", ""),
                             c.get("rest_away"), c.get("rest_home"), c.get("officials"), c.get("attendance"), c.get("city"),
                             c.get("series"), None, c.get("wp_home")])
            if c.get("news") and not a.get("news"):
                a["news"] = c["news"]  # newsy ESPN są ligowe (te same w każdym meczu) — raz na noc
        for row in g.get("_inj", []):
            a["inj"].append([gid] + row)
        for c in g.get("clips", []):
            a["clips"].append([gid, c.get("t", ""), c.get("title", ""), c.get("url", ""), c.get("ch", ""), c.get("len", ""), c.get("kind", "")])
    for conf, rows in (d.get("standings") or {}).items():
        for r in rows:
            a["standings"].append([conf, r["rank"], r["t"], r["w"], r["l"]])
    return a


def save_archive(d, iso_date, path):
    import os
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w") as f:
        json.dump(archive(d, iso_date), f, ensure_ascii=False, separators=(",", ":"))
    try:  # play-by-play obok archiwum (data/pbp/); błąd tutaj nigdy nie blokuje publikacji
        pdir = os.path.join(os.path.dirname(path) or ".", "pbp")
        before = count_close(pdir, skip=iso_date)
        save_pbp([g.get("espn_id") for g in d["games"]], iso_date, os.path.join(pdir, iso_date + ".json.gz"))
        msg = pbp_milestone(before, count_close(pdir))
        if msg:
            print("MorningBall MILESTONE: " + msg)
    except Exception as ex:
        print("pbp: nie zapisano (%s)" % ex)
    return path


PBP_ABOUT = ("Play-by-play ESPN, jeden wiersz = jedna akcja. q kwarta (5+ = dogrywki), sec sekundy do końca kwarty, team drużyna akcji, "
             "type id typu (nazwy w types), who indeksy w players [id ESPN, nazwisko, drużyna, pozycja, w pierwszej piątce], "
             "pts_att za ile był rzut (0 = nie rzut), made celny, x/y miejsce rzutu w stopach (x 0-50 w poprzek, kosz x=25; y od linii końcowej), "
             "away/home wynik po akcji, wp szansa gospodarzy wg ESPN (surowa). close=1: wyrównana końcówka (2 min, różnica ≤ 5) albo dogrywka. "
             "check=1: suma punktów z akcji = wynik końcowy (ok. 3% meczów ESPN ma drobne błędy kolejności/punktów — przy analizie odfiltruj check=0).")
PBP_GOAL = 300  # wyrównanych końcówek = „dobry materiał” do nauki (widok trenera, symulacje rzutów)


def save_pbp(eids, iso_date, path):
    import gzip, os
    games, types = [], {}
    for eid in eids:
        if not eid:
            continue
        gm, ty = pbp_compact(_SM.get(eid) or summary(eid))
        games.append(gm)
        types.update(ty)
    if not games:
        return None
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with gzip.open(path, "wt", encoding="utf-8") as f:
        json.dump({"v": 1, "date": iso_date, "about": PBP_ABOUT, "cols": PBP_COLS, "types": types, "games": games},
                  f, ensure_ascii=False, separators=(",", ":"))
    return path


def load_pbp(path):
    """Do nauki: wczytaj noc z data/pbp. Przykład: n = load_pbp("data/pbp/2026-12-20.json.gz"); n["games"][0]["plays"][:5]"""
    import gzip
    with gzip.open(path, "rt", encoding="utf-8") as f:
        return json.load(f)


def count_close(pdir, skip=None):
    """Ile wyrównanych końcówek jest już w data/pbp (skip = noc, którą właśnie nadpisujemy)."""
    import glob, os
    n = 0
    for p in glob.glob(os.path.join(pdir, "*.json.gz")):
        if skip and os.path.basename(p).startswith(skip):
            continue
        try:
            n += sum(g.get("close", 0) for g in load_pbp(p)["games"])
        except Exception:
            pass
    return n


def pbp_milestone(before, after):
    if before < PBP_GOAL <= after:
        return ("w danych play-by-play jest już %d wyrównanych końcówek — to dobry materiał do nauki "
                "(końcówki z widoku trenera, symulacje rzutów); napisz, kiedy chcesz zacząć." % after)
    return None
