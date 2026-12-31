# MorningBall — instrukcja automatu (v8, 23.12.2026)

Poranny przegląd nocy NBA po polsku. Działa w chmurze (bez przeglądarki i komputera użytkownika).
Kod i dane: repozytorium `tytusiasty48/morningball` (sklonowane w sesji; inaczej `git clone https://github.com/tytusiasty48/morningball`).
Sieć: `site.api.espn.com`, `www.googleapis.com` (klucz YouTube dokleja serwer pośredniczący — nie szukaj go i nie proś o niego).

Pliki w `src/`:
- `espn.py` — dane nocy (wyniki, box score, rzuty, play-by-play, sekcje specjalne), `youtube.py` — kandydaci na klipy,
  `build.py` — generator strony (wygląd, CSS i wszystkie sekcje), `example_night.json` — wzór części redakcyjnej.
- Skrypty i zasoby strony (osadzane przez build.py — nie usuwaj i nie zmieniaj): `shot.js` (mapy rzutów), `sim.js` (animacja asyst),
  `l2m.js` (ostatnie 2 minuty), `logos.json`, tekstury parkietów `*.jpg` (generuje ręcznie `textures.py`), logo na parkiety
  `*_court_logo.png`, gotowe parkiety do animacji `floors/*.webp`, kafelki drewna `tiles/` (na stronie; pełne
  `*.jpg` służą tylko do parkietów animacji), czcionka `archivo-court.woff2` (SIL OFL 1.1, licencja `archivo-OFL.txt`).

## Zasady użytkownika
- Tylko prawdziwe dane. Nic „dla sensacji”, nic nie zmyślaj. Każda liczba ma pokrycie w danych ESPN albo w źródle z linkiem.
- Po polsku, potocznie, krótko. Liczby cyframi (2025, 9-16, -21). Skróty statystyk po angielsku (PTS, REB, OREB, AST, STL, BLK, TO,
  FG, 3PT, FT), ale tylko w liniach statystyk („31 PTS · 7/14 3PT”). W zdaniach (nagłówek, `sub`, `note`, komentarz po przecinku)
  po polsku: „odrobili 16 punktów straty”, „ale 19 strat”, „seria 14:0” (nie „run”), „spod kosza 52-42” (nie „pomalowane”).
  Serie nigdy skrótem W4/L5: „4. porażka z rzędu”, „5 porażek z rzędu, bilans 7-23”, „4 wygrane z rzędu”. Bez zlepków polsko-angielskich.
- Game Score, TS% i +/- tylko do oceny i wyboru zawodników — nie pokazuj ich.
- Nie zmieniaj wyglądu ani CSS — robi to build.py. Pól, które espn.night wylicza sam (`wp`, `sim`, `net`, `l2m`, `df`, `iso`,
  `tonight`, `arena`, `reel`), nie zmieniaj i nic do nich nie dopisuj.

## Kroki
0. Zawsze zbuduj i opublikuj stronę oraz wyślij maila — także przy ponownym przebiegu tej samej nocy. Nigdy nie kończ z powodu „nic nowego”.
   Gdy coś blokuje (ESPN nie odpowiada po 3 próbach co kilka minut, błąd), wyślij jednego maila z krótką przyczyną i nie publikuj pustej strony.
1. Noc meczowa = poprzedni dzień w czasie USA (ET). Formaty: `RRRRMMDD` (ESPN) i `RRRR-MM-DD` (pliki).
2. Dane: `import espn; d, rep = espn.night("RRRRMMDD")`.
   - `rep` = kontrola sum (PTS = wynik, kwarty = wynik, FG/3PM, minuty, rzuty = FGA/FGM). Każdy błąd zbadaj i popraw; jeśli się nie da,
     usuń dany element (np. mapę). Nie publikuj sprzecznych liczb.
   - Mecz: `away`/`home` (t, s, q, box, dnp z powodem, ts = [pomalowane, 3PM, 3PA, kontry, ławka, REB, TO], record, `_streak`), `status`,
     `shots` (z pozycją `pos`), `pog` (karta „Gracz meczu”), `_facts` (quarters, runs, max_lead, lead_changes, season_highs, clutch,
     stories, ejections), `_ctx`, `_inj`. Pola z `_` są tylko dla Ciebie.
