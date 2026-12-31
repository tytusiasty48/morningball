"""Model zawodnika na stronę: ath5.json (z export.py) → gra/zawodnik.js (window.MB3D_ATH = …), bez części używanych tylko w laboratorium.
Uruchomienie: python3 pack.py ath5.json"""
import json, os, sys
A = json.load(open(sys.argv[1])); A["parts"] = [p for p in A["parts"] if p["name"] != "cialo_pelne"]
o = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "gra", "zawodnik.js")
open(o, "w", encoding="utf-8").write("/* MorningBall: model zawodnika i strojów (ciało z MakeHuman, CC0; tkanina z własnej symulacji), budowany skryptami z gra-src/silnik/model */\nwindow.MB3D_ATH=" + json.dumps(A, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(os.path.getsize(o) // 1024, "KB,", len(A["parts"]), "części")
import prosty; prosty.run(o)  # prosty nadruk: pasy, numery i litery nie falują
