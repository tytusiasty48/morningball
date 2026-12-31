/* Dłonie nowego zawodnika (29.12): nadgarstek i skręt przedramienia w stronę piłki, dłoń na powierzchni piłki (dwustawowa kinematyka
   odwrotna ręki, mała korekta pozy z nagrania), palce: luźno, na piłce, do rzutu, otwarte w obronie; obojczyk unosi się z ręką.
   Wszystko umowne: nagrania ruchu nie mają palców. Kąty w układzie dłoni: skręt wokół przedramienia, zgięcie w stronę wnętrza dłoni. */
import {Matrix4, Quaternion, Vector3} from "three";
const Y = new Vector3(0, -1, 0), q1 = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), qS = new Quaternion(), qE = new Quaternion(), qP = new Quaternion();
const mI = new Matrix4(), S = new Vector3(), E = new Vector3(), W = new Vector3(), T = new Vector3(), a1 = new Vector3(), b1 = new Vector3(), c1 = new Vector3(), n1 = new Vector3(), ax = new Vector3(), pol = new Vector3(), u = new Vector3();
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/* przejścia między ruchami bez przeskoków: gdy ręka albo tułów zmienia kąt szybciej niż ~600°/s (nagła zmiana pozy), różnica zostaje
   dodana jako poprawka i łagodnie wygasa w 0,2–0,4 s; przy zwykłym ruchu nic nie zmienia (bez opóźnienia) */
const SOFT = [["spine", 5.2], ["shL", 10.5], ["elL", 10.5], ["shR", 10.5], ["elR", 10.5]];
export function soften(f, cont, dt, quiet) { // quiet: nagranie rzutu, bez nowych poprawek (trwające wygasają)
  const st = f.sf || (f.sf = {}), bn = {spine: f.spine, shL: f.arms.L.sh, elL: f.arms.L.el, shR: f.arms.R.sh, elR: f.arms.R.el};
  for (const [k, v] of SOFT) {
    const q = bn[k].quaternion, e = st[k] || (st[k] = {t: new Quaternion(), o: new Quaternion(), d: new Quaternion(), on: false, u: 0, T: 0.3});
    if (!cont) { e.t.copy(q); e.o.copy(q); e.d.identity(); e.on = false; continue; }
    if (!quiet && e.t.angleTo(q) > v * dt + 0.03) { e.d.copy(e.o).multiply(q3.copy(q).invert()); e.on = true; e.u = 0; e.T = 0.2 + 0.07 * e.d.angleTo(q1.identity()); } // skok celu: zapamiętaj różnicę
    e.t.copy(q);
    if (e.on) { e.u += dt / e.T; if (e.u >= 1) e.on = false; else q.premultiply(q1.identity().slerp(e.d, 1 - sm(e.u))); }
    e.o.copy(q);
  }
}

export function reset(f) { for (const L of ["L", "R"]) { const h = f.hand[L]; h.hd.quaternion.identity(); h.tw.quaternion.identity(); } }
/* punkt wnętrza dłoni w świecie (po updateMatrixWorld) */
export const palm = (f, L, out) => out.copy(f.hand[L].pc).applyMatrix4(f.hand[L].hd.matrixWorld);