3. Poprzednia strona (bez powtórek): przeczytaj `<repo>/index.html` (ostatnia noc). Wypisz jej alerty (`.al`) i adresy klipów.
   Nie powtarzaj alertu o tym samym wydarzeniu (chyba że jest nowy fakt — wtedy „Aktualizacja: …”) ani wczorajszych klipów.
   Jeśli to ta sama noc (ponowny przebieg), możesz wziąć z niej wszystko.
4. Część redakcyjna (schemat: `example_night.json`):
   - `date` („18 grudnia”), `headline` (najmocniejsza historia nocy), `sub` (1–2 zdania).
   - Mecz: `rating` hot/good/meh; `note` (1 zdanie); `players` 4–6 zawodników z obu drużyn {t, name, line, tag?} — `tag` tylko „z ławki”;
     `more` = „Warto wiedzieć” 6–9 pozycji {t, name, line}. Więcej faktów, nie przymiotników. Kolejność źródeł:
     1. `_facts.stories` (użytkownik lubi je najbardziej): `new_team` → „pierwszy mecz w barwach X po wymianie z Y”
        (`vs_former` = i od razu przeciw byłej drużynie), `vs_former` → „pierwszy mecz przeciw byłej drużynie”, `return` → „wrócił po N
        opuszczonych meczach”;
     2. `_facts.season_highs` („30 PTS — season-high, dotąd 27”; pisz „season-high”, nie „max/rekord w sezonie”);
     3. `_facts.clutch` („11 PTS w ostatnich 5 min, gdy ważył się wynik”; okno: ostatnie 5 min, różnica ≤ 12);
     4. `_facts.quarters` (wybuchy i zera w kwartach), `_facts.runs`, `max_lead`/`lead_changes` (comebacki, „ani razu nie prowadzili”);
     5. `ts` (ławka, zbiórki, kontry, pomalowane), skuteczność gwiazd, DNP gwiazd z powodem, `_streak`.
     Rekordy kariery („potrzebuje 6 asyst do 22. miejsca”) NIE — chyba że naprawdę historyczne (top-10 wszech czasów, okrągłe kamienie
     milowe typu 20 000 PTS) i potwierdzone źródłem. Urazy w trakcie meczu tylko potwierdzone w newsach (WebSearch), z kwartą.
     W `more` możesz wspomnieć zawodnika z sekcji 🛡️ (tylko liczbami z pola `df`) i najlepszego podającego (bez opisywania animacji).
   - `alerts` (góra strony): WebSearch „Shams Charania” / „NBA trade” z ostatnich 24 h → [{type: trade|news|rumor, teams, title, text, src}].
     „trade” tylko ogłoszone wymiany, zawsze ze źródłem i datą.
   - KONTROLA FAKTÓW przed buildem: przy każdym zdaniu z liczbą wskaż jego źródło (pole z `d` albo link). Bez źródła — usuń.
     Serie („N. wygrana z rzędu”) tylko z `_streak`. Bilanse tylko z `record`. Rekordy historyczne/klubowe tylko z linkiem.
