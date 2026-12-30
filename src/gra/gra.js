/* MorningBall, gra „Zagraj akcję” (30.12, prototyp z jedną akcją): kontra Flagga z 29.12. Silnik 3D rysuje akcję, tu są zegar, znaki na ekranie, ocena
   trafienia w rytm, punkty, rundy i dźwięk. Czas akcji (t) biegnie z tempem rate(t): przed każdym zagraniem zwalnia, żeby gracz zdążył. */
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); }, G = $("g"), D = JSON.parse(G.getAttribute("data-j")), FL = JSON.parse(G.getAttribute("data-floors"));
  var cl = function (x, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x)); }, lerp = function (a, b, u) { return a + (b - a) * u; }, sm = function (x) { x = cl(x); return x * x * (3 - 2 * x); };
  var LAT = 0.03; // obraz pojawia się ok. 30 ms po policzeniu klatki, o tyle później gracz widzi zamknięty okrąg
  var api = null, I = null, S = null, best = 0, seen = false, LS = {get: function (k) { try { return localStorage.getItem("mbgra." + k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem("mbgra." + k, v); } catch (e) {} }};
  best = +LS.get("best") || 0; seen = !!LS.get("seen");

  /* — zagrania: moment decyzji (te, sekundy akcji), gest i podpisy — */
  var ACT = [
    {k: "steal", g: "tap", nm: "Przechwyt", at: "ball", bad: "Podanie przeszło"},
    {k: "pass", g: "up", nm: "Podanie", at: "ball", bad: "Piłka w aucie"},
    {k: "lob", g: "up", nm: "Podanie nad obręcz", at: "ball", bad: "Za mocno, nad tablicą"},
    {k: "jump", g: "tap", nm: "Wyskok", at: "S", bad: "Nikt nie wyskoczył"},
    {k: "dunk", g: "down", nm: "Wsad", at: "ball", bad: "Piłka od obręczy"}];
  var GEST = {tap: "dotknij", up: "przesuń w górę", down: "przesuń w dół", left: "przesuń w lewo", right: "przesuń w prawo"};
  var GR = {p: {t: "Idealnie", c: "p", v: 100}, g: {t: "Dobrze", c: "g", v: 70}, o: {t: "Na styk", c: "o", v: 40}};

  /* — runda: im dalej, tym mniej zwolnienia i węższe okna — */
  function round(n, first) {
    var f = cl((n - 1) / 7), R = {n: n, slow: lerp(0.34, 0.7, f), fin: lerp(0.31, 0.5, f), A: lerp(1.2, 0.72, f), W: {p: lerp(0.075, 0.045, f), g: lerp(0.15, 0.09, f), o: lerp(0.26, 0.15, f)}};
    if (first) { R.slow = 0.27; R.fin = 0.26; R.A = 1.45; R.W = {p: 0.085, g: 0.18, o: 0.32}; }
    var te = {steal: I.tSt - 0.05, pass: I.tThrow, lob: I.tP, jump: I.tJ, dunk: I.tR}, T0 = I.t0 - 1.75, T1 = I.mk + 2.4;
    R.t0 = T0; R.t1 = T1; R.Q = ACT.map(function (a, i) { return {i: i, k: a.k, g: a.g, a: a, te: te[a.k], s: i < 2 ? R.slow : R.fin, res: null, err: null, bad: null}; });
    R.Q.forEach(function (q) { q.a0 = q.te - (R.A + R.W.o + 0.05) * q.s; });
    R.rate = function (t) { var r = 1; for (var i = 0; i < R.Q.length; i++) { var q = R.Q[i], k = t < q.a0 ? sm(1 - (q.a0 - t) / 0.14) : t <= q.te ? 1 : 1 - sm((t - q.te) / 0.10); if (k > 0) r = Math.min(r, lerp(1, q.s, k)); } return r; };
    // tablica: czas akcji → czas gracza (sekundy przy zwykłym przebiegu)
    var h = 1 / 240, N = Math.ceil((T1 - T0) / h) + 2, C = new Float32Array(N); for (var i = 1; i < N; i++) C[i] = C[i - 1] + h / R.rate(T0 + (i - 0.5) * h);
    R.T = function (t) { var x = cl((t - T0) / h, 0, N - 1.001), j = Math.floor(x); return C[j] + (C[j + 1] - C[j]) * (x - j); };
    R.Q.forEach(function (q, i) { q.Te = R.T(q.te); q.Tq = q.Te - R.W.o - 0.02; q.A = Math.min(R.A, i ? q.Tq - R.Q[i - 1].Te - 0.02 : 9); });
    R.sp = [I.tO + 0.12, R.Q[2].a0 - 0.12]; // sprint: stukanie między podaniami
    return R;
  }

  /* — dźwięk: wszystko liczone w przeglądarce, bez plików — */
  var Snd = (function () {
    var X = null, out, amb, ambF, ambG, nb, on = LS.get("mute") !== "1", t0;
    function clk() { return X.at0 != null ? X.at0 : X.currentTime; }
    function noise(sec) { var b = X.createBuffer(1, X.sampleRate * sec, X.sampleRate), d = b.getChannelData(0), l = 0; for (var i = 0; i < d.length; i++) { var w = Math.random() * 2 - 1; l = 0.985 * l + 0.12 * w; d[i] = l * 0.7 + w * 0.12; } return b; }
    function env(g, a, d, v, at) { g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + a); g.gain.exponentialRampToValueAtTime(0.0001, at + a + d); }
    function tone(f, d, v, type, f2, at) { if (!X) return; at = clk() + (at || 0); var o = X.createOscillator(), g = X.createGain(); o.type = type || "sine"; o.frequency.setValueAtTime(f, at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, at + d); env(g, 0.004, d, v, at); o.connect(g); g.connect(out); o.start(at); o.stop(at + d + 0.05); }
    function hiss(d, v, f, q, f2, at) { if (!X) return; at = clk() + (at || 0); var s = X.createBufferSource(), b = X.createBiquadFilter(), g = X.createGain(); s.buffer = nb; b.type = "bandpass"; b.Q.value = q || 1; b.frequency.setValueAtTime(f, at); if (f2) b.frequency.exponentialRampToValueAtTime(f2, at + d); env(g, Math.min(0.02, d * 0.2), d, v, at); s.connect(b); b.connect(g); g.connect(out); s.start(at, Math.random()); s.stop(at + d + 0.1); }
    function wire(v) { out = X.createGain(); out.gain.value = v; var c = X.createDynamicsCompressor(); out.connect(c); c.connect(X.destination); nb = noise(3);
      amb = X.createBufferSource(); amb.buffer = nb; amb.loop = true; ambF = X.createBiquadFilter(); ambF.type = "lowpass"; ambF.frequency.value = 900; ambG = X.createGain(); ambG.gain.value = 0; amb.connect(ambF); ambF.connect(ambG); ambG.connect(out); amb.start(); }
    var api_ = {
      get on() { return on; },
      start: function () { // dopiero po dotknięciu ekranu (wymóg przeglądarki)
        if (X) { if (X.state !== "running") X.resume(); return; } var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        try { X = new AC(); } catch (e) { X = null; return; } wire(on ? 0.9 : 0); if (X.state !== "running") X.resume(); },
      render: function (list, sec) { // film z rozgrywki: te same dźwięki policzone poza czasem rzeczywistym; list: [chwila, nazwa, argumenty]
        var K = X, O = [out, amb, ambF, ambG, nb]; X = new OfflineAudioContext(1, Math.ceil(44100 * sec), 44100); X.at0 = 0; wire(0.9); list.forEach(function (e) { X.at0 = e[0]; api_[e[1]].apply(null, e[2]); }); var p = X.startRendering(); X = K; out = O[0]; amb = O[1]; ambF = O[2]; ambG = O[3]; nb = O[4]; return p; },
      sleep: function (v) { if (!X) return; try { if (v) X.suspend(); else X.resume(); } catch (e) {} }, // karta w tle: cisza
      toggle: function () { on = !on; LS.set("mute", on ? "0" : "1"); if (X) out.gain.setTargetAtTime(on ? 0.9 : 0, X.currentTime, 0.02); return on; },
      crowd: function (v, f, k) { if (!X) return; ambG.gain.setTargetAtTime(v * v * 0.9, clk(), k || 0.25); ambF.frequency.setTargetAtTime(f, clk(), k || 0.25); },
      bounce: function (k) { tone(230 * k, 0.09, 0.42, "triangle", 92 * k); tone(120 * k, 0.13, 0.5, "sine", 55 * k); hiss(0.03, 0.85, 1250, 0.9); }, // środek pasma, bo głośnik telefonu nie gra basu
      tick: function (i) { tone(i ? 760 : 560, 0.06, 0.2, "triangle"); },
      hit: function (g) { if (g === "p") { tone(880, 0.16, 0.34, "triangle"); tone(1318, 0.30, 0.32, "triangle", null, 0.05); } else if (g === "g") tone(784, 0.18, 0.34, "triangle"); else tone(587, 0.16, 0.30, "triangle"); },
      steal: function () { hiss(0.07, 1.9, 1500, 0.7); tone(320, 0.08, 0.4, "triangle", 130); }, pass: function () { hiss(0.24, 1.3, 700, 1.2, 1900); }, jump: function () { hiss(0.34, 1.0, 420, 1.1, 1700); tone(260, 0.10, 0.3, "triangle", 120); },
      dunk: function () { [392, 811, 1274, 1890, 2510].forEach(function (f, i) { tone(f, 0.5 - i * 0.07, 0.20 / (i + 1), "sine", f * 0.985); }); tone(96, 0.3, 0.9, "sine", 38); tone(290, 0.16, 0.55, "triangle", 84); hiss(0.10, 1.4, 1100, 0.6); hiss(0.34, 1.5, 4200, 0.8, 2400, 0.05); },
      rim: function (v) { [420, 866, 1395, 2080].forEach(function (f, i) { tone(f, 0.32 - i * 0.05, v * 0.24 / (i + 1), "sine"); }); }, board: function (v) { tone(150, 0.14, 0.6 * v, "sine", 95); hiss(0.05, 0.4 * v, 700, 0.8); },
      whistle: function () { for (var i = 0; i < 2; i++) { tone(2790 + i * 130, 0.42, 0.085, "square", null, 0); } hiss(0.4, 0.05, 3000, 6); }, miss: function () { tone(196, 0.4, 0.22, "sawtooth", 98); }, step: function () { tone(330, 0.04, 0.15, "square"); }, ui: function () { tone(660, 0.07, 0.14, "triangle"); }
    }; return api_;
  })();
  /* wibracja: Android wprost, iPhone (od iOS 17.4) przez systemowy przełącznik; gdzie nie działa, nic się nie dzieje */
  function buzz(ms) { try { if (navigator.vibrate) { navigator.vibrate(ms); return; } var l = document.createElement("label"), i = document.createElement("input"); l.setAttribute("aria-hidden", "true"); l.style.display = "none"; i.type = "checkbox"; i.setAttribute("switch", ""); l.appendChild(i); document.head.appendChild(l); l.click(); document.head.removeChild(l); } catch (e) {} }

  /* — znak na ekranie: tarcza z gestem i okrąg, który się na niej zamyka — */
  var ring = $("ring"), rA = $("ra"), rB = $("rb"), rI = $("ri"), capt = $("capt"), rN = $("rn"), rH = $("rh"), word = $("word"), RX = 0, RY = 0;
  var ICON = {tap: '<circle r="13"/>', up: '<path d="M0-24 21 0H9V22H-9V0H-21Z"/>', down: '<path d="M0 24-21 0H-9V-22H9V0H21Z"/>', left: '<path d="M-24 0 0-21V-9H22V9H0V21Z"/>', right: '<path d="M24 0 0 21V9H-22V-9H0V-21Z"/>'};
  function show(q) { rI.innerHTML = ICON[q.g]; rN.textContent = q.a.nm; rH.textContent = GEST[q.g]; ring.className = "on " + (q.g === "tap" ? "tap" : "sw"); capt.className = "on"; q.shown = true; RX = 0; }
  function place(q, snap) { var p = api.game.at(q.a.at), w = G.clientWidth, h = G.clientHeight, x = cl(p[0], 84, w - 84), y = cl(p[1], Math.max(150, h * 0.2), h * 0.68); if (!RX || snap) { RX = x; RY = y; } else { RX += (x - RX) * 0.22; RY += (y - RY) * 0.22; } ring.style.transform = "translate3d(" + RX.toFixed(1) + "px," + RY.toFixed(1) + "px,0)"; }
  function say(t, c, sub) { word.innerHTML = ""; var b = document.createElement("b"); b.textContent = t; word.appendChild(b); if (sub) { var s = document.createElement("span"); s.textContent = sub; word.appendChild(s); } word.className = ""; void word.offsetWidth; word.className = "on " + c; }
  function near(c) { word.style.transform = "translate3d(" + cl(RX, 110, G.clientWidth - 110).toFixed(0) + "px," + (RY - 96).toFixed(0) + "px,0)"; word.classList.toggle("mid", !!c); if (c) word.style.transform = "translate3d(" + (G.clientWidth / 2).toFixed(0) + "px," + (G.clientHeight * 0.40).toFixed(0) + "px,0)"; }
  var num = function (x, d) { return x.toFixed(d).replace(".", ","); };

  /* — stan gry — */
  function newGame() { S = {st: "play", pts: 0, shown: 0, lives: 3, R: null, acc: [], perf: 0, clean: 0}; G.setAttribute("data-s", "play"); hud(); begin(1); }
  function begin(n, again) {
    S.R = round(n, n === 1 && !seen); S.t = S.R.t0; S.cur = 0; S.en = 0; S.enS = 0; S.enN = 0; S.view = ""; S.cut = true; S.fail = null; S.pend = null; S.ft = 0; S.win = 0; S.snap = null; S.fov = 0; S.shk = 0; S.evs = []; S.by = 9; S.vy = 0; S.st = "play"; S.got = [];
    steps(); api.game.reset(); ring.className = ""; capt.className = ""; $("runda").textContent = "Runda " + n; near(1); if (again) say("Jeszcze raz", "rd", "runda " + n + ", " + (S.lives === 1 ? "ostatnia próba" : "zostały " + S.lives + " próby")); else say("Runda " + n, "rd", n === 1 ? "" : "mniej czasu, więcej punktów"); $("sprint").className = ""; $("spt").textContent = "Sprint!"; S.spOn = false; $("shade").classList.remove("on"); hud(); Snd.crowd(0.16, 900, 0.4);
  }
  function hud() { $("lives").innerHTML = "<i></i>".repeat(S.lives) + "<i class='x'></i>".repeat(3 - S.lives); $("lives").setAttribute("aria-label", "Zostało prób: " + S.lives); }
  function add(v) { S.pts += v; }
  function steps() { $("steps").innerHTML = S.R.Q.map(function (q, i) { return '<i class="' + (q.res || (S.fail === q || q.bad ? "x" : i === S.cur ? "now" : "")) + '"></i>'; }).join(""); }

  /* ocena gestu: różnica między chwilą dotknięcia a zamknięciem okręgu, w sekundach gracza */
  function input(g, late) {
    if (!S || S.st !== "play" || S.fail || S.cur >= S.R.Q.length) return; var R = S.R, q = R.Q[S.cur], r = S.snap ? 1.4 : R.rate(S.t) * boost(), tt = S.t + (late || 0) * r;
    if (g === "tap" && !q.shown && S.t > R.sp[0] - 0.05 && S.t < R.sp[1]) { S.en = Math.min(1, S.en + 0.17); S.enT = 1; Snd.step(); return; }
    if (!q || !q.shown || q.res || q.bad) return; if (g === "tap" && q.g !== "tap") return; // dotknięcie bez ruchu przy strzałce: nic się nie dzieje
    var e = R.T(tt) - LAT - q.Tq, W = R.W; if (e < -q.A * 0.62 && e < -W.o) return; // na samym początku: przypadkowe dotknięcie
    if (g !== q.g) { bad(q, "zły kierunek"); return; } q.err = e;
    if (Math.abs(e) > W.o) { bad(q, "za " + (e < 0 ? "wcześnie" : "późno") + " o " + num(Math.abs(e), 2) + " s"); return; }
    q.res = Math.abs(e) <= W.p ? "p" : Math.abs(e) <= W.g ? "g" : "o"; S.snap = q.te; S.acc.push(Math.abs(e)); S.got.push(q.res);
    var v = Math.round(GR[q.res].v * (1 + 0.25 * (R.n - 1))); add(v); if (q.res === "p") S.perf++; near(); say(GR[q.res].t, GR[q.res].c, "+" + v); ring.className = "on hit " + GR[q.res].c; Snd.hit(q.res); buzz(q.res === "p" ? 18 : 10); if (q.res === "p") S.shk = 0.09; steps();
  }
  function bad(q, why) { q.bad = why; steps(); ring.className = "on badx"; Snd.miss(); buzz(30); }
  function boost() { return 1 + 0.42 * S.en; }

  /* — jedna klatka: silnik pyta, w której chwili i z jakiej kamery rysować — */
  var menuU = 0, menuT = 0;
  function frame(dt, ts) {
    if (!S || S.st === "menu" || S.st === "over") { menuT += dt; if (menuT > 13) { menuT = 0; } menuU = menuT / 13; var c = menuT === 0 || !frame.m; frame.m = true; return {t: I.tR - 0.045 + 0.028 * menuU, sdt: dt * 0.0022, view: "menu", u: menuU, cut: c}; }
    frame.m = false; var R = S.R, q = R.Q[S.cur], cut = S.cut; S.cut = false; S.ts = ts;
    if (S.pend) { S.evs = api.game.fail(S.pend.k, S.pend.te).slice(); S.pend = null; }
    var r = S.fail ? lerp(0.62, 0.16, sm(S.ft / 1.5)) : S.win ? lerp(0.5, 1, sm((S.t - I.mk - 0.12) / 0.3)) : S.snap ? 1.4 : R.rate(S.t) * boost(), sdt = cut ? 0 : dt * r, t1 = S.t + sdt;
    if (!S.fail && q && t1 >= q.te) { // chwila decyzji
      if (q.res) { S.snap = null; done(q); } else { t1 = q.te; S.fail = q; S.ft = 0; S.pend = {k: q.k, te: q.te}; lost(q); }
    }
    sdt = t1 - S.t; S.t = t1; if (S.fail) S.ft += dt;
    // sprint: energia ze stukania przyspiesza akcję
    var inS = S.t > R.sp[0] && S.t < R.sp[1] && !S.fail; if (inS) { S.en = Math.max(0, S.en - dt * 0.42); S.enS += S.en * sdt; S.enN += sdt; } else S.en = Math.max(0, S.en - dt * 2.2);
    if (!inS && S.enN && !S.enB && S.t >= R.sp[1]) { S.enB = Math.round(100 * S.enS / S.enN); if (S.enB) add(S.enB); $("spt").textContent = "+" + S.enB; $("sprint").classList.add("end"); }
    S.fov += ((inS ? 9 * S.en : 0) - S.fov) * (1 - Math.exp(-dt * 6)); S.shk *= Math.exp(-dt * 7);
    if (!S.fail) { var v = S.cur === 0 || S.t < I.tSt + 0.14 ? "os" : S.cur === 1 || S.t < I.tO + 0.06 ? "out" : S.cur === 2 ? (S.t < lerp(I.tO, I.tP, 0.5) ? "run" : "chase") : "rim"; if (v !== S.view) { S.view = v; cut = true; } }
    var a = ts * 0.06; return {t: S.t, sdt: sdt, view: S.view, cut: cut, fov: S.fov, shake: S.shk > 0.01 ? [Math.sin(a) * S.shk, Math.cos(a * 1.3) * S.shk] : null};
  }
  function done(q) { // zagranie wyszło
    Snd[q.k === "lob" ? "pass" : q.k](); if (q.k === "steal") Snd.crowd(0.30, 1500, 0.15); if (q.k === "jump") Snd.crowd(0.34, 1300, 0.2);
    ring.className = "out"; capt.className = ""; S.cur++; steps(); if (q.k === "dunk") { S.win = 1; S.wt = 0; S.shk = 0.5; var fl = $("flash"); fl.classList.remove("on"); void fl.offsetWidth; fl.classList.add("on"); Snd.crowd(0.95, 2600, 0.08); buzz(60); }
  }
  function lost(q) { ring.className = "out"; capt.className = ""; S.lives--; hud(); steps(); $("shade").classList.add("on"); var why = q.bad || "za późno"; near(1); say(q.a.bad, "fl", why); if (!q.bad) { Snd.miss(); buzz(30); } Snd.crowd(0.42, 480, 0.12); setTimeout(function () { Snd.crowd(0.12, 420, 0.8); }, 500); if (q.k === "pass" || q.k === "lob") setTimeout(function () { Snd.whistle(); }, 950); }

  /* — po narysowaniu klatki: znaki na ekranie i dźwięk piłki — */
  var fpsEl = null;
  function after() {
    if (!S || S.st !== "play") return; var R = S.R, q = R.Q[S.cur], T = R.T(S.t);
    if (!S.fail && q) { var x = (q.Tq - T) / q.A; // 1 → 0: okrąg zamyka się na tarczy
      if (!q.shown && x <= 1) { show(q); q.tk = 3; if (q.k === "pass") aimPass(q); }
      if (q.shown && !q.res && !q.bad) { var rr = 46 + 88 * Math.max(-0.16, x), hot = Math.abs(x * q.A) <= R.W.g; rA.setAttribute("r", rr.toFixed(1)); rA.style.opacity = cl((1 - x) * 5); ring.classList.toggle("hot", hot); var k = Math.ceil(x * 3); if (k < q.tk && k >= 0) { q.tk = k; Snd.tick(k === 0); } }
      if (q.shown) place(q); }
    // sprint
    var inS = S.t > R.sp[0] && S.t < R.sp[1] && !S.fail, sp = $("sprint"); if (inS !== !!S.spOn) { S.spOn = inS; sp.classList.toggle("on", inS); if (inS) Snd.crowd(0.26, 1200, 0.3); } if (inS) { $("spb").style.transform = "scaleX(" + S.en.toFixed(3) + ")"; }
    $("lines").classList.toggle("on", S.fov > 0.4); $("lines").style.opacity = (cl(S.fov / 9) * 0.85).toFixed(3); $("slow").style.opacity = S.fail || S.win ? 0 : cl((1 - R.rate(S.t)) * 1.35).toFixed(3); $("foot").style.opacity = inS || q && q.shown && !S.fail ? 1 : 0;
    // kozioł i odbicia: dźwięk przy parkiecie
    var y = api.game.ball()[1], v = y - S.by; if (!S.fail && S.by < 0.75 && S.vy < 0 && v >= 0 && S.t < I.tP) Snd.bounce(S.snap ? 1 : lerp(0.72, 1, R.rate(S.t))); S.vy = v; S.by = y;
    while (S.evs.length && S.evs[0][0] <= S.t) { var e = S.evs.shift(), vol = cl(e[2] / 16, 0.15, 1); if (e[1] === "floor") Snd.bounce(1); else if (e[1] === "rim") Snd.rim(vol); else Snd.board(vol); }
    // punkty dobiegają do wartości
    if (S.shown !== S.pts) { S.shown += Math.ceil((S.pts - S.shown) * 0.2); $("pts").textContent = S.shown.toLocaleString("pl-PL"); }
    if (S.win) { S.wt = (S.wt || 0) + 1 / 60; if (S.t > I.mk + 0.35 && S.win === 1) { S.win = 2; finish(); } if (S.t > I.mk + 1.75) { S.win = 0; begin(R.n + 1); } }
    if (S.fail && S.ft > 2.1) { if (S.lives > 0) { begin(R.n, true); } else over(); }
  }
  function aimPass(q) { var a = api.game.at("ball"), b = api.game.at("P"), x = b[0] - a[0], y = b[1] - a[1]; q.g = Math.abs(x) > Math.abs(y) ? (x > 0 ? "right" : "left") : (y > 0 ? "down" : "up"); rI.innerHTML = ICON[q.g]; rH.textContent = GEST[q.g]; }
  function finish() { // runda zaliczona
    var all = S.got.every(function (g) { return g === "p"; }), b = all ? 250 : 0; if (b) add(b); S.clean++; seen = true; LS.set("seen", "1"); near(1); say(all ? "Bezbłędnie" : "Wsad!", "ok", all ? "premia +250" : "runda " + S.R.n + " zaliczona"); }
  function over() {
    api.game.reset(); frame.m = false; S.st = "over"; G.setAttribute("data-s", "over"); ring.className = ""; capt.className = ""; word.className = ""; $("shade").classList.remove("on"); $("sprint").className = ""; $("slow").style.opacity = $("lines").style.opacity = $("foot").style.opacity = 0; Snd.crowd(0.08, 600, 0.6);
    var rec = S.pts > best; if (rec) { best = S.pts; LS.set("best", best); } var ms = S.acc.length ? Math.round(1000 * S.acc.reduce(function (a, b) { return a + b; }, 0) / S.acc.length) : null, st = api.game.stats();
    $("op").textContent = S.pts.toLocaleString("pl-PL"); $("or").textContent = rec ? "Nowy rekord" : "Rekord " + best.toLocaleString("pl-PL"); $("or").className = rec ? "rec" : "";
    $("oa").textContent = S.clean; $("ob").textContent = S.perf; $("oc").textContent = ms == null ? "–" : ms + " ms"; $("fps").textContent = st.avg ? Math.round(st.avg) + " kl./s, najmniej " + Math.round(st.lo) + ", ostrość " + num(st.pr, 2) + ", jakość " + st.q : ""; $("best").textContent = "Rekord " + best.toLocaleString("pl-PL");
  }
  function menu() { api.game.reset(); S = {st: "menu"}; G.setAttribute("data-s", "menu"); $("best").textContent = best ? "Rekord " + best.toLocaleString("pl-PL") : ""; }

  /* — dotyk i klawiatura — */
  var P = {};
  function lateOf(e) { var n = performance.now(), t = e && e.timeStamp > 0 && Math.abs(e.timeStamp - n) < 400 ? e.timeStamp : n; return S && S.ts ? cl((t - S.ts) / 1000, -0.05, 0.12) : 0; }
  G.addEventListener("pointerdown", function (e) { if (e.target.closest("button,a,.sheet")) return; e.preventDefault(); Snd.start(); P[e.pointerId] = {x: e.clientX, y: e.clientY}; if (S && S.st === "play") input("tap", lateOf(e)); }, {passive: false});
  G.addEventListener("pointermove", function (e) { var p = P[e.pointerId]; if (!p || p.u) return; var dx = e.clientX - p.x, dy = e.clientY - p.y; if (Math.hypot(dx, dy) < 22) return; p.u = true; input(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"), lateOf(e) - 0.03); }, {passive: true});
  ["pointerup", "pointercancel"].forEach(function (n) { addEventListener(n, function (e) { delete P[e.pointerId]; if (S && S.st === "play") Snd.start(); }); });
  G.addEventListener("touchmove", function (e) { if (!e.target.closest(".sheet")) e.preventDefault(); }, {passive: false}); ["gesturestart", "dblclick", "contextmenu"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }); });
  addEventListener("keydown", function (e) { if (e.repeat) return; var g = {" ": "tap", Enter: "tap", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right"}[e.key]; if (!g || !S || S.st !== "play") return; e.preventDefault(); Snd.start(); input(g, lateOf(e)); });
  $("go").onclick = $("again").onclick = function () { Snd.start(); Snd.ui(); buzz(10); api.game.resetStats(); newGame(); };
  $("mute").onclick = function () { Snd.start(); var v = Snd.toggle(); this.setAttribute("aria-pressed", String(!v)); this.classList.toggle("off", !v); }; $("mute").classList.toggle("off", !Snd.on);
  $("ib").onclick = $("ib2").onclick = function () { G.classList.add("inf"); }; $("ix").onclick = function () { G.classList.remove("inf"); }; $("mn").onclick = function () { Snd.ui(); menu(); };
  $("share").onclick = function () { var b = this, u = location.href.split(/[?#]/)[0], t = "Kontra Flagga: " + S.pts.toLocaleString("pl-PL") + " pkt, zaliczone rundy: " + S.clean + ". Zagraj: "; if (navigator.share) navigator.share({text: t, url: u}).catch(function () {}); else (navigator.clipboard ? navigator.clipboard.writeText(t + u) : Promise.reject()).then(function () { b.textContent = "Skopiowane"; }, function () { prompt("Skopiuj wynik:", t + u); }); setTimeout(function () { b.textContent = "Wyślij wynik"; }, 2500); };
  document.addEventListener("visibilitychange", function () { Snd.sleep(document.hidden); if (document.hidden && S && S.st === "play") { S.away = true; } else if (S && S.away) { S.away = false; if (S.lives > 0) begin(S.R.n, !!S.fail); else over(); } }); // powrót do karty: ta sama runda od początku

  /* — start — */
  function err(m) { $("load").innerHTML = "<p>" + m + "</p>"; }
  function js(u) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = u; s.async = true; s.onload = ok; s.onerror = function () { no(new Error("nie wczytano " + u)); }; document.head.appendChild(s); }); }
  function bg(el) { var u = /url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage || ""); return u ? u[1] : null; }
  D.games.forEach(function (g) { G.querySelectorAll(".lgs i").forEach(function (el) { var t = el.getAttribute("data-t"), u = bg(el); if (t === g.away) g.la = u; if (t === g.home) g.lh = u; }); });
  Promise.all([js("silnik.js?v=@@V@@"), js("zawodnik.js?v=@@VM@@")]).then(function () { return window.MB3D2.start(G, D, FL, {game: true, onLost: function () { err("Przeglądarka zwolniła pamięć. Odśwież stronę, żeby zagrać dalej."); G.setAttribute("data-s", "load"); }, onError: function (e) { err("Coś poszło nie tak: " + String(e && e.message || e)); G.setAttribute("data-s", "load"); }}); })
    .then(function (a) { if (!a) return err("Ta przeglądarka nie obsługuje grafiki 3D potrzebnej do gry."); api = a; I = api.game.info; menu(); api.game.loop(frame, after); window.__gra = {api: api, get S() { return S; }, input: input, info: I, Snd: Snd}; }).catch(function (e) { err("Nie udało się wczytać gry. Odśwież stronę. (" + String(e && e.message || e) + ")"); });
})();
