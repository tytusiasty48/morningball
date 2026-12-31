"""Wygląd zawodników do animacji 3D (etap 3, 26.12): kolor skóry, włosów i wzrost.

- Wzrost i waga: ze składu drużyny w ESPN (site.api.espn.com …/teams/<id>/roster, pola height w calach i weight w funtach);
  waga i wzrost dają budowę ciała (smukła – atletyczna – masywna) w nowym modelu zawodnika.
- Kolor skóry i włosów: TYLKO kolor uśredniony z fragmentu twarzy / czubka głowy na oficjalnym zdjęciu ESPN
  (a.espncdn.com). Zdjęcia nie zapisujemy ani nie pokazujemy; zostaje jeden kolor z palety (skóra: 12 odcieni,
  włosy: 6 barw albo "" = łysy, wtedy głowa w kolorze skóry).
- Pamięć podręczna: gra-gra-src/people.json {id ESPN: {sk, hr, ht, wt}}.
- Ręczne poprawki: gra-src/people_override.json {id ESPN: {sk?, hr?, ht?, "_": "kto"}} mają pierwszeństwo.
Błędy sieci nie zatrzymują wydania: brak danych = domyślny wygląd w animacji."""
import io
import json
import os
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "people.json")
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
    import sys
    sys.path.insert(0, os.path.join(os.path.dirname(HERE), "src"))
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
    """{id zawodnika: {ht: wzrost w calach, wt: waga w funtach, hs: adres zdjęcia}} ze składu drużyny."""
    d = json.loads(_get(ROSTER % tid))
    out = {}
    for a in d.get("athletes", []):
        if a.get("id"):
            out[str(a["id"])] = {"ht": a.get("height"), "wt": a.get("weight"), "hs": (a.get("headshot") or {}).get("href")}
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


def hairstyle(png):
    """Typ fryzury (28.12, akcje nocy) z oficjalnego zdjęcia ESPN — tylko kształt sylwetki włosów (przezroczyste tło), bez twarzy.
    s krótkie, a duża objętość (afro), c średnia objętość (kręcone), l długie / dredy (opadają obok twarzy), b łysy (bez włosów).
    Drugi wynik (opaska) zawsze None — jasny pas nad czołem bywa odblaskiem lamp. Samego zdjęcia nie zapisujemy.
    Kalibracja na 527 zawodnikach (maski skóra / włosy / tło, 28.12): afro ~3%, kręcone ~6%, długie / dredy ~5%."""
    f = _hfeat(png)
    if not f:
        return None, None
    hw, dark, hang = f["hw"], f["dark"], f["hang"]
    ok = hw < 5
    if f.get("shaved"):
        hs = "b"
    elif ok and dark >= 0.62 and hw >= 1.6:
        hs = "a"
    elif ok and hang >= 0.8 and not (dark >= 0.45 and hw >= 1.6):
        hs = "l"
    elif ok and dark >= 0.45 and hw >= 1.45:
        hs = "c"
    else:
        hs = "s"
    return hs, None  # opaski nie rozpoznajemy pewnie (odblask lamp na ogolonej głowie wygląda podobnie), więc ich nie rysujemy


L_ = lambda q: 0.299 * q[0] + 0.587 * q[1] + 0.114 * q[2]  # noqa: E731


