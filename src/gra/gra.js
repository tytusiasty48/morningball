/* MorningBall, gra „Zagraj akcję” (30.12; poziomy od 31.12): prawdziwe akcje z ostatnich nocy sterowane palcem. Silnik 3D rysuje akcję, tu są zegar, znaki na ekranie,
   ocena trafienia w rytm, punkty, rundy, poziomy i dźwięk. Czas akcji (t) biegnie z tempem rate(t): przed każdym zagraniem zwalnia, żeby gracz zdążył. */
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); }, G = $("g"), D = JSON.parse(G.getAttribute("data-j")), FL = JSON.parse(G.getAttribute("data-floors"));
  var cl = function (x, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x)); }, lerp = function (a, b, u) { return a + (b - a) * u; }, sm = function (x) { x = cl(x); return x * x * (3 - 2 * x); };
  var LAT = 0.03; // obraz pojawia się ok. 30 ms po policzeniu klatki, o tyle później gracz widzi zamknięty okrąg
  var api = null, I = null, S = null, seen = false, LS = {get: function (k) { try { return localStorage.getItem("mbgra." + k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem("mbgra." + k, v); } catch (e) {} }};
  seen = !!LS.get("seen");

  /* — zagrania: gest (g), znak na ekranie (sh) i podpisy (h: co zrobić palcem). Każdy gest ma inny znak: łuk = dotknij, strzałki w bok = zwód, strzałka na parkiecie
     do kolegi = podanie, łuk z kropek do obręczy = alley-oop, szewrony na parkiecie = bieg w tę stronę —
     RULE: dwa rodzaje poziomów (kontra i trójka z kozła): kolejne zagrania, kamery, tempo i dźwięki. slow: tyle pierwszych zagrań ma zwykłe zwolnienie, ostatnie mocniejsze */
  var RULE = {
    kontra: {slow: 5, wy: 0.40, word: "Wsad!", end: 1.75, log: "Wsady", acts: [
      {k: "steal", g: "tap", nm: "Przechwyt", who: "S", bad: "Podanie przeszło"},
      {k: "pass", g: "go", sh: "pass", nm: "Podanie", h: "przesuń do kolegi", who: "S", to: "Pf", bad: "Piłka w aucie"},
      {k: "drb", z: 0, g: "", nm: "Zwód", who: "P", bad: "Strata w koźle"},
      {k: "drb", z: 1, g: "", nm: "Zwód", who: "P", bad: "Strata w koźle"},
      {k: "lob", g: "go", sh: "lob", nm: "Alley-oop", h: "przesuń łukiem do kosza", who: "P", to: "rim", bad: "Za mocno, nad tablicą"},
      {k: "jump", g: "tap", sh: "jump", nm: "Wyskok", who: "S", bad: "Nikt nie wyskoczył"},
      {k: "dunk", g: "rel", nm: "Wsad", who: "S", bad: "Piłka od obręczy"}],
      te: function () { return {steal: I.tSt - 0.05, pass: I.tThrow, lob: I.tP, jump: I.tJ, dunk: I.tR}; }, from: function () { return I.t0 - 1.75; }, menu: function (u) { return I.tR - 0.045 + 0.028 * u; },
      view: function (t, c, R) { return c === 0 || t < I.tSt + 0.14 ? "os" : c === 1 || t < I.tO + 0.06 ? "out" : c < 4 || t < R.mv[1].te + 0.30 ? "drb" : c === 4 ? "chase" : "rim"; },
      soft: function (a, b) { return a === "drb" && b === "chase" && !S.R.mv[1].cut; }, dribble: function (t) { return t < I.tP; },
      win: function (t) { return t < I.mk + 0.02 ? (S.bw ? 0.20 : 0.42) : lerp(0.42, 1, sm((t - I.mk - 0.12) / 0.3)); }},
    blok: {slow: 5, wy: 0.40, word: "Wsad!", end: 1.75, log: "Wsady", acts: [
      {k: "block", g: "tap", sh: "jump", nm: "Blok", who: "S", bad: "Trójka wpadła"},
      {k: "run", g: "go", sh: "run", nm: "Kontra", h: "przesuń w górę", who: "S", bad: "Nie ruszył do kontry"},
      {k: "drb", z: 0, g: "", nm: "Zwód", who: "P", bad: "Strata w koźle"},
      {k: "drb", z: 1, g: "", nm: "Zwód", who: "P", bad: "Strata w koźle"},
      {k: "feed", g: "go", sh: "pass", nm: "Podanie", h: "przesuń do kolegi", who: "P", from: "Pf", to: "Sf", bad: "Piłka w aucie"},
      {k: "jump", g: "tap", sh: "jump", nm: "Wyskok", who: "S", bad: "Piłka uciekła"},
      {k: "dunk", g: "rel", nm: "Wsad", who: "S", bad: "Piłka od obręczy"}],
      te: function () { return {block: I.tSt - 0.02, run: I.run, feed: I.tP, jump: I.tJ, dunk: I.tR}; }, from: function () { return I.t0; }, menu: function (u) { return I.tR - 0.045 + 0.028 * u; },
      view: function (t, c, R) { return c === 0 || t < I.tSt + 0.27 ? "blk" : c === 1 || t < I.run + 0.30 ? "go" : c < 4 || t < R.mv[1].te + 0.30 ? "drb" : c === 4 || t < I.tC - 0.10 ? "feed" : "rim"; },
      soft: function (a, b) { return a === "drb" && b === "feed"; }, dribble: function (t) { return t > 0.4 && t < I.tP; },
      win: function (t) { return RULE.kontra.win(t); }},
    trojka: {slow: 4, wy: 0.66, word: "Trójka!", end: 2.5, log: "Rzuty", acts: [
      {k: "reb", g: "tap", nm: "Zbiórka", who: "S", bad: "Nie złapał piłki"},
      {k: "out", g: "go", sh: "run", nm: "Za łuk", h: "przesuń w dół", who: "S", bad: "Piłka wybita"},
      {k: "drb", z: 0, g: "", nm: "Zwód", who: "S", bad: "Strata w koźle"},
      {k: "drb", z: 1, g: "", nm: "Zwód", who: "S", bad: "Strata w koźle"},
      {k: "jump", g: "tap", sh: "jump", nm: "Wyskok", who: "S", bad: "Nie zdążył rzucić"},
      {k: "shot", g: "rel", nm: "Rzut", who: "S", bad: "Pudło", hang: true}], // hang: wynik widać dopiero, gdy piłka doleci do obręczy
      te: function () { return I.te; }, from: function () { return I.t0 + 0.03; }, menu: function (u) { return I.tR + 0.03 + 0.05 * u; },
      view: function (t, c, R, hit) { return t < I.cut ? "reb" : c < 4 || t < R.mv[1].te + 0.34 ? "iso" : t < (hit || S.tgt || I.mk) - 0.42 ? "shot" : hit || t < I.mk + 0.50 ? "net" : "cel"; },
      soft: function () { return false; }, dribble: function (t) { return t > 0.3 && t < I.tR; },
      win: function (t) { return t < I.mk - 0.14 ? lerp(0.40, S.bw ? 0.80 : 0.95, sm((t - I.tR) / 0.30)) : t < I.mk + 0.08 ? (S.tgt ? 0.62 : 0.38) : lerp(0.38, 1, sm((t - I.mk - 0.08) / 0.35)); }}};
  var LVL = JSON.parse(G.getAttribute("data-l")), cur = 0, RL = null; // poziomy ze strony (nazwa, opis, rodzaj), wybrany poziom i jego zasady
  var GEST = {tap: "dotknij", left: "przesuń w lewo", right: "przesuń w prawo", hold: "dotknij i trzymaj", rel: "puść w zielonym polu", rel0: "dotknij w zielonym polu"};
  var GR = {p: {t: "Idealnie", c: "p", v: 100}, g: {t: "Dobrze", c: "g", v: 70}, o: {t: "Na styk", c: "o", v: 40}};

  /* zwody na rundę: strony losowe, w jednej rundzie dwa różne zagrania; drugi raz w tę samą stronę piłka zostaje w tej samej ręce (in and out) */
  var lastK = "";
  function moves(n) {
    if (window.__mvf) return window.__mvf[(n - 1) % window.__mvf.length]; // testy: wybrane zwody
    var L = ["cross", "behind", "legs", "cross2", "spin"].filter(function (k) { return k !== lastK; }), a = L[Math.floor(Math.random() * L.length)], s1 = Math.random() < 0.5 ? -1 : 1, same = n > 1 && Math.random() < 0.3, M = ["behind", "legs", "cross"].filter(function (k) { return k !== a && !(a === "cross2" && k === "cross"); });
    lastK = a; return {s: [s1, same ? s1 : -s1], k: [a, same ? "inout" : M[Math.floor(Math.random() * M.length)]]};
  }

  /* — runda: im dalej, tym mniej zwolnienia i węższe okna — */
  function round(n, first, mv) {
    var f = cl((n - 1) / 7), R = {n: n, mv: mv, slow: lerp(0.34, 0.7, f), fin: lerp(0.31, 0.5, f), A: lerp(1.2, 0.72, f), Az: lerp(0.95, 0.6, f), W: {p: lerp(0.075, 0.045, f), g: lerp(0.15, 0.09, f), o: lerp(0.26, 0.15, f)}};
    if (first) { R.slow = 0.27; R.fin = 0.26; R.A = 1.45; R.Az = 1.2; R.W = {p: 0.085, g: 0.18, o: 0.32}; }
    var te = RL.te(), T0 = RL.from(), T1 = I.mk + 2.8;
    R.t0 = T0; R.t1 = T1; R.Q = RL.acts.map(function (a, i) { var z = a.z != null, A = z ? R.Az : R.A, s = i < RL.slow ? R.slow : R.fin, t = z ? mv[a.z].te : te[a.k]; return {i: i, k: a.k, z: a.z, a: a, nm: a.nm, g: z ? (mv[a.z].s < 0 ? "left" : "right") : a.g, te: t, s: s, A0: A, a0: t - (A + R.W.o + 0.05) * s, tl: z ? 0.42 : 0.10, res: null, err: null, bad: null}; });
    R.rate = function (t) { var r = 1; for (var i = 0; i < R.Q.length; i++) { var q = R.Q[i], k = t < q.a0 ? sm(1 - (q.a0 - t) / 0.14) : t <= q.te ? 1 : 1 - sm((t - q.te) / q.tl); if (k > 0) r = Math.min(r, lerp(1, q.s, k)); } return r; };
    // tablica: czas akcji → czas gracza (sekundy przy zwykłym przebiegu)
    var h = 1 / 240, N = Math.ceil((T1 - T0) / h) + 2, C = new Float32Array(N); for (var i = 1; i < N; i++) C[i] = C[i - 1] + h / R.rate(T0 + (i - 0.5) * h);
    R.T = function (t) { var x = cl((t - T0) / h, 0, N - 1.001), j = Math.floor(x); return C[j] + (C[j + 1] - C[j]) * (x - j); };
    R.Q.forEach(function (q, i) { q.Te = R.T(q.te); q.Tq = q.Te - R.W.o - 0.02; q.A = Math.min(q.A0, i ? q.Tq - R.Q[i - 1].Te - 0.02 : 9); });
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
      steal: function () { hiss(0.07, 1.9, 1500, 0.7); tone(320, 0.08, 0.4, "triangle", 130); }, pass: function () { hiss(0.24, 1.3, 700, 1.2, 1900); }, drb: function () { hiss(0.13, 1.1, 620, 0.9, 1500); tone(1480, 0.075, 0.085, "sawtooth", 2150, 0.02); tone(1900, 0.06, 0.06, "sawtooth", 2600, 0.10); }, jump: function () { hiss(0.34, 1.0, 420, 1.1, 1700); tone(260, 0.10, 0.3, "triangle", 120); },
      dunk: function () { [392, 811, 1274, 1890, 2510].forEach(function (f, i) { tone(f, 0.5 - i * 0.07, 0.20 / (i + 1), "sine", f * 0.985); }); tone(96, 0.3, 0.9, "sine", 38); tone(290, 0.16, 0.55, "triangle", 84); hiss(0.10, 1.4, 1100, 0.6); hiss(0.34, 1.5, 4200, 0.8, 2400, 0.05); },
      shot: function () { hiss(0.16, 0.8, 900, 1.0, 2100); tone(420, 0.06, 0.14, "triangle", 300); },
      net: function () { hiss(0.42, 1.9, 3400, 0.9, 1500); hiss(0.16, 1.2, 900, 0.7); tone(118, 0.24, 0.7, "sine", 46); }, rim: function (v) { [420, 866, 1395, 2080].forEach(function (f, i) { tone(f, 0.32 - i * 0.05, v * 0.24 / (i + 1), "sine"); }); }, board: function (v) { tone(150, 0.14, 0.6 * v, "sine", 95); hiss(0.05, 0.4 * v, 700, 0.8); },
      whistle: function () { for (var i = 0; i < 2; i++) { tone(2790 + i * 130, 0.42, 0.085, "square", null, 0); } hiss(0.4, 0.05, 3000, 6); }, miss: function () { tone(196, 0.4, 0.22, "sawtooth", 98); }, step: function () { tone(330, 0.04, 0.15, "square"); }, ui: function () { tone(660, 0.07, 0.14, "triangle"); }
    }; return api_;
  })();
  /* wibracja: Android wprost, iPhone (od iOS 17.4) przez systemowy przełącznik; gdzie nie działa, nic się nie dzieje */
  var bz = false;
  function buzz(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } else if (Object.keys(P).length) bz = true; else buzzI(); } // iPhone: dopiero po oderwaniu palca, żeby nic nie przerwało trzymania
  function buzzI() { bz = false; try { var l = document.createElement("label"), i = document.createElement("input"); l.setAttribute("aria-hidden", "true"); l.style.display = "none"; i.type = "checkbox"; i.setAttribute("switch", ""); l.appendChild(i); document.head.appendChild(l); l.click(); document.head.removeChild(l); } catch (e) {} }

  /* — wskaźnik rzutu: łuk obok zawodnika. Biel cofa się od dołu do góry; zielone pole na górze to idealny moment (w prawdziwej skali czasu).
     Po idealnym zagraniu cały łuk jest zielony, po gorszym zostaje tam, gdzie gracz go zatrzymał, więc widać, o ile za wcześnie — */
  var mtr = $("mtr"), mW = $("mw"), mT = $("mt"), mG = $("mg"), mP = $("mp"), chev = $("chev"), capt = $("capt"), rN = $("rn"), rH = $("rh"), word = $("word"), MX = 0, MY = 0, MS = 1, MH = 176;
  function band(a, b) { // część łuku od a do b (0 dół, 1 góra); kształt: dwa okręgi, u góry szerszy
    if (b - a < 0.004) return ""; var n = Math.max(2, Math.ceil((b - a) * 22)), o = "", r = "", H = MH, D = Math.PI / 180; for (var i = 0; i <= n; i++) { var u = a + (b - a) * i / n, A = (-17.3 + 49.7 * u) * D, B = (-12.5 + 50.4 * u) * D;
      o += (i ? "L" : "M") + ((-0.867 + 1.199 * Math.cos(A)) * H).toFixed(1) + " " + ((0.642 - 1.199 * Math.sin(A)) * H).toFixed(1); r = "L" + ((-0.874 + 1.0945 * Math.cos(B)) * H).toFixed(1) + " " + ((0.763 - 1.0945 * Math.sin(B)) * H).toFixed(1) + r; }
    return o + r + "Z"; }
  function hint(g, pop) { rH.textContent = GEST[g] || g; if (pop) { capt.classList.remove("pop"); void capt.offsetWidth; capt.classList.add("pop"); } }
  function show(q) {
    var z = q.z != null; q.shown = true; rN.textContent = q.nm; hint(q.a.h || (q.k === "jump" ? "hold" : q.g === "rel" ? (S.hold != null ? "rel" : "rel0") : q.g)); capt.className = "on"; mark("");
    q.gz = 1 - 2 * S.R.W.p / (q.A + S.R.W.p); MH = 0; MX = 0; mark("on", q);
  }
  function mk(q) { return q.z != null ? chev : q.a.sh ? pth : mtr; } // element ze znakiem dla danego zagrania
  function mark(c, q) { if (!q) [mtr, chev, pth].forEach(function (e) { e.setAttribute("class", c); }); else mk(q).setAttribute("class", c + (q.a.sh ? " " + q.a.sh : q.g === "left" ? " l" : "")); }
  function fade(e) { var c = e.getAttribute("class") || ""; if (/^(on|hit)/.test(c)) e.setAttribute("class", c.replace(/^(on hit|on|hit)/, "out")); } // znak gaśnie
  function level(q, x) { q.lv = x; if (!q.a.sh) mW.setAttribute("d", band(cl(1 - x), 1)); }
  /* — podanie: strzałka na parkiecie od podającego do kolegi; alley-oop: łuk z kropek do obręczy, czyli prawdziwy tor lotu piłki z silnika. Światło biegnie do celu;
     gdy wejdzie w zielone pole na końcu, trzeba przesunąć palcem w tę samą stronę — */
  var pth = $("pth"), pR = $("pr"), pT = $("pt"), pW = $("pw"), pG = $("pg");
  function road(q) { // punkty toru na ekranie i długość liczona po ekranie, więc światło biegnie równo
    var L = q.a.sh === "pass" ? api.game.lane(q.a.from || "Sf", q.a.to, 2.2, 2.3, 0.62, 22) : q.a.sh === "run" ? api.game.lane("Sf", I.out, RL === RULE.blok ? 2.6 : 1.5, 0, 1.25, 22) : api.game.path(q.te, 26); if (!L) return false; var d = [0], i; for (i = 1; i < L.length; i++) d.push(d[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); q.L = L; q.D = d; q.len = d[d.length - 1];
    if (q.a.sh === "lob") { var bow = Math.min(58, G.clientWidth * 0.13) * (L[L.length - 1][0] > G.clientWidth * 0.5 ? -1 : 1); for (i = 0; i < L.length; i++) { var u = d[i] / q.len; L[i][0] += bow * 4 * u * (1 - u); } } // zza pleców lot widać prawie pionowo, więc znak wygina się w bok
    var a = at(q, 0), b = at(q, 1); q.dir = Math.atan2(b[1] - a[1], b[0] - a[0]); return q.len > 24; }
  function at(q, u) { // punkt toru w ułamku długości
    var x = cl(u) * q.len, i = 1, L = q.L, D = q.D; while (i < L.length - 1 && D[i] < x) i++; var k = (x - D[i - 1]) / (D[i] - D[i - 1] || 1); return L[i - 1].map(function (v, j) { return lerp(v, L[i][j], k); }); }
  var pt = function (x, y) { return x.toFixed(1) + " " + y.toFixed(1); };
  function strip(q, a, b) { if (b - a < 0.004) return ""; var n = Math.max(2, Math.ceil((b - a) * 16)), o = "", r = ""; for (var i = 0; i <= n; i++) { var p = at(q, a + (b - a) * i / n); o += (i ? "L" : "M") + pt(p[2], p[3]); r = "L" + pt(p[4], p[5]) + r; } return o + r + "Z"; }
  function dot(x, y, r) { return "M" + (x - r).toFixed(1) + " " + y.toFixed(1) + "a" + r.toFixed(1) + " " + r.toFixed(1) + " 0 1 0 " + (2 * r).toFixed(1) + " 0a" + r.toFixed(1) + " " + r.toFixed(1) + " 0 1 0 " + (-2 * r).toFixed(1) + " 0Z"; }
  /* — wyskok: słupek stopni przy zawodniku zapala się od parkietu w górę, na szczycie zielony grot; stoi pionowo i jest prosty, żeby nie mylił się z łukiem rzutu — */
  function lift(q) {
    var w = G.clientWidth, h = G.clientHeight, p = api.game.at(q.a.who), e = api.game.at(q.a.who + "h"), k = cl((p[1] - e[1]) / 1.55, 18, 90), H = cl(h * 0.25, 120, 230), b = H * 0.21, m = b + 14, i;
    if (!q.sd) q.sd = w - p[0] - k * 1.7 > 2 * b + 26 || w - p[0] > p[0] ? 1 : -1; // po stronie, gdzie jest więcej miejsca
    var x = cl(p[0] + q.sd * (k * (q.k === "block" ? 3.6 : 1.6) + b), m, w - m), y = cl(p[1] + k * 2.2, h * 0.36 + 0.3 * H, h * 0.75); q.x = q.x == null ? x : q.x + (x - q.x) * 0.25; q.y = q.y == null ? y : q.y + (y - q.y) * 0.25;
    var lit = (1 - cl(q.lv == null ? 1 : q.lv)) / q.gz, N = 5, hh = H * 0.30, st = (H - hh) / N, bar = st * 0.62, T = "", W = "", X = q.x, Y = q.y;
    for (i = 0; i < N; i++) { var a = b * 0.66, y1 = Y - i * st, d = "M" + pt(X - a, y1) + "H" + (X + a).toFixed(1) + "V" + (y1 - bar).toFixed(1) + "H" + (X - a).toFixed(1) + "Z"; if (q.res || (i + 0.5) / N <= lit) W += d; else T += d; }
    var g = Y - N * st; pR.setAttribute("d", ""); pT.setAttribute("d", T); pW.setAttribute("d", W); pG.setAttribute("d", "M" + pt(X - b, g) + "L" + pt(X, g - hh) + "L" + pt(X + b, g) + "Z"); q.L = [[X, Y]]; q.top = Y - H;
  }
  function path(q) { // rysuje tor w bieżącej klatce
    if (q.a.sh === "jump") return lift(q);
    if (!road(q)) return; var lit = 1 - cl(q.lv == null ? 1 : q.lv), rg = q.a.to && api.game.ring(q.a.to, q.a.to === "rim" ? 1.5 : 1.9, 28), T = "", W = "", Gd = "", hit = !!q.res;
    pR.setAttribute("d", rg ? "M" + rg.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + "Z" : "");
    if (q.a.sh === "lob") { var n = Math.max(7, Math.min(13, Math.round(q.len / 25))), gz = Math.min(q.gz, 1 - 0.7 / n); for (var i = 0; i < n; i++) { var u = (i + 0.75) / (n - 0.1), p = at(q, u), c = dot(p[0], p[1], cl(p[2] * 0.21, 5.4, 11)); if (u >= gz - 1e-3) Gd += c; else if (u <= lit || hit) W += c; else T += c; } }
    else if (q.a.sh === "run") { var N = 4, d = 0.56 / N, k0 = 0.40 / N; for (var j = 0; j < N; j++) { var a = j / N, P1 = at(q, a), P2 = at(q, a + d), P3 = at(q, a + k0), P4 = at(q, a + k0 + d), v = "M" + pt(P1[2], P1[3]) + "L" + pt(P2[0], P2[1]) + "L" + pt(P1[4], P1[5]) + "L" + pt(P3[4], P3[5]) + "L" + pt(P4[0], P4[1]) + "L" + pt(P3[2], P3[3]) + "Z"; if (j === N - 1) Gd += v; else if (hit || (j + 0.6) / N <= lit) W += v; else T += v; } } // szewrony na parkiecie: bieg w tę stronę
    else { var h = cl(46 / q.len, 0.2, 0.42), g0 = 1 - h, b = at(q, g0), e = at(q, 1), k = 2.1; // grot: szerszy od pasa, zawsze zielony
      T = strip(q, 0, g0); W = strip(q, 0, hit ? g0 : Math.min(g0, lit * g0 / q.gz)); Gd = "M" + pt(b[0] + (b[2] - b[0]) * k, b[1] + (b[3] - b[1]) * k) + "L" + pt(e[0], e[1]) + "L" + pt(b[0] + (b[4] - b[0]) * k, b[1] + (b[5] - b[1]) * k) + "Z"; }
    pT.setAttribute("d", T); pW.setAttribute("d", W); pG.setAttribute("d", Gd); }
  function place(q, snap) {
    var w = G.clientWidth, h = G.clientHeight, p = api.game.at(q.a.who), e = api.game.at(q.a.who + "h"), k = Math.max(18, Math.min(90, (p[1] - e[1]) / 1.55)); // k: pikseli na stopę
    if (q.a.sh) { path(q); return; }
    if (q.z != null) { var sd = q.g === "left" ? -1 : 1, x = cl(p[0] + sd * (k * 1.5 + 54), 92, w - 92), y = cl(p[1] - k * 0.1, h * 0.3, h * 0.66); if (!CX || snap) { CX = x; CY = y; } else { CX += (x - CX) * 0.3; CY += (y - CY) * 0.3; } chev.style.transform = "translate3d(" + CX.toFixed(1) + "px," + CY.toFixed(1) + "px,0)"; return; }
    var H = Math.max(128, Math.min(200, h * 0.215)); if (Math.abs(H - MH) > 1) { MH = H; mT.setAttribute("d", band(0, 1)); mP.setAttribute("d", band(0, 1)); mG.setAttribute("d", band(q.gz, 1)); } var W = 0.33 * H; // wielkość łuku zależy od ekranu
    if (!MX || snap) { var free = w - (p[0] + k * 1.7); MS = q.k !== "steal" && (free > W + 22 || free > p[0] - k * 1.7) ? 1 : -1; } // przy przechwycie z lewej, żeby nie zasłonić piłki
    var mx = MS > 0 ? cl(p[0] + k * 1.55, w * 0.5, w - W - 16) : cl(p[0] - k * (q.k === "steal" ? 4 : 1.55), W + 18, w * 0.5), my = cl(e[1] - H * 0.62, Math.max(104, h * 0.13), h * 0.62); if (!MX || snap) { MX = mx; MY = my; } else { MX += (mx - MX) * 0.2; MY += (my - MY) * 0.2; }
    mtr.style.transform = "translate3d(" + MX.toFixed(1) + "px," + MY.toFixed(1) + "px,0)" + (MS < 0 ? " scaleX(-1)" : "");
  }
  var CX = 0, CY = 0;
  function say(t, c, sub) { word.innerHTML = ""; var b = document.createElement("b"); b.textContent = t; word.appendChild(b); if (sub) { var s = document.createElement("span"); s.textContent = sub; word.appendChild(s); } word.className = ""; void word.offsetWidth; word.className = "on " + c; }
  function near(c, q, t) { var w = G.clientWidth, h = G.clientHeight, m = Math.min(w / 2, Math.max(112, (t || "").length * 9.9 + 16)); word.classList.toggle("mid", !!c); if (c) word.style.transform = "translate3d(" + (w / 2).toFixed(0) + "px," + (h * (c === 2 ? RL.wy : 0.40)).toFixed(0) + "px,0)"; else if (q.z != null) word.style.transform = "translate3d(" + cl(CX, m, w - m).toFixed(0) + "px," + (CY - 74).toFixed(0) + "px,0)"; else if (q.a.sh === "jump") word.style.transform = "translate3d(" + cl(q.x || w / 2, m, w - m).toFixed(0) + "px," + cl((q.top || h * 0.4) - 40, 100, h * 0.6).toFixed(0) + "px,0)"; else if (q.a.sh) { var o = q.L ? at(q, 0.5) : [w / 2, h * 0.4], l = q.a.sh === "lob", r = q.a.sh === "run"; word.style.transform = "translate3d(" + cl(l ? o[0] - 150 : r ? w / 2 : o[0], m, w - m).toFixed(0) + "px," + (l ? h * 0.36 : r ? h * 0.30 : cl(o[1] - 150, 150, h * 0.6)).toFixed(0) + "px,0)"; } else word.style.transform = "translate3d(" + cl(MX + MS * MH * 0.16, m, w - m).toFixed(0) + "px," + (MY - 34 > 96 ? MY - 34 : MY + MH + 44).toFixed(0) + "px,0)"; }
  var num = function (x, d) { return x.toFixed(d).replace(".", ","); };

  /* — stan gry — */
  function newGame() { S = {st: "play", pts: 0, shown: 0, lives: 3, R: null, acc: [], perf: 0, clean: 0}; G.setAttribute("data-s", "play"); hud(); begin(1); }
  function begin(n, again) {
    var r = api.game.reset(moves(n)), mv = r.mv; I = r.info; api.game.gray(0); S.R = round(n, n === 1 && !seen, mv); S.late = 0; S.tgt = 0; letgo(); S.gr = 0; S.t = S.R.t0; S.cur = 0; S.kick = 0; S.view = ""; S.cut = true; S.fail = null; S.pend = null; S.ft = 0; S.win = 0; S.sl = false; S.bw = false; S.snap = null; S.fov = 0; S.shk = 0; S.evs = I.hit == null ? [] : [[I.hit, "rim", 11]]; S.by = 9; S.vy = 0; S.st = "play"; S.got = [];
    steps(); mark(""); CX = 0; capt.className = ""; $("runda").textContent = "Runda " + n; near(1); if (again) say("Jeszcze raz", "rd", "runda " + n + ", " + (S.lives === 1 ? "ostatnia próba" : "zostały " + S.lives + " próby")); else say("Runda " + n, "rd", n === 1 ? "" : "mniej czasu, więcej punktów"); $("shade").classList.remove("on"); hud(); Snd.crowd(0.16, 900, 0.4);
  }
  function hud() { $("lives").innerHTML = "<i></i>".repeat(S.lives) + "<i class='x'></i>".repeat(3 - S.lives); $("lives").setAttribute("aria-label", "Zostało prób: " + S.lives); }
  function add(v) { S.pts += v; }
  function steps() { $("steps").innerHTML = S.R.Q.map(function (q, i) { return '<i class="' + (q.res || (S.fail === q || q.bad ? "x" : i === S.cur ? "now" : "")) + '"></i>'; }).join(""); }

  /* ocena gestu: różnica między chwilą dotknięcia a zielonym polem (przy zwodzie: ostatnią strzałką), w sekundach gracza */
  function errOf(q, late) { var r = S.snap ? 1.4 : S.R.rate(S.t); return S.R.T(S.t + (late || 0) * r) - LAT - q.Tq; }
  function cue() { if (!S || S.st !== "play" || S.fail || S.cur >= S.R.Q.length) return null; var q = S.R.Q[S.cur]; return q.shown && !q.res && !q.bad ? q : null; }
  function input(g, late) {
    var q = cue(); if (!q) return; var R = S.R, W = R.W, e = errOf(q, late); if (g === "tap" && q.g !== "tap") return; // samo dotknięcie przy zwodzie i podaniu: nic się nie dzieje, liczy się ruch palca
    if (g === "rel") e = Math.min(e, W.o); var z = q.z != null; if (e < -q.A * (z ? 0.82 : 0.62) && e < -W.o) return; // na samym początku: przypadkowe dotknięcie
    if (g !== q.g) { bad(q, "zły kierunek"); return; } q.err = e; if (g === "rel") log(e);
    // zwód za wcześnie też się udaje, tylko za mniej punktów; liczy się strona
    if (Math.abs(e) > W.o && !(z && e < 0)) { bad(q, "za " + (e < 0 ? "wcześnie" : "późno") + " o " + num(Math.abs(e), 2) + " s"); return; }
    grade(q, Math.abs(e) <= W.p ? "p" : Math.abs(e) <= W.g ? "g" : "o", e < 0 ? "za wcześnie" : "za późno");
  }
  function grade(q, res, why) { // zaliczone zagranie: ocena, punkty, znak i dźwięk
    var z = q.z != null, v = Math.round(GR[res].v * (1 + 0.25 * (S.R.n - 1))), sub = "+" + v + (res === "p" ? "" : ", " + why); q.res = res; S.snap = q.te; S.acc.push(Math.abs(q.err)); S.got.push(res); if (q.g === "rel") letgo();
    add(v); if (res === "p") S.perf++; if (z) api.game.grade(q.z, res); mark((z ? "hit " : "on hit ") + GR[res].c, q); near(0, q, z ? S.R.mv[q.z].nm : sub);
    say(z ? S.R.mv[q.z].nm : GR[res].t, GR[res].c, z ? GR[res].t + " +" + v : sub); Snd.hit(res); buzz(res === "p" ? 18 : 10); if (res === "p") S.shk = 0.09; steps();
  }
  function log(e) { (S.log || (S.log = [])).push(S.how + (e == null ? "" : " " + (e < 0 ? "−" : "+") + num(Math.abs(e), 2))); } // do małego wiersza na końcu: jak skończył się każdy wsad
  function bad(q, why) { q.bad = why; steps(); mark("on badx", q); Snd.miss(); buzz(30); }
  /* palec: dotknięcie, a przy wyskoku także trzymanie. Wsad to puszczenie palca w zielonym polu albo drugie dotknięcie, jak kto woli. Puszczone za wcześnie: nic straconego,
     można dotknąć jeszcze raz. Trzymane do samego końca: piłka też wpada, tylko za mniej punktów (S.hold: który palec trzyma, "x" = telefon sam przerwał dotyk) */
  var fng = $("fng"), REL = 0.045; // REL: ekran zgłasza oderwanie palca później niż dotknięcie
  function letgo() { S.hold = null; fng.className = ""; }
  function grab(id) { S.hold = id; var p = P[id]; if (p) { var b = G.getBoundingClientRect(); fng.style.transform = "translate3d(" + (p.x - b.left).toFixed(0) + "px," + (p.y - b.top).toFixed(0) + "px,0)"; fng.className = "on"; } }
  function press(id, late) {
    var q = cue(); if (!q) return; if (q.g !== "rel") { input("tap", late); if (q.k === "jump" && q.res) grab(id); return; }
    if (errOf(q, late) < -S.R.W.o) { grab(id); hint("rel"); return; } S.how = "dotknięte"; input("rel", late);
  }
  function release(id, late) {
    if (!S || S.hold == null || S.hold !== id) return; letgo(); var q = cue(); if (!q || q.g !== "rel") return;
    var e = errOf(q, late - REL); if (e < -S.R.W.o && (q.k !== "shot" || e < -q.A * 0.45)) { hint("rel0", true); return; } S.how = "puszczone"; input("rel", late - REL); // przy rzucie puszczenie w drugiej połowie, ale przed czasem, to rzut za krótki
  }
  function broken(id) { S.brk = (S.brk || 0) + 1; if (S.hold === id) { S.hold = "x"; fng.className = ""; } } // przerwany dotyk to nie puszczenie palca
  function kept(q) { S.how = "trzymane"; if (q.k === "shot" && S.hold !== "x") { bad(q, "palec za długo na ekranie"); letgo(); return; } q.err = S.R.W.o; grade(q, "o", "palec do końca na ekranie"); } // rzut: za długo trzymana piłka to pudło, wsad i tak wpada

  /* — jedna klatka: silnik pyta, w której chwili i z jakiej kamery rysować — */
  var menuU = 0, menuT = 0;
  function frame(dt, ts) {
    if (!S || S.st === "menu" || S.st === "over") { menuT += dt; if (menuT > 13) { menuT = 0; } menuU = menuT / 13; var c = menuT === 0 || !frame.m; frame.m = true; return {t: RL.menu(menuU), sdt: dt * 0.0022, view: "menu", u: menuU, cut: c}; }
    frame.m = false; var R = S.R, q = R.Q[S.cur], cut = S.cut; S.cut = false; S.ts = ts;
    if (S.pend) { S.evs = api.game.fail(S.pend.k, S.pend.te, S.pend.z, {late: S.pend.late}).slice(); S.pend = null; if (S.late) S.late = api.game.hit; }
    if (S.late && S.late !== true && S.t >= S.late) { S.late = 0; lost(S.fail); }
    var r = S.fail ? (S.late ? lerp(0.45, 1, sm((S.t - S.fail.te) / 0.30)) : S.fail.a.hang ? lerp(0.85, 0.25, sm(S.ft / 1.3)) : lerp(0.62, 0.16, sm(S.ft / 1.5))) : S.win ? RL.win(S.t) : S.snap ? 1.4 : R.rate(S.t), sdt = cut ? 0 : dt * r, t1 = S.t + sdt;
    if (!S.fail && q && t1 >= q.te) { // chwila decyzji
      if (!q.res && q.g === "rel" && S.hold != null) { kept(q); log(); }
      if (q.res) { S.snap = null; done(q); } else { t1 = q.te; S.fail = q; S.ft = 0; S.pend = {k: q.k, te: q.te, z: q.z, late: q.err == null || q.err > 0}; if (q.a.hang) { S.late = true; if (!q.bad) { q.bad = "zabrakło dotknięcia"; mark("on badx", q); Snd.miss(); S.how = "bez dotknięcia"; log(); } Snd.shot(); fade(mtr); capt.className = ""; } else lost(q); }
    }
    sdt = t1 - S.t; S.t = t1; if (S.fail && !S.late) S.ft += dt;
    S.kick = Math.max(0, S.kick - dt * 1.9); S.fov += (7 * S.kick - S.fov) * (1 - Math.exp(-dt * 9)); S.shk *= Math.exp(-dt * 7); // zryw po zwodzie: szerszy kąt i smugi
    if (S.bw || S.gr > 0.001) { var gt = S.bw && S.t < I.mk + 0.01 ? 1 : 0; S.gr = gt ? Math.min(1, S.gr + dt / 0.09) : Math.max(0, S.gr - dt / 0.22); api.game.gray(S.gr); if (!gt && S.gr === 0) S.bw = false; } // idealny wsad: świat bez kolorów, aż piłka przejdzie przez obręcz
    if (!S.fail || S.fail.a.hang) { var v = RL.view(S.t, S.cur, R, S.fail ? api.game.hit || 99 : 0); if (v !== S.view) { if (!RL.soft(S.view, v)) cut = true; S.view = v; } }
    S.jc = cut; var a = ts * 0.06; return {t: S.t, sdt: sdt, view: S.view, cut: cut, fov: S.fov, shake: S.shk > 0.01 ? [Math.sin(a) * S.shk, Math.cos(a * 1.3) * S.shk] : null};
  }
  function done(q) { // zagranie wyszło
    var k = q.k, end = k === "dunk" || k === "shot"; Snd[{lob: "pass", feed: "pass", reb: "steal", block: "steal", out: "drb", run: "jump"}[k] || k](); if (k === "steal" || k === "reb" || k === "block") Snd.crowd(0.30, 1500, 0.15); if (k === "drb" || k === "out") { S.kick = k === "out" ? 0 : q.res === "p" ? 1.25 : 0.9; Snd.crowd(q.res === "p" ? 0.50 : 0.32, q.res === "p" ? 1700 : 1200, 0.12); } if (k === "jump") Snd.crowd(0.34, 1300, 0.2);
    if (!end || q.res !== "p" || k === "shot") fade(mtr); if (q.a.sh) fade(pth); if (q.z == null || q.z === 1) fade(chev); capt.className = ""; S.cur++; steps(); if (!end) return;
    S.win = 1; S.wt = 0; S.bw = q.res === "p"; if (k === "shot") { if (q.res === "o") { S.tgt = I.mk - 0.02; S.evs = [[S.tgt, "rim", 13]]; I.mk = api.game.rattle(); } else if (q.res === "g") S.evs = [[I.mk - 0.03, "rim", 4]]; Snd.crowd(0.20, 520, 0.12); return; } // rzut: hala cichnie, aż piłka doleci
    if (!S.bw) S.shk = 0.5; Snd.crowd(S.bw ? 0.12 : 0.95, S.bw ? 380 : 2600, S.bw ? 0.05 : 0.08); buzz(60);
  }
  function slam() { var fl = $("flash"), sh = !!RL.acts[RL.acts.length - 1].hang; fl.classList.remove("on"); void fl.offsetWidth; fl.classList.add("on"); S.shk = sh ? 0.22 : 0.5; fade(mtr); if (S.bw || sh) { Snd.net(); Snd.crowd(1, 2700, 0.05); } if (sh) buzz(60); }
  function lost(q) { [mtr, chev, pth].forEach(fade); capt.className = ""; if (q.g === "rel" && !q.bad) { S.how = "bez dotknięcia"; log(); } letgo(); S.lives--; hud(); steps(); $("shade").classList.add("on"); var why = q.bad || (q.g === "rel" ? "zabrakło dotknięcia" : "za późno"); near(1); say(q.k === "shot" ? (q.err != null && q.err < 0 ? "Za krótko" : "Za mocno") : q.a.bad, "fl", why); if (!q.bad) { Snd.miss(); buzz(30); } Snd.crowd(0.42, 480, 0.12); setTimeout(function () { Snd.crowd(0.12, 420, 0.8); }, 500); if (q.k === "pass" || q.k === "lob" || q.k === "feed") setTimeout(function () { Snd.whistle(); }, 950); }

  /* — po narysowaniu klatki: znaki na ekranie i dźwięk piłki — */
  var fpsEl = null;
  function after() {
    if (!S || S.st !== "play") return; var R = S.R, q = R.Q[S.cur], T = R.T(S.t);
    if (!S.fail && q) { var x = (q.Tq - T) / q.A; // 1 → 0: moment idealny
      if (!q.shown && x <= 1) { show(q); place(q, true); q.tk = 3; }
      if (q.shown && !q.res && !q.bad) { var W = R.W, hot = Math.abs(x * q.A) <= W.p, k = Math.ceil(x * 3);
        if (q.z == null) { level(q, (q.Tq + W.p - T) / (q.A + W.p)); mk(q).classList.toggle("hot", hot); if (S.hold != null) fng.classList.toggle("hot", hot); } else { chev.style.setProperty("--a", cl(3 * (1 - x) - 0.0).toFixed(3)); chev.style.setProperty("--b", cl(3 * (1 - x) - 1).toFixed(3)); chev.style.setProperty("--d", cl(3 * (1 - x) - 2).toFixed(3)); chev.classList.toggle("hot", Math.abs(x * q.A) <= W.g); }
        if (k < q.tk && k >= 0) { q.tk = k; Snd.tick(k === 0); } }
      if (q.shown) place(q, S.jc); }
    if (S.win === 1 && S.bw && !RL.acts[RL.acts.length - 1].hang) place(R.Q[R.Q.length - 1]); if (S.win === 1 && !S.sl && S.t >= I.mk - 0.01) { S.sl = true; slam(); }
    $("lines").classList.toggle("on", S.fov > 0.4); $("lines").style.opacity = (cl(S.fov / 7) * 0.8).toFixed(3); $("slow").style.opacity = S.fail || S.win ? 0 : cl((1 - R.rate(S.t)) * 1.35).toFixed(3); $("foot").style.opacity = q && q.shown && !S.fail ? 1 : 0;
    // kozioł i odbicia: dźwięk przy parkiecie
    var y = api.game.ball()[1], v = y - S.by; if (!S.fail && S.by < 0.75 && S.vy < 0 && v >= 0 && RL.dribble(S.t)) Snd.bounce(S.snap ? 1 : lerp(0.72, 1, R.rate(S.t))); S.vy = v; S.by = y;
    while (S.evs.length && S.evs[0][0] <= S.t) { var e = S.evs.shift(), vol = cl(e[2] / 16, 0.15, 1); if (e[1] === "floor") Snd.bounce(1); else if (e[1] === "rim") Snd.rim(vol); else Snd.board(vol); }
    // punkty dobiegają do wartości
    if (S.shown !== S.pts) { S.shown += Math.ceil((S.pts - S.shown) * 0.2); $("pts").textContent = S.shown.toLocaleString("pl-PL"); }
    if (S.win) { S.wt = (S.wt || 0) + 1 / 60; if (S.t > I.mk + 0.35 && S.win === 1) { S.win = 2; finish(); } if (S.t > I.mk + RL.end) { S.win = 0; begin(R.n + 1); } }
    if (S.fail && S.ft > 2.1) { if (S.lives > 0) { begin(R.n, true); } else over(); }
  }
  function finish() { // runda zaliczona
    var all = S.got.every(function (g) { return g === "p"; }), b = all ? 250 : 0; if (b) add(b); S.clean++; if (all) S.flaw0 = true; seen = true; LS.set("seen", "1"); near(2); say(all ? "Bezbłędnie" : RL.word, "ok", all ? "premia +250" : "runda " + S.R.n + " zaliczona"); }
  function over() {
    api.game.reset(); api.game.gray(0); frame.m = false; S.st = "over"; G.setAttribute("data-s", "over"); mark(""); capt.className = ""; word.className = ""; $("shade").classList.remove("on"); $("slow").style.opacity = $("lines").style.opacity = $("foot").style.opacity = 0; Snd.crowd(0.08, 600, 0.6);
    var P0 = prog(cur), best = P0.b, rec = S.pts > best; if (rec) best = S.pts; save(cur, best, Math.max(P0.r, S.clean), P0.z || S.flaw0); $("gl").innerHTML = won(prog(cur)).map(function (w, i) { return "<span" + (w ? " class='w'" : "") + "><u" + (w ? " class='w'" : "") + "></u>" + ["zaliczona runda", "trzy rundy w jednej grze", "runda bezbłędna"][i] + "</span>"; }).join(""); var ms = S.acc.length ? Math.round(1000 * S.acc.reduce(function (a, b) { return a + b; }, 0) / S.acc.length) : null, st = api.game.stats();
    $("op").textContent = S.pts.toLocaleString("pl-PL"); $("or").textContent = rec ? "Nowy rekord" : "Rekord " + best.toLocaleString("pl-PL"); $("or").className = rec ? "rec" : "";
    $("oa").textContent = S.clean; $("ob").textContent = S.perf; $("oc").textContent = ms == null ? "–" : ms + " ms"; $("fps").textContent = (st.avg ? Math.round(st.avg) + " kl./s, najmniej " + Math.round(st.lo) + ", ostrość " + num(st.pr, 2) + ", jakość " + st.q : "") + (S.log ? ". " + RL.log + ": " + S.log.slice(-4).join(", ") : "") + (S.brk ? ". Przerwane dotyki: " + S.brk : "");
  }
  /* — poziomy: rekord, najdalsza runda i runda bez pomyłki zapisane w tej przeglądarce — */
  function prog(n) { var o = null; try { o = JSON.parse(LS.get("lv." + LVL[n].id) || "null"); } catch (e) {} if (!o) o = {b: n === 0 ? +LS.get("best") || 0 : 0, r: 0, z: 0}; return o; } // „best”: rekord sprzed poziomów, z akcji Flagga
  function won(p) { return [p.r > 0, p.r > 2, !!p.z]; } // trzy piłki do zdobycia na każdym poziomie
  function save(n, b, r, z) { LS.set("lv." + LVL[n].id, JSON.stringify({b: b, r: r, z: z ? 1 : 0})); }
  function menu() { api.game.reset(); I = api.game.info; S = {st: "menu"}; G.setAttribute("data-s", "menu"); levels(); }
  function levels() {
    var L = LVL[cur]; $("lt").textContent = L.t; $("ls").textContent = L.s; $("ll").textContent = L.lead; $("nt").innerHTML = L.note; var o = $("lvs"); o.innerHTML = "";
    LVL.forEach(function (q, n) { var p = prog(n), b = document.createElement("button"); b.type = "button"; b.className = n === cur ? "on" : ""; b.setAttribute("aria-pressed", String(n === cur));
      b.innerHTML = "<i>" + (n + 1) + "</i><b></b><span></span><em>" + won(p).map(function (w) { return "<u" + (w ? " class='w'" : "") + "></u>"; }).join("") + "</em>"; b.querySelector("b").textContent = q.t; b.querySelector("span").textContent = p.b ? "rekord " + p.b.toLocaleString("pl-PL") : "nowy"; b.onclick = function () { pick(n); }; o.appendChild(b); });
    var c = o.children[cur]; o.scrollLeft = c.offsetLeft - o.offsetLeft - (o.clientWidth - c.offsetWidth) / 2; // wybrany poziom w kadrze
  }
  function pick(n) { // zmiana poziomu: nowa hala buduje się pod planszą ładowania
    if (n === cur || pick.on) return; pick.on = true; Snd.start(); Snd.ui(); $("load").querySelector("p").textContent = "Buduję halę: " + LVL[n].s.split(",")[0].split(" w ")[1] + "…"; G.setAttribute("data-s", "load");
    setTimeout(function () { api.game.setLevel(n).then(function () { cur = n; RL = RULE[LVL[n].plan]; LS.set("lvl", n); frame.m = false; I = api.game.info; S = {st: "menu"}; levels(); requestAnimationFrame(function () { requestAnimationFrame(function () { pick.on = false; menu(); }); }); }, function (e) { pick.on = false; err("Nie udało się wczytać poziomu. Odśwież stronę. (" + String(e && e.message || e) + ")"); }); }, 60);
  }

  /* — dotyk i klawiatura — */
  var P = {};
  function lateOf(e) { var n = performance.now(), t = e && e.timeStamp > 0 && Math.abs(e.timeStamp - n) < 400 ? e.timeStamp : n; return S && S.ts ? cl((t - S.ts) / 1000, -0.05, 0.12) : 0; }
  var trail = $("trail");
  function down(id, x, y, e) { Snd.start(); P[id] = {x: x, y: y}; if (S && S.st === "play") press(id, lateOf(e)); }
  function move(id, x, y, e) {
    var p = P[id]; if (!p || S && S.hold === id) return; var dx = x - p.x, dy = y - p.y, L = Math.hypot(dx, dy); if (L < 22) return;
    if (S && S.st === "play") { var b = G.getBoundingClientRect(); trail.style.transform = "translate(" + (p.x - b.left).toFixed(0) + "px," + (p.y - b.top).toFixed(0) + "px) rotate(" + Math.atan2(dy, dx).toFixed(3) + "rad) scaleX(" + (L / 100).toFixed(3) + ")"; trail.className = "on"; }
    if (p.u) return; p.u = true; swipe(dx, dy, lateOf(e) - 0.03);
  }
  function swipe(dx, dy, late) { // przy podaniu liczy się kierunek linii na ekranie (z dużym zapasem) albo po prostu ruch w górę
    var q = cue(), g = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"); if (q && q.g === "go") { var a = Math.atan2(dy, dx), u = q.a.sh === "run" ? 1.57 : -1.57, d = Math.min(turn(a, q.dir == null ? u : q.dir), turn(a, u)); g = d < 1.25 ? "go" : g; } input(g, late); }
  function turn(a, b) { var d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; }
  function up(id, e, cut) { if (!P[id]) return; delete P[id]; trail.className = ""; if (S && S.st === "play") { if (cut) broken(id); else { Snd.start(); release(id, lateOf(e)); } } if (bz && !cut) buzzI(); }
  /* telefon: zdarzenia touch*. preventDefault przy dotknięciu wyłącza gesty Safari (lupa, przytrzymanie, powiększanie), które potrafią przerwać dotyk w trakcie trzymania */
  var TCH = "ontouchstart" in window, free = function (e) { return e.target.closest && e.target.closest("button,a,.sheet"); };
  if (TCH) {
    var each = function (e, f) { for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i]; f("t" + t.identifier, t.clientX, t.clientY); } };
    G.addEventListener("touchstart", function (e) { if (free(e)) return; e.preventDefault(); each(e, function (i, x, y) { down(i, x, y, e); }); }, {passive: false});
    G.addEventListener("touchmove", function (e) { if (e.target.closest && e.target.closest(".sheet,.lvs")) return; e.preventDefault(); each(e, function (i, x, y) { move(i, x, y, e); }); }, {passive: false});
    addEventListener("touchend", function (e) { each(e, function (i) { up(i, e); }); }); addEventListener("touchcancel", function (e) { each(e, function (i) { up(i, e, true); }); });
  }
  var ptr = function (f) { return function (e) { if (TCH && e.pointerType === "touch") return; f(e); }; }; // mysz i rysik
  G.addEventListener("pointerdown", ptr(function (e) { if (free(e)) return; e.preventDefault(); down("p" + e.pointerId, e.clientX, e.clientY, e); }), {passive: false});
  G.addEventListener("pointermove", ptr(function (e) { move("p" + e.pointerId, e.clientX, e.clientY, e); }), {passive: true});
  addEventListener("pointerup", ptr(function (e) { up("p" + e.pointerId, e); })); addEventListener("pointercancel", ptr(function (e) { up("p" + e.pointerId, e, true); }));
  ["gesturestart", "dblclick", "contextmenu"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }); });
  addEventListener("keydown", function (e) { if (e.repeat) return; var g = {" ": "tap", Enter: "tap", ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right"}[e.key]; if (!g || !S || S.st !== "play") return; e.preventDefault(); Snd.start(); if (g === "tap") press("k", lateOf(e)); else { var q = cue(); input(q && q.g === "go" && g === (q.a.sh === "run" ? "down" : "up") ? "go" : g, lateOf(e)); } });
  addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") release("k", lateOf(e)); });
  var play = function () { Snd.start(); Snd.ui(); buzz(10); api.game.resetStats(); newGame(); };
  $("again").onclick = play; $("go").onclick = function () { if (seen || sheet.done) return play(); Snd.start(); Snd.ui(); sheet.done = sheet.go = true; $("hx").textContent = "Zaczynamy"; sheet("help")(); }; // pierwszy raz: najpierw krótka instrukcja
  $("mute").onclick = function () { Snd.start(); var v = Snd.toggle(); this.setAttribute("aria-pressed", String(!v)); this.classList.toggle("off", !v); }; $("mute").classList.toggle("off", !Snd.on);
  var sheet = function (id) { return function () { ["note", "help"].forEach(function (k) { $(k).classList.toggle("on", k === id); }); }; };
  $("ib").onclick = sheet("note"); $("hb").onclick = function () { $("hx").textContent = "Zamknij"; sheet("help")(); }; G.querySelectorAll(".sheet .x").forEach(function (b) { b.onclick = function () { sheet("")(); if (sheet.go) { sheet.go = false; play(); } }; }); $("mn").onclick = function () { Snd.ui(); menu(); };
  $("share").onclick = function () { var b = this, u = location.href.split(/[?#]/)[0], t = LVL[cur].t + ": " + S.pts.toLocaleString("pl-PL") + " pkt, zaliczone rundy: " + S.clean + ". Zagraj: "; if (navigator.share) navigator.share({text: t, url: u}).catch(function () {}); else (navigator.clipboard ? navigator.clipboard.writeText(t + u) : Promise.reject()).then(function () { b.textContent = "Skopiowane"; }, function () { prompt("Skopiuj wynik:", t + u); }); setTimeout(function () { b.textContent = "Wyślij wynik"; }, 2500); };
  document.addEventListener("visibilitychange", function () { Snd.sleep(document.hidden); if (document.hidden && S && S.st === "play") { S.away = true; } else if (S && S.away) { S.away = false; if (S.lives > 0) begin(S.R.n, !!S.fail); else over(); } }); // powrót do karty: ta sama runda od początku

  /* — start — */
  function err(m) { $("load").innerHTML = "<p>" + m + "</p>"; }
  function js(u) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = u; s.async = true; s.onload = ok; s.onerror = function () { no(new Error("nie wczytano " + u)); }; document.head.appendChild(s); }); }
  function bg(el) { var u = /url\(["']?([^"')]+)/.exec(getComputedStyle(el).backgroundImage || ""); return u ? u[1] : null; }
  D.games.forEach(function (g) { G.querySelectorAll(".lgs i").forEach(function (el) { var t = el.getAttribute("data-t"), u = bg(el); if (t === g.away) g.la = u; if (t === g.home) g.lh = u; }); });
  cur = Math.min(LVL.length - 1, Math.max(0, +LS.get("lvl") || 0)); if (window.__lvl != null) cur = window.__lvl; RL = RULE[LVL[cur].plan];
  Promise.all([js("silnik.js?v=@@V@@"), js("zawodnik.js?v=@@VM@@")]).then(function () { return window.MB3D2.start(G, D, FL, {game: true, level: cur, floors: FL, onLost: function () { err("Przeglądarka zwolniła pamięć. Odśwież stronę, żeby zagrać dalej."); G.setAttribute("data-s", "load"); }, onError: function (e) { err("Coś poszło nie tak: " + String(e && e.message || e)); G.setAttribute("data-s", "load"); }}); })
    .then(function (a) { if (!a) return err("Ta przeglądarka nie obsługuje grafiki 3D potrzebnej do gry."); api = a; I = api.game.info; menu(); api.game.loop(frame, after); window.__gra = {api: api, get S() { return S; }, input: input, press: press, release: release, info: I, Snd: Snd}; }).catch(function (e) { err("Nie udało się wczytać gry. Odśwież stronę. (" + String(e && e.message || e) + ")"); });
})();
