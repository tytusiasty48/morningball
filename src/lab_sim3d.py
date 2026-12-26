"""Strona testowa animacji 3D (lab/sim3d.html): ta sama akcja co w wydaniu, ale scena 3D z vendor/mb3d.js.
Użycie: python3 src/lab_sim3d.py <dane_sim.json> [lab/sim3d.html]
Dane sim = słownik z atrybutu data-j sekcji 🎬 (asim) z gotowej strony. Główna strona się nie zmienia."""
import glob
import html
import json
import os
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

PAGE = """<!doctype html><html lang="pl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>MorningBall · test animacji 3D</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;900&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;background:#0b0d12;color:#e6e9ef;font-family:Figtree,system-ui,sans-serif}
.wrap{max-width:560px;margin:0 auto;padding:14px 12px 40px}h1{font-size:20px;margin:6px 0 4px}p.l{color:#9aa4b5;font-size:13px;margin:0 0 12px;line-height:1.45}
.s3w{position:relative;width:100%;aspect-ratio:4/5;background:#030409;overflow:hidden;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.s3w canvas{width:100%;height:100%;display:block}
.s3w.fs{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;aspect-ratio:auto;z-index:1000}
.bug{position:absolute;left:10px;top:10px;display:flex;align-items:stretch;font-weight:900;font-size:13px;letter-spacing:.3px;box-shadow:0 2px 10px rgba(0,0,0,.45)}
.bug span{padding:6px 8px;background:#0b0d12e6}.bug .a{background:var(--ca)}.bug .h{background:var(--ch)}.bug .q{background:#1a1f2b;font-weight:700;color:#c5ccd8}
.cap{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 12px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.82));pointer-events:none}
.cap b{display:block;font-size:16px;line-height:1.25}.cap small{display:block;color:#c5ccd8;font-size:12.5px;margin-top:3px}
.ctl{position:absolute;right:8px;top:8px;display:flex;gap:6px}.ctl button{width:38px;height:38px;border:0;background:#0b0d12cc;color:#fff;font-size:17px;font-weight:900;cursor:pointer}
.cnt{position:absolute;left:10px;top:44px;font-size:11.5px;color:#c5ccd8;background:#0b0d12b3;padding:3px 7px}
.wm{position:absolute;right:10px;top:52px;font-size:10px;color:#ffffffa0;letter-spacing:.4px;text-transform:uppercase}
.err{padding:30px;text-align:center;color:#9aa4b5}
.s3w::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)}
.ld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#030409;color:#c5ccd8;font-size:13px;z-index:5;transition:opacity .4s}
.ld i{width:28px;height:28px;border:3px solid #ffffff22;border-top-color:#fbbf24;border-radius:50%;animation:sp 0.9s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.ld.off{opacity:0;pointer-events:none}
</style></head><body><div class="wrap">
<h1>🎬 Test: asysty w 3D (etap 2)</h1>
<p class="l">@@lead@@</p>
<div class="blk" id="b"><div class="s3w"><canvas></canvas><div class="ld"><i></i>Ładuję halę 3D…</div>
<div class="bug" style="--ca:@@ca@@;--ch:@@ch@@"><span class="a">@@away@@ <i class="sa"></i></span><span class="h">@@home@@ <i class="sh"></i></span><span class="q"></span></div>
<div class="cnt"></div><div class="wm">animacja poglądowa</div>
<div class="ctl"><button type="button" class="pp" aria-label="Pauza">❚❚</button><button type="button" class="nx" aria-label="Następna akcja">⏭</button><button type="button" class="fs" aria-label="Pełny ekran">⛶</button></div>
<div class="cap"><b></b><small></small></div></div></div>
<p class="l" style="margin-top:12px">Etap 2: lustrzany parkiet (odbicia zawodników, kosza, tablic i trybun), telebim nad środkiem boiska z wynikiem i logami klubów,
przelot nad halą na początku, ławki obu drużyn (rezerwowi wstają po koszu swojej drużyny), trenerzy, stolik sędziowski, fotoreporterzy przy linii końcowej, klaskanie kibiców.
Zawodnicy to na razie proste manekiny (docelowe postacie, kolor skóry i ruchy w etapie 3), kamera za akcją (cięcia w etapie 4).
Ta sama animacja jest od 26.12 w wydaniu (sekcja 🎬, przełącznik 3D/2D). Dotknij ⛶, żeby zobaczyć pełny ekran.</p>
</div>
<script id="d" type="application/json">@@data@@</script>
<script src="../vendor/mb3d.js?v=@@ver@@"></script>
<script>
(function(){var box=document.getElementById("b"),D=JSON.parse(document.getElementById("d").textContent),w=box.querySelector(".s3w");
function cap(o){var p=o.p;box.querySelector(".cap b").textContent=p.d;box.querySelector(".cap small").textContent=D.short+" podaje · "+p.w+(p.l?" · "+p.l:"");
 box.querySelector(".q").textContent=(p.q<=4?"Q"+p.q:(p.q===5?"OT":"OT"+(p.q-4)))+" "+(p.s>=60||p.s===Math.floor(p.s)?Math.floor(p.s/60)+":"+String(Math.floor(p.s%60)).padStart(2,"0"):"0:"+(p.s<10?"0":"")+p.s.toFixed(1).replace(".",","));
 box.querySelector(".cnt").textContent=(o.i+1)+"/"+o.n+" · "+D.name+" ("+D.n+" "+D.aw+")"}
var qm=/[?&]q=(\\d)/.exec(location.search);MB3D.start(box,D,"@@floor@@",{onCaption:cap,onScore:function(o){var p=o.p,k=o.made?0:(p.p||0);box.querySelector(".sa").textContent=p.a-(D.side==="a"?k:0);box.querySelector(".sh").textContent=p.h-(D.side==="h"?k:0)},quality:qm?+qm[1]:undefined}).then(function(c){if(!c){w.innerHTML='<div class="err">Ta przeglądarka nie obsługuje WebGL.</div>';return}window.__mb3d=c;
 requestAnimationFrame(function(){requestAnimationFrame(function(){box.querySelector(".ld").classList.add("off")})});
 box.querySelector(".pp").onclick=function(){var p=c.pause();this.textContent=p?"▶":"❚❚"};box.querySelector(".nx").onclick=function(){c.next()};
 box.querySelector(".fs").onclick=function(){w.classList.toggle("fs");document.body.style.overflow=w.classList.contains("fs")?"hidden":"";c.resize()}});
})();
</script></body></html>"""