function setWrist(h, al, be) { // al: skręt przedramienia (rad), be: zgięcie nadgarstka (+ do wnętrza dłoni)
  q1.setFromAxisAngle(Y, al); n1.copy(h.n0).applyQuaternion(q1); ax.crossVectors(Y, n1).normalize(); q2.setFromAxisAngle(ax, be);
  h.hd.quaternion.copy(q2).multiply(q1); h.tw.quaternion.setFromAxisAngle(Y, al * 0.5);
}
/* kąty, przy których wnętrze dłoni patrzy w kierunku nd (świat); qe: orientacja przedramienia w świecie */
function angles(h, qe, nd, prev) {
  c1.copy(nd).applyQuaternion(qP.copy(qe).invert()); // kierunek w układzie przedramienia
  const yy = c1.dot(Y); a1.copy(c1).addScaledVector(Y, -yy); const m = a1.length();
  let al = prev;
  if (m > 0.12) { a1.multiplyScalar(1 / m); al = Math.atan2(b1.crossVectors(h.n0, a1).dot(Y), h.n0.dot(a1)); while (al - prev > Math.PI) al -= 2 * Math.PI; while (al - prev < -Math.PI) al += 2 * Math.PI; if (m < 0.35) al = prev + (al - prev) * (m - 0.12) / 0.23; }
  // zakres jak u człowieka (z udziałem barku): nawracanie do ~130°, odwracanie do ~115° od pozycji „kciuk do przodu”
  const pr = h.s, lo = pr > 0 ? -2.0 : -2.3, hi = pr > 0 ? 2.3 : 2.0;
  while (al > Math.PI) al -= 2 * Math.PI; while (al < -Math.PI) al += 2 * Math.PI; if (Math.abs(al) > 2.55 && prev * al < 0) al += al > 0 ? -2 * Math.PI : 2 * Math.PI; al = clamp(al, lo, hi);
  q3.setFromAxisAngle(Y, al); n1.copy(h.n0).applyQuaternion(q3);
  return [al, clamp(Math.atan2(-yy, c1.dot(n1)), -1.25, 1.35)];
}
/* ręka nie przechodzi przez tułów: tułów to walec o przekroju elipsy w układzie kręgosłupa (wymiary z modelu, z zapasem na strój i grubość ręki);
   zwraca, jak głęboko punkt w nim siedzi (0: poza) */
const inv = new Quaternion(), SP = new Vector3(), loc = new Vector3(), pt = new Vector3(), ow = new Vector3(), pr = new Vector3();
const ell = (y, k) => { const c = sm((y - 0.5) / 0.9); return [0.74 + 0.1 * c + 0.05 * k, 0.62 + 0.06 * c + 0.04 * k]; };
function hit(p, s, k) {
  loc.subVectors(p, SP).applyQuaternion(inv).multiplyScalar(1 / s); if (loc.y < -0.9 || loc.y > 1.4) return 0;
  const [a, b] = ell(loc.y, k); return Math.max(0, 1 - Math.hypot(loc.x / a, (loc.z - 0.07) / b));
}
/* dłoń nie wchodzi w udo ani w biodro (31.12): udo w spodenkach to walec wokół kości, grubszy z przodu (wymiary zmierzone na modelu, z zapasem na palce),
   biodra to elipsa tułowia; sprawdzany nadgarstek, kostki i końce palców. T: cel nadgarstka, qh: ułożenie dłoni w świecie; w out przesunięcie */
