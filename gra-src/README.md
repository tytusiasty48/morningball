# Gra „Zagraj akcję” (osobna podstrona)

https://tytusiasty48.github.io/morningball/gra/ — poziomy z prawdziwych akcji w 3D. Nie jest częścią porannego wydania: automat niczego tu
nie buduje, a zmiany w `src/` nie zmieniają gotowej gry.

| Gdzie | Co |
|---|---|
| `strona.py` | składa `gra/index.html` z `gra.html`, `gra.css`, `gra.js` i poziomów; teksty poziomów i kontrola faktów |
| `poziom.py`, `poziomy/` | dane jednego poziomu z zapisu ESPN |
| `topplays.py`, `akcje.py` | wybór efektownych akcji; barwy, piątki i parkiet hali w formacie silnika |
| `people.py`, `people.json`, `people_override.json` | wzrost, waga, kolor skóry, fryzura i zarost zawodników |
| `silnik/` | silnik 3D (three.js), ruchy z motion capture (`mocap/`), budowa modelu zawodnika (`model/`) |
| `drewno/` | własne tekstury drewna w pełnym rozmiarze i skrypt, który robi też kafelki `src/tiles/` |

## Budowanie
- Silnik: `cd gra-src/silnik && npm install && npm run build` → `gra/silnik.js`.
- Model zawodnika: `silnik/model/README.md` → `gra/zawodnik.js`.
- Strona gry: `python3 gra-src/strona.py`, zawsze na końcu (adresy plików mają skrót wersji).

`model/` to zamrożona strona z akcjami z nocy 29.12 na nowym modelu: ma własne kopie plików i nie buduje się jej od nowa. `proba/` przekierowuje
do niej. `vendor/mb3d.js` (poprzedni silnik) i `src/floors3d/` (parkiety 30 hal) są potrzebne wydaniom 25–29 grudnia w archiwum.

## Zasady
- Z danych: kto, co, kiedy, skąd, wynik, piątki, wzrost, waga. Umowne, i tak opisane na stronie: tory, tempo, zwody, krycie, twarze, buty,
  publiczność.
- Wygląd zawodników to liczby policzone z oficjalnych zdjęć ESPN. Zdjęć nie zapisujemy ani nie pokazujemy, twarze zostają umowne.
  Nowi zawodnicy: `python3 gra-src/people.py --all` (z dostępem do a.espncdn.com); ręczne poprawki w `people_override.json` mają pierwszeństwo.
- Bez logotypów ligi, producentów i sponsorów, bez kopiowania prawdziwych strojów i parkietów.
- Nagrania ruchu: baza CMU (mocap.cs.cmu.edu, bez ograniczeń użycia); surowych plików nie trzymamy. Ciało z MakeHuman, piłka i siatka z Mint (CC0).

## Poziomy, znaki i ruch
**Poziomy.** Każdy to jedna prawdziwa akcja. 1: kontra Flagga (Miami w Dallas, 29.12), 2: trójka Gillespiego z 31 stóp (Filadelfia w Phoenix, 30.12), 3: blok Mobleya i kontra (Cleveland w Orlando, 16.12).
Nowy poziom: `python3 gra-src/topplays.py data/pbp/<data>.json.gz` pokazuje najlepsze akcje nocy, a `python3 gra-src/poziom.py <numer>
<data/pbp/data.json.gz> <gospodarze> <kwarta> <sekundy> [blok]` zapisuje akcję, parkiet, logo i zapis zdarzeń ESPN w `poziomy/<numer>.json`
(`blok` dopisuje blok i zbiórkę). Tytuł, opis i nota wchodzą do `LEVELS` w `strona.py`, a `sprawdz()`
porównuje je z danymi. Kroki gry (co, kiedy, jakim gestem, co przy błędzie) są w `RULE` w `gra.js`; dziś są trzy rodzaje: `blok` (`blockScene` w `silnik/plan2.js`, dalej jak kontra po zbiórce), `kontra`
(`failPlan` w `silnik/gra.js`, `drybling.js`) i `trojka` (`silnik/iso.js`: zbiórka w ataku, wyjście za łuk, dwa zwody, rzut). Rekordy i trzy piłki
poziomu (zaliczona runda, trzy rundy w jednej grze, runda bezbłędna) zapisuje przeglądarka (`mbgra.lv.<id>`); ładuje się tylko parkiet wybranego poziomu.