def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "lab", "sim3d.html")
    D = json.load(open(src, encoding="utf-8"))
    home = D["home"]
    LG = json.load(open(os.path.join(HERE, "logos.json")))
    D.setdefault("la", LG.get(D["away"])); D.setdefault("lh", LG.get(home))  # logo klubów na telebim
    sys.path.insert(0, HERE)
    import build  # noqa: E402
    f3 = build.floor_webp(home, D.get("arena", ""), hoops=False)  # parkiet bez narysowanego kosza (w 3D kosz stoi nad nim)
    fl = [f3] if f3 else sorted(glob.glob(os.path.join(HERE, "floors", home + "-*.webp")))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    floor = "floor-%s.webp" % home
    if fl:
        shutil.copy(fl[-1], os.path.join(os.path.dirname(out), floor))
    ver = str(int(os.path.getmtime(os.path.join(ROOT, "vendor", "mb3d.js"))))
    lead = ("%s: %d asyst w meczu %s – %s (%s). Te same akcje co w porannym wydaniu (sekcja 🎬), tylko w 3D."
            % (html.escape(D["name"]), D["n"], D["away"], D["home"], html.escape(D.get("arena", ""))))
    page = PAGE
    for k, v in dict(lead=lead, ca=D["vc"], ch=D["hc"], away=D["away"], home=home, floor=floor, ver=ver,
                     data=json.dumps(D, ensure_ascii=False).replace("</", "<\\/")).items():
        page = page.replace("@@%s@@" % k, v)
    open(out, "w", encoding="utf-8").write(page)
    print("ok", out, len(page) // 1024, "KB")


if __name__ == "__main__":
    main()
