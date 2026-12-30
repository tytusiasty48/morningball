"""Próba nowego silnika akcji nocy pod osobnym adresem (proba/index.html): rolka z wybranego wydania, nowy silnik i pomiar płynności na telefonie.
Główna strona się nie zmienia. Użycie: python3 src/proba.py [index.html]"""
import html
import json
import os
import re
import sys

import sim3d_embed as E

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, sys.argv[1] if len(sys.argv) > 1 else "index.html"), encoding="utf-8").read()
people = json.load(open(os.path.join(ROOT, "data", "people.json"), encoding="utf-8"))
sec = re.search(r'<section class="reel".*?</section>', src, re.S).group(0)
m = re.search(r'data-j="([^"]*)"', sec)
D = json.loads(html.unescape(m.group(1)))
ovr = json.load(open(os.path.join(ROOT, "src", "people_override.json"), encoding="utf-8"))
for g in D["games"]:  # wygląd i waga według dzisiejszych danych (opaski, poprawki z 30.12)
    for i in list(g.get("ppl") or {}):
        e = dict(people.get(i, {}), **{k: v for k, v in ovr.get(i, {}).items() if k != "_"})
        g["ppl"][i] = {k: e[k] for k in ("sk", "hr", "ht", "wt", "hs", "hb", "hp", "bd") if e.get(k) is not None} or g["ppl"][i]