5. Klipy (`import youtube`). Limit: 100 wyszukiwań na dobę, wspólny dla wszystkich przebiegów danego dnia (odnawia się o 9:00 PL).
   - Najpierw `youtube.use_cache("<repo>/data/yt/RRRR-MM-DD.json")` — ponowny przebieg nie zużywa limitu. Plik commituj ze stroną.
   - `youtube.available()` False → strona bez klipów i bez `potd`, w `sub` „(dziś bez filmów)”.
   - Dla każdego meczu `youtube.candidates(<pełna nazwa gości>, <pełna nazwa gospodarzy>, <start nocy UTC, ISO>)` (2 wyszukiwania + listy kanałów).
     Gdy `youtube.QUOTA_OUT`, wołaj dalej — listy kanałów działają bez limitu. `extra_queries` tylko gdy < 4 kandydatów i limit jest.
   - Wybór na mecz: 1 pełny skrót (`"kind": "full"`), potem 3–6 krótkich (`short`), potem 1–2 klipy 1–3 min.
     `ch`, `len`, `url` z kandydata; `t` = drużyna akcji. Tylko akcje z TEGO meczu; bez wywiadów, konferencji, reakcji, streamów
     i gier wideo. Żadnego „AI slopu” (plansze ze statystykami, generowany lektor, tytuły typu „45 PTS 🔥”) — candidates()
     przepuszcza tylko zaufane kanały (`youtube.TRUSTED` + kanały drużyn) i duże kanały bez znamion slopu. Lepiej 0 klipów niż slop.
     Nie szukaj klipów innymi drogami. Linki zawsze `watch?v=` (także Shorty).
   - Tytuł klipu = krótki POLSKI opis na podstawie `title` kandydata (oryginały są zbyt clickbaitowe). Tylko to, co jest w oryginale:
     bez emoji, wielkich liter i okrzyków, nic nie dopowiadaj (akcji, podających, wyniku). Nazwisko zawodnika zostaw, gdy jest
     w oryginale (build.py po nim podpina klip do krzywej meczu i do ostatnich 2 minut). Gdy oryginał jest ogólnikowy, opis też
     (np. „Seria trójek”). Rozstrzygające akcje opisz jasno („Tatum: trójka na wygraną”). Pełny skrót: „<goście> – <gospodarze>:
     cały mecz w skrócie”. Przykłady: „Klay Thompson: 3000. trójka w karierze”, „Coby White: trudny rzut w końcówce przypieczętowuje
     wygraną Hornets”.
   - Mecz bez klipu: zanotuj przyczynę w podsumowaniu sesji. `potd` = najlepsza akcja nocy {t, title, url, ch}.
6. `python3 src/build.py night.json index.html`. Jeśli jest playwright: 390 px bez przewijania w bok, brak błędów JS.
7. Archiwum: `espn.save_archive(d, "RRRR-MM-DD", "<repo>/data/RRRR-MM-DD.json")` (po części redakcyjnej). Zapisuje też
   play-by-play nocy do `<repo>/data/pbp/RRRR-MM-DD.json.gz`. Jeśli wypisze linię `MorningBall MILESTONE: …`, przepisz ją
   jako jedno zdanie do maila (krok 9) — to jednorazowa wiadomość dla użytkownika.
8. Publikacja:
   - GitHub (główna): `index.html` → `<repo>/index.html` i `<repo>/archive/RRRR-MM-DD.html`, plus `data/…json`, `data/yt/…json`
     i `data/pbp/…json.gz` (oraz nowe `src/floors/*.webp` i `src/floors3d/*.webp`, jeśli build je utworzył, i `data/people.json`). Commit „MorningBall RRRR-MM-DD”, `git push origin HEAD:main`. Nie ruszaj `manifest.webmanifest`,
     `icon-*.png`, `.nojekyll`.
   - Artefakt (zapas): `get_artifact` (slug 249f6a39-28b4-4df9-a033-7d0b01f3429e) → `publish_files` tylko z `index.html`
     i `data/RRRR-MM-DD.json`, `title` „MorningBall · <dzień> <miesiąc>”, `shared_live` = wartość read, `artifact_title` = obecny
     tytuł. Nie zmieniaj udostępniania. Jeśli `publish_files` odpowie 409 (użytkownik edytował stronę artefaktu), NIE wymuszaj
     zapisu: pomiń artefakt i napisz w mailu jedno zdanie, że w artefakcie są zmiany użytkownika do przeniesienia do generatora.
9. Mail (Gmail `send_message`, adres z polecenia zadania): jeden, temat „MorningBall · <data> 🏀”, 1–2 zdania + link
   https://tytusiasty48.github.io/morningball/ (gdy push się nie udał: link do artefaktu). Nic więcej — poza zdaniem z linii MILESTONE
   i jednym zdaniem o Studiu, jeśli build wypisał linię `MorningBall STUDIO: <tytuł>` (np. „W wydaniu specjalne Studio: <tytuł>.”).

