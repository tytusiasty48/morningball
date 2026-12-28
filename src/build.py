"""MorningBall scroll: night.json -> index.html (jedna strona do porannego przewijania)."""
import json
import os
import re, html, sys, colorsys, random, unicodedata
import math
import sim3d_embed  # animacja asyst 3D (26.12): widżet obok wersji 2,5D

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


# składanie drewna z kafelka: kafelek powtórzony na całą tablicę (1060 × 608 jednostek) + dwa odbicia świateł i winieta
# (te same wzory co w textures._finish), wynik jako obraz wzoru SVG; bez JS zostaje sam powtarzany kafelek
TILE_JS = ("(function(){var S=1.4,W=Math.round(1060*S),H=Math.round(608*S);"
           "function go(p){var im=p.querySelector('image'),i=new Image(),tw=+p.getAttribute('width'),th=+p.getAttribute('height'),"
           "oy=+p.getAttribute('y');i.onload=function(){try{var c=document.createElement('canvas');c.width=W;c.height=H;"
           "var x=c.getContext('2d'),pt=x.createPattern(i,'repeat');pt.setTransform(new DOMMatrix([tw/i.width*S,0,0,th/i.height*S,60*S,(oy+64)*S]));"
           "x.fillStyle=pt;x.fillRect(0,0,W,H);"
           "function bl(cx,cy,rx,ry,a){x.save();x.translate(cx,cy);x.scale(1,ry/rx);var g=x.createRadialGradient(0,0,0,0,0,2*rx);"
           "[[0,1],[.25,.78],[.5,.37],[.75,.105],[1,0]].forEach(function(s){g.addColorStop(s[0],'rgba(255,255,255,'+(a*s[1]).toFixed(4)+')')});"
           "x.fillStyle=g;x.fillRect(-2*rx,-2*rx,4*rx,4*rx);x.restore()}"
           "bl(W*.30,H*.40,W*.24,H*.32,.16);bl(W*.71,H*.56,W*.21,H*.30,.13);"
           "x.save();x.translate(W/2,H/2);x.scale(1,H/W);var g=x.createRadialGradient(0,0,0,0,0,W/2*1.4142);"
           "[[0,0],[.25,.0125],[.5,.05],[.75,.1125],[1,.2]].forEach(function(s){g.addColorStop(s[0],'rgba(0,0,0,'+s[1]+')')});"
           "x.fillStyle=g;x.fillRect(-W,-W,2*W,2*W);x.restore();"
           "var u=c.toDataURL('image/jpeg',.9);p.setAttribute('x',-60);p.setAttribute('y',-64);p.setAttribute('width',1060);p.setAttribute('height',608);"
           "im.setAttribute('width',1060);im.setAttribute('height',608);im.setAttribute('href',u);p.removeAttribute('data-tile')}catch(e){}};"
           "i.src=im.getAttribute('href')}"
           "document.querySelectorAll('pattern[data-tile]').forEach(go)})();")


def with_wood(h):
    """Drewno parkietów (src/wood.jpg i tekstury hal) raz na stronę jako wspólne wzory SVG #mbtx-* (tablica ⏱️ i mapy 🎯)
    + czcionka napisów na parkiecie. Tylko gdy na stronie jest jakiś parkiet."""
    import base64
    # można wołać wielokrotnie: najpierw usuń to, co dodało poprzednie wywołanie
    h = re.sub(r'<style id="wood">.*?</style>', "", h, flags=re.S)
    h = re.sub(r'<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>.*?</defs></svg>'
               r'(?:<script>\(function\(\)\{var S=1\.4.*?</script>)?', "", h, flags=re.S)
    # tablica ⏱️: drewno jako pierwszy element jej rysunku
    def l2(m):
        return m.group(0) + '<rect x="-60" y="-64" width="1060" height="608" fill="url(#mbtx-%s)"/>' % (m.group(1) or "wood")
    h = re.sub(r'<div class="l2b(?: tx-([a-z]+))?"><svg viewBox="-60 -64 1060 608"[^>]*>(?!<rect x="-60" y="-64" width="1060" height="608" fill="url\(#mbtx-)', l2, h)
    used = sorted(set(re.findall(r'url\(#mbtx-([a-z]+)\)', h)))
    if not used:
        return h
    defs = ""
    for t_ in sorted(set(re.findall(r'href="#mblg-([A-Z]{3})"', h))):  # logo na mapach (raz na stronę)
        li = ICONIC.get(t_, {}).get("logo_img")
        src = ("data:image/png;base64," + base64.b64encode(open(os.path.join(HERE, li), "rb").read()).decode()) if li else LOGO.get(t_)
        if src:
            defs += ('<symbol id="mblg-%s" viewBox="0 0 100 100"><image href="%s" width="100" height="100" '
                     'preserveAspectRatio="xMidYMid meet"/></symbol>' % (t_, src))
    tiles = {}
    try:
        tiles = json.load(open(os.path.join(HERE, "tiles", "tiles.json")))
    except (OSError, ValueError):
        pass
    for tx in used:
        tf = os.path.join(HERE, "tiles", tx + ".jpg")
        if tx in tiles and os.path.exists(tf):  # mały kafelek; pełne drewno (ze światłem) składa w przeglądarce TILE_JS
            tw, th, oy = tiles[tx]
            defs += ('<pattern id="mbtx-%s" data-tile="1" patternUnits="userSpaceOnUse" x="0" y="%s" width="%s" height="%s">'
                     '<image href="data:image/jpeg;base64,%s" width="%s" height="%s" preserveAspectRatio="none"/></pattern>'
                     % (tx, oy, tw, th, base64.b64encode(open(tf, "rb").read()).decode(), tw, th))
            continue
        p_ = os.path.join(HERE, tx + ".jpg")
        if not os.path.exists(p_):
            p_ = os.path.join(HERE, "wood.jpg")
        defs += ('<pattern id="mbtx-%s" patternUnits="userSpaceOnUse" x="-60" y="-64" width="1060" height="608">'
                 '<image href="data:image/jpeg;base64,%s" width="1060" height="608" preserveAspectRatio="none"/></pattern>'
                 % (tx, base64.b64encode(open(p_, "rb").read()).decode()))
    svg = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>%s</defs></svg>' % defs
    h = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + svg + ("<script>" + TILE_JS + "</script>" if 'data-tile="1"' in svg else ""), h, count=1)
    css = ""
    fnt = os.path.join(HERE, "archivo-court.woff2")  # Archivo (SIL OFL 1.1, src/archivo-OFL.txt): tylko znaki ASCII, grubości 700–900
    if os.path.exists(fnt):
        css += ('@font-face{font-family:"MBCourt";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:700 900;font-stretch:62%% 125%%}'
                % base64.b64encode(open(fnt, "rb").read()).decode())
    return h.replace("</head>", '<style id="wood">' + css + '</style></head>', 1)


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
    """Karta „Gracz meczu” (styl: Player Hero Stats Big). Dane: espn.pog(); kafelki: wynik + średnia sprzed meczu."""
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
    tiles = []
    rows = [("pts", "PTS", p["pts"], False), ("reb", "REB", p["reb"], False), ("ast", "AST", p["ast"], False),
            ("stl", "STL", p["stl"], False), ("blk", "BLK", p["blk"], False), ("to", "TO", p["to"], False),
            ("min", "MIN", p["min"], False)]  # rzuty (FG/3P/FT) są na mapie — bez dublowania (21.12)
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
    c = ((g.get("_facts") or {}).get("clutch") or {}).get(p["name"]) or {}
    cpart = [("%d PTS" % c["pts"]) if c.get("pts") else "", ("%d AST" % c["ast"]) if c.get("ast") else "",
             ("%d STL" % c["stl"]) if c.get("stl") else "", ("%d BLK" % c["blk"]) if c.get("blk") else "",
             ("%d TO" % c["to"]) if c.get("to") else ""]
    cpart = [x for x in cpart if x]
    clu = ('<div class="pgc"><span class="k">W końcówce</span><div class="cl"><b>%s</b><span>ostatnie 5 min, gdy ważył się wynik</span></div></div>'
           % " · ".join(cpart)) if cpart else ""
    onmap = p["name"] in map_players(g)
    tomap = ('<button type="button" class="tomap" data-p="%s">🎯 Zobacz jego rzuty na mapie</button>' % e(p["name"])) if onmap else ""
    return f'''<div class="blk pog" style="--pc:{col}">
<h4>Gracz meczu</h4>
<div class="pgh">
 <div class="pgc"><span class="k">Zawodnik</span><div class="pn">{logo(p["t"], "sm")}<div><b>{e(p["name"])}</b><span>{("#" + e(p["jersey"]) + " · ") if p.get("jersey") else ""}{"W" if p["res"] == "W" else "L"} {e(p["score"])} vs {e(p["opp"])}</span></div></div></div>
 <div class="pgc"><span class="k">Pozycja</span><div class="rl"><i>{e(role)}</i><span>{e(POS_PL.get(role, ""))}</span></div></div>
 {clu}
 {('<div class="pgc"><span class="k">Wyróżnienia</span><div class="mds">' + med + '</div></div>') if med else ''}
</div>
<span class="k st">Statystyki meczu{(' <small>śr. = średnia z %d meczów przed tym</small>' % av["gp"]) if av.get("gp") else ""}</span>
<div class="pgs">{"".join(tiles)}</div>
{tomap}
</div>'''


def _norm(s):
    return " " + re.sub(r"[^a-z0-9]+", " ", unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()).strip() + " "


_CLUTCH = ("winner", "clutch", "dagger", "seals", "ices", "go ahead", "late", "final", "zamyka", "wygran", "koncow", "decyd")
_ACT = [("rzut wolny", ("free throw", "line", "rzut wol", "rzuty wol")), ("rzuty wolne", ("free throw", "line", "rzut wol", "rzuty wol")),
        ("trójk", ("three", "3 pointer", "3pt", "triple", "troj", "dystans")), ("wsad", ("dunk", "slam", "jam", "wsad")),
        ("dwutakt", ("layup", "lay up", "drive", "dwutakt")), ("przechwyt", ("steal", "przechwyt")), ("blok", ("block", "blok")),
        ("z półdystansu", ("jumper", "pull up", "fadeaway", "polodystans", "z wyskoku"))]
_HOT = ("pts", "points", "quarter", "pkt", "kwart", "najlepsze", "highlights", "career", "season high", "punkt")


def clip_for(g, who, kind, txt, used):
    """Klip z g["clips"] do znacznika: tytuł musi zawierać nazwisko wykonawcy ORAZ pasować do akcji (rodzaj rzutu albo
    końcówka; przy 🔥 — podsumowanie punktów). Bez „cały mecz”, każdy klip raz. Pokazujemy oryginalny tytuł klipu."""
    toks = [t for t in _norm(who).split() if t not in ("jr", "sr", "ii", "iii", "iv", "v")]
    if not toks:
        return None
    last = " %s " % toks[-1]
    want = _HOT if kind == "hot" else _CLUTCH + tuple(k for w, ks in _ACT if w in (txt or "") for k in ks)

    def secs(s):
        try:
            m, x = str(s).split(":")
            return int(m) * 60 + int(x)
        except ValueError:
            return 999
    best = None
    for c in g.get("clips") or []:
        if c.get("kind") == "full" or c.get("url") in used:
            continue
        t = _norm(c.get("title", ""))
        hits = sum(1 for k in want if _norm(k).strip() in t)
        if last not in t or not hits:
            continue
        sc = (hits, -secs(c.get("len")))
        if best is None or sc > best[0]:
            best = (sc, c)
    return best[1] if best else None