const lA = new Vector3(), lD = new Vector3(), lF = new Vector3(), lH = new Vector3(), lP = new Vector3(), lR = new Vector3(), lB = new Vector3(), qH = new Quaternion();
function legPush(f, T, qh, s, k, out) {
  out.set(0, 0, 0); lH.copy(Y).applyQuaternion(qh);
  for (let n = 0; n < 5; n++) {
    let bd = 0.004;
    for (const e of [0, 0.32, 0.62]) {
      lP.copy(T).add(out).addScaledVector(lH, e * s);
      for (const K of ["L", "R"]) {
        const g = f.legs[K]; lA.setFromMatrixPosition(g.hp.matrixWorld); lD.setFromMatrixPosition(g.kn.matrixWorld).sub(lA); lF.setFromMatrixColumn(g.hp.matrixWorld, 2).normalize();
        lR.subVectors(lP, lA); const v = clamp(lR.dot(lD) / lD.lengthSq(), -0.2, 1.02); lR.addScaledVector(lD, -v); const d = Math.max(1e-4, lR.length()), r = s * (0.39 + 0.12 * Math.max(0, lR.dot(lF) / d)); if (r - d > bd) { bd = r - d; lB.copy(lR).multiplyScalar(bd / d); }
      }
      const c = hit(lP, s, k); if (c > 0) { const g = 1 / Math.max(0.25, 1 - c) - 1; lR.set(loc.x * g, 0, (loc.z - 0.07) * g).multiplyScalar(s); const d = lR.length(); if (d > bd) { bd = d; lB.copy(lR).applyQuaternion(qP); } }
    }
    if (bd <= 0.004) break; out.add(lB);
  }
  return out;
}
/* ręka: o = {nd: kierunek wnętrza dłoni (świat), w: waga 0–1, flex: dodatkowe zgięcie, P: dłoń teraz, T: cel dłoni (świat), wt: waga celu, cont, dt} */
export function solve(f, L, o) {
  const h = f.hand[L], s = f.root.scale.x; if (!h.n0) h.n0 = h.n.clone();
  const w = o.nd ? o.w : 0, kk = o.cont ? 1 - Math.exp(-o.dt / (o.fast ? 0.05 : 0.13)) : 1;
  h.el.getWorldQuaternion(qE); let A = [0, 0]; if (w > 0) A = angles(h, qE, o.nd, h.al || 0);
  const al0 = A[0] * w, be0 = A[1] * w + (o.flex || 0); const lim = o.cont ? 12 * o.dt : 9; // nadgarstek najwyżej ~700°/s
  h.al = (h.al || 0) + clamp((al0 - (h.al || 0)) * kk, -lim, lim); h.be = (h.be || 0) + clamp((be0 - (h.be || 0)) * kk, -lim, lim);
  setWrist(h, h.al, h.be);
  // sięgnięcie i puszczenie piłki trwa ~0,15 s: waga i przesunięcie dłoni (o.P: dłoń z nagrania) zmieniają się z ograniczoną szybkością
  const wT = o.T ? o.wt : 0, wt = h.wr = o.cont ? (h.wr || 0) + clamp(wT - (h.wr || 0), -o.dt / (o.quick ? 0.10 : 0.18), o.dt / (o.quick ? 0.06 : 0.13)) : wT, dv = h.dv || (h.dv = new Vector3());
  if (wT > 0) u.subVectors(o.T, o.P); else u.set(0, 0, 0);
  u.sub(dv); const mx = (o.quick ? 42 : wT > 0.5 ? 18 : 11) * o.dt, ul = u.length(); if (o.cont && ul > mx) u.multiplyScalar(mx / ul); dv.add(u);
  h.sh.getWorldQuaternion(qS); S.setFromMatrixPosition(h.sh.matrixWorld); E.setFromMatrixPosition(h.el.matrixWorld); W.setFromMatrixPosition(h.hd.matrixWorld); h.sp.getWorldQuaternion(qP);
  inv.copy(qP).invert(); SP.setFromMatrixPosition(h.sp.matrixWorld);
  const act = wt > 0.001, k = f.build || 0, qSp = inv.clone(), la = a1.subVectors(E, S).length(), lb = b1.subVectors(W, E).length();
  for (let it = 0; it < 2; it++) {
    if (act) { T.copy(h.pc).multiplyScalar(s).applyQuaternion(h.hd.quaternion).applyQuaternion(qE); T.negate().add(o.P).add(dv); if (wt < 1) T.lerpVectors(W, T, sm(wt)); } else T.copy(W); // cel nadgarstka
    const hw = hit(T, s, k); if (hw > 0) { const g = 1 / Math.max(0.25, 1 - hw); loc.x *= g; loc.z = 0.07 + (loc.z - 0.07) * g; T.copy(loc).multiplyScalar(s).applyQuaternion(qP).add(SP); } // nadgarstek na zewnątrz tułowia
    let lg = false; if (o.leg) { const lp = h.lp || (h.lp = new Vector3()); if (it === 0) { legPush(f, T, qH.copy(qE).multiply(h.hd.quaternion), s, k, pt).sub(lp); const m = pt.length(), mx_ = 42 * o.dt; if (o.cont && m > mx_) pt.multiplyScalar(mx_ / m); lp.add(pt); } lg = lp.lengthSq() > 1e-5; if (lg) T.add(lp); } else if (h.lp) h.lp.set(0, 0, 0);
    u.subVectors(T, S); let d = u.length(); u.multiplyScalar(1 / Math.max(1e-6, d)); d = clamp(d, Math.abs(la - lb) + 0.02, la + lb - 0.004);
    a1.subVectors(E, S); pol.copy(a1).addScaledVector(u, -a1.dot(u)); if (pol.length() < 0.03) pol.set(0, -1, 0).addScaledVector(u, u.y); pol.normalize();
    const ca = clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    if (it === 0) { // łokieć odchodzi na bok tak mało, jak trzeba, żeby przedramię ominęło tułów
      ow.set(h.s, -0.15, -0.1).applyQuaternion(qP); ow.addScaledVector(u, -ow.dot(u)).normalize(); const fo = Math.atan2(c1.crossVectors(pol, ow).dot(u), pol.dot(ow));
      let bl = 0, bc = 9;
      for (let m = 0; m <= 6; m++) {
        pr.copy(pol).applyAxisAngle(u, fo * m / 6); b1.copy(S).addScaledVector(u, la * ca).addScaledVector(pr, la * sa); W.copy(S).addScaledVector(u, d); let c = hit(pt.lerpVectors(S, b1, 0.8), s, k) * 0.5;
        for (const v of [0, 0.25, 0.5, 0.72]) c = Math.max(c, hit(pt.lerpVectors(b1, W, v), s, k));
        if (c < bc - 0.01) { bc = c; bl = m / 6; } if (c < 0.04) break;
      }
      h.lm = o.cont ? (h.lm || 0) + clamp(bl - (h.lm || 0), -3 * o.dt, 9 * o.dt) : bl;
      if (!act && !(hw > 0) && !lg && h.lm < 0.002) return;
      W.setFromMatrixPosition(h.hd.matrixWorld); pol.applyAxisAngle(u, fo * h.lm);
    }
    b1.copy(S).addScaledVector(u, la * ca).addScaledVector(pol, la * sa); // nowy łokieć
    c1.subVectors(b1, S).normalize(); a1.normalize(); q1.setFromUnitVectors(a1, c1); n1.subVectors(W, E).applyQuaternion(q1).normalize(); qS.premultiply(q1);
    c1.copy(S).addScaledVector(u, d).sub(b1).normalize(); q2.setFromUnitVectors(n1, c1); qE.premultiply(q1).premultiply(q2);
    E.copy(b1); W.copy(S).addScaledVector(u, d);
    if (w > 0 && it === 0 && !o.cont) { A = angles(h, qE, o.nd, h.al); h.al = A[0] * w; h.be = A[1] * w + (o.flex || 0); }
    setWrist(h, h.al, h.be); if (!act) break;
  }
  h.sh.quaternion.copy(qSp).multiply(qS); h.el.quaternion.copy(qP.copy(qS).invert()).multiply(qE);
}
/* ręka omija obręcz i siatkę: gdy dłoń albo przedramię z nagrania weszłyby w kosz, cel dłoni przesuwa się na zewnątrz (na bok tej ręki,
   a gdy dłoń jest przed koszem, w stronę zawodnika). R: oś kosza {x, z}; ustawia o.T i o.wt; zwraca true, gdy coś zmienia */