## Co strona robi sama (build.py + espn.night — nic nie dopisuj)
- Układ: pasek z wynikiem czytanego meczu; klipy zawsze widoczne; od kwart w dół każda sekcja zwinięta pod paskiem; na dole tabela
  (miejsce ▲▼, ostatnie 5, W-L, PCT, DIFF) i „Dziś w nocy” (`d["tonight"]`, godziny polskie). Znak MorningBall w nagłówku.
- ☕ Zagadka na kawę: mapa rzutów bez nazwiska i 3 odpowiedzi z danych nocy (ziarno = data). Przy jednym meczu jej nie ma.
- ❄️/🩹/🔥, double-double, obniżanie oceny blowoutów.
- ⭐ Gracz meczu (espn.pog — nie oficjalny wybór NBA): Game Score × poprawka na TS% × 1,1 dla zwycięzców, plus wartość w clutchu.
  Karta stoi przed mapą rzutów, ma linijkę „W końcówce” i przycisk do mapy.
- 🎯 Mapy rzutów: dwóch najlepszych strzelców (gdy obaj z jednej drużyny, dochodzi trzeci z drugiej); niecelne „heave” pominięte.
  Boisko = połowa parkietu hali gospodarzy do linii środkowej, z połową logo i nazwą hali obróconymi o 180° (build.map_court,
  pole `arena` z espn.night). Rzut zza połowy: znacznik ze strzałką i odległością na dolnej krawędzi + własna animacja dalekiego
  rzutu; rzut z ≤ 1 s na zegarze (pole [10] rzutu z espn.shots) zapala tablicę na czerwono („BUZZER!”). Mecz poza halą gospodarzy (np. Puchar NBA)
  → ogólny wzór w ich barwach (build.HOME_ARENA). Zagadka ☕ zostaje na ciemnym boisku (parkiet zdradzałby gospodarzy).
- 📈 Przebieg meczu (`wp`): przy wyrównanej końcówce, dogrywce, comebacku albo załamaniu. Krzywa z plakietkami (⚡ 🏁 📉 🔥),
  pasma serii ≥ 10:0, statystyki przebiegu i słupki kwart (mecz z krzywą nie ma osobnej sekcji „Kwarty”).
  `wp.marks`/`wp.runs` możesz wykorzystać w `more` własnymi słowami.
- ⏱️ Ostatnie 2 minuty (`l2m`): przy końcówce z różnicą ≤ 5 w ostatnich 2 min. Akcja po akcji z play-by-play, tablica trenera
  na parkiecie gospodarzy (własne wzory 30 hal w `build.ICONIC`, nazwa hali z ESPN zwykłym tekstem, na górnym pasie znak
  MorningBall zamiast logo ligi), odtwarzanie (`l2m.js`), link do końcówki na YouTube, „kto bierze ostatnie rzuty” z data/pbp.
  Animacji ruchu zawodników w końcówce nie robimy (decyzja użytkownika).
- 🎬 Akcje nocy (`reel`, od 28.12; sekcja tuż pod nagłówkiem): pięć najbardziej efektownych akcji nocy w animacji 3D, każda w swojej
  hali (parkiet gospodarzy, telebim z wynikiem), w kolejności odliczania 5 → 1: przelot nad halą z planszą tytułową, akcja jak w
  transmisji, powtórka w zwolnionym tempie z drugiego ujęcia; przycisk 🎥 (Auto / jak w TV / zza kosza), lista akcji pod animacją
  (bez WebGL zostaje sama lista). Wybór (`src/topplays.py`): każdy celny rzut z gry dostaje punkty za efektowność (wsad, alley-oop,
  kontra po przechwycie lub zbiórce, trójka z daleka, step-back, końcówka, rzut równo z syreną, and-one, zmiana szansy na wygraną),
  najwyżej jedna akcja z meczu, różne rodzaje zagrań (najwyżej 2 alley-oopy i 3 wsady). Prawdziwe: kto trafił, podał, przechwycił
  albo zebrał i kto stracił piłkę (miejsce i rodzaj straty z ESPN), rzut, czas, wynik, piątki. Umowne: tory, tempo, zwody, krycie.
  Silnik: `src/sim3d/plan2.js` (akcje solo i kontry), `main.js` (rolka: wiele hal, powtórki, kamery). Wygląd zawodników z pamięci
  `data/people.json` (wzrost, skóra, włosy, typ fryzury `hs`: s/c/a/l/b — liczone tutaj ze zdjęć ESPN, bo w chmurze zdjęcia są
  niedostępne; nowi zawodnicy bez wpisu dostają krótkie włosy). Od 28.12 także `hp` (objętość fryzury nad czaszką, nadmiar szerokości,
  długość opadających włosów pod oczami — w szerokościach twarzy) i `bd` (zarost w strefach: wąsy, broda, żuchwa, policzki, 0–1),
  z sylwetki na zdjęciu (`people.hairprof`; same liczby, zdjęć nie zapisujemy). Twarz zostaje umowna. Buty: kolor umowny, stały dla zawodnika.