def _hfeat(png):
    from PIL import Image
    im = Image.open(io.BytesIO(png)).convert("RGBA").resize((208, 152))
    W, H = im.size; px = im.load()
    op = lambda x, y: px[x, y][3] > 200
    sk = lambda x, y: _skinlike(*px[x, y][:3])
    xs = range(int(W * 0.42), int(W * 0.58))
    top = next((y for y in range(H) if sum(1 for x in xs if op(x, y)) >= len(xs) * 0.5), None)
    if top is None: return None
    cen = range(int(W * 0.44), int(W * 0.56))
    def skf(y):
        c = [x for x in cen if op(x, y)]
        return sum(1 for x in c if sk(x, y)) / max(1, len(c))
    y_s = next((y for y in range(top + 2, min(H, top + 60)) if skf(y) > 0.55), None)
    if y_s is None: return None
    def extent(y, pred):
        xs_ = [x for x in range(W) if op(x, y) and pred(x, y)]
        return (min(xs_), max(xs_)) if xs_ else None
    fws = []
    for y in range(y_s + 3, min(H, y_s + 22)):
        e = extent(y, sk)
        if e: fws.append(e[1] - e[0] + 1)
    fw = sorted(fws)[len(fws) // 2] if fws else 40
    fc = W / 2
    e0 = [extent(y, sk) for y in range(y_s + 3, min(H, y_s + 22))]
    e0 = [e for e in e0 if e]
    if e0: fc = sum((a + b) / 2 for a, b in e0) / len(e0)
    # opaska: jasny pas nad linią włosów
    band, bcols, by0 = 0, [], None
    for y in range(max(top, y_s - int(fw * 0.32)), y_s + 1):
        row = [px[x, y] for x in range(int(fc - fw * 0.3), int(fc + fw * 0.3)) if 0 <= x < W and op(x, y)]
        if not row: continue
        br = [q for q in row if not _skinlike(*q[:3]) and L_(q) >= 110]
        if len(br) >= 0.7 * len(row):
            band += 1; bcols += br; by0 = y if by0 is None else by0
    # jasny pas bez ciemnych włosów nad nim to zwykle odblask lamp na ogolonej głowie, nie opaska
    dark_above = 0
    if by0 is not None:
        for y in range(top, by0):
            row = [px[x, y] for x in cen if op(x, y)]
            if row and sum(1 for q in row if not _skinlike(*q[:3]) and L_(q) < 95) >= 0.4 * len(row):
                dark_above += 1
    # objętość: szerokość sylwetki nad linią włosów, wysokość ciemnych włosów w środku
    hw = 0
    for y in range(top, y_s):
        e = extent(y, lambda x, y: True)
        if e: hw = max(hw, e[1] - e[0] + 1)
    dark_rows = 0
    for y in range(top, y_s):
        row = [px[x, y] for x in cen if op(x, y)]
        if row and sum(1 for q in row if not _skinlike(*q[:3]) and L_(q) < 95) >= 0.5 * len(row): dark_rows += 1
    # długie: ciemne piksele obok twarzy od wysokości uszu do szyi (poza obrysem skóry)
    hang, tot = 0, 0
    for y in range(y_s + int(fw * 0.5), min(H, y_s + int(fw * 1.15))):
        e = extent(y, sk)
        l, r = (e if e else (int(fc - fw / 2), int(fc + fw / 2)))
        for x in list(range(int(l - fw * 0.28), l)) + list(range(r + 1, int(r + fw * 0.28))):
            if 0 <= x < W:
                tot += 1
                if op(x, y) and not sk(x, y) and L_(px[x, y]) < 95: hang += 1
    hb, shaved = None, False
    if band >= 3 and bcols:
        if dark_above >= 2:
            hb = "#%02x%02x%02x" % tuple(sorted(q[k] for q in bcols)[len(bcols) // 2] for k in range(3))
        else:
            shaved = True
    return {"shaved": shaved, "hh": round((y_s - top) / fw, 3), "dark": round(dark_rows / fw, 3), "hw": round(hw / fw, 3), "hang": round(hang / max(1, tot), 3), "band": band, "hb": hb, "fw": fw}


def headband(png):
    """Biała opaska na czole (30.12): jednolity, jasny i bezbarwny pas przez całą szerokość czoła. Zwraca None albo {hb: kolor, hr: kolor włosów
    znad opaski (None, gdy ich nie widać)}. Opaska zasłania linię włosów, więc bez tego gracz z opaską wychodził łysy albo siwy (Ingram, Adebayo)."""
    from PIL import Image
    im = Image.open(io.BytesIO(png)).convert("RGBA").resize((208, 152))
    W, H = im.size
    px = im.load()
    xs = range(int(W * 0.40), int(W * 0.60))
    top = next((y for y in range(H) if sum(1 for x in xs if px[x, y][3] > 200) >= len(xs) * 0.4), None)
    if top is None:
        return None
    rows, dark = [], []
    for y in range(top, min(H, top + 34)):
        r = [px[x, y][:3] for x in xs if px[x, y][3] > 200]
        if len(r) < 14:
            continue
        w = [q for q in r if L_(q) > 180 and max(q) - min(q) < 42]
        if len(w) >= 0.6 * len(r):
            m = sum(map(L_, w)) / len(w)
            rows.append((sum((L_(q) - m) ** 2 for q in w) / len(w)) ** 0.5)
        elif not rows:
            dark += [q for q in r if L_(q) < 80]
    if len(rows) < 4 or sorted(rows)[len(rows) // 2] > 20:
        return None
    hr = _near(tuple(sorted(q[k] for q in dark)[len(dark) // 2] for k in range(3)), ["#121010", "#2a1c13", "#4b3222"]) if len(dark) > 20 else None
    return {"hb": "#f1f2f4", "hr": hr}


def look_all(png):
    """Cały wygląd z jednego zdjęcia: {sk, hr, hs, hp, bd, hb}; opaska poprawia odczyt włosów."""
    e = {}
    e["sk"], e["hr"] = looks(png)
    e["hs"] = hairstyle(png)[0]
    hp, bd = hairprof(png)
    if hp:
        e["hp"], e["bd"] = hp, bd
    b = headband(png)
    if b:
        e["hb"] = b["hb"]
        e["hr"] = b["hr"] or ("#121010" if e["hr"] in ("", "#8f8a85", "#9c7646") else e["hr"])
        if e["hs"] == "b":
            e["hs"] = "l" if hp and hp[2] > 0.5 else "s"
        if hp and max(hp[0], hp[1]) < 0.05:
            e["hp"] = [0.05, 0.03, hp[2]]  # krótkie włosy schowane za opaską
    elif e["hr"] == "":
        e["hs"] = "b"
    return e


def hairprof(png):
    """Fryzura i zarost z sylwetki na oficjalnym zdjęciu ESPN (28.12 wieczór): liczby, nie obraz — zdjęcia nie zapisujemy.
    Punkt odniesienia: oczy (ciemne plamki po obu stronach twarzy, pod skórą czoła), jednostka: szerokość twarzy (fw).
    hp = [wysokość włosów nad czaszką, nadmiar szerokości włosów ponad głowę, długość opadających włosów pod oczami (0: brak)];
    bd = udział zarostu w strefach [wąsy, broda, żuchwa, policzki] (0–1). Kalibracja na 527 zawodnikach: łysi mają czubek
    0,68 fw nad oczami i szerokość 1,12 fw; krótkie +0,09, kręcone +0,33, afro +0,45 nad czaszką. Gdy oczu nie da się pewnie wskazać,
    przyjmujemy wzorcowy kadr ESPN (oczy w wierszu 112 z 304); None tylko bez twarzy na zdjęciu."""
    f = _hprof(png)
    if not f:
        return None, None
    hp = [round(max(0.0, f["te"] - 0.68), 2), round(max(0.0, f["vw"] - 1.12), 2), round(f["hg"], 2) if f["hgf"] >= 0.4 else 0.0]
    return hp, [round(v, 2) for v in f["bd"]]


def _hprof(png, dbg=False):
    from PIL import Image
    im = Image.open(io.BytesIO(png)).convert("RGBA").resize((416, 304))
    W, H = im.size; px = im.load()
    op = lambda x, y: px[x, y][3] > 200
    skm = {}
    def sk(x, y):
        k = (x, y)
        if k not in skm: skm[k] = _skinlike(*px[x, y][:3])
        return skm[k]
    xs = range(int(W * 0.42), int(W * 0.58))
    top = next((y for y in range(H) if sum(1 for x in xs if op(x, y)) >= len(xs) * 0.5), None)
    if top is None: return None
    cen = range(int(W * 0.44), int(W * 0.56))
    def skf(y):
        c = [x for x in cen if op(x, y)]
        return sum(1 for x in c if sk(x, y)) / max(1, len(c))
    y_s = next((y for y in range(top + 2, min(H, top + 120)) if skf(y) > 0.55), None)
    def ext(y, pred):
        q = [x for x in range(W) if op(x, y) and pred(x, y)]
        return (min(q), max(q)) if q else None
    fws, cs = [], []
    for y in range(y_s + 6, min(H, y_s + 44)) if y_s is not None else ():
        e = ext(y, sk)
        if e: fws.append(e[1] - e[0] + 1); cs.append((e[0] + e[1]) / 2)
    fw = sorted(fws)[len(fws) // 2] if fws else 0; fc = sorted(cs)[len(cs) // 2] if cs else 0
    # zdjęcia ESPN są kadrowane jednakowo: oczy w wierszu 112 z 304, środek twarzy w 205,5 z 416, twarz ok. 96 px (mediana 452 zdjęć,
    # rozstęp ćwiartkowy oczu ±1 px). Gdy barwa skóry nie daje pewnej twarzy (bardzo jasna, bardzo ciemna, prześwietlona), bierzemy te wartości,
    # a skórę rozpoznajemy po barwie policzków w tym miejscu (a nie po stałych progach)
    YE = 112.0 * H / 304
    adapt = y_s is None or not (76 <= fw <= 124) or abs(fc - 205.5 * W / 416) > 15
    if adapt:
        fw, fc = 96.0 * W / 416, 205.5 * W / 416
        pt = [_ycc(*px[x, y][:3]) for y in range(int(YE + 0.12 * fw), int(YE + 0.42 * fw)) for x in range(int(fc - 0.3 * fw), int(fc + 0.3 * fw)) if op(x, y)]
        if len(pt) < 50: return None
        Y0, B0, R0 = (sorted(q[k] for q in pt)[len(pt) // 2] for k in range(3))
        skm.clear()
        def sk(x, y):
            k = (x, y)
            if k not in skm:
                yy, cb, cr = _ycc(*px[x, y][:3]); skm[k] = abs(cb - B0) <= 9 and abs(cr - R0) <= 9 and 0.5 * Y0 <= yy <= 1.6 * Y0
            return skm[k]
        if y_s is None: y_s = next((y for y in range(top + 2, int(YE)) if skf(y) > 0.55), int(YE - 0.4 * fw))
    skin = [px[x, y][:3] for y in range(y_s + 6, min(H, y_s + 40)) for x in range(int(fc - fw * 0.2), int(fc + fw * 0.2)) if op(x, y) and sk(x, y)]
    if adapt: skin = [px[x, y][:3] for y in range(int(YE + 0.12 * fw), int(YE + 0.42 * fw)) for x in range(int(fc - 0.3 * fw), int(fc + 0.3 * fw)) if op(x, y) and sk(x, y)] or skin
    sl = sorted(L_(q) for q in skin)[int(len(skin) * 0.6)] if skin else 120
    dark = lambda x, y: op(x, y) and not sk(x, y) and L_(px[x, y]) < min(125, 0.78 * sl)
    # jasne włosy i zarost (blond, rude, jasnobrązowe) nie są ciemniejsze od jasnej skóry: rozpoznajemy je też po barwie włosów z czubka głowy
    hq = [px[x, y][:3] for y in range(top + 2, int(top + 0.22 * fw)) for x in range(int(fc - 0.25 * fw), int(fc + 0.25 * fw)) if op(x, y) and not sk(x, y)]
    hcol = tuple(sorted(q[k] for q in hq)[len(hq) // 2] for k in range(3)) if len(hq) > 40 else None
    def hairish(x, y):
        if dark(x, y): return True
        if hcol is None or not op(x, y) or sk(x, y): return False
        q = px[x, y]; return (q[0] - hcol[0]) ** 2 + (q[1] - hcol[1]) ** 2 + (q[2] - hcol[2]) ** 2 < 34 ** 2
    # sylwetka: szerokość w każdym wierszu (najdłuższy odcinek wokół środka twarzy)
    def span(y):
        c = int(fc)
        if not op(c, y):
            q = [x for x in range(int(fc - fw), int(fc + fw)) if 0 <= x < W and op(x, y)]
            if not q: return None
            c = q[len(q) // 2]
        l = c
        while l > 0 and op(l - 1, y): l -= 1
        r = c
        while r < W - 1 and op(r + 1, y): r += 1
        return (l, r)
    # objętość nad linią włosów: wysokość i największa szerokość (w fw)
    vw = 0
    for y in range(top, y_s):
        s = span(y)
        if s: vw = max(vw, (s[1] - s[0] + 1) / fw)
    vh = (y_s - top) / fw
    # kok / spięte dredy na czubku: wąski wystający fragment nad główną masą włosów
    widths = []
    for y in range(top, y_s):
        s = span(y); widths.append((s[1] - s[0] + 1) / fw if s else 0)
    kn = 0.0
    if widths and vh > 0.3:
        # najwyżej położony wiersz, w którym szerokość przekracza 0.6 fw (główna masa); powyżej tylko wąski kok
        main = next((k for k, w in enumerate(widths) if w > 0.6), None)
        if main is not None and main > 0:
            above = widths[:main]
            if above and max(above) < 0.45: kn = main / fw
    # oczy (punkt odniesienia, niezapisywany): wiersze z ciemnymi plamkami po obu stronach środka twarzy
    dk2 = lambda x, y: op(x, y) and not sk(x, y) and L_(px[x, y]) < 0.62 * sl
    rowsd = []
    for y in range(int(y_s + 0.1 * fw), min(H, int(y_s + 1.0 * fw))):
        a_ = sum(1 for x in range(int(fc - 0.32 * fw), int(fc - 0.1 * fw)) if 0 <= x < W and dk2(x, y))
        b_ = sum(1 for x in range(int(fc + 0.1 * fw), int(fc + 0.32 * fw)) if 0 <= x < W and dk2(x, y))
        # nad plamką musi być skóra (czoło / powieka), inaczej to brzeg włosów przy skroniach
        rowsd.append((y, min(a_, b_)))
    cl, cur = [], []
    for y, v in rowsd:
        if v >= max(2, 0.03 * fw): cur.append((y, v))
        elif cur: cl.append(cur); cur = []
    if cur: cl.append(cur)
    cl = [c for c in cl if len(c) >= 2]
    def skin_above(c):
        y0 = c[0][0]; n = t = 0
        for y in range(max(0, int(y0 - 0.08 * fw)), y0):
            for x in list(range(int(fc - 0.3 * fw), int(fc - 0.12 * fw))) + list(range(int(fc + 0.12 * fw), int(fc + 0.3 * fw))):
                if 0 <= x < W and op(x, y): n += 1; t += sk(x, y)
        return t / max(1, n)
    cl = [c for c in cl if skin_above(c) > 0.5]
    # brwi i oczy: pierwsze dwie grupy ze skórą nad sobą; oczy to druga (gdy blisko) albo dół pierwszej
    if not cl or adapt: y_eye = YE
    elif len(cl) >= 2 and cl[1][0][0] - cl[0][-1][0] < 0.22 * fw: y_eye = (cl[1][0][0] + cl[1][-1][0]) / 2
    else: y_eye = cl[0][-1][0] - 0.02 * fw
    if abs(y_eye - YE) > 9 * H / 304: y_eye = YE  # wykrycie dalej niż 9 px od wzorca ESPN to pomyłka (brwi, brzeg włosów)
    # opadające włosy: od poziomu ust w dół do 1,2 fw pod oczami, ciemne piksele daleko od środka (poza twarzą i szyją)
    hang, hl = 0, 0.0
    rows_h = range(int(y_eye + 0.45 * fw), min(H, int(y_eye + 1.25 * fw)))
    for y in rows_h:
        cl_ = sum(1 for x in range(int(fc - 0.9 * fw), int(fc - 0.5 * fw)) if 0 <= x < W and hairish(x, y))
        cr_ = sum(1 for x in range(int(fc + 0.5 * fw), int(fc + 0.9 * fw)) if 0 <= x < W and hairish(x, y))
        if cl_ > 0.06 * fw and cr_ > 0.06 * fw: hang += 1; hl = (y - y_eye) / fw
    hangf = hang / max(1, len(rows_h))
    # długie włosy muszą też być obok uszu (ciągną się od głowy); sama ciemna koszulka na barkach to nie włosy
    ear = 0
    for y in range(int(y_eye), int(y_eye + 0.3 * fw)):
        e_l = sum(1 for x in range(int(fc - 0.8 * fw), int(fc - 0.48 * fw)) if 0 <= x < W and hairish(x, y))
        e_r = sum(1 for x in range(int(fc + 0.48 * fw), int(fc + 0.8 * fw)) if 0 <= x < W and hairish(x, y))
        if min(e_l, e_r) > 0.08 * fw: ear += 1
    if ear < 0.12 * fw: hangf, hl = 0.0, 0.0
    y_jaw = y_eye  # do rysowania stref
    def zone(dy0, dy1, ax0, ax1):
        n = d = 0
        for y in range(int(y_eye + dy0 * fw), int(y_eye + dy1 * fw)):
            for x in range(int(fc - ax1 * fw), int(fc + ax1 * fw) + 1):
                if not (0 <= x < W and 0 <= y < H) or abs(x - fc) < ax0 * fw or not op(x, y): continue
                n += 1; d += hairish(x, y)
        return round(d / max(1, n), 2)
    bd = [zone(0.33, 0.43, 0, 0.15), zone(0.6, 0.88, 0, 0.17), zone(0.5, 0.82, 0.15, 0.42), zone(0.2, 0.5, 0.31, 0.47)]
    top_eye = (y_eye - top) / fw
    vw = 0
    for y in range(top, int(y_eye - 0.25 * fw)):
        s_ = span(y)
        if s_: vw = max(vw, (s_[1] - s_[0] + 1) / fw)
    out = {"te": round(top_eye, 3), "vh": round(vh, 3), "vw": round(vw, 3), "kn": round(kn, 3), "hg": round(hl, 3), "hgf": round(hangf, 3), "bd": bd, "fw": fw}
    if dbg: out["_"] = dict(top=top, y_s=y_s, fc=fc, y_eye=y_eye, sl=sl, adapt=adapt)
    return out


def enrich(sim):
    """Dopisuje sim["ppl"] = {id: {sk, hr, ht}} dla podającego, strzelców, obrońców i pozostałych zawodników na parkiecie
    (także asystujący „pa” i w kontrze zawodnicy z „tr”: „o” stracił piłkę, „x” przechwycił / zebrał)."""
    ids = {sim.get("id")} | {p.get("id") for p in sim.get("plays", [])} | {d[2] for p in sim.get("plays", []) for k in ("dd", "tm", "op")
                                                                          for d in p.get(k, [])}
    ids |= {p["pa"][2] for p in sim.get("plays", []) if p.get("pa")}
    ids |= {(p.get("tr") or {})[k][2] for p in sim.get("plays", []) for k in ("o", "x") if (p.get("tr") or {}).get(k)}
    ids |= {(p.get("bl") or {})[k][2] for p in sim.get("plays", []) for k in ("o", "rv") if (p.get("bl") or {}).get(k)}  # blok: rzucający i wracający rywal
    ids = {str(i) for i in ids if i}
    cache, ovr = _load(CACHE), _load(OVR)
    need = [i for i in ids if not all(k in cache.get(i, {}) for k in ("sk", "ht", "wt"))]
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
            if info.get(i, {}).get("wt"):
                e["wt"] = round(float(info[i]["wt"]))
            if "sk" not in e:
                try:
                    png_ = _get((info.get(i) or {}).get("hs") or HS % i)
                    e.update(look_all(png_))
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
        e = {k: e[k] for k in ("sk", "hr", "ht", "wt", "hs", "hb", "hp", "bd") if k in e and e[k] is not None}
        if e:
            ppl[i] = e
    sim["ppl"] = ppl
    return sim


def all_rosters(force=False):
    """Przelicza wygląd wszystkich zawodników ze składów 30 drużyn do gra-gra-src/people.json (ok. 15 s z dostępem do a.espncdn.com).
    Uruchamiać z sesji, która widzi a.espncdn.com: python3 gra-src/people.py --all  (--force: także już policzonych)."""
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
        if info[i].get("wt"):
            e["wt"] = round(float(info[i]["wt"]))
        if force or "sk" not in e:
            try:
                e.pop("hb", None)
                e.update(look_all(_get(info[i].get("hs") or HS % i)))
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
