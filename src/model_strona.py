"""Stała podstrona z nowym modelem (model/index.html): akcje z wybranej nocy na nowym silniku, bez panelu próby. Ma własne kopie silnika, modelu, parkietów
i silnika zapasowego, więc późniejsze zmiany na stronie głównej i próbnej jej nie ruszają. Poranny przebieg jej nie odświeża.
Użycie (po python3 src/proba.py [wydanie]): python3 src/model_strona.py"""
import html
import json
import os
import re
import shutil

import sim3d_embed as E

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "model")
s = open(os.path.join(ROOT, "proba", "index.html"), encoding="utf-8").read()


def sub(pat, new, flags=re.S):
    global s
    s, n = re.subn(pat, lambda m: new, s, flags=flags)
    assert n == 1, (pat[:60], n)


shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(os.path.join(OUT, "parkiety"))
for a, b in ((E.LIB2, "silnik.js"), (E.MODEL, "zawodnik.js"), (E.LIB, "zapas.js")):
    shutil.copy(a, os.path.join(OUT, b))
fl = json.loads(html.unescape(re.search(r'data-floors="([^"]*)"', s).group(1)))
for f in fl:
    shutil.copy(os.path.join(ROOT, f), os.path.join(OUT, "parkiety", os.path.basename(f)))
sub(r'data-floors="[^"]*"', 'data-floors="%s"' % html.escape(json.dumps(["parkiety/" + os.path.basename(f) for f in fl]), quote=True))
d = re.search(r"Akcje z nocy (\d+\.\d+)", s).group(1)
sub(r'<div class="pm">.*?(?=<ol class="rll">)', "")                       # panel pomiaru
sub(r'<script>\(function\(\)\{var old=/\[\?&\]stary/.*?</script>\n?', "")  # skrypt pomiaru
sub(r"\.pm\{.*?(?=</style></head>)", ".pw a{color:#fbbf24;font-weight:800;text-decoration:none}")
sub(r"<title>.*?</title>", '<title>MorningBall · model 3D</title><link rel="apple-touch-icon" href="../icon-180.png"><meta name="theme-color" content="#0b0d12">')
sub(r'<div class="pw tp">.*?</div>', '<div class="pw tp"><a href="../">← MorningBall</a><h1>Akcje nocy w modelu 3D</h1><p>Noc %s, nowy model zawodników i strojów.</p></div>' % d)
sub(r'var base=/[^?]*\?"\.\./":"",', 'var base="",')
for a, b in (("vendor/mb3d2.js?v=", "silnik.js?v="), ("vendor/zawodnik.js?v=", "zawodnik.js?v="), ("vendor/mb3d.js?v=", "zapas.js?v=")):
    assert s.count('js("' + a) == 1, a
    s = s.replace('js("' + a, 'js("' + b)
assert "__mbTxt" not in s and "Próba" not in s and "próba" not in re.sub(r'data-j="[^"]*"', "", s)
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)
print("model/index.html", len(s) // 1024, "KB; razem", sum(os.path.getsize(os.path.join(r, f)) for r, _, F in os.walk(OUT) for f in F) // 1024, "KB; silnik", E.version(E.LIB2), "model", E.version(E.MODEL))
