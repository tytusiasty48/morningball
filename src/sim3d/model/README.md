# Model zawodnika: kolejność budowy

Środowisko: Python z Blenderem (`bpy`), trimesh, triangle, pyfqmr, scipy, pillow; baza MakeHuman (CC0).

1. `python body.py body3.npz` – trzy sylwetki, kości, dłonie, neutralna twarz.
2. `python barki.py body3.npz body4.npz` – kości pomocnicze barku i łagodne wagi (bark nie zapada się przy ręce w górze).
3. `python garment2.py body4.npz "h_%s.pkl" spoczynek 1`, potem `poza A`, `poza B`, `poza C`, na końcu `spoczynek 0` i `spoczynek 2`
   (zmienne `HJ=.036 HS=.040`; około 2 minuty na każdy krok). Symulacja tkaniny na płaskim wykroju.
4. `HJ=.036 HS=.040 python export.py body4.npz "h_%s.pkl" wynik.json` – model dla silnika: ciało, buty, strój (`cloth.py`: rzadka siatka,
   poprawki póz, mapa fałd).

`garment.py` zawiera wykrój i układanie na ciele, z których korzysta `garment2.py`.
