"""Animacja asyst 3D na stronie głównej (od 26.12): widżet w sekcji 🎬 obok wersji 2,5D.

build.asim() wstawia przełącznik 3D/2D i widżet (ukryte), a skrypt boot() na końcu strony:
- sprawdza WebGL; bez niego nic nie zmienia (zostaje 2,5D),
- gdy sekcja jest otwarta i widoczna, dociąga vendor/mb3d.js (raz) i parkiet src/floors3d/<drużyna>-<skrót>.webp,
- przy błędzie, braku WebGL, utracie kontekstu albo zbyt długim ładowaniu wraca do 2,5D i chowa przełącznik.
Dane: ten sam JSON co dla 2,5D (atrybut data-j sekcji). Logo klubów na telebim: z klas CSS loga w tabliczce 2,5D.
Archiwum (archive/RRRR-MM-DD.html) sięga do plików o katalog wyżej."""
import hashlib
import json
import html
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIB = os.path.join(ROOT, "vendor", "mb3d.js")  # dotychczasowy silnik: asysty jednego meczu i zapas dla akcji nocy
LIB2 = os.path.join(ROOT, "vendor", "mb3d2.js")  # akcje nocy: nowy silnik (od 30.12)
MODEL = os.path.join(ROOT, "vendor", "zawodnik.js")  # model zawodnika i strojów

CSS = """
.mvw{display:flex;align-items:center;gap:6px;margin:0 0 8px;font:700 12px Figtree,sans-serif;color:var(--mut)}
.mvw button{font:800 12px Figtree,sans-serif;color:#c5ccd8;background:#1d2330;border:1px solid var(--line);padding:5px 12px;cursor:pointer}
.mvw button.on{background:#eef1f6;color:#0b0d12;border-color:#eef1f6}
.asim.is3d>.asw,.asim.is3d>.asctl,.asim.is3d>.ascap,.asim.is3d>.asum,.asim.is3d>.wpn{display:none!important}
.m3d .s3w{position:relative;width:100%;aspect-ratio:4/5;max-height:80vh;background:#030409;overflow:hidden;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.m3d .s3w canvas{width:100%;height:100%;display:block}
.m3d .s3w.fs{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-height:none;aspect-ratio:auto;z-index:1000}
.m3d .s3w::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)}
.bug3{position:absolute;left:8px;top:8px;display:flex;align-items:stretch;font:900 13px Figtree,sans-serif;letter-spacing:.3px;box-shadow:0 2px 10px rgba(0,0,0,.45);z-index:2;pointer-events:none;font-variant-numeric:tabular-nums}
.bug3 span{padding:5px 7px;color:#fff;white-space:nowrap}.bug3 .q3{background:#1a1f2b;font-weight:700;color:#c5ccd8}
.bug3 b{display:inline-block}.bug3 b.hit{color:#fbbf24;animation:m3hit .5s cubic-bezier(.3,1.6,.5,1)}@keyframes m3hit{from{transform:scale(1.6)}to{transform:scale(1)}}
.cnt3{position:absolute;left:8px;top:40px;font:700 11.5px Figtree,sans-serif;color:#c5ccd8;background:rgba(11,13,18,.7);padding:3px 7px;z-index:2;pointer-events:none}
.cnt3:empty{display:none}
.wm3{position:absolute;right:9px;top:50px;font:700 10px Figtree,sans-serif;color:rgba(255,255,255,.6);letter-spacing:.4px;text-transform:uppercase;z-index:2;pointer-events:none}
.ctl3{position:absolute;right:8px;top:8px;display:flex;gap:6px;z-index:3}
.ctl3 button{width:36px;height:36px;border:0;background:rgba(11,13,18,.8);color:#fff;font:900 16px Figtree,sans-serif;cursor:pointer;padding:0}
.cap3{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 11px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.82));pointer-events:none;z-index:2}
.cap3 b{display:block;font:800 15.5px Figtree,sans-serif;line-height:1.25;color:#fff}.cap3 small{display:block;color:#c5ccd8;font-size:12.5px;margin-top:3px}
.m3d .ld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#030409;color:#c5ccd8;font:700 13px Figtree,sans-serif;z-index:5;transition:opacity .4s}
.m3d .ld i{width:28px;height:28px;border:3px solid rgba(255,255,255,.14);border-top-color:#fbbf24;border-radius:50%;animation:m3sp .9s linear infinite}
@keyframes m3sp{to{transform:rotate(360deg)}}.m3d .ld.off{opacity:0;pointer-events:none}
"""