- 🎬 Asysty na boisku (`sim`, wyłączone 28.12 — `ASIM_ON = False` w build.py; archiwum bez zmian): mecz najlepszego podającego nocy (min. 6 AST), animacja 2,5D (`sim.js`). Prawdziwe: podający,
  strzelec, numery, miejsce i rodzaj akcji, czas, wynik, hala. Umowne i podpisane na stronie: tor ruchu, obrońcy, kibice, strona boiska.
  Podłoga = ten sam parkiet hali gospodarzy co w ⏱️: gotowy obraz `src/floors/<drużyna>-<skrót>.webp` (build.floor_jpeg_uri;
  gdy wzór lub nazwa hali się zmieni, powstaje nowy przez playwright) jako tekstura WebGL pod płótnem animacji; bez WebGL prosty parkiet.
  Od 26.12 sekcja domyślnie pokazuje te same akcje w 3D (przełącznik „Widok: 3D / 2D”, `src/sim3d_embed.py`): skrypt `vendor/mb3d.js`
  i parkiet bez kosza `src/floors3d/<drużyna>-<skrót>.webp` (gotowe dla 30 hal) ładują się dopiero po otwarciu sekcji. Bez WebGL,
  przy błędzie albo zbyt długim ładowaniu strona sama wraca do 2,5D — automat nic tu nie robi poza commitem nowych plików z floors3d.
- 🕸️ Sieć asyst (`net`): najwyżej 2 mecze nocy, w których ktoś miał ≥ 10 asyst.
- 🎙️ Studio: gdy istnieje `data/studio/<iso>.json` (iso = `d["iso"]` nocy, np. `2026-12-22` dla wydania z 23.12), build.py pokazuje
  pod „Liderami nocy” rozmowę Tuckera i Marcusa (fikcyjne postacie, `notes/STUDIO.md`), a przy `"special": true` także baner w nagłówku.
  Tekst przygotowuje użytkownik z Claude i commituje wcześniej. Automat go nie pisze, nie zmienia i nie usuwa; bez pliku sekcji nie ma.
- 🛡️ Cicha obrona (`df`): 1–2 zawodników (≤ 14 pkt, nie gracz meczu) — rywale z nim na boisku i bez niego, na 100 posiadań;
  wejścia/zejścia z play-by-play sprawdzone z +/- w box score. To NIE jest „DFG%” (tych danych nie mamy) — nie pisz tak.

## Zakazy
- Bez prawdziwych parkietów, zdjęć hal, logotypów sponsorów i ligi, podpisów, zdjęć zawodników. Logo drużyn tylko z `logos.json`
  i `*_court_logo.png`.

## Dane
- Archiwum `data/*.json`: tabele jako listy + `cols`; `ctx` = kursy, odpoczynek, sędziowie, frekwencja. Play-by-play:
  `espn.load_pbp(ścieżka)`, opis w `data/pbp/README.md`.

