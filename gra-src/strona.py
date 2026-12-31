"""Gra „Zagraj akcję” (gra/index.html): poziomy z prawdziwych akcji. Poranny przebieg niczego tu nie dotyka.
W gra/ leżą: silnik.js (npm run build w gra-src/silnik), zawodnik.js (gra-src/silnik/model/pack.py), a ten skrypt składa index.html i kopiuje parkiety.
Dane poziomów: poziomy/<numer>.json (zapisuje je poziom.py), rodzaj poziomu i teksty: LEVELS niżej, zasady rodzajów: RULE w gra.js.
Użycie: python3 gra-src/strona.py"""
import hashlib
import html
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "gra")
UMOWNE = ("Twarze, fryzury w uproszczeniu, buty, publiczność i dźwięk też są umowne. Stroje są w barwach drużyn i z logo klubu, ale z naszym wzorem, bez znaków producenta i sponsorów.</p>"
          "<p>Ruchy, także zwody, to nagrania motion capture z bazy CMU, ciało zawodnika pochodzi z modelu MakeHuman, a wzór piłki i siatka kosza z modeli Mint (CC0). Rekordy zapisują się tylko w tej przeglądarce.</p>")
LEVELS = [
    {"nr": 1, "id": "flagg", "plan": "kontra", "t": "Kontra Flagga", "s": "Miami w Dallas, 29 grudnia",
     "lead": "Flagg przechwycił podanie i cztery sekundy później skończył alley-oop wsadem na 32:15.",
     "note": "<p><b>To jest gra.</b> Punkty, rundy, zwody Marshalla, rywale na jego drodze i nieudane zagrania są zmyślone i nie mają nic wspólnego z przebiegiem meczu.</p>"
             "<p><b>Prawdziwe, z zapisu ESPN:</b> w 1. kwarcie meczu Miami w Dallas (29 grudnia, 2:33 do końca) Flagg przechwycił podanie Conwella, a cztery sekundy później skończył wsadem podanie nad obręcz od Marshalla. "
             "Dallas prowadziło po tym 32:15. Z danych są też nazwiska, numery, wzrost i waga, zawodnicy na parkiecie i hala.</p>"
             "<p><b>Umowne:</b> tory i tempo biegu, pierwsze podanie Flagga do Marshalla i to, kto kogo krył. " + UMOWNE},
    {"nr": 2, "id": "gillespie", "plan": "trojka", "t": "Trójka Gillespiego", "s": "Filadelfia w Phoenix, 30 grudnia",
     "lead": "Minuta do końca, Suns przegrywają 113:115. Gillespie zebrał piłkę po pudle kolegi i trafił z 31 stóp.",
     "note": "<p><b>To jest gra.</b> Punkty, rundy, zwody Gillespiego i nieudane zagrania są zmyślone i nie mają nic wspólnego z przebiegiem meczu.</p>"
             "<p><b>Prawdziwe, z zapisu ESPN:</b> w końcówce meczu Filadelfii w Phoenix (30 grudnia) Suns przegrywali 113:115. Na 58,3 sekundy przed końcem Dunn spudłował za trzy, na 56,5 piłkę w ataku zebrał Gillespie, "
             "a na 51,3 trafił z kozła na 116:115. Z miejsca rzutu w zapisie wychodzi 31 stóp, czyli 9,3 m. Phoenix nie oddało już prowadzenia i wygrało 123:117. Zegar nad tablicą pokazuje te chwile. Z danych są też miejsca obu rzutów, nazwiska, numery, wzrost i waga, zawodnicy na parkiecie i hala.</p>"
             "<p><b>Umowne:</b> miejsce zbiórki, tory i tempo biegu, wyjście za łuk (kamera pomija jego część), ustawienie pozostałych i to, że krył go Maxey. " + UMOWNE},
    {"nr": 3, "id": "mobley", "plan": "blok", "t": "Blok Mobleya", "s": "Cleveland w Orlando, 16 grudnia",
     "lead": "Mobley zablokował trójkę z rogu, pobiegł do kontry i niecałe sześć sekund później skończył ją wsadem.",
     "note": "<p><b>To jest gra.</b> Punkty, rundy, zwody Mitchella, rywale na jego drodze i nieudane zagrania są zmyślone i nie mają nic wspólnego z przebiegiem meczu.</p>"
             "<p><b>Prawdziwe, z zapisu ESPN:</b> w 3. kwarcie meczu Cleveland w Orlando (16 grudnia) Mobley zablokował rzut da Silvy za trzy na 29,5 sekundy przed końcem kwarty, a piłkę zebrał Mitchell. "
             "Na 23,9 sekundy Mobley skończył kontrę wsadem po podaniu Mitchella i było 99:71. Cleveland wygrało 130:112. Zegar nad tablicą pokazuje te chwile. Z danych są też miejsca obu rzutów, nazwiska, numery, wzrost i waga, zawodnicy na parkiecie i hala.</p>"
             "<p><b>Umowne:</b> skąd dobiegał Mobley i jak wyskoczył do bloku, tor odbitej piłki, miejsce zbiórki, tory i tempo biegu oraz to, kto kogo krył. " + UMOWNE},
]


