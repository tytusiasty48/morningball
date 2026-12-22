# MorningBall — instrukcja automatu (v6, 19.12.2026)

Poranny przegląd nocy NBA po polsku. Działa w chmurze (bez przeglądarki i komputera użytkownika).
Kod i dane: repozytorium `tytusiasty48/morningball` (sklonowane w sesji; inaczej `git clone https://github.com/tytusiasty48/morningball`).
Pliki w `src/`: `build.py` (generator strony), `shot.js` (animacja mapy rzutów), `logos.json`, `espn.py` (dane), `youtube.py` (klipy),
`example_night.json` (wzór gotowej nocy). Sieć: `site.api.espn.com`, `www.googleapis.com` (klucz YouTube dokleja serwer pośredniczący —
nie szukaj go i nie proś o niego).

## Zasady użytkownika
- Tylko prawdziwe dane. Nic „dla sensacji”. Każda liczba ma pokrycie w danych ESPN albo w źródle z linkiem.
- Po polsku, potocznie, krótko. Liczby cyframi (2025, 9-16, -21). Skróty statystyk po angielsku: PTS, REB, OREB, AST, STL, BLK, TO, FG, 3PT, FT — ale tylko w liniach statystyk („31 PTS · 7/14 3PT”).
  W zdaniach (nagłówek, `sub`, `note`, komentarz po przecinku) pisz po polsku: „odrobili 16 punktów straty”, „ale 19 strat”, „seria 14:0” (nie „run”),
  „spod kosza 52-42” (nie „pomalowane”). Serie NIGDY skrótem W4/L5 („Pelicans mają L4” brzmi jak zwolnienie lekarskie):
  „4. porażka z rzędu”, „przegrali 4. raz z rzędu”, „5 porażek z rzędu, bilans 7-23”, „4 wygrane z rzędu”. Unikaj zlepków polsko-angielskich.
- Game Score, TS% i +/- tylko do oceny i wyboru zawodników — nie pokazuj ich.
- Nie zmieniaj wyglądu ani CSS — robi to build.py.

## Kroki
0. Zawsze zbuduj i opublikuj stronę oraz wyślij maila — także przy ponownym przebiegu tej samej nocy. Nigdy nie kończ z powodu „nic nowego”.
   Gdy coś blokuje (ESPN nie odpowiada po 3 próbach co kilka minut, błąd), wyślij jednego maila z krótką przyczyną i nie publikuj pustej strony.
1. Noc meczowa = poprzedni dzień w czasie USA (ET). Formaty: `RRRRMMDD` (ESPN) i `RRRR-MM-DD` (pliki).
2. Dane: `import espn; d, rep = espn.night("RRRRMMDD")`.
   - `rep` = kontrola sum (PTS = wynik, kwarty = wynik, FG/3PM, minuty, rzuty = FGA/FGM). Każdy błąd zbadaj i popraw; jeśli się nie da,
     usuń dany element (np. mapę). Nie publikuj sprzecznych liczb.
   - Mecz: `away`/`home` (t, s, q, box, dnp z powodem, ts = [pomalowane, 3PM, 3PA, kontry, ławka, REB, TO], record, `_streak`), `status`,
     `shots` (z pozycją `pos`), `pog` (karta „Gracz meczu”), `iso` (data nocy RRRR-MM-DD — zostaw), `_facts` (quarters, runs, max_lead, lead_changes, season_highs, ejections), `_ctx`, `_inj`.
     Pola z `_` są tylko dla Ciebie. ❄️/🩹/🔥, double-double, mapy rzutów, obniżanie oceny blowoutów — build.py robi sam.
3. Poprzednia strona (bez powtórek): przeczytaj `<repo>/index.html` (ostatnia noc). Wypisz jej alerty (`.al`) i adresy klipów.
   Nie powtarzaj alertu o tym samym wydarzeniu (chyba że jest nowy fakt — wtedy „Aktualizacja: …”) ani wczorajszych klipów.
   Jeśli to ta sama noc (ponowny przebieg), możesz wziąć z niej wszystko.
