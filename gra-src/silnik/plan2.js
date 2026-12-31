/* Akcje nocy (28.12): scenariusze, których nie było w animacji asyst. Układ jak plan.js: atak w prawo, stopy.
   — solo: akcja bez asysty w ustawionym ataku: kozioł ze zmianami ręki w miejscu (pojedynek z obrońcą), potem atak:
     wejście pod kosz, rzut z kozła, step-back albo gra tyłem do kosza (obrót / odchylenie),
   — kontra: przechwyt (rywal kozłuje w swojej połowie, nasz zawodnik wybija mu piłkę) albo zbiórka w obronie, potem szybki
     atak przez całe boisko: sam przechwytujący, albo podanie otwierające i podanie do kolegi biegnącego przed piłką.
   PRAWDZIWE (ESPN): kto przechwycił albo zebrał, kto stracił piłkę, kto podał, kto trafił, miejsce i rodzaj rzutu, czas, wynik.
   UMOWNE: miejsce przechwytu, tory i tempo biegu, kozioł i zwody przed rzutem, ustawienie i bieg pozostałych.
   Obrońcy i reszta w kontrze biegną do swoich celów z ograniczoną prędkością i przyspieszeniem (wynik zapisany co 1/30 s),
   więc nikt nie przeskakuje przez boisko. */
import {dtop, RX, RZ, RIM, V, add, sub, mul, len, nrm, prp, lerp, sm, inC, W, Tr, hop, rng, hsh} from "./plan.js";

export const LX = 94 - RX; // kosz rywali (lewy)
const inF = (q) => V(Math.max(1.8, Math.min(92.2, q.x)), Math.max(1.8, Math.min(48.2, q.z)));

/* tor zapisany co dt (wynik symulacji); at(t) jak w Tr */
export function St(t0, dt, pts) { this.t0 = t0; this.dt = dt; this.p = pts; }
St.prototype.at = function (t) {
  const f = (t - this.t0) / this.dt, n = this.p.length;
  if (f <= 0) return this.p[0];
  if (f >= n - 1) return this.p[n - 1];
  const i = Math.floor(f), u = f - i, a = this.p[i], b = this.p[i + 1];
  return V(lerp(a.x, b.x, u), lerp(a.z, b.z, u));
};
/* bieg do celu: tg(t) cel, vmax(t) prędkość maksymalna, przyspieszenie do acc; avoid(t) punkty, od których trzyma 2,6 stopy */
/* o (30.12): v0 prędkość na starcie (rozpęd nie znika), soft: omijanie najwyżej tyle stóp/s i na odległość rad, bez przeskoku w bok */
export const LEAD = 3.4; // tyle sekund przed akcją zawodnicy są już w ruchu (przelot nad halą na początku ujęcia)
export function steer(t0, t1, start, tg, vmax, acc, avoid, o) {
  const dt = 1 / 30, n = Math.max(2, Math.ceil((t1 - t0) / dt) + 1), out = [];
  const oo = o || {}, rad = oo.rad || 2.6; let q = start, v = oo.v0 || V(0, 0);
  for (let k = 0; k < n; k++) {
    const t = t0 + k * dt; out.push(q);
    const g = tg(t), d = sub(g, q), L = len(d), vm = typeof vmax === "function" ? vmax(t) : vmax;
    const want = L > 1e-3 ? mul(d, Math.min(vm, L * 2.4) / L) : V(0, 0);
    let dv = sub(want, v); const dl = len(dv), A = acc * dt;
    if (dl > A) dv = mul(dv, A / dl);
    v = add(v, dv); q = add(q, mul(v, dt));
    if (avoid) for (const a of avoid(t + dt)) { const e = sub(q, a), el = len(e); if (el < rad) q = add(a, mul(el > 1e-3 ? mul(e, 1 / el) : V(0, 1), oo.soft ? Math.min(rad, el + oo.soft(t) * dt) : rad)); }
    q = inF(q);
  }
  return new St(t0, dt, out);
}

/* bieg grupy (reszta zawodników w kontrze): jak steer, ale wszyscy naraz i z odstępem między sobą (sep stóp) */
export function steerAll(t0, t1, starts, tg, vmax, acc, avoid, sep) {
  const dt = 1 / 30, n = Math.max(2, Math.ceil((t1 - t0) / dt) + 1), N = starts.length, out = starts.map(() => []);
  const q = starts.slice(), v = starts.map(() => V(0, 0));
  for (let k = 0; k < n; k++) {
    const t = t0 + k * dt;
    for (let j = 0; j < N; j++) out[j].push(q[j]);
    const G = tg(t);
    for (let j = 0; j < N; j++) {
      const d = sub(G[j] || q[j], q[j]), L = len(d), vm = vmax[j] || 16;
      const want = L > 1e-3 ? mul(d, Math.min(vm, L * 2.4) / L) : V(0, 0);
      let dv = sub(want, v[j]); const dl = len(dv), A = acc * dt;
      if (dl > A) dv = mul(dv, A / dl);
      v[j] = add(v[j], dv); q[j] = add(q[j], mul(v[j], dt));
    }
    const av = avoid ? avoid(t + dt) : [];
    for (let it = 0; it < 2; it++) for (let j = 0; j < N; j++) {
      for (let m = 0; m < N; m++) if (m !== j) { const e = sub(q[j], q[m]), el = len(e); if (el < sep) { const push = mul(el > 1e-3 ? mul(e, 1 / el) : V(j < m ? -1 : 1, 0), (sep - el) / 2); q[j] = add(q[j], push); q[m] = sub(q[m], push); } }
      for (const a of av) { const e = sub(q[j], a), el = len(e); if (el < 2.8) q[j] = add(a, mul(el > 1e-3 ? mul(e, 1 / el) : V(0, 1), 2.8)); }
      q[j] = inF(q[j]);
    }
  }
  return out.map((pts) => new St(t0, dt, pts));
}
/* rozsunięcie ustawienia (przed kontrą): punkty pts co najmniej d od siebie i od punktów stałych [punkt, odstęp] */
export function spread(pts, fixed, d) {
  const q = pts.map((x) => V(x.x, x.z));
  for (let it = 0; it < 12; it++) for (let j = 0; j < q.length; j++) {
    for (const [f, fd] of fixed) { const e = sub(q[j], f), el = len(e); if (el < fd) q[j] = add(f, mul(el > 1e-3 ? mul(e, 1 / el) : V(1, 0), fd)); }
    for (let m = 0; m < q.length; m++) if (m !== j) { const e = sub(q[j], q[m]), el = len(e); if (el < d) { const push = mul(el > 1e-3 ? mul(e, 1 / el) : V(0, 1), (d - el) / 2); q[j] = add(q[j], push); q[m] = sub(q[m], push); } }
    q[j] = inF(q[j]);
  }
  return q;
}

