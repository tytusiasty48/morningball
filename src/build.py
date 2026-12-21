"""MorningBall scroll: night.json -> index.html (jedna strona do porannego przewijania)."""
import json
import os
import re, html, sys, colorsys

C = {
    "ATL": ("#E03A3E", "#C1D32F"), "BOS": ("#007A33", "#BA9653"), "BKN": ("#2B2B2B", "#777D84"),
    "CHA": ("#1D1160", "#00788C"), "CHI": ("#CE1141", "#000000"), "CLE": ("#860038", "#041E42"),
    "DAL": ("#00538C", "#002B5E"), "DEN": ("#0E2240", "#FEC524"), "DET": ("#C8102E", "#1D42BA"),
    "GSW": ("#1D428A", "#FFC72C"), "HOU": ("#CE1141", "#000000"), "IND": ("#002D62", "#FDBB30"),
    "LAC": ("#C8102E", "#1D428A"), "LAL": ("#552583", "#FDB927"), "MEM": ("#5D76A9", "#12173F"),
    "MIA": ("#98002E", "#F9A01B"), "MIL": ("#00471B", "#8A7B4E"), "MIN": ("#0C2340", "#236192"),
    "NOP": ("#0C2340", "#C8102E"), "NYK": ("#006BB6", "#F58426"), "OKC": ("#007AC1", "#EF3B24"),
    "ORL": ("#0077C0", "#1A1A1A"), "PHI": ("#006BB6", "#ED174C"), "PHX": ("#1D1160", "#E56020"),
    "POR": ("#E03A3E", "#1A1A1A"), "SAC": ("#5A2D81", "#63727A"), "SAS": ("#2B2B2B", "#8A8D8F"),
    "TOR": ("#CE1141", "#1A1A1A"), "UTA": ("#002B5C", "#F9A01B"), "WAS": ("#002B5C", "#E31837"),
}
NAMES = {"ATL": "Hawks", "BOS": "Celtics", "BKN": "Nets", "CHA": "Hornets", "CHI": "Bulls", "CLE": "Cavaliers",
         "DAL": "Mavericks", "DEN": "Nuggets", "DET": "Pistons", "GSW": "Warriors", "HOU": "Rockets",
         "IND": "Pacers", "LAC": "Clippers", "LAL": "Lakers", "MEM": "Grizzlies", "MIA": "Heat", "MIL": "Bucks",
         "MIN": "Timberwolves", "NOP": "Pelicans", "NYK": "Knicks", "OKC": "Thunder", "ORL": "Magic",
         "PHI": "76ers", "PHX": "Suns", "POR": "Trail Blazers", "SAC": "Kings", "SAS": "Spurs", "TOR": "Raptors",
         "UTA": "Jazz", "WAS": "Wizards"}
RATING = {"hot": ("Koniecznie", "#ff5a36"), "good": ("Warto", "#3d9cff"), "meh": ("Można pominąć", "#7c8796")}
HERE = os.path.dirname(os.path.abspath(__file__))  # pliki obok build.py, niezależnie od folderu uruchomienia
LOGO = json.load(open(os.path.join(HERE, "logos.json")))


def e(s):
    return html.escape(str(s), quote=True)


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def deep(h):
    r, g, b = [x / 255 for x in rgb(h)]
    hh, s, v = colorsys.rgb_to_hsv(r, g, b)
    r, g, b = colorsys.hsv_to_rgb(hh, min(1, s * 1.15), v * 0.8)
    return "#%02x%02x%02x" % (round(r * 255), round(g * 255), round(b * 255))


def lum(hx):
    r, g, b = rgb(hx)
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255


def vis(t):
    """Kolor drużyny czytelny na ciemnym tle (wykresy)."""
    p, s2 = deep(C[t][0]), C[t][1]
    if lum(p) < 0.14:
        p = s2 if lum(s2) > 0.25 else "#8c97a8"
    return p


def pairv(a, h):
    ca, ch = vis(a), vis(h)
    if sum(abs(x - y) for x, y in zip(rgb(ca), rgb(ch))) < 150:
        alt = C[h][1] if lum(C[h][1]) > 0.14 else "#8c97a8"
        ch = alt
    return ca, ch


def pair(a, h):
    ca, ch = C[a][0], C[h][0]
    if sum(abs(x - y) for x, y in zip(rgb(ca), rgb(ch))) < 150:
        ch = C[h][1]
    return deep(ca), deep(ch)


def logo(t, cls="lg"):  # przezroczyste PNG ESPN (wersja na ciemne tło), osadzone raz jako klasa CSS
    return '<i class="%s lgo L%s" role="img" aria-label="%s"></i>' % (cls, e(t), e(t))


def with_logos(h):
    used = sorted(set(re.findall(r'lgo L([A-Z]{3})', h)))
    css = ".lgo{display:inline-block;background:center/contain no-repeat;flex:none}" + "".join(
        '.L%s{background-image:url(%s)}' % (t, LOGO[t]) for t in used if t in LOGO)
    return h.replace("</head>", '<style id="logos">' + css + "</style></head>", 1)


def panels(a, h, P, M):
    """Wyróżnieni + Warto wiedzieć, osobno dla każdej drużyny (tło w kolorze zespołu, jedno logo)."""
    out = []
    for t in (a, h):
        pi = "".join("<li>%s</li>" % x for tt, x in P if tt == t)
        mi = "".join("<li>%s</li>" % x for tt, x in M if tt == t)
        if not pi and not mi:
            continue
        out.append('<section class="tp" style="--tb:%s"><div class="tph">%s<b>%s</b></div>%s%s</section>' % (
            deep(C[t][0]), logo(t, "tl"), e(NAMES[t]),
            ('<ul class="perf">%s</ul>' % pi) if pi else "",
            ('<div class="tpw"><span class="k">Warto wiedzieć</span><ul class="perf mo">%s</ul></div>' % mi) if mi else ""))
    rest = "".join("<li>%s%s</li>" % (logo(tt, "sm"), x) for tt, x in M if tt not in (a, h))
    rest = ('<div class="blk"><h4>Warto wiedzieć</h4><ul class="perf mo">%s</ul></div>' % rest) if rest else ""
    return ('<div class="tps">%s</div>' % "".join(out) if out else "") + rest


POS_PL = {"G": "Obrońca", "PG": "Rozgrywający", "SG": "Rzucający obrońca", "F": "Skrzydłowy", "F/C": "Silny skrzydłowy / środkowy", "G/F": "Obrońca / skrzydłowy", "SF": "Niski skrzydłowy", "PF": "Silny skrzydłowy", "C": "Środkowy"}