4. Część redakcyjna (schemat: `example_night.json`):
   - `date` („18 grudnia”), `headline` (najmocniejsza historia nocy), `sub` (1–2 zdania).
   - Mecz: `rating` hot/good/meh; `note` (1 zdanie); `players` 4–6 zawodników z obu drużyn {t, name, line, tag?} — `tag` tylko „z ławki”;
     `more` = „Warto wiedzieć” 6–9 pozycji {t, name, line}. Przejdź po kolei: `_facts.season_highs` („30 PTS — season-high, dotąd 27”; pisz „season-high”, nie „max/rekord w sezonie”),
     `_facts.clutch` (kto zrobił różnicę w końcówce: „11 PTS w ostatnich 5 min, gdy ważył się wynik” — okno: ostatnie 5 min, różnica ≤ 12, więc liczy też zatrzymanie comebacku), `_facts.quarters` (wybuchy i zera w kwartach), `_facts.runs`, `max_lead`/`lead_changes` (comebacki, „ani razu nie prowadzili”),
     `ts` (różnice: ławka, zbiórki, kontry, pomalowane), skuteczność gwiazd, DNP gwiazd z powodem, `_streak`. Więcej faktów, nie przymiotników.
     NAJPIERW `_facts.stories` (użytkownik lubi je najbardziej): `new_team` → „pierwszy mecz w barwach X po wymianie z Y”
     (`vs_former` = i od razu przeciw byłej drużynie), `vs_former` → „pierwszy mecz przeciw byłej drużynie”, `return` → „wrócił po N
     opuszczonych meczach”. Rekordy kariery („potrzebuje 6 asyst do 22. miejsca”) NIE — chyba że naprawdę historyczne (top-10 wszech czasów,
     okrągłe kamienie milowe typu 20 000 PTS) i potwierdzone źródłem.
     Urazy w trakcie meczu tylko potwierdzone w newsach (WebSearch), z kwartą.
   - `alerts` (góra strony): WebSearch „Shams Charania” / „NBA trade” z ostatnich 24 h → [{type: trade|news|rumor, teams, title, text, src}].
     „trade” tylko ogłoszone wymiany, zawsze ze źródłem i datą.
   - KONTROLA FAKTÓW przed buildem: przy każdym zdaniu z liczbą wskaż jego źródło (pole z `d` albo link). Bez źródła — usuń.
     Serie („N. wygrana z rzędu”) tylko z `_streak` (np. „W8”). Bilanse tylko z `record`. Rekordy historyczne/klubowe tylko z linkiem.
5. Klipy (`import youtube`). Limit: 100 wyszukiwań na dobę, wspólny dla wszystkich przebiegów danego dnia (odnawia się o 9:00 PL).
   - Najpierw `youtube.use_cache("<repo>/data/yt/RRRR-MM-DD.json")` — ponowny przebieg nie zużywa limitu. Plik commituj ze stroną.
   - `youtube.available()` False → strona bez klipów i bez `potd`, w `sub` „(dziś bez filmów)”.
   - Dla każdego meczu `youtube.candidates(<pełna nazwa gości>, <pełna nazwa gospodarzy>, <start nocy UTC, ISO>)` (2 wyszukiwania + listy kanałów).
     Gdy `youtube.QUOTA_OUT`, wołaj dalej — listy kanałów działają bez limitu. `extra_queries` tylko gdy < 4 kandydatów i limit jest.
   - Wybór na mecz: 1 pełny skrót (`full`) jako `"kind": "full"`, potem 3–6 krótkich (`short`), potem 1–2 klipy 1–3 min.
     Tytuł = krótki POLSKI opis na podstawie `title` kandydata (decyzja użytkownika 22.12: oryginały z YouTube są zbyt
     clickbaitowe). Tylko to, co jest w oryginale: bez emoji, wielkich liter i okrzyków („TOO HOT”, „CRAZY”), nic nie dopowiadaj
     (21.12: wymyślony „alley-oop do Risachera” był błędny). Nazwiska/ksywki tylko takie, jak w oryginale. Gdy oryginał jest
     ogólnikowy, opis też ma być ogólny (np. „Seria trójek”, „Efektowny wsad nad rywalem”). Pełny skrót: „<goście> – <gospodarze>:
     cały mecz w skrócie”. Przykłady: „Klay Thompson: 3000. trójka w karierze”, „Coby White: trudny rzut w końcówce przypieczętowuje
     wygraną Hornets”.
     `ch`, `len`, `url` z kandydata; `t` = drużyna akcji. Tylko akcje z TEGO meczu; bez wywiadów, konferencji,
     reakcji, streamów i gier wideo. ŻADNEGO „AI slopu” (plansze ze statystykami, generowany lektor, tytuły typu „45 PTS 🔥”) —
     candidates() przepuszcza tylko zaufane kanały (`youtube.TRUSTED` + kanały drużyn) i duże kanały bez znamion slopu.
     Lepiej 0 klipów niż slop. Nie szukaj klipów innymi drogami.
   - Mecz bez klipu: zanotuj przyczynę w podsumowaniu sesji. `potd` = najlepsza akcja nocy {t, title, url, ch}.
