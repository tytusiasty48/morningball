# Play-by-play: materiał do nauki

Każda noc to jeden plik `RRRR-MM-DD.json.gz`. W środku są wszystkie akcje wszystkich meczów tej nocy (ok. 480 na mecz), prosto z ESPN, w zwartej postaci.
Automat dopisuje nowy plik co rano. Dane są od początku sezonu zasadniczego (20 października 2026).

## Jak wczytać (Python)

```python
import gzip, json

with gzip.open("data/pbp/2026-12-20.json.gz", "rt", encoding="utf-8") as f:
    noc = json.load(f)

mecz = noc["games"][0]
print(mecz["away"], mecz["home"], mecz["final"])   # np. WSH BKN [102, 105]
print(noc["cols"])                                  # nazwy kolumn
print(mecz["plays"][0])                             # pierwsza akcja meczu
```

## Kolumny jednej akcji (`plays`)

| kolumna | co to jest |
|---|---|
| `q` | kwarta (5, 6… = dogrywki) |
| `sec` | sekundy do końca kwarty |
| `team` | drużyna, której dotyczy akcja (np. `BOS`) |
| `type` | numer typu akcji; nazwy są w `noc["types"]` (np. `"92": "Jump Shot"`) |
| `who` | zawodnicy akcji jako numery z listy `mecz["players"]`; przy rzucie: [rzucający, asystujący/blokujący] |
| `pts_att` | za ile był rzut (1 = wolny, 2, 3); 0 = to nie rzut |
| `made` | 1 = celny |
| `x`, `y` | miejsce rzutu w stopach: x od 0 do 50 w poprzek boiska (kosz na x = 25), y od linii końcowej. Od 22.12 także przy stratach i faulach (miejsce w połowie drużyny z piłką; ESPN nie mówi, w której połowie — przy faulach taktycznych bywa to druga połowa). Zbiórek nie zapisujemy: ESPN kopiuje im miejsce rzutu |
| `away`, `home` | wynik po tej akcji |
| `wp` | szansa gospodarzy na zwycięstwo według ESPN (surowa, bywa z błędami w pojedynczych wierszach) |

`mecz["players"]` to lista `[id ESPN, nazwisko, drużyna, pozycja, czy w pierwszej piątce]`.

## Znaczniki meczu

- `close` = 1: wyrównana końcówka (w ostatnich 2 minutach 4. kwarty różnica najwyżej 5 punktów) albo dogrywka.
- `check` = 1: suma punktów z akcji zgadza się z wynikiem końcowym. W ok. 3% meczów ESPN ma drobne błędy w kolejności akcji, więc do analiz najlepiej brać tylko `check` = 1.

## Pierwsze ćwiczenie

Kto trafił najwięcej punktów w ostatnich 2 minutach wyrównanych meczów?

```python
import glob, collections

pkt = collections.Counter()
for plik in glob.glob("data/pbp/*.json.gz"):
    with gzip.open(plik, "rt", encoding="utf-8") as f:
        noc = json.load(f)
    for m in noc["games"]:
        if not (m["close"] and m["check"]):
            continue
        for q, sec, team, typ, who, pts_att, made, x, y, a, h, wp in m["plays"]:
            if q >= 4 and sec <= 120 and made and who:
                pkt[m["players"][who[0]][1]] += pts_att

print(pkt.most_common(10))
```
