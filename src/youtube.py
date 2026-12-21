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


QUOTA_OUT = False   # True po błędzie quotaExceeded — dalej tylko tanie listy kanałów
_CACHE = {}
_CACHE_PATH = None


def use_cache(path):
    """Plik z wynikami wyszukiwań tej nocy (np. <repo>/data/yt/RRRR-MM-DD.json). Ponowny przebieg tego samego dnia
    NIE wydaje drugi raz limitu 100 wyszukiwań/dobę (limit odnawia się o 9:00 czasu polskiego)."""
    global _CACHE, _CACHE_PATH
    import os
    _CACHE_PATH = path
    if path and os.path.exists(path):
        _CACHE = json.load(open(path))


def _save_cache():
    if _CACHE_PATH:
        import os
        os.makedirs(os.path.dirname(_CACHE_PATH) or ".", exist_ok=True)
        json.dump(_CACHE, open(_CACHE_PATH, "w"))


def search(q, after_iso, n=25, duration=None):
    """duration: None | 'short' (< 4 min) | 'medium' (4–20 min). Wynik z cache, jeśli był. Przy wyczerpanym limicie -> []."""
    global QUOTA_OUT
    key = "%s|%s|%s" % (q, after_iso, duration or "")
    if key in _CACHE:
        return _CACHE[key]
    if QUOTA_OUT:
        return []
    kw = {"videoDuration": duration} if duration else {}
    try:
        r = _get("search", part="id", q=q, type="video", maxResults=n, order="relevance",
                 publishedAfter=after_iso, regionCode="PL", safeSearch="none", **kw)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "ignore")
        if e.code == 403 and "quota" in body.lower():
            QUOTA_OUT = True
            return []
        raise
    ids = [it["id"]["videoId"] for it in r.get("items", []) if it.get("id", {}).get("videoId")]
    _CACHE[key] = ids
    _save_cache()
    return ids


HUBS = ("@HouseofHighlights", "@NBA", "@BleacherReport", "@GametimeHighlights", "@CourtVision")
_HUB_IDS = None
_UPL = {}


def channel_id(handle):
    key = "handle|" + handle
    if key in _CACHE:
        return _CACHE[key]
    try:
        it = _get("channels", part="id", forHandle=handle).get("items", [])
        cid = it[0]["id"] if it else None
    except Exception:
        cid = None
    _CACHE[key] = cid
    _save_cache()
    return cid


def uploads(cid, after_iso, n=50):
    """Ostatnie filmy kanału (playlist „uploads”), 1 jednostka — nie liczy się do limitu wyszukiwań."""
    if (cid, after_iso) in _UPL:
        return _UPL[(cid, after_iso)]
    try:
        r = _get("playlistItems", part="contentDetails", playlistId="UU" + cid[2:], maxResults=n)
        out = [it["contentDetails"]["videoId"] for it in r.get("items", [])
               if it["contentDetails"].get("videoPublishedAt", "") >= after_iso]
    except Exception:
        out = []
    _UPL[(cid, after_iso)] = out
    return out


def channel_subs(cids):
    """Liczba subskrybentów kanałów (1 jednostka na 50 kanałów). None = ukryta."""
    out = {}
    cids = [c for c in dict.fromkeys(cids) if c]
    for i in range(0, len(cids), 50):
        try:
            r = _get("channels", part="statistics", id=",".join(cids[i:i + 50]))
        except Exception:
            continue
        for it in r.get("items", []):
            st = it.get("statistics", {})
            out[it["id"]] = None if st.get("hiddenSubscriberCount") else int(st.get("subscriberCount", 0))
    return out


# ZAUFANE KANAŁY (19.12): użytkownik nie chce „AI slopu” (plansze ze statystykami, generowany głos, kanały w stylu „𝐏𝐮𝐫𝐩𝑮𝒐𝒍𝒅 🏆”),
# ale chce małe porządne kanały z prawdziwymi akcjami (np. CourtVision). Dopisuj tu kanały, które użytkownik zaakceptuje.
TRUSTED = {"nba", "house of highlights", "bleacher report", "espn", "nba on tnt", "nba on prime", "nba on espn",
           "gametime highlights", "courtvision", "court vision", "freedawkins", "maxamillion711"}
BLOCKED = {"behind the arc basketball"}  # 21.12: użytkownik nie chce klipów z tym prowadzącym — tylko skróty akcji
BIG = 20000  # inne kanały tylko powyżej tylu subskrybentów (odcina świeże kanały ze slopem) i bez znamion slopu;
#             kanały drużyn przechodzą zawsze, niezależnie od liczby subskrybentów


