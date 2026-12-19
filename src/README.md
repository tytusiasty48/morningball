# MorningBall — codzienny pipeline v4 (CHMURA, bez Maca) — 17.12.2026

Pliki z artefaktu (zapisz wszystkie w jednym folderze, bez skracania): `build.py` (generator), `shot.js` (animacja mapy rzutów),
`logos.json` (przezroczyste loga ESPN), `espn.py` (dane z ESPN), `youtube.py` (klipy przez YouTube Data API), `example_night.json` (wzór schematu).
Sieć: działają `site.api.espn.com` i `www.googleapis.com` (klucz YouTube dokleja sam serwer pośredniczący — NIE szukaj go, nie proś o niego).
Nie używaj przeglądarki ani komputera użytkownika — wszystko robi się w chmurze.

## Zasady od użytkownika (ważne)
- Tylko prawdziwe dane (ESPN). Nic nie wymyślać „dla sensacji” — każda ciekawostka policzalna z danych albo potwierdzona źródłem.
- Skróty statystyk po angielsku: PTS, REB, OREB, AST, STL, BLK, TO, FG, 3PT, FT („46 PTS · 15 REB · 8 AST”).
- Game Score (`espn.gmsc`), TS% i +/- tylko do oceny i wyboru zawodników — NIE pokazuj ich na stronie.
- Liczby cyframi (2025, 9-16, -21). Język polski, potoczny, krótko. Bez opisów meczów prozą.
- Triple-double/double-double w liniach zawodników dopisuje build.py sam z box score (nie trzeba dawać w `tag`).
- Klipy: tylko YouTube, tylko przez `youtube.py` (sprawdza blokadę w Polsce, wiek, publiczność). Nie pobierać filmów, nie omijać zabezpieczeń NBA.
  Odrzucaj wywiady, konferencje, reakcje, podcasty, transmisje. Klip musi pokazywać akcje z TEGO meczu.
- Wygląd robi build.py (Figtree, bez zaokrągleń, kolory drużyn, panele drużyn, loga) — nie zmieniaj CSS ręcznie.

## Kroki
0. ZAWSZE zbuduj i opublikuj nową wersję oraz wyślij maila — także gdy obecna strona pokazuje już tę samą noc (ręczne „Run now”, test modelu).
   Nigdy nie kończ bez publikacji z powodu „nic nowego”. Jeśli coś blokuje (brak danych, błąd), wyślij maila z krótką przyczyną.
1. Data: noc meczowa = poprzedni dzień w czasie USA (ET) względem chwili uruchomienia (Warszawa rano → wczorajsza data USA). Format `RRRRMMDD`.
2. Dane: `import espn; d, rep = espn.night("RRRRMMDD")`.
   - `rep` = wyniki KONTROLI (suma PTS = wynik, kwarty = wynik, FG/3PM z box = drużyny, minuty ≈ 240(+25/OT), rzuty z play-by-play = FGA/FGM z box).
     Każdy błąd: zbadaj i popraw przed publikacją; jeśli się nie da — usuń dany element (np. mapę zawodnika), nie publikuj sprzecznych liczb.
   - W każdym meczu: `away`/`home` (t, s, q, box z min i `st`, dnp z powodem ESPN, ts, record), `status`, `shots` (zawodnicy z ≥ 5 rzutami,
     and-one jako 9. element), `pog` (karta „Gracz meczu”), `_facts` (podział punktów/rzutów na kwarty, runy ≥ 8 pkt, max prowadzenie, zmiany prowadzenia, wyrzucenia),
     `d["standings"]` (tabela). Pola zaczynające się od `_` są tylko dla Ciebie — build.py je ignoruje.