NOTE = ("Animacja poglądowa w 3D. Z ESPN: podający, strzelec, numery koszulek i nazwiska, miejsce i rodzaj akcji (np. ścięcie pod kosz, "
        "alley-oop, step-back), czas i wynik (także na telebimie)%s, wzrost zawodników. Na parkiecie dziesięciu zawodników, którzy wtedy "
        "grali (piątki ze zmian w zapisie meczu); ich ustawienie, ruch bez piłki i to, kto kogo krył, są umowne, bo ESPN tego nie zapisuje. Kolor skóry i włosów odczytany automatycznie "
        "z barw oficjalnego zdjęcia ESPN (samego zdjęcia nie pokazujemy; możliwe pomyłki). Umowne: twarze, tor ruchu, miejsce podania, "
        "sędziowie, ławki rezerwowych, trenerzy, stolik sędziowski, fotoreporterzy, kibice i strona boiska w 1. połowie (ESPN jej nie podaje; tu 1. połowa "
        "idzie w prawo, po przerwie kosze się zmieniają). Stroje w barwach drużyn, bez dokładnych wzorów. Parkiet to nasz własny wzór hali "
        "gospodarzy. Ruchy zawodników (kozioł, crossover, marsz, bieg, podanie, rzut z wyskoku, lay-up, wsad, krok obronny) to nagrania motion "
        "capture z bazy CMU (mocap.cs.cmu.edu) przeniesione na tor akcji; przy wsadzie wysokość wyskoku i ruch rąk przy obręczy są umowne. "
        "Przycisk 2D włącza poprzednią wersję animacji.")


def version(path=None):
    try:
        return hashlib.sha1(open(path or LIB, "rb").read()).hexdigest()[:10]
    except OSError:
        return ""


def widget(D, floor_rel, label, has_arena):
    """Przełącznik 3D/2D i widżet 3D (oba ukryte; odsłania je boot(), gdy przeglądarka ma WebGL)."""
    e = lambda s: html.escape(str(s), quote=True)
    return ('<div class="mvw" hidden><span>Widok:</span><button type="button" data-v="3" class="on">3D</button>'
            '<button type="button" data-v="2">2D</button></div>'
            '<div class="m3d" hidden data-floor="%s"><div class="s3w"><canvas role="img" aria-label="%s"></canvas>'
            '<div class="ld"><i></i>Ładuję halę 3D…</div>'
            '<div class="bug3"><span style="background:%s">%s <b class="sa"></b></span><span style="background:%s">%s <b class="sh"></b></span>'
            '<span class="q3"></span></div><div class="cnt3"></div><div class="wm3">animacja poglądowa</div>'
            '<div class="ctl3"><button type="button" class="pp" aria-label="Pauza">❚❚</button>'
            '<button type="button" class="nx" aria-label="Następna akcja">⏭</button>'
            '<button type="button" class="fsb" aria-label="Pełny ekran">⛶</button></div>'
            '<div class="cap3"><b></b><small></small></div></div>'
            '<p class="wpn">%s</p></div>'
            % (e(floor_rel), e(label), e(D["vc"]), e(D["away"]), e(D["hc"]), e(D["home"]),
               e(NOTE % (", nazwa hali" if has_arena else ""))))