const rq = new Vector3(), re = new Vector3(), rs = new Vector3(), ro = new Vector3(), rT = new Vector3(), rp = new Vector3(), rP = new Vector3();
const net = (y) => (y > 10.16 || y < 8.35 ? -9 : 0.75 - 0.3 * clamp((9.85 - y) / 1.45, 0, 1)); // promień siatki na tej wysokości
export function clearRim(f, L, P0, o, R) {
  const h = f.hand[L], P = rP.copy(P0); if (o.T && o.wt > 0) P.lerp(o.T, o.wt); // dłoń tam, dokąd idzie teraz (na piłkę albo z nagrania)
  rq.set(P.x - R.x, 0, P.z - R.z); if (P.y < 8.0 || rq.length() > 1.9) return false;
  E.setFromMatrixPosition(h.el.matrixWorld); S.setFromMatrixPosition(h.sh.matrixWorld);
  const deep = (Q) => { let v = -9; for (const k of [0.35, 0.55, 0.75, 0.9, 1, 1.08]) { rp.lerpVectors(E, Q, k); v = Math.max(v, (net(rp.y) + 0.17 - Math.hypot(rp.x - R.x, rp.z - R.z)) / Math.min(1, k)); } return v; };
  const V = deep(P); if (V < -0.35) return false;
  re.set(S.x - R.x, 0, S.z - R.z); if (re.length() < 0.2) re.set(1, 0, 0); re.normalize(); rs.set(re.z, 0, -re.x); // na bok; znak: strona tej ręki
  ro.set(h.s, 0, 0).applyQuaternion(h.sp.getWorldQuaternion(qP)); if (rs.dot(ro) < 0) rs.negate();
  const w = sm((rq.dot(re) + 0.25) / 0.7), l = rq.length(); ro.copy(rs).addScaledVector(re, 0.35).normalize().multiplyScalar(1 - w); if (l > 1e-3) ro.addScaledVector(rq, w / l); ro.normalize();
  let r = Math.max(l, 0.75 + 0.36); rT.set(R.x + ro.x * r, P.y, R.z + ro.z * r); for (let i = 0; i < 3; i++) { const v = deep(rT); if (v <= 0) break; r += v + 0.02; rT.set(R.x + ro.x * r, P.y, R.z + ro.z * r); }
  const k = sm((V + 0.35) / 0.4), g = o.T ? o.wt : 0; if (g > 0) rT.lerpVectors(o.T, rT, k); o.T = rT; o.wt = Math.max(g, k); return true;
}
/* palce: c zgięcie (0 wyprostowane, 1 pięść), sp rozstaw, th kciuk (0 luźno, 1 odwiedziony na piłce) */
const EXT = [-0.10, -0.16, -0.10], FL = [1.25, 1.55, 0.95], SPR = [0, 0.17, 0.04, -0.09, -0.24], XA = new Vector3(1, 0, 0), ZA = new Vector3(0, 0, 1);
export function fingers(f, L, c, sp, th, cont, dt, tri) { // tri: trzy palce w górze (sędzia przy rzucie za trzy), 0–1
  const h = f.hand[L], k = cont && h.fc ? 1 - Math.exp(-dt / 0.07) : 1, g = h.fc || (h.fc = [c, sp, th, tri || 0]);
  g[0] += (c - g[0]) * k; g[1] += (sp - g[1]) * k; g[2] += (th - g[2]) * k; g[3] += ((tri || 0) - g[3]) * k;
  if (h.fl && Math.abs(h.fl[0] - g[0]) + Math.abs(h.fl[1] - g[1]) + Math.abs(h.fl[2] - g[2]) + Math.abs(h.fl[3] - g[3]) < 0.004) return; h.fl = g.slice();
  h.f.forEach((F, i) => F.forEach((j, m) => {
    let x, z = 0; const c_ = g[0] + ((i === 0 ? 1.1 : i === 4 ? 1.05 : 0) - g[0]) * g[3];
    if (i === 0) { x = m === 0 ? 0.25 * c_ - 0.18 * g[2] : m === 1 ? 0.55 * c_ - 0.05 * g[2] : 0.8 * c_ - 0.1 * g[2]; if (m === 0) z = -h.s * 0.38 * g[2]; }
    else { x = EXT[m] + FL[m] * c_ * (0.92 + 0.05 * i); if (m === 0) z = -h.s * SPR[i] * (g[1] + (0.7 - g[1]) * g[3]); }
    q1.setFromAxisAngle(ZA, z); q2.setFromAxisAngle(XA, x); j.b.quaternion.copy(j.q0).multiply(q1).multiply(q2);
  }));
}
/* palce na piłce (30.12): każdy staw, od nasady do opuszka, zgina się dokładnie do zetknięcia z powierzchnią piłki (dotąd stałe kąty, więc kciuk
   wchodził do środka). C: środek piłki (świat), R: promień; działa, gdy dłoń po ustawieniu ręki (solve) jest przy piłce, i łagodnie wygasa z odległością */