3. Część redakcyjna (dopisz do `d`, schemat jak example_night.json):
   - `date` („16 grudnia”), `headline` (najmocniejsza historia nocy, krótko), `sub` (1–2 zdania).
   - Na mecz: `rating` hot/good/meh (blowout: końcowa różnica ≥ 11 i po 3. kwarcie ≥ 10 → build.py sam obniża do „meh”; wyjątek `"keep_rating": true` przy historycznym występie),
     `note` (1 zdanie), `players` (3–6 zawodników z obu drużyn: {"t","name","line","tag"?}; `tag` „z ławki” dla rezerwowych, „double-double”/„triple-double” zgodnie z liczbami),
     `more` = „Warto wiedzieć”: 6–9 pozycji na mecz (mniej tylko gdy dane naprawdę nie dają więcej). Przejdź po kolei przez:
     `_facts.season_highs` (rekord sezonu: „Quickley 30 PTS — najwięcej w sezonie, dotąd 27”), `_facts.quarters` (kto wybuchł w której kwarcie,
     kto 0 w połowie), `_facts.runs`, `max_lead`/`lead_changes` (comeback, „ani razu nie prowadzili”), `ts` (punkty z ławki, zbiórki, kontry,
     pomalowane — różnice między drużynami), skuteczność (np. 0/6 za 3 gwiazdy), DNP gwiazd z powodem, `_streak`.
     Każda pozycja musi być prawdziwa i policzalna (KONTROLA FAKTÓW) — więcej faktów, nie więcej przymiotników.
     `more` = „Warto wiedzieć”: jak najwięcej, ale tylko z `_facts`/box/dnp (np. „Tatum 0/6 za 3 w 1. połowie, 5/5 w 3. kwarcie”, „run 14:0 w 3. kwarcie”, powód DNP gwiazdy).
     Każda pozycja `more` MUSI mieć `"t"` drużyny z tego meczu. Urazy w trakcie meczu: tylko potwierdzone WebSearch (newsy), z kwartą.
   - Mapy rzutów: zostaw `shots` — build.py sam pokazuje max 2 na mecz i tylko dobre występy (≥ 30 PTS albo ≥ 15 PTS przy ≥ 40% FG).
   - BEZ POWTÓREK (dotyczy tylko alertów i klipów, NIE decyduje o tym, czy publikować): przed pisaniem pobierz obecny index.html z artefaktu (read_file — to wczorajsza strona) i wypisz z niego tytuły alertów (`.al`),
     nagłówek i adresy klipów. Nie powtarzaj alertu o tym samym wydarzeniu (np. wymiana ogłoszona wczoraj) — tylko jeśli jest NOWY fakt
     (oficjalne potwierdzenie, nowe szczegóły), wtedy krótko „Aktualizacja: …”. Nie używaj klipów, które były wczoraj. Jeśli obecna strona to TA SAMA noc (ponowny przebieg), powtórki z niej są dozwolone.
   - `alerts` (góra strony): WebSearch „Shams Charania” / „NBA trade” z ostatnich 24 h → [{type: "trade"|"news"|"rumor", teams: [TRI], title, text, src}].
     "trade" tylko ogłoszone/zgłoszone wymiany, zawsze źródło i data. Bez potwierdzenia — nic.
   - KONTROLA FAKTÓW (obowiązkowa, przed buildem): wypisz sobie KAŻDE zdanie z liczbą z headline/sub/note/players/more/alerts i przy każdym wskaż,
     skąd jest: pole z `d` (box, q, ts, _facts, _streak, record, dnp, pog) albo źródło z WebSearch (link). Czego nie umiesz wskazać — usuń.
     Serie („N. wygrana z rzędu”, „N porażek z rzędu”) TYLKO z `_streak` (ESPN, np. "W7" = 7 wygranych z rzędu po tej nocy). Bilanse tylko z `record`.
     Serie historyczne/H2H („przerwali serię 17 porażek z X”), rekordy klubu/ligi — tylko z linkiem do źródła z ostatnich dni; bez źródła pomiń.
     (Test 17.12 napisał „8. wygrana z rzędu” przy ESPN W7 — dlatego ta reguła.)
