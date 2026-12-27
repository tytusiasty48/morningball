"""Animacja asyst 3D na stronie głównej (od 26.12): widżet w sekcji 🎬 obok wersji 2,5D.

build.asim() wstawia przełącznik 3D/2D i widżet (ukryte), a skrypt boot() na końcu strony:
- sprawdza WebGL; bez niego nic nie zmienia (zostaje 2,5D),
- gdy sekcja jest otwarta i widoczna, dociąga vendor/mb3d.js (raz) i parkiet src/floors3d/<drużyna>-<skrót>.webp,
- przy błędzie, braku WebGL, utracie kontekstu albo zbyt długim ładowaniu wraca do 2,5D i chowa przełącznik.
Dane: ten sam JSON co dla 2,5D (atrybut data-j sekcji). Logo klubów na telebim: z klas CSS loga w tabliczce 2,5D.
Archiwum (archive/RRRR-MM-DD.html) sięga do plików o katalog wyżej."""
import hashlib
import html
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIB = os.path.join(ROOT, "vendor", "mb3d.js")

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


def version():
    try:
        return hashlib.sha1(open(LIB, "rb").read()).hexdigest()[:10]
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
