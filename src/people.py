"""Wygląd zawodników do animacji 3D (etap 3, 26.12): kolor skóry, włosów i wzrost.

- Wzrost: ze składu drużyny w ESPN (site.api.espn.com …/teams/<id>/roster, pole height w calach).
- Kolor skóry i włosów: TYLKO kolor uśredniony z fragmentu twarzy / czubka głowy na oficjalnym zdjęciu ESPN
  (a.espncdn.com). Zdjęcia nie zapisujemy ani nie pokazujemy; zostaje jeden kolor z palety (skóra: 12 odcieni,
  włosy: 6 barw albo "" = łysy, wtedy głowa w kolorze skóry).
- Pamięć podręczna: data/people.json {id ESPN: {sk, hr, ht}} — poranny przebieg commituje ją razem z wydaniem.
- Ręczne poprawki: src/people_override.json {id ESPN: {sk?, hr?, ht?, "_": "kto"}} mają pierwszeństwo.
Błędy sieci nie zatrzymują wydania: brak danych = domyślny wygląd w animacji."""
import io
import json
import os
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(os.path.dirname(HERE), "data", "people.json")
OVR = os.path.join(HERE, "people_override.json")
HS = "https://a.espncdn.com/i/headshots/nba/players/full/%s.png"
ROSTER = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/%s/roster"
TEAMS = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams"
SKIN = ["#f3d2b3", "#e8bc96", "#dba57c", "#c98f66", "#b77b53", "#a26846", "#8d583b", "#7a4a31", "#673d28", "#553221", "#45281b", "#372016"]
HAIR = {"#121010": "czarne", "#2a1c13": "ciemnobrązowe", "#4b3222": "brązowe", "#9c7646": "blond", "#7b3b1f": "rude", "#8f8a85": "siwe"}


def _get(url, timeout=12):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 MorningBall"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def _load(p):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def team_ids():
    """{trójliterowy skrót: id drużyny ESPN} (gdy w danych nie ma tid)."""
    import espn
    d = json.loads(_get(TEAMS))
    out = {}
    for sp in d.get("sports", []):
        for lg in sp.get("leagues", []):
            for t in lg.get("teams", []):
                tm = t.get("team") or {}
                out[espn.tri(tm.get("abbreviation", ""))] = tm.get("id")
    return out


def roster(tid):
    """{id zawodnika: {ht: wzrost w calach, hs: adres zdjęcia}} ze składu drużyny."""
    d = json.loads(_get(ROSTER % tid))
    out = {}
    for a in d.get("athletes", []):
        if a.get("id"):
            out[str(a["id"])] = {"ht": a.get("height"), "hs": (a.get("headshot") or {}).get("href")}
    return out


def _ycc(r, g, b):
    y = 0.299 * r + 0.587 * g + 0.114 * b
    return y, 128 - 0.168736 * r - 0.331264 * g + 0.5 * b, 128 + 0.5 * r - 0.418688 * g - 0.081312 * b


def _skinlike(r, g, b):
    y, cb, cr = _ycc(r, g, b)
    return 77 <= cb <= 135 and 133 <= cr <= 180 and y > 30


def _lab_l(rgb):
    lin = [((c / 255) / 12.92 if c / 255 <= 0.04045 else (((c / 255) + 0.055) / 1.055) ** 2.4) for c in rgb]
    y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
    return 116 * (y ** (1 / 3) if y > 0.008856 else 7.787 * y + 16 / 116) - 16


def _near(rgb, pal, stretch=1.0, mid=0.0):
    """Najbliższa barwa z palety. stretch > 1: zdjęcia z lampą błyskową rozjaśniają ciemną skórę, więc jasność (L*)
    rozciągamy w dół od najjaśniejszego odcienia przed wyborem (kalibracja na zdjęciach ESPN, 26.12).
    mid: dodatkowe przyciemnienie średnich odcieni (L* 48–64, łagodnie do zera przy 40 i 72) — odblaski lampy najbardziej
    rozjaśniają średnio ciemną skórę (kontrola 27.12 na 15 zawodnikach: średni błąd z 7 do 5 jednostek L*)."""
    L = _lab_l(rgb)
    L0 = L
    if stretch != 1.0:
        L = 86 - (86 - L) * stretch
    if mid:
        L -= mid * max(0.0, min(1.0, (L0 - 40) / 8, (72 - L0) / 8))
    hexes = list(pal)
    return min(hexes, key=lambda h: abs(_lab_l((int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))) - L))