def sprawdz(L, X):
    """Teksty i dane poziomu muszą się zgadzać z zapisem akcji."""
    p = X["game"]["plays"][0]
    if L["nr"] == 1:
        assert p["n"] == "Flagg" and p["pa"][1] == "Marshall" and p["tr"]["o"][1] == "Conwell" and p["tr"]["tk"] == "pass" and (p["a"], p["h"]) == (15, 32) and p["w"] == "1. kwarta, 2:33" and p["tr"]["dt"] == 4
    if L["nr"] == 2:
        Z = X["pbp"]; miss, reb, made = Z[-3:]
        assert p["n"] == "Gillespie" and (p["a"], p["h"], p["s"], p["x"], p["y"]) == (115, 116, 51.3, 44, 24) and (X["game"]["fa"], X["game"]["fh"]) == (117, 123) and p["dd"][0][1] == "Maxey"
        assert miss["who"] == ["Ryan Dunn"] and miss["s"] == 58.3 and miss["pts"] == 3 and not miss["made"] and reb["type"] == "Offensive Rebound" and reb["who"] == ["Collin Gillespie"] and reb["s"] == 56.5 and made["s"] == 51.3 and made["made"]
        p["iso"] = {"rb": [75.5, 34.0], "miss": {"x": miss["x"], "y": miss["y"], "n": "Dunn"}, "clk": [58.3, 56.5, 51.3], "at": {"Bridges": "d2", "Dunn": "miss", "Booker": "w2", "Goodwin": "c2"},
                    "man": {"Barlow": "Bridges", "Wade": "Dunn", "Brown": "Booker", "Simons": "Goodwin"}}  # rb: miejsce zbiórki w stopach (umowne), at i man: ustawienie i krycie (umowne)
        assert sorted(p["iso"]["at"]) == sorted(d[1] for d in p["tm"]) and sorted(p["iso"]["man"]) == sorted(d[1] for d in p["op"])

    if L["nr"] == 3:
        Z, b = X["pbp"], p["bl"]
        assert p["n"] == "Mobley" and p["pa"][1] == "Mitchell" and (p["a"], p["h"], p["s"], p["q"], p["f"]) == (99, 71, 23.9, 3, "d") and (X["game"]["fa"], X["game"]["fh"]) == (130, 112)
        assert b["by"] == p["id"] and b["o"][1] == "da Silva" and b["g"] == [48, 0] and b["p"] == 3 and b["clk"] == [29.5, 23.9]
        assert Z[0]["who"] == ["Tristan da Silva", "Evan Mobley"] and Z[0]["s"] == 29.5 and not Z[0]["made"] and Z[1]["type"] == "Defensive Rebound" and Z[1]["who"] == ["Donovan Mitchell"] and Z[2]["who"] == ["Evan Mobley", "Donovan Mitchell"]


def wersja(f):
    """Skrót pliku w adresie: po zmianie przeglądarka nie weźmie starego z pamięci."""
    return hashlib.sha1(open(os.path.join(OUT, f), "rb").read()).hexdigest()[:10]


FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">')
GAMES, LG, FLO, META = [], {}, [], []
for L in LEVELS:
    X = json.load(open(os.path.join(HERE, "poziomy", "%d.json" % L["nr"]), encoding="utf-8"))
    sprawdz(L, X)
    GAMES.append(X["game"])
    LG.update(X["logos"])
    FLO.append("parkiet-%d.webp" % L["nr"])
    shutil.copy(os.path.join(ROOT, X["floor"]), os.path.join(OUT, FLO[-1]))
    META.append({k: v for k, v in L.items() if k != "nr"})
D1 = {"reel": 1, "games": GAMES, "order": [[i, 0] for i in range(len(GAMES))], "date": ""}
s = open(os.path.join(HERE, "gra.html"), encoding="utf-8").read()
js = open(os.path.join(HERE, "gra.js"), encoding="utf-8").read().replace("@@V@@", wersja("silnik.js")).replace("@@VM@@", wersja("zawodnik.js"))
Q = lambda v: html.escape(json.dumps(v, ensure_ascii=False, separators=(",", ":")), quote=True)  # noqa: E731
for k, v in {"FONTS": FONTS, "LOGOS": "".join(LG.values()), "CSS": open(os.path.join(HERE, "gra.css"), encoding="utf-8").read(), "LG": "".join('<i class="L%s" data-t="%s"></i>' % (t, t) for t in LG),
             "DATA": Q(D1), "FLOORS": Q(FLO), "LEVELS": Q(META), "JS": js}.items():
    assert s.count("@@%s@@" % k) == 1, k
    s = s.replace("@@%s@@" % k, v)
assert "@@" not in s, re.findall(r"@@\w+@@", s)
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)
print("gra/index.html", len(s) // 1024, "KB; razem", sum(os.path.getsize(os.path.join(r, f)) for r, _, F in os.walk(OUT) for f in F) // 1024, "KB; silnik", wersja("silnik.js"), "model", wersja("zawodnik.js"))
