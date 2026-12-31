/* Gra „Zagraj akcję” (30.12): warianty nieudanych zagrań. Akcja z meczu biegnie według zwykłego planu; gdy gracz się spóźni, plan rozgałęzia się w chwili decyzji:
   piłka leci dalej zgodnie z fizyką (grawitacja, parkiet, tablica, obręcz), a zawodnik zachowuje się, jakby zagranie nie wyszło. Wszystkie warianty są zmyślone (to gra). */
import * as P from "./plan.js";

const H = 1 / 120, G = 32.17, BR = 0.39;
/* lot piłki: p miejsce, v prędkość (stopy/s), T ile sekund; o.board / o.rim: odbicia od tablicy i obręczy. Zwraca punkty co 1/120 s i zdarzenia (do dźwięku) */
export function flight(p, v, T, o) {
  o = o || {}; const q = p.slice(), u = v.slice(), pts = [q.slice()], ev = []; const RX = P.RX, RZ = P.RZ;
  for (let i = 1, n = Math.ceil(T / H); i <= n; i++) {
    const ox = q[0]; u[1] -= G * H; for (let k = 0; k < 3; k++) q[k] += u[k] * H;
    if (q[1] < BR && u[1] < 0) { q[1] = BR; if (u[1] < -2.2) { ev.push([i * H, "floor", -u[1]]); u[1] *= -0.72; u[0] *= 0.86; u[2] *= 0.86; } else { u[1] = 0; u[0] *= 0.985; u[2] *= 0.985; } }
    if (o.board && Math.abs(q[2] - RZ) < 3.2 && q[1] > 9.2 && q[1] < 13.2) { const X = 90 - BR; if (ox <= X && q[0] > X) { q[0] = X; if (u[0] > 0) { ev.push([i * H, "board", u[0]]); u[0] *= -0.58; u[1] *= 0.9; } } }
    if (o.rim) { // obręcz: okrąg o promieniu 0,75 stopy na wysokości 10 stóp
      const dx = q[0] - RX, dz = q[2] - RZ, h = Math.hypot(dx, dz) || 1e-6, rx = RX + dx / h * 0.75, rz = RZ + dz / h * 0.75, nx = q[0] - rx, ny = q[1] - 10, nz = q[2] - rz, d = Math.hypot(nx, ny, nz), R = BR + 0.055;
      if (d < R) { const a = nx / d, b = ny / d, c = nz / d, vn = u[0] * a + u[1] * b + u[2] * c; q[0] = rx + a * R; q[1] = 10 + b * R; q[2] = rz + c * R; if (vn < 0) { if (vn < -3) ev.push([i * H, "rim", -vn]); const e = 1.55; u[0] -= e * vn * a; u[1] -= e * vn * b; u[2] -= e * vn * c; } }
    }
    if (o.wall && q[2] < o.wall && u[2] < 0) { q[2] = o.wall; u[2] *= -0.35; u[0] *= 0.7; ev.push([i * H, "bench", 6]); } // reklamy i stolik przy linii bocznej
    pts.push(q.slice());
  }
  return {pts, ev};
}
/* prędkość, z którą piłka z a trafi w b po T sekundach */
export const aim = (a, b, T) => [(b[0] - a[0]) / T, (b[1] - a[1]) / T + G * T / 2, (b[2] - a[2]) / T];

const hold = (tr, c) => tr && {at: (t) => tr.at(Math.min(t, c))}; // tor zatrzymany w chwili c
const cut = (B, te) => B.filter((s) => s.a < te).map((s) => (s.b > te ? Object.assign({}, s, {b: te, bb: s.b}) : s));