4. Klipy (`import youtube`). LIMIT: 100 wyszukiwań na dobę, wspólny dla WSZYSTKICH przebiegów danego dnia (odnawia się o 9:00 PL).
   - NAJPIERW `youtube.use_cache("<repo>/data/yt/RRRR-MM-DD.json")` (repo tytusiasty48/morningball; bez repo: "data/yt/RRRR-MM-DD.json"
     i wgraj ten plik do artefaktu). Dzięki temu ponowny przebieg tej samej nocy nie zużywa limitu. Plik commituj razem ze stroną.
   - `youtube.available()` False → brak klucza: strona BEZ klipów i bez `potd`, w `sub` „(dziś bez filmów)”.
   - Dla KAŻDEGO meczu: `youtube.candidates(<pełna nazwa gości>, <pełna nazwa gospodarzy>, <start nocy w UTC, ISO>)` — robi tylko 2 wyszukiwania
     (pełny skrót 4–20 min + krótkie), resztę bierze z kanałów drużyn i dużych kanałów (tanio), odrzuca kanały < 20 tys. subskrybentów
     (poza kanałami drużyn/dużymi hubami). extra_queries tylko gdy mecz ma < 4 kandydatów i `youtube.QUOTA_OUT` jest False.
     Gdy `QUOTA_OUT` = True, i tak wołaj candidates dla pozostałych meczów (listy kanałów działają bez limitu wyszukiwań).
   - Wybór na mecz (jeśli kandydaci są): DOKŁADNIE 1 pełny skrót meczu (`full`=True, np. Gametime „Full Game Highlights”, ~8–15 min) jako
     `"kind": "full"`, potem 3–6 Shortów/krótkich akcji (`short`=True), potem 1–2 klipy 1–3 min. Tytuł krótko po polsku, `ch`/`len`/`url`
     z kandydata, `t` = drużyna akcji. Odrzuć kandydata, który nie dotyczy TEGO meczu (tytuł/opis bez tej drużyny/zawodnika z box score).
     Nie bierz kanałów typu „streamer”, reakcje, kompilacje z gier wideo.
   - Mecz bez żadnego klipu: zanotuj w podsumowaniu sesji (z przyczyną: QUOTA_OUT / brak kandydatów).
   - `potd` = najlepsza akcja nocy {t, title, url, ch}.
5. `python3 build.py night.json index.html`. Sprawdź playwrightem (jeśli jest; inaczej pomiń): szerokość 390 px bez przewijania w bok, brak błędów JS.
6. ARCHIWUM (przed publikacją): `espn.save_archive(d, "RRRR-MM-DD", "data/RRRR-MM-DD.json")` — data = noc meczowa USA. `d` musi już mieć
   alerts, clips, rating, headline (część redakcyjna). Plik zostaje w artefakcie na zawsze (dzienna tabela, kontuzje, wymiany, klipy).
   Publikacja: `mcp__claude-artifacts__get_artifact` (slug 249f6a39-28b4-4df9-a033-7d0b01f3429e) → `publish_files` z `index.html` ORAZ `data/RRRR-MM-DD.json` (inne pliki zostają),
   `base_version` = wersja z get_artifact, `title` „MorningBall · <dzień> <miesiąc po polsku>”, `shared_live` = wartość read (np. "public"), `artifact_title` = obecny tytuł.
   Nie zmieniaj udostępniania.
6b. GITHUB PAGES (główna strona, pełny ekran na telefonie): jeśli w sesji jest repozytorium `tytusiasty48/morningball`
   (sklonowane przez zadanie; inaczej spróbuj `git clone https://github.com/tytusiasty48/morningball`):
   skopiuj `index.html` → `<repo>/index.html` i `<repo>/archive/RRRR-MM-DD.html`, `data/RRRR-MM-DD.json` → `<repo>/data/`,
   pliki `src/*` z artefaktu → `<repo>/src/` (kopia kodu). Nie ruszaj `manifest.webmanifest`, `icon-*.png`, `.nojekyll`.
   Commit „MorningBall RRRR-MM-DD” i push na gałąź `main` (`git push origin HEAD:main`). Jeśli push się nie uda — zanotuj powód
   i jedź dalej (artefakt jest zapasem).
