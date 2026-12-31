/* Powtórki (30.12, etap 4): dwa albo trzy krótkie ujęcia z bliska, w zwolnionym tempie, z nieostrym tłem.
   Wykończenie przy koszu: kamera jedzie obok nadbiegającego zawodnika (przy alley-oopie: podającego), potem kosz: z linii końcowej, z boku, z góry albo spod siatki.
   Rzut z dystansu: twarz i dłonie strzelca, lot piłki zza jego pleców, siatka z bliska.
   Stronę i kąt wybiera raz na akcję rachunek zasłonięć (zawodnicy i sędziowie na swoich torach), więc odtworzenie jest zawsze takie samo.
   Pozycje w układzie planu (atak na kosz P.RX, P.RZ); czasy w sekundach akcji; vf(t): tempo w danej chwili (zwolnienie przy samym wykończeniu). */
import {Vector3} from "three";

export function makeReplay({P, F, fx, fz, simSec, simAt, refPath}) {
  const V3 = (x, y, z) => ({x, y, z}), R = P.V(P.RX, P.RZ), rot = (v, a) => P.V(v.x * Math.cos(a) - v.z * Math.sin(a), v.x * Math.sin(a) + v.z * Math.cos(a));
  const smP = (tr, t) => { let x = 0, z = 0; for (const d of [-0.2, -0.1, 0, 0.1, 0.2]) { const q = tr.at(t + d); x += q.x / 5; z += q.z / 5; } return P.V(x, z); }; // wygładzony tor
  const W = (pl, x, y, z) => new Vector3(fx(pl, x), y, fz(pl, z));

  function others(pl, t, who) { // kto może zasłonić (układ planu): wszyscy poza bohaterem ujęcia
    const S = simSec(pl), o = []; for (const [k, tr] of [["S", pl.SC], ["P", pl.solo ? null : pl.PA], ["O", pl.OB], ["X", pl.XA]]) if (tr && k !== who) o.push(tr.at(t));
    for (let k = 0; k < S.nA; k++) { const q = simAt(S, k, t); if (q) o.push(q); }
    for (const [x, z] of refPath(pl, t)) o.push(P.V(fx(pl, x), fz(pl, z))); return o; // fx i fz są swoją odwrotnością
  }
  /* koszt ustawienia w chwili t: zasłonięte cele (głowa, klatka, kosz), kamera w kimś, w konstrukcji kosza albo poza halą */
  function cost(pl, C, tg, B) {
    let c = 0; if (C.x > 91 && Math.abs(C.z - 25) < 2.4 && C.y < 13) c += 3; if (C.x > 98.2 || C.z < -4.4 || C.z > 55.5) c += 0.8;
    const T0 = tg[0][0], D = Math.hypot(T0.x - C.x, T0.z - C.z) || 1, ux = (T0.x - C.x) / D, uz = (T0.z - C.z) / D;
    for (const q of B) { const X = q.x - C.x, Z = q.z - C.z, d = Math.hypot(X, Z), al = X * ux + Z * uz, la = Math.abs(X * uz - Z * ux); if (d < 4.4 && C.y < 8.5) c += (4.4 - d) * 0.6;
      if (C.y < 8.5 && al > 0.5 && al < 0.85 * D) c += 0.75 * (1 - al / D) * (1 - P.sm((la - 0.9 - 0.27 * al) / 0.5)); } // duża postać na pierwszym planie
    for (const [T, w] of tg) { let m = 0; for (const q of B) { const dx = T.x - C.x, dz = T.z - C.z, L2 = dx * dx + dz * dz || 1, u = ((q.x - C.x) * dx + (q.z - C.z) * dz) / L2; if (u < 0.05 || u > 0.93) continue; const y = C.y + u * (T.y - C.y); if (y > 7.2) continue; m = Math.max(m, 1 - P.sm((Math.hypot(C.x + dx * u - q.x, C.z + dz * u - q.z) - 0.75) / 0.8)); } c += w * m; }
    return c;
  }
  function pick(pl, sh, list, tg, who) { // najmniej zasłonięty kandydat; pen: kara za gorszy kąt (kolejność upodobań)
    const ts = [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1].map((u) => sh.a + (sh.b - sh.a) * u), Bs = ts.map((t) => others(pl, t, who)); let bc = 1e9;
    if (TEST && api.only && list.some((q) => q.nm === api.only)) list = list.filter((q) => q.nm === api.only); // testy
    for (const q of list) { const c = ts.reduce((s, t, i) => s + cost(pl, q.cam(t), tg(t), Bs[i]) * (i > 3 ? 1.4 : 0.7), 0) / ts.length + (q.pen || 0); // koniec ujęcia (podanie, wyjście w górę) waży więcej
      if (TEST && api.log) (sh.all = sh.all || []).push([q.nm, q.g, +c.toFixed(2), +(q.pen || 0).toFixed(2)]); if (c < bc) { bc = c; sh.c = q; } }
    sh.cost = +bc.toFixed(2); return sh;
  }
  /* kadr z piłką: stałe przesunięcie w bok i kąt widzenia dobrane do całego ujęcia (bez „oddychania” obiektywu), żeby kozłowana piłka nie uciekała za brzeg */
  function fit(pl, sh, tr, max) {
    const X = [], me = sh.who; let D = 0; for (let i = 0; i <= 24; i++) { const t = sh.a + (sh.b - sh.a) * i / 24, q = smP(tr, t), C = sh.c.cam(t), ex = q.x - C.x, ez = q.z - C.z, d = Math.hypot(ex, ez) || 1, r = P.V(-ez / d, ex / d); D += d / 25;
      const g = pl.B.find((x) => t >= x.a && t < x.b); if (!g || g.w !== me || g.k !== "drib" && g.k !== "hold") continue;
      const p0 = tr.at(t - 0.1), p1 = tr.at(t + 0.1), v = P.V((p1.x - p0.x) / 0.2, (p1.z - p0.z) / 0.2), sp = P.len(v), u = sp > 4 ? P.nrm(v) : P.nrm(P.sub(R, q)), al = g.k === "hold" ? 0.8 : Math.min(2.7, 1.3 + 0.08 * sp), la = g.k === "hold" ? 0.3 : 1.5, f = (u.x * r.x + u.z * r.z) * al, h = Math.abs(-u.z * r.x + u.x * r.z) * la; X.push(f - h, f + h); } // kozłowana piłka: 1,3–2,7 stopy przed zawodnikiem, do 1,5 w bok (zmierzone w silniku)
    X.sort((x, y) => x - y); const at = (k) => X[Math.round((X.length - 1) * k)], lo = X.length ? Math.min(-0.95, at(0.06) - 0.55) : -0.95, hi = X.length ? Math.max(0.95, at(0.94) + 0.55) : 0.95;
    sh.off = Math.max(-1.4, Math.min(1.4, (lo + hi) / 2)); const h = Math.max(hi - sh.off, sh.off - lo); sh.fv = Math.min(max, Math.max(sh.c.fv, Math.atan(h / (D * 0.8)) * 360 / Math.PI)); return sh;
  }
  const body = (pl, tr, me) => (t) => { const q = tr.at(t), j = me && t > pl.tR - 0.35 && t < pl.tR + 0.45 ? 1.6 : 0; return [[V3(q.x, 6.0 + j, q.z), 1.3], [V3(q.x, 4.4 + j, q.z), 1], [V3(q.x, 2.6 + j, q.z), 0.35]]; };
  const ramp = (c, w0, w1, v0, v1, v2) => (t) => t < c ? v0 + (v1 - v0) * P.sm((t - (c - w0)) / (w0 * 0.7)) : v1 + (v2 - v1) * P.sm((t - c - w1 * 0.4) / (w1 * 0.6)); // tempo: v0 → v1 (najwolniej w chwili c) → v2

  function shots(pl, r) {
    if (pl.rsh) return pl.rsh; const f = pl.p.f, rim = "dlfh".indexOf(f) >= 0, mk = pl.ev.make, tR = pl.tR, o = [], t0 = pl.t0 != null ? pl.t0 : -0.25, G = r % 2 ? [1, -1] : [-1, 1];
    if (rim) {
      const oop = !pl.solo && pl.tC - pl.tP > 0.35 && tR - pl.tC < 0.45, cut = oop ? pl.tP + 0.10 : tR - 0.55, A = {k: oop ? "pass" : "ride", a: Math.max(t0, oop ? pl.tP - 0.95 : tR - 1.78), b: cut, vf: () => 0.52, who: oop ? "P" : "S"};
      if (A.b - A.a > 0.4) {
        const tr = oop ? pl.PA : pl.SC, p0 = tr.at(A.a), p1 = tr.at(A.b), dv = P.sub(p1, p0), run = P.len(dv) > 3.5, D = oop ? P.nrm(P.sub(pl.SC.at(pl.tC), tr.at(pl.tP))) : (run ? P.nrm(dv) : P.nrm(P.sub(R, p1))), N = P.prp(D);
        // [w przód, w bok, wysokość, kara, kąt widzenia]: z przodu pod kątem, z boku, w pogoni za plecami
        const K = {front: [[7.6, 9.4, 4.2, 0, 34], [9.6, 6.6, 4.2, 0.06, 34]], side: [[2.4, 12.0, 3.8, 0, 34], [-1.0, 12.4, 4.0, 0.1, 34]], chase: [[-8.2, 4.4, 4.6, 0, 40], [-7.0, 6.4, 4.4, 0.06, 40]], pass: [[10.0, 5.6, 5.0, 0, 36], [8.0, 8.6, 4.8, 0.05, 36], [11.2, 2.4, 5.2, 0.08, 36], [3.0, 11.6, 4.4, 0.16, 36], [-2.0, 11.8, 4.4, 0.3, 36]]};
        const seq = oop ? ["pass"] : !run ? ["front", "side"] : [["front", "side", "chase"], ["side", "front", "chase"], ["chase", "front", "side"]][r % 3], L = [];
        seq.forEach((k, i) => { for (const [al, lat, y, pen, fv] of K[k]) for (const g of G) L.push({nm: k, fv, D, pen: pen + i * 0.22 + (g === G[1] ? 0.03 : 0), cam: (t) => { const q = smP(tr, t), z = 1.04 - 0.12 * P.cl((t - A.a) / (A.b - A.a)); return V3(q.x + (D.x * al + N.x * lat * g) * z, y, q.z + (D.z * al + N.z * lat * g) * z); }}); });
        o.push(fit(pl, pick(pl, A, L, body(pl, tr, !oop), A.who), tr, A.c.nm === "chase" ? 44 : 42));
      }
      const s0 = pl.SC.at(tR - 0.6), g0 = s0.z > P.RZ ? 1 : -1, dunk = f === "d", B = {k: "rim", a: o.length ? cut : tR - 0.9, b: mk + 0.78, who: "S", vf: ramp(mk, oop ? 0.42 : 0.34, 0.5, 0.50, dunk ? 0.27 : 0.32, 0.52)};
      const K = {low: (g) => [V3(97.4, 2.4, 25 + 12.4 * g), 36, 0.42], side: (g) => [V3(P.RX - 3.4, 6.4, 25 + 14.0 * g), 38, 0.36], jib: (g) => [V3(P.RX - 1.2, 15.4, 25 + 9.6 * g), 41, 0.42], under: (g) => [V3(95.4, 1.1, 25 + 8.8 * g), 49, 0.44], glass: (g) => [V3(P.RX + 6.6, 12.9, 25 + 2.3 * g), 46, 0.5]};
      const seq = dunk ? [["side", "low", "jib"], ["jib", "side", "low"], ["low", "jib", "side"], ["under", "jib", "side"], ["glass", "side", "low"]][r % 5] : [["side", "low", "jib"], ["low", "side", "jib"], ["jib", "side", "low"]][r % 3], L = [];
      const s1 = pl.SC.at(tR - 0.1), fw = P.nrm(P.sub(R, P.len(P.sub(R, s1)) > 1 ? s1 : s0)), rt = P.V(-fw.z, fw.x); // kończy prawą ręką: z lewej strony ręka nie zasłania twarzy
      seq.forEach((k, i) => { for (const g of [-g0, g0]) { const [C, fv, mx] = K[k](g), e = P.nrm(P.V(C.x - s1.x, C.z - s1.z)); L.push({nm: k, g, fv, mx, pen: i * 0.18 + (g === g0 ? 0.05 : 0) + (k === "jib" || k === "glass" ? 0.08 : k === "side" ? 0.30 : 0.44) * Math.max(0, e.x * rt.x + e.z * rt.z), cam: () => C}); } });
      const bd = body(pl, pl.SC, true); o.push(pick(pl, B, L, (t) => [...bd(t), [V3(P.RX, 10, P.RZ), 1.1]], "S"));
    } else {
      const s0 = pl.SC.at(tR), fl = mk - 0.30 - (tR + 0.14), d = P.nrm(P.sub(R, s0)), n = P.prp(d), A = {k: "face", a: Math.max(t0, tR - 1.12), b: fl > 0.3 ? tR + 0.14 : mk - 0.34, who: "S", vf: ramp(tR - 0.02, 0.4, 0.3, 0.52, 0.32, 0.4)};
      let L = []; for (const [a, dist, y, pen] of [[0.55, 10.2, 5.2, 0], [0.85, 10.2, 5.1, 0.04], [1.2, 10.4, 5.0, 0.12], [1.6, 10.6, 5.0, 0.24], [0.25, 10.8, 5.4, 0.12]]) for (const g of G) L.push({nm: "face" + a, fv: 36, pen: pen + (g === G[1] ? 0.03 : 0), cam: (t) => { const q = smP(pl.SC, Math.min(t, tR)), w = P.cl((t - A.a) / (A.b - A.a)), e = rot(d, g * (a + 0.16 * (w - 0.5))), dd = dist * (1.08 - 0.15 * w); return V3(q.x + e.x * dd, y, q.z + e.z * dd); }});
      o.push(pick(pl, A, L, body(pl, pl.SC, true), "S"));
      if (fl > 0.3) { // lot piłki zza pleców
        const B = {k: "fly", a: A.b, b: mk - 0.30, who: "S", vf: () => (fl > 0.7 ? 0.62 : 0.5)}; L = []; for (const g of G) for (const lat of [1.9, 3.2]) L.push({nm: "fly", fv: 50, s0, pen: lat > 3 ? 0.06 : 0, cam: () => V3(s0.x - d.x * 10.5 + n.x * lat * g, 5.4, s0.z - d.z * 10.5 + n.z * lat * g)});
        o.push(pick(pl, B, L, () => [[V3(P.RX, 10, P.RZ), 1.4], [V3(s0.x, 5, s0.z), 0.8]], "S"));
      }
      const g0 = s0.z > P.RZ ? 1 : -1, C = {k: "net", a: o[o.length - 1].b, b: mk + 0.64, who: "", vf: ramp(mk + 0.10, 0.25, 0.4, 0.5, 0.30, 0.5)}; L = [];
      for (const [x, y, z, pen, fv] of [[-5.4, 7.6, 3.4, 0, 36], [-4.2, 6.6, 5.2, 0.05, 36], [-2.0, 14.2, 6.2, 0.12, 36], [-6.4, 8.6, 0.8, 0.1, 35]].map((q, i, a) => a[(i + r) % 2 === 0 || i > 1 ? i : 1 - i])) for (const g of [-g0, g0]) L.push({nm: "net", fv, pen, cam: () => V3(P.RX + x, y, P.RZ + z * g)});
      o.push(pick(pl, C, L, () => [[V3(P.RX, 9.6, P.RZ), 2]], ""));
    }
    for (const q of o) { const n = 40, h = (q.b - q.a) / n; q.tt = [0]; q.d = 0; for (let i = 0; i < n; i++) { q.d += h / q.vf(q.a + (i + 0.5) * h); q.tt.push(q.d); } } // tabela: czas na ekranie → chwila akcji
    return (pl.rsh = o);
  }
  const dur = (L) => L.reduce((c, q) => c + q.d, 0);
  function at(L, st) { // chwila akcji po st sekundach powtórki
    let i = 0; while (i < L.length - 1 && st >= L[i].d) st -= L[i++].d; const q = L[i], n = q.tt.length - 1; let k = 0; while (k < n - 1 && q.tt[k + 1] < st) k++;
    return Math.min(q.b - 1e-4, q.a + (q.b - q.a) / n * (k + P.cl((st - q.tt[k]) / (q.tt[k + 1] - q.tt[k]))));
  }

  const hd = new Vector3(), pv = new Vector3();
  function cam(pl, t, b, sh, r) {
    const q = sh.c, c = q.cam(t), bw = W(pl, b[0], b[1], b[2]), who = sh.who === "P" ? F.pa : F.sc, u = P.cl((t - sh.a) / (sh.b - sh.a)), pos = W(pl, c.x, c.y, c.z); let look, fov = sh.fv || q.fv, f, z = 5, rad = 8, kl = 8; who.head.getWorldPosition(hd); who.pelvis.getWorldPosition(pv);
    if (sh.k === "ride" || sh.k === "pass") { // sylwetka od kolan po głowę, miejsce przed biegnącym
      const pa = sh.k === "pass", D = q.D; look = new Vector3(pv.x, P.lerp(3.95, pv.y + 0.65, 0.6), pv.z); if (!pa) look.add(new Vector3(D.x * (pl.left ? -1 : 1), 0, D.z * (pl.left ? -1 : 1)).multiplyScalar(q.nm === "chase" ? 2.5 : 0.25)); else { look.lerp(bw, 0.12); look.y += 0.4 * P.sm((t - pl.tP + 0.5) / 0.4); } if (q.nm === "chase") look.y += 0.9; f = pos.distanceTo(pv); look.y = Math.max(look.y, hd.y + 0.72 - 0.78 * f * Math.tan(fov * Math.PI / 360)); kl = 14; // miejsce nad głową, także u najwyższych
    } else if (sh.k === "rim") {
      const rw = W(pl, P.RX, 9.7, P.RZ), k = P.sm((t - (pl.tR - 0.45)) / 0.4), bc = bw.clone(); bc.y = P.cl((bc.y - 4) / 7) * 7 + 4; look = new Vector3(pv.x, pv.y + 1.3, pv.z).lerp(rw, q.mx * (0.5 + 0.5 * k)); look.add(bc.sub(look).multiplyScalar(0.12).clampLength(0, 1.0)); fov = q.fv * (1 - 0.06 * P.sm(u * 1.2)); f = pos.distanceTo(pv); z = Math.max(5, pos.distanceTo(rw) - f + 3); kl = 7;
    } else if (sh.k === "face") {
      const k = P.sm((t - (pl.tR - 0.6)) / 0.4); look = new Vector3(pv.x, P.lerp(pv.y + 1.35, hd.y + 0.75, k), pv.z); look.add(bw.clone().sub(look).multiplyScalar(0.08 + 0.10 * k * (t < pl.tR + 0.05 ? 1 : 0.4)).clampLength(0, 0.62)); /* piłka w rękach podającego, daleko z boku, nie wypycha strzelca z kadru */ f = pos.distanceTo(hd); z = 3.5; rad = 9;
    } else if (sh.k === "fly") { // strzelec u dołu, kosz i lot piłki nad nim
      const s0 = q.s0, rw = W(pl, P.RX, 9.6, P.RZ), k = P.sm(u * 1.25), x = P.lerp(s0.x, P.RX, 0.42), y = P.lerp(s0.z, P.RZ, 0.42), h = Math.hypot(x - c.x, y - c.z), el = Math.atan2(b[1] - c.y, Math.hypot(b[0] - c.x, b[2] - c.z)); fov = q.fv - 5 * k; look = W(pl, x, c.y + h * Math.tan(Math.max(0.09, Math.min(0.24, el + 0.10 - fov * Math.PI / 360))), y); // piłka w najwyższym punkcie lotu zostaje w kadrze
      f = P.lerp(pos.distanceTo(hd), pos.distanceTo(rw), P.sm(k * 1.3)); z = P.lerp(5, 9, k); rad = 7;
    } else { const rw = W(pl, P.RX, 9.45, P.RZ), bc = bw.clone().sub(rw); bc.setLength(Math.min(3.4, bc.length() || 0.01)); const e = P.sm((t - (pl.ev.make - 0.16)) / 0.2); look = rw.clone().addScaledVector(bc, P.lerp(0.42, 0.14, e) * (1 - P.sm((u - 0.6) / 0.3))); look.y -= 0.35 * e; fov = q.fv * P.lerp(1.24, 0.98, e) * (1 - 0.04 * u); f = pos.distanceTo(rw); z = 2.6; rad = 9; } // siatka z bliska
    if (sh.off) { const X = pv.x - pos.x, Z = pv.z - pos.z, d = Math.hypot(X, Z) || 1; look.x -= Z / d * sh.off; look.z += X / d * sh.off; } // miejsce na piłkę z boku
    pos.add(new Vector3(Math.sin(t * 5.1 + r) * 0.05, Math.sin(t * 6.7 + 2 * r) * 0.04, Math.sin(t * 4.3 + 3 * r) * 0.05)); // ręka operatora
    return {pos, look, fov, safe: sh.k === "ride" || sh.k === "pass" || sh.k === "face" ? 0.60 : sh.k === "rim" ? 0.80 : 0, rig: q.nm === "low" || q.nm === "under" ? 1.5 : 1, who, kl, dof: {f, k: 1, z, r: rad}};
  }
  const api = {shots, dur, at, cam, occ: (pl, t, who, C, tg) => cost(pl, C, tg, others(pl, t, who)), only: null, log: false}; return api;
}