def curve(g):
    """Sekcja „Przebieg meczu” (21.12): szanse na zwycięstwo w trakcie meczu (model ESPN, oczyszczony w espn.wp_curve)
    z plakietkami: ⚡ akcja meczu, 🏁 prowadzenie na stałe, 📉 najniżej/załamanie, 🔥 gorąca ręka; pasma = serie bez odpowiedzi.
    Dotyk/mysz: suwak z czasem, wynikiem i szansami."""
    c = g.get("wp")
    if not c or "marks" not in c:
        return ""
    A, H = g["away"]["t"], g["home"]["t"]
    ca, ch = pairv(A, H)
    col = {A: ca, H: ch}
    T, VW, top, bot = c["T"], 400.0, 4.0, 146.0
    yc = (top + bot) / 2
    pts = [list(map(int, x.split(","))) for x in c["p"].split(";")]
    X = lambda t: round(t / T * VW, 1)
    Y = lambda w: round(yc - (w - 500) / 500.0 * (yc - top), 1)
    line = " ".join("%s,%s" % (X(p[0]), Y(p[1])) for p in pts)
    area = "M0,%s L%s L%s,%s Z" % (yc, line, X(pts[-1][0]), yc)
    gid = (A + "-" + H).lower()
    qs = [720, 1440, 2160] + [2880 + 300 * i for i in range(max(0, (T - 2880) // 300))]
    grid = "".join('<line x1="%s" x2="%s" y1="0" y2="150" stroke="#ffffff22" stroke-dasharray="2 4"/>' % (X(t), X(t)) for t in qs)
    labs = [(360, "Q1"), (1080, "Q2"), (1800, "Q3"), (2520, "Q4")] + \
           [(2880 + 150 + 300 * i, "OT" if i == 0 else "OT%d" % (i + 1)) for i in range(max(0, (T - 2880) // 300))]
    qa, qh = g["away"].get("q") or [], g["home"].get("q") or []

    # różnica punktów w kwarcie (zmiana użytkownika z 22.12 w artefakcie): słupek w górę = wygrali gospodarze (są u góry
    # krzywej), w dół = goście; wysokość względem największej różnicy kwarty (min. 10), obok „+N”, przy remisie „=”
    dmax = max([10] + [abs(h_ - a_) for a_, h_ in zip(qa, qh)])

    def qsc(i):  # wynik kwarty pod jej podpisem (zwycięzca kwarty w kolorze drużyny) + słupek różnicy
        if i >= len(qa) or i >= len(qh):
            return ""
        a_, h_ = qa[i], qh[i]
        fa = ' style="color:%s"' % ca if a_ > h_ else ""
        fh = ' style="color:%s"' % ch if h_ > a_ else ""
        d = h_ - a_
        col_ = ch if d > 0 else ca
        bar = ('<s class="%s" style="height:%dpx;background:%s"></s><u style="color:%s">+%d</u>'
               % ("u" if d > 0 else "d", int(2 + 11.0 * abs(d) / dmax + 0.5), col_, col_, abs(d))) if d else "<u>=</u>"
        return '<em><b%s>%d</b>:<b%s>%d</b></em><i class="qbs">%s</i>' % (fa, a_, fh, h_, bar)
    ql = "".join('<span style="left:%.2f%%">%s%s</span>' % (100.0 * t / T, l, qsc(i)) for i, (t, l) in enumerate(labs))
    wn, ln = NAMES.get(c["winner"], c["winner"]), NAMES.get(c["loser"], c["loser"])
    sc = lambda a, h: "%s %d:%d %s" % (A, a, h, H)
    pkt = lambda n: "punktem" if n == 1 else "punktami"
    # pasma serii (pod krzywą) + etykiety „12:0” po stronie drużyny (gospodarze u góry, goście na dole)
    bands, items = [], []
    for r in c.get("runs", []):
        x0, x1 = X(r["t0"]), X(max(r["t1"], r["t0"] + 20))
        lx = min(VW - 18, max(44, (x0 + x1) / 2))
        ly = 13 if r["team"] == H else 141
        bands.append('<rect x="%s" y="0" width="%s" height="150" fill="%s" opacity=".22"/>'
                     '<text x="%s" y="%s" class="wrl">%d:0</text>' % (x0, round(x1 - x0, 1), col.get(r["team"], "#888"), round(lx, 1), ly, r["pts"]))
        items.append((r["t0"], '<li><i class="wsw" style="background:%s"></i><b>Seria %d:0 %s</b> · %s · %s → %d:%d</li>'
                      % (col.get(r["team"], "#888"), r["pts"], e(NAMES.get(r["team"], r["team"])), e(r["when"]), sc(r["a0"], r["h0"]), r["a1"], r["h1"])))
    # plakietki: rozsuwane, gdy nachodzą na siebie (cienka linia do dokładnego miejsca)
    EM = {"key": ("⚡", "#fbbf24"), "lead": ("🏁", "#e5e7eb"), "low": ("📉", "#f87171"), "hot": ("🔥", "#fb923c")}
    placed, pins, used, clips = [], [], set(), {}
    for kk in ("key", "lead", "hot"):
        for m in c["marks"]:
            if m["k"] == kk:
                cl_ = clip_for(g, m.get("who") or m.get("name") or "", kk, m.get("txt", ""), used)
                if cl_:
                    clips[id(m)] = cl_
                    used.add(cl_["url"])
    for m in sorted(c["marks"], key=lambda m: m["t"]):
        em, stc = EM[m["k"]]
        px, py = min(VW - 2, max(2, X(m["t"]))), Y(m["w"])
        dy = 21 if py <= 104 else -21  # emoji pod punktem (nad nim, gdy punkt jest nisko)
        bx, by = min(VW - 10, max(10, px)), py + dy
        for ox, oy in ((0, 0), (-17, 0), (17, 0), (0, 17 if dy > 0 else -17), (-17, 17 if dy > 0 else -17), (-34, 0), (34, 0)):
            cx_, cy_ = min(VW - 10, max(10, bx + ox)), min(140, max(10, by + oy))
            if all((cx_ - qx) ** 2 + (cy_ - qy) ** 2 >= 17 ** 2 for qx, qy in placed):
                break
        bx, by = cx_, cy_
        placed.append((bx, by))
        vx, vy = bx - px, by - py
        vl = (vx * vx + vy * vy) ** 0.5 or 1
        pins.append('<g class="wpin" data-t="%d"><line x1="%s" y1="%s" x2="%.1f" y2="%.1f" class="wst"/><circle cx="%s" cy="%s" r="2.6" class="wdt"/>'
                    '<text x="%s" y="%s" class="wem" filter="url(#ws-%s)">%s</text></g>'
                    % (m["t"], px, py, bx - vx / vl * 9, by - vy / vl * 9, px, py, bx, round(by + 0.5, 1), gid, em))
        clip = clips.get(id(m))
        if m["k"] == "key":
            body = "<b>Akcja meczu</b>%s · %s · %s · %s · szanse %s %d%% → %d%%" % (
                "" if any(x["k"] == "lead" for x in c["marks"]) else " (od niej prowadzili do końca)",
                e(m["when"]), e(m["txt"]), sc(m["a"], m["h"]), e(wn), m["w0"], m["w1"])
        elif m["k"] == "lead":
            body = "<b>Prowadzenie na stałe</b> · %s · %s · %s" % (e(m["when"]), e(m["txt"]), sc(m["a"], m["h"]))
        elif m["k"] == "low":
            if m.get("lead", 0) > 0 and (m.get("peak", 0) >= 85 or m["lead"] >= 15):
                body = "<b>Załamanie %s</b> · prowadzili %d %s i mieli %d%% szans · %s · %s" % (
                    e(ln), m["lead"], pkt(m["lead"]), m["peak"], e(m["when"]), sc(m["a"], m["h"]))
            else:
                body = "<b>Najniżej</b> · %s mieli tylko %d%% szans · %s · %s" % (e(wn), m["pct"], e(m["when"]), sc(m["a"], m["h"]))
        else:
            body = "<b>Gorąca ręka</b> · %s: %d pkt w %s (%s)" % (e(m["name"]), m["pts"], e(m["q"]), e(m["line"]))
        yt = ('<a class="wyt" href="%s" target="_blank" rel="noopener">▶ %s <span>%s · %s</span></a>'
              % (e(clip["url"]), e(clip.get("title", "")), e(clip.get("ch", "")), e(clip.get("len", "")))) if clip else ""
        items.append((m["t"], '<li><i class="wb">%s</i>%s%s</li>' % (em, body, yt)))
    items.sort(key=lambda x: x[0])
    st = c.get("stats") or {}
    stats = ""
    if st:
        mn = lambda s_: "%d min" % round(s_ / 60.0)
        stats = ('<div class="wps"><span>Zmiany prowadzenia <b>%d</b></span><span>Remisy <b>%d</b></span>'
                 '<span>Najwyżej <b>%s +%d</b> · <b>%s +%d</b></span><span>Prowadzili <b>%s %s</b> · <b>%s %s</b></span></div>'
                 % (st["lc"], st["ties"], A, st["max"].get(A, 0), H, st["max"].get(H, 0),
                    A, mn(st["lead_t"].get(A, 0)), H, mn(st["lead_t"].get(H, 0))))
    return (f'''<div class="blk"><div class="wpc" data-p="{c["p"]}" data-t="{T}" data-a="{A}" data-h="{H}">
<div class="wpw"><svg viewBox="0 0 400 150" role="img" aria-label="Szanse na zwycięstwo w trakcie meczu">
<defs><filter id="ws-{gid}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.3"/><feComponentTransfer><feFuncA type="linear" slope="1.6"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><path id="wa-{gid}" d="{area}"/><clipPath id="wt-{gid}"><rect x="0" y="0" width="400" height="{yc}"/></clipPath><clipPath id="wb-{gid}"><rect x="0" y="{yc}" width="400" height="{150 - yc}"/></clipPath></defs>
<rect x="0" y="0" width="400" height="{yc}" fill="{ch}" opacity=".08"/><rect x="0" y="{yc}" width="400" height="{150 - yc}" fill="{ca}" opacity=".08"/>
{"".join(bands)}{grid}<line x1="0" x2="400" y1="{yc}" y2="{yc}" stroke="#ffffff55" stroke-dasharray="3 3"/>
<use href="#wa-{gid}" fill="{ch}" opacity=".6" clip-path="url(#wt-{gid})"/><use href="#wa-{gid}" fill="{ca}" opacity=".6" clip-path="url(#wb-{gid})"/>
<polyline points="{line}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
{"".join(pins)}<line class="wcur" x1="0" x2="0" y1="0" y2="150" stroke="#fff" stroke-width="1"/></svg>
<span class="wl h">{logo(H, "xs")}</span><span class="wl a">{logo(A, "xs")}</span><div class="wtip"></div></div>
<div class="wpq">{ql}</div></div>{stats}
<ul class="wpk">{"".join(x for _, x in items)}</ul>
<p class="wpn">Szanse na zwycięstwo według modelu ESPN (wygładzone). Pasma = serie punktów bez odpowiedzi. Przesuń palcem po wykresie, żeby zobaczyć wynik w danej chwili.</p></div>''')


def _pl(n, one, few, many):
    return one if n == 1 else (few if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else many)


def astnet(g):
    """🕸️ Sieć asyst (prototyp 21.12; 22.12 na tle boiska): kto komu podawał. Każdy zawodnik stoi mniej więcej na swojej
    pozycji: odległość od kosza (mediana jego rzutów z ESPN) i strona boiska (z rzutów spoza 6 stóp) uśrednione z typowym
    miejscem dla pozycji G/F/C; bez rzutów — samo typowe miejsce. Kółka z podpisami rozsuwane, żeby się nie nakładały. Tylko najczęstsze
    podania (≥ 2, najwyżej 7; przy małej liczbie dobieramy pojedyncze), żeby wszyscy się zmieścili. Strzałka od podającego
    do trafiającego, grubość = ile razy. Dotknięcie zawodnika: złote = jego podania, niebieskie = do niego."""
    import math
    net = g.get("net")
    if not net:
        return ""
    sides = [s_ for s_ in (g["away"]["t"], g["home"]["t"]) if (net.get(s_) or {}).get("edges")]
    if not sides:
        return ""
    shots = g.get("_all_shots") or {}
    home = g["home"]["t"]
    hs = sum(map(ord, home))
    wood, hc = WOOD[(hs // 3) % 3], C[home][0]
    # 22.12: większy kadr — od linii końcowej do ~39 stóp (bez linii środkowej), żeby kółka miały dużo miejsca
    K, VW, M = 7.4, 300.0, 6.0  # px na stopę, szerokość, margines
    VH = 50 * K + 2 * M
    BL = VW - M  # linia końcowa (kosz z prawej)
    HX, CY = BL - 5.25 * K, M + 25 * K
    T0, B0 = CY - 25 * K, CY + 25 * K  # linie boczne

    def P(xg, yg):  # układ generatora (dziesiąte części stopy, kosz = 0,0; x w poprzek, y od kosza) -> SVG
        return HX - yg / 10.0 * K, CY + xg / 10.0 * K
    ft = lambda v: v * K

    def arc(cx, cy, r, a0, a1, n=28):  # łuk jako łamana (kąty w stopniach, 180 = w stronę środka boiska)
        return "M" + " L".join("%.1f,%.1f" % (cx + r * math.cos(math.radians(a0 + (a1 - a0) * k / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + 1))
    a3 = math.degrees(math.asin(22 / 23.75))
    fx = BL - ft(19)
    planks = "".join('<rect x="0" y="%.1f" width="%.0f" height="%.2f" fill="%s"/>' % (T0 + i * 50 * K / 32, VW, 50 * K / 32, "#ffffff10" if i % 2 else "#00000012") for i in range(32))
    court = ('<rect x="0" y="0" width="%.0f" height="%.0f" fill="%s"/>%s'
             '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>'
             '<g fill="none" stroke="#ffffffe6" stroke-width="1.8" stroke-linejoin="round">'
             '<path d="M0,%.1f H%.1f V%.1f H0"/>'
             '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f"/>'
             '<path d="%s"/><path d="%s" stroke-dasharray="4 4"/>'
             '<path d="M%.1f,%.1f H%.1f %s H%.1f"/>'
             '<path d="%s"/>'
             '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke-width="2.6"/></g>'
             '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="#ff7a3d" stroke-width="2.2"/>'
             % (VW, VH, wood, planks,
                fx, CY - ft(8), ft(19), ft(16), hc,
                T0, BL, B0,
                fx, CY - ft(8), ft(19), ft(16),
                arc(fx, CY, ft(6), 90, 270), arc(fx, CY, ft(6), -90, 90),
                BL, CY + ft(22), BL - ft(14), arc(HX, CY, ft(23.75), 180 - a3, 180 + a3, 48).replace("M", "L", 1), BL,
                arc(HX, CY, ft(4), 90, 270, 20),
                BL - ft(4), CY - ft(3), BL - ft(4), CY + ft(3),
                HX, CY, ft(0.75)))
    top = max(sides, key=lambda s_: max((n[4] for n in net[s_]["nodes"]), default=0))
    tabs, panes = [], []
    for s_ in sides:
        N, E = net[s_]["nodes"], net[s_]["edges"]
        tc = vis(s_)
        jt = "#ffffff" if lum(tc) < 0.6 else "#0b0d12"
        Es = sorted(E, key=lambda x: (-x[2], x[0], x[1]))
        sel = [x for x in Es if x[2] >= 2][:7]
        if len(sel) < 4:
            sel = (sel + [x for x in Es if x[2] < 2])[:max(4, len(sel))]
        used = sorted({a for a, _, _ in sel} | {b_ for _, b_, _ in sel})
        mp = max([N[i][3] for i in used] + [1])
        ROLE = {"C": (8.0, 28.0), "F": (17.0, 62.0), "G": (24.0, 26.0)}  # typowe miejsce: stopy od kosza, kąt od osi boiska
        pos, home_xy, lw = {}, {}, {}
        for i in used:
            role = (N[i][2] or "G").upper()
            dr, ar = ROLE["C" if role.startswith("C") else ("F" if role.startswith("F") else "G")]
            sh = (shots.get(N[i][0]) or {}).get("shots") or []
            ds = sorted(math.hypot(x[4], x[5]) / 10.0 for x in sh)
            far = [x for x in sh if math.hypot(x[4], x[5]) >= 60]  # spod kosza rzuca każdy, więc stronę boiska bierzemy z dalszych rzutów
            sgn, aa = (1 if i % 2 else -1), ar
            dd = 0.4 * ds[len(ds) // 2] + 0.6 * dr if ds else dr  # mediana odległości rzutów uśredniona z typową dla pozycji
            if len(far) >= 2:
                ad = math.degrees(math.atan2(sum(math.sin(math.atan2(x[4], x[5])) for x in far), sum(math.cos(math.atan2(x[4], x[5])) for x in far)))
                sgn, aa = (1 if ad >= 0 else -1), 0.4 * abs(ad) + 0.6 * ar
            dd, aa = min(26.0, max(4.5, dd)), math.radians(min(80.0, aa))
            x, y = P(sgn * dd * math.sin(aa) * 10, dd * math.cos(aa) * 10)
            home_xy[i] = (x, y)
            pos[i] = [x, y, 9.5 + 6.5 * math.sqrt(N[i][3] / mp)]
            lw[i] = max(2 * pos[i][2], 6.4 * len(N[i][1]) + 4)
        for it_ in range(300):  # rozsuń kółka razem z podpisami (podpis pod kółkiem), trzymaj blisko ich miejsca
            for a_ in used:
                for b_ in used:
                    if a_ >= b_:
                        continue
                    pa, pb = pos[a_], pos[b_]
                    dx, dy = pb[0] - pa[0], pb[1] - pa[1]
                    dd = math.hypot(dx, dy) or 0.01
                    if dd < 92:  # miękkie odpychanie: równe odstępy, wykorzystaj wolne miejsce na boisku
                        f_ = (92 - dd) * 0.05
                        pa[0] -= dx / dd * f_; pa[1] -= dy / dd * f_; pb[0] += dx / dd * f_; pb[1] += dy / dd * f_
                    ox = (lw[a_] + lw[b_]) / 2 + 16 - abs(pb[0] - pa[0])
                    ay, by = (pa[1] - pa[2], pa[1] + pa[2] + 14), (pb[1] - pb[2], pb[1] + pb[2] + 14)
                    oy = min(ay[1], by[1]) - max(ay[0], by[0]) + 16
                    if ox > 0 and oy > 0:
                        if ox < oy:
                            sx_ = 1 if pb[0] >= pa[0] else -1
                            pa[0] -= sx_ * ox / 2; pb[0] += sx_ * ox / 2
                        else:
                            sy_ = 1 if pb[1] >= pa[1] else -1
                            pa[1] -= sy_ * oy / 2; pb[1] += sy_ * oy / 2
            for i in used:
                p_ = pos[i]
                p_[0] += (home_xy[i][0] - p_[0]) * 0.012
                p_[1] += (home_xy[i][1] - p_[1]) * 0.012
                p_[0] = min(VW - 8 - lw[i] / 2, max(8 + lw[i] / 2, p_[0]))
                p_[1] = min(B0 - 6 - p_[2] - 14, max(T0 + 6 + p_[2], p_[1]))
        edges = []
        for a, b_, k in sorted(sel, key=lambda x: x[2]):
            ax, ay, ar = pos[a]
            bx, by, br = pos[b_]
            dx, dy = bx - ax, by - ay
            L = math.hypot(dx, dy) or 1
            ux, uy = dx / L, dy / L
            mx, my = (ax + bx) / 2 - uy * 0.22 * L, (ay + by) / 2 + ux * 0.22 * L

            def toward(px, py, qx, qy, d):
                vx, vy = qx - px, qy - py
                vl = math.hypot(vx, vy) or 1
                return px + vx / vl * d, py + vy / vl * d
            sx, sy = toward(ax, ay, mx, my, ar + 2)
            ex, ey = toward(bx, by, mx, my, br + 3)
            hx, hy = ex - mx, ey - my
            hl = math.hypot(hx, hy) or 1
            hx, hy = hx / hl, hy / hl
            sw = 1.3 + 1.2 * k
            hsz = 6 + sw * 0.9
            hw = max(hsz * 0.55, sw * 0.95)
            l1 = (ex - hx * hsz - hy * hw, ey - hy * hsz + hx * hw)
            l2 = (ex - hx * hsz + hy * hw, ey - hy * hsz - hx * hw)
            lab = ""
            if k >= 2 and math.hypot(ex - sx, ey - sy) > 34:  # na bardzo krótkiej strzałce liczba tylko by zasłaniała
                lx, ly = 0.25 * sx + 0.5 * mx + 0.25 * ex, 0.25 * sy + 0.5 * my + 0.25 * ey
                lab = '<text x="%.1f" y="%.1f" class="anl">%d</text>' % (lx, ly, k)
            edges.append('<g class="ane" data-a="%d" data-b="%d"><path d="M%.1f,%.1f Q%.1f,%.1f %.1f,%.1f" stroke="currentColor" stroke-width="%.1f" fill="none" stroke-linecap="round"/>'
                         '<path d="M%.1f,%.1f L%.1f,%.1f L%.1f,%.1f Z" fill="currentColor"/>%s</g>'
                         % (a, b_, sx, sy, mx, my, ex - hx * hsz * 0.6, ey - hy * hsz * 0.6, sw, ex, ey, l1[0], l1[1], l2[0], l2[1], lab))
        nodes = []
        for i in used:
            n = N[i]
            x, y, r = pos[i]
            gv = sorted([(k, N[b_][1]) for a, b_, k in E if a == i], reverse=True)
            gt = sorted([(k, N[a][1]) for a, b_, k in E if b_ == i], reverse=True)
            txt = "%s: %d %s" % (n[0], n[4], _pl(n[4], "asysta", "asysty", "asyst"))
            if gv:
                txt += " (" + ", ".join("%d× %s" % (k, nm) for k, nm in gv[:4]) + (", …" if len(gv) > 4 else "") + ")"
            txt += "; %d %s po podaniu" % (n[5], _pl(n[5], "kosz", "kosze", "koszy"))
            if gt:
                txt += " (od: " + ", ".join("%s %d" % (nm, k) for k, nm in gt[:4]) + (", …" if len(gt) > 4 else "") + ")"
            txt += " · %d pkt" % n[3]
            num = n[6] if len(n) > 6 and n[6] else ""
            ly = y + r + 9
            nodes.append('<g class="ann" data-i="%d" data-x="%s"><circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>%s'
                         '<text x="%.1f" y="%.1f" class="ant">%s</text></g>'
                         % (i, e(txt), x, y, r, tc,
                            ('<text x="%.1f" y="%.1f" class="anj" fill="%s">%s</text>' % (x, y + 0.5, jt, e(num))) if num else "",
                            x, ly, e(n[1])))
        ast = net[s_]["ast"]
        best = max(E, key=lambda x: x[2])
        info = "Najczęściej: %s → %s ×%d · %d %s przy %d celnych rzutach z gry (%d%%)" % (
            N[best[0]][1], N[best[1]][1], best[2], ast, _pl(ast, "asysta", "asysty", "asyst"), net[s_]["fgm"],
            round(100.0 * ast / net[s_]["fgm"]) if net[s_]["fgm"] else 0)
        tabs.append('<button type="button" data-t="%s"%s>%s%s · %d %s</button>'
                    % (s_, ' class="on"' if s_ == top else "", logo(s_, "xs"), e(NAMES.get(s_, s_)), ast, _pl(ast, "asysta", "asysty", "asyst")))
        panes.append('<div class="anw" data-t="%s"%s><svg viewBox="0 0 %.0f %.0f" role="img" aria-label="Sieć asyst na boisku: %s">%s%s%s</svg>'
                     '<p class="anx">%s</p></div>' % (s_, "" if s_ == top else " hidden", VW, VH, e(NAMES.get(s_, s_)), court, "".join(edges), "".join(nodes), e(info)))
    return ('<div class="blk an"><div class="ans">%s</div>%s<p class="wpn">Kółko stoi mniej więcej na pozycji zawodnika: odległość od kosza i strona '
            'boiska z jego rzutów w tym meczu (ESPN), uśrednione z typowym miejscem dla obrońcy, skrzydłowego albo środkowego. '
            'W kółku numer koszulki. Pokazane tylko najczęstsze podania. '
            'Strzałka = podanie, po którym padł kosz, grubość = ile razy. Dotknij zawodnika: złote strzałki to jego podania, '
            'niebieskie to podania do niego.</p></div>' % ("".join(tabs), "".join(panes)))


def l2m(g):
    """⏱️ Ostatnie 2 minuty (prototyp 22.12): końcówka wyrównanego meczu akcja po akcji (espn.l2m — tylko play-by-play ESPN)
    + tablica trenera: prawdziwe miejsca rzutów z tych 2 minut, ponumerowane jak na liście. Dotknięcie akcji albo kółka
    zaznacza oba i pokazuje czas i wynik; „▶ Odtwórz” przechodzi przez końcówkę po kolei."""
    import math
    L = g.get("l2m")
    if not L or not L.get("rows"):
        return ""
    A, H = g["away"]["t"], g["home"]["t"]
    ca, ch = pairv(A, H)
    col = {A: ca, H: ch}
    tx = lambda c: "#ffffff" if lum(c) < 0.55 else "#0b0d12"
    q = L["q"]
    per = "4. kwarty" if q == 4 else ("dogrywki" if q == 5 else "%d. dogrywki" % (q - 4))
    a0, h0 = L["start"]
    lead = lambda a_, h_: ("remis" if a_ == h_ else "%s +%d" % (NAMES[A] if a_ > h_ else NAMES[H], abs(a_ - h_)))
    facts = ['2:00 przed końcem %s: <b>%d:%d</b> (%s)' % (per, a0, h0, lead(a0, h0))]
    if q > 4 and len(g["away"].get("q") or []) >= 4 and len(g["home"].get("q") or []) >= 4:
        facts.insert(0, "po 4. kwarcie remis <b>%d:%d</b>" % (sum(g["away"]["q"][:4]), sum(g["home"]["q"][:4])))
    if L.get("lc"):
        facts.append("zmiany prowadzenia: <b>%d</b>" % L["lc"])
    if L.get("ties"):
        facts.append("remisy: <b>%d</b>" % L["ties"])
    fa, fh = L["final"]
    wt = A if fa > fh else H
    if L.get("lead_all"):
        facts.append("%s prowadzili przez całe 2 minuty" % NAMES[wt])
    # tablica trenera na całym boisku (22.12): każda drużyna rzuca na swój kosz. Układ: 1/10 stopy, X wzdłuż (0–940),
    # Z w poprzek (0–500). Goście na lewy kosz, gospodarze na prawy (umownie). Rzut z mapy połówki (kosz u góry) obracamy
    # o 90° — w prawo dla prawego kosza, w lewo dla lewego — więc „lewa strona kosza” jednej drużyny to lustro drugiej.
    dots, sk = [], {}
    for k, r in enumerate(L["rows"]):
        if r[7]:
            gx, gy = (r[7][0] - 25) * 10.0, r[7][1] * 10.0 - 2
            X, Z = (887.5 - gy, 250 + gx) if r[1] == H else (52.5 + gy, 250 - gx)
            dots.append([k, max(14.0, min(926.0, X)), max(14.0, min(486.0, Z)), r[1], r[7][2], r[7][3]])
            sk[k] = len(dots)
    for _ in range(80):  # rozsuń nachodzące kółka (np. kilka dwutaktów spod kosza)
        for i_ in range(len(dots)):
            for j_ in range(i_ + 1, len(dots)):
                p_, o_ = dots[i_], dots[j_]
                dx, dy = o_[1] - p_[1], o_[2] - p_[2]
                d = math.hypot(dx, dy) or 0.01
                if d < 52:
                    f = (52 - d) / 2
                    ux, uy = (dx / d, dy / d) if d > 0.02 else (1.0, 0.0)
                    p_[1] -= ux * f; p_[2] -= uy * f; o_[1] += ux * f; o_[2] += uy * f
        for p_ in dots:
            p_[1], p_[2] = max(14.0, min(926.0, p_[1])), max(14.0, min(486.0, p_[2]))
    court = floor_svg(H, L.get("arena", ""))
    tex = ICONIC.get(H, {}).get("tex", "")

    def bxy(x, y, team):  # miejsce z ESPN (połowa drużyny z piłką) -> tablica
        gx, gy = (x - 25) * 10.0, y * 10.0 - 2
        X, Z = (887.5 - gy, 250 + gx) if team == H else (52.5 + gy, 250 - gx)
        return [round(max(14.0, min(926.0, X)), 1), round(max(14.0, min(486.0, Z)), 1)]
    rimx = lambda team: 887.5 if team == H else 52.5
    other = lambda team: A if team == H else H
    dpos = {k: (x, y) for k, x, y, t_, m, v in dots}
    spec = []
    for k, r in enumerate(L["rows"]):
        kind, t_, an = r[2], r[1], (r[9] if len(r) > 9 else None) or {}
        s_ = {"t": kind}
        if kind == "fg" and k in dpos:
            s_.update(x=round(dpos[k][0], 1), z=round(dpos[k][1], 1), rx=rimx(t_), m=r[7][2], v=r[7][3], c=col.get(t_, "#c5ccd8"),
                      blk=an.get("blk", 0), rim=an.get("rim", 0), a1=an.get("and1", 0))
        elif kind == "ft":
            s_.update(rx=rimx(t_), fx=750 if t_ == H else 190, seq=an.get("seq", []), c=col.get(t_, "#c5ccd8"))
            if (an.get("fl") or {}).get("xy"):
                s_["fl"] = bxy(an["fl"]["xy"][0], an["fl"]["xy"][1], an["fl"]["fr"])
        elif kind == "tov":
            s_["c"] = col.get(other(t_) if an.get("stl") else t_, "#c5ccd8")
            if an.get("xy"):
                s_.update(xy=bxy(an["xy"][0], an["xy"][1], an["fr"]), stl=an.get("stl", 0))
        elif kind == "foul" and an.get("xy"):
            s_["xy"] = bxy(an["xy"][0], an["xy"][1], an["fr"])
        spec.append(s_)
    for k, s_ in enumerate(spec):  # przechwyt i od razu kosz drużyny, która przechwyciła (≤ 8 s): jedna płynna akcja
        if s_["t"] == "tov" and s_.get("stl") and s_.get("xy") and k + 1 < len(spec):
            n_, rk, rn = spec[k + 1], L["rows"][k], L["rows"][k + 1]
            if n_["t"] == "fg" and "x" in n_ and n_["m"] and rn[1] != rk[1] and rk[0] - rn[0] <= 8:
                s_["go"] = [n_["x"], n_["z"]]
                n_["cont"] = 1
    dsv = "".join('<g class="l2p%s" data-k="%d"><circle cx="%.1f" cy="%.1f" r="24" fill="%s" stroke="%s" stroke-width="%s"/>'
                  '<text x="%.1f" y="%.1f" fill="%s">%d</text></g>'
                  % (" m" if m else "", k, x, y, col.get(t_, "#8c97a8") if m else "#f4ead8", "#0b0d12" if m else col.get(t_, "#8c97a8"),
                     "3" if m else "5", x, y + 1, tx(col.get(t_, "#8c97a8")) if m else "#0b0d12", sk[k])
                  for k, x, y, t_, m, v in dots)
    items, pa, ph = [], a0, h0
    for k, r in enumerate(L["rows"]):
        sec_, t_, kind, icon, txt, a_, h_, shot, extra = r[:9]
        if kind == "to":
            txt = "czas: %s" % NAMES.get(t_, t_)
        elif kind == "rev" and t_ and "challenge" in txt:
            txt = txt.replace("challenge trenera", "challenge trenera (%s)" % NAMES.get(t_, t_), 1)
        for ab_ in (A, H):  # zbiórka/strata zespołowa: ESPN podaje skrót drużyny — pokazujemy nazwę
            txt = re.sub(r"(?<![A-Za-z])%s(?![A-Za-z])" % ab_, NAMES.get(ab_, ab_), txt)
            extra = re.sub(r"(?<![A-Za-z])%s(?![A-Za-z])" % ab_, NAMES.get(ab_, ab_), extra or "")
        sub = [extra] if extra else []
        if L.get("good") == k:
            sub.append("⭐ od tej akcji %s prowadzili do końca" % NAMES[wt])
        sa = '<b style="color:%s">%d</b>' % (col[A], a_) if a_ != pa else str(a_)
        sh_ = '<b style="color:%s">%d</b>' % (col[H], h_) if h_ != ph else str(h_)
        badge = ('<i class="l2n%s" style="--c:%s;--t:%s">%d</i>' % (" m" if shot[2] else "", col.get(t_, "#8c97a8"), tx(col.get(t_, "#8c97a8")), sk[k])) if k in sk else ""
        items.append('<li class="l2r%s%s" data-k="%d" data-c="%s" data-s="%d:%d"><time>%s</time><i class="l2d" style="background:%s"></i>'
                     '<span class="l2i">%s</span><span class="l2t">%s%s%s</span><span class="l2s">%s:%s</span></li>'
                     % (" gd" if L.get("good") == k else "", " q" if kind in ("to", "rev") else "", k, espn_clk(sec_), a_, h_,
                        espn_clk(sec_), col.get(t_, "#3a4354") if t_ else "#3a4354", icon, badge, e(txt),
                        ("<small>%s</small>" % e(" · ".join(sub))) if sub else "", sa, sh_))
        pa, ph = a_, h_
    items.append('<li class="l2r l2e" data-k="-1" data-c="0:00" data-s="%d:%d"><time>0:00</time><i class="l2d"></i><span class="l2i">🏁</span>'
                 '<span class="l2t">Koniec%s · wygrywają <b>%s</b></span><span class="l2s">%d:%d</span></li>'
                 % (fa, fh, " dogrywki" if q > 4 else " meczu", e(NAMES[wt]), fa, fh))
    arch = ""
    ar = L.get("arch") or {}
    rows_a = []
    for t_ in (A, H):
        x = ar.get(t_) or {}
        if x.get("top"):
            rows_a.append('<div><b style="color:%s">%s</b> <span>(%d %s)</span>: %s</div>'
                          % (col[t_], e(NAMES[t_]), x.get("games", 0), _pl(x.get("games", 0), "taka końcówka", "takie końcówki", "takich końcówek"),
                             ", ".join("%s <b>%d/%d</b>" % (e(n.split(" ", 1)[-1] if " " in n else n), m, a_) for n, a_, m in x["top"])))
    if rows_a:
        since = next((ar[t_].get("since") for t_ in (A, H) if ar.get(t_)), "") or ""
        sd = ("%d.%s" % (int(since[8:10]), since[5:7])) if len(since) == 10 else ""
        arch = ('<div class="l2a"><h5>Kto bierze ostatnie rzuty w tym sezonie</h5>%s<p>Celne/oddane rzuty z gry w ostatnich 2 minutach '
                'wyrównanych meczów, od %s, bez tego meczu (archiwum MorningBall).</p></div>' % ("".join(rows_a), sd))
    yt = ""  # końcówka na YouTube: klip o końcówce, a bez niego skrót całego meczu od ok. 2,5 min przed końcem filmu
    clips = g.get("clips") or []
    KW = ("na wygraną", "zwycięsk", "zamyka mecz", "końcówk", "ostatni", "decyduj", "rozstrzyg", "game-winner", "game winner",
          "buzzer", "clutch", "na remis", "dogrywk", "4. kwar")
    hit = next((c for c in clips if c.get("kind") != "full" and any(k in (c.get("title") or "").lower() for k in KW)), None)
    full = next((c for c in clips if c.get("kind") == "full"), None)
    if hit:
        yt = ('<a class="l2yt" href="%s"><span>▶</span><b>Końcówka na YouTube: %s</b><small>%s</small></a>'
              % (e(hit["url"]), e(hit["title"]), e(hit.get("len", ""))))
    elif full:
        try:
            m_, s_ = str(full.get("len", "")).split(":")[-2:]
            t0 = max(0, int(m_) * 60 + int(s_) - 150)
        except ValueError:
            t0 = 0
        if t0:
            yt = ('<a class="l2yt" href="%s&amp;t=%ds"><span>▶</span><b>Końcówka w skrócie meczu na YouTube</b><small>od %d:%02d filmu</small></a>'
                  % (e(full["url"]), t0, t0 // 60, t0 % 60))
    return ('<div class="blk l2" data-a="%d:%d" data-an="<!--an-->"><!--yt--><p class="l2h">%s</p>'
            '<div class="l2bar"><button type="button" class="l2go">▶ Odtwórz końcówkę</button><div class="l2sb"><time>2:00</time><span>%d:%d</span></div></div>'
            '<div class="l2b<!--tx-->"><svg viewBox="-60 -64 1060 608" role="img" aria-label="Tablica trenera: miejsca rzutów z ostatnich 2 minut na całym boisku">%s%s</svg>'
            '<!--lgi--></div>'
            '<div class="l2sd"><span style="color:%s">◀ kosz %s</span><span style="color:%s">kosz %s ▶</span></div>'
            '<div class="l2cap"></div><ol class="l2l">%s</ol>%s'
            '<p class="wpn">Wszystko z play-by-play ESPN: kolejność, czas, wynik, zawodnicy i miejsca rzutów (wypełnione kółko = celny, '
            'puste = pudło; numer jak na liście). Każda drużyna rzuca na swój kosz; który kosz był czyj, ESPN nie zapisuje, więc strony są umowne. '
            'Parkiet to nasz wzór w barwach gospodarzy. Wyrównana końcówka: w ostatnich 2 minutach różnica '
            'w którymś momencie najwyżej 5 pkt. '
            'Dotknij akcji albo kółka.</p></div>'
            % (a0, h0, " · ".join(facts), a0, h0, court, dsv, col[A], e(NAMES[A]), col[H], e(NAMES[H]), "".join(items), arch)).replace("<!--yt-->", yt, 1).replace("<!--tx-->", (" tx-" + tex) if tex else "", 1).replace("<!--lgi-->", "" if ICONIC.get(H, {}).get("logo_img") else '<i class="l2lg%s lgo L%s" aria-hidden="true"></i>' % (" big" if ICONIC.get(H, {}).get("logo") == "big" else "", e(H))
                + "".join('<i class="l2lg sm lgo L%s" style="left:%.2f%%;top:%.2f%%;transform:translate(-50%%,-50%%) rotate(%ddeg)" aria-hidden="true"></i>'
                          % (e(H), (mx + 60) / 10.6, (mz + 64) / 6.08, mr) for mx, mz, mr in ICONIC.get(H, {}).get("mini", ())), 1).replace("<!--an-->", e(json.dumps(spec, separators=(",", ":"))), 1)


def defense(g):
    """🛡️ Cicha obrona (22.12): zawodnik, którego obrony nie widać w punktach (espn.stopper). ESPN nie podaje, kto kogo krył,
    więc porównujemy rywali, gdy był na boisku i gdy siedział: skuteczność pod koszem (rzuty z ≤ 5 stóp, prawdziwe
    miejsca z ESPN na dwóch małych boiskach) i punkty na 100 posiadań. Wejścia/zejścia sprawdzone z +/- w box score."""
    import math
    c = g.get("df")
    if not c:
        return ""
    t = c["t"]
    opp = g["home"]["t"] if t == g["away"]["t"] else g["away"]["t"]
    tc, oc = pairv(t, opp)
    pct = lambda m, a: ("%d%%" % round(100.0 * m / a)) if a else "–"

    def paint(on, title, m, a):
        pts = [[(x - 25) * 10.0, y * 10.0 - 2, mm] for x, y, mm, o in c.get("rims", []) if o == on]
        for _ in range(50):
            for i in range(len(pts)):
                for j in range(i + 1, len(pts)):
                    p, q = pts[i], pts[j]
                    dx, dy = q[0] - p[0], q[1] - p[1]
                    d = math.hypot(dx, dy) or 0.01
                    if d < 11:
                        f = (11 - d) / 2
                        ux, uy = (dx / d, dy / d) if d > 0.02 else (1.0, 0.0)
                        p[0] -= ux * f; p[1] -= uy * f; q[0] += ux * f; q[1] += uy * f
            for p in pts:  # nie za tablicą: rozsuwamy w bok i w stronę boiska
                p[1] = max(-4.0, p[1])
        dots = "".join(('<circle cx="%.1f" cy="%.1f" r="5" fill="%s" stroke="#0b0d12" stroke-width="1.2"/>' % (x, y, oc)) if mm else
                       ('<circle cx="%.1f" cy="%.1f" r="4.4" fill="none" stroke="#e6e9ef" stroke-width="1.6"/>' % (x, y))
                       for x, y, mm in pts)
        return ('<div class="dfp"><svg viewBox="-80 -47.5 160 125" role="img" aria-label="%s">'
                '<rect x="-80" y="-47.5" width="160" height="125" fill="#141a26"/>'
                '<g fill="none" stroke="#3b4558" stroke-width="1.6"><rect x="-80" y="-47.5" width="160" height="190" fill="#18202f"/>'
                '<path d="M-40,0 A40,40 0 0 0 40,0" stroke="#566176"/><circle cx="0" cy="0" r="50" stroke-dasharray="3 4" stroke="#4a5568"/>'
                '<path d="M-30,-7.5 H30" stroke="#8b93a3" stroke-width="2.4"/></g>'
                '<circle cx="0" cy="0" r="7.5" fill="none" stroke="#ff8a4c" stroke-width="2"/>%s</svg>'
                '<b>%s</b><span><em style="color:%s">%s</em> %d/%d</span></div>'
                % (e(title), dots, e(title), oc if a and m / float(a) > 0.6 else "#eef1f6", pct(m, a), m, a))
    ro, rf = c["rim_on"], c["rim_off"]
    tiles = [("%d" % round(c["d_on"]), "z nim", "%d" % round(c["d_off"]), "bez niego", "pkt rywali na 100 posiadań")]
    stat = [("%d" % c["blk"], _pl(c["blk"], "blok", "bloki", "bloków")), ("%d" % c["stl"], _pl(c["stl"], "przechwyt", "przechwyty", "przechwytów")),
            ("%d" % c["dreb"], "zb. w obronie"), ("%+d" % c["pm"], "+/-")]
    return ('<div class="blk df" style="--tc:%s"><p class="dfh"><b>%s</b> · %s · %d min · %d pkt</p>'
            '<h5 class="dft">Rywale pod koszem <small>(rzuty z najwyżej 5 stóp)</small></h5><div class="dfg">%s%s</div>'
            '<div class="dfd"><div><b>%s</b><small>z nim</small></div><i>vs</i><div><b>%s</b><small>bez niego</small></div><span>punkty %s na 100 posiadań</span></div>'
            '<div class="dfs">%s</div>'
            '<p class="wpn">ESPN nie zapisuje, kto kogo krył (to dane śledzące NBA.com, do których nasz automat nie ma dostępu), więc '
            'porównujemy, co robili rywale, gdy był na boisku i gdy siedział. Kółka to prawdziwe miejsca rzutów rywali spod kosza '
            '(wypełnione = celne, puste = pudła). Posiadania szacowane z play-by-play (rzuty − zbiórki w ataku + straty + 0,44 × wolne). '
            'Wejścia i zejścia odtworzone z play-by-play, sprawdzone co do punktu z +/- w box score ESPN. Jeden mecz to mała próbka.</p></div>'
            % (tc, e(c["name"]), e(NAMES.get(t, t)), c["min"], c["pts"],
               paint(1, "Z nim na boisku", ro[0], ro[1]), paint(0, "Bez niego", rf[0], rf[1]),
               tiles[0][0], tiles[0][2], e(_pl_gen(NAMES.get(opp, opp))), "".join('<div><b>%s</b><small>%s</small></div>' % (v, e(l)) for v, l in stat)))


def _pl_gen(name):
    """„punkty Celtics” — nazwy drużyn NBA zostają w mianowniku (jak w polskich relacjach)."""
    return name


CITY = {"ATL": "Atlanta", "BOS": "Boston", "BKN": "Brooklyn", "CHA": "Charlotte", "CHI": "Chicago", "CLE": "Cleveland",
        "DAL": "Dallas", "DEN": "Denver", "DET": "Detroit", "GSW": "Golden State", "HOU": "Houston", "IND": "Indiana",
        "LAC": "Los Angeles", "LAL": "Los Angeles", "MEM": "Memphis", "MIA": "Miami", "MIL": "Milwaukee", "MIN": "Minnesota",
        "NOP": "New Orleans", "NYK": "New York", "OKC": "Oklahoma City", "ORL": "Orlando", "PHI": "Philadelphia",
        "PHX": "Phoenix", "POR": "Portland", "SAC": "Sacramento", "SAS": "San Antonio", "TOR": "Toronto", "UTA": "Utah",
        "WAS": "Washington"}


def _darken(c, lim=0.3):
    """Kolor drużyny na pasy i trumnę: ciemny na tyle, żeby biały napis był czytelny (jasne barwy przyciemniamy)."""
    r, g_, b_ = int(c[1:3], 16), int(c[3:5], 16), int(c[5:7], 16)
    k = 1.0
    while lum("#%02x%02x%02x" % (int(r * k), int(g_ * k), int(b_ * k))) > lim and k > 0.2:
        k -= 0.05
    return "#%02x%02x%02x" % (int(r * k), int(g_ * k), int(b_ * k))


ICONIC = {  # 22.12: hale z charakterystycznym parkietem — tylko ogólne cechy (rodzaj drewna, kolory, napisy), bez logo sponsorów
    # Boston: mozaika, zielone pasy, „BOSTON CELTICS” w dolnej części obu linii końcowych, nazwa hali u góry przy linii
    # środkowej, logo główne na środku (sam skrzat z piłką, bez drugiego logo z koniczyną) i 6 Billa Russella (numer zastrzeżony w całej lidze) na pasie pod boiskiem
    "BOS": {"tex": "parquet", "line": "#ffffff", "left": "BOSTON CELTICS", "right": "BOSTON CELTICS", "circle": False,
            "logo_img": "bos_court_logo.png", "lower": True, "band": "#005a36", "hall_at": ((322, 70), (618, 70)), "apron": "6"},
    # Nowy Jork: granatowe pasy i trumny, granatowe linie na jasnym klonie, pomarańczowe znaczniki
    "NYK": {"band": "#1b3a8a", "line": "#1b3a8a", "acc": "#f58426", "left": "NEW YORK KNICKS", "right": "NEW YORK KNICKS", "lower": True,
            "circle": False, "logo": "big"},
    # Portland („Rip City” — potoczna nazwa miasta): pasy przecięte po skosie na czerwone i czarne, czerwone trumny ze skośnymi czarnymi paskami, czerwona linia środkowa
    "POR": {"band": "#0c0c12", "diag": "#c8102e", "lane": "#c8102e", "stripes": "#0c0c12", "line": "#14151a", "mid": "#c8102e",
            "left": "PORTLAND", "right": "TRAIL BLAZERS", "lower": True, "circle": False, "logo": "big",
            "apron": "RIP CITY"},
    # Chicago: czarne pasy, czerwone trumny z czarnymi liniami, małe logo przy liniach za 3, cztery gwiazdy z flagi miasta
    "CHI": {"band": "#0b0b10", "lane": "#ce1141", "lane_line": "#111111", "line": "#111111", "left": "CHICAGO BULLS",
            "right": "CHICAGO BULLS", "lower": True, "circle": False, "logo": "big", "stars": "#ce1141", "hall_color": "#0c2f7a",
            "mini": ((156, 118, 0), (156, 382, 180), (784, 118, 0), (784, 382, 180))},
    # Charlotte: turkusowe pasy i trumny z plastrem miodu, białe linie, „BUZZ CITY” na pasie (potoczna nazwa miasta)
    "CHA": {"band": "#00788c", "lane": "#00788c", "line": "#ffffff", "left": "HORNETS", "right": "HORNETS", "lower": True,
            "circle": False, "logo": "big", "honey": "#2aa9bd", "apron": "BUZZ CITY", "apron_fill": "#1d1160", "txt_stroke": "#1d1160",
            "hall_color": "#111111"},
    # Brooklyn: czarne pasy z białymi kreskami, szara jodełka, przyciemnione trumny, czarne linie, napis zwykłymi literami
    "BKN": {"band": "#0e0b12", "tex": "herringbone", "lane": "#2b2b30", "lane_op": ".45", "lane_line": "#111111", "line": "#111111",
            "left": "Brooklyn Nets", "right": "Brooklyn Nets", "lower": True, "plain": True, "circle": False, "logo": "big",
            "dashes": True, "hall_color": "#0d86cf"},
    # Denver: pas z drewna (przyciemniony), bordowa obwódka, granatowe trumny z żółtymi łukami, „5280” (wysokość w stopach),
    # sylwetka gór na dole, „MILE HIGH BASKETBALL” na pasie
    "DEN": {"band": "#b9874d", "band_op": ".55", "boundary": "#8b2131", "lane": "#0e2240", "lane_line": "#8b2131", "line": "#0e2240",
            "lane_ln2": "#fec524", "txt_fill": "#0e2240", "left": "DENVER", "right": "NUGGETS", "lower": True, "circle": False,
            "logo": "big", "apron": "MILE HIGH BASKETBALL", "apron_fill": "#0e2240", "lane_text": "5280", "skyline": "mountains",
            "arc_tint": "#9b6a33", "hall_color": "#0e2240", "acc": "#0e2240"},
    # Dallas: granatowe pasy, szare drewno, niebieskie linie, rozstrzelone „MAVERICKS”, „MFFL” na pasie, sylwetka miasta na dole
    "DAL": {"band": "#0b1f45", "tex": "graywood", "lane": "#0b1f45", "line": "#1e4fa3", "lane_line": "#1e4fa3", "left": "MAVERICKS",
            "right": "MAVERICKS", "lower": True, "spaced": True, "circle": False, "logo": "big", "apron": "MFFL", "skyline": "city",
            "hall_color": "#56657a"},
    # Cleveland: bordowe pasy i trumny, bordowe linie, złote znaczniki, napisy i łuki w trumnach, „LET EM KNOW.” na pasie
    "CLE": {"band": "#6f1d3b", "lane": "#6f1d3b", "lane_line": "#6f1d3b", "line": "#6f1d3b", "lane_ln2": "#b8925a", "acc": "#b8925a",
            "txt_fill": "#b8925a", "left": "CLEVELAND", "right": "CAVALIERS", "lower": True, "circle": False, "logo": "big",
            "apron": "LET EM KNOW.", "apron_fill": "#b8925a", "hall_color": "#6f1d3b"},
    # Indiana: granatowe pasy i trumny, białe linie, małe logo przy liniach za 3, „BOOM BABY!” na pasie
    "IND": {"band": "#0c2340", "lane": "#0c2340", "line": "#ffffff", "left": "INDIANA PACERS", "right": "INDIANA PACERS", "lower": True,
            "circle": False, "logo": "big", "apron": "BOOM BABY!", "mini": ((150, 385, 0), (790, 118, 0)), "hall_color": "#0c2340"},
    # Houston: czerwone pasy i trumny, białe linie, żółte półkola pod koszem, żółte paski w narożnikach pasów
    "HOU": {"band": "#c4122f", "lane": "#c4122f", "lane_op": "1", "line": "#ffffff", "ra_color": "#fdb927", "left": "HOUSTON", "right": "ROCKETS",
            "lower": True, "circle": False, "logo": "big", "corner": "#fdb927", "mini": ((150, 385, 0), (790, 118, 0)), "hall_color": "#1a1a1a"},
    # Golden State: żółte pasy i trumny, granatowe linie i napisy
    "GSW": {"band": "#ffc72c", "lane": "#ffc72c", "line": "#1d428a", "lane_line": "#1d428a", "lane_ln2": "#1d428a", "acc": "#1d428a",
            "txt_fill": "#1d428a", "left": "GOLDEN STATE WARRIORS", "right": "SAN FRANCISCO", "circle": False, "logo": "big",
            "hall_color": "#1d428a"},
    # Detroit: niebieskie pasy, trumny z drewna z niebieskimi liniami, czerwono-białe łuki na pasach przy linii środkowej
    "DET": {"band": "#0a3a8c", "lane": "#0a3a8c", "lane_op": "0", "lane_line": "#0a3a8c", "line": "#0a3a8c", "lane_ln2": "#0a3a8c",
            "acc": "#0a3a8c", "left": "DETROIT PISTONS", "right": "DETROIT PISTONS", "lower": True, "circle": False, "logo": "big",
            "rings": "#c8102e", "hall_color": "#14161a"},
    # Clippers: granatowe pasy i trumny, białe linie, czerwone łuki rzutów wolnych i znaczniki, współrzędne hali na pasie
    "LAC": {"band": "#0a1a3f", "lane": "#0a1a3f", "lane_op": "1", "line": "#ffffff", "ft_color": "#c8102e", "acc": "#c8102e",
            "left": "LA CLIPPERS", "right": "LA CLIPPERS", "lower": True, "circle": False, "logo": "big",
            "apron": "33.945° N, 118.342° W", "apron_fill": "#c8102e", "hall_color": "#1d6fb8"},
    # Lakers: złote pasy, fioletowe trumny i linie, białe łuki rzutów wolnych i linia środkowa, 17 gwiazdek (tytuły) wokół logo
    "LAL": {"band": "#fdb927", "lane": "#552583", "lane_op": "1", "line": "#552583", "ft_color": "#ffffff", "mid": "#ffffff",
            "txt_fill": "#552583", "left": "LAKERS", "right": "LAKERS", "lower": True, "circle": False, "logo": "big",
            "star_ring": (17, "#552583"), "mini": ((150, 385, 0), (790, 118, 0)), "hall_color": "#0b2a5c"},
    # Minnesota: granatowe pasy, szare trumny z białymi liniami, granatowe linie za 3, zielone choinki, „MINN” na pasie
    "MIN": {"band": "#0c2d74", "lane": "#b5b7bc", "lane_op": "1", "lane_line": "#ffffff", "line": "#0c2d74", "mid": "#ffffff",
            "ft_color": "#ffffff", "acc": "#ffffff", "left": "TIMBERWOLVES", "right": "TIMBERWOLVES", "lower": True, "circle": False,
            "logo": "big", "trees": "#1f8a3b", "apron": "MINN", "hall_color": "#ffffff"},
    # Milwaukee: zielone pasy z kremowym dołem przeciętym po skosie, zielone trumny, białe linie, niebieska obwódka,
    # „FEAR THE DEER” na pasie, nazwa hali dwa razy u góry przy linii środkowej
    "MIL": {"band": "#284e37", "apron_poly": ("-60,190 0,215 0,500 880,500 1000,544 -60,544", "#dcc39b"), "lane": "#284e37",
            "lane_op": "1", "line": "#ffffff", "boundary": "#1d3f8f", "txt_fill": "#284e37", "txt_fill_r": "#ffffff",
            "left": "MILWAUKEE", "right": "MILWAUKEE", "lower": True, "circle": False, "logo": "big", "apron": "FEAR THE DEER",
            "apron_fill": "#284e37", "hall_at": ((322, 70), (618, 70)), "hall_color": "#14121c"},
    # Miami: czarne pasy, pomarańczowo-żółte trumny z czerwonymi pasami przy krawędziach, czarne linie, białe „HEAT”
    "MIA": {"band": "#0b0b0d", "lane": "#f9ac3d", "lane_op": "1", "lane_bands": "#c8102e", "lane_line": "#111111", "line": "#111111",
            "lane_ln2": "#111111", "acc": "#111111", "left": "HEAT", "right": "HEAT", "lower": True, "circle": False, "logo": "big",
            "hall_color": "#111111"},
    # Memphis: bez kolorowych pasów (drewno do samej krawędzi), granatowa obwódka i linie, niebieskie trumny,
    # „MEMPHIS” / „GRIZZLIES”, wzór z kresek na dolnym pasie
    "MEM": {"band": "#000000", "band_op": "0", "boundary": "#12173f", "lane": "#5d76a9", "lane_op": "1", "lane_line": "#12173f",
            "line": "#12173f", "lane_ln2": "#12173f", "acc": "#12173f", "txt_fill": "#12173f", "left": "MEMPHIS", "right": "GRIZZLIES",
            "lower": True, "look": ('font-weight="800" style="font-stretch:88%" font-size="50"', 200, "AndGlyphs"), "circle": False,
            "logo": "big", "memph": ("#5d76a9", "#12173f"), "hall_color": "#111111", "tex": "vplank"},
    # Oklahoma City: niebieskie pasy i trumny, białe linie, cienki rozstrzelony napis „OKLAHOMA CITY THUNDER”,
    # nazwa hali dwukolorowa (pierwsze słowo zielone, drugie czarne)
    "OKC": {"band": "#0b5ca8", "lane": "#0b5ca8", "lane_op": "1", "line": "#ffffff", "left": "OKLAHOMA CITY THUNDER",
            "right": "OKLAHOMA CITY THUNDER", "lower": True, "look": ('font-weight="700" style="font-stretch:62%" font-size="27"', 288, ""),
            "circle": False, "logo": "big", "hall_colors": ("#13803c", "#111111")},
    # Nowy Orlean: granatowe pasy (dół ciemniejszy), trumny z drewna z granatowymi liniami, czerwona obwódka,
    # jasne lilie na drewnie, trzy złote lilie na pasie, białe „PELICANS”, czerwona nazwa hali
    "NOP": {"band": "#0c2a5c", "apron_poly": ("-60,330 0,330 0,500 940,500 940,330 1000,330 1000,544 -60,544", "#1b2235"),
            "lane": "#0c2a5c", "lane_op": "0", "lane_line": "#0c2340", "line": "#0c2340", "lane_ln2": "#0c2340", "acc": "#0c2340",
            "boundary": "#c8102e", "left": "PELICANS", "right": "PELICANS", "lower": True, "circle": False, "logo": "big",
            "fleur": "#b4975a", "hall_color": "#c8102e", "hall_cut": 2},
    # Filadelfia: granatowe pasy i trumny, białe linie, czerwona obwódka i znaczniki, dwa kręgi 13 gwiazd na drewnie,
    # pochyłe „Philadelphia” po bokach i „Brotherly Love” na pasie, fioletowa nazwa hali; logo z ESPN jest w wersji na ciemne
    # tło (biała szóstka i gwiazdy), więc na jasne drewno biel przemalowana na granat (src/phi_court_logo.png)
    "PHI": {"band": "#0b2c78", "lane": "#0b2c78", "lane_op": "1", "line": "#ffffff", "boundary": "#c8102e", "acc": "#c8102e",
            "left": "Philadelphia", "right": "Philadelphia", "lower": True, "skew": -14,
            "look": ('font-weight="700" style="font-stretch:100%" font-size="50"', 270, "AndGlyphs"), "circle": False, "logo": "big",
            "star_rings": ((113, 403, 26, 13, "#0b2c78", 6.5), (829, 97, 26, 13, "#0b2c78", 6.5)), "apron": "Brotherly Love",
            "apron_look": 'font-weight="700" style="font-stretch:100%" font-size="36"', "hall_color": "#4a2a7a", "hall_cut": 2, "logo_img": "phi_court_logo.png"},
    # Orlando: niebieskie pasy i trumny, plecionka z jasnego klonu, czarne linie, biała linia środkowa, pochyłe „ORLANDO MAGIC”
    "ORL": {"band": "#1d4396", "tex": "weave", "lane": "#1d4396", "lane_op": "1", "lane_line": "#1d4396", "line": "#14161c",
            "lane_ln2": "#14161c", "acc": "#14161c", "boundary": "#14161c", "mid": "#ffffff", "left": "ORLANDO MAGIC",
            "right": "ORLANDO MAGIC", "lower": True, "skew": -12,
            "look": ('font-weight="900" style="font-stretch:75%" font-size="50"', 288, "AndGlyphs"), "circle": False, "logo": "big",
            "hall_color": "#14161c"},
    # Toronto: czerwone pasy, trumny z drewna z czarną obwódką, ciemniejsze drewno w polu za 3, jasne liście klonu,
    # czerwone linie, rozstrzelone „RAPTORS”, „WE THE NORTH” i współrzędne hali na pasie; logo z ESPN (białe, na ciemne
    # tło) przemalowane na czerwono (src/tor_court_logo.png)
    "TOR": {"band": "#c8102e", "lane": "#c8102e", "lane_op": "0", "lane_line": "#14161c", "line": "#c8102e", "mid": "#c8102e",
            "lane_ln2": "#c8102e", "acc": "#c8102e", "boundary": "#14161c", "arc_tint": "#8a5a22", "tint_op": ".3", "tint_lane": True,
            "leaves": "#ecd3a4", "left": "RAPTORS", "right": "RAPTORS", "lower": True, "spaced": True, "circle": False, "logo": "big",
            "apron": "WE THE NORTH", "apron_small": ("43.6435° N", 880), "hall_color": "#c8102e", "logo_img": "tor_court_logo.png"},
    # San Antonio: prawie czarne pasy i trumny, białe łuki w trumnach, czarne linie, białe „SPURS” z małym „SAN ANTONIO” obok
    "SAS": {"band": "#120b18", "lane": "#120b18", "lane_op": "1", "lane_line": "#ffffff", "line": "#14161c", "ft_color": "#ffffff",
            "left": "SPURS", "right": "SPURS", "lower": True, "side_sub": ("SAN ANTONIO", 200),
            "look": ('font-weight="900" style="font-stretch:125%" font-size="44"', 200, "AndGlyphs"), "circle": False, "logo": "big",
            "hall_color": "#14161c", "hall_cut": 2},
    # Sacramento: czarne pasy, fioletowe trumny z czarnym półkolem, białe linie, „SACRAMENTO” i „SACRAMENTO PROUD”;
    # na środku napis „Kings” (plik od użytkownika, src/sac_court_logo.png: czarny z fioletową obwódką)
    "SAC": {"band": "#1e1c1f", "lane": "#33106e", "lane_op": "1", "ft_fill": "#1e1c1f", "line": "#ffffff", "left": "SACRAMENTO",
            "right": "SACRAMENTO", "lower": True, "look": ('font-weight="700" style="font-stretch:75%" font-size="46"', 288, "AndGlyphs"),
            "circle": False, "logo": "big", "apron": "SACRAMENTO PROUD", "apron_look": 'font-weight="800" style="font-stretch:75%" font-size="38"',
            "hall_colors": ("#c99700", "#111111"), "hall_cut": 2, "logo_img": "sac_court_logo.png", "logo_h": 105},
    # Phoenix: prawie czarne pasy z fioletowymi „pikselami”, ciemnofioletowe trumny z pomarańczową obwódką i łukami,
    # pomarańczowa obwódka boiska, czarne linie, białe pochyłe „SUNS” z małym „PHOENIX” obok
    "PHX": {"band": "#150a1c", "pixels": ("#150a1c", "#3d2470"), "lane": "#1c1046", "lane_op": "1", "lane_line": "#e56020",
            "line": "#14161c", "ft_color": "#e56020", "lane_ln2": "#e56020", "ra_color": "#ffffff", "acc": "#e56020",
            "boundary": "#e56020", "left": "SUNS", "right": "SUNS", "lower": True, "skew": -12, "side_sub": ("PHOENIX", 150),
            "look": ('font-weight="900" style="font-stretch:100%" font-size="48"', 150, "AndGlyphs"), "circle": False, "logo": "big",
            "hall_color": "#1a1a22"},
    # Waszyngton: granatowe pasy i trumny, białe linie, szare przerywane łuki, duże „district” z małym „OF COLUMBIA” obok,
    # dwa małe „wizards” na drewnie, granatowa nazwa hali
    "WAS": {"band": "#0b1a40", "lane": "#0b1a40", "lane_op": "1", "line": "#ffffff", "lane_ln2": "#9aa0aa", "left": "district",
            "right": "district", "lower": True, "side_sub": ("OF COLUMBIA", 200),
            "look": ('font-weight="900" style="font-stretch:100%" font-size="46"', 200, "AndGlyphs"), "circle": False, "logo": "big",
            "court_words": (("wizards", 92, 400, "#0b1a40", 26, -10), ("wizards", 848, 100, "#0b1a40", 26, -10)),
            "hall_color": "#0b2a6b", "hall_cut": 2},
    # Utah: fioletowe pasy i trumny z jaśniejszymi skośnymi promieniami, ciemniejsze drewno nad sylwetką gór, czarne linie
    # za 3, jasnoniebieskie łuki i obwódka, białe „UTAH JAZZ”, „UTAH” na pasie; logo z ESPN (białe) przemalowane na fiolet
    "UTA": {"band": "#2a0a5e", "lane": "#3a1173", "lane_op": "1", "lane_line": "#7ea6e0", "line": "#14161c", "ft_color": "#7ea6e0",
            "lane_ln2": "#7ea6e0", "boundary": "#7ea6e0", "mid": "#ffffff",
            "beams": (("-60,330 -60,544 150,544", "#a58fd0", ".55"), ("-60,180 -60,330 150,544 300,544", "#7a5cb5", ".55"),
                      ("-60,20 -60,180 300,544 450,544", "#5b3a99", ".6"), ("1000,330 1000,544 790,544", "#a58fd0", ".55"),
                      ("1000,180 1000,330 790,544 640,544", "#7a5cb5", ".55"), ("1000,20 1000,180 640,544 490,544", "#5b3a99", ".6"),
                      ("470,-64 400,-64 330,0 610,0 540,-64", "#a58fd0", ".55"), ("400,-64 300,-64 250,0 330,0", "#5b3a99", ".6"),
                      ("540,-64 640,-64 690,0 610,0", "#5b3a99", ".6"),
                      ("0,170 0,330 160,330", "#a58fd0", ".5"), ("0,170 70,170 190,290 190,330 160,330", "#7a5cb5", ".5"),
                      ("940,170 940,330 780,330", "#a58fd0", ".5"), ("940,170 870,170 750,290 750,330 780,330", "#7a5cb5", ".5")),
            "peaks": ("940,170 880,215 840,180 770,240 720,205 640,140 590,190 540,150 470,75 410,140 360,110 300,190 250,150 200,215 120,170 60,215 0,170",
                      "#8a5a22", ".2"),
            "left": "UTAH JAZZ", "right": "UTAH JAZZ", "lower": True, "circle": False, "logo": "big", "apron": "UTAH",
            "hall_color": "#14234f", "hall_one": True, "logo_img": "uta_court_logo.png"},
    # Atlanta: prawie czarne pasy, czerwone trumny, białe linie, żółte „HAWKS”, „TRUE TO ATLANTA” na pasie,
    # nazwa hali dwa razy u góry (pierwsza linijka czerwona, druga czarna)
    "ATL": {"band": "#0c0c1a", "lane": "#c8102e", "lane_op": "1", "line": "#ffffff", "txt_fill": "#fdb927", "left": "HAWKS",
            "right": "HAWKS", "lower": True, "look": ('font-weight="900" style="font-stretch:110%" font-size="54"', 200, "AndGlyphs"),
            "circle": False, "logo": "big", "apron": "TRUE TO ATLANTA", "apron_fill": "#fdb927",
            "apron_look": 'font-weight="800" style="font-stretch:100%" font-size="20" letter-spacing="9"',
            "hall_at": ((322, 70), (618, 70)), "hall_colors": ("#c8102e", "#111111"), "hall_cut": 2},
}


def mb_mark(x, y, h, uid="m", font='font-family="MBCourt,Figtree,sans-serif"'):
    """Znak MorningBall (własny, w miejscu logo ligi): zaokrąglony pionowy prostokąt dzielony po skosie
    na niebieski i czerwony, biała piłka i napis Morning / Ball. (x, y) = lewy górny róg, h = wysokość."""
    k = h / 115.0
    return ('<g transform="translate(%.1f,%.1f) scale(%.4f)"><clipPath id="mbc%s"><rect x="2" y="2" width="56" height="111" rx="10"/></clipPath>'
            '<g clip-path="url(#mbc%s)"><rect width="60" height="115" fill="#1d428a"/><polygon points="0,0 60,0 60,115" fill="#c8102e"/></g>'
            '<rect x="2" y="2" width="56" height="111" rx="10" fill="none" stroke="#fff" stroke-width="3"/>'
            '<circle cx="30" cy="44" r="15" fill="#fff"/><path d="M15,44 H45 M30,29 V59 M19,34 Q30,44 19,54 M41,34 Q30,44 41,54" '
            'stroke="#c8102e" stroke-width="1.6" fill="none"/>'
            '<g fill="#fff" %s font-weight="900" text-anchor="middle" style="font-stretch:75%%">'
            '<text x="30" y="83" font-size="15" textLength="44" lengthAdjust="spacingAndGlyphs">MORNING</text>'
            '<text x="30" y="101" font-size="17" textLength="34" lengthAdjust="spacingAndGlyphs">BALL</text></g></g>'
            % (x, y, k, uid, uid, font))


# zwykła hala każdej drużyny (nazwy jak w ESPN); gdy mecz jest gdzie indziej (np. Puchar NBA, mecze za granicą),
# parkiet nie udaje hali gospodarzy — ogólny wzór w ich barwach z prawdziwą nazwą miejsca
HOME_ARENA = {"ATL": "State Farm Arena", "BOS": "TD Garden", "BKN": "Barclays Center", "CHA": "Spectrum Center", "CHI": "United Center",
              "CLE": "Rocket Arena", "DAL": "American Airlines Center", "DEN": "Ball Arena", "DET": "Little Caesars Arena",
              "GSW": "Chase Center", "HOU": "Toyota Center", "IND": "Gainbridge Fieldhouse", "LAC": "Intuit Dome",
              "LAL": "Crypto.com Arena", "MEM": "FedExForum", "MIA": "Kaseya Center", "MIL": "Fiserv Forum", "MIN": "Target Center",
              "NOP": "Smoothie King Center", "NYK": "Madison Square Garden", "OKC": "Paycom Center", "ORL": "Kia Center",
              "PHI": "Xfinity Mobile Arena", "PHX": "Mortgage Matchup Center", "POR": "Moda Center", "SAC": "Golden 1 Center",
              "SAS": "Frost Bank Center", "TOR": "Scotiabank Arena", "UTA": "Delta Center", "WAS": "Capital One Arena"}


def home_hall(home, arena):
    """Czy mecz jest w zwykłej hali gospodarzy (brak nazwy hali = tak)."""
    n_ = lambda a: re.sub(r"\s*\([^)]*\)", "", a or "").strip().lower()
    return not arena or home not in HOME_ARENA or n_(arena) == n_(HOME_ARENA[home])


def floor_tex(home, arena=""):
    st = ICONIC.get(home, {}) if home_hall(home, arena) else {}
    return st["tex"] if st.get("tex") and os.path.exists(os.path.join(HERE, st["tex"] + ".jpg")) else "wood"


def uniq_ids(svg, suf):
    """Własne id w kopii wzoru (ta sama hala bywa na stronie kilka razy: tablica ⏱️ i mapy rzutów)."""
    ids = set(re.findall(r'id="([^"]+)"', svg))
    for i_ in sorted(ids, key=len, reverse=True):
        svg = svg.replace('id="%s"' % i_, 'id="%s%s"' % (i_, suf)).replace("url(#%s)" % i_, "url(#%s%s)" % (i_, suf))
    return svg


def hall_svg(st, arena, at):
    """Nazwa hali z ESPN zwykłym tekstem, szeroka gruba czcionka (bez logo sponsora — tego nie podrabiamy), w kolorze
    zbliżonym do napisu w hali; dłuższe nazwy w dwóch–trzech linijkach, szerokość ≤ 175 (nie wchodzi na linię za 3)."""
    arena = re.sub(r"\s*\([^)]*\)", "", arena or "").strip()
    if not arena:
        return ""
    an = arena.upper()
    ws = an.split()
    if len(an) > 11 and len(ws) > 1 and not st.get("hall_one"):
        cut = st.get("hall_cut") or min(range(1, len(ws)), key=lambda k: abs(len(" ".join(ws[:k])) - len(" ".join(ws[k:]))))
        lines = [" ".join(ws[:cut]), " ".join(ws[cut:])]
        if max(len(l_) for l_ in lines) > 12 and len(ws) >= 3 and not st.get("hall_cut"):  # np. AMERICAN / AIRLINES / CENTER
            lines = ws if len(ws) == 3 else [" ".join(ws[:-2]), ws[-2], ws[-1]]
    else:
        lines = [an]
    fs_ = min(27.0, min(175.0 / (len(l_) * 0.8) for l_ in lines))  # jedna wielkość dla wszystkich linijek
    out, FONT = "", 'font-family="MBCourt,Figtree,sans-serif"'
    for x_, z_ in at:
        for k, l_ in enumerate(lines):  # szerokość wymuszona (textLength)
            hc = st["hall_colors"][min(k, len(st["hall_colors"]) - 1)] if st.get("hall_colors") else st.get("hall_color", "#101215")
            out += ('<text x="%d" y="%.1f" fill="%s" %s font-weight="800" style="font-stretch:125%%" font-size="%.1f" '
                    'text-anchor="middle" dominant-baseline="central" textLength="%.1f" lengthAdjust="spacingAndGlyphs">%s</text>'
                    % (x_, z_ + (k - (len(lines) - 1) / 2) * (fs_ + 4), hc, FONT, fs_, min(175.0, len(l_) * fs_ * 0.8), e(l_)))
    return out


MAP_VB = "-294 -112.5 588 533"  # mapa rzutów: od pasa za linią końcową do linii środkowej (y = 417,5)


def map_court(g, k):
    """🎯 Boisko mapy rzutów = ta sama hala co w ⏱️ i 🎬: połowa parkietu gospodarzy do linii środkowej (lewy kosz,
    obrócony o 90°: linia końcowa u góry, pas z napisem drużyny za nią, na dole linia środkowa z połową logo). Logo,
    małe logo i nazwa hali leżą na parkiecie, obrócone o 180° względem tablicy końcówki. Obręcz w (0,0) jak
    w danych rzutów. Drewno i logo ze wspólnych wzorów #mbtx-* / #mblg-* (with_wood). Zwraca viewBox i treść."""
    h_ = g["home"]["t"]
    ar = g.get("arena", "")
    st = ICONIC.get(h_, {}) if home_hall(h_, ar) else {}
    inner = '<rect x="-60" y="-64" width="1060" height="608" fill="url(#mbtx-%s)"/>' % floor_tex(h_, ar) + floor_svg(h_, ar, "map")
    # nazwa hali tylko tam, gdzie mieści się cała (druga, po drugiej stronie linii środkowej, byłaby ucięta)
    # obrócona o 180° (decyzja użytkownika 22.12: lepsza równowaga mapy), w tym samym miejscu
    inner += "".join('<g transform="rotate(180 %d %d)">%s</g>' % (p_[0], p_[1], hall_svg(st, ar, [p_]))
                     for p_ in st.get("hall_at", ((330, 72), (610, 428))) if p_[0] <= 420)
    if h_ in LOGO:  # logo na środku i małe logo — w układzie parkietu, jak na tablicy ⏱️
        if st.get("logo_img"):
            from PIL import Image
            w0, h0 = Image.open(os.path.join(HERE, st["logo_img"])).size
            lh = float(st.get("logo_h", 178))
            lw = lh * w0 / h0
        else:
            lw = lh = 190.8 if st.get("logo") == "big" else 111.3
        inner += ('<use href="#mblg-%s" x="%.1f" y="%.1f" width="%.1f" height="%.1f" transform="rotate(180 470 250)"/>'
                  % (h_, 470 - lw / 2, 250 - lh / 2, lw, lh))  # obrócone o 180°, jak nazwa hali
        for mx, mz, mr in st.get("mini", ()):
            if mx <= 560:
                inner += ('<use href="#mblg-%s" x="%.1f" y="%.1f" width="63.6" height="63.6" transform="rotate(%d %d %d)"/>'
                          % (h_, mx - 31.8, mz - 31.8, mr + 180, mx, mz))
    body = '<g transform="matrix(0,1,-1,0,250,-52.5)">%s</g>' % uniq_ids(inner, "m%d" % k)
    body += '<circle cx="0" cy="0" r="7.5" fill="none" stroke="#ff7a3d" stroke-width="2.5" opacity="0"/>'  # punkt odniesienia dla shot.js
    return MAP_VB, body


def floor_svg(home, arena="", part="full", hoops=True):
    """Własny wzór parkietu w barwach gospodarzy (całe boisko poziomo, 1/10 stopy): jasny klon, trumny i pasy za liniami
    końcowymi w kolorze drużyny, na pasach miasto i nazwa, w kole środkowym logo (to samo co w nagłówku strony).
    Bez logotypów sponsorów, ligi i hali."""
    arena = re.sub(r"\s*\([^)]*\)", "", arena or "").strip()  # ESPN: „Toyota Center (Houston)” → bez dopisku w nawiasie
    import math
    c1, c2 = C.get(home, ("#1d428a", "#ffffff"))[:2]
    B = ICONIC.get(home, {}).get("band") or _darken(c1 if lum(c1) < 0.75 else c2)
    T = "#ffffff"
    st = ICONIC.get(home, {}) if home_hall(home, arena) else {}
    if not st:
        B = _darken(c1 if lum(c1) < 0.75 else c2)
    ln = st.get("line", "#24262c")

    def arc3(rx, sgn):  # linia za 3: proste w narożnikach + łuk r = 23,75 stopy wokół obręczy
        a = math.asin(220 / 237.5)
        pts = ["%.1f,%.1f" % (rx + sgn * 237.5 * math.cos(-a + 2 * a * k / 40), 250 + 237.5 * math.sin(-a + 2 * a * k / 40)) for k in range(41)]
        x0 = rx - sgn * 52.5
        return '<polyline points="%.1f,30 %s %.1f,470" fill="none" stroke="%s" stroke-width="3"/>' % (x0, " ".join(pts), x0, ln)

    def end(sgn):  # jeden kosz: sgn = +1 lewy (od X=0), -1 prawy (od X=940)
        x0 = 0 if sgn > 0 else 940
        rx = x0 + sgn * 52.5
        fx = x0 + sgn * 190
        LC = st.get("lane", B)
        lane = '<rect x="%.1f" y="170" width="190" height="160" fill="%s" fill-opacity="%s" stroke="%s" stroke-width="3"/>' % (min(x0, fx), LC, st.get("lane_op", ".92"), st.get("lane_line", T if not st.get("stripes") else "#14151a"))
        if st.get("honey"):
            lane += '<rect x="%.1f" y="170" width="190" height="160" fill="url(#hc%s)"/>' % (min(x0, fx), home)
        if st.get("stripes"):  # skośne paski przy koszu (od linii końcowej w głąb trumny)
            cid = "lc%d%s" % (sgn, home)
            lane += '<clipPath id="%s"><rect x="%.1f" y="170" width="190" height="160"/></clipPath><g clip-path="url(#%s)">' % (cid, min(x0, fx), cid)
            for k in range(5):
                o_ = 20 + k * 22
                pts_ = [(x0 + sgn * (o_), 330), (x0 + sgn * (o_ + 12), 330), (x0 + sgn * (o_ + 12 + 160), 170), (x0 + sgn * (o_ + 160), 170)]
                lane += '<polygon points="%s" fill="%s"/>' % (" ".join("%.1f,%.1f" % p for p in pts_), st["stripes"])
            lane += '</g>'
        if st.get("lane_bands"):  # pasy w drugim kolorze wzdłuż dłuższych boków trumny (Miami)
            lane += "".join('<rect x="%.1f" y="%d" width="190" height="14" fill="%s" stroke="%s" stroke-width="3"/>' % (min(x0, fx), z_, st["lane_bands"], st.get("lane_line", T)) for z_ in (170, 316))
        ftc = ('<path d="M%.1f,190 A60,60 0 0 %d %.1f,310" fill="none" stroke="%s" stroke-width="3"/>' % (fx, 1 if sgn > 0 else 0, fx, st.get("ft_color", ln))
               + '<path d="M%.1f,190 A60,60 0 0 %d %.1f,310" fill="none" stroke="%s" stroke-width="3" stroke-dasharray="11 10"/>' % (fx, 0 if sgn > 0 else 1, fx, st.get("lane_ln2", T)))
        ra = '<path d="M%.1f,210 A40,40 0 0 %d %.1f,290" fill="none" stroke="%s" stroke-width="3"/>' % (rx, 1 if sgn > 0 else 0, rx, st.get("ra_color", st.get("lane_ln2", T)))
        if st.get("lane_text"):  # np. „5280” w trumnie (Denver), półprzezroczyste
            ra += ('<text x="0" y="0" transform="translate(%.1f,250) rotate(%d)" fill="#ffffff" fill-opacity=".18" font-family="MBCourt,Figtree,sans-serif" '
                   'font-weight="900" style="font-stretch:80%%" font-size="34" text-anchor="middle" dominant-baseline="central">%s</text>'
                   % (x0 + sgn * 165, 90 if sgn > 0 else -90, e(st["lane_text"])))
        AC = st.get("acc", T)
        hashes = "".join('<path d="M%.1f,%d v%d" stroke="%s" stroke-width="3"/>' % (x0 + sgn * d, z, h_, AC) for d in (110, 140) for z, h_ in ((162, 8), (330, 8)))
        hashes += "".join('<rect x="%.1f" y="%d" width="10" height="9" fill="%s"/>' % (x0 + sgn * 70 - (10 if sgn < 0 else 0), z, AC) for z in (161, 330))  # bloki przy trumnie
        hashes += "".join('<path d="M%.1f,%d H%.1f" stroke="%s" stroke-opacity=".7" stroke-width="2.5"/>' % (x0 - sgn * 60, z, x0 - sgn * 50, AC)
                          for z in (40, 150, 350, 460))  # linie stref ławek na pasie
        bb = '<path d="M%.1f,220 V280" stroke="%s" stroke-width="5"/>' % (x0 + sgn * 40, "#24262c") if hoops else ""
        rim = '<circle cx="%.1f" cy="250" r="7.5" fill="none" stroke="#f26b21" stroke-width="3.5"/>' % rx if hoops else ""  # w 3D kosz stoi nad parkietem
        if st.get("beams"):  # promienie także w trumnie (nad jej kolorem, pod liniami)
            cid = "lb%d%s" % (sgn, home)
            lane += '<clipPath id="%s"><rect x="%.1f" y="170" width="190" height="160"/></clipPath><g clip-path="url(#%s)">' % (cid, min(x0, fx), cid)
            lane += "".join('<polygon points="%s" fill="%s" fill-opacity="%s"/>' % b_ for b_ in st["beams"]) + '</g>'
        if st.get("ft_fill"):  # półkole w trumnie (od strony kosza) wypełnione kolorem (Sacramento)
            lane += '<path d="M%.1f,190 A60,60 0 0 %d %.1f,310 Z" fill="%s"/>' % (fx, 0 if sgn > 0 else 1, fx, st["ft_fill"])
        return lane + ftc + ra + hashes + arc3(rx, sgn) + bb + rim
    city, nick = st.get("left") or CITY.get(home, home).upper(), st.get("right") or NAMES.get(home, home).upper()
    FONT = 'font-family="MBCourt,Figtree,sans-serif"'

    def txt(s, x, rot):  # napis na pasie za linią końcową: wąska, gruba czcionka (Archivo, SIL OFL)
        if st.get("lower"):  # jak w Bostonie: tylko w dolnej części linii końcowej
            z0, anchor = (494, "start") if rot < 0 else (206, "start")
            look = 'font-weight="700" style="font-stretch:100%"' if st.get("plain") else (
                'font-weight="800" style="font-stretch:100%" font-size="40"' if st.get("spaced") else 'font-weight="900" style="font-stretch:62%"')
            strk = (' stroke="%s" stroke-width="5" paint-order="stroke"' % st["txt_stroke"]) if st.get("txt_stroke") else ""
            ln_ = 288 if len(s) > 9 else 200
            if st.get("spaced"):
                ln_ = 288
            fsz, adj = "" if st.get("spaced") else 'font-size="54" ', "" if st.get("spaced") else "AndGlyphs"
            if st.get("look"):  # własny krój: (atrybuty z font-size, długość napisu, „AndGlyphs” albo „”)
                look, ln_, adj = st["look"]
                fsz = ""
            return ('<text x="0" y="0" transform="translate(%.1f,%d) rotate(%d)%s" fill="%s" %s %s%s %s'
                    'text-anchor="%s" dominant-baseline="central" textLength="%d" lengthAdjust="spacing%s">%s</text>'
                    % (x, z0, rot, (" skewX(%d)" % st["skew"]) if st.get("skew") else "", st.get("txt_fill_r", st.get("txt_fill", T)) if rot > 0 else st.get("txt_fill", T), FONT, look, strk, fsz, anchor, ln_, adj, e(s)))
        return ('<text x="0" y="0" transform="translate(%.1f,250) rotate(%d)" fill="%s" %s font-weight="900" style="font-stretch:75%%" '
                'font-size="48" text-anchor="middle" dominant-baseline="central" letter-spacing="3"%s>%s</text>'
                % (x, rot, st.get("txt_fill", T), FONT, (' textLength="460" lengthAdjust="spacingAndGlyphs"' if len(s) * 48 * 0.55 > 460 else ""), e(s)))
    def side_texts():
        if not st.get("side_sub"):
            return txt(city, -30, -90) + txt(nick, 970, 90)
        sub, sub_len = st["side_sub"]
        out = txt(city, -22, -90) + txt(nick, 962, 90)
        sk = (" skewX(%d)" % st["skew"]) if st.get("skew") else ""
        for x_, z_, rot_ in ((-52, 494, -90), (992, 206, 90)):  # mały napis od zewnątrz, od tego samego miejsca co duży
            out += ('<text x="0" y="0" transform="translate(%d,%d) rotate(%d)%s" fill="%s" %s font-weight="700" style="font-stretch:100%%" font-size="14" '
                    'text-anchor="start" dominant-baseline="central" textLength="%d" lengthAdjust="spacing">%s</text>'
                    % (x_, z_, rot_, sk, st.get("txt_fill", T), FONT, sub_len, e(sub)))
        return out
    hall = hall_svg(st, arena, st.get("hall_at", ((330, 72), (610, 428)))) if part == "full" else ""
    extra = ""
    if st.get("apron") and part == "full":  # napis na pasie pod boiskiem (Boston: 6); na mapie rzutów byłby ucięty
        extra += ('<text x="0" y="0" transform="translate(470,523)%s" fill="%s" %s %s text-anchor="middle" '
                  'dominant-baseline="central"%s>%s</text>' % ((" skewX(%d)" % st["skew"]) if st.get("skew") else "", st.get("apron_fill", "#fff"), FONT,
                                                              st.get("apron_look", 'font-weight="900" style="font-stretch:80%" font-size="40"'),
                                                              ' textLength="400" lengthAdjust="spacingAndGlyphs"' if len(st["apron"]) > 12 else "", e(st["apron"])))
    if st.get("stars"):  # sześcioramienne gwiazdy (flaga Chicago) na pasie pod boiskiem
        for cx_ in (395, 445, 495, 545):
            pts_ = []
            for k in range(12):
                rr = 20 if k % 2 == 0 else 9
                a_ = math.pi / 6 * k - math.pi / 2
                pts_.append("%.1f,%.1f" % (cx_ + rr * math.cos(a_), 523 + rr * math.sin(a_)))
            extra += '<polygon points="%s" fill="%s"/>' % (" ".join(pts_), st["stars"])
    def star5(cx_, cz_, ro, col):  # pięcioramienna gwiazdka
        pts_ = []
        for q_ in range(10):
            rr = ro if q_ % 2 == 0 else ro * 0.42
            a_ = math.pi / 5 * q_ - math.pi / 2
            pts_.append("%.1f,%.1f" % (cx_ + rr * math.cos(a_), cz_ + rr * math.sin(a_)))
        return '<polygon points="%s" fill="%s"/>' % (" ".join(pts_), col)
    for cx0, cz0, R0, n_, col_, ro_ in st.get("star_rings", ()):  # małe kręgi gwiazdek na drewnie (Filadelfia: 13 gwiazd)
        extra += "".join(star5(cx0 + R0 * math.cos(-math.pi / 2 + 2 * math.pi * k / n_), cz0 + R0 * math.sin(-math.pi / 2 + 2 * math.pi * k / n_), ro_, col_)
                         for k in range(n_))
    if st.get("star_ring"):  # gwiazdki wokół logo (np. 17 tytułów Lakers)
        n_, sc_ = st["star_ring"]
        for k in range(n_):
            a0_ = -math.pi / 2 + (2 * math.pi) * (k + 0.5) / n_
            cx_, cz_ = 470 + 112 * math.cos(a0_), 250 + 112 * math.sin(a0_)
            pts_ = []
            for q_ in range(10):
                rr = 9 if q_ % 2 == 0 else 3.8
                a_ = math.pi / 5 * q_ - math.pi / 2
                pts_.append("%.1f,%.1f" % (cx_ + rr * math.cos(a_), cz_ + rr * math.sin(a_)))
            extra += '<polygon points="%s" fill="%s"/>' % (" ".join(pts_), sc_)
    def fleur(x_, z_, k_, col, op="1"):  # lilia (fleur-de-lis), rysowana od zera; k_ = skala (1 = ok. 40 jednostek)
        return ('<g transform="translate(%.1f,%.1f) scale(%.2f)" fill="%s" fill-opacity="%s">'
                '<path d="M0,-20 C7,-12 8,-2 0,6 C-8,-2 -7,-12 0,-20Z"/>'
                '<path d="M-3,5 C-6,-4 -14,-9 -19,-4 C-23,1 -19,8 -13,7 C-15,3 -12,0 -9,2 C-7,4 -6,6 -5,8Z"/>'
                '<path d="M3,5 C6,-4 14,-9 19,-4 C23,1 19,8 13,7 C15,3 12,0 9,2 C7,4 6,6 5,8Z"/>'
                '<rect x="-10" y="7" width="20" height="4" rx="1"/><path d="M-3,11 H3 L6,20 L0,15 L-6,20Z"/></g>' % (x_, z_, k_, col, op))
    if st.get("fleur"):  # Nowy Orlean: trzy złote lilie na dolnym pasie i cztery duże, jasne na drewnie
        fc_ = st["fleur"]
        extra += fleur(440, 520, 0.6, fc_) + fleur(500, 520, 0.6, fc_) + fleur(470, 530, 0.6, fc_)
        extra += "".join(fleur(x_, z_, 1.9, "#b07a45", ".22") for x_ in (100, 840) for z_ in (110, 395))
    if st.get("leaves"):  # jasne liście klonu w narożnikach pola za 3 (Toronto) — ogólny kształt liścia, rysowany od zera
        leaf = ("0,-50 8,-35 17,-38 13,-15 30,-30 34,-22 48,-25 42,-8 50,-2 28,14 32,24 4,20 4,45 -4,45 -4,20 -32,24 -28,14 "
                "-50,-2 -42,-8 -48,-25 -34,-22 -30,-30 -13,-15 -17,-38 -8,-35")
        for x_, z_, r_, k_ in ((62, 432, -18, 0.95), (100, 455, 25, 0.6), (878, 68, 162, 0.95), (840, 45, 205, 0.6)):
            extra += '<polygon transform="translate(%d,%d) rotate(%d) scale(%.2f)" points="%s" fill="%s" fill-opacity=".8"/>' % (x_, z_, r_, k_, leaf, st["leaves"])
    for t_, x_, z_, col_, fs_, sk_ in st.get("court_words", ()):  # małe napisy na drewnie (zwykły tekst)
        extra += ('<text x="0" y="0" transform="translate(%d,%d) skewX(%d)" fill="%s" %s font-weight="900" style="font-stretch:100%%" font-size="%d" '
                  'text-anchor="middle" dominant-baseline="central">%s</text>' % (x_, z_, sk_, col_, FONT, fs_, e(t_)))
    if st.get("apron_small") and part == "full":  # mały napis na dolnym pasie (np. współrzędne hali)
        t_, x_ = st["apron_small"]
        extra += ('<text x="%d" y="523" fill="%s" %s font-weight="800" style="font-stretch:100%%" font-size="15" text-anchor="middle" '
                  'dominant-baseline="central">%s</text>' % (x_, st.get("apron_fill", "#fff"), FONT, e(t_)))
    def tree(x_, z_, rot_, col):  # choinka z trzech trójkątów (Minnesota)
        return ('<g transform="translate(%.1f,%.1f) rotate(%d)" fill="%s"><polygon points="0,-13 -8,-2 8,-2"/><polygon points="0,-7 -10,6 10,6"/>'
                '<polygon points="0,0 -12,14 12,14"/></g>' % (x_, z_, rot_, col))
    if st.get("trees"):  # trzy choinki na pasach za liniami końcowymi (nad napisem) i jedna przed napisem na dolnym pasie
        for z_ in (128, 158, 188):
            extra += tree(-30, z_, -90, st["trees"]) + tree(970, z_, 90, st["trees"])
        if st.get("apron") and part == "full":
            extra += tree(470 - len(st["apron"]) * 13 - 22, 518, 0, st["trees"])
    if st.get("memph"):  # dolny pas: powtarzany wzór z pionowych i poziomych kresek (Memphis)
        c1_, c2_ = st["memph"]
        for k, x_ in enumerate(range(-40, 980, 40)):
            if k % 2 == 0:
                extra += "".join('<rect x="%d" y="508" width="5" height="30" fill="%s"/>' % (x_ + d_, c1_ if d_ != 9 else c2_) for d_ in (0, 9, 18))
            else:
                extra += "".join('<rect x="%d" y="%d" width="30" height="5" fill="%s"/>' % (x_ - 3, 508 + d_, c1_ if d_ != 12 else c2_) for d_ in (0, 12, 25))
    if st.get("dashes"):  # białe kreski wzdłuż pasów (Brooklyn)
        extra += "".join('<rect x="%d" y="%d" width="9" height="6" fill="#fff" fill-opacity=".85"/>' % (x_, z_)
                         for z_ in (-11, 519) for x_ in range(20, 920, 14) if not (400 < x_ < 540 and z_ < 0))
    if st.get("logo_img") and os.path.exists(os.path.join(HERE, st["logo_img"])):  # własne logo na parkiet (zamiast logo z nagłówka)
        import base64
        import struct
        p_ = os.path.join(HERE, st["logo_img"])
        w_, h_ = struct.unpack(">II", open(p_, "rb").read()[16:24])  # wymiary z nagłówka PNG (bez Pillow)
        lh = float(st.get("logo_h", 178))  # wysokość logo (szerokie napisy, np. „Kings”, niższe)
        lw = lh * w_ / h_
        extra += '<image href="data:image/png;base64,%s" x="%.1f" y="%.1f" width="%.1f" height="%.1f"/>' % (
            base64.b64encode(open(p_, "rb").read()).decode(), 470 - lw / 2, 250 - lh / 2, lw, lh)
    # 22.12: drewno to wspólna tekstura src/wood.jpg (własna, generowana proceduralnie: deski, słoje, połysk) jako tło
    # .l2b — tu tylko rama w barwach drużyny wokół boiska; trumny i koło lekko przezroczyste, żeby było widać słoje
    diag = ""
    if st.get("diag"):  # pas przecięty po skosie: lewy-górny i prawy-dolny róg w drugim kolorze
        diag = ('<clipPath id="ap%s"><path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" clip-rule="evenodd"/></clipPath><g clip-path="url(#ap%s)">'
                '<polygon points="-60,-64 560,-64 -60,400" fill="%s"/><polygon points="1000,130 1000,544 380,544" fill="%s"/></g>' % (home, home, st["diag"], st["diag"]))
    if st.get("beams"):  # skośne promienie w odcieniach fioletu na pasach i w trumnach (Utah)
        diag += ('<clipPath id="bm%s"><path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" clip-rule="evenodd"/>'
                 '<rect x="0" y="170" width="190" height="160"/><rect x="750" y="170" width="190" height="160"/></clipPath><g clip-path="url(#bm%s)">' % (home, home))
        for pts_, col_, op_ in st["beams"]:
            diag += '<polygon points="%s" fill="%s" fill-opacity="%s"/>' % (pts_, col_, op_)
        diag += '</g>'
    if st.get("peaks"):  # sylwetka gór: ciemniejsze drewno nad linią szczytów (Utah)
        diag += '<polygon points="0,0 940,0 %s" fill="%s" fill-opacity="%s"/>' % (st["peaks"][0], st["peaks"][1], st["peaks"][2])
    if st.get("pixels"):  # „piksele” zachodu słońca na górnym i dolnym pasie, jaśniejsze ku środkowi (Phoenix)
        import random
        rnd = random.Random(7)
        d0, d1 = [tuple(int(c_[i:i + 2], 16) for i in (1, 3, 5)) for c_ in st["pixels"]]
        for rows, full in (((-64, -32), False), ((500, 522), True)):
            for r_, z_ in enumerate(rows):
                for x_ in range(-60, 1000, 66):
                    t_ = max(0.0, 1 - abs(x_ + 33 - 470) / (560 if full else 330)) ** 1.4 * (1 - 0.25 * r_) + rnd.uniform(-0.06, 0.06)
                    t_ = max(0.0, min(1.0, t_))
                    if t_ < 0.05:
                        continue
                    col_ = "#%02x%02x%02x" % tuple(int(a_ + (b_ - a_) * t_) for a_, b_ in zip(d0, d1))
                    diag += '<rect x="%d" y="%d" width="66" height="%d" fill="%s"/>' % (x_, z_, 32 if z_ < 0 else 22, col_)
    if st.get("apron_poly"):  # wielokąt w drugim kolorze, widoczny tylko na pasach (Milwaukee: kremowy dół)
        pts_, col_ = st["apron_poly"]
        diag += ('<clipPath id="ap3%s"><path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" clip-rule="evenodd"/></clipPath>'
                 '<polygon clip-path="url(#ap3%s)" points="%s" fill="%s"/>' % (home, home, pts_, col_))
    honey = ""
    if st.get("honey"):  # plaster miodu: wzór z sześciokątów na pasach i w trumnach
        honey = ('<defs><pattern id="hc%s" width="52" height="30" patternUnits="userSpaceOnUse">'
                 '<path d="M0,15 L9,0 H26 L35,15 L26,30 H9 Z M35,15 H52" fill="none" stroke="%s" stroke-width="2" stroke-opacity=".7"/></pattern></defs>'
                 '<path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" fill="url(#hc%s)" fill-rule="evenodd"/>' % (home, st["honey"], home))
    if st.get("rings") or st.get("corner"):
        clip = ('<clipPath id="ap2%s"><path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" clip-rule="evenodd"/></clipPath>' % home)
        g_ = ""
        if st.get("rings"):  # duże czerwono-białe koło za linią środkową, widoczne tylko na pasach (Detroit)
            g_ += '<circle cx="470" cy="250" r="300" fill="#ffffff"/><circle cx="470" cy="250" r="287" fill="%s"/><circle cx="470" cy="250" r="276" fill="#ffffff"/><circle cx="470" cy="250" r="268" fill="%s"/>' % (st["rings"], B)
        if st.get("corner"):  # żółte paski w narożnikach pasów (Houston)
            for x0_, dx_ in ((-60, 1), (1000, -1)):
                for z_ in (-12, 534):
                    g_ += '<rect x="%.1f" y="%d" width="200" height="5" fill="%s"/>' % (x0_ if dx_ > 0 else x0_ - 200, z_, st["corner"])
                    g_ += '<rect x="%.1f" y="%d" width="140" height="3" fill="#ffffff" fill-opacity=".8"/>' % (x0_ if dx_ > 0 else x0_ - 140, z_ + 6)
        diag += clip + '<g clip-path="url(#ap2%s)">%s</g>' % (home, g_)
    tint = ""
    if st.get("arc_tint"):  # ciemniejsze drewno wewnątrz linii za 3 (Denver)
        a3 = math.asin(220 / 237.5)
        for sgn_, x0_ in ((1, 0), (-1, 940)):
            rx_ = x0_ + sgn_ * 52.5
            pts = " ".join("%.1f,%.1f" % (rx_ + sgn_ * 237.5 * math.cos(-a3 + 2 * a3 * k / 40), 250 + 237.5 * math.sin(-a3 + 2 * a3 * k / 40)) for k in range(41))
            if st.get("tint_lane"):  # trumna zostaje jasna (Toronto)
                tint += ('<path d="M%.1f,30 L%s L%.1f,470 Z M%.1f,170 h190 v160 h-190 Z" fill="%s" fill-opacity="%s" fill-rule="evenodd"/>'
                         % (x0_, pts.replace(" ", " L"), x0_, x0_ if sgn_ > 0 else x0_ - 190, st["arc_tint"], st.get("tint_op", ".22")))
            else:
                tint += '<polygon points="%.1f,30 %s %.1f,470" fill="%s" fill-opacity="%s"/>' % (x0_, pts, x0_, st["arc_tint"], st.get("tint_op", ".22"))
    sky = ""
    if st.get("skyline") == "mountains":  # sylwetka gór (ogólna), w tonie drewna
        sky = ('<polygon points="300,500 410,420 440,440 520,380 560,410 600,395 640,430 690,410 740,500" fill="#8a5a28" fill-opacity=".18"/>'
               '<polygon points="380,500 380,460 420,460 420,440 460,440 460,470 500,470 500,430 540,430 540,465 580,465 580,450 620,450 620,500" fill="#8a5a28" fill-opacity=".16"/>')
    elif st.get("skyline") == "city":  # sylwetka miasta (ogólna), szara
        sky = ('<g fill="#6b7280" fill-opacity=".22"><polygon points="330,500 360,445 390,500"/><rect x="390" y="470" width="30" height="30"/>'
               '<rect x="425" y="455" width="10" height="45"/><circle cx="430" cy="440" r="18"/><rect x="455" y="420" width="45" height="80"/>'
               '<rect x="470" y="400" width="14" height="22"/><rect x="505" y="445" width="30" height="55"/><rect x="560" y="430" width="25" height="70"/>'
               '<rect x="590" y="455" width="40" height="45"/><rect x="600" y="438" width="15" height="20"/></g>')
    if st.get("band_op"):  # pas z drewna: przez kolor pasa widać teksturę
        B_attr = '%s" fill-opacity="%s' % (B, st["band_op"])
    else:
        B_attr = B
    return ('<path d="M-60,-64 H1000 V544 H-60 Z M0,0 V500 H940 V0 Z" fill="%s" fill-rule="evenodd"/>' % B_attr + diag + honey + tint + sky
            + end(1) + end(-1)
            + '<path d="M470,0 V500" stroke="%s" stroke-width="3"/>' % st.get("mid", ln)
            + ('<circle cx="470" cy="250" r="60" fill="%s" fill-opacity=".9" stroke="%s" stroke-width="3"/>' % (B, ln) if st.get("circle", True) else "")
            + '<rect x="0" y="0" width="940" height="500" fill="none" stroke="%s" stroke-width="4"/>' % st.get("boundary", T)
            + side_texts() + hall + extra
            + (mb_mark(470 - 29 * 60 / 115, -61, 58, home) if part == "full" else ""))  # nasz znak jak logo ligi: poza boiskiem, na pasie nad linią środkową


def floor_image_svg(home, arena="", hoops=True):
    """Cały parkiet gospodarzy jako samodzielny obraz SVG (drewno, logo, małe logo, czcionka w środku) — dla animacji
    asyst (sim.js nakłada go w perspektywie na podłogę). Ten sam wzór co tablica ⏱️, więc obie sekcje wyglądają tak samo."""
    import base64
    st = ICONIC.get(home, {})
    b64 = lambda f: base64.b64encode(open(os.path.join(HERE, f), "rb").read()).decode()
    tex = st.get("tex") if st.get("tex") and os.path.exists(os.path.join(HERE, st["tex"] + ".jpg")) else "wood"
    out = ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-60 -64 1060 608" width="2120" height="1216">']
    if os.path.exists(os.path.join(HERE, "archivo-court.woff2")):
        out.append('<style>@font-face{font-family:"MBCourt";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:700 900;'
                   'font-stretch:62%% 125%%}</style>' % b64("archivo-court.woff2"))
    out.append('<image href="data:image/jpeg;base64,%s" x="-60" y="-64" width="1060" height="608" preserveAspectRatio="none"/>' % b64(tex + ".jpg"))
    out.append(floor_svg(home, arena, hoops=hoops))
    lg = LOGO.get(home)
    if lg and not st.get("logo_img"):  # logo na środku (jak nakładka .l2lg na tablicy)
        w_ = 190.8 if st.get("logo") == "big" else 111.3
        out.append('<image href="%s" x="%.1f" y="%.1f" width="%.1f" height="%.1f"/>' % (lg, 470 - w_ / 2, 250 - w_ / 2, w_, w_))
    for mx, mz, mr in st.get("mini", ()) if lg else ():
        out.append('<image href="%s" x="%.1f" y="%.1f" width="63.6" height="63.6" transform="rotate(%d %d %d)"/>' % (lg, mx - 31.8, mz - 31.8, mr, mx, mz))
    out.append("</svg>")
    return "".join(out)


def floor_webp(home, arena="", hoops=True):
    """Parkiet jako gotowy obraz WebP 2048×1024 (potęga dwójki: mipmapy w WebGL; zwykły obraz zamiast SVG, bo Safari
    nie wpuszcza obrazów SVG do WebGL). Ścieżka do pliku albo None. src/floors/ — z narysowanym koszem (animacja 2,5D),
    src/floors3d/ — bez kosza na parkiecie (w 3D kosz stoi nad parkietem). Gdy wzór lub nazwa hali się zmieni, obraz
    powstaje od nowa przez playwright (bez playwright — None)."""
    import glob, hashlib
    svg = floor_image_svg(home, arena, hoops=hoops)
    key = hashlib.sha1(svg.encode()).hexdigest()[:10]
    d_ = os.path.join(HERE, "floors" if hoops else "floors3d")
    f = os.path.join(d_, "%s-%s.webp" % (home, key))  # WebP: ~3× mniejszy niż JPEG przy tej samej jakości (iOS 14+)
    if not os.path.exists(f):
        try:
            from playwright.sync_api import sync_playwright
            svg2 = svg.replace('width="2120" height="1216">', 'width="2048" height="1024" preserveAspectRatio="none">', 1)
            os.makedirs(d_, exist_ok=True)
            with sync_playwright() as p_:
                b_ = p_.chromium.launch()
                pg = b_.new_page(viewport={"width": 2048, "height": 1024}, device_scale_factor=1)
                pg.set_content('<html><body style="margin:0;background:#000">%s</body></html>' % svg2)
                pg.evaluate("document.fonts.ready.then(()=>1)")
                pg.wait_for_timeout(300)
                png = pg.screenshot(type="png", clip={"x": 0, "y": 0, "width": 2048, "height": 1024})
                b_.close()
            import io
            from PIL import Image
            Image.open(io.BytesIO(png)).convert("RGB").save(f, "WEBP", quality=78, method=6)
            for old in glob.glob(os.path.join(d_, home + "-*.*")):  # starsze wersje tej hali
                if old != f:
                    os.remove(old)
        except Exception as ex:  # noqa: BLE001
            print("floor_webp:", home, ex)
            return None
    return f


def floor_jpeg_uri(home, arena=""):
    """Parkiet dla animacji 2,5D jako data URI (WebP z src/floors/, patrz floor_webp)."""
    import base64
    f = floor_webp(home, arena, hoops=True)
    return ("data:image/webp;base64," + base64.b64encode(open(f, "rb").read()).decode()) if f else None


def espn_clk(sec):
    if sec >= 60 or sec == int(sec):
        return "%d:%02d" % (int(sec) // 60, int(sec) % 60)
    return ("0:%04.1f" % sec).replace(".", ",")


WOOD = ("#c48a52", "#b97e47", "#cd9560")  # własne odcienie parkietu (nie kopiujemy prawdziwych parkietów)


def asim(g):
    """🎬 Asysty na boisku (21.12, 22.12): animacja 2,5D najlepszego podającego nocy (sim.js, canvas). Jedna na stronę.
    Z danych ESPN: kto podał, kto trafił, numery koszulek, miejsce i rodzaj akcji, czas, wynik, nazwa hali.
    Umowne: tor ruchu, miejsce podania, obrońcy i strona boiska w 1. połowie. Parkiet: nasz wzór w barwach gospodarzy."""
    s = g.get("sim")
    if not s or not s.get("plays"):
        return ""
    a, h = g["away"]["t"], g["home"]["t"]
    me = s.get("t")
    if me not in (a, h):
        return ""
    op = h if me == a else a
    c, co = vis(me), vis(op)
    if sum(abs(x - y) for x, y in zip(rgb(c), rgb(co))) < 150:  # obrońcy muszą się odróżniać od atakujących
        co = C[op][1] if lum(C[op][1]) > 0.14 and sum(abs(x - y) for x, y in zip(rgb(c), rgb(C[op][1]))) >= 150 else "#e5e7eb"
    c2 = C[me][1] if sum(abs(x - y) for x, y in zip(rgb(C[me][1]), rgb(c))) > 120 else "#e5e7eb"
    co2 = C[op][1] if sum(abs(x - y) for x, y in zip(rgb(C[op][1]), rgb(co))) > 120 else "#e5e7eb"
    jt = "#ffffff" if lum(c) < 0.6 else "#0b0d12"
    hs = sum(map(ord, h))
    hc, hc2 = C[h][0], C[h][1]
    led = [[x, col] for x, col in ((s.get("arena", "").upper(), "#ffffff"), (s.get("city", "").upper(), "#9aa4b5"),
                                  (NAMES.get(h, h).upper(), vis(h)), ("MORNINGBALL", "#fbbf24")) if x]
    D = dict(s)
    D.update(c=c, c2=c2, co=co, co2=co2, jt=jt, hc=hc, hc2=hc2, vc=C[a][0], vc2=C[a][1], cv=hs % 3, wood=WOOD[(hs // 3) % 3], led=led,
             fa=g["away"]["s"], fh=g["home"]["s"], aw=_pl(s["n"], "asysta", "asysty", "asyst"))
    side = "a" if me == a else "h"
    hala = ", nazwa hali" if s.get("arena") else ""
    # 3D (26.12): parkiet bez narysowanego kosza z src/floors3d/ (gotowe obrazy 30 hal; nowa nazwa hali → nowy obraz przez playwright)
    f3, w3 = None, ""
    try:
        f3 = floor_webp(h, s.get("arena", ""), hoops=False)
    except Exception as ex:  # noqa: BLE001
        print("asim 3D:", ex)
    if f3 and sim3d_embed.version():
        w3 = sim3d_embed.widget(D, os.path.relpath(f3, os.path.dirname(HERE)).replace(os.sep, "/"),
                                "Animacja 3D: %d %s, %s" % (s["n"], D["aw"], s["name"]), bool(s.get("arena")))
    return ('<div class="blk asim" style="--tc:%s;--tj:%s" data-j="%s">@@W3@@<div class="asw"><canvas role="img" aria-label="%s"></canvas>'
            '<div class="asbug" data-me="%s">%s<b class="ba"></b><span>:</span><b class="bh"></b>%s<em class="bq"></em></div>'
            '<span class="ascn"></span><span class="aswm">animacja poglądowa</span><button type="button" class="ascam"></button></div>'
            '<div class="asctl" hidden><button type="button" class="asb" aria-label="Pauza"></button><div class="asg"></div>'
            '<button type="button" class="ask">Podsumowanie <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M2 2.5v11l7-5.5zM9 2.5v11l7-5.5z" fill="currentColor"/></svg></button></div>'
            '<div class="ascap"><p class="ast"></p><p class="asd"></p></div>'
            '<div class="asum" hidden><div class="asf"></div><div class="asl"></div><button type="button" class="asp"></button></div>'
            '<script type="text/plain" class="asfl">%s</script>'
            '<p class="wpn">Animacja poglądowa. Z ESPN: podający, strzelec, numery koszulek, miejsce i rodzaj akcji '
            '(np. ścięcie pod kosz, alley-oop, step-back), czas, wynik%s. Umowne: tor ruchu (wjazd pod kosz i podanie, ruch strzelca), '
            'miejsce podania (zwykle okolice, z których %s najczęściej rzucał), obrońcy (ESPN nie zapisuje, kto kogo krył) i kibice. '
            'Kosze zmieniają się po przerwie jak w NBA; stronę w 1. połowie wybierają goście, a ESPN jej nie podaje, więc tu '
            '1. połowa idzie w prawo. Parkiet to nasz własny wzór hali gospodarzy (ten sam co w „Ostatnich 2 minutach”), trybuny umowne. Kamera: zza pleców albo jak w telewizji '
            '(przycisk na boisku). Dotknij boiska: pauza.</p></div>'
            % (c, jt, e(json.dumps(D, ensure_ascii=False, separators=(",", ":"))),
               e("Animacja: %d %s, %s" % (s["n"], D["aw"], s["name"])), side, logo(a, "xs"), logo(h, "xs"),
               floor_jpeg_uri(h, s.get("arena", "")) or "", e(hala), e(s["short"]))).replace("@@W3@@", w3, 1)


ASIM_ON = False  # 🎬 „Asysty na boisku” (2,5D + 3D w karcie meczu): wyłączone 28.12 — zastępują je akcje nocy pod nagłówkiem


def team_cols(me, op, h, a):
    """Barwy do animacji 3D (jak asim): drużyna z piłką, rywal (wyraźnie inny), gospodarze (hala), goście."""
    c, co = vis(me), vis(op)
    if sum(abs(x - y) for x, y in zip(rgb(c), rgb(co))) < 150:  # obrońcy muszą się odróżniać od atakujących
        co = C[op][1] if lum(C[op][1]) > 0.14 and sum(abs(x - y) for x, y in zip(rgb(c), rgb(C[op][1]))) >= 150 else "#e5e7eb"
    c2 = C[me][1] if sum(abs(x - y) for x, y in zip(rgb(C[me][1]), rgb(c))) > 120 else "#e5e7eb"
    co2 = C[op][1] if sum(abs(x - y) for x, y in zip(rgb(C[op][1]), rgb(co))) > 120 else "#e5e7eb"
    hs = sum(map(ord, h))
    return dict(c=c, c2=c2, co=co, co2=co2, jt="#ffffff" if lum(c) < 0.6 else "#0b0d12", hc=C[h][0], hc2=C[h][1], vc=C[a][0], vc2=C[a][1],
                cv=hs % 3, wood=WOOD[(hs // 3) % 3])


def reel_play(c, rank):
    """Jedna akcja nocy (topplays.scan) w formacie animacji 3D (plan.js / plan2.js).
    PRAWDZIWE: kto trafił / podał / przechwycił / zebrał / stracił piłkę, numery, miejsce i rodzaj rzutu, czas, wynik, piątki.
    UMOWNE: kto kogo krył (ta sama pozycja, jeśli się da; losowanie stałe dla akcji), miejsce podania w ustawionym ataku."""
    import random as _rnd
    rng = _rnd.Random("mb-reel-%s-%s-%s-%s" % (c["game"], c["q"], c["s"], c["id"]))
    pk = lambda w: [w[0], w[1], w[2], w[3] if len(w) > 3 else "F"]  # noqa: E731
    p = {k: c[k] for k in ("q", "s", "w", "p", "x", "y", "a", "h", "d", "m", "f", "fl", "l", "j", "id", "n")}
    p.update(rank=rank, why=c["why"], k=c["kind"], tt=c["tt"])
    if "Alley Oop" in c["tt"]:
        p["oop"] = 1
    if any(w.startswith("równo z syreną") for w in c["why"]):
        p["bz"] = 1
    sc, ast = c["sc"], c.get("as")
    if ast:
        p["pa"] = pk(ast)
    tr = None
    if c["kind"] in ("steal", "steal_pass") and c.get("st"):
        st = c["st"]
        r = "S" if st[2] == sc[2] else ("P" if ast and st[2] == ast[2] else "X")
        tr = {"k": "st", "r": r, "dt": c.get("dt")}
        txy = c.get("txy") or [None, None, "strip"]
        tr["tk"] = txy[2]  # pass: przechwycone podanie, strip: wybita piłka przy koźle (rodzaj straty z ESPN)
        if txy[0] is not None:
            tr["g"] = [round(float(txy[0]), 1), round(float(txy[1]), 1)]
        if r == "X":
            tr["x"] = pk(st)
        if c.get("tov"):
            tr["o"] = pk(c["tov"])
    elif c.get("fb"):  # szybki atak po zbiórce w obronie
        rb = c.get("rb")
        r = (ast and "P" or "S") if not rb else ("S" if rb[2] == sc[2] else ("P" if ast and rb[2] == ast[2] else "X"))
        tr = {"k": "rb", "r": r, "dt": c.get("dt")}
        if r == "X":
            tr["x"] = pk(rb)
    if tr:
        p["tr"] = tr
    elif not ast:
        p["k"] = "solo"
    # rywale: kto stracił piłkę (osobno), obrońca strzelca i podającego (ta sama pozycja), reszta
    ops = [pk(o) for o in c.get("op") or [] if not (tr and tr.get("o") and o[2] == tr["o"][2])]
    dd = []
    for who in [sc] + ([ast] if ast else []):
        g = (who[3] if len(who) > 3 else "F")
        same = [o for o in ops if o[3] == g and o not in dd] or [o for o in ops if o not in dd]
        if same:
            dd.append(rng.choice(same))
    p["dd"] = [d[:3] for d in dd]
    p["op"] = [o for o in ops if o not in dd]
    p["tm"] = [pk(t) for t in c.get("tm") or []]
    if ast and not tr:  # podanie w ustawionym ataku: z typowego miejsca dla pozycji podającego (umowne)
        role = pk(ast)[3]
        sx, sy = float(c["x"]), float(c["y"])
        if role == "C":
            ox, oy = (19.0 if rng.random() < 0.5 else 31.0), 14.0
        elif role == "F":
            ox, oy = (8.0 if rng.random() < 0.5 else 42.0), 18.0
        else:
            ox, oy = 25.0 + rng.choice((-4.0, 4.0)), 26.0
        if math.hypot(ox - sx, oy - sy) < 8:
            ox = 50.0 - ox if abs(ox - 25) > 5 else ox + (9.0 if sx < 25 else -9.0)
            if math.hypot(ox - sx, oy - sy) < 8:
                oy = oy + 9.0
        p["ox"], p["oy"] = round(min(47.0, max(3.0, ox)), 1), round(min(38.0, max(2.0, oy)), 1)
        p["v"] = "B"
    return p


def reel_data(d):
    """🎬 Akcje nocy (28.12): dane rolki 3D — jedna hala (świat) na mecz i drużynę, akcje w kolejności odliczania (5 → 1)."""
    R = d.get("reel") or {}
    picks = R.get("picks") or []
    if not picks:
        return None
    worlds, order, key = [], [], {}
    for rank, c in zip(range(len(picks), 0, -1), picks):
        k = (str(c["game"]), c["t"])
        if k not in key:
            a, h, me = c["away"], c["home"], c["t"]
            W = team_cols(me, h if me == a else a, h, a)
            ar, ci = c.get("arena", ""), c.get("city", "")
            fin = c.get("final") or [0, 0]
            W.update(reel=1, t=me, away=a, home=h, side=c["side"], arena=ar, city=ci, short="", j="", id="", n=0, plays=[],
                     ledw=[x for x in ("MORNINGBALL", "AKCJE NOCY", ar.upper(), ci.upper()) if x], fa=fin[0], fh=fin[1],
                     led=[[x, col] for x, col in ((ar.upper(), "#ffffff"), (ci.upper(), "#9aa4b5"), (NAMES.get(h, h).upper(), vis(h)), ("MORNINGBALL", "#fbbf24")) if x],
                     ppl={})
            key[k] = len(worlds)
            worlds.append(W)
        g = key[k]
        worlds[g]["plays"].append(reel_play(c, rank))
        order.append([g, len(worlds[g]["plays"]) - 1])
    ppl = R.get("ppl") or {}
    for W in worlds:
        ids = {p["id"] for p in W["plays"]} | {x[2] for p in W["plays"] for kk in ("dd", "tm", "op") for x in p.get(kk, [])}
        ids |= {p["pa"][2] for p in W["plays"] if p.get("pa")} | {p["tr"][kk][2] for p in W["plays"] for kk in ("o", "x") if p.get("tr", {}).get(kk)}
        W["ppl"] = {i: ppl[i] for i in ids if i in ppl}
    return {"reel": 1, "games": worlds, "order": order, "date": R.get("date", "")}


def reel(d):
    """Sekcja pod nagłówkiem: rolka 3D z akcjami nocy + lista akcji (działa też bez WebGL)."""
    D = reel_data(d)
    if not D:
        return ""
    floors, keep = [], []
    for g, W in enumerate(D["games"]):
        f3 = None
        # parkiet hali; gdy obrazu nie ma i nie da się go zrobić (brak playwright), a to zwykła hala gospodarzy — gotowy obraz
        # tej hali; mecz w innej hali (np. poza USA) bez obrazu wypada z rolki (nie podpisujemy parkietu cudzą nazwą)
        for ar in (W.get("arena", ""),) + ((HOME_ARENA.get(W["home"], ""),) if home_hall(W["home"], W.get("arena", "")) else ()):
            try:
                f3 = floor_webp(W["home"], ar, hoops=False)
            except Exception as ex:  # noqa: BLE001
                print("reel 3D:", ex)
            if f3:
                break
        if f3:
            keep.append(g)
            floors.append(os.path.relpath(f3, os.path.dirname(HERE)).replace(os.sep, "/"))
    if len(keep) < len(D["games"]):
        remap = {g: k for k, g in enumerate(keep)}
        D["games"] = [D["games"][g] for g in keep]
        D["order"] = [[remap[g], i] for g, i in D["order"] if g in remap]
        if not D["order"]:
            return ""
    teams = sorted({t for W in D["games"] for t in (W["away"], W["home"])})
    return sim3d_embed.reel_widget(D, floors, "".join(logo(t, "xs rlg") for t in teams), logo, e)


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
        out.append(f'''<div class="bx" style="--tb:{deep(C[t["t"]][0])}"><div class="bxh">{logo(t["t"], "sm")}<b>{e(NAMES[t["t"]])}</b></div>
<table><thead><tr><th>Zawodnik</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>TO</th><th>FG</th><th>3PT</th></tr></thead><tbody>{tr}</tbody></table></div>''')
    return '<details class="box"><summary>Pełne statystyki zawodników</summary>%s</details>' % "".join(out)


PL_TYPE = [("Alley Oop Dunk", "wsad po alley-oopie"), ("Alley Oop Layup", "dwutakt po alley-oopie"), ("Dunk", "wsad"),
           ("Tip", "dobitka"), ("Putback", "dobitka"),
           ("Finger Roll", "finger roll"), ("Floating", "floater"), ("Hook", "hak"), ("Fade Away", "rzut z odchylenia"),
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


def shot_colors_floor(t):
    """To samo na jasnym parkiecie: za 3 ciemny kolor drużyny (jasny zastępuje drugi kolor albo grafit), za 2 jak na
    ciemnym boisku (jasne kropki odcina od drewna ciemny pierścień i biała obwódka)."""
    c3, c2 = shot_colors(t)
    if lum(c3) > 0.42:
        c3 = next((c for c in C[t][:2] if lum(c) <= 0.42), "#14161c")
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


def scorer(g, name, p, top_pts):
    """Ocena strzelca do mapy (21.12, kompromis): kandydaci to ci z ≥80% punktów najlepszego strzelca drużyny;
    wynik = punkty × skuteczność (TS% / 58%, 0,85–1,2) + połowa punktów w clutchu. Mapa ma pokazywać głównych strzelców,
    ale skuteczny albo decydujący w końcówce wygrywa z tym, który tylko dużo rzucał."""
    if p["pts"] < 0.8 * top_pts:
        return -1.0
    side = g["away"] if g["away"]["t"] == p["t"] else g["home"]
    b = next((x for x in side.get("box", []) if x["name"] == name), None)
    if not b or not b["fga"]:
        return float(p["pts"])
    ts = b["pts"] / (2 * (b["fga"] + 0.44 * b["fta"]))
    cl = (((g.get("_facts") or {}).get("clutch") or {}).get(name) or {}).get("pts", 0)
    return p["pts"] * max(0.85, min(1.2, ts / 0.58)) + 0.5 * cl


COURT = """<rect x="-250" y="-47.5" width="500" height="367.5" fill="#101521"/>
<g fill="none" stroke="#3b4558" stroke-width="2">
<rect x="-80" y="-47.5" width="160" height="190" fill="#151c2b"/><line x1="-60" x2="-60" y1="-47.5" y2="142.5"/><line x1="60" x2="60" y1="-47.5" y2="142.5"/>
<path d="M-60,142.5 A60,60 0 0 0 60,142.5"/><path d="M-60,142.5 A60,60 0 0 1 60,142.5" stroke-dasharray="7 7"/>
<path d="M-40,0 A40,40 0 0 0 40,0"/><line x1="-30" x2="30" y1="-7.5" y2="-7.5" stroke="#8c97a8" stroke-width="3"/>
<circle cx="0" cy="0" r="7.5" stroke="#ff7a3d" stroke-width="2.5"/>
<line x1="-220" x2="-220" y1="-47.5" y2="89.5"/><line x1="220" x2="220" y1="-47.5" y2="89.5"/>
<path d="M-220,89.5 A237.5,237.5 0 0 0 220,89.5"/>
<rect x="-250" y="-47.5" width="500" height="367.5" stroke="#4a5568"/></g>"""


PL_MONTHS = {"stycznia": 1, "lutego": 2, "marca": 3, "kwietnia": 4, "maja": 5, "czerwca": 6, "lipca": 7, "sierpnia": 8,
             "września": 9, "października": 10, "listopada": 11, "grudnia": 12}


def night_key(d):
    """Data nocy RRRR-MM-DD (d["iso"] z espn.night; zapasowo z „20 grudnia” + rok)."""
    if re.match(r"^\d{4}-\d{2}-\d{2}$", str(d.get("iso", ""))):
        return d["iso"]
    if re.match(r"^\d{8}$", str(d.get("date", ""))):
        s = d["date"]
        return "%s-%s-%s" % (s[:4], s[4:6], s[6:])
    import datetime as _dt
    m = re.match(r"^(\d{1,2}) (\w+)", str(d.get("date", "")))
    now = _dt.date.today()
    if m and m.group(2) in PL_MONTHS:
        mo = PL_MONTHS[m.group(2)]
        y = now.year - 1 if (mo == 12 and now.month == 1) else now.year
        return "%04d-%02d-%02d" % (y, mo, int(m.group(1)))
    return now.isoformat()


def quiz(d):
    """☕ Zagadka na kawę (21.12): mapa rzutów bez nazwiska, 3 odpowiedzi. Losowanie stałe dla danej nocy (ziarno = data),
    więc ponowny przebieg daje tę samą zagadkę. Odpowiedzi: jedna o podobnym profilu rzutów (trudna) i jedna o innym
    (do wyeliminowania z mapy) — da się zgadnąć, czytając mapę. Wszystko z danych nocy, nic dopisanego."""
    if d.get("quiz") is False:
        return ""
    try:
        key = night_key(d)
        cands = []
        for g in d["games"]:
            gid = (g["away"]["t"] + "-" + g["home"]["t"]).lower()
            for n, p in map_players(g).items():
                s = p["shots"]
                if len(s) < 10:
                    continue
                fga = len(s)
                cands.append({"n": n, "t": p["t"], "g": gid, "fga": fga, "p": p, "game": g,
                              "th": sum(1 for r in s if r[3] == 3) / fga,
                              "rim": sum(1 for r in s if r[3] == 2 and r[6] <= 4) / fga})
        if len(cands) < 3:
            return ""
        rnd = random.Random("morningball-quiz-" + key)
        pool = [c for c in cands if c["fga"] >= 12] or cands
        ans = rnd.choice(sorted(pool, key=lambda c: c["n"]))
        prof = lambda c: abs(c["th"] - ans["th"]) + abs(c["rim"] - ans["rim"])
        others = [c for c in cands if c["g"] != ans["g"] and c["n"] != ans["n"]]
        sim = [c for c in others if 0.6 <= c["fga"] / ans["fga"] <= 1.6] or others
        if len(others) < 2:
            others = [c for c in cands if c["n"] != ans["n"]]
            sim = others
        near = min(sim, key=lambda c: (prof(c), c["n"]))
        rest = [c for c in (sim if len(sim) > 1 else others) if c["n"] != near["n"] and c["t"] != near["t"]] or \
               [c for c in others if c["n"] != near["n"]]
        far = max(rest, key=lambda c: (prof(c), c["n"]))
        opts = [ans, near, far]
        rnd.shuffle(opts)
        ai = opts.index(ans)
        p, g = ans["p"], ans["game"]
        dots_x = "".join('<path d="M%s,%sl10,10m0,-10l-10,10" stroke="#8c97a8" stroke-width="3.2" stroke-linecap="round"/>'
                         % (round(r[4] - 5, 1), round(r[5] - 5, 1)) for r in p["shots"] if not r[2])
        dots_o = "".join('<circle cx="%s" cy="%s" r="7.5" fill="#ffb547" stroke="#0b0d12" stroke-width="1.5"/>'
                         % (round(r[4], 1), round(r[5], 1)) for r in p["shots"] if r[2])
        fgm = sum(1 for r in p["shots"] if r[2])
        tpa = sum(1 for r in p["shots"] if r[3] == 3)
        tpm = sum(1 for r in p["shots"] if r[3] == 3 and r[2])
        pos = POS_PL.get(p.get("pos", ""), "")
        hint = ((pos + " · ") if pos else "") + "%d pkt, %d/%d z gry" % (p["pts"], fgm, len(p["shots"]))
        A, H = g["away"]["t"], g["home"]["t"]
        btns = "".join('<button type="button" data-i="%d">%s</button>' % (i, e(o["n"])) for i, o in enumerate(opts))
        reveal = ('<div class="qwho">%s<div><b>%s</b> <span>%s</span><small>%d PTS · %d/%d FG · %d/%d 3PT</small></div></div>'
                  '<a class="qgo" href="#%s">Zobacz mecz %s–%s ↓</a>'
                  % (logo(ans["t"], "xs"), e(ans["n"]), e(NAMES.get(ans["t"], ans["t"])), p["pts"], fgm, len(p["shots"]), tpm, tpa,
                     e(ans["g"]), e(NAMES.get(A, A)), e(NAMES.get(H, H))))
        return f'''<section class="quiz"><div class="qz" data-k="{key}" data-a="{ai}">
<span class="qk">☕ Zagadka na kawę</span><h3>Czyja to mapa rzutów?</h3>
<div class="qg"><svg viewBox="-250 -47.5 500 367.5" class="court" role="img" aria-label="Mapa rzutów bez nazwiska: {len(p["shots"])} rzutów z gry">{COURT}{dots_x}{dots_o}</svg>
<div class="qo">{btns}<button type="button" class="qhint">💡 Podpowiedź</button><span class="qht" hidden>{e(hint)}</span></div></div>
<div class="qleg"><span><i class="qm"></i>celny</span><span><i class="qx">×</i>pudło</span><span>{len(p["shots"])} rzutów z gry, bez wolnych</span></div>
<div class="qr" hidden><p class="qv"></p>{reveal}<p class="qs"></p></div></div></section>'''
    except Exception as ex:  # zagadka nigdy nie może zepsuć strony
        print("quiz: pominięta (%s)" % ex, file=sys.stderr)
        return ""


def map_players(g):
    """Zawodnicy na mapie rzutów: {nazwa: dane rzutów}."""
    sc = g.get("shots")
    if not sc:
        return {}
    def worth(p):  # nie robimy map „na siłę”: słaby mecz (np. 1/9) odpada
        s = p["shots"]
        fga = len(s)
        fgm = sum(1 for x in s if x[2])
        return p["pts"] >= 30 or (fga >= 5 and fgm / fga >= 0.40 and p["pts"] >= 15)
    allp = sorted(sc.items(), key=lambda kv: -kv[1]["pts"])
    top = [kv for kv in allp if worth(kv[1])][:2]
    if not top:
        return {}
    # zasada (21.12): na mapie zawsze ktoś z każdej drużyny — jeśli dwaj najlepsi są z jednej,
    # dochodzi trzeci z drugiej drużyny (≥5 rzutów), wybrany przez scorer(): główni strzelcy, z poprawką na skuteczność i clutch
    teams = {g["away"]["t"], g["home"]["t"]}
    for t in teams - {p["t"] for _, p in top}:
        other = [kv for kv in allp if kv[1]["t"] == t]
        if other:
            top.append(max(other, key=lambda kv: (scorer(g, kv[0], kv[1], other[0][1]["pts"]), kv[1]["pts"])))
    sc = dict(top)
    return sc


MAP_FLOOR = True  # 22.12: mapy rzutów na parkiecie hali gospodarzy
_MAPK = 0


def shotchart(g):
    sc = map_players(g)
    if not sc:
        return ""
    fl = MAP_FLOOR and g.get("home", {}).get("t") in C
    data = {}
    for name, p in sc.items():
        c3, c2 = shot_colors_floor(p["t"]) if fl else shot_colors(p["t"])
        data[name] = {"t": p["t"], "pts": p["pts"], "ft": p["ft"], "c3": c3, "c2": c2,
                      # [10] = na syrenę (≤ 1 s); rzut zza połowy (y > 417,5) shot.js pokazuje osobno: znacznik na dolnej
                      # krawędzi mapy (urwanej na linii środkowej) i własna animacja dalekiego rzutu
                      "s": [[q, c, m, v, x, y, d, pl_type(ty), shot_zone(v, d, ty), 1 if (len(r) > 8 and r[8] and m) else 0,
                             1 if (len(r) > 9 and r[9]) else 0]
                            for r in p["shots"] for q, c, m, v, x, y, d, ty in [r[:8]]]}
    names = list(data)
    btns = "".join('<button type="button" data-p="%s"%s>%s</button>' % (e(n), ' class="on"' if i == 0 else "", e(n.split(" ", 1)[-1]))
                   for i, n in enumerate(names))
    # boisko: jednostki NBA (1/10 stopy), kosz w (0,0); widok od linii końcowej do ~32 stóp; parkiet hali gospodarzy
    # (MAP_FLOOR), a gdy go nie ma — ciemne boisko jak w zagadce
    global _MAPK
    _MAPK += 1
    vb, crt = "-250 -47.5 500 367.5", COURT
    if fl:
        vb, crt = map_court(g, _MAPK)

    return f'''<div class="blk shot" data-shots='{e(json.dumps(data, ensure_ascii=False))}'>
<h4>Mapa rzutów <small>▶ odtwarza rzuty po kolei</small></h4><div class="sbtn">{btns}<button type="button" class="rp" aria-label="Odtwórz animację">▶ Odtwórz</button></div>
<div class="sgrid"><svg viewBox="{vb}" class="court{' fl' if fl else ''}" role="img" aria-label="Mapa rzutów">{crt}<g class="dots"></g><g class="fly"></g></svg>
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
    cv = curve(g)  # z krzywą wyniki kwart są pod jej osią — bez osobnej sekcji „Kwarty” (21.12)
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
 {sec("wp", "📈", "Przebieg meczu", cv)}
 {sec("l2m", "⏱️", "Ostatnie 2 minuty", l2m(g))}
 {"" if cv else sec("q", "📊", "Kwarty", '<div class="blk"><h4>Kwarty</h4>' + momentum(g) + '</div>')}
 {sec("pog", "⭐", "Gracz meczu", pog(g))}
 {sec("map", "🎯", "Mapa rzutów", sc_html)}
 {sec("sim", "🎬", "Asysty na boisku: %s (%d)" % (g["sim"]["short"], g["sim"]["n"]) if g.get("sim") and ASIM_ON else "", asim(g) if ASIM_ON else "")}
 {sec("net", "🕸️", "Sieć asyst", astnet(g))}
 {sec("df", "🛡️", "Cicha obrona: %s" % g["df"]["name"].split(" ", 1)[-1] if g.get("df") else "", defense(g))}
 {sec("tp", "💡", "Bohaterowie i ciekawostki", panels(a["t"], h["t"], perf, more))}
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


# 🎙️ Studio: rozmowa dwóch fikcyjnych ekspertów (notes/STUDIO.md). Tekst pisany ręcznie do data/studio/<iso nocy>.json
# (iso = d["iso"], np. 2026-12-22 dla wydania z 23.12); build.py tylko go wyświetla. Bez pliku — bez sekcji.
STUDIO_CAST = {
    "T": {"ini": "TB", "name": "Tucker „Truck” Brandt", "short": "Tucker", "bio": "były walk-on z Indiany, prowadzi podcast"},
    "M": {"ini": "MH", "name": "Marcus „11” Hollins", "short": "Marcus", "bio": "11 sezonów w NBA jako rozgrywający, potem asystent trenera"},
}


def studio_data(d):
    if d.get("studio"):
        return d["studio"]
    iso = d.get("iso")
    if not iso:
        return None
    p = os.path.join(os.path.dirname(HERE), "data", "studio", iso + ".json")
    if not os.path.exists(p):
        return None
    return json.load(open(p, encoding="utf-8"))


def pl_typo(t):
    """Tekst Studia: escape + twarde spacje po jednoliterowych słowach (i, w, z…) i bez łamania bilansów/wyników (15-14, 90:94)."""
    s = e(t)
    s = re.sub(r'(?:(?<=\s)|^)([aiouwzAIOUWZ]) ', '\\1\u00a0', s)
    s = re.sub(r'(?<=\d) (?=[^\W\d_])', '\u00a0', s)  # liczba z następnym słowem: „62,8 miliona”, „15 grudnia”
    return re.sub(r'(\d+[-:]\d+)', r'<span class="nw">\1</span>', s)


def studio(d):
    s = studio_data(d)
    if not s or not s.get("segments"):
        return ""
    cast = dict(STUDIO_CAST)
    for k, v in (s.get("cast") or {}).items():
        cast[k] = dict(cast.get(k, {}), **v)
    segs = []
    for sg in s["segments"]:
        lines = "".join(
            '<div class="stl sp%s"><span class="sta" aria-hidden="true">%s</span><div class="stb"><b>%s</b><p>%s</p></div></div>'
            % (e(w.lower()), e(cast[w]["ini"]), e(cast[w]["short"]), pl_typo(t))
            for w, t in sg["lines"])
        logos = "".join(logo(t, "xs") for t in sg.get("teams", []) if t in LOGO)
        segs.append('<div class="stg"><h4>%s<span>%s</span></h4>%s</div>' % (('<span class="sgl">%s</span>' % logos) if logos else "", e(sg["h"]), lines))
    who = "".join('<span class="stw"><span class="sta sp%s" aria-hidden="true">%s</span><span><b>%s</b><small>%s</small></span></span>'
                  % (e(k.lower()), e(v["ini"]), e(v["name"]), e(v["bio"])) for k, v in cast.items())
    src = "".join('<li><a href="%s">%s</a></li>' % (e(x["u"]), e(x["t"])) if x.get("u") else "<li>%s</li>" % e(x["t"])
                  for x in s.get("sources", []))
    srcs = ('<details class="sts"><summary>Skąd te liczby</summary><ul>%s</ul></details>' % src) if src else ""
    kick = ('<span class="stk">%s</span>' % e(s["kicker"])) if s.get("kicker") else ""
    intro = ('<p class="sti">%s</p>' % pl_typo(s["intro"])) if s.get("intro") else ""
    note = e(s.get("note", "Tucker i Marcus to fikcyjne postacie MorningBall."))
    title = e(s.get("title", ""))
    segs = "".join(segs)
    print("MorningBall STUDIO:", s.get("title", ""))
    return f'''<section class="night studio" id="studio"><style>
.studio h3 .stk{{display:inline-block;font:800 11px/1 Figtree,sans-serif;letter-spacing:.6px;text-transform:uppercase;color:#0b0d12;background:#ffd84d;border-radius:999px;padding:5px 9px;margin-left:8px;vertical-align:4px}}
.stt{{font-size:24px;line-height:1.12;font-weight:900;letter-spacing:-.3px;margin:2px 0 6px}}.sti{{margin:0 0 10px;color:#c5ccd8;font-size:15px}}
.stc{{display:grid;gap:6px;margin:0 0 6px}}.stw{{display:flex;gap:9px;align-items:center}}.stw b{{display:block;font-size:14px;line-height:1.2}}.stw small{{display:block;color:var(--mut);font-size:12px;line-height:1.3}}
.sta{{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:900 12px/1 Figtree,sans-serif;letter-spacing:.3px;color:#fff;background:#3d4657}}
.spt .sta,.sta.spt{{background:#e2552f}}.spm .sta,.sta.spm{{background:#2f6fd6}}
.stg h4{{display:flex;align-items:center;gap:8px;margin:18px 0 8px;font-size:13px;letter-spacing:.6px;text-transform:uppercase;color:#ffd84d}}.sgl{{display:inline-flex;gap:3px}}
.stl{{display:flex;gap:9px;align-items:flex-start;margin:0 0 9px}}.stb{{flex:1;background:var(--card);border:1px solid var(--line);border-radius:4px 14px 14px 14px;padding:8px 12px 9px;border-left:3px solid #3d4657}}
.spt .stb{{border-left-color:#e2552f;background:#1b1512}}.spm .stb{{border-left-color:#2f6fd6;background:#111827}}
.stb b{{display:block;font-size:12px;letter-spacing:.4px;text-transform:uppercase;color:var(--mut);margin-bottom:2px}}.stb p{{margin:0;font-size:15.5px;line-height:1.5;color:#e6e9ef}}
.sts{{margin:12px 0 4px;border:1px solid var(--line);border-radius:12px;padding:0 12px}}.sts summary{{padding:10px 0;font-weight:700;font-size:14px;color:#c5ccd8;cursor:pointer}}
.studio .nw{{white-space:nowrap}}.sts ul{{margin:0 0 6px;padding-left:18px;font-size:13px;line-height:1.45}}.sts li{{margin:3px 0}}.sts a{{color:#8fb8ff}}.stn{{margin:8px 0 0;font-size:12px;color:var(--mut)}}
</style><h3>🎙️ Studio{kick}</h3>
<div class="stt">{title}</div>{intro}
<div class="stc">{who}</div>{segs}{srcs}<p class="stn">{note}</p></section>'''


def studio_chip(d):
    s = studio_data(d)
    if not s or not s.get("segments") or not s.get("special"):
        return ""
    return ('<a class="spc" href="#studio"><span>🎙️</span><span><b>%s</b><small>%s</small></span><i>↓</i></a>'
            '<style>.spc{display:flex;align-items:center;gap:10px;margin:12px 0 2px;padding:11px 14px;border-radius:14px;'
            'background:linear-gradient(110deg,#2a1d0b,#141821 70%%);border:1px solid #ffd84d55}.spc>span:first-child{font-size:22px}'
            '.spc b{display:block;font-size:15px;line-height:1.2}.spc small{display:block;color:#c5ccd8;font-size:12.5px;line-height:1.3}'
            '.spc i{margin-left:auto;font-style:normal;font-weight:900;color:#ffd84d}</style>'
            % (e(s.get("chip", s.get("kicker", "Wydanie specjalne"))), e(s.get("title", ""))))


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
                diff = ('<td class="nm %s">%+.1f</td>' % ("pos" if dv > 0 else "neg", dv)) if abs(dv) >= 0.05 else '<td class="nm">0.0</td>'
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
    return with_wood(with_logos(build_raw(d)))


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
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-28 -2 116 119'%3E%3CclipPath id='c'%3E%3Crect x='2' y='2' width='56' height='111' rx='10'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23c)'%3E%3Crect width='60' height='115' fill='%231d428a'/%3E%3Cpolygon points='0,0 60,0 60,115' fill='%23c8102e'/%3E%3C/g%3E%3Crect x='2' y='2' width='56' height='111' rx='10' fill='none' stroke='%23fff' stroke-width='4'/%3E%3Ccircle cx='30' cy='57' r='19' fill='%23fff'/%3E%3Cpath d='M11,57 H49 M30,38 V76' stroke='%23c8102e' stroke-width='3'/%3E%3C/svg%3E">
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
.top{{padding:28px 16px 10px;max-width:720px;margin:auto}}.top small{{color:var(--mut);font-weight:600;display:flex;align-items:center;gap:7px}}.mbm{{width:13px;height:25px;flex:none}}
.top h1{{font-size:44px;line-height:1.02;margin:6px 0 8px;font-weight:800}}.top p{{margin:0;color:#c5ccd8}}
.potd{{display:block;margin:18px 0 6px;padding:22px 18px;border-radius:18px;background:linear-gradient(135deg,var(--c1),#0b0d12 85%);position:relative;overflow:hidden}}
.potd .k{{font-size:18px;letter-spacing:.5px;color:#ffd84d;font-weight:800}}.potd h2{{font-size:30px;line-height:1.08;margin:8px 70px 14px 0;font-weight:800}}
.pl2{{position:absolute;right:16px;top:18px;width:58px;height:58px;border-radius:12px}}.go{{display:inline-block;background:#ff2d2d;padding:9px 14px;border-radius:999px;font-weight:700;font-size:15px}}
.nav{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:10px 16px 4px;max-width:720px;margin:auto}}.nav a{{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0;background:var(--card);border:1px solid var(--line);padding:6px 10px;border-radius:999px;font-size:15px;font-weight:800;color:#8b93a3;font-variant-numeric:tabular-nums}}.nav a .xs{{width:24px;height:24px;flex:none}}.nav a u{{text-decoration:none;color:#fff}}
</style>
<section class="top"><small><svg class="mbm" viewBox="0 0 60 115" aria-hidden="true">{mb_mark(0, 0, 115, "top")}</svg>MorningBall · {e(d["date"])} · {len(games)} {e(d.get("games_word","mecze"))}</small>
<h1>{e(d["headline"])}</h1><p>{e(d.get("sub",""))}</p>{hero}{studio_chip(d)}</section>
{reel(d)}
{alerts(d)}
<nav class="nav">{nav}</nav>\n{quiz(d)}\n{night(d)}\n{studio(d)}
<style>
main{{max-width:720px;margin:auto;padding:0}}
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
.al small a{{color:#8fb8ff;text-decoration:none}}.night{{max-width:720px;margin:10px auto 0;padding:4px 16px}}.night h3{{font-family:Figtree,sans-serif;font-size:22px;margin:16px 0 8px}}.night h3 small{{font-family:Inter,sans-serif;font-size:12px;line-height:1.35;color:var(--mut);font-weight:500;margin-left:6px}}.stand h3 small{{display:block;margin:4px 0 0}}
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
.tick{{min-height:36px;font-size:12px;color:#c5ccd8;border-top:1px solid var(--line);margin-top:8px;padding-top:8px}}.tick.buzz{{animation:buzz .26s steps(2) 5;border-radius:6px}}@keyframes buzz{{0%{{background:#c8102e;color:#fff}}100%{{background:transparent}}}}.fdl{{font:800 19px Figtree,sans-serif;fill:#fff;paint-order:stroke;stroke:#1b2230;stroke-width:4px}}.tick b{{color:#fff}}
.leg{{display:flex;gap:12px;font-size:11px;color:var(--mut);margin-top:6px;flex-wrap:wrap}}.leg i{{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:-1px;font-style:normal}}
.flr .leg i:not(.mx){{box-shadow:0 0 0 2px #fff}}.leg .m2{{background:#3d6bff}}.leg .m3{{background:#7cc4ff}}.leg .mx{{width:auto;height:auto;color:#c5ccd8;font-weight:700}}
.court .d{{transform-box:fill-box;transform-origin:center;animation:pop .45s cubic-bezier(.3,1.6,.5,1) both}}
@keyframes pop{{from{{transform:scale(0);opacity:0}}to{{transform:scale(1);opacity:1}}}}
.court .ring{{transform-box:fill-box;transform-origin:center;animation:ring .7s ease-out both}}@keyframes ring{{from{{transform:scale(.4);opacity:.9}}to{{transform:scale(2.6);opacity:0}}}}
footer{{max-width:720px;margin:auto;padding:0 16px;color:var(--mut);font-size:13px}}footer:empty{{display:none}}

/* — wygląd v2: bez zaokrągleń, mocniejsze sekcje w barwach drużyn — */
*{{border-radius:0!important}}.clip .pl,.leg i,.full .fp,.md i,.qm{{border-radius:50%!important}}
main,.wrap{{max-width:760px}}
.game{{margin:0;border:0;border-top:6px solid var(--cw);background:#10141c}}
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
.night{{border-top:4px solid #2a3344;margin-top:26px;padding-top:6px}}main+.night.stand{{margin-top:0}}.stand h3{{margin-top:10px}}
.alerts{{max-width:720px;margin:14px auto 0;padding:0 16px}}
.al{{display:block;background:#140d0f;border-left:6px solid var(--ac);padding:12px 14px;margin:8px 0}}.al .ab{{margin-top:8px}}
.al .ak{{display:inline-block;font:800 12px Figtree,sans-serif;letter-spacing:1px;text-transform:uppercase;background:var(--ac);color:#0b0d12;padding:4px 7px}}
.al b{{display:flex;gap:6px;align-items:center;font:600 16px Figtree,sans-serif;flex-wrap:wrap}}.al p{{margin:4px 0 2px;color:#d0d6df;font-size:15px}}.al small{{color:var(--mut);font:12px Figtree,sans-serif}}
.stand .conf{{margin:6px 0 16px}}.stand h4{{margin:10px 0 6px;font-size:15px;font-weight:800;border-left:4px solid #3d9cff;padding-left:8px}}
.stand .tw{{overflow-x:auto;-webkit-overflow-scrolling:touch}}.stand table{{width:100%;min-width:0;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}}.stand td.tm b{{font-size:14px}}
.stand td,.stand th{{white-space:nowrap}}.stand th:nth-child(1){{width:30px}}.stand th:nth-child(n+3),.stand td:nth-child(n+3){{width:1%}}.stand th:nth-child(n+4),.stand td:nth-child(n+4){{padding-left:var(--sg);text-align:right}}.stand td.pos{{color:#4ade80}}.stand td.neg{{color:#f87171}}.stand th{{color:var(--mut);font-size:11px;font-weight:700;text-align:left;padding:4px}}
.stand table{{--sg:clamp(4px,calc(100vw - 417px),11px)}}.stand td{{padding:6px 4px;border-top:1px solid #222a38}}.stand td.tm>span{{display:flex;align-items:center;gap:8px}}.stand td.tm b{{font-weight:700}}
.stand tr.cut6 td{{border-bottom:2px solid #3d9cff}}.stand tr.cut10 td{{border-bottom:2px dashed #8c97a8}}
.stand td.rk{{white-space:nowrap;width:34px}}.stand td.rk i{{display:inline-block;width:10px;font-style:normal;font-size:8px;vertical-align:2px}}
.stand i.up{{color:#5fd38d}}.stand i.dn{{color:#ff7a7a}}.stand .nm{{text-align:right;color:#c5ccd8}}.stand th.nm{{text-align:right}}
.stand td.tm b{{white-space:nowrap}}
.stand .f5{{display:flex;gap:2px}}.stand .f5 i:last-child{{margin-left:4px}}.stand .f5 i{{font-style:normal;font-size:10px;font-weight:800;line-height:17px;width:15px;text-align:center;color:#fff;background:#8a2f35}}.stand .f5 i.w{{background:#2f8f5b}}
.stand .lg2{{color:var(--mut);font-size:12px;margin:0}}
.pog .k{{display:block;font:700 10px Figtree,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin-bottom:8px}}
.pgh{{display:flex;flex-wrap:wrap;gap:14px 22px;padding:12px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}}
.pgc{{min-width:0}}.pn{{display:flex;gap:10px;align-items:center}}.pn .sm{{width:44px;height:44px}}.pn b{{display:block;font-weight:800;font-size:16px}}.pn span{{font-size:12px;color:var(--mut)}}
.rl{{display:flex;align-items:center;gap:8px}}.rl i{{font:900 13px Figtree,sans-serif;font-style:normal;width:38px;height:38px;display:grid;place-items:center;background:#262d3b;color:#c5ccd8;clip-path:polygon(50% 0,100% 18%,100% 62%,50% 100%,0 62%,0 18%)}}.rl span{{font-size:12px;color:var(--mut)}}
.cl b{{display:block;font-weight:800;font-size:17px;color:var(--pc)}}.cl span{{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}}[hidden]{{display:none!important}}.wpc{{position:relative}}.wpw{{position:relative}}.wpw svg{{display:block;width:100%;height:auto;border-radius:10px;background:#0f1420;touch-action:pan-y;cursor:crosshair}}.wpw .wl{{position:absolute;left:6px;width:20px;height:20px;pointer-events:none;opacity:.95}}.wpw .wl .xs{{width:20px;height:20px}}.wpw .wl.h{{top:6px}}.wpw .wl.a{{bottom:6px}}.wcur{{opacity:0}}.mkk{{fill:#fbbf24;stroke:#0b0d12;stroke-width:1.5}}.mkl{{fill:#fff;stroke:#0b0d12;stroke-width:1.5}}.mkn{{fill:#f87171;stroke:#0b0d12;stroke-width:1.5}}.wtip{{position:absolute;top:6px;left:0;opacity:0;transition:opacity .15s;background:rgba(11,13,18,.9);border:1px solid var(--line);border-radius:8px;padding:3px 8px;font-size:12px;font-weight:700;white-space:nowrap;pointer-events:none;font-variant-numeric:tabular-nums}}.wpq{{position:relative;height:64px;margin-top:4px;font-size:11px;color:var(--mut)}}.wpq span{{position:absolute;transform:translateX(-50%);text-align:center;line-height:1.3;white-space:nowrap}}.wpq em{{display:block;font-style:normal;font-size:13px;color:#8b93a3;font-variant-numeric:tabular-nums}}.wpq em b{{font-weight:800;color:#c5ccd8}}.qbs{{position:relative;display:block;height:28px;margin-top:3px}}.qbs::before{{content:"";position:absolute;left:50%;top:50%;width:16px;height:1px;margin-left:-8px;background:#3a4354}}.qbs s{{position:absolute;left:50%;width:10px;margin-left:-5px}}.qbs s.u{{bottom:50%}}.qbs s.d{{top:50%}}.qbs u{{position:absolute;left:calc(50% + 10px);top:50%;transform:translateY(-50%);text-decoration:none;font-size:10px;font-weight:800;font-style:normal}}.wps{{display:flex;flex-wrap:wrap;gap:6px 14px;margin:8px 0 2px;font-size:12px;color:var(--mut)}}.wps b{{color:#eef1f6;font-weight:800}}.wst{{stroke:#fff;stroke-opacity:.75;stroke-width:1;stroke-dasharray:2 2}}.wdt{{fill:#fff;stroke:#0b0d12;stroke-width:1.2}}.wpin{{cursor:pointer}}.wyt{{display:block;margin-top:4px;font-size:13px;font-weight:700;color:#9ecbff}}.wyt span{{font-weight:500;color:var(--mut)}}.wpk{{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:9px}}.wpk li{{position:relative;padding-left:30px;min-height:22px;font-size:13.5px;line-height:1.45;color:#c5ccd8}}.wpk li b{{color:#fff}}.wb{{position:absolute;left:0;top:0;width:21px;height:21px;display:grid;place-items:center;font-style:normal;font-size:15px;line-height:1}}.wsw{{position:absolute;left:3px;top:4px;width:14px;height:14px;opacity:.85}}.wem{{font-size:15px;text-anchor:middle;dominant-baseline:central}}.wrl{{font:800 10px Figtree,sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central;stroke:#0b0d12;stroke-width:3px;paint-order:stroke}}.wpn{{font-size:11px;line-height:1.4;color:var(--mut);margin:10px 0 4px}}.quiz{{max-width:720px;margin:10px auto 0;padding:0 16px}}.qz{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 14px 12px}}.qk{{font-size:12px;letter-spacing:.6px;text-transform:uppercase;color:var(--mut);font-weight:700}}.qz h3{{margin:2px 0 10px;font-size:20px;line-height:1.2}}.qg{{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:12px;align-items:center}}.qg svg{{display:block;width:100%;height:auto;border-radius:10px}}.qo{{display:grid;gap:7px}}.qo button{{font:700 14px/1.25 Figtree,sans-serif;color:#eef1f6;background:#1d2330;border:1px solid var(--line);border-radius:12px;padding:10px;text-align:left;cursor:pointer}}.qo button.ok{{background:#14532d;border-color:#22c55e}}.qo button.no{{background:#4c1d1d;border-color:#ef4444}}.qo button:disabled{{cursor:default}}.qo button:disabled:not(.ok):not(.no){{opacity:.55}}.qo .qhint{{font:600 13px Figtree,sans-serif;background:none;border:0;color:#9aa4b5;padding:2px 2px}}.qht{{font-size:13px;line-height:1.35;color:#ffd84d;padding:0 2px}}.qleg{{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:8px;font-size:11px;color:var(--mut)}}.qleg span{{display:inline-flex;align-items:center;gap:5px}}.qm{{width:10px;height:10px;border-radius:50%;background:#ffb547;display:inline-block}}.qx{{font-style:normal;font-weight:800;color:#8c97a8}}.qr{{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}}.qv{{margin:0 0 10px;font-weight:800;font-size:16px}}.qwho{{display:flex;gap:10px;align-items:center}}.qwho .xs{{width:34px;height:34px;flex:none}}.qwho b{{font-size:16px}}.qwho span{{color:var(--mut);font-size:13px}}.qwho small{{display:block;color:#c5ccd8;font-size:13px;margin-top:2px}}.qgo{{display:inline-block;margin-top:10px;font-weight:700;font-size:14px;color:#9ecbff}}.qs{{margin:8px 0 0;font-size:13px;color:#ffd84d}}.qs:empty{{display:none}}.ans{{display:flex;gap:6px;margin-bottom:8px}}.ans button{{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;font:700 13px Figtree,sans-serif;color:#c5ccd8;background:#1d2330;border:1px solid var(--line);padding:7px 6px;cursor:pointer;white-space:nowrap}}.ans button .xs{{width:20px;height:20px}}.ans button.on{{color:#fff;border-color:#fff;background:#283043}}.anw svg{{display:block;width:100%;height:auto;background:#0f1420;cursor:pointer}}.ane{{color:#0b0d12;opacity:.62;transition:opacity .15s}}.anj{{font:900 10px Figtree,sans-serif;text-anchor:middle;dominant-baseline:central;pointer-events:none}}.anw.f .ane{{opacity:.06}}.anw.f .ane.out{{color:#b45309;opacity:1}}.anw.f .ane.in{{color:#1d4ed8;opacity:1}}.anl{{font:800 11px Figtree,sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central;stroke:#0b0d12;stroke-width:3px;paint-order:stroke;pointer-events:none}}.ann{{transition:opacity .15s}}.ann circle{{stroke:#0b0d12;stroke-width:2}}.ann.hub circle{{stroke:#fff;stroke-width:2.5}}.anw.f .ann.hub:not(.on) circle{{stroke:#0b0d12;stroke-width:2}}.anw.f .ann{{opacity:.3}}.anw.f .ann.on,.anw.f .ann.nb{{opacity:1}}.ann.on circle{{stroke:#fff;stroke-width:3}}.ant{{font:800 11px Figtree,sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central;stroke:#0b0d12;stroke-width:3.2px;paint-order:stroke}}.anx{{margin:8px 0 0;font-size:13px;line-height:1.45;color:#c5ccd8;min-height:38px}}.dfh{{margin:0 0 8px;font-size:14px;color:#c5ccd8}}.dfh b{{color:#fff;font-size:16px}}.dft{{margin:4px 0 6px;font-size:13px;color:#eef1f6}}.dft small{{font-weight:500;color:#8b93a3}}.dfg{{display:grid;grid-template-columns:1fr 1fr;gap:8px}}.dfp{{background:#141a26;padding:0 0 8px;text-align:center}}.dfp svg{{display:block;width:100%;height:auto}}.dfp b{{display:block;margin-top:6px;font-size:12px;color:#8b93a3;font-weight:700}}.dfp span{{font-size:13px;color:#c5ccd8;font-variant-numeric:tabular-nums}}.dfp em{{font-style:normal;font-weight:900;font-size:22px;margin-right:4px}}.dfd{{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;margin-top:10px;padding:10px;background:#151b27;text-align:center}}.dfd b{{display:block;font-size:24px;font-weight:900;color:#fff;font-variant-numeric:tabular-nums}}.dfd div:first-child b{{color:var(--tc)}}.dfd small{{font-size:11px;color:#8b93a3}}.dfd i{{font-style:normal;color:#5b6577;font-weight:800}}.dfd span{{grid-column:1/-1;font-size:12px;color:#8b93a3}}.dfs{{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}}.dfs div{{background:#151b27;padding:7px 4px;text-align:center}}.dfs b{{display:block;font-size:18px;color:#fff;font-variant-numeric:tabular-nums}}.dfs small{{font-size:11px;color:#8b93a3}}.l2yt{{display:flex;align-items:center;gap:9px;margin:0 0 10px;padding:9px 11px;background:#1d2330;border:1px solid var(--line);color:#eef1f6;text-decoration:none}}.l2yt span{{color:#ff4e45;font-size:15px}}.l2yt b{{flex:1;font-size:14px;line-height:1.3}}.l2yt small{{color:#8b93a3;font-size:12px;white-space:nowrap}}.l2h{{font-size:13px;line-height:1.5;color:#c5ccd8;margin:0 0 8px}}.l2h b{{color:#fff}}.l2b{{position:relative}}.l2b svg{{display:block;width:100%;height:auto;cursor:pointer}}.l2lg{{position:absolute;left:50%;top:51.64%;width:10.5%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none}}.l2lg.big{{width:18%}}.l2lg.sm{{width:6%}}.l2bar{{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 6px}}.l2sd{{display:flex;justify-content:space-between;margin-top:4px;font-size:12px;font-weight:800}}.l2p text{{font:900 27px Figtree,sans-serif;text-anchor:middle;dominant-baseline:central;pointer-events:none}}.l2p{{transition:opacity .25s}}.l2p.hid{{opacity:0!important}}.l2pop{{font:900 40px Figtree,sans-serif;stroke:#0b0d12;stroke-width:6px;paint-order:stroke;pointer-events:none}}.l2ban{{font:900 46px Figtree,sans-serif;fill:#fff;stroke:#0b0d12;stroke-width:8px;paint-order:stroke;pointer-events:none}}.l2fx{{pointer-events:none}}.l2.f .l2p{{opacity:.2}}.l2.f .l2p.on{{opacity:1}}.l2p.on circle{{stroke:#fff;stroke-width:6}}.l2sb{{display:flex;gap:8px;align-items:center;background:rgba(11,13,18,.85);border:1px solid var(--line);padding:3px 9px;font:800 13px Figtree,sans-serif;font-variant-numeric:tabular-nums;color:#fff;pointer-events:none}}.l2sb time{{color:#ffd84d}}.l2go{{font:700 12px Figtree,sans-serif;color:#eef1f6;background:rgba(29,35,48,.92);border:1px solid var(--line);padding:5px 9px;cursor:pointer}}.l2cap{{min-height:40px;margin-top:6px;padding:7px 9px;background:#151b27;font-size:13.5px;line-height:1.4;color:#eef1f6}}.l2cap:empty{{display:none}}.l2cap small{{display:block;font-size:12px;color:#8b93a3}}.l2cap .l2n{{vertical-align:0}}.l2l{{list-style:none;margin:10px 0 0;padding:0}}.l2r{{display:grid;grid-template-columns:46px 4px 22px minmax(0,1fr) auto;gap:0 7px;align-items:start;padding:6px 4px;border-bottom:1px solid #1f2633;font-size:13.5px;line-height:1.4;color:#c5ccd8;cursor:pointer}}.l2r time{{font-weight:800;color:#8b93a3;font-variant-numeric:tabular-nums;font-size:12.5px;padding-top:1px}}.l2d{{align-self:stretch;width:4px;font-style:normal}}.l2i{{text-align:center}}.l2t small{{display:block;font-size:12px;color:#8b93a3}}.l2s{{font-weight:700;font-variant-numeric:tabular-nums;color:#8b93a3;white-space:nowrap}}.l2s b{{font-weight:900}}.l2r.q{{font-size:12.5px;color:#8b93a3;padding:4px}}.l2r.gd{{background:rgba(255,216,77,.07)}}.l2r.gd small{{color:#ffd84d}}.l2r.on{{background:#243047}}.l2r.l2e{{cursor:default;color:#fff;border-bottom:0}}.l2r.l2e .l2s{{color:#fff;font-weight:900}}.l2n{{display:inline-grid;place-items:center;min-width:18px;height:18px;margin-right:5px;font:900 11px Figtree,sans-serif;font-style:normal;color:var(--c);border:2px solid var(--c);vertical-align:1px;border-radius:50%!important;box-sizing:border-box}}.l2n.m{{background:var(--c);color:var(--t)}}.l2a{{margin-top:12px;padding:10px;background:#151b27;font-size:13px;line-height:1.45;color:#c5ccd8}}.l2a h5{{margin:0 0 6px;font-size:13px;color:#fff}}.l2a div{{margin:3px 0}}.l2a span{{color:#8b93a3}}.l2a p{{margin:6px 0 0;font-size:11px;color:var(--mut)}}.tomap{{display:block;width:100%;margin:14px 0 2px;font:700 14px Figtree,sans-serif;color:#eef1f6;background:#1d2330;border:1px solid var(--line);border-radius:12px;padding:11px 12px;cursor:pointer}}
.mds{{display:flex;gap:12px;flex-wrap:wrap}}.md{{display:flex;align-items:center;gap:7px;max-width:150px}}.md span{{font-size:11px;line-height:1.2;color:#c5ccd8}}
.md i{{flex:none;width:32px;height:32px;display:grid;place-items:center;font:900 12px Figtree,sans-serif;font-style:normal;color:#0b0d12;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18)}}
.md i.gold{{background:radial-gradient(circle at 35% 30%,#fff3b0,#f2c230 55%,#c9970e)}}.md i.silver{{background:radial-gradient(circle at 35% 30%,#ffffff,#cfd8e3 55%,#9aa6b5)}}.md i.bronze{{background:radial-gradient(circle at 35% 30%,#ffd2b0,#e08a4f 55%,#b0602a)}}
.pog .st{{margin:12px 0 10px}}.pog .st small{{text-transform:none;letter-spacing:0;font-weight:500}}
.pgs{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 16px;padding-bottom:12px;border-bottom:1px solid var(--line)}}
.pgs b{{display:block;font-weight:800;font-size:17px;margin-bottom:2px}}.pgs b em{{font-style:normal;font-weight:600;font-size:11px;color:var(--mut)}}
.pgs .pgs .pgs .pgs .pgs @media(min-width:600px){{.pgs{{grid-template-columns:repeat(5,1fr)}}}}
.pgs .pgs .l{{font-size:10px;letter-spacing:.06em;color:var(--mut);text-transform:uppercase}}.pgs .l small{{text-transform:none;letter-spacing:0;color:#7d8798}}
.tps{{display:grid;gap:0;padding:0}}@media(min-width:700px){{.tps{{grid-template-columns:1fr 1fr;align-items:start}}}}
.tp{{background:linear-gradient(160deg,var(--tb),color-mix(in srgb,var(--tb) 40%,#0b0d12));padding:14px 16px 8px;border-top:0}}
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
.sec .sbody{{padding-bottom:10px}}.sec.s-box .sbody,.sec.s-tp .sbody{{padding-bottom:0}}.game .sec .box{{margin:0;border:0;border-radius:0;background:none}}.sec .bx{{background:linear-gradient(160deg,var(--tb),color-mix(in srgb,var(--tb) 40%,#0b0d12));padding:12px 12px 8px}}.sec .bx td,.sec .bx th{{border-color:rgba(255,255,255,.14)}}.sec .sbody>.blk>h4:first-child{{display:none}}.sec .sbody>.blk{{border-top:0}}
.night.tonight{{padding-top:0}}.tonight h3{{margin-top:6px;line-height:1.2}}
.totop{{display:block;max-width:720px;margin:14px auto 6px;padding:14px 16px;text-align:center;color:var(--ink);text-decoration:none;font-weight:800;background:#121722;border:1px solid #222a38}}
.tonight .tnl{{display:grid;grid-template-columns:1fr;gap:6px}}@media(min-width:600px){{.tonight .tnl{{grid-template-columns:1fr 1fr}}}}
.tonight .tr{{display:grid;grid-template-columns:52px 1fr 52px;align-items:center;padding:8px 10px;background:#121722;border-left:4px solid #2a3140;font-variant-numeric:tabular-nums}}
.tonight .tr.e{{border-left-color:#2f8f5b;background:#122019}}.tonight time{{font-weight:900;font-size:16px}}.tonight .mu{{display:flex;align-items:center;justify-content:center;gap:8px}}.tonight .tr.e time{{color:#5fd38d}}
.tonight .xs{{width:22px;height:22px}}.tonight b{{font-weight:800;color:var(--ink)}}.tonight .mu>span{{color:var(--mut);font-size:12px}}
#sb{{position:fixed;left:0;right:0;top:0;z-index:50;padding-top:env(safe-area-inset-top);background:#0b0d12;box-shadow:0 2px 10px #0008;transform:translateY(-110%);transition:transform .18s ease}}#sb.on{{transform:none}}
#sb a{{display:flex;align-items:center;justify-content:center;gap:9px;height:40px;color:var(--ink);text-decoration:none;font-weight:800;font-variant-numeric:tabular-nums}}
#sb .xs{{width:24px;height:24px;filter:drop-shadow(0 1px 3px #0009)}}#sb b{{font-size:13px;color:rgba(255,255,255,.85)}}#sb span{{font-size:18px;color:rgba(255,255,255,.6);text-shadow:0 1px 3px #0008}}#sb u{{text-decoration:none;color:#fff}}
.asim{{padding-top:10px}}.asw{{position:relative}}.asw canvas{{display:block;width:100%;background:#0a0d13;touch-action:manipulation;cursor:pointer}}
.asbug{{position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:5px;background:rgba(8,10,15,.8);border:1px solid rgba(255,255,255,.12);padding:3px 8px;font:800 13px Figtree,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none}}
.asbug .xs{{width:18px;height:18px}}.asbug span{{color:var(--mut)}}.asbug .bq{{font-style:normal;font-weight:700;font-size:11px;color:#c5ccd8;margin-left:3px;padding-left:7px;border-left:1px solid rgba(255,255,255,.2);white-space:nowrap}}
.asbug b{{transition:color .2s}}.asbug[data-me=a].hit .ba,.asbug[data-me=h].hit .bh{{color:#fbbf24;animation:asp .5s cubic-bezier(.3,1.6,.5,1)}}@keyframes asp{{from{{transform:scale(1.6)}}to{{transform:scale(1)}}}}
.ascn{{position:absolute;right:8px;top:8px;font:800 12px Figtree,sans-serif;color:#c5ccd8;background:rgba(8,10,15,.75);padding:3px 7px;pointer-events:none;font-variant-numeric:tabular-nums}}.ascn:empty{{display:none}}
.ascam{{position:absolute;right:8px;bottom:6px;font:700 11px Figtree,sans-serif;color:#eef1f6;background:rgba(8,10,15,.72);border:1px solid rgba(255,255,255,.2);padding:4px 8px;cursor:pointer}}.asim:not(.run) .ascam{{display:none}}
.aswm{{position:absolute;left:8px;bottom:6px;font:700 10px Figtree,sans-serif;color:rgba(255,255,255,.42);letter-spacing:.3px;pointer-events:none}}
.asctl{{display:flex;align-items:center;gap:8px;margin-top:8px}}.asb{{flex:none;width:34px;height:30px;display:grid;place-items:center;background:#1d2330;border:1px solid var(--line);color:#eef1f6;cursor:pointer;padding:0}}
.asg{{flex:1;display:flex;gap:3px;align-items:center;height:30px}}.asg button{{flex:1;height:30px;padding:0;border:0;cursor:pointer;display:flex;align-items:center;background:linear-gradient(#2a3242,#2a3242) center/100% 4px no-repeat}}.asg i{{display:block;height:4px;width:0;background:#fbbf24}}
.ask{{flex:none;display:inline-flex;align-items:center;gap:5px;font:700 12px Figtree,sans-serif;color:#c5ccd8;background:#1d2330;border:1px solid var(--line);padding:6px 9px;cursor:pointer;white-space:nowrap}}
.ascap{{margin-top:7px;min-height:42px}}.ast{{margin:0;font-size:15px;line-height:1.3}}.ast b{{font-weight:800}}.asd{{margin:2px 0 0;font-size:12.5px;line-height:1.4;color:var(--mut)}}
.asum{{margin-top:8px}}.asf{{display:flex;flex-wrap:wrap;gap:6px}}.asf button{{display:inline-flex;align-items:center;gap:6px;font:700 13px Figtree,sans-serif;color:#c5ccd8;background:#1d2330;border:1px solid var(--line);padding:6px 10px;cursor:pointer}}
.asf button.on{{background:#eef1f6;color:#0b0d12}}.asim .nb{{display:inline-grid;place-items:center;min-width:20px;height:17px;padding:0 3px;flex:none;font:900 11px Figtree,sans-serif;font-style:normal;background:var(--tc);color:var(--tj);font-variant-numeric:tabular-nums}}
.asl{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px}}@media(min-width:560px){{.asl{{grid-template-columns:repeat(4,minmax(0,1fr))}}}}
.asl button{{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 6px;text-align:left;font:600 13px Figtree,sans-serif;color:#eef1f6;background:#151a25;border:1px solid var(--line);padding:6px 8px;cursor:pointer}}
.asl small{{grid-column:1/3;color:var(--mut);font-size:11px;font-variant-numeric:tabular-nums}}.asl b{{display:flex;align-items:center;gap:5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}.asl em{{font-style:normal;font-weight:800;color:#fbbf24}}
.asp{{display:block;width:100%;margin-top:10px;font:800 14px Figtree,sans-serif;color:#0b0d12;background:#fbbf24;border:0;padding:10px 12px;cursor:pointer}}
.court .slam{{font:900 30px Figtree,sans-serif;letter-spacing:1px;paint-order:stroke;stroke:#0b0d12;stroke-width:5px;transform-box:fill-box;transform-origin:center;animation:slam .7s cubic-bezier(.2,1.6,.4,1) both}}
@keyframes slam{{0%{{transform:scale(.2) rotate(-8deg);opacity:0}}25%{{transform:scale(1.25) rotate(-4deg);opacity:1}}70%{{transform:scale(1) rotate(-4deg);opacity:1}}100%{{transform:scale(1.05) rotate(-4deg);opacity:0}}}}
{(sim3d_embed.CSS if (ASIM_ON and any(g.get("sim") for g in d["games"])) or d.get("reel") else "")}{(sim3d_embed.REEL_CSS if d.get("reel") else "")}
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
<script>document.addEventListener("click",function(ev){{var b=ev.target.closest(".tomap");if(!b)return;var a=b.closest("article"),d=a&&a.querySelector("details.s-map");if(!d)return;d.open=true;
var n=b.getAttribute("data-p");[].forEach.call(d.querySelectorAll(".sbtn button[data-p]"),function(x){{if(x.getAttribute("data-p")===n)x.click()}});d.scrollIntoView({{behavior:"smooth",block:"start"}})}});</script>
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
<script>/* sieć asyst: przełącznik drużyn + dotknięcie zawodnika (złote = jego podania, niebieskie = do niego) */
document.querySelectorAll(".an").forEach(function(a){{a.querySelectorAll(".ans button").forEach(function(b){{b.addEventListener("click",function(){{var t=b.getAttribute("data-t");
a.querySelectorAll(".ans button").forEach(function(x){{x.classList.toggle("on",x===b)}});a.querySelectorAll(".anw").forEach(function(w){{w.hidden=w.getAttribute("data-t")!==t}})}})}});
a.querySelectorAll(".anw").forEach(function(w){{var on=null,info=w.querySelector(".anx"),def=info.textContent;w.querySelectorAll(".ann").forEach(function(n){{n.addEventListener("click",function(){{var i=n.getAttribute("data-i");on=(on===i)?null:i;
w.classList.toggle("f",on!==null);var nb={{}};w.querySelectorAll(".ane").forEach(function(e){{var o=on!==null&&e.getAttribute("data-a")===on,r=on!==null&&e.getAttribute("data-b")===on;e.classList.toggle("out",o);e.classList.toggle("in",r);
if(o)nb[e.getAttribute("data-b")]=1;if(r)nb[e.getAttribute("data-a")]=1}});w.querySelectorAll(".ann").forEach(function(x){{var j=x.getAttribute("data-i");x.classList.toggle("on",j===on);x.classList.toggle("nb",!!nb[j])}});
info.textContent=on===null?def:n.getAttribute("data-x")}})}})}})}});</script>
<script>/* przebieg meczu: suwak (dotyk przesuwa w poziomie, pionowe przewijanie działa dalej) */
(function(){{function fm(t,T){{var q,r;if(t<2880){{q=Math.floor(t/720)+1;r=q*720-t}}else{{var o=Math.min(Math.floor((t-2880)/300),Math.max(0,Math.floor((T-2880)/300)-1));q=5+o;r=2880+(o+1)*300-t}}
var l=q<=4?"Q"+q:(q===5?"OT":"OT"+(q-4)),m=Math.floor(r/60),s=Math.floor(r%60);return l+" "+m+":"+(s<10?"0":"")+s}}
document.querySelectorAll(".wpc").forEach(function(w){{var P=w.getAttribute("data-p").split(";").map(function(x){{return x.split(",").map(Number)}}),T=+w.getAttribute("data-t"),A=w.getAttribute("data-a"),H=w.getAttribute("data-h");
var sv=w.querySelector("svg"),cur=w.querySelector(".wcur"),tip=w.querySelector(".wtip"),hd=null;
function show(ev){{var r=sv.getBoundingClientRect();if(!r.width)return;at(Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width)),r)}}
function at(f,r){{var t=f*T,lo=0,hi=P.length-1;
while(lo<hi){{var md=(lo+hi+1)>>1;if(P[md][0]<=t)lo=md;else hi=md-1}}var p=P[lo],x=(f*400).toFixed(1);cur.setAttribute("x1",x);cur.setAttribute("x2",x);cur.style.opacity=.85;
tip.textContent=fm(t,T)+" · "+A+" "+p[2]+":"+p[3]+" "+H+" · "+(p[1]>=500?H+" "+Math.round(p[1]/10):A+" "+Math.round((1000-p[1])/10))+"%";tip.style.opacity=1;
var tw=tip.offsetWidth;tip.style.left=Math.max(0,Math.min(r.width-tw,f*r.width-tw/2))+"px";clearTimeout(hd);hd=setTimeout(function(){{cur.style.opacity=0;tip.style.opacity=0}},2500)}}
sv.addEventListener("pointerdown",show);sv.addEventListener("pointermove",show);
w.querySelectorAll(".wpin").forEach(function(p){{p.addEventListener("pointerdown",function(ev){{ev.stopPropagation();at(+p.getAttribute("data-t")/T,sv.getBoundingClientRect())}});p.addEventListener("pointermove",function(ev){{ev.stopPropagation()}})}})}})}})();</script>
<script>/* ☕ zagadka: wynik zapamiętany w tej przeglądarce, seria trafionych dni z rzędu */
(function(){{var z=document.querySelector(".qz");if(!z)return;var K=z.getAttribute("data-k"),A=+z.getAttribute("data-a"),bs=z.querySelectorAll(".qo button[data-i]"),r=z.querySelector(".qr"),hb=z.querySelector(".qhint"),ht=z.querySelector(".qht");
function ld(){{try{{return JSON.parse(localStorage.getItem("mbquiz")||"{{}}")||{{}}}}catch(e){{return{{}}}}}}function sv(o){{try{{localStorage.setItem("mbquiz",JSON.stringify(o))}}catch(e){{}}}}
function prev(k){{var d=new Date(k+"T12:00:00Z");d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)}}
function done(i,fresh){{var s=ld(),ok=i===A;bs.forEach(function(b){{var j=+b.getAttribute("data-i");b.disabled=true;if(j===A)b.classList.add("ok");else if(j===i)b.classList.add("no")}});
if(fresh){{s.streak=ok?((s.last===prev(K)&&s.lastok)?(s.streak||0)+1:1):0;s.last=K;s.lastok=ok;s.ans=s.ans||{{}};s.ans[K]=i;var ks=Object.keys(s.ans).sort();while(ks.length>30)delete s.ans[ks.shift()];sv(s)}}
z.querySelector(".qv").textContent=ok?"✅ Brawo, dobrze!":"❌ Nie tym razem — to on:";var n=(s.last===K&&s.lastok)?(s.streak||0):0;
z.querySelector(".qs").textContent=n>=2?"🔥 Seria: "+n+" dni z rzędu":"";r.hidden=false;hb.hidden=true;ht.hidden=false}}
bs.forEach(function(b){{b.addEventListener("click",function(){{done(+b.getAttribute("data-i"),true)}})}});hb.addEventListener("click",function(){{ht.hidden=false;hb.hidden=true}});
var s=ld();if(s.ans&&s.ans[K]!==undefined)done(s.ans[K],false)}})();</script>
<script>''' + open(os.path.join(HERE, 'shot.js'), encoding='utf-8').read() + '''</script>''' + (('<script>' + open(os.path.join(HERE, 'sim.js'), encoding='utf-8').read() + '</script>' + sim3d_embed.boot()) if ASIM_ON and any(g.get("sim") for g in d["games"]) else '') + (sim3d_embed.reel_boot() if d.get("reel") else '') + (('<script>' + open(os.path.join(HERE, 'l2m.js'), encoding='utf-8').read() + '</script>') if any(g.get("l2m") for g in d["games"]) else '') + '''
</body></html>'''


if __name__ == "__main__":
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    open(sys.argv[2], "w", encoding="utf-8").write(build(d))
    print("ok", len(open(sys.argv[2]).read()) // 1024, "KB")