def looks(png, debug=False):
    """(kolor skóry, kolor włosów albo "" gdy łysy) z oficjalnego zdjęcia ESPN (1040×760, przezroczyste tło, głowa na środku).
    Skóra: jaśniejsza z median czoła i policzków (broda i włosy są ciemniejsze od skóry), z pominięciem odblasków.
    Włosy: pas tuż pod czubkiem głowy; gdy kolorem nie odbiega od skóry — łysy."""
    from PIL import Image
    im = Image.open(io.BytesIO(png)).convert("RGBA").resize((208, 152))
    W, H = im.size
    px = im.load()
    xs = range(int(W * 0.42), int(W * 0.58))
    top = next((y for y in range(H) if sum(1 for x in xs if px[x, y][3] > 200) >= len(xs) * 0.5), None)
    if top is None:
        raise ValueError("brak sylwetki")

    def med(y0, y1):
        c = [px[x, y][:3] for x in xs for y in range(max(0, y0), min(H, y1)) if px[x, y][3] > 200]
        if len(c) < 20:
            return None
        c.sort(key=lambda q: 0.299 * q[0] + 0.587 * q[1] + 0.114 * q[2])
        c = c[: max(1, int(len(c) * 0.8))]  # bez najjaśniejszych 20% (odblaski lamp)
        return tuple(sorted(q[k] for q in c)[len(c) // 2] for k in range(3))
    lum = lambda q: 0.299 * q[0] + 0.587 * q[1] + 0.114 * q[2]
    # twarz: od czoła do brody; piksele o barwie skóry, bez 15% najjaśniejszych (odblaski); skóra = 70. centyl jasności
    # (włosy, broda, brwi i oczy są ciemniejsze od skóry, więc niższe centyle to często zarost)
    fc = [px[x, y][:3] for x in range(int(W * 0.4), int(W * 0.6)) for y in range(top + int(H * 0.08), min(H, top + int(H * 0.38)))
          if px[x, y][3] > 200 and _skinlike(*px[x, y][:3])]
    if len(fc) < 60:
        raise ValueError("brak twarzy")
    fc.sort(key=lum)
    fc = fc[: int(len(fc) * 0.85)]
    k0 = int(len(fc) * 0.6)
    band = fc[k0: int(len(fc) * 0.8) + 1]
    skin = tuple(sorted(q[k] for q in band)[len(band) // 2] for k in range(3))
    fore = cheek = skin
    sk = _near(skin, SKIN, 1.2, 6.0)
    hair = med(top + 1, top + int(H * 0.04))
    hr = "" if (hair is None or sum((a - b) ** 2 for a, b in zip(hair, skin)) ** 0.5 < 42) else _near(hair, list(HAIR))
    if hair is not None and lum(hair) > 165:  # biały/jasny pas na czubku głowy to zwykle opaska, nie siwe włosy
        hr = "#121010"
    if debug:
        return sk, hr, {"top": top, "fore": fore, "cheek": cheek, "hair": hair}
    return sk, hr


def enrich(sim):
    """Dopisuje sim["ppl"] = {id: {sk, hr, ht}} dla podającego, strzelców, obrońców i pozostałych zawodników na parkiecie."""
    ids = {sim.get("id")} | {p.get("id") for p in sim.get("plays", [])} | {d[2] for p in sim.get("plays", []) for k in ("dd", "tm", "op")
                                                                          for d in p.get(k, [])}
    ids = {str(i) for i in ids if i}
    cache, ovr = _load(CACHE), _load(OVR)
    need = [i for i in ids if not all(k in cache.get(i, {}) for k in ("sk", "ht"))]
    if need:
        tid = sim.get("tid") or {}
        if not tid:
            try:
                ti = team_ids()
                tid = {t: ti.get(t) for t in (sim.get("away"), sim.get("home")) if ti.get(t)}
            except Exception:  # noqa: BLE001
                tid = {}
        info = {}
        for t in tid.values():
            try:
                info.update(roster(t))
            except Exception:  # noqa: BLE001
                pass
        for i in need:
            e = cache.setdefault(i, {})
            if info.get(i, {}).get("ht"):
                e["ht"] = round(float(info[i]["ht"]))
            if "sk" not in e:
                try:
                    e["sk"], e["hr"] = looks(_get((info.get(i) or {}).get("hs") or HS % i))
                    e.pop("err", None)
                except Exception as ex:  # noqa: BLE001  — przyczyna zostaje w pamięci (np. brak dostępu do a.espncdn.com w chmurze)
                    e["err"] = (type(ex).__name__ + ": " + str(ex))[:90]
        try:
            os.makedirs(os.path.dirname(CACHE), exist_ok=True)
            with open(CACHE, "w", encoding="utf-8") as f:
                json.dump({k: cache[k] for k in sorted(cache)}, f, ensure_ascii=False, separators=(",", ":"))
        except OSError:
            pass
    ppl = {}
    for i in ids:
        e = dict(cache.get(i, {}))
        e.update({k: v for k, v in ovr.get(i, {}).items() if not k.startswith("_")})
        e = {k: e[k] for k in ("sk", "hr", "ht") if k in e}
        if e:
            ppl[i] = e
    sim["ppl"] = ppl
    return sim


def all_rosters(force=False):
    """Przelicza wygląd wszystkich zawodników ze składów 30 drużyn do data/people.json (ok. 15 s z dostępem do a.espncdn.com).
    Uruchamiać z sesji, która widzi a.espncdn.com: python3 src/people.py --all  (--force: także już policzonych)."""
    from concurrent.futures import ThreadPoolExecutor
    cache, info = _load(CACHE), {}
    for t in team_ids().values():
        try:
            info.update(roster(t))
        except Exception:  # noqa: BLE001
            pass

    def one(i):
        e = dict(cache.get(i, {}))
        if info[i].get("ht"):
            e["ht"] = round(float(info[i]["ht"]))
        if force or "sk" not in e:
            try:
                e["sk"], e["hr"] = looks(_get(info[i].get("hs") or HS % i))
                e.pop("err", None)
            except Exception as ex:  # noqa: BLE001
                e["err"] = (type(ex).__name__ + ": " + str(ex))[:90]
        return i, e
    with ThreadPoolExecutor(8) as ex:
        for i, e in ex.map(one, sorted(info)):
            cache[i] = e
    with open(CACHE, "w", encoding="utf-8") as f:
        json.dump({k: cache[k] for k in sorted(cache)}, f, ensure_ascii=False, separators=(",", ":"))
    return len(info), sum(1 for i in info if "sk" in cache[i])


if __name__ == "__main__":
    import sys
    if "--all" in sys.argv:
        print("zawodników: %d, z kolorem skóry: %d" % all_rosters("--force" in sys.argv))
