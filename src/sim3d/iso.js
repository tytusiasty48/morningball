/* Gra, poziom „trójka z kozła” (31.12): zbiórka po pudle kolegi, wyjście z piłką za łuk, dwa zwody przed tym samym obrońcą i rzut.
   PRAWDZIWE (ESPN): kto spudłował i skąd, kto zebrał piłkę, kto i skąd trafił, chwile tych zdarzeń na zegarze, wynik, piątki.
   UMOWNE: miejsce zbiórki, tory, krycie, zwody i cała reszta ruchu. Między wyjściem za łuk a zwodami jest cięcie (cut): tyle drogi, ile brakuje, kamera pomija.
   Układ jak w plan.js (atak w prawo, stopy). Czas 0 = piłka w rękach po zbiórce. Zwody i piłka przy nich: drybling.js. */
import * as P from "./plan.js";
import {St} from "./plan2.js";
import {CLIPS} from "./mocap.js";
import {KIND, link, mvAt, other} from "./drybling.js";
import {flight, aim} from "./gra.js";

const sm = P.sm, cl = P.cl, lerp = P.lerp, V = P.V, G = 32.17, dt = 1 / 60;
const arcH = (y0, y1, T) => (y0 + y1) / 2 + G * T * T / 8; // wierzchołek lotu trwającego T sekund (prawdziwa grawitacja)
/* tor z tablicy z jednym cięciem: po obu stronach cięcia osobny ruch */
function Cut(t0, pts, tc) { const n = Math.round((tc - t0) / dt), a = new St(t0, dt, pts.slice(0, n + 1)), b = new St(t0 + (n + 1) * dt, dt, pts.slice(n + 1)); return {cut: tc, _sm: 1, at: (t) => (t < tc ? a.at(Math.min(t, tc - 1e-4)) : b.at(Math.max(t, tc)))}; }