BOOT = r"""<script>(function(){
var A=document.querySelectorAll(".asim .m3d");if(!A.length||location.protocol==="file:")return;
var ok=false;try{var c=document.createElement("canvas");ok=!!(window.IntersectionObserver&&window.Promise&&c.getContext("webgl2"))}catch(e){}
if(!ok)return;
var base=/\/archive\/[^\/]*$/.test(location.pathname)?"../":"",V="@@VER@@",L=null;
function lib(){if(window.MB3D)return Promise.resolve(window.MB3D);
 if(!L)L=new Promise(function(res,rej){var s=document.createElement("script");s.src=base+"vendor/mb3d.js?v="+V;s.async=true;
  s.onload=function(){window.MB3D?res(window.MB3D):rej(new Error("brak MB3D"))};s.onerror=function(){L=null;rej(new Error("mb3d.js"))};document.head.appendChild(s)});
 return L}
function clk(s){if(s>=60||s===Math.floor(s))return Math.floor(s/60)+":"+(s%60<10?"0":"")+Math.floor(s%60);return"0:"+(s<10?"0":"")+s.toFixed(1).replace(".",",")}
function qq(q){return q<=4?"Q"+q:(q===5?"OT":"OT"+(q-4))}
A.forEach(function(m){
 var blk=m.closest(".asim"),w=m.querySelector(".s3w"),sw=blk.querySelector(".mvw"),api=null,st=0,D;
 try{D=JSON.parse(blk.getAttribute("data-j"))}catch(e){return}
 function bg(el){if(!el)return null;var u=/url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage||"");return u?u[1]:null}
 var lg=blk.querySelectorAll(".asbug .lgo"),logos={a:bg(lg[0]),h:bg(lg[1])};
 function view(v){var three=v==="3";blk.classList.toggle("is3d",three);m.hidden=!three;
  sw.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)});
  if(api){api.pause(!three);if(three)api.resize()}
  if(!three){w.classList.remove("fs");document.body.style.overflow="";dispatchEvent(new Event("resize"))}}
 function fail(e){if(window.console)console.warn("MorningBall 3D → 2D:",e);st=2;view("2");sw.hidden=true;if(api)api.pause(true)}
 function cap(o){var p=o.p;m.querySelector(".cap3 b").textContent=p.d;m.querySelector(".cap3 small").textContent=D.short+" podaje · "+p.w+(p.l?" · "+p.l:"");
  m.querySelector(".q3").textContent=qq(p.q)+" "+clk(p.s);
  m.querySelector(".cnt3").textContent=(o.i+1)+"/"+o.n+" · "+D.short+" ("+D.n+" "+D.aw+")"}
 function score(o){var p=o.p,k=o.made?0:(p.p||0),a=m.querySelector(".sa"),h=m.querySelector(".sh");
  a.textContent=p.a-(D.side==="a"?k:0);h.textContent=p.h-(D.side==="h"?k:0);
  var el=D.side==="a"?a:h;el.classList.remove("hit");if(o.made){void el.offsetWidth;el.classList.add("hit")}}
 sw.hidden=false;view("3");
 sw.addEventListener("click",function(ev){var b=ev.target.closest("button");if(b&&st!==2)view(b.getAttribute("data-v"))});
 function go(){if(st)return;st=1;if(io)io.disconnect();
  var to=setTimeout(function(){if(!api)fail("za długie ładowanie")},45000);
  lib().then(function(MB){return MB.start(m,D,base+m.getAttribute("data-floor"),{onCaption:cap,onScore:score,logos:logos,onLost:function(){fail("utrata kontekstu WebGL")}})})
  .then(function(c){clearTimeout(to);if(!c)return fail("WebGL");if(st===2){c.pause(true);return}api=c;
   requestAnimationFrame(function(){requestAnimationFrame(function(){m.querySelector(".ld").classList.add("off")})});
   m.querySelector(".pp").onclick=function(){var p=c.pause();this.textContent=p?"▶":"❚❚"};
   m.querySelector(".nx").onclick=function(){c.next()};
   m.querySelector(".fsb").onclick=function(){w.classList.toggle("fs");document.body.style.overflow=w.classList.contains("fs")?"hidden":"";c.resize()};
   if(!blk.classList.contains("is3d"))c.pause(true)})
  .catch(function(e){clearTimeout(to);fail(e)})}
 var io=new IntersectionObserver(function(es){if(es[0].isIntersecting)go()},{rootMargin:"200px"});
 // wczesne ładowanie: halę przygotowujemy w tle zaraz po wczytaniu strony (bez trybu oszczędzania danych / 2G),
 // więc po otwarciu sekcji animacja rusza od razu
 var cn=navigator.connection||{},lite=cn.saveData||/(^|-)2g$/.test(cn.effectiveType||"");
 if(!lite){var pre=function(){setTimeout(function(){(window.requestIdleCallback||function(f){f()})(go,{timeout:2500})},700)};
  if(document.readyState==="complete")pre();else addEventListener("load",pre)}
 io.observe(w);
});
})();</script>"""