## Animacja 3D (etapami; na głównej stronie od 26.12)
`vendor/mb3d.js` to zbudowany skrypt animacji asyst w 3D (three.js; źródła w `src/sim3d/`, budowanie:
`cd src/sim3d && npm install && npm run build`), `lab/sim3d.html` to strona testowa. Automat nie buduje ani nie zmienia
`lab/`, `vendor/` ani `src/sim3d/` (gotowy `vendor/mb3d.js` jest w repo). Na stronie głównej widżet wstawia build.asim()
przez `src/sim3d_embed.py` (wersja 2,5D zostaje obok jako „2D” i jako zapas).
Etap 3 (26.12): zawodnicy to ciągłe siatki ze skórą na kościach (`src/sim3d/athlete.js`). Dane do wyglądu dopisuje
`espn.night()` przez `src/people.py`: wzrost ze składów ESPN, kolor skóry i włosów — wyłącznie kolor uśredniony
z oficjalnego zdjęcia ESPN (zdjęć nie zapisujemy ani nie pokazujemy), pamięć w `data/people.json`; ręczne poprawki
w `src/people_override.json` (mają pierwszeństwo). Obrońcy w animacji (`dd` w akcjach) to rywale na parkiecie
w tej chwili, odtworzeni ze zmian w play-by-play; kto kogo krył — umowne. Błąd sieci = domyślny wygląd, wydanie idzie dalej.
Ważne (27.12): poranny przebieg w chmurze dostaje wzrost ze składów, ale NIE pobiera zdjęć z a.espncdn.com (wydanie z 27.12
wyszło bez kolorów skóry). Dlatego `data/people.json` ma przeliczony wygląd wszystkich ~530 zawodników ze składów 30 drużyn
(`python3 src/people.py --all`, ok. 15 s, z sesji z dostępem do a.espncdn.com; `--force` liczy od nowa). Nieudane pobranie
zostawia w pamięci pole `err` z przyczyną. Jeśli w danych wydania `ppl` są wpisy bez `sk`, uzupełnij pamięć poleceniem
`python3 src/people.py --all` i przebuduj dane (enrich) — zawodnik bez koloru skóry ma w animacji domyślny odcień.
Kalibracja (27.12, kontrola na 15 zdjęciach): średnie odcienie przyciemnione (`mid` w `_near`), jasny pas na czubku głowy
to opaska, nie siwe włosy.
Ruchy (26.12 wieczór, wzór: NBA 2K14): nagrania motion capture z bazy CMU (mocap.cs.cmu.edu, bez ograniczeń użycia),
przeniesione na szkielet przez `src/sim3d/mocap/clips.py` (wynik w `src/sim3d/clips.json`, odtwarzanie `src/sim3d/mocap.js`).
Surowych plików BVH nie trzymamy w repo (kopia: github.com/una-dinosauria/cmu-mocap). Kamera domyślna jak w transmisji/2K
(wysoko, naprzeciw ławek), sędziowie na parkiecie, zegar nad tablicą z czasem gry z ESPN. Kamera (`camTV`) jak w 2K: blisko
akcji (od ~23 stóp), przed podaniem kadr na kozłującym, przy podaniu obaj zawodnicy, po złapaniu strzelec i lot piłki.
Wsad (26.12 wieczór): rozbieg, wybicie, lot i lądowanie z nagrania CMU 124_06 (klip `layup`), ręce przy obręczy z pozy
wsadu; plan (`plan.js`) daje lot ~0,8 s od wybicia ok. 5 stóp od obręczy, a `main.js` dobiera wysokość wyskoku tak,
żeby piłka w dłoniach była nad obręczą (`DUNK_H0` = zmierzona wysokość piłki przy skali 1) — to umowne, jak tor ruchu.
W `clips.py` UPRIGHT/HEADUP prostują zbyt niską postawę z nagrań (krok obronny, crossover) i podnoszą głowę przy kozłowaniu.
Na piersi nazwa klubu nad numerem (zwykły krój, mapa NICK w `main.js`); twarze umowne (oczy, brwi w kolorze włosów, usta).
Otwarcie akcji (28.12, uwaga użytkownika: „za długo stoją w miejscu”): nikt nie stoi od pierwszej klatki — podający
sprawdza obrońcę (kozioł w bok z crossoverami albo zwód: krok do kosza i cofnięcie), strzelec przesuwa się wzdłuż łuku
w stronę przeciwną do późniejszego wybiegnięcia, w kontrze biegnie od początku; obrońcy reagują od startu. Tempo każdej akcji
inne, ale stałe przy każdym odtworzeniu (`rng(hsh(...))` w `plan.js`): wjazd 11–17 stóp/s, w ok. 45% akcji zatrzymanie
w połowie wjazdu (hesitation), strzelec 11,5–16,5 stóp/s (pełna prędkość tylko kontra i alley-oop), ścięcia raz
z przyspieszeniem, raz równo, wjazd z piłką po złapaniu 13–18 stóp/s. Wszystko umowne (ESPN nie zapisuje ruchu bez piłki).
Pełne piątki (28.12): `espn.ast_sim` dopisuje do akcji `tm` (3 pozostałych kolegów podającego) i `op` (3 rywali poza obrońcami
z `dd`) — [numer, nazwisko, id, pozycja G/F/C], z piątek odtworzonych ze zmian. `main.js` stawia ich na typowych miejscach
(narożniki, skrzydła, szczyt, łokcie, pod koszem — wysocy bliżej kosza), z dala od toru podającego i strzelca; przy wjeździe
odsuwają się od jego linii, wysoki po rzucie idzie pod kosz, rywale kryją zawodnika z tej samej pozycji (między nim a koszem,
z pomocą w stronę piłki). Starsze dane bez `tm`/`op` = jak dawniej, 4 zawodników.
Podanie: nagranie CMU 15_12 (oburącz sprzed klatki), wypuszczenie piłki w chwili podania z planu; tułów i ręce z nagrania,
nogi tylko gdy podający stoi. Piłka w locie ma rotację wsteczną (~2,5 obrotu/s), w dłoniach się nie kręci.
Ruch strzelca według opisu ESPN: „z obrotu” — po złapaniu tyłem do kosza, obrót, rzut; „z odchylenia” — w locie tułów
odchylony od kosza i dryf do tyłu; step-back — kozioł w stronę kosza i odskok na miejsce rzutu z ESPN (szczegóły umowne).
Kibice (`crowd.js`): każda postać to jedna geometria z numerem koloru i grupą ruchu w wierzchołkach, kolory osoby jako
atrybuty instancji — jedno wywołanie rysowania na poziom szczegółów; po koszu wstają (udo obraca się wokół kolana),
podnoszą ręce albo klaszczą. Zawodnicy: mięśnie w przekroju rąk i łydek, boczne paski koszulki i spodenek, chropowatość
materiałów z wierzchołków (skóra, koszulka, spodenki, buty), miękkie cienie kontaktowe pod postaciami.

