# Studio

Status: pierwsze wydanie 23.12.2026 (specjalne, o wymianach): `data/studio/2026-12-22.json`. Automat nie pisze Studia sam;
tekst przygotowujemy z użytkownikiem i commitujemy przed porannym przebiegiem. build.py wyświetla plik `data/studio/<iso nocy>.json`.

Format pliku: `title`, `intro`, opcjonalnie `kicker` (plakietka przy nagłówku), `special` + `chip` (baner w nagłówku strony),
`segments` = [{`h`, `teams` (skróty jak w logos.json), `lines` = [["T"|"M", tekst]]}], `sources` = [{`t`, `u`}], `note`.
Gotowy tekst przechodzi przez skill humanizacji (bez półpauz/myślników w roli em dasha, bez „to nie X, to Y”, konkret zamiast ogólników).

Jedna debata na całą noc, po polsku, przed kartami meczów (pod „Liderami nocy”). Ok. 12–16 replik, dłuższe odpowiedzi Marcusa.

## Persony (fikcyjne — nie podrabiamy prawdziwych dziennikarzy)
- **Tucker „Truck” Brandt** — biały Amerykanin z Indiany, były walk-on z college'u, wściekły gość z podcastu. Kocha harówkę i obronę, nienawidzi „cegieł” i oszczędzania gwiazd.
  Przeklina bez ograniczeń, ale TYLKO z frustracji grą zawodników/trenerów — nigdy „z dupy” ani na przywitanie.
- **Marcus „11” Hollins** — czarnoskóry były rozgrywający, 11 sezonów w NBA, potem asystent trenera. Z Nowego Jorku: żyje Knicks i Nets, ulubiony zawodnik Kyrie Irving.
  Spokojny, merytoryczny, broni kontekstem (minuty, urazy, wiek, back-to-back), ale rozlicza gwiazdy i decyzje trenerów/GM-ów liczbami.

## Treść
- Opinie, nie wyliczanka. Kontekst sezonu z tabeli (miejsce, bilans, play-off / play-in), wymiany i decyzje GM-ów, błędy trenerów (składy w końcówce, brak timeoutu).
- Mówią jak ludzie, którzy oglądali mecz — nigdy „relacje z meczu piszą…”.
- Każda liczba z danych (box score, drużynowe, tabela) albo potwierdzona w źródle (urazy, wiek, powroty, draft). Nic nie zmyślać.
- Ktoś nie grał → przyczyna z box score ESPN (np. „DNP-ILLNESS”); NBA.com bywa mniej dokładne („Coach's Decision”). Bez powodu w źródle — nie zgadywać.
- Zapis: lata, bilanse, różnice i statystyki cyframi: 2025, 9-16, -21, 6/17, 52% (do audio zamieniane na słowa dopiero przy syntezie).

## Audio (później)
- Piper, dwa polskie męskie głosy z huggingface.co (użytkownik doda domenę). Tucker: szybciej, wyżej, głośniej; Marcus: wolniej, niżej.