def pog(g):
    """Karta „Gracz meczu” (styl: Player Hero Stats Big). Dane: espn.pog(); pasek: połowa = średnia sprzed meczu."""
    p = g.get("pog")
    if not p:
        return ""
    av = p.get("avg") or {}
    col = vis(p["t"])
    import colorsys
    hh, ll, ss = colorsys.rgb_to_hls(*[x / 255 for x in rgb(col)])
    if ll < 0.55:  # ciemne barwy (granat, bordo) rozjaśniamy z zachowaniem odcienia, żeby paski były czytelne
        col = "#%02x%02x%02x" % tuple(round(x * 255) for x in colorsys.hls_to_rgb(hh, 0.58, max(ss, 0.55) if ss > 0.15 else ss))
    num = lambda x: ("%.1f" % x).replace(".", ",")
    pct = lambda a, b: (100.0 * a / b) if b else None
    FIX = {"pts": 50, "reb": 20, "ast": 16, "stl": 6, "blk": 6, "to": 8, "min": 48, "fg": 100, "tp": 100, "ft": 100}

    def dots(v, ref, key):
        n = 16
        if v is None:
            return '<span class="dt"></span>'
        if ref:  # połowa paska = średnia sprzed meczu
            k = round(min(1.0, v / (2.0 * ref)) * n)
        else:
            k = round(min(1.0, v / FIX[key]) * n)
        return '<span class="dt">' + "".join('<i class="%s"></i>' % (("bad" if key == "to" else "hi") if i < k and i >= n // 2 and ref else "on" if i < k else "")
                                           for i in range(n)) + '</span>'

    tiles = []
    rows = [("pts", "PTS", p["pts"], False), ("reb", "REB", p["reb"], False), ("ast", "AST", p["ast"], False),
            ("stl", "STL", p["stl"], False), ("blk", "BLK", p["blk"], False), ("to", "TO", p["to"], False),
            ("min", "MIN", p["min"], False), ("fg", "FG%", pct(p["fgm"], p["fga"]), True),
            ("tp", "3P%", pct(p["tpm"], p["tpa"]), True), ("ft", "FT%", pct(p["ftm"], p["fta"]), True)]
    for key, lab, v, isp in rows:
        ref = av.get(key) if av.get("gp") else None
        if isp:
            att = {"fg": (p["fgm"], p["fga"]), "tp": (p["tpm"], p["tpa"]), "ft": (p["ftm"], p["fta"])}[key]
            val = ("%d%%" % round(v)) if v is not None else "—"
            sub = "%d/%d" % att
        else:
            val = str(v)
            sub = ""
        avg = ('<small>śr. %s</small>' % (num(ref) + ("%" if isp else ""))) if ref is not None else ""
        tiles.append('<div class="t"><b>%s%s</b><span class="l">%s %s</span></div>'
                     % (e(val), (' <em>%s</em>' % sub) if sub else "", lab, avg))
    medals = []
    if sum(1 for x in (p["pts"], p["reb"], p["ast"], p["stl"], p["blk"]) if x >= 10) >= 3:
        medals.append(("gold", "TD", "Triple-double"))
    elif sum(1 for x in (p["pts"], p["reb"], p["ast"], p["stl"], p["blk"]) if x >= 10) == 2:
        medals.append(("silver", "DD", "Double-double"))
    if p.get("top_scorer"):
        medals.append(("gold", "★", "Najlepszy strzelec meczu"))
    if av.get("gp") and av.get("pts") and p["pts"] >= av["pts"] + 8:
        medals.append(("silver", "▲", "+%s pkt ponad średnią" % num(p["pts"] - av["pts"])))
    med = "".join('<div class="md"><i class="%s">%s</i><span>%s</span></div>' % (c, e(s), e(t)) for c, s, t in medals)
    role = p.get("pos") or "—"
    miss = p["fga"] - p["fgm"]
    note = ("pasek: połowa = średnia z %d meczów przed tym" % av["gp"]) if av.get("gp") else "pierwszy mecz w sezonie — bez średniej"
    return f'''<div class="blk pog" style="--pc:{col}">
<h4>Gracz meczu</h4>
<div class="pgh">
 <div class="pgc"><span class="k">Zawodnik</span><div class="pn">{logo(p["t"], "sm")}<div><b>{e(p["name"])}</b><span>{("#" + e(p["jersey"]) + " · ") if p.get("jersey") else ""}{"W" if p["res"] == "W" else "L"} {e(p["score"])} vs {e(p["opp"])}</span></div></div></div>
 <div class="pgc"><span class="k">Pozycja</span><div class="rl"><i>{e(role)}</i><span>{e(POS_PL.get(role, ""))}</span></div></div>
 <div class="pgc ov"><span class="k">Rzuty z gry</span><div class="ovr"><div><b><em class="mk">{p["fgm"]}</em> / <em class="ms">{miss}</em></b><span>celne / pudła</span></div><div><b>{p["min"]}</b><span>minut</span></div></div></div>
 {('<div class="pgc"><span class="k">Wyróżnienia</span><div class="mds">' + med + '</div></div>') if med else ''}
</div>
<span class="k st">Statystyki meczu{(' <small>śr. = średnia z %d meczów przed tym</small>' % av["gp"]) if av.get("gp") else ""}</span>
<div class="pgs">{"".join(tiles)}</div>
</div>'''


def momentum(g):
    a, h = g["away"], g["home"]
    rows = []
    for i, (qa, qh) in enumerate(zip(a["q"], h["q"])):
        lab = ("Q%d" % (i + 1)) if i < 4 else ("OT" if i == 4 else "OT%d" % (i - 3))
        d = qa - qh
        w = min(100, abs(d) * 7)
        side = "l" if d > 0 else "r"
        col = pairv(a["t"], h["t"])[0 if d > 0 else 1]
        rows.append('<div class="mq"><span>%s</span><div class="mt"><i class="%s" style="width:%d%%;background:%s"></i></div>'
                    '<b>%d:%d</b></div>' % (lab, side, w // 2, col, qa, qh))
    return '<div class="mom">%s</div>' % "".join(rows)


def flow(g):
    """Stan meczu po każdej kwarcie (narastająco): nad linią prowadzą goście, pod linią gospodarze."""
    a, h = g["away"], g["home"]
    ca, ch = pairv(a["t"], h["t"])
    m, s = [0], 0
    for qa, qh in zip(a["q"], h["q"]):
        s += qa - qh
        m.append(s)
    W, H, pad = 320, 110, 16
    mx = max(10, max(abs(x) for x in m))
    xs = [pad + i * (W - 2 * pad) / (len(m) - 1) for i in range(len(m))]
    ys = [H / 2 - x / mx * (H / 2 - 20) for x in m]
    pts = " ".join("%.1f,%.1f" % p for p in zip(xs, ys))
    area = "M%.1f,%.1f L%s L%.1f,%.1f Z" % (xs[0], H / 2, pts.replace(" ", " L"), xs[-1], H / 2)
    labs = ["0"] + [("Q%d" % i if i <= 4 else ("OT" if i == 5 else "OT%d" % (i - 4))) for i in range(1, len(m))]
    dots = "".join('<circle cx="%.1f" cy="%.1f" r="3.2" fill="%s"/>' % (x, y, ca if v > 0 else ch if v < 0 else "#8c97a8")
                   for x, y, v in zip(xs, ys, m))
    ticks = "".join('<text x="%.1f" y="%d" text-anchor="middle">%s</text>' % (x, H + 12, l) for x, l in zip(xs[1:], labs[1:]))
    vals = "".join('<text x="%.1f" y="%.1f" text-anchor="%s" class="v" style="fill:%s">%s</text>'
                   % (x + (6 if x == xs[-1] else 0), y - 8 if v >= 0 else y + 16, "end" if x == xs[-1] else "middle", ca if v > 0 else ch if v < 0 else "#eef1f6",
                      ("%s +%d" % (a["t"] if v > 0 else h["t"], abs(v))) if v else "remis") for x, y, v in zip(xs[1:], ys[1:], m[1:]))
    big = max(m, key=abs)
    lead = "Największe prowadzenie po kwarcie: %s +%d" % (NAMES[a["t"]] if big > 0 else NAMES[h["t"]], abs(big)) if big else ""
    return f'''<div class="blk"><h4>Stan po kwartach <small>{e(lead)}</small></h4>
<svg viewBox="0 0 {W} {H + 16}" class="flow" role="img" aria-label="Przewaga po kolejnych kwartach">
<defs><clipPath id="up{id(g)}"><rect x="0" y="0" width="{W}" height="{H / 2}"/></clipPath><clipPath id="dn{id(g)}"><rect x="0" y="{H / 2}" width="{W}" height="{H / 2}"/></clipPath></defs>
<text x="2" y="12" class="t">{e(a["t"])}</text><text x="2" y="{H - 4}" class="t">{e(h["t"])}</text>
<line x1="{pad}" x2="{W - pad}" y1="{H / 2}" y2="{H / 2}" stroke="#3a4354"/>
<path d="{area}" fill="{ca}" opacity=".55" clip-path="url(#up{id(g)})"/><path d="{area}" fill="{ch}" opacity=".55" clip-path="url(#dn{id(g)})"/>
<polyline points="{pts}" fill="none" stroke="#eef1f6" stroke-width="1.6"/>{dots}{vals}{ticks}</svg></div>'''


VS = [("FG", "fg", False), ("3PT", 1, False), ("PAINT PTS", 0, False), ("FAST BREAK PTS", 3, False),
      ("BENCH PTS", 4, False), ("REB", 5, False), ("TO", 6, True)]


def versus(g):
    a, h = g["away"], g["home"]
    ca, ch = pairv(a["t"], h["t"])
    rows = []

    def frac(side, i):
        if i == "fg":
            bx = side.get("box", [])
            return sum(p["fgm"] for p in bx), sum(p["fga"] for p in bx)
        return side["ts"][1], side["ts"][2]

    for lab, i, low in VS:
        if i in ("fg", 1):  # skuteczność: pasek = procent trafień
            (ma, aa), (mh, ah) = frac(a, i), frac(h, i)
            pa, ph = (ma / aa if aa else 0), (mh / ah if ah else 0)
            ta, th = "%d/%d" % (ma, aa), "%d/%d" % (mh, ah)
            wa, wh = pa * 100, ph * 100
            win_a, win_h = pa > ph, ph > pa
            lab = "%s · %d%% / %d%%" % (lab, round(pa * 100), round(ph * 100))
        else:  # wartości liczbowe: porównanie z rywalem
            va, vh = a["ts"][i], h["ts"][i]
            ta, th = str(va), str(vh)
            mx = max(va, vh) or 1
            wa, wh = va / mx * 100, vh / mx * 100
            win_a = (va < vh) if low else (va > vh)
            win_h = (vh < va) if low else (vh > va)
        rows.append(f'''<div class="vs"><b class="{'w' if win_a else ''}">{ta}</b><div class="vb l"><i style="width:{wa:.0f}%;background:{ca}"></i></div>
<span>{e(lab)}</span><div class="vb"><i style="width:{wh:.0f}%;background:{ch}"></i></div><b class="{'w' if win_h else ''}">{th}</b></div>''')
    return '<div class="blk"><h4>Pojedynek drużyn</h4>%s</div>' % "".join(rows)


def mins(s):
    """'34:33' -> 34.55 min; '' -> None"""
    if not s:
        return None
    if isinstance(s, (int, float)):
        return float(s)
    m, _, sec = str(s).partition(":")
    return int(m) + (int(sec or 0) / 60)


def pie(mn, total=48):
    """Mały wykres kołowy: zagrane minuty / długość meczu."""
    v = mins(mn)
    if v is None:
        return ""
    f = max(0.0, min(1.0, v / total))
    import math
    r, cx, cy = 6.0, 7.0, 7.0
    if f >= 0.999:
        arc = '<circle cx="7" cy="7" r="6" fill="#7cc4ff"/>'
    elif f <= 0.001:
        arc = ""
    else:
        a = 2 * math.pi * f - math.pi / 2
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        arc = '<path d="M7,7 L7,1 A6,6 0 %d 1 %.2f,%.2f Z" fill="#7cc4ff"/>' % (1 if f > 0.5 else 0, x, y)
    lab = "%s min z %d" % (mn if isinstance(mn, str) else "%d" % round(v), total)
    return ('<svg class="pie" viewBox="0 0 14 14" width="13" height="13" role="img" aria-label="%s"><title>%s</title>'
            '<circle cx="7" cy="7" r="6" fill="#263042"/>%s</svg>' % (lab, lab, arc))


def game_len(g):
    return 48 + 5 * max(0, len(g["away"].get("q", [])) - 4)


def boxscore(g):
    out = []
    for side in ("away", "home"):
        t = g[side]
        allr = t["box"]
        GL = game_len(g)
        top = max((p["pts"] for p in allr), default=0)
        has_st = any("st" in p for p in allr)
        groups = ([("Pierwsza piątka", [p for p in allr if p.get("st")]), ("Ławka", [p for p in allr if not p.get("st")])]
                  if has_st else [("", allr)])

        def strong(p):  # mocny występ z ławki: uproszczony Game Score (bez wolnych i fauli) >= 11
            gs = (p["pts"] + 0.4 * p["fgm"] - 0.7 * p["fga"] + 0.3 * p["reb"] + 0.7 * p["ast"]
                  + p["stl"] + 0.7 * p["blk"] - p.get("to", 0))
            return gs >= 11

        def cold(p):  # słaby występ (np. Scoot 2/10 w 22 min): ≥ 15 min, uproszczony Game Score ≤ 3 i realna rola w ataku
            gs = (p["pts"] + 0.4 * p["fgm"] - 0.7 * p["fga"] + 0.3 * p["reb"] + 0.7 * p["ast"]
                  + p["stl"] + 0.7 * p["blk"] - p.get("to", 0))
            return (mins(p.get("min")) or 0) >= 15 and gs <= 3 and (p["fga"] >= 6 or p.get("to", 0) >= 4)

        def row(p, bench):
            n10 = sum(1 for k in ("pts", "reb", "ast", "stl", "blk") if p[k] >= 10)
            tags = (' <em class="td">TD</em>' if n10 >= 3 else (' <em>DD</em>' if n10 == 2 else "")) + (' <span class="bn" title="dobry występ z ławki">🔥</span>' if bench and strong(p) else
                    (' <span class="bn" title="pierwszy mecz po %d opuszczonych — taryfa ulgowa">🩹</span>' % p["back"] if p.get("back") else
                     (' <span class="bn" title="słaby występ">❄️</span>' if cold(p) else "")))
            cls = "top" if p["pts"] == top and top else ""
            return ('<tr%s><td>%s%s</td><td>%d</td><td>%d</td><td>%d</td><td>%d</td><td>%d</td><td class="%s">%s</td><td>%d/%d</td><td>%d/%d</td></tr>'
                    % (' class="%s"' % cls if cls else "", pie(p.get("min"), GL) + e(p["name"]), tags, p["pts"], p["reb"], p["ast"], p["stl"], p["blk"],
                       "neg" if p.get("to", 0) >= 5 else "", p.get("to", "–"), p["fgm"], p["fga"], p["tpm"], p["tpa"]))
        tr = ""
        for gi, (gl, ps) in enumerate(groups):
            if gl:
                tr += '<tr class="grp"><td colspan="9">%s</td></tr>' % e(gl)
            tr += "".join(row(p, gi == 1) for p in sorted(ps, key=lambda p: (-p["pts"], -p["reb"])))
        # +/- zostaje w danych (do oceny występu), ale nie jest pokazywane
        out.append(f'''<div class="bx"><div class="bxh">{logo(t["t"], "sm")}<b>{e(NAMES[t["t"]])}</b></div>
<table><thead><tr><th>Zawodnik</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>TO</th><th>FG</th><th>3PT</th></tr></thead><tbody>{tr}</tbody></table></div>''')
    return '<details class="box"><summary>Pełne statystyki zawodników</summary>%s</details>' % "".join(out)


PL_TYPE = [("Alley Oop Dunk", "wsad po alley-oopie"), ("Alley Oop Layup", "dobitka po alley-oopie"), ("Dunk", "wsad"),
           ("Finger Roll", "finger roll"), ("Floating", "floater"), ("Hook", "hak"), ("Fadeaway", "fadeaway"),
           ("Step Back", "step-back"), ("Pull", "rzut z kozła"), ("Turnaround", "rzut z obrotu"), ("Layup", "lay-up"),
           ("Jump", "rzut z wyskoku")]


def pl_type(t):
    for k, v in PL_TYPE:
        if k.lower() in t.lower():
            return v
    return t


TWO = {"BOS": "#ffffff", "SAS": "#ffffff", "BKN": "#8f969e"}  # Celtics za 2 na biało
THREE = {"SAS": "#c4ced4", "BKN": "#ffffff"}  # Spurs: srebro (główny), Nets: biel  # czarny niewidoczny na ciemnym tle -> biały


def shot_colors(t):
    """Celny za 3 = główny kolor drużyny, za 2 = drugi kolor (czytelne na ciemnym boisku)."""
    p, s2 = C[t]
    c3 = THREE.get(t) or (p if lum(p) >= 0.2 else None)
    c3 = c3 or (s2 if lum(s2) >= 0.3 else "#c4ced4")
    c2 = TWO.get(t) or (s2 if lum(s2) >= 0.3 and s2 != c3 else "#ffffff")
    if c2.lower() == c3.lower():
        c2 = "#ffffff"
    return c3, c2


RIM_TYPES = ("layup", "dunk", "finger roll", "tip", "putback", "alley oop")


def shot_zone(v, d, ty):
    """3 = za trzy; rim = czysty wjazd: rzut z restricted area (<=4 ft), lay-up/wsad/dobitka, nie rzut z wyskoku;
    mid = cała reszta za 2 (pomalowane poza wjazdami + średni dystans)."""
    if v == 3:
        return "3p"
    t = ty.lower()
    if d <= 4 and any(k in t for k in RIM_TYPES) and "jump" not in t and "float" not in t and "hook" not in t:
        return "rim"
    return "mid"


def shotchart(g):
    sc = g.get("shots")
    if not sc:
        return ""
    def worth(p):  # nie robimy map „na siłę”: słaby mecz (np. 1/9) odpada
        s = p["shots"]
        fga = len(s)
        fgm = sum(1 for x in s if x[2])
        return p["pts"] >= 30 or (fga >= 5 and fgm / fga >= 0.40 and p["pts"] >= 15)
    sc = {n: p for n, p in sc.items() if worth(p)}
    sc = dict(sorted(sc.items(), key=lambda kv: -kv[1]["pts"])[:2])
    if not sc:
        return ""
    data = {}
    for name, p in sc.items():
        c3, c2 = shot_colors(p["t"])
        data[name] = {"t": p["t"], "pts": p["pts"], "ft": p["ft"], "c3": c3, "c2": c2,
                      "s": [[q, c, m, v, x, y, d, pl_type(ty), shot_zone(v, d, ty), 1 if (len(r) > 8 and r[8] and m) else 0]
                            for r in p["shots"] for q, c, m, v, x, y, d, ty in [r[:8]]]}
    names = list(data)
    btns = "".join('<button type="button" data-p="%s"%s>%s</button>' % (e(n), ' class="on"' if i == 0 else "", e(n.split(" ", 1)[-1]))
                   for i, n in enumerate(names))
    # boisko: jednostki NBA (1/10 stopy), kosz w (0,0); widok od linii końcowej do ~32 stóp
    court = """<rect x="-250" y="-47.5" width="500" height="367.5" fill="#101521"/>
<g fill="none" stroke="#3b4558" stroke-width="2">
<rect x="-80" y="-47.5" width="160" height="190" fill="#151c2b"/><line x1="-60" x2="-60" y1="-47.5" y2="142.5"/><line x1="60" x2="60" y1="-47.5" y2="142.5"/>
<path d="M-60,142.5 A60,60 0 0 0 60,142.5"/><path d="M-60,142.5 A60,60 0 0 1 60,142.5" stroke-dasharray="7 7"/>
<path d="M-40,0 A40,40 0 0 0 40,0"/><line x1="-30" x2="30" y1="-7.5" y2="-7.5" stroke="#8c97a8" stroke-width="3"/>
<circle cx="0" cy="0" r="7.5" stroke="#ff7a3d" stroke-width="2.5"/>
<line x1="-220" x2="-220" y1="-47.5" y2="89.5"/><line x1="220" x2="220" y1="-47.5" y2="89.5"/>
<path d="M-220,89.5 A237.5,237.5 0 0 0 220,89.5"/>
<rect x="-250" y="-47.5" width="500" height="367.5" stroke="#4a5568"/></g>"""
    return f'''<div class="blk shot" data-shots='{e(json.dumps(data, ensure_ascii=False))}'>
<h4>Mapa rzutów <small>▶ odtwarza rzuty po kolei</small></h4><div class="sbtn">{btns}<button type="button" class="rp" aria-label="Odtwórz animację">▶ Odtwórz</button></div>
<div class="sgrid"><svg viewBox="-250 -47.5 500 367.5" class="court" role="img" aria-label="Mapa rzutów">{court}<g class="dots"></g><g class="fly"></g></svg>
<div class="spanel"><div class="snm"></div><div class="sbig"><div><b class="v-pts">0</b><small>PTS</small></div><div><b class="v-fg">0/0</b><small>FG</small></div><div><b class="v-3p">0/0</b><small>3PT</small></div><div><b class="v-ft">0/0</b><small>FT</small></div></div>
<div class="zones"></div><div class="tick"></div>
<div class="leg"><span><i class="m2"></i>celny za 2</span><span><i class="m3"></i>celny za 3</span><span><i class="mx">×</i>pudło</span></div></div></div></div>'''


def margins(g):
    a, h = g["away"], g["home"]
    cum, m = 0, []
    for qa, qh in zip(a["q"], h["q"]):
        cum += qa - qh
        m.append(cum)
    return m


def check_rating(g):
    """Blowout nie może być „warto”/„koniecznie”: końcowa różnica >= 11 i po 3. kwarcie >= 10 -> „można pominąć”
    (chyba że g["keep_rating"] = true, np. przy historycznym występie)."""
    if g.get("keep_rating") or g["rating"] == "meh" or len(g["away"].get("q", [])) < 4:
        return g["rating"]
    m = margins(g)
    if abs(m[-1]) >= 11 and abs(m[2]) >= 10 and len(m) == 4:
        return "meh"
    return g["rating"]


def card(g):
    a, h = g["away"], g["home"]
    ca, ch = pair(a["t"], h["t"])
    aw = a["s"] > h["s"]
    g["rating"] = check_rating(g)
    lab, rc = RATING[g["rating"]]
    MIN = {p["name"]: p.get("min") for s in ("away", "home") for p in g[s].get("box", [])}
    BX = {x["name"]: x for k in ("away", "home") for x in g[k].get("box", [])}

    def auto_tag(p):  # double/triple-double liczone z box score, nie zostawiamy tego modelowi
        x = BX.get(p["name"])
        tag = (p.get("tag") or "").replace("triple-double", "").replace("double-double", "").strip(" ·")
        if x:
            n10 = sum(1 for k in ("pts", "reb", "ast", "stl", "blk") if x.get(k, 0) >= 10)
            dd = "triple-double" if n10 >= 3 else ("double-double" if n10 == 2 else "")
            tag = " · ".join(t for t in (tag, dd) if t)
        return tag or p.get("tag", "")
    perf = [(p["t"], '<div><b>%s%s</b>%s<span>%s</span></div>'
             % (pie(MIN.get(p["name"]), game_len(g)), e(p["name"]), (' <em style="background:%s">%s</em>' % (rc, e(auto_tag(p)))) if auto_tag(p) else "", e(p["line"])))
            for p in g["players"]]
    def is_full(c):  # tylko skrót CAŁEGO meczu (nie składanka jednego zawodnika)
        t = c.get("title", "").lower()
        return c.get("kind") == "full" or "cały mecz" in t or "full game" in t
    allc = g.get("clips", [])
    full = [c for c in allc if is_full(c)]
    shorts = [c for c in allc if not is_full(c)]
    clips = "".join(
        '<a class="clip" href="%s" style="--c1:%s"><span class="pl">▶</span><span class="ct"><b>%s</b><small>%s · %s</small></span></a>'
        % (e(c["url"]), vis(c.get("t", h["t"] if not aw else a["t"])), e(c["title"]), e(c["ch"]), e(c["len"]))
        for c in shorts)
    clips += "".join(
        '<a class="clip fullc" href="%s"><span class="pl">▶</span><span class="ct"><i class="fk">Cały mecz</i><b>%s</b><small>%s · %s</small></span></a>'
        % (e(c["url"]), e(c["title"]), e(c["ch"]), e(c["len"])) for c in full)
    fullh = ""
    more = [(m["t"], '<div><b>%s</b><span>%s</span></div>' % (e(m["name"]), e(m["line"]))) for m in g.get("more", [])]
    note = '<p class="note">%s</p>' % e(g["note"]) if g.get("note") else ""

    def sec(key, icon, title, inner):  # zwijana sekcja (21.12): klipy zawsze widoczne, reszta pod paskami
        if not inner or not inner.strip():
            return ""
        return ('<details class="sec s-%s"><summary><span class="si">%s</span><b>%s</b><i class="chev"></i></summary>'
                '<div class="sbody">%s</div></details>' % (key, icon, e(title), inner))
    sc_html = shotchart(g)
    bx = boxscore(g) if a.get("box") else ""
    bx = bx.replace('<details class="box"><summary>Pełne statystyki zawodników</summary>', '<div class="box">', 1)
    if bx.rstrip().endswith("</details>"):
        bx = bx.rstrip()[:-len("</details>")] + "</div>"
    return f'''
<article class="game" id="{e(a["t"].lower() + "-" + h["t"].lower())}" style="--ca:{vis(a["t"])};--ch:{vis(h["t"])};--cw:{vis(a["t"] if a["s"] > h["s"] else h["t"])};--cat:{'#fff' if lum(vis(a['t'])) < 0.4 else '#0b0d12'}" data-a="{e(a["t"])}" data-h="{e(h["t"])}" data-as="{a["s"]}" data-hs="{h["s"]}" data-ga="{ca}" data-gh="{ch}">
 <header style="background:linear-gradient(100deg,{ca} 0%,{ca} 28%,{ch} 72%,{ch} 100%)">
  <div class="side">{logo(a["t"])}<span class="tn">{e(NAMES[a["t"]])}</span><span class="sc{' w' if aw else ''}">{a["s"]}</span></div>
  <div class="mid"><span class="chip" style="background:{rc}">{e(lab)}</span><span class="fin">{e(g.get("status","Koniec"))}</span></div>
  <div class="side">{logo(h["t"])}<span class="tn">{e(NAMES[h["t"]])}</span><span class="sc{'' if aw else ' w'}">{h["s"]}</span></div>
 </header>
 {note}
 {'<div class="clips">' + clips + '</div>' if clips else ''}
 {fullh}
 {sec("q", "📊", "Kwarty", '<div class="blk"><h4>Kwarty</h4>' + momentum(g) + '</div>')}
 {sec("map", "🎯", "Mapa rzutów", sc_html)}
 {sec("pog", "⭐", "Gracz meczu", pog(g))}
 {sec("tp", "💡", "Wyróżnieni i warto wiedzieć", panels(a["t"], h["t"], perf, more))}
 {sec("vs", "⚔️", "Pojedynek drużyn", versus(g) if a.get("ts") else "")}
 {sec("box", "📋", "Pełne statystyki", bx)}
</article>'''


def night(d):
    allp = []
    for g in d["games"]:
        for side in ("away", "home"):
            for p in g[side].get("box", []):
                allp.append(dict(p, t=g[side]["t"]))
    if not allp:
        return ""
    top = sorted(allp, key=lambda p: -p["pts"])[:8]
    mx = top[0]["pts"]
    bars = "".join(
        '<div class="ld">%s<span class="nm">%s</span><div class="lb"><i style="width:%.0f%%;background:%s"></i></div><b>%d</b></div>'
        % (logo(p["t"], "xs"), e(p["name"].split(" ", 1)[-1] if len(p["name"]) > 16 else p["name"]), p["pts"] / mx * 100, vis(p["t"]), p["pts"])
        for p in top)
    # najskuteczniejsi: min. 8 rzutów, najwyższy % z gry
    eff = sorted([p for p in allp if p["fga"] >= 8], key=lambda p: -p["fgm"] / p["fga"])[:4]
    cold = sorted([p for p in allp if p["fga"] >= 6 and p["fgm"] / p["fga"] <= 0.25], key=lambda p: (p["fgm"] / p["fga"], -p["fga"]))[:6]
    def chips(lst, cls):
        return "".join('<span class="pc %s">%s<b>%s</b>%d/%d</span>' % (cls, logo(p["t"], "xs"), e(p["name"]), p["fgm"], p["fga"]) for p in lst)
    return f'''<section class="night"><h3>Liderzy nocy · punkty</h3>{bars}
<h3>Najskuteczniejsi <small>najlepszy % z gry, min. 8 rzutów</small></h3><div class="pcs">{chips(eff, "hot")}</div>
<h3>Zimna ręka <small>min. 6 rzutów, ≤25%</small></h3><div class="pcs">{chips(cold, "cold")}</div></section>'''


ALERT = {"trade": ("Trade alert", "#ff3b30"), "news": ("Ważne", "#ffb03d"), "rumor": ("Plotka", "#8c97a8")}


def alerts(d):
    items = d.get("alerts") or []
    if not items:
        return ""
    out = []
    for it in items:
        lab, col = ALERT.get(it.get("type", "news"), ALERT["news"])
        teams = "".join(logo(t, "xs") for t in it.get("teams", []))
        src = it.get("src", "")
        dom = re.sub(r"^https?://(www\.)?", "", src).split("/")[0]
        srch = ('<a href="%s">źródło: %s</a>' % (e(src), e(dom))) if src.startswith("http") else e(src)
        out.append('<div class="al" style="--ac:%s"><span class="ak">%s</span><div class="ab"><b>%s%s</b><p>%s</p><small>%s</small></div></div>'
                   % (col, e(lab), teams, e(it["title"]), e(it.get("text", "")), srch))
    return '<section class="alerts">%s</section>' % "".join(out)


TEAM_TRI = {"Atlanta Hawks": "ATL", "Boston Celtics": "BOS", "Brooklyn Nets": "BKN", "Charlotte Hornets": "CHA", "Chicago Bulls": "CHI",
            "Cleveland Cavaliers": "CLE", "Dallas Mavericks": "DAL", "Denver Nuggets": "DEN", "Detroit Pistons": "DET",
            "Golden State Warriors": "GSW", "Houston Rockets": "HOU", "Indiana Pacers": "IND", "LA Clippers": "LAC",
            "Los Angeles Clippers": "LAC", "Los Angeles Lakers": "LAL", "Memphis Grizzlies": "MEM", "Miami Heat": "MIA",
            "Milwaukee Bucks": "MIL", "Minnesota Timberwolves": "MIN", "New Orleans Pelicans": "NOP", "New York Knicks": "NYK",
            "Oklahoma City Thunder": "OKC", "Orlando Magic": "ORL", "Philadelphia 76ers": "PHI", "Phoenix Suns": "PHX",
            "Portland Trail Blazers": "POR", "Sacramento Kings": "SAC", "San Antonio Spurs": "SAS", "Toronto Raptors": "TOR",
            "Utah Jazz": "UTA", "Washington Wizards": "WAS"}


SHORT = {"MIN": "Wolves", "POR": "Blazers"}  # tylko w tabeli, żeby zmieściła się na telefonie


def standings(d):
    """Tabela po konferencjach; zmiana miejsca liczona względem stanu sprzed meczów tej nocy (wyniki z d['games'])."""
    st = d.get("standings")
    if not st:
        return ""
    res = {}
    for g in d["games"]:
        a, h = g["away"], g["home"]
        res[a["t"]] = "W" if a["s"] > h["s"] else "L"
        res[h["t"]] = "W" if h["s"] > a["s"] else "L"
    out = []
    for conf, label in (("east", "Wschód"), ("west", "Zachód")):
        rows = sorted(st[conf], key=lambda r: r["rank"])
        prev = []
        for r in rows:
            w, l = r["w"], r["l"]
            if res.get(r["t"]) == "W": w -= 1
            if res.get(r["t"]) == "L": l -= 1
            prev.append((r["t"], w / (w + l) if w + l else 0, w))
        prank = {t: i + 1 for i, (t, _, _) in enumerate(sorted(prev, key=lambda x: (-x[1], -x[2])))}
        trs = []
        for r in rows:
            ch = prank.get(r["t"], r["rank"]) - r["rank"]
            mv = '<i class="up">▲</i>' if ch > 0 else ('<i class="dn">▼</i>' if ch < 0 else '<i></i>')
            l5 = r.get("last5") or (res.get(r["t"]) or "")
            form = '<span class="f5">%s</span>' % "".join('<i class="%s">%s</i>' % ("w" if x == "W" else "l", x) for x in l5) if l5 else ""
            cls = ' class="cut6"' if r["rank"] == 6 else (' class="cut10"' if r["rank"] == 10 else "")
            if r.get("ppg") and r.get("opp"):
                dv = r["ppg"] - r["opp"]
                diff = '<td class="nm %s">%+.1f</td>' % ("pos" if dv > 0.05 else ("neg" if dv < -0.05 else ""), dv)
            else:
                diff = '<td class="nm">–</td>'
            trs.append('<tr%s><td class="rk">%s%d</td><td class="tm"><span>%s<b>%s</b></span></td><td class="fm">%s</td><td>%d-%d</td><td class="nm">%s</td>%s</tr>'
                       % (cls, mv, r["rank"], logo(r["t"], "xs"), e(SHORT.get(r["t"], NAMES.get(r["t"], r["t"]))), form, r["w"], r["l"],
                          ("%.3f" % (r["w"] / (r["w"] + r["l"]))).lstrip("0") if r["w"] + r["l"] else "–", diff))
        out.append('<div class="conf"><h4>%s</h4><div class="tw"><table><thead><tr><th>#</th><th>Drużyna</th><th class="fm">Forma</th><th>W-L</th><th class="nm">PCT</th><th class="nm">DIFF</th></tr></thead><tbody>%s</tbody></table></div></div>'
                   % (label, "".join(trs)))
    return ('<section class="night stand"><h3>Tabela NBA <small>po tej nocy · ▲▼ zmiana miejsca · forma = ostatnie 5 meczów (najnowszy z prawej) · PCT = %% zwycięstw · DIFF = średnia różnica punktów na mecz</small></h3>%s'
            '<p class="lg2">1–6 play-off · 7–10 play-in</p></section>' % "".join(out))


def tonight(d):
    T = d.get("tonight") or []
    if not T:
        return ""
    rows = "".join('<div class="tr%s"><time>%s</time><span class="mu">%s<b>%s</b><span>@</span>%s<b>%s</b></span></div>'
                   % (" e" if t.get("early") else "", e(t["pl"]), logo(t["a"], "xs"), e(t["a"]), logo(t["h"], "xs"), e(t["h"]))
                   for t in T)
    return ('<section class="night tonight"><h3>Dziś w nocy <small>godziny polskie · zielone = start do 1:30</small></h3>'
            '<div class="tnl">%s</div></section>' % rows)


def build(d):
    return with_logos(build_raw(d))


def build_raw(d):
    global BUILD_ID
    import datetime as _dt
    BUILD_ID = _dt.datetime.now(_dt.timezone.utc).strftime("%Y%m%d%H%M%S")
    for g in d["games"]:
        g["rating"] = check_rating(g)
    order = {"hot": 0, "good": 1, "meh": 2}
    games = sorted(d["games"], key=lambda g: order[g["rating"]])
    potd = d.get("potd")
    hero = ""
    if potd:
        c1 = deep(C[potd["t"]][0])
        hero = f'''<a class="potd" href="{e(potd["url"])}" style="--c1:{c1}">
  <span class="k">Akcja nocy</span>{logo(potd["t"], "pl2")}<h2>{e(potd["title"])}</h2>
  <span class="go">▶ Obejrzyj · {e(potd["ch"])}</span></a>'''
    def _nv(g):
        a, h = g["away"], g["home"]
        sa = ('<u>%d</u>' if a["s"] > h["s"] else '%d') % a["s"]
        sh = ('<u>%d</u>' if h["s"] > a["s"] else '%d') % h["s"]
        return ('<a href="#%s" aria-label="%s %d:%d %s">%s<span>%s:%s</span>%s</a>'
                % (e(a["t"].lower() + "-" + h["t"].lower()), a["t"], a["s"], h["s"], h["t"], logo(a["t"], "xs"), sa, sh, logo(h["t"], "xs")))
    nav = "".join(_nv(g) for g in games)
    return f'''<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="MorningBall">
<meta name="theme-color" content="#0b0d12"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png">
<meta name="mb-version" content="{BUILD_ID}">
<title>MorningBall · {e(d["date"])}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8F%80%3C/text%3E%3C/svg%3E">
<meta name="claude:search" content="Poranny przegląd nocy NBA do przewijania na telefonie: karty meczów w barwach drużyn, przebieg kwart, najlepsi zawodnicy i linki do klipów z akcjami na YouTube. Ciemny, sportowy wygląd w stylu transmisji telewizyjnej.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:dark;--bg:#0b0d12;--card:#141821;--ink:#eef1f6;--mut:#8c97a8;--line:#232a36}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Figtree,system-ui,sans-serif;overflow-x:clip;
padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}}
a{{color:inherit;text-decoration:none}}h1,h2,h3,.sc,.k{{font-weight:900;letter-spacing:-.3px}}.tn,.chip,.fin,.nav a,h4{{font-weight:700}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}}}
</style></head><body id="top">
<style>
.top{{padding:28px 16px 10px;max-width:720px;margin:auto}}.top small{{color:var(--mut);font-weight:600}}
.top h1{{font-size:44px;line-height:1.02;margin:6px 0 8px;font-weight:800}}.top p{{margin:0;color:#c5ccd8}}
.potd{{display:block;margin:18px 0 6px;padding:22px 18px;border-radius:18px;background:linear-gradient(135deg,var(--c1),#0b0d12 85%);position:relative;overflow:hidden}}
.potd .k{{font-size:18px;letter-spacing:.5px;color:#ffd84d;font-weight:800}}.potd h2{{font-size:30px;line-height:1.08;margin:8px 70px 14px 0;font-weight:800}}
.pl2{{position:absolute;right:16px;top:18px;width:58px;height:58px;border-radius:12px}}.go{{display:inline-block;background:#ff2d2d;padding:9px 14px;border-radius:999px;font-weight:700;font-size:15px}}
.nav{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:10px 16px 4px;max-width:720px;margin:auto}}.nav a{{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0;background:var(--card);border:1px solid var(--line);padding:6px 10px;border-radius:999px;font-size:15px;font-weight:800;color:#8b93a3;font-variant-numeric:tabular-nums}}.nav a .xs{{width:24px;height:24px;flex:none}}.nav a u{{text-decoration:none;color:#fff}}
</style>
<section class="top"><small>MorningBall · {e(d["date"])} · {len(games)} {e(d.get("games_word","mecze"))}</small>
<h1>{e(d["headline"])}</h1><p>{e(d.get("sub",""))}</p>{hero}</section>
{alerts(d)}
<nav class="nav">{nav}</nav>\n{night(d)}
<style>
main{{max-width:720px;margin:auto;padding:0 0 40px}}
.game{{background:var(--card);border-radius:18px;margin:16px 0;overflow:hidden;border:1px solid var(--line)}}
.game header{{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:18px 10px 16px;text-align:center}}
.side{{display:flex;flex-direction:column;align-items:center;gap:4px}}.lg{{width:56px;height:56px;filter:drop-shadow(0 3px 8px #0008)}}
.tn{{font-size:17px;font-weight:600;opacity:.92}}.sc{{font-size:48px;line-height:1;font-weight:600;opacity:.75}}.sc.w{{font-weight:800;opacity:1}}
.mid{{display:flex;flex-direction:column;gap:6px;align-items:center;padding:0 4px}}.chip{{font-size:12px;font-weight:700;padding:4px 9px;border-radius:999px;white-space:nowrap}}.fin{{font-size:12px;color:#ffffffcc;font-weight:600}}
.note{{margin:12px 16px 0;font-weight:600;color:#ffd84d}}
.mom{{padding:12px 16px 4px;display:grid;gap:5px}}.mq{{display:grid;grid-template-columns:34px 1fr 58px;align-items:center;gap:8px;font-size:13px;color:var(--mut)}}
.mq b{{color:var(--ink);text-align:right;font-weight:600}}.mt{{height:8px;background:#1d2330;border-radius:9px;position:relative}}
.mt i{{position:absolute;top:0;bottom:0;border-radius:9px}}.mt i.l{{right:50%}}.mt i.r{{left:50%}}.mt::after{{content:"";position:absolute;left:50%;top:-3px;bottom:-3px;width:1px;background:#3a4354}}
.perf{{list-style:none;margin:8px 0 0;padding:4px 16px 8px}}.perf li{{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--line)}}
.sm{{width:28px;height:28px;border-radius:7px;flex:none}}.perf b{{font-size:16px}}.perf span{{display:block;color:#b8c1cf;font-size:14px}}
.perf em{{font-style:normal;font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;margin-left:6px;vertical-align:2px}}
.clips{{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 16px 4px}}
.clip{{display:flex;gap:9px;align-items:center;padding:9px 10px;border-radius:12px;background:linear-gradient(135deg,var(--c1),#141821 90%);border:1px solid #ffffff1a}}
.clip .pl{{flex:none;width:26px;height:26px;border-radius:50%;background:#ff2d2d;display:grid;place-items:center;font-size:11px}}
.clip .ct{{display:flex;flex-direction:column}}.clip b{{font-size:13px;line-height:1.2}}.clip small{{color:#ffffffa0;font-size:11px;line-height:1.3}}
.blk{{padding:12px 16px 4px}}.blk h4{{margin:0 0 6px;font-size:12px;letter-spacing:.6px;text-transform:uppercase;color:var(--mut)}}.blk h4 small{{text-transform:none;letter-spacing:0;font-weight:500;margin-left:6px}}
.blk .mom{{padding:0}}
.flow{{width:100%;height:auto;display:block}}.flow text{{fill:#8c97a8;font:600 10px Inter,sans-serif}}.flow text.v{{fill:#eef1f6;font-size:11px}}.flow text.t{{font-size:9px}}
.vs{{display:grid;grid-template-columns:44px 1fr auto 1fr 44px;align-items:center;gap:6px;font-size:12px;margin:5px 0}}
.vs span{{color:var(--mut);text-align:center;font-size:11px;min-width:92px}}.vs b{{font-weight:600;color:#b8c1cf;font-size:13px}}.vs b:last-child{{text-align:right}}.vs b.w{{color:#fff;font-weight:800}}
.vb{{height:7px;background:#1d2330;border-radius:9px;position:relative;overflow:hidden}}.vb i{{position:absolute;top:0;bottom:0;left:0;border-radius:9px}}.vb.l i{{left:auto;right:0}}
.mo li:first-child{{border-top:0}}
.box{{margin:8px 16px 16px;border:1px solid var(--line);border-radius:12px;overflow:hidden}}.box summary{{padding:11px 14px;font-weight:700;font-size:14px;cursor:pointer;color:#c5ccd8}}
.bx{{padding:4px 8px 10px}}.bxl{{margin:0 14px;font-size:11px;color:var(--mut)}}.bxh{{display:flex;gap:8px;align-items:center;padding:6px 2px}}
.box table{{width:100%;border-collapse:collapse;font-size:11.5px;font-variant-numeric:tabular-nums}}.box th{{color:var(--mut);font-weight:600;text-align:right;padding:4px 2px;font-size:9.5px;white-space:nowrap}}.box th:first-child,.box td:first-child{{text-align:left}}
.box td{{text-align:right;padding:5px 2px;border-top:1px solid var(--line);white-space:nowrap}}.box td:first-child{{white-space:normal}}.box tr.top td{{color:#ffd84d;font-weight:700}}
.box tr.grp td{{color:var(--mut);font-size:10px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;padding-top:9px;border-top:1px solid #3a4354}}
.box .bn{{font-size:11px;margin-left:3px}}
.box td.pos{{color:#5fd38d}}
.pie{{vertical-align:-2px;margin-right:5px;flex:none}}.box em.td{{background:#a65cff}}.box td.neg{{color:#ff7a7a}}.box em{{font-style:normal;font-size:9px;background:#3d9cff;color:#fff;padding:1px 4px;border-radius:5px}}
.al small a{{color:#8fb8ff;text-decoration:none}}.night{{max-width:720px;margin:10px auto 0;padding:4px 16px}}.night h3{{font-family:Figtree,sans-serif;font-size:22px;margin:16px 0 8px}}.night h3 small{{font-family:Inter,sans-serif;font-size:12px;color:var(--mut);font-weight:500;margin-left:6px}}
.ld{{display:grid;grid-template-columns:20px 118px 1fr 28px;gap:8px;align-items:center;margin:5px 0;font-size:13px}}.ld .nm{{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}.ld b{{text-align:right}}
.lb{{height:10px;background:#1d2330;border-radius:9px;overflow:hidden}}.lb i{{display:block;height:100%;border-radius:9px}}
.xs{{width:20px;height:20px;border-radius:5px;flex:none}}
.pcs{{display:flex;flex-wrap:wrap;gap:6px}}.pc{{display:inline-flex;align-items:center;gap:6px;padding:5px 9px 5px 5px;border-radius:999px;font-size:12px;background:var(--card);border:1px solid var(--line)}}.pc b{{font-weight:700}}
.pc.hot{{border-color:#ff5a3666}}.pc.cold{{border-color:#3d9cff66}}
.shot .sbtn{{display:flex;gap:6px;margin:2px 0 10px;flex-wrap:wrap}}.shot button{{font:600 13px Figtree,sans-serif;color:#c5ccd8;background:#1d2330;border:1px solid var(--line);border-radius:999px;padding:6px 12px}}
.shot button.on{{background:#eef1f6;color:#0b0d12}}.shot button.rp{{margin-left:auto}}
.tick .cnt{{display:inline-block;font-size:10px;font-weight:700;color:var(--mut);background:#1d2330;border-radius:6px;padding:1px 6px;margin-right:6px}}
.sgrid{{display:grid;gap:10px}}@media (min-width:600px){{.sgrid{{grid-template-columns:1.2fr 1fr;align-items:start}}}}
.court{{width:100%;height:auto;display:block;border-radius:12px;background:#0d111a}}
.spanel{{background:#0f131c;border:1px solid var(--line);border-radius:12px;padding:12px}}
.snm{{font:700 22px Figtree,sans-serif;letter-spacing:.3px;text-transform:uppercase}}
.sbig{{display:flex;gap:14px;margin:4px 0 10px}}.sbig b{{font:700 30px Figtree,sans-serif;display:block;line-height:1}}.sbig b.v-pts{{color:#7cc4ff}}.sbig small{{font-size:10px;color:var(--mut);font-weight:700;letter-spacing:.6px}}
.zn{{margin:7px 0}}.zn div{{display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:.5px;color:#c5ccd8}}.zn div span:last-child{{color:var(--mut);font-weight:600}}
.zn .zb{{height:5px;background:#1d2330;border-radius:9px;margin-top:4px;overflow:hidden}}.zn .zb i{{display:block;height:100%;border-radius:9px;background:#3d6bff;transition:width .35s}}
.zn.hot .zb i{{background:linear-gradient(90deg,#3d6bff,#ffb03d)}}.zn.cold .zb i{{background:#5b6475}}.zn em{{font-style:normal;color:#ffb03d;margin-left:4px}}.zn.cold em{{color:#7cc4ff}}
.tick{{min-height:36px;font-size:12px;color:#c5ccd8;border-top:1px solid var(--line);margin-top:8px;padding-top:8px}}.tick b{{color:#fff}}
.leg{{display:flex;gap:12px;font-size:11px;color:var(--mut);margin-top:6px;flex-wrap:wrap}}.leg i{{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:-1px;font-style:normal}}
.leg .m2{{background:#3d6bff}}.leg .m3{{background:#7cc4ff}}.leg .mx{{width:auto;height:auto;color:#c5ccd8;font-weight:700}}
.court .d{{transform-box:fill-box;transform-origin:center;animation:pop .45s cubic-bezier(.3,1.6,.5,1) both}}
@keyframes pop{{from{{transform:scale(0);opacity:0}}to{{transform:scale(1);opacity:1}}}}
.court .ring{{transform-box:fill-box;transform-origin:center;animation:ring .7s ease-out both}}@keyframes ring{{from{{transform:scale(.4);opacity:.9}}to{{transform:scale(2.6);opacity:0}}}}
footer{{max-width:720px;margin:auto;padding:0 16px;color:var(--mut);font-size:13px}}footer:empty{{display:none}}

/* — wygląd v2: bez zaokrągleń, mocniejsze sekcje w barwach drużyn — */
*{{border-radius:0!important}}.clip .pl,.leg i,.full .fp,.md i{{border-radius:50%!important}}
main,.wrap{{max-width:760px}}
.game{{margin:34px 0 0;border:0;border-top:6px solid var(--cw);background:#10141c}}
.game header{{margin:0;padding:18px 14px}}
.game .blk,.game .perf,.game .clips,.game .note,.game .box{{border-top:1px solid #222a38}}
.blk h4{{border-left:4px solid var(--ca);padding-left:8px;color:#d7dde7}}
.game .perf{{padding-top:10px}}
.clip{{background:#171c27;border:0;border-left:4px solid var(--c1)}}
.clip.fullc{{background:#0b0d12;border:1px solid var(--ca);border-left:4px solid var(--ca)}}
.clip .fk{{font-style:normal;font-size:10px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--cat,#0b0d12);background:var(--ca);padding:1px 6px;margin-right:6px;vertical-align:1px}}
.game{{background:linear-gradient(180deg,color-mix(in srgb,var(--ca) 26%,#0b0e14) 0,color-mix(in srgb,var(--ca) 12%,#0b0e14) 38%,color-mix(in srgb,var(--ch) 14%,#0b0e14) 100%)}}
.game .clip{{background:#0e121acc}}.game .spanel,.game .court{{background:#0a0d13cc}}.game .box{{background:#0a0d1399}}
.night:nth-of-type(odd){{background:#121722}}.night{{padding-bottom:12px}}
.night{{border-top:4px solid #2a3344;margin-top:26px;padding-top:6px}}
.alerts{{max-width:720px;margin:14px auto 0;padding:0 16px}}
.al{{display:block;background:#140d0f;border-left:6px solid var(--ac);padding:12px 14px;margin:8px 0}}.al .ab{{margin-top:8px}}
.al .ak{{display:inline-block;font:800 12px Figtree,sans-serif;letter-spacing:1px;text-transform:uppercase;background:var(--ac);color:#0b0d12;padding:4px 7px}}
.al b{{display:flex;gap:6px;align-items:center;font:600 16px Figtree,sans-serif;flex-wrap:wrap}}.al p{{margin:4px 0 2px;color:#d0d6df;font-size:15px}}.al small{{color:var(--mut);font:12px Figtree,sans-serif}}
.stand .conf{{margin:6px 0 16px}}.stand h4{{margin:10px 0 6px;font-size:15px;font-weight:800;border-left:4px solid #3d9cff;padding-left:8px}}
.stand .tw{{overflow-x:auto;-webkit-overflow-scrolling:touch}}.stand table{{width:100%;min-width:0;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}}.stand td.tm b{{font-size:14px}}
.stand td,.stand th{{white-space:nowrap}}.stand th:nth-child(1){{width:32px}}.stand th.fm{{width:90px}}.stand th:nth-child(4){{width:46px}}.stand th.nm{{width:46px}}.stand td.pos{{color:#4ade80}}.stand td.neg{{color:#f87171}}.stand th{{color:var(--mut);font-size:11px;font-weight:700;text-align:left;padding:4px}}
.stand td{{padding:6px 4px;border-top:1px solid #222a38}}.stand td.tm>span{{display:flex;align-items:center;gap:8px}}.stand td.tm b{{font-weight:700}}
.stand tr.cut6 td{{border-bottom:2px solid #3d9cff}}.stand tr.cut10 td{{border-bottom:2px dashed #8c97a8}}
.stand td.rk{{white-space:nowrap;width:34px}}.stand td.rk i{{display:inline-block;width:10px;font-style:normal;font-size:8px;vertical-align:2px}}
.stand i.up{{color:#5fd38d}}.stand i.dn{{color:#ff7a7a}}.stand .nm{{text-align:right;color:#c5ccd8}}.stand th.nm{{text-align:right}}
.stand td.tm b{{white-space:nowrap}}
.stand .f5{{display:flex;gap:2px}}.stand .f5 i{{font-style:normal;font-size:10px;font-weight:800;line-height:17px;width:15px;text-align:center;color:#fff;background:#8a2f35}}.stand .f5 i.w{{background:#2f8f5b}}
.stand .lg2{{color:var(--mut);font-size:12px;margin:0}}
.pog .k{{display:block;font:700 10px Figtree,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin-bottom:8px}}
.pgh{{display:flex;flex-wrap:wrap;gap:14px 22px;padding:12px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}}
.pgc{{min-width:0}}.pn{{display:flex;gap:10px;align-items:center}}.pn .sm{{width:44px;height:44px}}.pn b{{display:block;font-weight:800;font-size:16px}}.pn span{{font-size:12px;color:var(--mut)}}
.rl{{display:flex;align-items:center;gap:8px}}.rl i{{font:900 13px Figtree,sans-serif;font-style:normal;width:38px;height:38px;display:grid;place-items:center;background:#262d3b;color:#c5ccd8;clip-path:polygon(50% 0,100% 18%,100% 62%,50% 100%,0 62%,0 18%)}}.rl span{{font-size:12px;color:var(--mut)}}
.ovr{{display:flex;gap:18px}}.ovr b{{display:block;font-weight:800;font-size:18px}}.ovr span{{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}}.ovr .mk{{color:var(--pc);font-style:normal}}.ovr .ms{{color:#8a94a6;font-style:normal}}
.mds{{display:flex;gap:12px;flex-wrap:wrap}}.md{{display:flex;align-items:center;gap:7px;max-width:150px}}.md span{{font-size:11px;line-height:1.2;color:#c5ccd8}}
.md i{{flex:none;width:32px;height:32px;display:grid;place-items:center;font:900 12px Figtree,sans-serif;font-style:normal;color:#0b0d12;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18)}}
.md i.gold{{background:radial-gradient(circle at 35% 30%,#fff3b0,#f2c230 55%,#c9970e)}}.md i.silver{{background:radial-gradient(circle at 35% 30%,#ffffff,#cfd8e3 55%,#9aa6b5)}}.md i.bronze{{background:radial-gradient(circle at 35% 30%,#ffd2b0,#e08a4f 55%,#b0602a)}}
.pog .st{{margin:12px 0 10px}}.pog .st small{{text-transform:none;letter-spacing:0;font-weight:500}}
.pgs{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 16px;padding-bottom:12px;border-bottom:1px solid var(--line)}}
.pgs b{{display:block;font-weight:800;font-size:17px;margin-bottom:2px}}.pgs b em{{font-style:normal;font-weight:600;font-size:11px;color:var(--mut)}}
.pgs .dt{{display:flex;gap:2px;margin:5px 0 4px;height:7px}}.pgs .dt i{{flex:1;background:#1f2533}}.pgs .dt i.on{{background:var(--pc);opacity:.7}}.pgs .dt i.hi{{background:color-mix(in srgb,var(--pc) 70%,#fff);box-shadow:0 0 6px var(--pc)}}.pgs .dt i.bad{{background:#ff6b6b}}@media(min-width:600px){{.pgs{{grid-template-columns:repeat(5,1fr)}}}}
.pgs .dt i:nth-child(8){{margin-right:2px}}.pgs .l{{font-size:10px;letter-spacing:.06em;color:var(--mut);text-transform:uppercase}}.pgs .l small{{text-transform:none;letter-spacing:0;color:#7d8798}}
.tps{{display:grid;gap:10px;padding:12px 16px}}@media(min-width:700px){{.tps{{grid-template-columns:1fr 1fr;align-items:start}}}}
.tp{{background:linear-gradient(160deg,var(--tb),color-mix(in srgb,var(--tb) 40%,#0b0d12));padding:12px 14px 6px;border-top:3px solid color-mix(in srgb,var(--tb) 55%,#fff)}}
.tph{{display:flex;align-items:center;gap:10px;padding-bottom:8px}}.tph b{{font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:.04em}}.tl{{width:38px;height:38px;filter:drop-shadow(0 2px 5px #0007)}}
.game .tp .perf{{padding:0;margin:0;border-top:0}}.tp .perf li{{border-top:1px solid rgba(255,255,255,.14)}}.tp .perf span{{color:rgba(255,255,255,.82)}}
.tpw .k{{display:block;font:700 10px Figtree,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.65);margin:10px 0 2px}}.tpw .perf b{{font-size:14px}}.tpw .perf span{{font-size:13px}}
.court .slam.a1{{font-size:21px;animation-delay:.14s}}.leg i.a1{{background:none;border:2px solid #c5ccd8}}
.game details.sec{{border-top:1px solid #222a38;background:#10141d}}.game details.sec:last-of-type{{border-bottom:1px solid #222a38}}
.sec>summary{{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;position:relative}}
.sec>summary::-webkit-details-marker{{display:none}}
.sec .si{{font-size:16px;width:22px;text-align:center;flex:none}}.sec>summary b{{font-weight:800;font-size:15px;flex:none}}
.sec>summary small{{color:var(--mut);font-size:12px;margin-left:auto;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-variant-numeric:tabular-nums}}
.sec .chev{{width:8px;height:8px;border-right:2px solid #8a94a6;border-bottom:2px solid #8a94a6;transform:rotate(45deg);flex:none;margin:0 2px 3px auto;transition:transform .15s}}
.sec[open] .chev{{transform:rotate(-135deg);margin-bottom:-3px}}.sec[open]>summary{{background:#161c28}}
.sec .sbody{{padding-bottom:10px}}.sec .sbody>.blk>h4:first-child{{display:none}}.sec .sbody>.blk{{border-top:0}}
.night.tonight{{padding-top:0}}.tonight h3{{margin-top:6px;line-height:1.2}}
.totop{{display:block;max-width:720px;margin:14px auto 6px;padding:14px 16px;text-align:center;color:var(--ink);text-decoration:none;font-weight:800;background:#121722;border:1px solid #222a38}}
.tonight .tnl{{display:grid;grid-template-columns:1fr;gap:6px}}@media(min-width:600px){{.tonight .tnl{{grid-template-columns:1fr 1fr}}}}
.tonight .tr{{display:grid;grid-template-columns:52px 1fr 52px;align-items:center;padding:8px 10px;background:#121722;border-left:4px solid #2a3140;font-variant-numeric:tabular-nums}}
.tonight .tr.e{{border-left-color:#2f8f5b;background:#122019}}.tonight time{{font-weight:900;font-size:16px}}.tonight .mu{{display:flex;align-items:center;justify-content:center;gap:8px}}.tonight .tr.e time{{color:#5fd38d}}
.tonight .xs{{width:22px;height:22px}}.tonight b{{font-weight:800;color:var(--ink)}}.tonight .mu>span{{color:var(--mut);font-size:12px}}
#sb{{position:fixed;left:0;right:0;top:0;z-index:50;padding-top:env(safe-area-inset-top);background:#0b0d12;box-shadow:0 2px 10px #0008;transform:translateY(-110%);transition:transform .18s ease}}#sb.on{{transform:none}}
#sb a{{display:flex;align-items:center;justify-content:center;gap:9px;height:40px;color:var(--ink);text-decoration:none;font-weight:800;font-variant-numeric:tabular-nums}}
#sb .xs{{width:24px;height:24px;filter:drop-shadow(0 1px 3px #0009)}}#sb b{{font-size:13px;color:rgba(255,255,255,.85)}}#sb span{{font-size:18px;color:rgba(255,255,255,.6);text-shadow:0 1px 3px #0008}}#sb u{{text-decoration:none;color:#fff}}
.court .slam{{font:900 30px Figtree,sans-serif;letter-spacing:1px;paint-order:stroke;stroke:#0b0d12;stroke-width:5px;transform-box:fill-box;transform-origin:center;animation:slam .7s cubic-bezier(.2,1.6,.4,1) both}}
@keyframes slam{{0%{{transform:scale(.2) rotate(-8deg);opacity:0}}25%{{transform:scale(1.25) rotate(-4deg);opacity:1}}70%{{transform:scale(1) rotate(-4deg);opacity:1}}100%{{transform:scale(1.05) rotate(-4deg);opacity:0}}}}
</style>
<main>{"".join(card(g) for g in games)}</main>
{standings(d)}
{tonight(d)}
<a class="totop" href="#top">↑ Na górę</a>
<footer>{e(d.get("footer",""))}</footer>
<script>/* aplikacja z ekranu początkowego trzyma starą wersję w pamięci: przy otwarciu sprawdź, czy na serwerze jest nowsza */
(function(){{var me=document.querySelector('meta[name="mb-version"]');if(!me||!window.fetch)return;var busy=0;
 function chk(){{if(busy||document.hidden)return;busy=1;fetch(location.pathname+"?v="+Date.now(),{{cache:"no-store"}}).then(function(r){{return r.ok?r.text():""}})
  .then(function(t){{var m=t.match(/name="mb-version" content="([0-9]+)"/);if(m&&m[1]>me.content)location.replace(location.pathname+"?v="+m[1]+location.hash)}})
  .catch(function(){{}}).then(function(){{busy=0}})}}
 document.addEventListener("visibilitychange",chk);window.addEventListener("pageshow",chk);chk()}})();</script>
<div id="sb" aria-hidden="true"><a href="#top"><i class="xs lgo" id="sba"></i><b id="sbat"></b><span id="sbs"></span><b id="sbht"></b><i class="xs lgo" id="sbh"></i></a></div>
<script>/* pasek z wynikiem meczu, który właśnie czytasz */
(function(){{var sb=document.getElementById("sb"),cur=null,G=[].slice.call(document.querySelectorAll("article.game")),tk=0;
 function upd(){{tk=0;var y=60,hit=null;for(var i=0;i<G.length;i++){{var r=G[i].getBoundingClientRect();if(r.top<y-40&&r.bottom>y){{hit=G[i];break}}}}
  if(hit!==cur){{cur=hit;if(hit){{var a=hit.dataset.a,h=hit.dataset.h,as=+hit.dataset.as,hs=+hit.dataset.hs;
   document.getElementById("sba").className="xs lgo L"+a;document.getElementById("sbh").className="xs lgo L"+h;
   document.getElementById("sbat").textContent=a;document.getElementById("sbht").textContent=h;
   document.getElementById("sbs").innerHTML=(as>hs?"<u>"+as+"</u>":as)+" : "+(hs>as?"<u>"+hs+"</u>":hs);
   sb.style.background="linear-gradient(100deg,"+hit.dataset.ga+" 0%,"+hit.dataset.ga+" 28%,"+hit.dataset.gh+" 72%,"+hit.dataset.gh+" 100%)";
   sb.querySelector("a").setAttribute("href","#"+hit.id);sb.className="on"}}else sb.className=""}}}}
 window.addEventListener("scroll",function(){{if(!tk)tk=requestAnimationFrame(upd)}},{{passive:true}});upd()}})();</script>
<script>''' + open(os.path.join(HERE, 'shot.js'), encoding='utf-8').read() + f'''</script>
</body></html>'''


if __name__ == "__main__":
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    open(sys.argv[2], "w", encoding="utf-8").write(build(d))
    print("ok", len(open(sys.argv[2]).read()) // 1024, "KB")