6. `python3 src/build.py night.json index.html`. Jeśli jest playwright: 390 px bez przewijania w bok, brak błędów JS.
7. Archiwum: `espn.save_archive(d, "RRRR-MM-DD", "<repo>/data/RRRR-MM-DD.json")` (po części redakcyjnej). Zapisuje też
   play-by-play nocy do `<repo>/data/pbp/RRRR-MM-DD.json.gz` (materiał do nauki użytkownika). Jeśli wypisze linię
   `MorningBall MILESTONE: …`, przepisz ją jako jedno zdanie do maila (krok 9) — to jednorazowa wiadomość dla użytkownika.
8. Publikacja:
   - GitHub (główna): `index.html` → `<repo>/index.html` i `<repo>/archive/RRRR-MM-DD.html`, plus `data/…json`, `data/yt/…json` i `data/pbp/…json.gz`.
     Commit „MorningBall RRRR-MM-DD”, `git push origin HEAD:main`. Nie ruszaj `manifest.webmanifest`, `icon-*.png`, `.nojekyll`.
   - Artefakt (zapas): `get_artifact` (slug 249f6a39-28b4-4df9-a033-7d0b01f3429e) → `publish_files` z `index.html` i `data/RRRR-MM-DD.json`,
     `title` „MorningBall · <dzień> <miesiąc>”, `shared_live` = wartość read, `artifact_title` = obecny tytuł. Nie zmieniaj udostępniania.
     Jeśli `publish_files` odpowie 409 (użytkownik edytował stronę artefaktu), NIE wymuszaj zapisu „!”: pomiń artefakt
     i napisz w mailu jedno zdanie, że w artefakcie są zmiany użytkownika do przeniesienia do generatora.
9. Mail (Gmail `send_message`, adres z polecenia zadania): jeden, temat „MorningBall · <data> 🏀”, 1–2 zdania + link
   https://tytusiasty48.github.io/morningball/ (gdy push się nie udał: link do artefaktu). Nic więcej — poza zdaniem z linii MILESTONE (krok 7), gdy się pojawi.

## Ściąga techniczna
- ☕ Zagadka na kawę (od 22.12, na górze strony): build.py sam losuje mapę rzutów bez nazwiska i 3 odpowiedzi z danych nocy
  (ziarno = data, więc ponowny przebieg daje tę samą zagadkę). Nic nie dopisuj; nie usuwaj pola `iso` z danych espn.night.
  Przy nocy z jednym meczem zagadki nie ma. Wynik i serię dni pamięta przeglądarka użytkownika.
- 📈 Przebieg meczu — WŁĄCZONE (21.12): espn.night sam dodaje `wp` do meczów z wyrównaną końcówką albo dogrywką, z comebackiem
  (zwycięzca miał ≤ 30% szans) albo z załamaniem (przegrany prowadził ≥ 10 pkt); build.py rysuje krzywą z plakietkami
  (same emoji: ⚡ akcja meczu, 🏁 prowadzenie na stałe, 📉 najniżej/załamanie, 🔥 gorąca ręka; pasma serii ≥ 10:0). Nic nie dopisuj.
  `wp.marks`/`wp.runs` to fakty z play-by-play — możesz z nich korzystać w `more`, ale nie przepisuj ich słowo w słowo.
  Pod krzywą: statystyki przebiegu (zmiany prowadzenia, remisy, najwyższe prowadzenie, czas prowadzenia) i słupki różnicy punktów w kwartach (w górę gospodarze, w dół goście, obok „+N”; zmiana użytkownika z 22.12). Przy ⚡/🏁/🔥
  build.py sam podpina klip z `clips`, gdy jego tytuł zawiera nazwisko zawodnika i pasuje do akcji — dlatego tytuły klipów
  zawsze zostawiaj oryginalne (z nazwiskami). Zmiany prowadzenia w `_facts.lead_changes` to od 21.12 oficjalna liczba ESPN
  (liczy też zmianę przez remis) — wcześniej było zaniżone.