export function isoPlan(p, i, side, o) {
  o = o || {s: [1, -1], k: ["cross", "behind"]}; const R = V(P.RX, P.RZ), S = P.W(p.x, p.y), left = p.q >= 3, cz = left ? -1 : 1, zs = S.z > P.RZ ? 1 : -1, X = p.iso, dR = P.nrm(P.sub(R, S));
  const U = P.nrm(V(1, 0.06 * zs)), N = P.prp(U), RB = V(X.rb[0], X.rb[1]), O1 = P.nrm(V(-0.948, 0.316 * zs)); // U: kierunek kozłowania przed rzutem, N: w prawo; RB: miejsce zbiórki, O1: kierunek wyjścia za łuk
  /* — chwile — */
  const M = o.s.map((s, j) => { const K = KIND[o.k[j]]; return {kind: o.k[j], K, s, mir: s !== K.sd, A: s !== K.sd ? other(K.A) : K.A, B: s !== K.sd ? other(K.B) : K.B, te: 0}; }), lk = link(M[0], M[1]);
  const tH = 0.50, tc = 1.50, T = 1.35; M[0].te = tc + 0.74; M[1].te = M[0].te + lk.D; const one = M[1].te + 0.52, tR = one + 0.78, mk = tR + T;
  const tau = (m, t) => m.K.te + (t - m.te) * m.K.sp, inv = (m, x) => m.te + (x - m.K.te) / m.K.sp, e2 = M[0].te + lk.x;
  M[0].a = inv(M[0], Math.max(M[0].K.a, M[0].K.hold - 0.12)); M[0].b = e2; M[1].a = e2; M[1].b = one - 0.17; M[0].wi = 0.12; M[1].wi = 0.14; M[1].wo = 0.16;
  /* — tor: szybkość z nagrania zwodu (trochę mniejsza), przesunięcia w bok jak przy zwodach w kontrze; kończy dokładnie w miejscu rzutu z ESPN — */
  const t0 = -2.0, t1 = mk + 3.4, NN = Math.ceil((t1 - t0) / dt) + 2, sp = (t) => { let v = 6.0; for (const m of M) { const w = sm((t - m.a) / 0.12) * sm((m.b + 0.12 - t) / 0.16); if (w > 0) v = lerp(v, 0.70 * mvAt(CLIPS[m.K.clip].mv.v, tau(m, t)) * m.K.sp, w); } return v * (1 - sm((t - one + 0.02) / 0.50)); };
  const off = (t) => { let x = 0; M.forEach((m, k) => { const u = tau(m, t), [A, a, d] = m.K.lat; x = x * (1 - 0.45 * sm((u - a) / d)) + m.s * A * 0.86 * sm((u - a) / d); if (!k && M[1].s === m.s) x *= 1 - 0.7 * sm((t - m.te - 0.42) / 0.46); }); return Math.max(-3.8, Math.min(3.8, x)); };
  const s_ = new Float32Array(NN); for (let k = 1; k < NN; k++) { const t = t0 + k * dt; s_[k] = s_[k - 1] + (t < tc - 0.4 ? 0 : sp(t) * dt); } const at_ = (A, t) => { const f = Math.max(0, Math.min(NN - 1.001, (t - t0) / dt)), j = Math.floor(f); return A[j] + (A[j + 1] - A[j]) * (f - j); };
  { const k = Math.min(1, 15.0 / at_(s_, tR)); for (let j = 0; j < NN; j++) s_[j] *= k; } // cała droga przed rzutem mieści się na połowie ataku: powrót za linię środkową byłby błędem połów
  const L = at_(s_, tR), y0 = off(tR), line = (t, y) => P.add(P.sub(S, P.mul(U, L - at_(s_, t))), P.mul(N, y - y0)); // y: przesunięcie w bok
  const Q0 = P.add(RB, P.mul(P.nrm(V(-0.86, 0.5 * zs)), 8.2)), vr = 17.0, ta = 0.36; // Q0: skąd rusza na zbiórkę
  const pre = (t) => t < 0.28 ? V(lerp(Q0.x, RB.x, sm((t + 1.75) / 1.40)), lerp(Q0.z, RB.z, sm((t + 1.75) / 1.40))) : P.add(RB, P.mul(O1, (() => { const x = Math.max(0, t - 0.34); return vr * (x - ta * (1 - Math.exp(-x / ta))); })()));
  const pts = []; for (let k = 0; k < NN; k++) { const t = t0 + k * dt; pts.push(t < tc ? pre(t) : line(t, off(t))); } const SC = Cut(t0, pts, tc);
  /* — obrońca: pod koszem przegrywa zbiórkę, wybiega za kozłującym, potem staje przed nim i dwa razy rusza w złą stronę — */
  const D = [0, 1].map((j) => ({i: j, te: M[j].te, tc: j ? M[0].te + 0.44 : M[0].te - 0.55, ta: -9, side: -M[j].s, m: M[j], q: null, n: N, mild: !j}));
  D.forEach((d) => { d.amp = () => (d.q === "p" ? (d.i ? 2.5 : 2.0) : d.q === "g" ? 1.7 : 1.1); });
  const te1 = M[1].te, gap = (t) => lerp(9.4, 3.9, sm((t - tc + 0.25) / 0.92)) + 0.5 * sm((t - M[0].te) / 0.3) * (1 - sm((t - te1 + 0.35) / 0.3));
  const yD = (t) => off(t - 0.26) + D[0].side * D[0].amp() * sm((t - M[0].te - 0.02) / 0.34) * (1 - sm((t - M[0].te - 0.40) / 0.40)) - 0.7 * (M[0].s * sm((t - tc) / 0.5) * (1 - sm((t - M[0].te - 0.25) / 0.3)) + M[1].s * sm((t - M[0].te - 0.45) / 0.35) * (1 - sm((t - te1 - 0.05) / 0.2))), front = (t) => { const q = line(t, yD(t)); return P.add(q, P.mul(P.nrm(P.add(P.mul(U, 0.56), P.mul(P.nrm(P.sub(R, q)), 0.44))), gap(t))); }; // staje między kozłującym a koszem, trochę bliżej linii biegu
  const def = (t) => {
    if (t < tc) { const h = pre(Math.max(-0.4, t - 0.20)), g = lerp(3.0, 4.6, sm((t - 0.3) / 0.7)), u = P.nrm(P.sub(R, h)); return P.add(P.add(h, P.mul(u, g)), P.mul(P.prp(u), 1.5 * (1 - sm((t - 0.3) / 0.8)))); } // między nim a koszem, o krok za późno
    if (t <= te1) return front(t); const x = t - te1, k = 0.42, e = front(te1), v = P.mul(P.sub(e, front(te1 - 0.05)), 20), q1 = D[1], a = P.add(P.add(e, P.mul(v, 0.8 * k * (1 - Math.exp(-x / k)))), P.add(P.mul(N, q1.side * (q1.amp() * sm(x / 0.42) + (q1.q === "p" ? 0.5 : 0) * sm((x - 0.3) / 0.6))), P.mul(dR, 1.2 * sm(x / 0.6)))); // rozpęd do tyłu i krok w złą stronę
    const c = P.add(P.add(S, P.mul(dR, q1.q === "o" ? 2.9 : 3.6)), P.mul(N, q1.side * 0.9)), w = q1.q === "p" ? 0 : sm((t - one - 0.12) / 0.62); return V(lerp(a.x, c.x, w), lerp(a.z, c.z, w)); // spóźniony doskok z ręką w górze
  };
  const def0 = def, near = (t) => { const d = def0(t), h = SC.at(t), e = P.sub(d, h), l = P.len(e), m = 2.5; return l >= m ? d : P.add(h, P.mul(l > 1e-3 ? P.mul(e, 1 / l) : dR, m)); }, DT = {at: near}; /* nigdy bliżej niż na wyciągnięcie ręki */ for (const d of D) { d.at = near; d.tk = DT; }
  /* — piłka: rzut kolegi od obręczy, zbiórka, kozioł, rzut z prawdziwą grawitacją — */
  const m0 = P.W(X.miss.x, X.miss.y), dm = P.nrm(P.sub(R, m0)), hit = [R.x + dm.x * 0.62, 10.42, R.z + dm.z * 0.62], tm = -0.98, rel = [S.x, 9.7, S.z], J = [{a: tR - 0.14, b: tR + 0.32, h: 1.7}];
  const B = [{a: tm - 1.12, b: tm, k: "air", p: [m0.x, 8.8, m0.z], q: hit, h: arcH(8.8, 10.42, 1.12)}, {a: tm, b: 0, k: "air", p: hit, q: {w: "S", t: 0, y: 8.6}, h: arcH(10.42, 8.6, -tm), pass: 1}, {a: 0, b: tH, k: "hold", w: "S"},
    {a: tH, b: one, k: "drib", w: "P"}, {a: one, b: one + 0.42, k: "drib", w: "S"}, {a: one + 0.42, b: tR, k: "hold", w: "S"}, {a: tR, b: mk, k: "air", p: rel, q: P.RIM, h: arcH(9.7, 10.2, T), shot: 1}, {a: mk, b: mk + 2.2, k: "fall", p: [R.x, 9.6, R.z], dx: -2.0, dz: 0.7 * zs}];
  /* — ustawienie pozostałych: kolega, który spudłował, stoi tam, skąd rzucał; reszta umownie, każdy krycie z tej samej pozycji — */
  const at = (r, a) => V(R.x - r * Math.cos(a * Math.PI / 180), R.z + zs * r * Math.sin(a * Math.PI / 180)), spot = {d2: at(6.4, -66), w2: at(24, -50), c2: at(22, -86), e2: at(16, -30), miss: m0}, tm_ = p.tm || [], op = p.op || [];
  const xs = {T: tm_.map((d) => spot[X.at[d[1]]] || spot.w2), A: op.map((d) => Math.max(0, tm_.findIndex((q) => q[1] === X.man[d[1]])))};
  const mv = M.map((m, j) => ({te: m.te, s: m.s, nm: m.K.nm, A: m.A, B: m.B, j}));
  // kierunek patrzenia kamery i środek kadru w czasie zwodów (przesunięcie w bok tylko częściowo)
  const cam = {at: (t) => { let x = 0, z = 0, w = 0; for (let k = -18; k <= 18; k += 3) { const u = Math.max(tc, t + k * dt), q = line(u, off(u) * 0.68 + y0 * 0.32), h = 1 - Math.abs(k) / 21; x += q.x * h; z += q.z * h; w += h; } return V(x / w, z / w); }}, cv = {at: (t) => P.nrm(P.add(P.mul(U, 0.62), P.mul(P.nrm(P.sub(R, cam.at(t))), 0.38)))};
  const c0 = X.clk, clk = (t) => (t < 0 ? lerp(c0[1], c0[0], cl(-t / (1.12 - tm))) : lerp(c0[1], c0[2], cl(t / mk))); // zegar meczu: pudło, zbiórka, trafienie (ESPN), między nimi równo
  const pl = {p, i, left, cz, PA: SC, SC, DS: DT, DPt: DT, J, JD: [{a: tR - 0.04, b: tR + 0.42, h: 1.5}], B, ev: {make: mk}, tP: 1e9, tC: one, tR, tD: 99, tS: one, O: line(tc, 0), C: S, S, F: S, sP: S, sS: RB, pre: null, kick: false, I: 1, ap: B[6].h, dur: mk + 1.0, t0, tH, solo: true, tr: false, v2: 1, lob: false, dkT: null,
    iso: {tc, one, RB, O1, U, N, dR, zs, hit: tm, tL: 0.28, te: {reb: -0.02, out: tH, drb: M.map((m) => m.te), jump: tR - 0.40, shot: tR}, mv}, one, _xs: xs, clk};
  pl.dr = {one: true, sF: zs, cut: false, M, D, cam, fw: {at: () => U}, cv, A0: M[0].A, tau}; return pl;
}

