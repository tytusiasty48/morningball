/* Stopy na parkiecie (30.12, etap 3): nagrania ruchu mają inną wysokość kostki niż but, więc stopy wisiały albo wchodziły w podłogę.
   Miednica schodzi albo podnosi się tak, by stopa podporowa stała na parkiecie; stopa, która i tak by w niego weszła, unosi się (zgina kolano),
   a przy odbiciu palce zostają na parkiecie i zgina się przód buta. W powietrzu nic się nie zmienia. */
import {Quaternion, Vector3} from "three";
const H = new Vector3(), K = new Vector3(), A = new Vector3(), T = new Vector3(), u = new Vector3(), a = new Vector3(), b = new Vector3(), p = new Vector3(), q1 = new Quaternion(), q2 = new Quaternion(), qh = new Quaternion(), qk = new Quaternion(), qa = new Quaternion(), qp = new Quaternion(), XA = new Vector3(1, 0, 0);
const cl = (x, l, h) => Math.max(l, Math.min(h, x)), PT = [[0.02, -0.225, 0.76], [0.02, -0.282, 0.47], [0.02, -0.282, -0.22]]; // czubek, podbicie, pięta (układ kostki, stopy)
const ys = (f, L) => PT.map((q) => p.fromArray(q).applyMatrix4(f.legs[L].an.matrixWorld).y);
/* przesuwa kostkę o (dx, d, dz) w świecie: dwa stawy, ta sama płaszczyzna kolana, stopa zachowuje ustawienie */
function lift(f, L, d, dx, dz) {
  const l = f.legs[L]; H.setFromMatrixPosition(l.hp.matrixWorld); K.setFromMatrixPosition(l.kn.matrixWorld); A.setFromMatrixPosition(l.an.matrixWorld); T.copy(A); T.y += d; T.x += dx || 0; T.z += dz || 0;
  const la = a.subVectors(K, H).length(), lb = b.subVectors(A, K).length(); u.subVectors(T, H); const r = cl(u.length(), Math.abs(la - lb) + 0.02, la + lb - 0.004); u.normalize();
  p.copy(a).addScaledVector(u, -a.dot(u)); if (p.length() < 0.02) p.set(Math.sin(f.yaw), 0, Math.cos(f.yaw)).addScaledVector(u, -p.dot(u)); p.normalize();
  const c = cl((la * la + r * r - lb * lb) / (2 * la * r), -1, 1), s = Math.sqrt(1 - c * c); l.hp.getWorldQuaternion(qh); l.kn.getWorldQuaternion(qk); l.an.getWorldQuaternion(qa); l.hp.parent.getWorldQuaternion(qp);
  a.normalize(); p.multiplyScalar(la * s).addScaledVector(u, la * c).normalize(); q1.setFromUnitVectors(a, p); // udo
  b.normalize().applyQuaternion(q1); K.copy(H).addScaledVector(p, la); T.copy(H).addScaledVector(u, r).sub(K).normalize(); q2.setFromUnitVectors(b, T); // podudzie
  qh.premultiply(q1); qk.premultiply(q1).premultiply(q2); l.hp.quaternion.copy(qp.invert()).multiply(qh); l.kn.quaternion.copy(qh.invert()).multiply(qk); l.an.quaternion.copy(qk.invert()).multiply(qa);
}
/* stopa podporowa stoi (30.12): nagranie biegu ma średnio dobrą szybkość, ale w trakcie podparcia stopa sunęła raz w przód, raz w tył (do 1/3 szybkości
   biegu). Punkt styku (podbicie albo pięta) zostaje w miejscu, noga dogina się do niego; po oderwaniu stopy przesunięcie wygasa w locie */