**Znaki, każdy inny na pierwszy rzut oka.** Łuk (biel ucieka w górę, zielone pole to okno na „Idealnie” w prawdziwej skali czasu): dotknij. Strzałki
w bok: zwód. Strzałka leżąca na parkiecie z obręczą pod nogami kolegi: podanie. Łuk z kropek do kosza: alley-oop. Znaki na parkiecie: bieg w tę stronę.
Wyskok ma pionowy słupek stopni z zielonym grotem (`lift` w `gra.js`) i jest przytrzymaniem palca, wsad i rzut to puszczenie w zielonym polu; pod trzymanym palcem widać pierścień (zielony, gdy pora puścić).
Puszczenie za wcześnie nie kończy próby (można dotknąć jeszcze raz), wsad trzymany do końca i dotyk przerwany przez telefon liczą się jako „Na styk”,
rzut trzymany za długo jest za mocny. Mała linijka pod wynikiem (płynność, chwile puszczenia, przerwane dotyki) służy do szukania błędów.

**Ruch.** Zwody: ciało z nagrań CMU 102 (klipy `goL`, `goR`, `spinL` w `mocap/clips.py`, druga strona to lustro), piłka i dłonie za plecami i między
nogami umowne. Dłonie omijają uda i biodra (`legPush` w `hands.js`), a piłka nogi prowadzącego (`ballLegs` w `main.js`). Silnik w trybie `opts.game`
tylko rysuje podaną chwilę akcji, a zegar, znaki, punkty, rundy i dźwięk liczy `gra.js`. Nieudane zagrania mają piłkę liczoną z fizyki
(parkiet, tablica, obręcz). Są zmyślone, tak samo jak punkty, i strona mówi o tym w „Co tu jest prawdziwe?”. Wynik gry nie trafia do wydania.
Testy (dotyk, wszystkie zakończenia, silnik Safari, pomiar dłoni i piłki względem nóg) są w narzędziach roboczych, nie w repozytorium.
Pułapka: komentarz `//` w środku jednowierszowego bloku połyka resztę kodu; `npm run build` zaczyna od `komentarze.py`, który to wykrywa.

## Model i obraz
Zawodnik (`athlete2.js`, model budowany skryptami z `silnik/model/`): trzy sylwetki mieszane według wzrostu i wagi z ESPN (`wt` w
`people.json`), dłonie z palcami (`hands.js`), strój jako osobna tkanina (`cloth.js`, wzory `kits.js`), buty i skarpety (`shoes.js`),
skóra i pot (`skin.js`), stopy na parkiecie (`feet.js`). Sędziowie mają ten sam model.
Obraz jak z kamery (`post.js`): scena rysuje się do bufora z głębią, potem nieostre tło, lekka poświata i kolory. Słabszy telefon sam
schodzi o stopień (rozdzielczość, potem bez nieostrości i odbić). Gdy przeglądarka nie oddaje prawdziwej głębi, obraz zostaje ostry.
Światło na postaciach (`rig.js`): dwa światła krawędziowe i doświetlenie od strony kamery, w transmisji słabe, w powtórkach mocniejsze.
Powtórki (`replay.js`): dwa albo trzy krótkie ujęcia. Przy koszu: jazda obok zawodnika (alley-oop: podający), potem kosz z boku, z linii
końcowej, z góry, spod siatki albo przez szybę. Rzut z dystansu: twarz i dłonie, lot piłki zza pleców, siatka. Stronę wybiera rachunek
zasłonięć na torach zawodników i sędziów, tempo zwalnia przy samym wykończeniu.
Umowne w tej części: światło, nieostrość, lampy pod dachem, ujęcia, kolory i wzory butów, wysokość skarpet, wygląd i gesty sędziów.