/* rzut ledwo wpadający: piłka uderza w tył obręczy, podskakuje i wpada (umowne, jak cała ocena rzutu). Zwraca chwilę wpadnięcia */
export function rattle(pl) {
  const s = pl.B.find((q) => q.shot), d = pl.iso.dR, T = 0.46, hit = [P.RX + d.x * 0.52, 10.42, P.RZ + d.z * 0.52], b = s.b - 0.02, m2 = b + T; s.q = hit; s.b = b; s.h = arcH(s.p[1], 10.42, b - s.a);
  const f = pl.B[pl.B.length - 1]; pl.B.splice(pl.B.length - 1, 0, {a: b, b: m2, k: "air", p: hit, q: [P.RX - d.x * 0.05, 10.1, P.RZ - d.z * 0.05], h: arcH(10.42, 10.1, T)}); f.a = m2; f.b = m2 + 2.2; pl.ev = Object.assign({}, pl.ev, {make: m2}); pl.dur = m2 + 1; pl.rim = b; return m2;
}

const cutB = (B, te) => B.filter((s) => s.a < te).map((s) => (s.b > te ? Object.assign({}, s, {b: te, bb: s.b}) : s));
/* nieudane zagranie k w chwili te; pos: piłka w tej chwili, vel: jej prędkość, o.late: rzut puszczony za późno (za mocno) albo za wcześnie (za krótko) */
export function isoFail(pl, k, te, pos, vel, j, o) {
  const I = pl.iso, f = Object.assign({}, pl, {fk: k, tF: te, ev: {make: 999}, mkP: pl.tR + 0.15, JD: [], clk: null}), q0 = pl.SC.at(te), v0 = P.mul(P.sub(pl.SC.at(te), pl.SC.at(te - 0.05)), 20), e0 = pl.DS.at(te), u0 = P.mul(P.sub(pl.DS.at(te), pl.DS.at(te - 0.05)), 20); let fl;
  const slide = (q, v, k_, d) => ({cut: I.tc, _sm: 1, at: (t) => { const x = t - te; if (x <= 0) return pl.SC.at(t); return P.add(q, P.mul(v, k_ * d * (1 - Math.exp(-x / d)))); }});
  if (k === "shot") { // krótko: przednia krawędź obręczy; długo: tylna (0,18 stopy wyżej, bo rachunek lotu co 1/120 s trochę zaniża tor)
    const d = I.dR, T = pl.ev.make - pl.tR, s = o && o.late ? 0.62 : -1.0, c = [P.RX + d.x * s + pl.iso.N.x * 0.10, o && o.late ? 10.60 : 10.54, P.RZ + d.z * s + pl.iso.N.z * 0.10]; fl = flight(pos, aim(pos, c, T), 5, {rim: true, board: true}); f.mkP = te + T; f.hit = te + T; f.JD = pl.JD; f.clk = pl.clk;
  } else {
    f.one = 99; f.nb = true; f.nd = true; f.J = []; const n = I.N, sd = k === "drb" ? pl.dr.D[j].side : -I.zs; f.fi = j; f.PA = f.SC = slide(q0, v0, 0.55, 0.45);
    if (k === "reb") { fl = flight(pos, [vel[0] * 0.72 - 1.5, Math.max(-3, vel[1] * 0.2 + 3.4), vel[2] * 0.72 + 3.0 * I.zs], 4); f.DS = {at: (t) => { const x = t - te; if (x <= 0) return pl.DS.at(t); const g = sm((x - 0.25) / 1.3); return P.add(e0, P.mul(V(-14, 5 * I.zs), g)); }}; f.PA = f.SC = {at: (t) => pl.SC.at(Math.min(t, te)), cut: I.tc, _sm: 1}; }
    else { const w = k === "drb" ? pl.dr.fw.at(te) : P.nrm(P.sub(e0, q0)); fl = flight(pos, [w.x * 2.2 + n.x * sd * 11.5, k === "jump" ? 5.5 : 3.0, w.z * 2.2 + n.z * sd * 11.5], 4); // wybita w bok, obrońca biegnie za nią
      f.DS = {at: (t) => { const x = t - te; if (x <= 0) return pl.DS.at(t); const r = Math.max(0, x - 0.24); return P.add(P.add(e0, P.mul(u0, 0.2 * (1 - Math.exp(-x / 0.2)))), P.mul(n, sd * (1.0 * sm(x / 0.26) + (r < 0.8 ? 9 * r * r : 14.4 * r - 5.76)))); }}; }
    f.DPt = f.DS; if (pl.dr) { const c0 = pl.dr.cam.at(te), cv = P.mul(P.sub(c0, pl.dr.cam.at(te - 0.05)), 20), D = pl.dr.D.map((d) => Object.assign({}, d, {at: f.DS.at, tk: f.DS})); f.dr = Object.assign({}, pl.dr, {D, cam: {at: (t) => (t <= te ? pl.dr.cam.at(t) : P.add(c0, P.mul(cv, 0.42 * (1 - Math.exp(-(t - te) / 0.42)))))}}); }
  }
  f.B = cutB(pl.B, te).concat([{a: te, b: te + 9, k: "path", pts: fl.pts}]); f.fev = fl.ev.map((e) => [te + e[0], e[1], e[2]]); return f;
}