const CP = [PT[1], PT[2]], c0 = new Vector3(), c1 = new Vector3(), tv = new Vector3();
function lock(f, L, st, cont, dt, fly, vr) {
  const k = st.k || (st.k = {on: false, bl: false, j: 0, y: 0, P: new Vector3(), o: new Vector3(), A: [new Vector3(), new Vector3()], has: false}), M = f.legs[L].an.matrixWorld, s = f.root.scale.x;
  c0.fromArray(CP[0]).applyMatrix4(M); c1.fromArray(CP[1]).applyMatrix4(M);
  if (!cont || !k.has || dt < 1e-5) { if (dt >= 1e-5 || !k.has) { k.o.set(0, 0, 0); k.y = 0; k.on = k.bl = false; k.has = true; k.A[0].copy(c0); k.A[1].copy(c1); } if (k.o.lengthSq() > 1e-5 || k.y < -0.003) lift(f, L, k.y, k.o.x, k.o.z); return; }
  const q = c0.y <= c1.y ? 0 : 1, C = q ? c1 : c0, v = Math.hypot(C.x - k.A[q].x, C.z - k.A[q].z) / dt, lim = (vr < 1.5 ? 0.38 : 0.55) * s;
  if (k.bl && k.o.length() < 0.06) k.bl = false;
  if (!fly && !k.bl && C.y < (k.on ? 0.13 : 0.08) * s && v < 0.6 * vr + 1.8) {
    if (!k.on || k.j !== q) { k.on = true; k.j = q; k.P.copy(C).add(k.o); } // początek podparcia albo przetoczenie z pięty na podbicie
    tv.subVectors(k.P, C); tv.y = 0; if (tv.length() > lim) { k.on = false; k.bl = true; } else k.o.copy(tv);
  } else k.on = false;
  if (!k.on) k.o.multiplyScalar(Math.exp(-dt / (k.bl ? 0.10 : 0.07)));
  k.A[0].copy(c0); k.A[1].copy(c1); const l = k.o.length(), ty = k.on ? -Math.max(0, C.y - 0.01) : 0; k.y += cl(ty - k.y, -1.6 * dt, 1.6 * dt); if (l > 0.003 || k.y < -0.003) lift(f, L, k.y + (k.bl ? Math.min(0.10, l * 0.4) : 0), k.o.x, k.o.z); // za daleko: krótki krok, nie sunięcie
}
export function ground(f, cont, dt, air) { // air: lot z nagrania albo skok z planu (miednica zostaje)
  const m = f.mo || (f.mo = {}), s = f.root.scale.x; f.root.updateMatrixWorld(true); let y = {L: ys(f, "L"), R: ys(f, "R")};
  const h = Math.min(y.L[1], y.L[2], y.R[1], y.R[2]) - f.root.position.y, fly = air || f.root.position.y > 0.04;
  const vr = cont && m.gx != null && dt > 1e-5 ? Math.hypot(f.root.position.x - m.gx, f.root.position.z - m.gz) / dt : 0; if (dt > 1e-5 || m.gx == null) { m.gx = f.root.position.x; m.gz = f.root.position.z; }
  if (!cont || m.gm == null) { m.gm = fly ? 0.05 : cl(h, -0.2, 0.45); m.go = -m.gm; m.gu = 0; m.jt = 0; m.gh = h; }
  else {
    m.gu = fly || h < m.gm + 0.07 ? 0 : (m.gu || 0) + dt; // jak długo żadna stopa nie dotyka parkietu
    if (h < m.gm + 0.07) m.jt = 0; else if (m.jt > 0 || (vr > 8 && dt > 1e-5 && (h - m.gh) / dt > 2.2)) m.jt = (m.jt || 0) + dt; // w biegu obie stopy szybko w górę: odbicie, biodra nie idą za stopami
    const run = cl((vr - 7) / 3, 0, 1), jmp = m.jt > 0 && m.jt < 0.3, k = jmp ? 0 : Math.max(1 - run, cl((m.gu - 0.2) / 0.1, 0, 1)); // w marszu zawsze jedna stopa stoi; w biegu lot trwa najwyżej ~0,2 s
    if (!fly && !jmp && (h < m.gm + 0.2 || k > 0)) m.gm = h < m.gm ? Math.max(h, m.gm - (1.6 + k) * dt) : Math.min(h, m.gm + (0.5 + 2.3 * k) * dt);
    m.gh = h; const t = -cl(m.gm, -0.16, 0.5), g = (0.9 + 1.1 * k) * dt; m.go += cl(t - m.go, -g, g);
  }
  if (Math.abs(m.go) > 0.002) { f.pelvis.position.y += m.go / s; f.root.updateMatrixWorld(true); y = {L: ys(f, "L"), R: ys(f, "R")}; }
  for (const L of ["L", "R"]) {
    const v = y[L], low = Math.min(v[1], v[2]), st = m["f" + L] || (m["f" + L] = {d: 0, t: 0}), need = low < 0 ? -low : 0; // stopa w podłodze: w górę od razu, w dół łagodnie
    st.d = !cont || need > st.d ? need : Math.max(need, st.d - 1.5 * dt); if (st.d > 0.003) { lift(f, L, st.d); f.legs[L].hp.updateMatrixWorld(true); }
    lock(f, L, st, cont, dt, fly, vr); f.legs[L].hp.updateMatrixWorld(true);
    const tb = f.legs[L].to; if (!tb) continue;
    const w = ys(f, L), k = 1 - cl((w[1] - 0.10) / 0.22, 0, 1), th = w[0] < 0.01 ? Math.asin(cl((0.01 - w[0]) / (0.31 * s), 0, 0.8)) * k : 0; // przód buta zgina się na parkiecie
    st.t = !cont ? th : st.t + cl(th - st.t, -9 * dt, 14 * dt); tb.quaternion.setFromAxisAngle(XA, -st.t);
  }
}