const TIP = [0.115, 0.105, 0.105, 0.105, 0.078], RHO = [[0.056, 0.050, 0.043], [0.055, 0.044, 0.032], [0.055, 0.044, 0.032], [0.052, 0.042, 0.031], [0.045, 0.034, 0.025]];
const cL = new Vector3(), p0 = new Vector3(), p1 = new Vector3(), p2 = new Vector3(), qF = new Quaternion(), qT = new Quaternion(), qB = new Quaternion();
export function wrap(f, L, C, R, cont, dt) {
  const h = f.hand[L], W_ = h.wx || (h.wx = [0, 0, 0, 0, 0].map(() => [0, 0, 0])), k = cont ? 1 - Math.exp(-dt / 0.03) : 1; s = f.root.scale.x, r = R / s;
  if (Math.abs(f.root.position.x - C.x) + Math.abs(f.root.position.z - C.z) > 7) { h.ww = 0; return; }
  h.hd.updateWorldMatrix(true, false); mI.copy(h.hd.matrixWorld).invert(); cL.copy(C).applyMatrix4(mI); const w = 1 - sm((cL.distanceTo(h.pc) - r - 0.10) / 0.28);
  h.ww = cont ? (h.ww || 0) + (w - (h.ww || 0)) * k : w; if (h.ww < 0.02) return;
  h.f.forEach((F, i) => {
    p0.set(0, 0, 0); qF.identity();
    F.forEach((j, m) => {
      p0.add(p1.copy(j.b.position).applyQuaternion(qF)); const len = m < 2 ? F[m + 1].b.position : p1.copy(F[2].b.position).setLength(TIP[i]), z = m === 0 ? (i === 0 ? -h.s * 0.38 : -h.s * SPR[i] * 0.9) : 0, rr = r + RHO[i][m]; p2.copy(len);
      const lo = i === 0 ? [-0.95, -0.5, -0.45][m] : [-0.45, -0.3, -0.2][m], hi = i === 0 ? [0.5, 0.7, 0.8][m] : [0.9, 1.15, 0.8][m]; let x = lo, bx = lo, bd = -9, hit_ = false;
      for (; x <= hi; x += 0.09) { // od wyprostowanego do zgiętego; pierwsze zetknięcie (między krokami: z proporcji)
        qB.copy(qF).multiply(j.q0).multiply(q1.setFromAxisAngle(ZA, z)).multiply(q2.setFromAxisAngle(XA, x)); let d = 9; for (const u_ of [0.55, 1]) d = Math.min(d, p1.copy(p2).multiplyScalar(u_).applyQuaternion(qB).add(p0).distanceTo(cL) - rr);
        if (d >= 0) { bx = x; hit_ = true; bd = d; } else if (hit_) { bx += 0.09 * bd / (bd - d); break; } else if (d > bd) { bd = d; bx = x; }
      }
      if (hit_ && x > hi) bx = Math.min(hi, i === 0 ? [0, 0.15, 0.2][m] : [0.35, 0.5, 0.3][m]); // piłka poza zasięgiem palca: luźne zgięcie
      const a = W_[i][m]; W_[i][m] = cont ? a + clamp((bx - a) * k, -14 * dt, 14 * dt) : bx;
      qB.copy(j.q0).multiply(q1.setFromAxisAngle(ZA, z)).multiply(q2.setFromAxisAngle(XA, W_[i][m])); j.b.quaternion.slerp(qB, h.ww); h.fl = null;
      qF.multiply(j.b.quaternion);
    });
  });
}
/* obojczyk (tylko skóra barku, stawy bez zmian): unosi się, gdy ręka idzie powyżej barku */
export function clavicle(f) {
  for (const L of ["L", "R"]) {
    const h = f.hand[L]; a1.copy(Y).applyQuaternion(h.sh.quaternion); const e = Math.acos(clamp(-a1.y, -1, 1)); h.cl.quaternion.setFromAxisAngle(ZA, h.s * 0.36 * sm((e - 0.9) / 1.9));
    if (h.s1) for (const [b, k] of [[h.s1, 1 / 3], [h.s2, 2 / 3]]) { b.position.copy(h.sh.position); bark(h, k, b.quaternion); }
    if (h.sh3) { // miejsce stawu, kierunek ramienia i strona szyi dla wypełnienia barku (athlete2.js), w układzie postaci
      const i = L === "L" ? 0 : 1, u3 = h.sh3, J = u3.shJ.value[i], k = sm((e - 1.25) / 0.85); J.w = k; if (k <= 0) continue;
      mI.copy(h.root.matrixWorld).invert(); h.sh.updateWorldMatrix(true, false); mI.multiply(h.sh.matrixWorld); c1.setFromMatrixPosition(mI); J.x = c1.x; J.y = c1.y; J.z = c1.z;
      const A = u3.shA.value[i].copy(Y).transformDirection(mI), M = u3.shM.value[i]; mI.copy(h.root.matrixWorld).invert().multiply(h.sp.matrixWorld); M.set(-h.s, 0, 0).transformDirection(mI); M.addScaledVector(A, -M.dot(A)).normalize();
    }
  }
}
/* bark (etap 2): przy ręce nad głową staw idzie w górę i do środka, a mięsień naramienny obraca się tylko w części
   (kości pomocnicze 1/3 i 2/3 obrotu; te same wzory co w model/barki.py), więc bark się nie zapada */
