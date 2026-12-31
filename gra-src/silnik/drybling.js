/* Gra „Zagraj akcję”: zwody w koźle (30.12). Prowadzący kontrę mija po drodze dwóch rywali; stronę każdego zwodu losuje strona gry, a gracz przesuwa palcem
   w tę stronę. Ciało (tułów, nogi, obrót) pochodzi z nagrań CMU 102 (prawdziwe zagrania koszykarskie), tor piłki i dłoni przy zagraniach za plecami i między
   nogami jest umowny. Rywale na drodze, ich reakcje i same zwody są zmyślone (to gra): ESPN nie zapisuje kozłowania. */
import * as P from "./plan.js";
import {St} from "./plan2.js";
import {CLIPS, sample, mirror, pose0} from "./mocap.js";

const sm = P.sm, cl = P.cl, lerp = P.lerp;
/* rodzaje: clip nagranie, sd strona ruchu w nagraniu (−1 lewo), A ręka z piłką na początku, B na końcu; te: chwila decyzji w nagraniu, a: najwcześniejsze wejście,
   b: wyjście, sp: tempo, lat: przesunięcie w bok (stopy) i kiedy; piłka: trzymana do rel, odbicie bn, złapanie ct; K: miejsca trzymanej piłki względem ciała
   [czas, x (lewo +), y, z (przód +)], bez K piłka idzie za dłońmi z nagrania; pm: skąd dłoń trzyma piłkę (kierunek od dłoni do piłki), gdy ręka idzie za plecy */
