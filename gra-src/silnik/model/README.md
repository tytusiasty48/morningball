# Model zawodnika: kolejność budowy

Środowisko: Python z Blenderem (`bpy`), trimesh, triangle, pyfqmr, scipy, pillow; baza MakeHuman (CC0).

1. `python body.py body3.npz` – trzy sylwetki, kości, dłonie, neutralna twarz.
2. `python barki.py body3.npz body4.npz` – kości pomocnicze barku i łagodne wagi (bark nie zapada się przy ręce w górze), do tego kość
   zgięcia palców stopy (`toL`, `toR`).
3. `python garment2.py body4.npz "h_%s.pkl" spoczynek 1`, potem `poza A`, `poza B`, `poza C`, na końcu `spoczynek 0` i `spoczynek 2`
   (zmienne `HJ=.036 HS=.040`; około 2 minuty na każdy krok). Symulacja tkaniny na płaskim wykroju.
4. `HR=.047 python sedzia.py body4.npz "r_%s.pkl" spoczynek`, potem to samo z `poza` – strój sędziego: koszulka z rękawami i długie spodnie
   (około 2 minuty na krok). Poprawkę mają tylko spodnie (zgięta noga); koszulka układa się samym skórowaniem, bo ciało pod nią jest wycięte.
5. `HR=.047 HJ=.036 HS=.040 FQ=42 python export.py body4.npz "h_%s.pkl" wynik.json "r_%s.pkl"` – model dla silnika: ciało, buty (`shoe.py`),
   strój (`cloth.py`: rzadka siatka, poprawki póz, mapa fałd) i strój sędziego. Bez ostatniego argumentu model powstaje bez sędziego, a silnik
   pokazuje wtedy dotychczasową postać sędziego.

`python udo.py body4.npz` mierzy kształt uda (liczby są wpisane w `cloth.js`, funkcja `thigh`: nogawka nie wchodzi w udo). Trzeba je przeliczyć
tylko po zmianie sylwetki.

`garment.py` zawiera wykrój i układanie na ciele, z których korzysta `garment2.py`.
`shoe.py` to własny but bez znaków firmowych (`python shoe.py podglad.jpg` rysuje podgląd). Kolory butów, skarpet i strojów maluje silnik
(`shoes.js`, `skin.js`, `kits.js`), więc nie zwiększają pliku modelu.

`prosty.py` (wołany na końcu `pack.py`): rozkłada współrzędne wykroju równo po ułożonej tkaninie, żeby pasy, numery i litery na strojach nie falowały.