def boot():
    return BOOT.replace("@@VER@@", version())


# — 🎬 Akcje nocy (28.12): rolka 3D pod nagłówkiem strony — pięć akcji z różnych meczów i hal, wstęp hali, akcja, powtórka —
REEL_CSS = """
.reel{max-width:720px;margin:6px auto 0;padding:4px 16px 2px}
.reel h3{font:900 22px Figtree,sans-serif;margin:10px 0 8px;letter-spacing:-.3px}.reel h3 small{font:500 12px Figtree,sans-serif;color:var(--mut);margin-left:6px;letter-spacing:0}
.reel .m3d{margin:0 -16px}@media (min-width:560px){.reel .m3d{margin:0}}
.reel .s3w{max-height:78vh}
.bug3 span{display:flex;align-items:center;gap:5px}.bug3 .lgo{width:18px;height:18px;flex:none}
.rp3{position:absolute;left:8px;top:40px;font:900 11px Figtree,sans-serif;letter-spacing:.8px;text-transform:uppercase;color:#0b0d12;background:#fbbf24;padding:3px 8px;z-index:2;pointer-events:none;display:none}
.rp3.on{display:block}
.fx3{position:absolute;inset:0;z-index:2;pointer-events:none;background:#000;opacity:0}
.fx3.wipe{background:linear-gradient(105deg,rgba(251,191,36,0) 30%,rgba(251,191,36,.92) 45%,rgba(251,191,36,.92) 55%,rgba(251,191,36,0) 70%);background-size:300% 100%}
.cam3{position:absolute;right:8px;bottom:8px;font:700 11.5px Figtree,sans-serif;color:#eef1f6;background:rgba(8,10,15,.78);border:1px solid rgba(255,255,255,.22);padding:5px 9px;cursor:pointer;z-index:3}
.reel .cap3{padding:26px 112px 9px 11px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.66))}
.reel .cap3 b{font:700 13.5px Figtree,sans-serif;color:#f3f5f9}.reel .cap3 b i{font-style:normal;color:#fbbf24;margin-right:6px}
.reel .cap3 small{font-size:11.5px;color:#b9c1ce;margin-top:2px}
.rll{list-style:none;margin:10px 0 4px;padding:0;display:grid;gap:6px}
.rll li{display:flex;gap:10px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--tc);padding:8px 10px;cursor:pointer}
.rll li.on{border-color:#fbbf24;border-left-color:#fbbf24;background:#1a1f2b}
.rll .rk{font:900 20px/1.1 Figtree,sans-serif;color:#fbbf24;min-width:20px;text-align:center}
.rll strong{font-weight:800}.rll span{font-size:14px;line-height:1.35}.rll small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
.rll .lgo{width:18px;height:18px;vertical-align:-4px;margin-right:4px}
"""