/* plan po nieudanym zagraniu k w chwili te; pos: położenie piłki na ekranie w tej chwili (układ planu) */
export function failPlan(pl, k, te, pos, side, j) {
  const f = Object.assign({}, pl, {fk: k, tF: te, ev: {make: 999}, mkP: pl.tR + 0.15, JD: []}), X = pl.X, cz = side || 1; let fl;
  if (k === "steal") { // podanie przechodzi: leci dalej w tę samą stronę do kolegi pod koszem, przechwytujący trafia w powietrze
    const q = X.G, L = P.nrm(P.sub(q, X.Go)), c = X.react - 0.02, SC = pl.SC, s0 = SC.at(te), sv = P.nrm(P.sub(s0, SC.at(te - 0.05))), s1 = P.add(s0, P.mul(sv, 2.0)); // sv: kierunek doskoku; piłka mija dłoń z przodu
    fl = flight(pos, aim(pos, [q.x + L.x * 10 + sv.x * 2.4, 4.4, q.z + L.z * 10 + sv.z * 2.4], 0.37), 3);
    f.SC = {at: (t) => { if (t <= te) return SC.at(t); const u = P.sm(Math.min(1, (t - te) / 0.55)), w = 1 - (1 - u) * (1 - u); return P.V(P.lerp(s0.x, s1.x, w), P.lerp(s0.z, s1.z, w)); }};
    for (const n of ["PA", "DS", "DPt"]) f[n] = hold(pl[n], c); f.OB = hold(pl.OB, te + 0.3); f.dr = null;
    f.X = Object.assign({}, X, {react: 99}); f._sim = Object.assign({}, pl._sim, {ct: c}); f._xt = pl._xt && {T: pl._xt.T.map((s) => hold(s, c)), O: pl._xt.O.map((s) => hold(s, c))};
  } else if (k === "block") { // blok spóźniony: piłka przechodzi nad dłonią i wpada do kosza po lewej; dalej nikt nie rusza do kontry
    const c = X.react, L = [94 - P.RX, 10.3, P.RZ], T = 1.05; fl = flight(pos, aim(pos, L, T), T); const n = fl.pts.length, dn = flight([L[0], 9.5, L[2]], [0, -9, 0.6], 3); fl.pts = fl.pts.concat(dn.pts); fl.ev = [[n / 120, "net", 1], ...dn.ev.map((e) => [e[0] + n / 120, e[1], e[2]])];
    for (const q of ["PA", "SC", "DS", "DPt"]) f[q] = hold(pl[q], c); f.OB = hold(pl.OB, 0.1); f.dr = null; f.X = Object.assign({}, X, {react: 99}); f._sim = Object.assign({}, pl._sim, {ct: c}); f._xt = pl._xt && {T: pl._xt.T.map((s) => hold(s, c)), O: pl._xt.O.map((s) => hold(s, c))}; f.tG = 99;
  } else if (k === "run") { // nie ruszył do kontry: staje, a akcja ucieka
    const s0 = pl.SC.at(te), v0 = P.mul(P.sub(s0, pl.SC.at(te - 0.05)), 20); f.nd = true; f.J = []; f.SC = {at: (t) => (t <= te ? pl.SC.at(t) : P.add(s0, P.mul(v0, 0.35 * (1 - Math.exp(-(t - te) / 0.35)))))}; f.tC = te; f.fev = []; return f;
  } else if (k === "feed") { // podanie za plecy biegnącego, piłka wychodzi za linię końcową
    const to = pl.SC.at(pl.tC), T = Math.max(0.3, pl.tC - te), d = P.nrm(P.sub(to, P.V(pos[0], pos[2]))), n = P.prp(d), s = n.x * (P.RX - to.x) + n.z * (P.RZ - to.z) > 0 ? -1 : 1; fl = flight(pos, aim(pos, [to.x + d.x * 1.5 + n.x * s * 3.6, 6.4, to.z + d.z * 1.5 + n.z * s * 3.6], T), 4); f.nd = true; f.J = [];
  } else if (k === "jump" && pl.blk) { // zgubiony krok: piłka wypada z rąk i ucieka za linię końcową
    const d = P.nrm(P.sub(P.V(P.RX, P.RZ), pl.SC.at(te))); fl = flight(pos, [d.x * 13, 3.5, d.z * 13 + 5 * cz], 4); f.nd = true; f.J = [];
  } else if (k === "drb") { // zwód się nie udał: rywal wybija piłkę w bok i biegnie za nią, prowadzący wytraca rozpęd
    const d = pl.dr.D[j], w = pl.dr.fw.at(te), n = P.prp(w), sd = d.side, q0 = pl.PA.at(te), v0 = P.mul(P.sub(q0, pl.PA.at(te - 0.05)), 20), e0 = d.tk.at(te), u0 = P.mul(P.sub(e0, d.tk.at(te - 0.05)), 20);
    fl = flight(pos, [w.x * 2.5 + n.x * sd * 12.5, 3.2, w.z * 2.5 + n.z * sd * 12.5], 4); f.nb = f.nd = true; f.J = []; f.fi = j;
    f.PA = {at: (t) => (t <= te ? pl.PA.at(t) : P.add(q0, P.mul(v0, 0.5 * (1 - Math.exp(-(t - te) / 0.5)))))};
    const dd = Object.assign({}, d, {at: (t) => { const x = t - te; if (x <= 0) return d.tk.at(t); const r = Math.max(0, x - 0.22); return P.add(P.add(e0, P.mul(u0, 0.25 * (1 - Math.exp(-x / 0.25)))), P.add(P.mul(n, sd * (1.1 * P.sm(x / 0.26) + (r < 0.889 ? 9 * r * r : 16 * r - 7.11))), P.mul(w, -1.2 * P.sm(x / 0.3)))); }});
    const c0 = pl.dr.cam.at(te), cv = P.mul(P.sub(c0, pl.dr.cam.at(te - 0.05)), 20), cam = {at: (t) => (t <= te ? pl.dr.cam.at(t) : P.add(c0, P.mul(cv, 0.42 * (1 - Math.exp(-(t - te) / 0.42)))))}; // kamera hamuje razem z nim
    f.dr = Object.assign({}, pl.dr, {cam, D: pl.dr.D.map((x, i) => (i === j ? dd : x))}); if (j === 0) f.OB = dd; else f.DPt = dd;
  } else if (k === "pass") { // podanie nad kolegą, piłka wychodzi za linię boczną
    const to = pl.PA.at(X.tO), d = P.sub(to, P.V(pos[0], pos[2])), L = P.len(d), n = P.nrm(d), T = L / 27, v = aim(pos, [to.x, 9.7, to.z], T);
    fl = flight(pos, v, 4, {wall: n.z < 0 ? -3.6 : null}); f.nb = true;
  } else if (k === "lob") { // za mocno: piłka przelatuje nad tablicą
    const T = 0.74; fl = flight(pos, aim(pos, [91.0, 14.9, P.RZ + 0.4 * cz], T), 4); f.nd = true; f.J = [];
  } else if (k === "jump") { // dobre podanie, nikt nie wyskoczył: tablica i z powrotem na boisko
    const T = Math.max(0.12, pl.tC - te + 0.05); fl = flight(pos, aim(pos, [90 - BR, 12.3, P.RZ + 1.1 * cz], T), 4, {board: true, rim: true}); f.nd = true; f.J = [];
  } else { // wsad w tylną krawędź obręczy
    const c = [P.RX + 0.5, 10.64, P.RZ + 0.12 * cz], n = 6; fl = flight(c, [-9.5, 17.5, 4.2 * cz], 4, {rim: true}); // z dłoni do obręczy w 0,05 s, potem odbicie
    fl.pts = Array.from({length: n}, (_, i) => c.map((x, k) => P.lerp(pos[k], x, i / n))).concat(fl.pts); fl.ev = [[n * H, "rim", 20], ...fl.ev.map((e) => [e[0] + n * H, e[1], e[2]])];
  }
  f.B = cut(pl.B, te).concat([{a: te, b: te + 9, k: "path", pts: fl.pts}]); f.fev = fl.ev.map((e) => [te + e[0], e[1], e[2]]);
  return f;
}
