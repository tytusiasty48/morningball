"""Gra „Zagraj akcję” (gra/index.html, prototyp z jedną akcją): kontra Flagga z 29.12 na nowym silniku. Ma własne kopie silnika, modelu i parkietu,
więc zmiany na stronie głównej, próbnej i w model/ jej nie ruszają. Poranny przebieg jej nie odświeża.
Użycie (po npm run build w src/sim3d i python3 src/proba.py): python3 src/gra_strona.py"""
import html
import json
import os
import re
import shutil

import sim3d_embed as E

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.join(ROOT, "src", "gra")
OUT = os.path.join(ROOT, "gra")
src = open(os.path.join(ROOT, "proba", "index.html"), encoding="utf-8").read()
D = json.loads(html.unescape(re.search(r'data-j="([^"]*)"', src).group(1)))
FL = json.loads(html.unescape(re.search(r'data-floors="([^"]*)"', src).group(1)))
g = next(i for i, x in enumerate(D["games"]) if x["home"] == "DAL")
i = next(o[1] for o in D["order"] if o[0] == g)
W, p = D["games"][g], D["games"][g]["plays"][i]
assert p["n"] == "Flagg" and p["pa"][1] == "Marshall" and p["tr"]["o"][1] == "Conwell" and p["tr"]["tk"] == "pass" and (p["a"], p["h"]) == (15, 32) and p["w"] == "1. kwarta, 2:33"
D1 = dict(D, games=[dict(W, plays=[p])], order=[[0, 0]])
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
for a, b in ((E.LIB2, "silnik.js"), (E.MODEL, "zawodnik.js"), (os.path.join(ROOT, FL[g]), "parkiet.webp")):
    shutil.copy(a, os.path.join(OUT, b))
css = re.search(r"(\.lgo\{[^}]*\})", src)
logos = "".join(re.search(r"\.L%s\{[^}]*\}" % t, src).group(0) for t in ("DAL", "MIA"))
LEAD = "29 grudnia, Miami w Dallas, 1. kwarta. W meczu skończyło się wsadem na 32:15. Teraz ty prowadzisz tę akcję."
NOTE = ("<p><b>To jest gra.</b> Punkty, rundy, zwody Marshalla, rywale na jego drodze i nieudane zagrania są zmyślone i nie mają nic wspólnego z przebiegiem meczu.</p>"
        "<p><b>Prawdziwe, z zapisu ESPN:</b> w 1. kwarcie meczu Miami w Dallas (29 grudnia, 2:33 do końca) Flagg przechwycił podanie Conwella, a cztery sekundy później skończył wsadem podanie nad obręcz od Marshalla. "
        "Dallas prowadziło po tym 32:15. Z danych są też nazwiska, numery, wzrost i waga, zawodnicy na parkiecie i hala.</p>"
        "<p><b>Umowne:</b> tory i tempo biegu, pierwsze podanie Flagga do Marshalla, to, kto kogo krył, twarze, fryzury w uproszczeniu, buty, publiczność i dźwięk. Stroje są w barwach drużyn i z logo klubu, ale z naszym wzorem, bez znaków producenta i sponsorów.</p>"
        "<p>Ruchy, także zwody, to nagrania motion capture z bazy CMU, ciało zawodnika pochodzi z modelu MakeHuman, a wzór piłki i siatka kosza z modeli Mint (CC0). Rekord zapisuje się tylko w tej przeglądarce.</p>")
s = open(os.path.join(HERE, "gra.html"), encoding="utf-8").read()
js = open(os.path.join(HERE, "gra.js"), encoding="utf-8").read().replace("@@V@@", E.version(E.LIB2)).replace("@@VM@@", E.version(E.MODEL))
for k, v in {"FONTS": "".join(re.findall(r'<link[^>]*fonts\.g[^>]*>', src)), "LOGOS": logos, "CSS": open(os.path.join(HERE, "gra.css"), encoding="utf-8").read(), "LG": "".join('<i class="L%s" data-t="%s"></i>' % (t, t) for t in ("DAL", "MIA")),
             "DATA": html.escape(json.dumps(D1, ensure_ascii=False, separators=(",", ":")), quote=True), "FLOORS": html.escape(json.dumps(["parkiet.webp"]), quote=True), "LEAD": LEAD, "NOTE": NOTE, "JS": js}.items():
    assert s.count("@@%s@@" % k) == 1, k
    s = s.replace("@@%s@@" % k, v)
assert "@@" not in s
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)
print("gra/index.html", len(s) // 1024, "KB; razem", sum(os.path.getsize(os.path.join(r, f)) for r, _, F in os.walk(OUT) for f in F) // 1024, "KB; silnik", E.version(E.LIB2), "model", E.version(E.MODEL))