/* objazd: gdy tor tr w czasie [t0, t1] zbliża się do drugiego zawodnika na mniej niż minD, dodaje punkt pośredni z boku */
function detour(tr, other, t0, t1, minD) {
  for (let it = 0; it < 4; it++) {
    let tc = null, dm = 1e9;
    for (let t = t0; t <= t1; t += 0.04) { const d = len(sub(tr.at(t), other.at(t))); if (d < dm) { dm = d; tc = t; } }
    if (tc == null || dm >= minD || tc <= tr.k[0].t + 0.05) return;
    const a = tr.at(tc - 0.05), b = tr.at(tc + 0.05), v = sub(b, a), o = other.at(tc), q = tr.at(tc);
    let n = len(v) > 1e-3 ? prp(nrm(v)) : nrm(sub(q, o)); if ((q.x - o.x) * n.x + (q.z - o.z) * n.z < 0) n = mul(n, -1);
    const pt = inF(add(q, mul(n, minD - dm + 0.4)));
    let i = tr.k.findIndex((k) => k.t > tc); if (i < 1) return;
    if (Math.abs(tr.k[i - 1].t - tc) < 0.08 || Math.abs(tr.k[i].t - tc) < 0.08) return;
    // 29.12: prędkość ciągła na punkcie omijania (wcześniej odcinek po nim zaczynał się od zera i trzeba było nadrabiać do 29 stóp/s)
    const e0 = tr.k[i].e || "io", es = e0 === "r" ? ["r", "l"] : e0 === "io" ? ["i", "o"] : e0 === "i" ? ["i", "l"] : e0 === "o" ? ["l", "o"] : ["l", "l"];
    tr.k.splice(i, 0, {t: tc, p: pt, e: es[0]}); tr.k[i + 1].e = es[1];
  }
}
/* omijanie w sprincie (30.12): tor z gęstymi kluczami odsuwa się łagodnym łukiem od drugiego zawodnika, gdy mija go bliżej niż minD (objazd z detour wymaga
   rzadkich kluczy, więc po zmianie na ciągły sprint biegnący potrafił przebiec przez kolegę z piłką). Mija za jego plecami, a nie przed piłką */
function veer(tr, other, t0, t1, minD) {
  for (let it = 0; it < 8; it++) {
    let tc = null, dm = 1e9; for (let t = t0; t <= t1; t += 0.02) { const d = len(sub(tr.at(t), other.at(t))); if (d < dm) { dm = d; tc = t; } }
    if (tc == null || dm >= minD) return;
    const q = tr.at(tc), o = other.at(tc), rv = sub(sub(tr.at(tc + 0.05), tr.at(tc - 0.05)), sub(other.at(tc + 0.05), other.at(tc - 0.05))), ov = sub(other.at(tc + 0.05), other.at(tc - 0.05));
    let n = dm > 0.9 ? nrm(sub(q, o)) : (len(rv) > 1e-3 ? prp(nrm(rv)) : V(0, 1)); if (dm <= 0.9 && n.x * ov.x + n.z * ov.z > 0) n = mul(n, -1);
    const need = minD + 0.25 - (dm > 0.9 ? dm : 0);
    for (const k of tr.k) { const w = Math.exp(-Math.pow((k.t - tc) / 0.7, 2)) * sm((k.t - t0 + 0.1) / 0.3) * sm((t1 + 0.35 - k.t) / 0.35); if (w > 1e-3) k.p = inF(add(k.p, mul(n, need * w))); }
  }
}
/* sprint w kontrze (30.12): prędkość rośnie od v0 do v ze stałą czasową TAU (jak u ludzi: mocny start, potem coraz mniejsze przyspieszenie),
   bez zatrzymań na punktach pośrednich. sprintD: droga po czasie t, sprintT: czas na drogę d, sprintV: prędkość, z którą droga d zajmie T sekund */
const TAU = 0.62;
const sprintD = (t, v0, v) => v * t - (v - v0) * TAU * (1 - Math.exp(-t / TAU));
function sprintT(d, v0, v) { let a = 0, b = d / Math.max(1, Math.min(v0, v)) + d / v + 3; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sprintD(m, v0, v) < d) a = m; else b = m; } return b; }
function sprintV(d, v0, T) { let a = 0.5, b = 60; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sprintD(T, v0, m) < d) a = m; else b = m; } return b; }
function sprint(tr, t0, pts, v0, v) { // dopisuje do toru klucze co ~0,08 s wzdłuż łamanej (rogi zaokrąglone przez wygładzenie kierunku)
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + len(sub(pts[i], pts[i - 1])));
  const D = L[L.length - 1], T = sprintT(D, v0, v), n = Math.max(2, Math.round(T / 0.08));
  const at = (d) => { d = Math.max(0, Math.min(D, d)); let i = 1; while (i < L.length - 1 && d > L[i]) i++; const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return V(lerp(pts[i - 1].x, pts[i].x, u), lerp(pts[i - 1].z, pts[i].z, u)); };
  for (let k = 1; k <= n; k++) { const d = k === n ? D : sprintD(T * k / n, v0, v), w = Math.min(5, d, D - d); let x = 0, z = 0; for (const e of [-1, -0.5, 0, 0.5, 1]) { const q = at(d + e * w); x += q.x / 5; z += q.z / 5; } tr.to(t0 + T * k / n, V(x, z), "l"); }
  return t0 + T;
}
/* blok przed kontrą (gra, 31.12). PRAWDZIWE (ESPN): kto rzucał, skąd, kto zablokował, kto zebrał piłkę i chwile. UMOWNE: skąd dobiega blokujący, wyskok, tor odbitej piłki,
   miejsce zbiórki, zawodnik wracający przed kontrą. tR0: wypuszczenie, t: dotknięcie piłki, K: miejsce dotknięcia, J/JO: wyskoki blokującego i rzucającego */