### Nowy model i obraz (30.12)
Zawodnik (`athlete2.js`, model budowany skryptami z `src/sim3d/model/`): trzy sylwetki mieszane według wzrostu i wagi z ESPN (`wt` w
`data/people.json`), dłonie z palcami (`hands.js`), strój jako osobna tkanina (`cloth.js`, wzory `kits.js`), buty i skarpety (`shoes.js`),
skóra i pot (`skin.js`), stopy na parkiecie (`feet.js`). Sędziowie mają ten sam model.
Obraz jak z kamery (`post.js`): scena rysuje się do bufora z głębią, potem nieostre tło, lekka poświata i kolory. Słabszy telefon sam
schodzi o stopień (rozdzielczość, potem bez nieostrości i odbić). Gdy przeglądarka nie oddaje prawdziwej głębi, obraz zostaje ostry.
Światło na postaciach (`rig.js`): dwa światła krawędziowe i doświetlenie od strony kamery, w transmisji słabe, w powtórkach mocniejsze.
Powtórki (`replay.js`): dwa albo trzy krótkie ujęcia. Przy koszu: jazda obok zawodnika (alley-oop: podający), potem kosz z boku, z linii
końcowej, z góry, spod siatki albo przez szybę. Rzut z dystansu: twarz i dłonie, lot piłki zza pleców, siatka. Stronę wybiera rachunek
zasłonięć na torach zawodników i sędziów, tempo zwalnia przy samym wykończeniu.
Umowne w tej części: światło, nieostrość, lampy pod dachem, ujęcia, kolory i wzory butów, wysokość skarpet, wygląd i gesty sędziów.

