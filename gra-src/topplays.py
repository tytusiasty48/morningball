"""Najbardziej efektowne zagrania nocy z zapisu ESPN: kandydaci na poziomy gry (do 31.12.2026 także „Akcje nocy” na stronie).

PRAWDZIWE (zapis akcji ESPN): kto trafił, kto asystował / przechwycił / zebrał piłkę, rodzaj rzutu, miejsce, czas, wynik,
szansa na wygraną (wp), piątki na parkiecie (pierwsza piątka + zmiany).
UMOWNE (ESPN tego nie zapisuje): tor ruchu, ustawienie, zwody przed rzutem, krycie.

Wejście: mecze w formacie data/pbp/<data>.json.gz (players, plays, away, home, final) + słownik typów + numery koszulek.
Podgląd nocy: python3 gra-src/topplays.py data/pbp/<data>.json.gz"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src"))
from espn import _when, opis as _opis, short_name as _short  # noqa: E402  ten sam opis po polsku co na stronie

GRP = lambda pos: "C" if (pos or "").upper().startswith("C") else ("F" if "F" in (pos or "").upper() else "G")  # noqa: E731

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


def _lineups(game, types):
    """Piątki na parkiecie przed każdym wierszem: lista (indeks wiersza -> {drużyna: set indeksów zawodników})."""
    P, rows = game["players"], game["plays"]
    on, seen, out = {}, {}, []
    for i, p_ in enumerate(P):
        if len(p_) > 4 and p_[4]:
            on.setdefault(p_[2], set()).add(i)
    for k, r in enumerate(rows):
        out.append({t: set(s) for t, s in on.items()})
        tt = types.get(str(r[3]), "")
        if tt == "Substitution" and len(r[4]) >= 2 and r[4][0] < len(P) and r[4][1] < len(P):
            t_ = P[r[4][1]][2] or P[r[4][0]][2]
            s_ = on.setdefault(t_, set()); s_.discard(r[4][1]); s_.add(r[4][0]); seen[r[4][0]] = k
        else:
            for i in r[4]:
                if i < len(P) and P[i][2]:
                    seen[i] = k
                    s_ = on.setdefault(P[i][2], set())
                    if i not in s_:  # luka w danych: zawodnik w akcji, a nie na liście — dopisz, nadmiar usuń (najdawniej widziany)
                        s_.add(i)
                        while len(s_) > 5:
                            s_.discard(min((j for j in s_ if j != i), key=lambda j: seen.get(j, -1)))
    return out


def scan(game, types, jersey=None, last_q=None):
    """Kandydaci na akcje nocy w jednym meczu (każdy celny rzut z gry, z punktacją efektowności i powodami)."""
    P, rows = game["players"], game["plays"]
    tt = lambda r: types.get(str(r[3]), "")  # noqa: E731
    jn = lambda i: str((jersey or {}).get(str(P[i][0]), "")) if i is not None and i < len(P) else ""  # noqa: E731
    who = lambda i: [jn(i), _short(P[i][1]), str(P[i][0]), GRP(P[i][3])]  # noqa: E731
    last_q = last_q or max((r[0] for r in rows), default=4)
    L = _lineups(game, types)
    fin_home = game.get("final", [0, 0])
    out = []
    for k, r in enumerate(rows):
        t = tt(r)
        if not (r[5] and r[6]) or "Free Throw" in t or not r[4] or r[4][0] >= len(P):
            continue
        q, sec, team, sc, pts = r[0], float(r[1]), r[2], r[4][0], r[5]
        ast = r[4][1] if len(r[4]) > 1 and r[4][1] < len(P) else None
        x, y = (r[7] if r[7] is not None else 25), (r[8] if r[8] is not None else 5)
        dist = math.hypot(x - 25, y)
        home = team == game["home"]
        own_a, opp_a = (r[10], r[9]) if home else (r[9], r[10])
        own_b, opp_b = own_a - pts, opp_a
        why, s = [], 0.0
        # rodzaj rzutu
        if "Dunk" in t:
            s += 4.0; why.append("wsad")
            if "Alley Oop" in t:
                s += 2.5; why[-1] = "wsad po alley-oopie"
            elif "Putback" in t or "Tip" in t:
                s += 1.5; why[-1] = "dobitka wsadem"
            elif "Running" in t or "Driving" in t:
                s += 0.6
            elif "Cutting" in t:
                s += 0.3
        elif "Alley Oop" in t:
            s += 2.6; why.append("alley-oop")
        elif any(w in t for w in ("Layup", "Finger Roll")):
            s += 1.5 if "Reverse" in t else (1.0 if "Finger Roll" in t else 0.6)
            if "Reverse" in t:
                why.append("dwutakt pod obręczą z drugiej strony")
        elif pts == 3:
            s += 1.5 + max(0.0, dist - 26) * 0.35
            if dist >= 29:
                why.append("trójka z %d stóp" % round(dist))
            if "Step Back" in t:
                s += 1.5; why.append("trójka po step-backu")
            elif "Pullup" in t:
                s += 0.6
            elif "Fade" in t or "Turnaround" in t:
                s += 1.0
            if "Heave" in t:
                s += 2.0
        else:
            s += 0.4 + (1.0 if ("Fade" in t or "Turnaround" in t) else 0.0) + (0.9 if "Step Back" in t else 0.0) + (0.4 if "Hook" in t else 0.0)
        # skąd piłka: przechwyt / zbiórka w obronie / blok tuż przed rzutem = kontra; dobitka po pudle kolegi
        kind, st, tov, miss, fb, rb, src_dt, txy = ("ast" if ast is not None else "solo"), None, None, None, False, None, None, None
        for j in range(k - 1, max(-1, k - 14), -1):
            pr = rows[j]
            if pr[0] != q or float(pr[1]) - sec > 9:
                break
            pt = tt(pr)
            if pt in ("Substitution",) or "Timeout" in pt:
                continue
            if ("Turnover" in pt) and len(pr[4]) > 1 and pr[4][1] < len(P) and P[pr[4][1]][2] == team:
                if float(pr[1]) - sec <= 8:
                    st, tov, fb, src_dt = pr[4][1], pr[4][0], True, round(float(pr[1]) - sec, 1)
                    # miejsce straty (ESPN: stopy od kosza drużyny, która straciła piłkę) i rodzaj: złe podanie = przechwyt podania
                    txy = [pr[7], pr[8], "pass" if "Bad Pass" in pt else "strip"] if pr[7] is not None and pr[8] is not None and pr[7] > -100 else [None, None, "pass" if "Bad Pass" in pt else "strip"]
                    kind = "steal" if (st == sc or ast is None or ast == st) else "steal_pass"
                break
            if pt == "Defensive Rebound" and pr[4] and P[pr[4][0]][2] == team:
                fb = float(pr[1]) - sec <= 6
                if fb:  # szybki atak po zbiórce w obronie: kto zebrał (ESPN; zbiórka drużynowa nie ma zawodnika)
                    rb, src_dt = (pr[4][0] if pr[4][0] < len(P) else None), round(float(pr[1]) - sec, 1)
                break
            if pt == "Offensive Rebound" and pr[4] and pr[4][0] == sc and ("Putback" in t or "Tip" in t) and float(pr[1]) - sec <= 3:
                mr = next((rows[m] for m in range(j - 1, max(-1, j - 4), -1) if rows[m][5] and not rows[m][6]
                           and "Free Throw" not in tt(rows[m])), None)
                if mr and mr[4] and mr[4][0] < len(P) and P[mr[4][0]][2] == team:
                    kind, miss = "putback", mr[4][0]
                break
            if pr[5] or "Rebound" in pt or "Turnover" in pt:
                break
        if fb:
            s += 1.8; why.append("kontra po przechwycie" if st is not None else "szybki atak")
            if st is not None and st == sc:
                s += 1.2
        # z syreną: kwarta kończy się bez kolejnego rzutu
        if sec <= 1.0:
            nxt = next((rows[m] for m in range(k + 1, len(rows)) if rows[m][0] != q or rows[m][5] or "End" in tt(rows[m])), None)
            if nxt is None or nxt[0] != q or "End" in tt(nxt):
                s += 6.0 + (3.0 if dist > 35 else 0.0); why.append("równo z syreną" if q < last_q or q < 4 else "równo z syreną na koniec meczu")
        # końcówka: na remis / na prowadzenie w ostatniej minucie 4. kwarty lub dogrywki; zwycięski, gdy prowadzenia nie oddali
        clutch = q >= 4 and sec <= 60 and own_b <= opp_b and own_a >= opp_a
        if clutch:
            s += 3.0 + (1.5 if sec <= 24 else 0.0)
            won = (fin_home[1] > fin_home[0]) == home
            later = [rr for rr in rows[k + 1:] if rr[9] is not None]
            keep = all(((rr[10] - rr[9]) if home else (rr[9] - rr[10])) > 0 for rr in later) if own_a > opp_a else False
            if won and keep:
                s += 4.0; why.append("rzut na zwycięstwo")
            else:
                why.append("na remis" if own_a == opp_a else "na prowadzenie w końcówce")
        # zmiana szansy na wygraną (ESPN wp = gospodarze)
        if k > 0 and r[11] is not None and rows[k - 1][11] is not None:
            dwp = (r[11] - rows[k - 1][11]) * (1 if home else -1)
            if dwp > 0.08:
                s += min(4.0, dwp * 10)
        # and-one: faul przy rzucie i celny jeden wolny tego samego zawodnika w tej samej sekundzie
        if any(float(rr[1]) == sec and rr[0] == q and "Free Throw - 1 of 1" in tt(rr) and rr[6] and rr[4] and rr[4][0] == sc
               for rr in rows[k + 1:k + 8]):
            s += 1.2; why.append("and-one")
        # rozstrzygnięty mecz w 4. kwarcie: mniej efektowne (poza syreną)
        if q >= 4 and abs(own_b - opp_b) >= 20 and not any(w.startswith("równo z syreną") for w in why):
            s *= 0.45
        lu = L[k]
        oppT = game["away"] if home else game["home"]
        mates = sorted(i for i in lu.get(team, ()) if i not in (sc, ast, st, rb) and i < len(P))
        opps = sorted(i for i in lu.get(oppT, ()) if i < len(P))
        mv, fin, fl, lab = sim_move(t)
        if kind in ("steal", "steal_pass") and fin in ("d", "l"):
            mv = "run"
        rec = {"score": round(s, 2), "why": why, "game": game.get("id"), "away": game["away"], "home": game["home"],
               "final": game.get("final"), "t": team, "side": "h" if home else "a", "kind": kind,
               "q": q, "s": sec, "w": _when(q, sec, last_q), "p": pts, "x": round(x, 1), "y": round(y, 1),
               "a": r[9], "h": r[10], "f": fin, "m": mv, "fl": fl, "l": lab, "tt": t, "dist": round(dist, 1),
               "d": (_opis(r, rows[k - 1] if k else r, game, types).split(" (asysta:")[0]),
               "sc": who(sc), "id": str(P[sc][0]), "n": _short(P[sc][1]), "j": jn(sc),
               "as": who(ast) if ast is not None else None, "st": who(st) if st is not None else None,
               "tov": who(tov) if tov is not None else None, "miss": who(miss) if miss is not None else None,
               "rb": who(rb) if rb is not None else None, "dt": src_dt, "fb": fb, "txy": txy,
               "tm": [who(i) for i in mates][:4], "op": [who(i) for i in opps][:5]}
        out.append(rec)
    return out


def cat(c):
    """Rodzaj zagrania do różnorodności akcji nocy: alley-oop, wsad, trójka, dwutakt (też floater i hak), rzut z półdystansu."""
    if "Alley Oop" in c["tt"]:
        return "oop"
    if c["f"] == "d":
        return "dunk"
    if c["p"] == 3:
        return "three"
    return "layup" if c["f"] in ("l", "f", "h") else "jumper"


def select(cands, n=5, per_game=1):
    """Najlepsze n akcji (28.12: różnorodne, nie same alley-oopy): różne mecze (po jednej z meczu, chyba że meczów jest mniej),
    najwyżej 2 alley-oopy i 3 wsady razem; każda kolejna akcja tego samego rodzaju traci 1,6 pkt w wyborze (oceny na stronie
    się nie zmieniają). Dobitki pomijamy (animacja jeszcze ich nie umie). Kolejność odliczania: od piątej do najlepszej."""
    games = {c["game"] for c in cands}
    if len(games) < n:
        per_game = 2
    pick, used, kinds = [], {}, {}
    pool = [c for c in cands if c["kind"] != "putback" and c["score"] > 0]
    while len(pick) < n:
        best, bv = None, -1e9
        for c in pool:
            if c in pick or used.get(c["game"], 0) >= per_game:
                continue
            k = cat(c)
            if k == "oop" and kinds.get("oop", 0) >= 2:
                continue
            if k in ("oop", "dunk") and kinds.get("oop", 0) + kinds.get("dunk", 0) >= 3 and c["score"] < 9:
                continue
            v = c["score"] - 1.6 * kinds.get(k, 0)
            if v > bv:
                best, bv = c, v
        if best is None:
            break
        pick.append(best); used[best["game"]] = used.get(best["game"], 0) + 1; kinds[cat(best)] = kinds.get(cat(best), 0) + 1
    return sorted(pick, key=lambda c: c["score"])


def from_pbp(pbp, jerseys=None, n=5):
    """Cała noc z pliku data/pbp/<data>.json.gz (dict: types, games). jerseys: {id meczu: {id zawodnika: numer}}."""
    allc = []
    for g in pbp["games"]:
        allc += scan(g, pbp["types"], (jerseys or {}).get(str(g.get("id"))))
    return select(allc, n)


if __name__ == "__main__":  # podgląd: 10 najbardziej efektownych akcji nocy, kandydaci na poziom gry
    import gzip
    import json
    for c in reversed(from_pbp(json.load(gzip.open(sys.argv[1], "rt", encoding="utf-8")), n=10)):
        print("%5.1f  %s @ %s  %s kw. %s s  %s · %s" % (c["score"], c["away"], c["home"], c["q"], c["s"], c["d"], ", ".join(c["why"])))
