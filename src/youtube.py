"""Klipy z YouTube przez oficjalne YouTube Data API v3 (bez Maca).

Klucz NIE jest w kodzie ani w czacie: użytkownik zapisał go jako „network secret” środowiska
(host www.googleapis.com, nagłówek X-goog-api-key). Serwer pośredniczący Anthropic dokleja go sam.
Bez klucza API odpowiada 403 -> available() == False -> strona bez klipów (z uczciwą notką).

Limity (Google): 100 wywołań search.list dziennie + 10 000 jednostek na resztę (videos/channels/playlistItems = 1 jednostka).
Dlatego krótkie klipy bierzemy głównie z list „ostatnio dodane” kanałów (playlistItems, tanio), a search tylko 2 razy na mecz.
Jeden projekt Google = jeden klucz. Nie zakładamy drugiego projektu, żeby obejść limit (zabraniają tego zasady YouTube API).
"""
import json
import re
import urllib.parse
import urllib.request
import urllib.error

API = "https://www.googleapis.com/youtube/v3"
BAD = ("interview", "postgame", "post-game", "post game", "presser", "press conference", "reacts", "reaction",
       "talks", "locker room", "podcast", "live", "stream", "full press", "media availability", "betting", "picks",
       "prediction", "preview", "fantasy", "nba 2k", "2k26", "2k27", "wywiad", "konferencja")


def _get(path, **params):
    url = "%s/%s?%s" % (API, path, urllib.parse.urlencode(params))
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.load(r)


def available():
    """Czy klucz działa (1 jednostka limitu)."""
    try:
        _get("videos", part="id", id="dQw4w9WgXcQ")
        return True
    except urllib.error.HTTPError:
        return False
    except Exception:
        return False


def _dur(s):  # ISO 8601 PT#H#M#S -> sekundy
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", s or "")
    if not m:
        return 0
    h, mi, se = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + se


def ok_in_pl(v):
    """Film publiczny, przetworzony, bez ograniczenia wieku i NIE zablokowany w Polsce."""
    st = v.get("status", {})
    if st.get("privacyStatus") != "public" or st.get("uploadStatus") != "processed":
        return False
    cd = v.get("contentDetails", {})
    rr = cd.get("regionRestriction") or {}
    if "PL" in rr.get("blocked", []):
        return False
    if "allowed" in rr and "PL" not in rr["allowed"]:
        return False
    if (cd.get("contentRating") or {}).get("ytRating") == "ytAgeRestricted":
        return False
    if v.get("snippet", {}).get("liveBroadcastContent") not in (None, "none"):
        return False
    return True


def details(ids):
    out = []
    for i in range(0, len(ids), 50):
        r = _get("videos", part="snippet,contentDetails,status", id=",".join(ids[i:i + 50]))
        out += r.get("items", [])
    return out


def search(q, after_iso, n=25, short=False):
    """after_iso: np. '2026-12-17T00:00:00Z' (początek nocy meczowej, UTC). short=True -> tylko filmy < 4 min (videoDuration=short)."""
    kw = {"videoDuration": "short"} if short else {}
    r = _get("search", part="id", q=q, type="video", maxResults=n, order="relevance",
             publishedAfter=after_iso, regionCode="PL", safeSearch="none", **kw)
    return [it["id"]["videoId"] for it in r.get("items", []) if it.get("id", {}).get("videoId")]


HUBS = ("@HouseofHighlights", "@NBA", "@BleacherReport", "@GametimeHighlights", "@CourtVision")


def channel_id(handle):
    try:
        it = _get("channels", part="id", forHandle=handle).get("items", [])
        return it[0]["id"] if it else None
    except Exception:
        return None


def uploads(cid, after_iso, n=50):
    """Ostatnie filmy kanału (playlist „uploads” = UU + id bez „UC”), 1 jednostka za stronę."""
    try:
        r = _get("playlistItems", part="contentDetails", playlistId="UU" + cid[2:], maxResults=n)
    except Exception:
        return []
    return [it["contentDetails"]["videoId"] for it in r.get("items", [])
            if it["contentDetails"].get("videoPublishedAt", "") >= after_iso]


_HUB_IDS = None


def candidates(away_name, home_name, after_iso, extra_queries=()):
    """Kandydaci na klipy z meczu: tylko działające w PL, bez wywiadów/konferencji. Claude wybiera 4–8
    i sprawdza w tytule/opisie, że to akcje z TEGO meczu (nazwy drużyn albo zawodników z box score)."""
    ids = []
    qs = [("%s vs %s highlights" % (away_name, home_name), False),
          ("%s %s #shorts" % (away_name.split()[-1], home_name.split()[-1]), True)]  # krótkie klipy: użytkownik chce ich dużo
    qs += [(q, True) for q in extra_queries]
    for q, short in qs:
        for vid in search(q, after_iso, short=short):
            if vid not in ids:
                ids.append(vid)
    # kanały drużyn (znalezione w wynikach) + duże kanały z akcjami: ostatnie wrzutki, dużo Shortów, prawie za darmo
    global _HUB_IDS
    if _HUB_IDS is None:
        _HUB_IDS = [c for c in (channel_id(h) for h in HUBS) if c]
    team_ch = set()
    pool = details(ids)
    for v in pool:
        ct = v["snippet"].get("channelTitle", "")
        if any(n.lower() == ct.lower() for n in (away_name, home_name)):
            team_ch.add(v["snippet"]["channelId"])
    more = [vid for cid in list(team_ch) + _HUB_IDS for vid in uploads(cid, after_iso) if vid not in ids]
    nick = [away_name.split()[-1].lower(), home_name.split()[-1].lower()]
    for v in details(more):
        sn = v["snippet"]
        low = (sn.get("title", "") + " " + sn.get("description", "")[:300]).lower()
        if sn["channelId"] in team_ch or any(k in low for k in nick):
            pool.append(v)
    out = []
    for v in pool:
        sn = v["snippet"]
        title = sn.get("title", "")
        low = (title + " " + sn.get("description", "")[:300]).lower()
        if any(b in title.lower() for b in BAD):
            continue
        if not ok_in_pl(v):
            continue
        secs = _dur(v["contentDetails"].get("duration"))
        if secs == 0:
            continue
        url = ("https://www.youtube.com/shorts/%s" if secs <= 70 else "https://www.youtube.com/watch?v=%s") % v["id"]
        out.append({"id": v["id"], "url": url, "title_en": title,
                    "ch": sn.get("channelTitle", ""), "secs": secs, "len": "%d:%02d" % (secs // 60, secs % 60),
                    "short": secs <= 70, "published": sn.get("publishedAt"),
                    "mentions": [n for n in (away_name, home_name) if n.lower() in low],
                    "desc": sn.get("description", "")[:300]})
    # najpierw Shorty i 1–3 min, potem dłuższe; pełny skrót (8–15 min) osobno jako kind "full"
    out.sort(key=lambda c: (0 if c["short"] else 1 if c["secs"] <= 200 else 2 if c["secs"] < 480 else 3, -len(c["mentions"])))
    return out