- 🎬 Asysty na boisku — WŁĄCZONE (22.12): espn.night sam dodaje `sim` (espn.ast_sim) do meczu najlepszego podającego nocy
  (najwięcej asyst, min. 6; jedna animacja na stronę), a build.py z `src/sim.js` rysuje animację 2,5D. Prawdziwe (ESPN):
  podający, strzelec, numery koszulek, miejsce i rodzaj akcji (ścięcie, wejście pod kosz, alley-oop…), czas, wynik, nazwa hali.
  Umowne i podpisane na stronie: tor ruchu (wjazd pod kosz i podanie, ruch strzelca przed złapaniem), miejsce podania,
  obrońcy (bez numerów — ESPN nie zapisuje krycia), kibice (wstają po wsadach, alley-oopach i rzutach w końcówce) i strona
  boiska w 1. połowie (kosze zmieniają się po przerwie jak w NBA, dogrywki = 2. połowa). Kamera domyślnie zza pleców
  podającego, przycisk „🎥” przełącza na widok jak w telewizji (zapamiętany w przeglądarce). Parkiet i trybuny to własny wzór w barwach
  gospodarzy — nie wstawiaj prawdziwych parkietów ani zdjęć hal. Nic nie dopisuj i nie zmieniaj pola `sim` (opisy akcji są
  generowane z danych); nie usuwaj `src/sim.js`. Możesz wspomnieć najlepszego podającego w `more`, ale bez opisywania animacji.
- 🕸️ Sieć asyst — WŁĄCZONE (22.12): espn.night sam dodaje `net` (espn.ast_net) do najwyżej 2 meczów nocy, w których ktoś
  miał co najmniej 10 asyst (decyzja użytkownika: tylko przy zawodnikach z dużą liczbą asyst). Kółka z numerami koszulek
  stoją mniej więcej na pozycjach zawodników, tylko najczęstsze podania. Nie dodawaj sieci do innych meczów i nie zmieniaj pola.