export const KIND = {
  cross: {nm: "Crossover", clip: "goL", sd: -1, A: "R", B: "L", te: 0.50, a: 0.12, b: 1.02, sp: 1, lat: [3.2, 0.30, 0.76], hold: 0.28, h2: 0.42, rel: 0.56, bn: [0.67, 0.42, 1.25], ct: 0.79},
  cross2: {nm: "Crossover", clip: "goR", sd: 1, A: "L", B: "R", te: 0.22, a: 0.0, b: 0.92, sp: 1, lat: [3.0, 0.16, 0.66], hold: 0.04, h2: 0.08, rel: 0.25, bn: [0.35, -0.15, 1.5], ct: 0.46},
  behind: {nm: "Za plecami", clip: "goL", sd: -1, A: "R", B: "L", te: 0.50, a: 0.12, b: 1.02, sp: 1, lat: [3.2, 0.30, 0.76], hold: 0.28, h2: 0.37, rel: 0.57, bn: [0.71, 1.42, -0.95], ct: 0.84, tw: -0.55, pm: [0.50, -0.66, 0.56],
    K: [[0.28, -1.45, 2.85, 0.35], [0.39, -1.40, 2.78, -0.40], [0.49, -1.05, 2.80, -1.02], [0.57, -0.52, 2.60, -1.20]], K2: [[0.84, 1.58, 2.45, -0.05], [0.94, 1.52, 2.85, 0.5], [1.06, 1.40, 3.0, 0.8]]},
  legs: {nm: "Między nogami", clip: "goL", sd: -1, A: "R", B: "L", te: 0.50, a: 0.12, b: 1.02, sp: 1, lat: [3.0, 0.30, 0.76], hold: 0.26, h2: 0.34, rel: 0.47, bn: [0.56, -0.05, -0.35], ct: 0.75,
    K: [[0.26, -1.45, 2.9, 0.45], [0.36, -1.28, 2.65, 0.80], [0.47, -0.80, 2.2, 0.58]], K2: [[0.75, 1.32, 2.3, -0.80], [0.86, 1.56, 2.7, -0.05], [1.02, 1.45, 3.0, 0.7]]},
  spin: {nm: "Obrót", clip: "spinL", sd: -1, A: "R", B: "L", te: 0.10, a: 0.0, b: 1.02, sp: 1.18, lat: [3.0, 0.22, 0.66], hold: 0.02, h2: 0.02, rel: 0.52, bn: [0.63, 0.40, 2.05], ct: 0.76, spin: 1,
    K: [[0.02, -1.35, 2.75, 0.85], [0.18, -1.22, 2.95, 0.95], [0.36, -1.15, 3.0, 0.85], [0.52, -0.78, 2.65, 1.15]], K2: [[0.76, 1.30, 2.55, 1.80], [0.88, 1.42, 2.95, 1.20], [1.04, 1.35, 3.05, 0.85]]},
  inout: {nm: "In and out", clip: "goR", sd: 1, A: "R", B: "R", te: 0.24, a: 0.0, b: 0.92, sp: 1, lat: [2.8, 0.20, 0.66], hold: 0.02, h2: 0.10, rel: 0.43, bn: [0.53, -1.70, 1.85], ct: 0.66,
    K: [[0.02, -1.45, 2.9, 0.70], [0.15, -0.95, 2.75, 1.60], [0.25, -0.35, 2.5, 1.95], [0.35, -0.95, 2.45, 2.0], [0.43, -1.50, 2.35, 1.90]], K2: [[0.66, -1.45, 2.5, 1.45], [0.78, -1.3, 2.95, 0.85], [0.94, -1.3, 3.05, 0.75]]},
};
export const other = (h) => (h === "L" ? "R" : "L");
export const mvAt = (a, tau) => { const f = Math.max(0, Math.min(a.length - 1.001, tau * 20)), i = Math.floor(f); return a[i] + (a[i + 1] - a[i]) * (f - i); }; // tabele z clips.py: co 0,05 s
const key = (K, x) => { let i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = sm((x - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; };

/* podobieństwo ułożenia nóg w dwóch nagraniach (rad): miejsce, w którym jedno przechodzi w drugie bez plątania kroków */
const PA_ = pose0(), PB_ = pose0(), LG = [[8, 1], [9, 1], [10, 0.3], [11, 1], [12, 1], [13, 0.3]];
const legD = () => { let s = 0; for (const [i, w] of LG) s += w * PA_.q[i].angleTo(PB_.q[i]); return s; };
const get = (o, clip, mir, tau) => { sample(CLIPS[clip], tau, o); if (mir) mirror(o); return o; };
/* faza cyklu biegu (0–1) najbliższa nogom z nagrania w chwili tau */
export function phaseOf(clip, mir, tau) { get(PA_, clip, mir, tau); const c = CLIPS.run; let b = 0, d = 1e9; for (let i = 0; i < 48; i++) { sample(c, i / 48 * c.dur, PB_); const x = legD(); if (x < d) { d = x; b = i / 48; } } return b; }
const memo = {};
export function link(m1, m2) { // odstęp między zwodami i chwila przejścia z nagrania w nagranie: nogi mają pasować
  const id = [m1.kind, m1.mir, m2.kind, m2.mir].join(); if (memo[id]) return memo[id]; const a = KIND[m1.kind], b = KIND[m2.kind], lo = m1.kind === "spin" ? 0.86 : 0.74, L1 = CLIPS[a.clip].dur; let best = null, bc = 1e9;
  for (let D = lo; D <= 0.965; D += 0.02) for (let t2 = b.a; t2 <= Math.min(b.hold + 0.04, b.te - 0.12); t2 += 0.03) { const x = D - (b.te - t2) / b.sp, t1 = a.te + x * a.sp; if (t1 < a.ct + 0.08 || t1 > L1 - 0.05) continue; get(PA_, a.clip, m1.mir, t1); get(PB_, b.clip, m2.mir, t2); const c = legD() + Math.abs(D - 0.86) * 1.2; if (c < bc) { bc = c; best = {D, x}; } }
  return (memo[id] = best || {D: 0.9, x: 0.9 - (b.te - b.a) / b.sp});
}

/* plan gry na jedną rundę: s strony obu zwodów (−1 lewo, +1 prawo na ekranie), k rodzaje */
export function dribPlan(pl, o) {
  const X = pl.X, tH = pl.tH, tP = pl.tP, dt = 1 / 60, R = P.V(P.RX, P.RZ), t0 = pl.t0 - 0.1, t1 = pl.dur + 1.2, N = Math.ceil((t1 - t0) / dt) + 2;
  const M = o.s.map((s, i) => { const K = KIND[o.k[i]]; return {kind: o.k[i], K, s, mir: s !== K.sd, A: s !== K.sd ? other(K.A) : K.A, B: s !== K.sd ? other(K.B) : K.B, te: 0}; });
  const lk = link(M[0], M[1]); M[0].te = tH + 0.82; M[1].te = M[0].te + lk.D;
  const tau = (m, t) => m.K.te + (t - m.te) * m.K.sp, inv = (m, x) => m.te + (x - m.K.te) / m.K.sp;
  const cc = CLIPS[M[0].K.clip], e2 = M[0].te + lk.x; // e2: przejście z pierwszego zwodu w drugi
  M[0].a = inv(M[0], Math.max(M[0].K.a, M[0].K.hold - 0.12)); M[0].b = e2; M[1].a = e2; M[1].b = Math.min(tP - 0.34, inv(M[1], Math.min(CLIPS[M[1].K.clip].dur - 0.1, M[1].K.b + 0.12))); M[0].wi = 0.12; M[1].wi = 0.14; M[1].wo = 0.16; void cc;
  /* tempo biegu: zwolnienie przed zwodem i zryw po nim jak w nagraniu, reszta drogi odrobinę szybciej, więc podanie wypada w tej samej chwili */
  const sh = (t) => { let k = 1; for (const m of M) { if (t < m.a || t > m.b) continue; const w = sm((t - m.a) / 0.12) * sm((m.b - t) / 0.12), v = mvAt(m.mv || (m.mv = CLIPS[m.K.clip].mv.v), tau(m, t)) * m.K.sp / 15; k = lerp(1, Math.min(1.05, v), 0.72 * w); } return k; };
  // off: przesunięcie w bok; drugi raz w tę samą stronę: przed drugim zwodem wraca na środek, żeby miał gdzie uciec
  let S = 0; for (let t = tH; t < tP; t += dt) S += sh(t) * dt; const r0 = (tP - tH) / S, G = [], base = pl.PA, off = [], fw = [], cv = [], U = P.nrm(P.sub(pl.O, pl.sP)); // U: kierunek biegu z piłką; rywale stają na tej linii, a nie na linii do kosza
  { let g = t0; for (let i = 0; i < N; i++) { const t = t0 + i * dt; G.push(t < tH ? t : g); if (t >= tH) g = t < tP ? Math.min(tP, (i && G[i - 1] < tH ? tH + (t - tH) : g) + sh(t) * r0 * dt) : t + dt; else g = t + dt; } }
  for (let i = 0; i < N; i++) { const t = t0 + i * dt, q = base.at(G[i]), rm = P.nrm(P.sub(R, q)), f = U; cv.push(P.nrm(P.add(P.mul(U, 0.5), P.mul(rm, 0.5)))); let x = 0; M.forEach((m, k) => { const u = tau(m, t), [A, a, d] = m.K.lat; x = x * (1 - 0.45 * sm((u - a) / d)) + m.s * A * sm((u - a) / d); if (!k && M[1].s === m.s) x *= 1 - 0.7 * sm((t - m.te - 0.42) / 0.46); }); x *= 1 - 0.4 * sm((t - M[1].te - 0.4) / 0.45); off.push(Math.max(-4.4, Math.min(4.4, x))); fw.push(f); }
  const PAp = [], CM = []; for (let i = 0; i < N; i++) { const q = base.at(G[i]); PAp.push(P.add(q, P.mul(P.prp(fw[i]), off[i]))); }
  const PA = new St(t0, dt, PAp); PA._raw = base._raw;
  for (let i = 0; i < N; i++) { let x = 0, z = 0, w = 0; for (let k = -18; k <= 18; k += 3) { const j = Math.max(0, Math.min(N - 1, i + k)), n = P.prp(fw[j]), h = 1 - Math.abs(k) / 21; x += (PAp[j].x - n.x * off[j] * 0.32) * h; z += (PAp[j].z - n.z * off[j] * 0.32) * h; w += h; } CM.push(P.V(x / w, z / w)); }
  // biegnący skrzydłem trzyma szerszy pas, żeby nie wpaść w zwody
  const sc = pl.SC, tm = tH + 1.2, d0 = P.sub(sc.at(tm), base.at(tm)), sd = d0.z < 0 ? -1 : 1, SCp = []; for (let i = 0; i < N; i++) { const t = t0 + i * dt, q = sc.at(t), w = sm((t - tH + 0.05) / 0.7) * (1 - sm((t - tP + 0.95) / 0.95)), z = q.z + sd * (pl.blk ? 2.0 : 4.2) * w; SCp.push(P.V(q.x, Math.max(2.4, Math.min(47.6, z)))); }
  const v = Object.assign({}, pl, {PA, SC: new St(t0, dt, SCp), _lt: null, _bs: null, _dk: null, _rs: null, _gd: null});
  /* rywale na drodze: pierwszy to ten, który stracił piłkę, drugi kryje prowadzącego. Biegną do obrony, zatrzymują się przodem, dają się minąć */
  const D = [pl.blk ? pl.blk.rv : pl.OB, pl.DPt].map((tr, i) => { const m = M[i], te = m.te, lead = 0.62, g0 = i ? 8.6 : 8.2, tc = te - lead, ta = i ? 0.05 : pl.blk ? 0.2 : -0.16, side = -m.s;
    const front = (t) => { const j = Math.max(0, Math.min(N - 1, Math.round((t - t0) / dt))), q = PA.at(t), f = fw[j], n = P.prp(f), u = cl((t - tc) / lead); return P.add(P.add(q, P.mul(f, lerp(g0, 3.7, u))), P.mul(n, side * 0.95 * sm((t - tc) / 0.45))); };
    const p0 = tr.at(ta), v0 = P.mul(P.sub(tr.at(ta + 0.05), tr.at(ta - 0.05)), 10), p1 = front(tc), v1 = P.mul(P.sub(front(tc + 0.06), front(tc)), 1 / 0.06), T = tc - ta, pe = front(te), ve = P.mul(P.sub(front(te), front(te - 0.06)), 1 / 0.06), je = Math.round((te - t0) / dt), f = fw[je], n = P.prp(f);
    const at0 = (t) => { if (t <= ta) return tr.at(t); if (t < tc) { const u = (t - ta) / T, a = u * u, b = a * u; return P.V((2 * b - 3 * a + 1) * p0.x + (b - 2 * a + u) * T * v0.x + (3 * a - 2 * b) * p1.x + (b - a) * T * v1.x, (2 * b - 3 * a + 1) * p0.z + (b - 2 * a + u) * T * v0.z + (3 * a - 2 * b) * p1.z + (b - a) * T * v1.z); }
      if (t <= te) return front(t); const x = t - te, k = 0.24, s = k * (1 - Math.exp(-x / k)), r = Math.max(0, x - 0.95); return P.add(P.add(pe, P.mul(ve, s)), P.mul(f, 7 * r * r)); };
    const pts = []; for (let j = 0; j < N; j++) pts.push(at0(t0 + j * dt)); const tk = new St(t0, dt, pts);
    const d = {i, te, tc, ta, side, m, q: null, n, tk, amp: () => (d.q === "p" ? 1.9 : d.q === "g" ? 1.4 : 0.8), at: (t) => { const q = tk.at(t), x = t - te; if (x <= 0) return q; return P.add(q, P.mul(n, side * (d.amp() * sm(x / 0.42) + 2.4 * sm((x - 0.30) / 0.9)))); }}; return d; });
  v.OB = pl.blk ? Object.assign({}, D[0], {at: (t) => (t < 0.2 ? pl.blk.sh : D[0]).at(t)}) : D[0]; v.DPt = D[1]; v.dr = {sF: sd, cut: M[1].s === sd, M, D, cam: new St(t0, dt, CM), fw: new St(t0, dt, fw), cv: new St(t0, dt, cv), A0: M[0].A, tau};
  return v;
}
/* aktywny zwód w chwili t: {m, K, x czas w nagraniu, w waga nagrania} (przy przejściu między zwodami dwa) */
export function active(dr, t) {
  const o = []; dr.M.forEach((m, i) => { const pv = i > 0; if (t < m.a || t > m.b + (i ? m.wo : 0.14)) return; const wi = sm((t - m.a) / m.wi), wo = i ? 1 - sm((t - m.b) / m.wo) : 1; o.push({m, K: m.K, i, x: dr.tau(m, t), w: wi * wo, pv}); }); return o;
}
/* obrót bioder względem kierunku biegu (rad), w lustrze odwrotnie; w obrocie narasta od zera przed początkiem nagrania */
export function yawRel(a) { const y = mvAt(CLIPS[a.K.clip].mv.y, Math.max(0, a.x)); return (a.m.mir ? -1 : 1) * y; }
/* od kiedy piłka jest w dłoni: przy drugim zwodzie później, żeby między zwodami zmieścił się normalny kozioł */
export const holdOf = (a) => (a.i ? a.K.h2 : a.K.hold);
/* piłka i dłonie: gdzie jest (w układzie ciała, x lewo) i która ręka jej dotyka; b: lot od dłoni przez parkiet do dłoni */
export function ballKey(a) {
  const K = a.K, x = a.x, g = a.m.mir ? -1 : 1, on = (p) => p && [p[0] * g, p[1], p[2]], A = a.m.A, B = a.m.B;
  if (x < K.rel) return {h: A, pm: on(K.pm), pw: K.pm ? sm((x - 0.33) / 0.12) : 0, p: K.K ? on(key(K.K, x)) : null, in: sm((x - holdOf(a) + 0.10) / 0.10), wA: 1, wB: 0};
  const pr = K.K ? on(K.K[K.K.length - 1].slice(1)) : null, pc = K.K2 ? on(K.K2[0].slice(1)) : null, bn = [K.bn[1] * g, 0.4, K.bn[2]];
  if (x < K.ct) { const dn = x < K.bn[0], u = dn ? (x - K.rel) / (K.bn[0] - K.rel) : (x - K.bn[0]) / (K.ct - K.bn[0]); return {fly: dn ? 1 : 2, u, pr, pc, bn, in: 1, A, B, pm: on(K.pm), pw: K.pm ? 1 - sm((x - K.rel - 0.02) / 0.24) : 0, wA: 1 - sm((x - K.rel) / (K.pm ? 0.24 : 0.08)), wB: sm((x - K.ct + 0.13) / 0.13)}; }
  return {h: B, p: K.K2 ? on(key(K.K2, x)) : null, in: 1, out: sm((x - K.b + 0.04) / 0.12), wA: 0, wB: 1};
}