### Podstrony i gra (30.12, poziomy 31.12)
Poranny automat ich nie buduje i nie zmienia; strona główna zostaje na starym modelu. Kolejność budowania po zmianie silnika:
`cd src/sim3d && npm run build`, potem `python3 src/proba.py` (`proba/`, pomiar płynności), `python3 src/model_strona.py` (`model/`, stała
strona z własnymi kopiami plików) i `python3 src/gra_strona.py` (`gra/`, też z własnymi kopiami plików).

**Poziomy.** Każdy to jedna prawdziwa akcja. 1: kontra Flagga (Miami w Dallas, 29.12), 2: trójka Gillespiego z 31 stóp (Filadelfia w Phoenix, 30.12), 3: blok Mobleya i kontra (Cleveland w Orlando, 16.12).
Nowy poziom: `python3 src/gra_poziom.py <numer> <plik wydania> <gospodarze> <nazwisko>` zapisuje akcję, parkiet, logo i zapis zdarzeń ESPN w
`src/gra/poziomy/<numer>.json`; akcję spoza Akcji nocy bierze wprost z `data/pbp` (opis na górze skryptu, `blok` dopisuje blok i zbiórkę) (gra nie zależy potem od wydania); tytuł, opis i nota wchodzą do `LEVELS` w `src/gra_strona.py`, a `sprawdz()`
porównuje je z danymi. Kroki gry (co, kiedy, jakim gestem, co przy błędzie) są w `RULE` w `src/gra/gra.js`; dziś są trzy rodzaje: `blok` (`blockScene` w `plan2.js`, dalej jak kontra po zbiórce), `kontra`
(`failPlan` w `src/sim3d/gra.js`, `drybling.js`) i `trojka` (`src/sim3d/iso.js`: zbiórka w ataku, wyjście za łuk, dwa zwody, rzut). Rekordy i trzy piłki
poziomu (zaliczona runda, trzy rundy w jednej grze, runda bezbłędna) zapisuje przeglądarka (`mbgra.lv.<id>`); ładuje się tylko parkiet wybranego poziomu.

**Znaki, każdy inny na pierwszy rzut oka.** Łuk (biel ucieka w górę, zielone pole to okno na „Idealnie” w prawdziwej skali czasu): dotknij. Strzałki
w bok: zwód. Strzałka leżąca na parkiecie z obręczą pod nogami kolegi: podanie. Łuk z kropek do kosza: alley-oop. Znaki na parkiecie: bieg w tę stronę.
Wyskok ma pionowy słupek stopni z zielonym grotem (`lift` w `gra.js`) i jest przytrzymaniem palca, wsad i rzut to puszczenie w zielonym polu; pod trzymanym palcem widać pierścień (zielony, gdy pora puścić).
Puszczenie za wcześnie nie kończy próby (można dotknąć jeszcze raz), wsad trzymany do końca i dotyk przerwany przez telefon liczą się jako „Na styk”,
rzut trzymany za długo jest za mocny. Mała linijka pod wynikiem (płynność, chwile puszczenia, przerwane dotyki) służy do szukania błędów.

**Ruch.** Zwody: ciało z nagrań CMU 102 (klipy `goL`, `goR`, `spinL` w `mocap/clips.py`, druga strona to lustro), piłka i dłonie za plecami i między
nogami umowne. Dłonie omijają uda i biodra (`legPush` w `hands.js`), a piłka nogi prowadzącego (`ballLegs` w `main.js`). Silnik w trybie `opts.game`
tylko rysuje podaną chwilę akcji, a zegar, znaki, punkty, rundy i dźwięk liczy `src/gra/gra.js`. Nieudane zagrania mają piłkę liczoną z fizyki
(parkiet, tablica, obręcz). Są zmyślone, tak samo jak punkty, i strona mówi o tym w „Co tu jest prawdziwe?”. Wynik gry nie trafia do wydania.
Testy (dotyk, wszystkie zakończenia, silnik Safari, pomiar dłoni i piłki względem nóg) są w narzędziach roboczych, nie w repozytorium.
Pułapka: komentarz `//` w środku jednowierszowego bloku połyka resztę kodu; po zmianach warto to sprawdzić.