REEL_NOTE = ("Animacja poglądowa w 3D. Akcje nocy wybiera automat z zapisu meczów ESPN: wsady, alley-oopy, kontry po przechwycie, "
             "rzuty z daleka, końcówki i rzuty równo z syreną, najwyżej jedna akcja z meczu i różne rodzaje zagrań. Z ESPN: kto trafił, kto podał, "
             "kto przechwycił albo zebrał piłkę i kto ją stracił, numery koszulek i nazwiska, miejsce i rodzaj rzutu, czas i wynik (także na "
             "telebimie), hala, miejsce straty przy przechwycie, wzrost i waga zawodników oraz dziesięciu zawodników na parkiecie (piątki ze zmian w zapisie "
             "meczu). Kolor skóry i włosów, objętość i długość fryzury oraz zarost (wąsy, broda, żuchwa, policzki) i biała opaska odczytane automatycznie z sylwetki "
             "na oficjalnym zdjęciu ESPN i pokazane w uproszczeniu (samego zdjęcia nie pokazujemy ani nie zapisujemy; możliwe pomyłki). Umowne: twarze, "
             "sylwetka dobrana do wzrostu i wagi, kolory i wzory butów, skarpety, jasny albo ciemny komplet strojów, miejsce zbiórki przed szybkim atakiem, "
             "tory i tempo biegu, kozioł (także którą ręką), zwody i kontakt z obrońcą przed rzutem, ustawienie zawodników i to, kto kogo krył, sędziowie i ich gesty, "
             "ławki, kibice, światło, nieostre tło, ujęcia powtórek i strona boiska w 1. połowie (ESPN jej nie podaje; tu 1. połowa idzie w prawo, po przerwie kosze "
             "się zmieniają). Stroje w barwach drużyn i z logo klubu na spodenkach, ale z naszym własnym, uproszczonym wzorem i krojem liter, bez znaków sponsorów i producenta; parkiety to nasze własne wzory hal gospodarzy. "
             "Ciało zawodnika pochodzi z otwartego modelu MakeHuman, wzór piłki i siatka kosza z modeli Mint (mint.gg, licencja CC0). Ruchy (kozioł, crossover, bieg, podanie, rzut, "
             "lay-up, wsad, krok obronny) to nagrania motion capture z bazy CMU (mocap.cs.cmu.edu) przeniesione na tor akcji; "
             "sięgnięcie po piłkę przy przechwycie oraz wysokość wyskoku i ruch rąk przy wsadzie są umowne. Po każdej akcji powtórka w zwolnionym tempie "
             "z bliska. Kamera: przycisk 🎥 (Auto z powtórkami, jak w TV, zza kosza). Dotknij akcji na liście, żeby do niej przejść.")


REEL_NOPHOTO = "Bez zdjęcia w ESPN, więc z umownym kolorem skóry i krótkimi włosami:"


def reel_note(D):
    """Przypis pod animacją; przy mniej niż pięciu meczach automat bierze do dwóch akcji z meczu (topplays.select)."""
    per = {}
    for g, i in D["order"]:
        k = (D["games"][g].get("away"), D["games"][g].get("home")); per[k] = per.get(k, 0) + 1
    if per and max(per.values()) > 1:
        return REEL_NOTE.replace("najwyżej jedna akcja z meczu", "najwyżej jedna akcja z meczu (tej nocy było mniej niż pięć meczów, więc z niektórych dwie)")
    return REEL_NOTE