- ⏱️ Ostatnie 2 minuty — WŁĄCZONE (22.12): espn.night sam dodaje `l2m` (espn.l2m) do każdego meczu z wyrównaną końcówką
  (w ostatnich 2 min różnica w którymś momencie ≤ 5): akcja po akcji tylko z play-by-play ESPN, tablica trenera z miejscami
  rzutów na całym boisku (każda drużyna na swój kosz; strony umowne, rzuty lewego kosza obrócone o 180° względem prawego;
  parkiet to własny wzór w barwach gospodarzy z logo z nagłówka i nazwą hali z ESPN zwykłym tekstem, bez logo sponsorów i ligi;
  wszystkie 30 hal ma własny wzór w build.ICONIC (kolory pasów i trumien, napisy, ozdoby, tekstury drewna: parquet, herringbone,
  graywood, vplank, weave; logo na parkiet z src/*_court_logo.png tam, gdzie logo z ESPN jest białe na ciemne tło lub
  użytkownik dał inne). Na górnym pasie przy linii środkowej zawsze nasz znak MorningBall (build.mb_mark) zamiast logo ligi.
  Nie rób podróbek logotypów sponsorów ani podpisów). Napisy na parkiecie: czcionka Archivo (SIL OFL 1.1, src/archivo-court.woff2, licencja
  src/archivo-OFL.txt), osadzona w stronie. Tekstury: src/textures.py (ręcznie, numpy).
  Animacje odtwarzania (src/l2m.js, dane w `data-an`): lot piłki z miejsca rzutu, rzuty wolne po kolei, gwizdek w miejscu faulu,
  przechwyt w miejscu straty i — gdy zaraz po nim pada kosz tej drużyny (≤ 8 s) — kozioł przez boisko do miejsca rzutu i „kto bierze ostatnie rzuty” z archiwum data/pbp. Na górze sekcji build.py daje link do końcówki na YouTube
  (krótki klip o końcówce, jeśli jest wśród `clips`, inaczej skrót całego meczu od ok. 2,5 min przed końcem filmu) — dlatego
  tytuły klipów o rozstrzygających akcjach pisz jasno (np. „Tatum: trójka na wygraną”). Nie dopisuj nic do pola `l2m`.
  Animacji końcówki nie robimy (decyzja użytkownika: skrót z YouTube jest ciekawszy niż animacja z częściowo umownym ruchem).
- 🛡️ Cicha obrona — WŁĄCZONE (22.12): espn.night sam dodaje `df` (espn.stopper) przy 1–2 zawodnikach nocy, których obrony
  nie widać w punktach (≤ 14 pkt, nie gracz meczu): rywale pod koszem i punkty rywali na 100 posiadań, gdy był na boisku
  i gdy siedział. Wejścia/zejścia odtworzone z play-by-play i sprawdzone co do punktu z +/- w box score — bez zgodności
  zawodnik nie trafia na stronę. To NIE jest „DFG%” (kto kogo krył) — tych danych śledzących NBA.com nie mamy; nie pisz tak.
  Możesz wspomnieć zawodnika w `more`, ale tylko liczbami z pola `df`. Nie dopisuj nic do pola `df`.
- Mecz z krzywą nie ma osobnej sekcji „Kwarty” — wyniki kwart są pod osią krzywej (build.py, 21.12).
- Play-by-play `data/pbp/*.json.gz` (opis: `data/pbp/README.md`): zapisuje save_archive; `espn.load_pbp(ścieżka)` do wczytania.
- Mapy rzutów: współrzędne ESPN przeliczone na układ NBA (sprawdzone na 377 rzutach); niecelne „heave” pominięte (nie liczą się do FGA). Na mapie dwóch najlepszych strzelców; jeśli obaj z jednej drużyny, dochodzi trzeci z drugiej, wybrany przez scorer(): spośród mających ≥80% punktów najlepszego strzelca drużyny, punkty × skuteczność (TS) + połowa punktów w clutchu — robi to build.py. Karta gracza meczu stoi przed mapą i nie powtarza rzutów (FG/3P/FT są na mapie); ma linijkę „W końcówce” i przycisk do jego mapy.
- And-one: celny rzut + faul przy rzucie + wolny „1 of 1” tego samego zawodnika w tej samej sekundzie.
- Gracz meczu (liczy espn.pog, nie Claude): Game Score × poprawka na skuteczność TS% (0,85–1,2) × 1,1 dla zwycięzców; do Game Score doliczana wartość w clutchu (ostatnie 5 min, różnica ≤ 12; strata w clutchu liczy się podwójnie: −1 w Game Score i −1 w clutchu) — nie oficjalny wybór NBA; średnie sprzed meczu; pozycja z `espn.role()`, poprawki użytkownika w `espn.KNOWN_POS`.
- Archiwum `data/*.json`: tabele jako listy + `cols`; `ctx` = kursy DraftKings, odpoczynek, sędziowie, frekwencja, prawdopodobieństwo wygranej.
- Linki do klipów zawsze `watch?v=` (także Shorty — `/shorts/` przycina obraz w aplikacji YouTube).
- Tabela: miejsce + mała strzałka ▲▼ (zmiana po nocy), ostatnie 5 meczów (kwadraty, ostatni odsunięty), W-L, PCT, DIFF (średnia różnica punktów; PPG/OPP zostają w danych) — z espn.standings(). Dom/wyjazd pomijamy (decyzja użytkownika).
- Pasek u góry z wynikiem meczu, który się czyta (build.py, sam JS) — nic nie trzeba robić.
- Strona (21.12): klipy zawsze widoczne; od „Kwart” w dół każda sekcja zwinięta pod paskiem (build.py). „Dziś w nocy” (na samym dole, pod tabelą, potem „↑ Na górę”) = `d["tonight"]`
  z espn.night (godziny polskie, zielone = start do 1:30). Karta gracza meczu bez medalu AND ONE.