export function raise(f) { for (const L of ["L", "R"]) { const h = f.hand[L]; if (!h.s1) continue; a1.copy(Y).applyQuaternion(h.sh.quaternion); const k = sm((Math.acos(clamp(-a1.y, -1, 1)) - 0.9) / 1.9); h.sh.position.set(h.s * (0.74 - 0.09 * k), 1.68 + 0.17 * k, 0); } }
function bark(h, f, out) {
  const g = h.s; qS.copy(h.sh.quaternion).multiply(h.q0i); if (qS.w < 0) qS.set(-qS.x, -qS.y, -qS.z, -qS.w); if (qS.w < 0.26 && -qS.x + g * qS.z < 0) qS.set(-qS.x, -qS.y, -qS.z, -qS.w); // ręka nad głową: zawsze droga przodem albo bokiem
  ax.set(qS.x, qS.y, qS.z); const m = ax.length(); if (m > 1e-6) ax.multiplyScalar(1 / m); else ax.set(1, 0, 0); q1.setFromAxisAngle(ax, 2 * Math.acos(clamp(qS.w, -1, 1)) * f);
  b1.copy(h.a0).applyQuaternion(qS); ax.crossVectors(h.a0, b1); const n = ax.length(), th = Math.atan2(n, h.a0.dot(b1)); if (n > 1e-6) ax.multiplyScalar(1 / n); else ax.set(0, 0, 1);
  q2.setFromAxisAngle(ax, th).invert().multiply(qS); let t = 2 * Math.atan2(q2.x * h.a0.x + q2.y * h.a0.y + q2.z * h.a0.z, q2.w); while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; if (t * g > 1.92) t -= g * 2 * Math.PI;
  q2.setFromAxisAngle(ax, th * f); q3.setFromAxisAngle(h.a0, t * f); q2.multiply(q3); out.copy(q1).slerp(q2, 0.5);
}