def reel_widget(D, floors, logos_html, logo, e):
    games = D["games"]
    items = []
    for k, (g, i) in enumerate(D["order"]):
        W, p = games[g], games[g]["plays"][i]
        who = p["d"]
        tail = " · ".join(x for x in ("%s @ %s" % (W["away"], W["home"]), p["w"], ", ".join(p.get("why") or [])) if x)
        items.append('<li data-i="%d" style="--tc:%s"><b class="rk">%d</b><span>%s<strong>%s</strong>%s<small>%s</small></span></li>'
                     % (k, e(W["c"]), p["rank"], logo(W["t"], "xs"), e(who), (" · asysta: " + e(p["pa"][1])) if p.get("pa") else "", e(tail)))
    # zawodnicy bez zdjęcia w ESPN: kolor skóry i fryzura domyślne (umowne) — wymienieni z nazwiska pod animacją
    nophoto = []
    for W in games:
        ppl = W.get("ppl") or {}
        for p in W["plays"]:
            who = [[p.get("j"), p.get("n"), p.get("id")]] + (p.get("dd") or []) + (p.get("tm") or []) + (p.get("op") or []) + ([p["pa"]] if p.get("pa") else [])
            who += [p["tr"][k] for k in ("o", "x") if (p.get("tr") or {}).get(k)]
            for x in who:
                if x and x[2] and "sk" not in (ppl.get(str(x[2])) or {}) and x[1] not in nophoto:
                    nophoto.append(x[1])
    ng = len({W["away"] + W["home"] for W in games})
    n = len(D["order"])
    head = "Akcja nocy" if n == 1 else ("%d najlepsze akcje nocy" % n if n in (2, 3, 4) else "%d najlepszych akcji nocy" % n)
    js = html.escape(json.dumps(D, ensure_ascii=False, separators=(",", ":")), quote=True)
    return ('<section class="reel" id="akcje" data-j="%s" data-floors="%s">'
            '<h3>🎬 %s <small>z %d %s · animacja 3D</small></h3>'
            '<div class="m3d rl3" hidden><div class="s3w"><canvas role="img" aria-label="Animacja 3D: akcje nocy"></canvas>'
            '<div class="ld"><i></i>Ładuję hale 3D…</div>'
            '<div class="bug3"><span class="ta"><i class="la"></i><em class="na"></em> <b class="sa"></b></span>'
            '<span class="th"><i class="lh"></i><em class="nh"></em> <b class="sh"></b></span><span class="q3"></span></div>'
            '<div class="fx3"></div><div class="rp3">Powtórka</div><div class="wm3">animacja poglądowa</div>'
            '<div class="ctl3"><button type="button" class="pp" aria-label="Pauza">❚❚</button>'
            '<button type="button" class="nx" aria-label="Następna akcja">⏭</button>'
            '<button type="button" class="fsb" aria-label="Pełny ekran">⛶</button></div>'
            '<button type="button" class="cam3" aria-label="Kamera">🎥 Auto</button>'
            '<div class="cap3"><b></b><small></small></div></div></div>'
            '<ol class="rll">%s</ol><div class="rlgs" hidden>%s</div>'
            '<p class="wpn">%s</p></section>'
            % (js, e(json.dumps(floors)), e(head), ng, "meczu" if ng == 1 else "meczów",
               "".join(items), logos_html, e(reel_note(D) + ((" " + REEL_NOPHOTO + ", ".join(nophoto) + ".") if nophoto else ""))))