def clean_title(t):
    """Oryginalny tytuł z YouTube bez hashtagów i dopisków kanału — NIC nie dopisujemy od siebie (21.12)."""
    t = re.sub(r"#\w+", "", t)
    t = re.sub(r"\s*[|│]\s*(NBA|Highlights|NBA Highlights|NBA on [A-Z]+)\s*$", "", t, flags=re.I)
    return re.sub(r"\s{2,}", " ", t).strip(" -|·")


def slop(channel, title):
    """Znamiona slopu: ozdobne litery Unicode (𝐀𝐁𝐂), emoji w nazwie kanału, „stat/edit/AI” w nazwie, tytuły-plansze statystyk."""
    if any(0x1D400 <= ord(ch) <= 0x1D7FF for ch in channel + title):
        return True
    if any(ord(ch) > 0x2600 for ch in channel):
        return True
    low = channel.lower()
    if any(w in low for w in ("stat", "edit", " ai", "ai ", "facts", "daily", "clips4", "hoops last night")):
        return True
    return False


def candidates(away_name, home_name, after_iso, extra_queries=()):
    """Kandydaci na klipy z meczu: działające w PL, bez wywiadów, z porządnych kanałów.
    Wyszukiwania (limit 100/dobę!): 2 na mecz — pełny skrót (4–20 min) i krótkie (< 4 min). Reszta z list kanałów (tanio).
    Zwraca listę posortowaną: najpierw pełny skrót meczu (full=True), potem Shorty, potem 1–3 min."""
    global _HUB_IDS
    vs = "%s vs %s" % (away_name, home_name)
    ids = []
    for q, dur in ((vs + " full game highlights", "medium"), (vs + " highlights", "short")) + tuple((q, "short") for q in extra_queries):
        for vid in search(q, after_iso, duration=dur):
            if vid not in ids:
                ids.append(vid)
    if _HUB_IDS is None:
        _HUB_IDS = [c for c in (channel_id(h) for h in HUBS) if c]
    pool = details(ids) if ids else []
    team_ch = {v["snippet"]["channelId"] for v in pool
               if v["snippet"].get("channelTitle", "").lower() in (away_name.lower(), home_name.lower())}
    nick = [away_name.split()[-1].lower(), home_name.split()[-1].lower()]
    more = [vid for cid in list(team_ch) + _HUB_IDS for vid in uploads(cid, after_iso) if vid not in ids]
    for v in (details(list(dict.fromkeys(more))) if more else []):
        sn = v["snippet"]
        low = (sn.get("title", "") + " " + sn.get("description", "")[:300]).lower()
        if sn["channelId"] in team_ch or all(k in low for k in nick) or (sn["channelId"] in _HUB_IDS and any(k in low for k in nick)):
            pool.append(v)
    subs = channel_subs([v["snippet"]["channelId"] for v in pool])
    trusted = set(team_ch) | set(_HUB_IDS)
    out, seen = [], set()
    for v in pool:
        if v["id"] in seen:
            continue
        seen.add(v["id"])
        sn = v["snippet"]
        title = sn.get("title", "")
        low = (title + " " + sn.get("description", "")[:300]).lower()
        if any(b in title.lower() for b in BAD) or not ok_in_pl(v):
            continue
        cid = sn["channelId"]
        chn = sn.get("channelTitle", "")
        if chn.lower().strip() in BLOCKED:
            continue
        is_trusted = (cid in trusted or chn.lower().strip() in TRUSTED
                      or chn.lower().strip() in (away_name.lower(), home_name.lower()))
        if not is_trusted and ((subs.get(cid) or 0) < BIG or slop(chn, title)):
            continue  # lepiej mniej klipów niż slop
        secs = _dur(v["contentDetails"].get("duration"))
        if secs == 0:
            continue
        both = all(k in low for k in nick)
        full = 420 <= secs <= 1500 and both and ("full game" in low or "game highlights" in low or "highlights" in title.lower())
        url = "https://www.youtube.com/watch?v=%s" % v["id"]  # także Shorty: /shorts/ w aplikacji YT przycina obraz (19.12)
        out.append({"cid": cid, "trusted": is_trusted, "id": v["id"], "url": url, "title_en": title, "title": clean_title(title), "ch": sn.get("channelTitle", ""), "subs": subs.get(cid),
                    "secs": secs, "len": "%d:%02d" % (secs // 60, secs % 60), "short": secs <= 70, "full": full,
                    "both_teams": both, "published": sn.get("publishedAt"), "desc": sn.get("description", "")[:300]})
    out.sort(key=lambda c: (0 if c["full"] else 1 if c["short"] else 2 if c["secs"] <= 200 else 3,
                            0 if c["trusted"] else 1, -(c["subs"] or 0)))
    return out