7. Gmail `send_message` na adres z polecenia zadania (link: https://tytusiasty48.github.io/morningball/ gdy push na GitHub się udał,
   inaczej link do artefaktu): JEDEN krótki mail po polsku, temat „MorningBall · <data> 🏀”, 1–2 zdania (nagłówek nocy) + link
   (patrz wyżej). Nic więcej.
8. Jeśli ESPN nie odpowiada (po 3 próbach co kilka minut): nie publikuj pustej strony; wyślij jednego maila „MorningBall dziś nie powstał — ESPN nie odpowiadało”.

## Szczegóły techniczne
- Mapa rzutów: współrzędne ESPN przeliczone w `espn.shots()` na układ NBA (dziesiąte części stopy, kosz 0,0) — sprawdzone na 377 rzutach z 16.12.
  Niecelne „heave” z końca kwarty pomijane (nie liczą się do FGA). Typy rzutów po angielsku — build.py liczy strefy i tłumaczy.
- And-one: `espn.and_ones()` (celny rzut + faul przy rzucie + wolny „1 of 1” tego samego zawodnika w tej samej sekundzie).
- Gracz meczu: najwyższy Game Score; pozycja z `espn.role()` (ESPN zna tylko G/F/C — gdy niepewne, hybryda G/F lub F/C; poprawki użytkownika w `espn.KNOWN_POS`, np. Wembanyama = C, Davis = F/C); średnie sezonu SPRZED meczu (sumy ESPN minus ten mecz). Karta: same liczby, bez pasków.
- Tabela: `espn.standings()`; zmiany miejsc i W/L z nocy build.py liczy sam.
- Loga: `src/logos.json`, osadzane raz jako klasy CSS (`build.with_logos`).
- Panele drużyn: „Wyróżnieni” + „Warto wiedzieć” w jednym panelu na drużynę (tło w kolorze zespołu, jedno logo).
- Animacja: rzuty pod koszem = wsad/lay-up (SLAM! / LAY-UP), and-one = napis AND ONE; HOT/COLD od 4 rzutów w strefie.

## 18.12
- Box score: 🔥 = mocny występ z ławki, 🩹 = słaby mecz zaraz po powrocie (≥ 2 opuszczone mecze, `p["back"]` z espn.night — zamiast ❄️), ❄️ = słaby występ (≥ 15 min, uproszczony Game Score ≤ 3 i ≥ 6 rzutów albo ≥ 4 straty) — build.py liczy sam.
- Animacja mapy rzutów: przed każdym rzutem pulsujące kółko w miejscu rzutu (bez linii — użytkownik nie chce) (shot.js `origin`).
- Tabela: komórka drużyny ma wewnętrzny <span> (bez display:flex na <td>), żeby linie play-off/play-in były równe.
- Archiwum `data/*.json`: tabele jako listy + `cols` (nagłówki). Do analiz/predykcji: wczytaj wszystkie pliki, pd.DataFrame(a["box"], columns=a["cols"]["box"]) itd.
  `ctx`: linie DraftKings (spread gospodarzy, O/U, moneyline), odpoczynek (0 = back-to-back), sędziowie, frekwencja, seria sezonowa,
  prawdopodobieństwo wygranej gospodarzy po każdej akcji (wp_home); `news` = nagłówki ESPN z dnia.
  Statystyki meczów ESPN da się zawsze pobrać ponownie; archiwum jest ważne dla rzeczy dziennych (tabela danego dnia, kontuzje, alerty, klipy).

## 18.12 (GitHub Pages)
- Strona główna: https://tytusiasty48.github.io/morningball/ (repo publiczne, Pages z gałęzi main). build.py ma meta PWA
  (manifest, apple-touch-icon, viewport-fit=cover, safe-area) — po „Dodaj do ekranu początkowego” otwiera się na pełnym ekranie.
- Newsy ESPN w archiwum tylko z kluczowymi słowami (wymiany, kontuzje, zawieszenia, kontrakty, afery).