function blockScene(Gb, tS, side) {
  const u = nrm(sub(V(LX + 7, RZ + side * 10), Gb)), n = prp(u), k = n.x > 0 ? 1 : -1, S0 = inF(add(add(Gb, mul(u, 15)), mul(n, k * 2.5))), S1 = inF(add(add(Gb, mul(u, 6.0)), mul(n, k * 0.7))), S2 = inF(add(add(Gb, mul(u, 3.1)), mul(n, k * 1.4)));
  const tr = new Tr(S0); tr.k[0].t = tS - 1.3; tr.to(tS - 0.30, S1, "i").to(tS + 0.30, S2, "l").to(tS + 0.44, inF(add(S2, mul(n, k * 0.5))), "o");
  return {tR0: tS - 0.10, t: tS, K: [Gb.x + u.x * 1.25 + n.x * k * 0.2, 10.9, Gb.z + u.z * 1.25 + n.z * k * 0.2], u, tr, end: inF(add(S2, mul(n, k * 0.5))), J: [{a: tS - 0.30, b: tS + 0.32, h: 2.7}], JO: [{a: tS - 0.42, b: tS + 0.16, h: 1.5}]};
}
export function plan2(p, i, side) {
  const R = V(RX, RZ), LR = V(LX, RZ), S = W(p.x, p.y), dS = len(sub(S, R)), left = p.q >= 3, cz = left ? -1 : 1;
  const R_ = rng(hsh("mb2:" + i + ":" + (p.q || 0) + ":" + p.s + ":" + p.x + ":" + p.y + ":" + (p.id || "")));
  const BL = p.bl || null, Gb = BL ? inF(V(LX + Math.max(0, BL.g[1]), 50 - BL.g[0])) : null; // gra, poziom „blok”: miejsce zablokowanego rzutu z ESPN (lewy kosz)
  const sg = ((r) => (BL ? (Gb.z < RZ ? -1 : 1) : r < 0.5 ? 1 : -1))(R_()), sd = Math.abs(S.z - RZ) > 0.6 ? (S.z > RZ ? 1 : -1) : sg;
  const u = dS > 4 ? nrm(sub(S, R)) : nrm(V(-1, sd * 0.75)), pp = prp(u), m = p.m, f = p.f, fl = p.fl || "";
  const rimF = f === "d" || f === "l", T = p.tr, ast = !!p.pa, lob = ast && (!!p.oop || m === "oop");
  const corner = S.x > RX - 12 && Math.abs(S.z - RZ) > 17, ub = corner ? V(-1, 0) : u; // z narożnika dobiega się wzdłuż linii bocznej
  const vD = 16 + 2.5 * R_(), vR = 19 + 2.5 * R_() + (T ? 5.5 : 0); // kozioł w biegu i sprint bez piłki, stopy/s (umowne); w kontrze (30.12) sprint 24,5–27, czyli 27–30 km/h
  /* — wykończenie: miejsce wybicia / rzutu (jak plan.js) i kroki po złapaniu albo po ostatnim koźle — */
  let F = S, C, post = [];
  if (rimF) {
    if (lob) { F = add(R, mul(u, 2.3)); C = F; }
    else {
      F = f === "d" ? add(R, mul(u, 6.8)) : (dS < 2.6 ? add(R, mul(u, 2.4)) : S); // wsad: wybicie ok. 7 stóp od obręczy (29.12)
      C = inC(add(F, mul(u, f === "d" ? 6.5 : 5.5))); // lay-up (29.12): dwa kroki po zebraniu piłki z prędkości wjazdu do zera (było 6,5 stopy w 0,24 s, czyli do 50 stóp/s)
      post = [["h", F, f === "d" ? Math.max(0.3, len(sub(C, F)) / (T ? 19 : 15)) : Math.max(0.3, len(sub(C, F)) / (T ? 13 : 10))]];
    }
  } else if (m === "step") { C = inC(add(S, mul(ub, 1.0))); post = [["d", inC(sub(S, mul(ub, 1.6))), 0.3], ["h", S, 0.24]]; }
  else if (m === "turn") { C = S; post = [["h", S, 0.32], ["h", S, 0.22]]; }
  else if (m === "fade" || m === "post") { C = S; post = [["h", inC(add(S, mul(pp, 0.8 * sg))), 0.18], ["h", S, 0.18]]; }
  else if (f === "f" || f === "h" || m === "float") { C = inC(add(S, mul(u, 7.5))); post = [["d", S, 0.4]]; }
  else if (m === "spot" && ast) C = S;
  else { C = inC(add(S, mul(ub, ast ? 5.5 : 4.5))); post = [["d", S, ast ? 0.42 : 0.32], ["h", S, 0.1]]; } // rzut z kozła

  const B = [], J = [], JD = [], ev = {};
  let dkT = f === "d" && lob ? dtop(nrm(sub(C, R))) : null; // wsad: punkt nad przednią częścią obręczy (piłka w dłoniach)
  let PA, SC, OB = null, XA = null, tP, tC, tH, tSt = null, tG = null, tA, H0 = null, CH = ast ? "P" : "S", DP = null, hP = null, Gc = null;
  let blk = null, tAt = null, bk = null, pd = 0, tS = -0.25, xr = null, pHold = false;
  const heave = !T && S.x < 46; // rzut zza połowy (koniec kwarty): akcja w naszej połowie, nie w ustawionym ataku
  if (heave) {
    /* rzut z własnej połowy (umowne: skąd przyszło podanie, bieg i kozioł przed rzutem; prawdziwe: miejsce rzutu, czas, kto podał) */
    const sz = S.z > RZ ? 1 : -1;
    C = inF(V(S.x - 5, S.z - sz * 1.5)); post = [["d", S, 0.36], ["h", S, 0.1]];
    if (ast) {
      DP = inF(V(Math.max(6, S.x - 21), RZ - sz * (6 + 5 * R_())));
      pd = len(sub(C, DP));
      tP = 0.2; tC = tP + Math.max(0.35, Math.min(0.62, pd / 45)); tH = -0.25; pHold = true;
      PA = new Tr(inF(add(DP, V(-1.5, sz * 0.8)))); PA.k[0].t = -0.25; PA.to(tP, DP, "io").to(tP + 0.6, inF(add(DP, V(2, 0))), "o");
      SC = new Tr(inF(add(C, V(-7, sz * 3)))); SC.k[0].t = -0.25; SC.to(tC, C, "r");
      B.push({a: -0.3, b: tP, k: "hold", w: "P"});
      B.push({a: tP, b: tC, k: "air", p: {w: "P", t: tP}, q: {w: "S", t: tC}, h: 5.2, pass: 1});
    } else {
      const I0 = inF(V(S.x - 17, S.z - sz * 2)); SC = new Tr(I0); SC.k[0].t = -0.25;
      tC = -0.25 + len(sub(C, I0)) / 15; SC.to(tC, C, "l"); tP = tC; tH = -0.25; PA = SC;
      B.push({a: -0.3, b: tC, k: "drib", w: "S"});
    }
  } else if (!T) {
    /* — solo w ustawionym ataku: kilka zmian ręki w miejscu naprzeciw obrońcy, potem atak (umowne) — */
    const post0 = m === "turn" || m === "fade" || m === "post";
    const ui = nrm(add(u, V(-0.6, 0)));
    const I0 = post0 ? inC(add(S, mul(u, 5.5))) : (rimF || f === "f" || f === "h" ? inC(add(R, mul(ui, 23))) : inC(add(S, add(mul(ub, 8), mul(pp, 2.4 * sg)))));
    const lat = mul(prp(nrm(sub(R, I0))), post0 ? 0.5 : 1.25);
    SC = new Tr(add(I0, mul(lat, 0.4))); SC.k[0].t = -0.25;
    let t = -0.25; const nsz = 2 + Math.floor(R_() * 2);
    for (let k = 0; k < nsz; k++) { t += 0.36 + 0.14 * R_(); SC.to(t, add(I0, mul(lat, (k % 2 ? 1 : -1) * (0.6 + 0.5 * R_()))), "io"); }
    tAt = t;
    if (post0) { tC = t + 1.2; SC.to(tC, C, "io"); bk = [-0.3, tC + (m === "turn" ? 0.3 : 0.1)]; } // tyłem do kosza, wjazd plecami
    else {
      const jab = add(SC.at(t), mul(prp(nrm(sub(R, I0))), sg * 1.6)); // ostatnia zmiana kierunku przed atakiem
      SC.to(t + 0.22, jab, "io");
      tC = t + 0.22 + Math.max(0.3, len(sub(C, jab)) / (rimF ? vD * 0.95 : 15)); SC.to(tC, C, rimF ? "r" : "io");
    }
    tP = tC; tH = -0.25; PA = SC;
    B.push({a: -0.3, b: tC, k: "drib", w: "S"});
  } else {
    /* — kontra: przechwyt albo zbiórka w naszej połowie (lewej), potem bieg w prawo — */
    const steal = T.k === "st", sG = ((r) => (BL ? sg : r < 0.5 ? 1 : -1))(R_());
    H0 = T.r || CH; if (H0 === "P" && !ast) H0 = "S";
    const sL = Math.abs(C.z - RZ) > 3 ? (C.z > RZ ? 1 : -1) : -sG; // strona, po której strzelec kończy akcję
    let G, tPass = null;
    const ic = steal && T.tk === "pass"; // przechwycone podanie (ESPN: złe podanie); inaczej wybita piłka przy koźle
    if (steal) {
      // miejsce straty z ESPN (stopy od kosza drużyny, która straciła piłkę: tu lewy kosz, obrót o 180°), bez danych umowne
      G = T.g ? inF(V(Math.min(46, LX + Math.max(2, T.g[1])), 50 - T.g[0])) : V(27 + 8 * R_(), RZ + sG * (4 + 9 * R_()));
      if (ic) { tA = -1.2; tSt = -0.3; tPass = tSt - 0.34; tG = -0.1; } else { tA = -1.25; tSt = -0.3; tG = -0.02; }
    } else { G = V(LX + 3.5 + 3 * R_(), RZ + sG * (2 + 4 * R_())); tA = -0.6; tSt = tA; tG = -0.34; }
    if (BL) { G = inF(V(LX + 14.5, RZ + sG * 10.5)); tA = -1.7; tSt = -0.3; tG = 0.44; blk = blockScene(Gb, tSt, sG); }
    const dG = nrm(sub(LR, G)); let nG = prp(dG); if (nG.x + 0.3 * sG * nG.z < 0) nG = mul(nG, -1); // wybita piłka idzie w bok od rywala (w stronę ataku), więc przechwytujący nie przebiega przez niego
    Gc = steal ? inF(add(G, ic ? V(2.8, sG * 0.6) : add(mul(dG, 1.6), mul(nG, 3.1)))) : G;
    const Ppre0 = inF(steal ? V(G.x + 7 + 5 * R_(), RZ - sG * (8 + 6 * R_())) : V(LX + 15 + 4 * R_(), RZ - sG * (9 + 5 * R_())));
    const Spre0 = inF(steal ? V(G.x + 8 + 6 * R_(), RZ + sL * (9 + 7 * R_())) : V(LX + 16 + 7 * R_(), RZ + sL * (10 + 6 * R_()))); // 30.12: biegnący skrzydłem startuje wyżej, żeby podający nie musiał czekać (umowne)
    const [Ppre, Spre] = BL ? [V(G.x + 13, RZ - sG * 6), blk.end] : spread([Ppre0, Spre0], [[G, 10], [LR, 6]], 10); // z dala od piłki i od siebie
    const react = tSt + (BL ? 0.44 : 0.22), vDt = vD + 7.5; // w kontrze kozioł pełnym biegiem (30.12: 23,5–26 stóp/s, czyli 26–28 km/h; było 18–20,5)
    // rywal z piłką (przechwyt): kozioł w stronę swojego kosza, przed nim nasz obrońca
    let Go = null;
    if (steal) Go = ic ? inF(V(Math.min(46, G.x + 9), lerp(G.z, RZ, 0.6) + (R_() - 0.5) * 6)) : inF(add(G, V(7.5, -sG * 2)));
    if (ic && len(sub(Go, G)) < 8) Go = inF(add(G, mul(nrm(sub(Go, G)), 8)));
    const GoL = steal ? inF(ic ? add(Go, V(15, sG * 1.5)) : add(Go, mul(nrm(sub(Go, G)), 18.5))) : null; // skąd rywal wyprowadza piłkę (umowne)
    const lane = ic ? nrm(sub(G, Go)) : null, off = ic ? prp(lane) : null; // linia podania i bok, z którego wyskakuje przechwytujący
    const guard = (t) => { // pozycja przechwytującego przed przechwytem: przed rywalem, między nim a koszem
      const uo = Math.max(0, Math.min(1, (t - tA) / (tSt - tA))), o = Go ? V(lerp(Go.x, G.x, uo), lerp(Go.z, G.z, uo)) : G; // równo z rywalem, na odległość ręki; dopiero sięgając po piłkę skraca dystans (30.12: było 3,4 i 1,6 stopy, ciała się stykały)
      return add(o, mul(nrm(sub(LR, o)), lerp(4.3, 2.5, sm((t - (tSt - 0.3)) / 0.3))));
    };
    let Gq = Gc; // skąd wychodzi podanie otwierające: przechwytujący nie staje, robi z piłką dwa kroki do przodu (30.12)
    const stealTr = () => { const tr = stealTr0(); if (H0 !== CH) tr.to(tThrow, Gq, "o"); return tr; };
    const stealTr0 = () => { // tor przechwytującego: krycie, wybicie piłki (albo wejście w linię podania), zebranie jej w Gc
      if (BL) { const tr = new Tr(inF(V(G.x - 3.5, RZ + sG * 1.5))); tr.k[0].t = tA - 0.1; tr.to(tSt + 0.12, inF(V(G.x - 2.2, RZ + sG * 4.5)), "io").to(tG, G, "r"); return tr; } // zbierający stoi bliżej kosza i dobiega do odbitej piłki
      if (ic) {
        const Gd = inF(add(G, add(mul(off, 4.2 * (R_() < 0.5 ? 1 : -1)), mul(lane, 1.2))));
        const tr = new Tr(Gd); tr.k[0].t = tA - 0.1; tr.to(tSt - 0.42, inF(add(Gd, mul(lane, -0.6))), "io").to(tSt, G, "r").to(tG, Gc, "o");
        return tr;
      }
      const tr = new Tr(steal ? inF(add(GoL, mul(nrm(sub(LR, GoL)), 5))) : guard(tA)); tr.k[0].t = steal ? tA - LEAD : tA - 0.1; if (steal) tr.to(tA - 0.1, guard(tA), "l"); // cofa się przed rywalem, który wyprowadza piłkę
      if (steal) { tr.to(tSt - 0.3, guard(tSt - 0.3), "l").to(tSt, guard(tSt), "io").to(tG, Gc, "l"); }
      else tr.to(tG, G, "l");
      return tr;
    };
    let tThrow = null, tO = null;
    if (H0 !== CH) { // podanie otwierające do zawodnika, który wyprowadza piłkę (umowne miejsce)
      Gq = inF(add(Gc, V(steal ? 4.2 : 2.6, 0)));
      tThrow = tG + 0.46; // 30.12: najpierw obrót w stronę kolegi, potem podanie (przy 0,24 s piłka wychodziła w bok)
      const base = CH === "P" ? Ppre : Spre;
      hP = inF(V(H0 === "S" ? Gc.x + 9 : Math.max(base.x, Gc.x + 13), lerp(base.z, RZ, H0 === "S" ? 0.15 : 0.35))); // gdy podaje przyszły strzelec, kolega odbiera piłkę bliżej: ma dłuższą drogę i nie musi na niego czekać
      const reach = (tThrow + 0.45 - react) * vR, dd = len(sub(hP, base));
      if (dd > reach) hP = add(base, mul(nrm(sub(hP, base)), reach));
      tO = tThrow + Math.max(0.34, Math.min(0.6, len(sub(hP, Gq)) / 44)); tH = tO;
    } else { hP = Gc; tH = tG; }
    // tor zawodnika, który z piłką idzie do przodu, i strzelca
    if (CH === "P") {
      DP = lob ? inC(V(RX - (H0 === "S" ? 21 : 26) - 5 * R_(), RZ - sL * (5 + 5 * R_()))) : (rimF ? inC(V(RX - 21 - 4 * R_(), RZ - sL * (2 + 4 * R_())))
        : inC(V(Math.min(RX - 20, C.x - 7), RZ - sL * (4 + 6 * R_()))));
      if (len(sub(DP, C)) < 8) DP = inC(add(C, mul(nrm(sub(DP, C)), 8)));
      pd = len(sub(DP, C));
      const pass = lob ? Math.min(0.85, 0.55 + pd / 100) : Math.max(0.3, Math.min(0.62, 0.2 + pd / 75));
      // strzelec biegnie skrzydłem (pas boczny), potem do miejsca złapania
      const sStart = H0 === "S" ? Gq : Spre, sGo = H0 === "S" ? tThrow + 0.12 : react;
      const Ln = inF(V(Math.max(sStart.x + 6, C.x - (lob ? 20 : 16)), RZ + sL * (lob ? 13 : BL ? 11 : 15)));
      const fly = lob && f === "d" ? 4.6 : 0, tFly = fly ? 0.38 : 0; // alley-oop wsadem: wybicie ok. 5 stóp przed obręczą, lot 0,38 s
      const vP0 = H0 === "P" ? (steal || BL ? 9 : 2) : Math.min(20, 1.18 * len(sub(hP, Ppre)) / Math.max(0.2, tH - react)); // podanie otwierające łapie w biegu (30.12; wcześniej stawał)
      const dRun = len(sub(Ln, sStart)) + len(sub(C, Ln)) - fly, runT = sprintT(dRun, 1, vR) + tFly, dDP = len(sub(DP, hP));
      let vP = vDt, drive = sprintT(dDP, vP0, vP);
      if (sGo + runT > tH + drive + pass) { const T1 = sGo + runT - pass - tH; vP = Math.max(15, sprintV(dDP, vP0, T1)); drive = sprintT(dDP, vP0, vP); } // podający trochę zwalnia, żeby biegnący go wyprzedził
      const hold = Math.max(0, sGo + runT - pass - tH - drive); // gdy i tak byłby za wcześnie: zwalnia i czeka z piłką na szczycie
      let ap = null; // dojście z zatrzymaniem: [chwila końca stałego tempa, punkt, chwila zatrzymania na DP]
      if (hold > 0.12) { const dd = dDP, sd = Math.min(5, dd * 0.5), tA1 = tH + sprintT(dd - sd, vP0, vP);
        ap = [tA1, add(hP, mul(nrm(sub(DP, hP)), dd - sd)), tA1 + 2 * sd / vP]; }
      tP = Math.max(tH + drive + hold, ap ? ap[2] + 0.1 : -1e9); tC = tP + pass;
      const rS = Math.max(sGo, tC - runT); // start biegu: gdy jest czas, później i pełnym sprintem
      const pre0 = H0 === "S" ? null : Spre;
      SC = H0 === "S" ? stealTr() : new Tr(pre0);
      if (BL) { SC = blk.tr; if (rS > react + 0.02) SC.to(rS, Spre, "io"); }
      else if (H0 !== "S") { SC.k[0].t = tA - 0.1; SC.to(rS, Spre, "io"); }
      else SC.to(Math.max(tThrow + 0.02, rS), Gq, "l");
      { const Ce = fly ? add(C, mul(nrm(sub(Ln, C)), fly)) : C; sprint(SC, rS, [sStart, Ln, Ce], 1, sprintV(dRun, 1, Math.max(0.3, tC - tFly - rS))); if (fly) SC.to(tC, C, "l"); }
      // podający
      if (H0 === "P") PA = stealTr();
      else { PA = new Tr(Ppre); PA.k[0].t = tA - 0.1; PA.to(react, Ppre, "io").to(tH, hP, "r"); }
      if (ap) { sprint(PA, tH, [hP, ap[1]], vP0, vP); PA.to(ap[2], DP, "o").to(tP, inC(add(DP, mul(nrm(sub(DP, hP)), Math.min(2, (tP - ap[2]) * 1.2)))), "io"); } // zwolnienie, kozioł w miejscu
      else sprint(PA, tH, [hP, DP], vP0, sprintV(dDP, vP0, tP - tH));
      { const q0 = PA.k[PA.k.length - 1].p, un = nrm(sub(DP, hP)); let d = ap ? 1.6 : 0.42 * vP, q1 = q0; // po podaniu wytraca rozpęd (30.12), z dala od strzelca
        for (; d >= 1.6; d -= 1.2) { q1 = inC(add(q0, mul(un, d))); if (len(sub(q1, C)) > 7) break; }
        PA.to(tP + (ap ? 0.6 : 0.9), q1, "o"); }
      veer(SC, PA, Math.max(SC.k[0].t + 0.1, tH), tC - 0.3, 3.2); // 29.12: biegnący skrzydłem omija podającego (wcześniej potrafili przez siebie przebiec przy wyprowadzeniu)
      tS = rS;
    } else { // sam wyprowadza piłkę i kończy (bez podania przed rzutem)
      SC = H0 === "S" ? stealTr() : new Tr(Spre);
      if (H0 !== "S") { SC.k[0].t = tA - 0.1; SC.to(react, Spre, "io").to(tH, hP, "r"); }
      const M = inF(V(lerp(hP.x, C.x, 0.5), lerp(hP.z, C.z, 0.8)));
      tC = sprint(SC, tH, [hP, M, C], H0 === "S" ? (steal ? 9 : 2) : Math.min(20, 1.18 * len(sub(hP, Spre)) / Math.max(0.2, tH - react)), vDt);
      tP = tC; PA = SC; tS = tH;
    }
    if (H0 === "X") { // trzeci zawodnik (przechwyt albo zbiórka), po podaniu biegnie za akcją
      const xt = stealTr();
      XA = {pre: xt, tEnd: tThrow + 0.2};
    }
    // piłka
    if (ic) { // rywal podaje, nasz zawodnik wchodzi w linię podania i łapie piłkę
      B.push({a: tA - 0.1, b: tPass, k: "drib", w: "O"});
      B.push({a: tPass, b: tSt, k: "air", p: {w: "O", t: tPass}, q: {w: H0, t: tSt}, h: 5.6, pass: 1});
      B.push({a: tSt, b: tG, k: "hold", w: H0});
    } else if (steal) {
      B.push({a: tA - 0.1, b: tSt, k: "drib", w: "O"});
      B.push({a: tSt, b: tG, k: "air", p: {w: "O", t: tSt, y: 2.4}, q: {w: H0, t: tG, y: 3.4}, h: 3.6, poke: 1});
    } else if (BL) { // rzut z rogu, dłoń na piłce, odbita leci do zbierającego
      B.push({a: tA - 0.1, b: blk.tR0, k: "hold", w: "O"}); B.push({a: blk.tR0, b: tSt, k: "air", p: {w: "O", t: blk.tR0, y: 10.2}, q: blk.K, h: 10.95});
      B.push({a: tSt, b: tG, k: "air", p: blk.K, q: {w: H0, t: tG, y: 3.8}, h: 11.6, poke: 1});
    } else B.push({a: tA - 0.1, b: tG, k: "hold", w: H0});
    if (H0 !== CH) {
      B.push({a: tG, b: tThrow, k: "hold", w: H0});
      B.push({a: tThrow, b: tO, k: "air", p: {w: H0, t: tThrow}, q: {w: CH, t: tO}, h: 7, pass: 1});
    }
    B.push({a: tH, b: CH === "P" ? tP : tC, k: "drib", w: CH});
    xr = {steal, ic, tPass, G, Gc, Go, GoL, Ppre, Spre, react, sG, sL, tThrow, tO};
  }
  if (CH === "P" && T) {
    const cp = lob ? (dkT || [C.x, 10.7, C.z]) : {w: "S", t: tC};
    if (lob) J.push(f === "d" ? {a: tC - 0.38, b: tC + 0.42, h: 1} : {a: tC - 0.3, b: tC + 0.32, h: 3.1});
    B.push({a: tP, b: tC, k: "air", p: {w: "P", t: tP}, q: cp, h: lob ? 15 : 4.8 + pd * 0.04, pass: 1});
  }
  /* — po złapaniu / ostatnim koźle: kroki, wybicie, rzut albo wsad (jak plan.js) — */
  let t = tC;
  post.forEach((s) => { const a = t; t += s[2]; SC.to(t, s[1], f === "d" && !lob ? "l" : (s[0] === "d" ? "io" : "o")); B.push({a, b: t, k: s[0] === "d" ? "drib" : "hold", w: "S"}); });
  let tm, rel, tR, ap = 12;
  if (rimF) {
    if (!lob) {
      let lead = add(R, mul(nrm(sub(F, R)), f === "d" ? 1.3 : 2.1));
      if (fl.indexOf("r") >= 0) lead = add(R, mul(nrm(V(sub(F, R).x * Math.cos(-sg * 1.9) - sub(F, R).z * Math.sin(-sg * 1.9), sub(F, R).x * Math.sin(-sg * 1.9) + sub(F, R).z * Math.cos(-sg * 1.9))), 2.2));
      if (f === "d") { SC.to(t + 0.4, lead, "l"); J.push({a: t + 0.02, b: t + 0.82, h: 1}); B.push({a: t, b: t + 0.4, k: "hold", w: "S"}); t += 0.4; }
      else { SC.to(t + 0.26, lead, "o"); J.push({a: t - 0.02, b: t + 0.54, h: 2.4}); B.push({a: t, b: t + 0.24, k: "hold", w: "S"}); t += 0.24; }
    } else { B.push({a: tC, b: tC + 0.04, k: "hold", w: "S"}); if (f === "d") SC.to(tC + 0.42, add(C, mul(nrm(sub(R, C)), 0.7)), "o"); } // po wsadzie siłą rozpędu jeszcze kawałek pod obręcz
    const up = SC.at(t); tR = t;
    if (f === "d") {
      if (!dkT) dkT = dtop(nrm(sub(up, R))); // wsad (29.12): piłka w dłoniach nad przednią częścią obręczy, potem w dół przez obręcz
      rel = dkT; const mid = [RX + (dkT[0] - RX) * 0.33, 10.55, RZ + (dkT[2] - RZ) * 0.33];
      B.push({a: t, b: t + 0.06, k: "line", p: dkT, q: mid}); B.push({a: t + 0.06, b: t + 0.15, k: "line", p: mid, q: [RX, 9.6, RZ]});
      tm = t + 0.15; ev.dunk = tm;
    } else { B.push({a: t, b: t + 0.3, k: "air", p: {w: "S", t, y: 4.9 + hop(J, t) + 3.9}, q: RIM, h: 12}); tm = t + 0.3; }
    JD.push({a: tm - 0.32, b: tm + 0.18, h: 1.5});
  } else {
    const gat = m === "spot" ? 0.16 : 0.05; B.push({a: t, b: t + gat + 0.14, k: "hold", w: "S"}); t += gat;
    const jh = f === "h" ? 1.1 : (f === "f" ? 1.0 : 1.7); J.push({a: t, b: t + 0.46, h: jh}); t += 0.14; tR = t;
    if (fl.indexOf("f") >= 0) SC.to(t + 0.36, inC(add(SC.at(t), mul(nrm(sub(SC.at(t), R)), 1.6))), "o");
    const sp = SC.at(t), dd = len(sub(sp, R)), fd = f === "h" ? 0.5 : (f === "f" ? 0.62 : 0.42 + dd * 0.016);
    ap = f === "f" ? 13.5 + dd * 0.1 : (f === "h" ? 12.6 + dd * 0.12 : 11.6 + dd * 0.22);
    rel = [sp.x, 9.2 + jh * 0.9, sp.z];
    if (fl.indexOf("b") >= 0) { const bp = [89.85, 11.3, RZ + Math.max(-1.3, Math.min(1.3, (sp.z - RZ) * 0.08))]; B.push({a: t, b: t + fd * 0.86, k: "air", p: rel, q: bp, h: ap}); B.push({a: t + fd * 0.86, b: t + fd, k: "line", p: bp, q: RIM}); ev.bank = t + fd * 0.86; }
    else B.push({a: t, b: t + fd, k: "air", p: rel, q: RIM, h: ap, shot: 1});
    tm = t + fd; JD.push({a: tR + 0.05, b: tR + 0.5, h: 1.3});
  }
  B.push({a: tm, b: tm + 2.2, k: "fall", p: [RX, 9.6, RZ], dx: -(1.6 + (i % 3) * 0.6), dz: (sg * 0.7)});
  ev.make = tm;
  const mine = side === "a" ? p.a : p.h, opp = side === "a" ? p.h : p.a;
  const clutch = (p.q >= 4 && p.s <= 120 && Math.abs(mine - opp) <= 6) || p.q >= 5, lead2 = p.q >= 4 && mine - p.p <= opp && mine >= opp;
  const I = (f === "d" || lob || clutch || lead2 || p.bz) ? 1 : (p.p === 3 ? 0.6 : 0.35);
  const dur = tm + 0.9, t0 = T ? tA - 0.05 : -0.25;
  const pl = {p, i, left, cz, PA, SC, J, JD, B, ev, tP, tC, tR, tD: T ? tH : (heave ? -0.3 : tAt), tS, O: DP || C, C, S, F, sP: hP || C, sS: SC.at(t0), pre: null, kick: false, pHold, heave,
    I, ap, dur, t0, tH, tSt, tG, H0, CH, solo: !ast, tr: !!T, tAt, bk, v2: 1, lob, dkT};
  if (blk) { const c = BL.clk; pl.blk = blk; blk.out = add(blk.end, mul(nrm(sub(V(47, lerp(blk.end.z, RZ, 0.4)), blk.end)), 9)); blk.run = -0.3 + 0.44 + 0.30; pl.clk = (t) => (t < tSt ? c[0] + (tSt - t) : lerp(c[0], c[1], Math.min(1, (t - tSt) / (tm - tSt)))); // zegar meczu: blok i wsad z ESPN
    const b0 = V(38, RZ + xr.sG * 5); blk.rv = {at: (t) => V(b0.x + 13 * t, b0.z)}; blk.sh = {at: (t) => inF(add(Gb, mul(blk.u, -0.2 + 0.5 * sm((t - tSt) / 0.4))))}; pl.OB = {at: (t) => (t < 0.2 ? blk.sh : blk.rv).at(t)}; }
  /* — tory w kontrze: rywal, który stracił piłkę, trzeci zawodnik, obrońcy strzelca i podającego (bieg do celu) — */
  if (T) {
    const X = xr, end = dur + 0.3;
    const holder = (tt) => { // kto ma piłkę (pozycja)
      for (const s of B) if (tt >= s.a && tt < s.b && (s.k === "drib" || s.k === "hold")) return trk(pl, s.w).at(tt);
      return SC.at(tt);
    };
    if (XA) {
      const pre = XA.pre, tE = XA.tEnd;
      const run = steer(tE, end, pre.at(tE), (tt) => { const h = holder(tt); return inF(V(h.x - 13, lerp(h.z, RZ, 0.5) + X.sG * 6)); }, 20, 25, (tt) => [SC.at(tt), PA.at(tt)]);
      pl.XA = {at: (tt) => tt <= tE ? pre.at(tt) : run.at(tt)};
    }
    if (X.steal) { // rywal z piłką: kozioł do kosza po lewej, po stracie odwraca się i goni piłkę
      // 30.12: wyprowadza piłkę spod swojego kosza już w czasie przelotu kamery (wcześniej stał w miejscu z nogami w biegu), po stracie wytraca rozpęd i dopiero zawraca
      const pre = new Tr(X.GoL); pre.k[0].t = tA - LEAD; pre.to(tA - 0.1, X.ic ? inF(add(X.Go, V(3.5, 0))) : X.Go, "l");
      if (X.ic) pre.to(X.tPass, X.Go, "io"); else pre.to(tSt, X.G, "l");
      const o0 = pre.at(tSt), v0 = X.ic ? V(0, 0) : mul(sub(o0, pre.at(tSt - 0.05)), 20), o1 = X.ic ? o0 : inF(add(o0, mul(nrm(v0), 1.1)));
      const chase = steer(tSt, end, o0, (tt) => tt < tSt + 0.36 ? o1 : tt > tR - 0.3 ? add(SC.at(tR), V(-9, -cz * 5)) : add(holder(tt - 0.25), V(0.5, -cz * 3.2)), 22, 24, // goni od strony dalszej od kamery (umowne), żeby nie zasłaniał piłki
        (tt) => [SC.at(tt), PA.at(tt), ...(pl.XA ? [pl.XA.at(tt)] : [])], {v0, soft: (tt) => (tt < tSt + 0.35 ? 5 : 22), rad: 2.5});
      pl.OB = {at: (tt) => tt <= tSt ? pre.at(tt) : chase.at(tt)};
    }
    // obrońca strzelca: przed stratą rywal w ataku (krył go strzelec), potem wraca i staje między strzelcem a koszem
    const ds0 = inF(add(H0 === "S" ? add(X.G, V(5, X.sL * 9)) : X.Spre, mul(nrm(sub(H0 === "S" ? add(X.G, V(5, X.sL * 9)) : X.Spre, LR)), 3.4)));
    if (blk) Object.assign(ds0, V(LX + 20, RZ - X.sG * 1)); // w scenie bloku z dala od rogu
    X.ds0 = ds0;
    const dsT = (tt) => { if (tt < X.react + 0.22) return ds0; const s = SC.at(tt), dr = len(sub(R, s)); if (rimF && tt > tR - 0.5) return add(s, mul(nrm(sub(V(47, 25), s)), 4.8)); /* przy wykończeniu zostaje krok z tyłu, nie wpada w lądującego */ return add(s, mul(nrm(sub(R, s)), Math.min(4.6, Math.max(2.4, dr * 0.22)))); };
    const others = (tt) => { const o = [PA.at(tt)]; if (pl.OB) o.push(pl.OB.at(tt)); if (pl.XA) o.push(pl.XA.at(tt)); return o; };
    pl.DS = steer(tA - 0.1, end, ds0, dsT, (tt) => tt < tR - (rimF ? 0.55 : 0.2) ? 22.5 : 12, 30, (tt) => [SC.at(tt), ...others(tt)]);
    if (ast) {
      const dp0 = inF(add(X.Ppre, mul(nrm(sub(X.Ppre, LR)), 3.4)));
      const dpT = (tt) => { if (tt < X.react + 0.28) return dp0; const a = PA.at(tt); let q = add(add(a, mul(nrm(sub(R, a)), 3.0)), V(0, -cz * 2.2 * sm((tt - tH) / 0.6))); if (tt > tP) q = V(lerp(q.x, (a.x + SC.at(tt).x) / 2, 0.4), lerp(q.z, (a.z + SC.at(tt).z) / 2, 0.4)); return q; };
      pl.DPt = steer(tA - 0.1, end, dp0, dpT, 21.5, 25, (tt) => [PA.at(tt), SC.at(tt), pl.DS.at(tt), ...(pl.OB ? [pl.OB.at(tt)] : []), ...(pl.XA ? [pl.XA.at(tt)] : [])]);
      X.dp0 = dp0;
    }
    // za daleko przy wykończeniu: bez wyskoku do bloku (spóźniony obrońca tylko dobiega)
    if (f === "d" || len(sub(pl.DS.at(tR), SC.at(tR))) > 6.5) pl.JD = []; // przy wsadzie z kontry goniący nie wpada w lądującego (30.12)
    pl.X = X;
  }
  return pl;
}

/* tor zawodnika po literze z planu: P podający, S strzelec, O rywal z piłką (przechwyt), X trzeci (przechwyt / zbiórka) */
export function trk(pl, w) { return w === "P" ? pl.PA : (w === "S" ? pl.SC : (w === "O" ? pl.OB : (w === "X" ? pl.XA : pl.SC))); }