sec = sec[:m.start(1)] + html.escape(json.dumps(D, ensure_ascii=False, separators=(",", ":")), quote=True) + sec[m.end(1):]
sec = re.sub(r'<p class="wpn">.*?</p>', '<p class="wpn">%s</p>' % html.escape(E.reel_note(D)), sec, flags=re.S)
teams = {g[k] for g in D["games"] for k in ("away", "home")}
lg = re.search(r'<style id="logos">(.*?)</style>', src, re.S).group(1)
logos = "<style>" + "".join(r for r in re.findall(r"[^{}]+\{[^{}]*\}", lg) if not re.match(r"\s*\.L[A-Z]{3}$", r.split("{")[0]) or r.split("{")[0].strip()[2:] in teams) + "</style>"
head = logos + "".join(re.findall(r"<style>.*?</style>", src, re.S)) + "".join(re.findall(r'<link[^>]*fonts\.g[^>]*>', src))
d = "%d.%02d" % (int(D["date"][8:]), int(D["date"][5:7]))
PAGE = r"""<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex">
<title>MorningBall · próba nowego modelu</title>@@HEAD@@
<style>.pw{max-width:720px;margin:0 auto;padding:18px 16px 40px}.pw.tp{padding:14px 16px 0}.reel{margin-top:0!important}.reel h3{display:none}.pw h1{font:900 26px/1.15 Figtree,sans-serif;letter-spacing:-.4px;margin:6px 0 6px}.pw p{color:var(--mut);font-size:14.5px;line-height:1.5;margin:0 0 10px}
.pm{background:var(--card);border:1px solid var(--line);padding:14px 14px 12px;margin:16px 0 14px}.pm h2{font:800 17px Figtree,sans-serif;margin:0 0 8px}
.pm .fp{display:flex;align-items:center;gap:10px;margin:0 0 8px}.pm .fp b{font:900 44px/1 Figtree,sans-serif;color:#fbbf24;font-variant-numeric:tabular-nums;min-width:58px}.pm .fp span{color:var(--mut);font-size:13.5px;line-height:1.35}
.pm dl{display:grid;grid-template-columns:auto 1fr;gap:5px 14px;margin:0;font-size:14px}.pm dt{color:var(--mut)}.pm dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums}
.pm .st{margin:0 0 12px;padding:9px 11px;background:#1d2330;color:#eef1f6;font-size:14px;line-height:1.45}.pm .st.ok{background:#fbbf24;color:#14161c;font-weight:700}
.pb{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.pb button,.pb a{font:800 14px Figtree,sans-serif;color:#eef1f6;background:#1d2330;border:1px solid var(--line);padding:10px 14px;text-decoration:none;cursor:pointer}</style></head>
<body><div class="pw tp"><h1>Próba nowego modelu</h1><p>Akcje z nocy @@DATE@@. Główna strona działa bez zmian.</p></div>
@@SEC@@
@@PANEL<<<div class="pm"><h2>Płynność na tym telefonie</h2>
<div class="fp"><b id="f0">–</b><span>klatek na sekundę teraz<br>(najwięcej 60)</span></div>
<p class="st" id="fs">Obejrzyj wszystkie pięć akcji, to trochę ponad minutę. Wynik zbiera się sam. Przy włączonym trybie niskiego zużycia energii telefon ogranicza animacje do 30 klatek.</p>
<dl><dt>Średnio w akcjach</dt><dd id="f1">–</dd><dt>Średnio w powtórkach</dt><dd id="f2">–</dd><dt>Najsłabsza sekunda</dt><dd id="f3">–</dd><dt>Zacięcia dłuższe niż 0,1 s</dt><dd id="f4">–</dd>
<dt>Jakość obrazu</dt><dd id="f5">–</dd><dt>Nieostre tło</dt><dd id="f6">–</dd><dt>Ładowanie</dt><dd id="f7">–</dd><dt>Model</dt><dd id="f8">–</dd></dl>
<div class="pb"><button type="button" id="fk">Kopiuj wynik</button><a id="fo" href="?stary=1">Porównaj z dotychczasowym</a></div></div>>>>
<script>(function(){var old=/[?&]stary/.test(location.search);if(old)window.__mbOld=1;else try{localStorage.removeItem("mb3dold")}catch(e){}
var $=function(i){return document.getElementById(i)},T0=performance.now(),L0,last,A,win,sec,hit,q0,drop,seen,n,full=0,why="",err="",was="",dof=null,img=true,pr=0;
function zero(){L0=0;last=0;A={live:[0,0],replay:[0,0],intro:[0,0]};win=[];sec=[];hit=[0,0];q0=2;drop="";seen={};n=0}zero();
if(old){$("fo").textContent="Wróć do nowego";$("fo").href="./"}
var c=function(x,d){return x==null||!isFinite(x)?"–":x.toFixed(d||0).replace(".",",")},av=function(a){return a[1]?a[0]/a[1]:null};
window.__mbWhy=function(w){why=w;if(sec.length>3)was="akcje "+c(av(A.live))+", powtórki "+c(av(A.replay))+", jakość "+$("f5").textContent;zero();T0=performance.now();show()};
addEventListener("error",function(e){err=String(e.message||"").slice(0,120);show()});addEventListener("unhandledrejection",function(e){err=String(e.reason&&e.reason.message||e.reason||"").slice(0,120);show()});
window.__mbT=function(o){var t=performance.now();if(!L0){L0=t;last=t;return}var dt=t-last;last=t;if(dt>1500)return; // karta w tle albo pauza
 if(t-L0>700){var k=A[o.k];if(k){k[0]++;k[1]+=dt/1000}if(dt>100){hit[0]++;hit[1]=Math.max(hit[1],dt)}}
 win.push(dt);n+=dt;if(n>=1000){var f=win.length*1000/n;sec.push(f);win=[];n=0;var a=window.__mb3d;if(a){var i=a.info?a.info():{q:a.quality(),dof:null,img:true};if(i.q<q0){var s=sec.slice(-4);drop+=(drop?", ":"")+"po "+c((t-L0)/1000)+" s przy "+c(s.reduce(function(x,y){return x+y},0)/s.length)+" kl./s";q0=i.q}dof=i.dof;img=i.img;pr=i.pr||0}show(f)}
 seen[o.r+o.k]=1;if(!full&&o.r===0&&o.k!=="replay"&&[0,1,2,3,4].every(function(x){return seen[x+"replay"]})){full=1;show()}};
function lo(){var s=sec.slice(1).sort(function(a,b){return a-b});return s.length?s[0]:null}
function show(f){if(f)$("f0").textContent=c(f);$("f1").textContent=c(av(A.live));$("f2").textContent=c(av(A.replay));$("f3").textContent=c(lo());$("f4").textContent=hit[0]?hit[0]+" (najdłuższe "+c(hit[1]/1000,2)+" s)":"brak";
 $("f5").textContent=["niska","średnia","pełna"][q0]+(pr&&pr<2?", ostrość "+c(pr*50)+"%":"")+(drop?" (obniżona "+drop+")":"");$("f6").textContent=dof==null?"–":dof?"działa":"nie działa";$("f7").textContent=L0?c((L0-T0)/1000,1)+" s":"–";$("f8").textContent=(old||why?"dotychczasowy":"nowy")+(why?" (nowy: "+why+")":"");
 var s=$("fs");if(err){s.textContent="Błąd: "+err;s.className="st"}else if(full){s.textContent="Pomiar gotowy. Skopiuj wynik i wklej mi w czacie albo wyślij zrzut ekranu tej tabelki.";s.className="st ok"}}
function txt(){var ua=navigator.userAgent,v=/OS (\d+[_.]\d+)/.exec(ua),w=/Version\/([\d.]+)/.exec(ua),r="";try{var g=document.createElement("canvas").getContext("webgl2"),e=g.getExtension("WEBGL_debug_renderer_info");r=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER)}catch(e){}
 return "MorningBall, próba @@DATE@@: "+$("f8").textContent+", akcje "+c(av(A.live))+", powtórki "+c(av(A.replay))+", najsłabsza sekunda "+c(lo())+", zacięcia "+$("f4").textContent+", jakość "+$("f5").textContent+", tło "+$("f6").textContent+(img?"":", obróbka obrazu wyłączona")+", ładowanie "+$("f7").textContent+", "+(full?"pełny przebieg":"przebieg niepełny ("+sec.length+" s)")+(was?", nowy przed zmianą: "+was:"")+", iOS "+(v?v[1].replace("_","."):"?")+(w?" (Safari "+w[1]+")":"")+", ekran "+innerWidth+"×"+innerHeight+"@"+devicePixelRatio+", "+r+(err?", błąd: "+err:"")}
$("fk").onclick=function(){var b=this,t=txt();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Skopiowane"},function(){prompt("Skopiuj wynik:",t)});setTimeout(function(){b.textContent="Kopiuj wynik"},2500)};
window.__mbTxt=txt;show()})();</script>
@@BOOT@@</body></html>"""
panel = re.search(r"@@PANEL<<(.*?)>>>\n", PAGE, re.S)
PAGE = PAGE.replace(panel.group(0), "")
assert sec.count('<ol class="rll">') == 1
sec = sec.replace('<ol class="rll">', panel.group(1) + '<ol class="rll">')
out = PAGE.replace("@@HEAD@@", head).replace("@@DATE@@", d).replace("@@SEC@@", sec).replace("@@BOOT@@", E.reel_boot())
os.makedirs(os.path.join(ROOT, "proba"), exist_ok=True)
open(os.path.join(ROOT, "proba", "index.html"), "w", encoding="utf-8").write(out)
print("proba/index.html", len(out) // 1024, "KB; silnik", E.version(E.LIB2), "model", E.version(E.MODEL), "zapas", E.version())
