"""Akcja z meczu w formacie silnika 3D: barwy drużyn, kto brał udział i skąd rzut (reel_play), parkiet hali (parkiet).
Korzysta ze strony porannej (src/build.py) tylko do odczytu: barwy, nazwy, wzory parkietów."""
import base64
import hashlib
import io
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(os.path.dirname(HERE), "src")
sys.path.insert(0, SRC)
import build  # noqa: E402

WOOD = ("#c48a52", "#b97e47", "#cd9560")  # własne odcienie parkietu (nie kopiujemy prawdziwych parkietów)


def team_cols(me, op, h, a):
    """Barwy do animacji 3D (jak asim): drużyna z piłką, rywal (wyraźnie inny), gospodarze (hala), goście."""
    c, co = build.vis(me), build.vis(op)
    if sum(abs(x - y) for x, y in zip(build.rgb(c), build.rgb(co))) < 150:  # obrońcy muszą się odróżniać od atakujących
        co = build.C[op][1] if build.lum(build.C[op][1]) > 0.14 and sum(abs(x - y) for x, y in zip(build.rgb(c), build.rgb(build.C[op][1]))) >= 150 else "#e5e7eb"
    c2 = build.C[me][1] if sum(abs(x - y) for x, y in zip(build.rgb(build.C[me][1]), build.rgb(c))) > 120 else "#e5e7eb"
    co2 = build.C[op][1] if sum(abs(x - y) for x, y in zip(build.rgb(build.C[op][1]), build.rgb(co))) > 120 else "#e5e7eb"
    hs = sum(map(ord, h))
    return dict(c=c, c2=c2, co=co, co2=co2, jt="#ffffff" if build.lum(c) < 0.6 else "#0b0d12", hc=build.C[h][0], hc2=build.C[h][1], vc=build.C[a][0], vc2=build.C[a][1],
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


def parkiet_svg(home, arena=""):
    """Cały parkiet gospodarzy bez kosza jako samodzielny obraz SVG (drewno, logo, małe logo, czcionka w środku). Ten sam wzór co na stronie."""
    st = build.ICONIC.get(home, {})
    b64 = lambda f: base64.b64encode(open(f, "rb").read()).decode()  # noqa: E731
    tex = st.get("tex") or "wood"
    out = ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-60 -64 1060 608" width="2120" height="1216">']
    out.append('<style>@font-face{font-family:"MBCourt";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:700 900;'
               'font-stretch:62%% 125%%}</style>' % b64(os.path.join(SRC, "archivo-court.woff2")))
    out.append('<image href="data:image/jpeg;base64,%s" x="-60" y="-64" width="1060" height="608" preserveAspectRatio="none"/>' % b64(os.path.join(HERE, "drewno", tex + ".jpg")))
    out.append(build.floor_svg(home, arena, hoops=False))
    lg = build.LOGO.get(home)
    if lg and not st.get("logo_img"):  # logo na środku (jak nakładka .l2lg na tablicy)
        w_ = 190.8 if st.get("logo") == "big" else 111.3
        out.append('<image href="%s" x="%.1f" y="%.1f" width="%.1f" height="%.1f"/>' % (lg, 470 - w_ / 2, 250 - w_ / 2, w_, w_))
    for mx, mz, mr in st.get("mini", ()) if lg else ():
        out.append('<image href="%s" x="%.1f" y="%.1f" width="63.6" height="63.6" transform="rotate(%d %d %d)"/>' % (lg, mx - 31.8, mz - 31.8, mr, mx, mz))
    out.append("</svg>")
    return "".join(out)


def parkiet(home, arena=""):
    """Parkiet hali jako obraz WebP 2048×1024 (zwykły obraz, bo Safari nie wpuszcza SVG do WebGL): src/floors3d/<drużyna>-<skrót>.webp.
    Gotowe są wszystkie 30 hal; gdy wzór lub nazwa hali się zmieni, obok powstaje nowy (playwright). Starych plików nie usuwamy: korzystają z nich
    wydania 25–29 grudnia w archiwum."""
    svg = parkiet_svg(home, arena)
    key = hashlib.sha1(svg.encode()).hexdigest()[:10]
    d_ = os.path.join(SRC, "floors3d")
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
            from PIL import Image
            Image.open(io.BytesIO(png)).convert("RGB").save(f, "WEBP", quality=78, method=6)
        except Exception as ex:  # noqa: BLE001
            print("parkiet:", home, ex)
            return None
    return f