REEL_BOOT = r"""<script>(function(){
var B=document.querySelector(".reel");if(!B||location.protocol==="file:")return;
var m=B.querySelector(".rl3"),w=m.querySelector(".s3w"),D,FL;
try{D=JSON.parse(B.getAttribute("data-j"));FL=JSON.parse(B.getAttribute("data-floors"))}catch(e){return}
var ok=false;try{var c=document.createElement("canvas");ok=!!(window.IntersectionObserver&&window.Promise&&c.getContext("webgl2"))}catch(e){}
if(!ok||FL.some(function(u){return !u}))return;
var base=/\/(archive|lab|proba)\/[^\/]*$/.test(location.pathname)?"../":"",V="@@VER@@",V2="@@VER2@@",VM="@@VERM@@",L={},OLD=!V2||!VM||!!window.__mbOld;
// nowy silnik i model zawodnika (vendor/mb3d2.js, vendor/zawodnik.js); gdy nie ruszy albo telefon nie wyrabia, dotychczasowy silnik (vendor/mb3d.js), zapamiętany na 7 dni
try{if(+localStorage.getItem("mb3dold")>Date.now())OLD=true}catch(e){}
function js(u){return L[u]||(L[u]=new Promise(function(res,rej){var s=document.createElement("script");s.src=base+u;s.async=true;s.onload=res;
 s.onerror=function(){delete L[u];rej(new Error(u))};document.head.appendChild(s)}))}
function lib(){return OLD?js("vendor/mb3d.js?v="+V).then(function(){return window.MB3D}):
 Promise.all([js("vendor/mb3d2.js?v="+V2),js("vendor/zawodnik.js?v="+VM)]).then(function(){return window.MB3D2})}
function bg(el){if(!el)return null;var u=/url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage||"");return u?u[1]:null}
var LG={};B.querySelectorAll(".rlgs .lgo").forEach(function(el){var t=el.getAttribute("aria-label"),u=bg(el);if(t&&u)LG[t]=u});
D.games.forEach(function(g){if(LG[g.away])g.la=LG[g.away];if(LG[g.home])g.lh=LG[g.home]});
function clk(s){if(s>=60||s===Math.floor(s))return Math.floor(s/60)+":"+(s%60<10?"0":"")+Math.floor(s%60);return"0:"+(s<10?"0":"")+s.toFixed(1).replace(".",",")}
function qq(q){return q<=4?"Q"+q:(q===5?"OT":"OT"+(q-4))}
var api=null,st=0,ttT=0,li=B.querySelectorAll(".rll li"),CAMS=["auto","tv","base"],CL={auto:"🎥 Auto",tv:"🎥 Jak w TV",base:"🎥 Zza kosza"},cam="auto";
try{var c0=localStorage.getItem("mbcam3");if(CAMS.indexOf(c0)>=0)cam=c0}catch(e){}
function q(s){return m.querySelector(s)}
function setLogo(el,u){if(!el)return;el.classList.toggle("lgo",!!u);el.style.backgroundImage=u?"url("+u+")":"";el.style.backgroundSize="contain";el.style.backgroundRepeat="no-repeat"}
var CUR=null;
function seg(o){var p=o.p,g=o.D;CUR=p;
 q(".ta").style.background=g.vc;q(".th").style.background=g.hc;q(".na").textContent=g.away;q(".nh").textContent=g.home;
 setLogo(q(".la"),g.la);setLogo(q(".lh"),g.lh);q(".q3").textContent=qq(p.q)+" "+clk(p.s);
 li.forEach(function(x,k){x.classList.toggle("on",k===o.r)});
 q(".rp3").classList.toggle("on",o.k==="replay");
 FX=o.after?null:(o.k==="replay"?"wipe":"cut");q(".fx3").className="fx3"+(FX==="wipe"?" wipe":"");
}
// plansza tytułowa i przejścia liczone czasem animacji (tak samo w zwykłej pętli i przy nagrywaniu filmu)
var FX=null;
function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function tick(o){var f=q(".fx3"),s=o.st;if(window.__mbT)window.__mbT(o);
 if(o.clk!=null&&CUR){var tx=qq(CUR.q)+" 0:"+(o.clk<10?"0":"")+o.clk.toFixed(1).replace(".",","),e3=q(".q3");if(e3.textContent!==tx)e3.textContent=tx}
 if(FX==="cut")f.style.opacity=Math.max(0,0.9*(1-s/0.45)).toFixed(3);
 else if(FX==="wipe"){var u=Math.min(1,s/0.55);f.style.opacity=u<1?"1":"0";f.style.backgroundPosition=(100-100*u).toFixed(1)+"% 0"}
 else f.style.opacity="0"}
function cap(o){var p=o.p,g=o.D,b=q(".cap3 b");b.innerHTML="";var i=document.createElement("i");i.textContent=p.rank+".";b.appendChild(i);b.appendChild(document.createTextNode(p.d));
 q(".cap3 small").textContent=[(p.why||[]).join(", "),g?g.away+" @ "+g.home:"",p.w,p.pa?"asysta: "+p.pa[1]:""].filter(Boolean).join(" · ")}
function score(o){var p=o.p,k=o.made?0:(p.p||0),a=q(".sa"),h=q(".sh"),sd=o.side;
 a.textContent=p.a-(sd==="a"?k:0);h.textContent=p.h-(sd==="h"?k:0);
 var el=sd==="a"?a:h;el.classList.remove("hit");if(o.made){void el.offsetWidth;el.classList.add("hit")}}
function fail(e){if(window.console)console.warn("MorningBall 3D:",e);st=2;m.hidden=true;if(api)api.pause(true)}
q(".cam3").textContent=CL[cam];
m.hidden=false;
var RUN=0;
function bad(n,why,keep){ // n: numer próby; kłopot z nowym silnikiem → raz jeszcze, dotychczasowym
 if(n!==RUN)return;if(OLD)return fail(why);
 if(window.console)console.warn("MorningBall 3D → dotychczasowy silnik:",why);OLD=true;if(keep)try{localStorage.setItem("mb3dold",Date.now()+6048e5)}catch(e){}
 try{if(api&&api.destroy)api.destroy()}catch(e){}api=null;var cv=q("canvas");cv.replaceWith(cv.cloneNode(false));q(".ld").classList.remove("off");if(window.__mbWhy)window.__mbWhy(why);run()}
function go(){if(st)return;st=1;if(io)io.disconnect();run()}
function run(){var n=++RUN,to=setTimeout(function(){if(!api)bad(n,"za długie ładowanie")},OLD?60000:45000);
 lib().then(function(MB){return n!==RUN?null:MB.start(m,D,FL.map(function(u){return base+u}),{onCaption:cap,onScore:score,onSeg:seg,onTick:tick,camera:cam,
  onLost:function(){bad(n,"utrata kontekstu WebGL",1)},onSlow:function(){bad(n,"za mało klatek",1)},onError:function(e){bad(n,"błąd: "+String(e&&e.message||e).slice(0,120))}})})
 .then(function(c){clearTimeout(to);if(n!==RUN){try{if(c&&c.destroy)c.destroy()}catch(e){}return}if(!c)return bad(n,"WebGL");api=c;window.__mb3d=c;
  requestAnimationFrame(function(){requestAnimationFrame(function(){q(".ld").classList.add("off")})});
  q(".pp").onclick=function(){var p=c.pause();this.textContent=p?"▶":"❚❚"};
  q(".nx").onclick=function(){c.next()};
  q(".fsb").onclick=function(){w.classList.toggle("fs");document.body.style.overflow=w.classList.contains("fs")?"hidden":"";c.resize()};
  q(".cam3").onclick=function(ev){ev.stopPropagation();cam=CAMS[(CAMS.indexOf(cam)+1)%CAMS.length];c.camera(cam);this.textContent=CL[cam];try{localStorage.setItem("mbcam3",cam)}catch(e){}};
  li.forEach(function(x,k){x.onclick=function(){c.go(k);w.scrollIntoView({block:"nearest",behavior:"smooth"})}})})
 .catch(function(e){clearTimeout(to);bad(n,String(e&&e.message||e))})}
var io=new IntersectionObserver(function(es){if(es[0].isIntersecting)go()},{rootMargin:"300px"});
io.observe(w);
})();</script>"""


def reel_boot():
    return REEL_BOOT.replace("@@VER@@", version()).replace("@@VER2@@", version(LIB2)).replace("@@VERM@@", version(MODEL))
