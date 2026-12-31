/* Zawodnik 3D, etap 1: prosty manekin ze stawami (bez twarzy), stroje w barwach drużyny, numer z danych.
   Przód postaci = +Z, lewa strona = +X. Kąty: rx < 0 unosi rękę/nogę do przodu, kolano zgina się przy rx > 0. */
import {Group, Object3D, Mesh, CapsuleGeometry, SphereGeometry, CylinderGeometry, BoxGeometry, PlaneGeometry,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace} from "three";

let G = null;
function geos() {
  if (G) return G;
  G = {
    uarm: new CapsuleGeometry(0.165, 0.84, 4, 12), farm: new CapsuleGeometry(0.14, 0.8, 4, 12),
    hand: new SphereGeometry(0.155, 12, 10), thigh: new CapsuleGeometry(0.25, 1.05, 4, 14),
    shin: new CapsuleGeometry(0.19, 1.1, 4, 12), torso: new CapsuleGeometry(0.5, 0.78, 6, 18),
    shorts: new CylinderGeometry(0.6, 0.66, 0.78, 18), sleeve: new CylinderGeometry(0.33, 0.37, 0.8, 14),
    head: new SphereGeometry(0.355, 22, 18), neck: new CapsuleGeometry(0.15, 0.22, 3, 10),
    shoe: new BoxGeometry(0.44, 0.27, 0.98), sock: new CylinderGeometry(0.2, 0.19, 0.42, 12),
    num: new PlaneGeometry(0.66, 0.66),
  };
  return G;
}

function numTex(n, fill, edge) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  x.font = "900 " + (String(n).length > 1 ? 86 : 100) + "px Figtree, Arial Black, Arial, sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  x.lineWidth = 10;
  x.strokeStyle = edge;
  x.strokeText(String(n), 64, 70);
  x.fillStyle = fill;
  x.fillText(String(n), 64, 70);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function joint(parent, x, y, z) {
  const o = new Object3D();
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function part(parent, geo, mat, x, y, z, sx, sy, sz) {
  const m = new Mesh(geo, mat);
  m.position.set(x || 0, y || 0, z || 0);
  if (sx) m.scale.set(sx, sy, sz);
  m.castShadow = true;
  parent.add(m);
  return m;
}

/* opts: {jersey, trim, num, numFill, numEdge, skin, shoe, suit} */
export function makeFigure(opts) {
  const g = geos();
  const skin = new MeshStandardMaterial({color: opts.skin || "#8d5a3b", roughness: 0.62, metalness: 0});
  const cloth = new MeshStandardMaterial({color: opts.jersey, roughness: 0.78, metalness: 0});
  const limb = opts.suit ? cloth : skin; // trener: garnitur zamiast gołych rąk i nóg
  const sockM = new MeshStandardMaterial({color: opts.suit ? "#14161b" : "#f2f2f2", roughness: 0.9});
  const shoeM = new MeshStandardMaterial({color: opts.shoe || "#151515", roughness: 0.55});
  const root = new Group();
  const pelvis = joint(root, 0, 3.3, 0);
  part(pelvis, g.shorts, cloth, 0, -0.1, 0, 1, 1, 0.74);
  const spine = joint(pelvis, 0, 0.2, 0);
  part(spine, g.torso, cloth, 0, 0.92, 0, 1.28, 1, 0.76);
  if (opts.num !== undefined && opts.num !== "") {
    const nm = new MeshStandardMaterial({map: numTex(opts.num, opts.numFill || "#ffffff", opts.numEdge || "#111"),
      transparent: true, alphaTest: 0.45, roughness: 0.8});
    const f = part(spine, g.num, nm, 0, 1.1, 0.4);
    f.castShadow = false;
    const b = part(spine, g.num, nm, 0, 1.15, -0.4);
    b.rotation.y = Math.PI;
    b.castShadow = false;
  }
  const neck = joint(spine, 0, 1.84, 0);
  part(neck, g.neck, skin, 0, 0.12, 0);
  const head = joint(neck, 0, 0.5, 0.02);
  part(head, g.head, skin, 0, 0, 0, 0.92, 1.06, 1);
  const arms = {};
  for (const s of [1, -1]) {
    const sh = joint(spine, 0.74 * s, 1.68, 0);
    part(sh, g.uarm, limb, 0, -0.56, 0);
    const el = joint(sh, 0, -1.12, 0);
    part(el, g.farm, limb, 0, -0.52, 0);
    const hd = joint(el, 0, -1.08, 0);
    part(hd, g.hand, skin, 0, -0.05, 0.02, 0.9, 1.15, 0.75);
    arms[s > 0 ? "L" : "R"] = {sh, el, hd};
  }
  const legs = {};
  for (const s of [1, -1]) {
    const hp = joint(pelvis, 0.33 * s, -0.06, 0);
    part(hp, g.sleeve, cloth, 0, -0.36, 0);
    part(hp, g.thigh, limb, 0, -0.78, 0);
    const kn = joint(hp, 0, -1.55, 0);
    part(kn, g.shin, limb, 0, -0.72, 0);
    part(kn, g.sock, sockM, 0, -1.15, 0);
    const an = joint(kn, 0, -1.43, 0);
    part(an, g.shoe, shoeM, 0, -0.09, 0.2);
    legs[s > 0 ? "L" : "R"] = {hp, kn, an};
  }
  return {root, pelvis, spine, neck, head, arms, legs, yaw: 0, mats: {skin, cloth}};
}

/* — pozy: kąty stawów; blend() miesza kilka póz z wagami — */
const K = ["spX", "spZ", "nkX", "lsX", "lsZ", "leX", "rsX", "rsZ", "reX", "lhX", "lhZ", "lkX", "rhX", "rhZ", "rkX", "laX", "raX", "dy"];
function P(o) { const a = new Float32Array(K.length); K.forEach((k, i) => { a[i] = o[k] || 0; }); return a; }
export const POSE = {
  stand: P({spX: 0.04, lsX: 0.06, lsZ: 0.14, leX: -0.28, rsX: 0.06, rsZ: -0.14, reX: -0.28, lhX: -0.06, lkX: 0.12, rhX: -0.06, rkX: 0.12, laX: -0.06, raX: -0.06}),
  defend: P({spX: 0.42, nkX: -0.3, lsX: -0.5, lsZ: 1.0, leX: -0.5, rsX: -0.5, rsZ: -1.0, reX: -0.5, lhX: -0.75, lhZ: 0.18, lkX: 1.15, rhX: -0.75, rhZ: -0.18, rkX: 1.15, laX: -0.42, raX: -0.42, dy: -0.62}),
  hold: P({spX: 0.12, lsX: -0.95, lsZ: 0.22, leX: -1.45, rsX: -0.95, rsZ: -0.22, reX: -1.45, lhX: -0.25, lkX: 0.45, rhX: -0.25, rkX: 0.45, laX: -0.2, raX: -0.2, dy: -0.22}),
  setShot: P({spX: -0.02, nkX: -0.18, lsX: -2.25, lsZ: 0.28, leX: -1.55, rsX: -2.45, rsZ: -0.1, reX: -1.95, lhX: -0.45, lkX: 0.75, rhX: -0.45, rkX: 0.75, laX: -0.3, raX: -0.3, dy: -0.38}),
  release: P({spX: -0.06, nkX: -0.25, lsX: -2.55, lsZ: 0.25, leX: -0.75, rsX: -2.85, rsZ: -0.05, reX: -0.12, lhX: -0.05, lkX: 0.1, rhX: -0.05, rkX: 0.1, laX: 0.55, raX: 0.55}),
  layup: P({spX: -0.08, nkX: -0.3, lsX: -0.9, lsZ: 0.35, leX: -1.0, rsX: -2.95, rsZ: -0.12, reX: -0.2, lhX: -1.35, lkX: 1.65, rhX: 0.12, rkX: 0.22, laX: -0.3, raX: 0.6}),
  dunk: P({spX: 0.1, nkX: -0.25, lsX: -2.7, lsZ: 0.2, leX: -0.45, rsX: -2.9, rsZ: -0.18, reX: -0.35, lhX: -0.65, lkX: 1.35, rhX: -0.45, rkX: 1.1, laX: 0.4, raX: 0.4}),
  slam: P({spX: 0.35, nkX: 0.1, lsX: -1.6, lsZ: 0.3, leX: -0.25, rsX: -1.7, rsZ: -0.25, reX: -0.2, lhX: -0.85, lkX: 1.5, rhX: -0.7, rkX: 1.35, laX: 0.4, raX: 0.4}),
  pass: P({spX: 0.18, lsX: -1.45, lsZ: 0.12, leX: -0.18, rsX: -1.45, rsZ: -0.12, reX: -0.18, lhX: -0.55, lkX: 0.35, rhX: 0.25, rkX: 0.4, laX: -0.25, raX: 0.25, dy: -0.12}),
  contest: P({spX: -0.05, nkX: -0.3, lsX: -0.6, lsZ: 0.7, leX: -0.4, rsX: -3.0, rsZ: -0.1, reX: -0.08, lhX: -0.15, lkX: 0.3, rhX: -0.15, rkX: 0.3, laX: 0.5, raX: 0.5}),
  reach: P({spX: 0.55, nkX: -0.4, lsX: -0.45, lsZ: 0.85, leX: -0.6, rsX: -1.4, rsZ: -0.2, reX: -0.08, lhX: -0.95, lhZ: 0.12, lkX: 1.1, rhX: 0.15, rhZ: -0.1, rkX: 0.55, laX: -0.3, raX: 0.2, dy: -0.55}), // przechwyt: ręka do piłki
  frus: P({spX: 0.16, nkX: 0.22, lsX: -2.3, lsZ: 0.62, leX: -2.25, rsX: -2.3, rsZ: -0.62, reX: -2.25, lhX: -0.06, lkX: 0.14, rhX: -0.06, rkX: 0.14, laX: -0.06, raX: -0.06}), // gra: ręce na głowie po nieudanym zagraniu
  lungeL: P({spX: 0.5, spZ: -0.34, nkX: -0.35, lsX: -0.95, lsZ: 0.95, leX: -0.12, rsX: -0.2, rsZ: -0.95, reX: -0.55, lhX: -0.8, lhZ: 0.55, lkX: 1.3, rhX: -0.2, rhZ: -0.5, rkX: 0.5, laX: -0.4, raX: -0.25, dy: -0.95}), // gra: obrońca rusza w złą stronę (jego lewą)
  slipL: P({spX: 0.95, spZ: -0.42, nkX: -0.55, lsX: -0.75, lsZ: 0.62, leX: -0.05, rsX: 0.25, rsZ: -1.35, reX: -0.35, lhX: -1.35, lhZ: 0.5, lkX: 2.05, rhX: 0.25, rhZ: -0.55, rkX: 0.7, laX: -0.55, raX: 0.3, dy: -1.7}), // gra: po idealnym zwodzie podpiera się ręką
  three: P({spX: -0.03, nkX: -0.16, lsX: -0.12, lsZ: 0.24, leX: -0.5, rsX: -2.72, rsZ: -0.1, reX: -0.26, lhX: -0.05, lkX: 0.12, rhX: -0.1, rkX: 0.16, laX: -0.06, raX: -0.06}), // gra: ręka zostaje w górze po trójce
  celebrate: P({spX: -0.1, nkX: -0.35, lsX: -0.35, lsZ: 0.55, leX: -2.1, rsX: -2.9, rsZ: -0.35, reX: -0.6, lhX: -0.08, lkX: 0.12, rhX: -0.08, rkX: 0.12}),
};
/* lustro pozy: lewa strona zamieniona z prawą */
function mir(p) { const o = {}; K.forEach((k, i) => { o[k] = p[i]; }); const q = {spX: o.spX, spZ: -o.spZ, nkX: o.nkX, dy: o.dy}; for (const [a, b] of [["l", "r"], ["r", "l"]]) { q[a + "sX"] = o[b + "sX"]; q[a + "sZ"] = -o[b + "sZ"]; q[a + "eX"] = o[b + "eX"]; q[a + "hX"] = o[b + "hX"]; q[a + "hZ"] = -o[b + "hZ"]; q[a + "kX"] = o[b + "kX"]; q[a + "aX"] = o[b + "aX"]; } return P(q); }
POSE.lungeR = mir(POSE.lungeL); POSE.slipR = mir(POSE.slipL); POSE.reachL = mir(POSE.reach);
export function blend(list) { // [[pose, w], ...]
  const o = new Float32Array(K.length);
  let ws = 0;
  for (const [p, w] of list) { if (w <= 0) continue; ws += w; for (let i = 0; i < o.length; i++) o[i] += p[i] * w; }
  if (ws > 0) for (let i = 0; i < o.length; i++) o[i] /= ws;
  return o;
}

/* bieg: ph faza kroku (rad), a 0..1 natężenie; drib: ręka z piłką pracuje razem z odbiciem (bp 0..1) */
export function apply(f, a, run, drib) {
  const r = run || {a: 0, ph: 0}, A = r.a, s = Math.sin(r.ph), c = Math.cos(r.ph);
  const sw = 0.78 * A, kn = (x) => A * (0.28 + 1.05 * Math.max(0, x));
  f.spine.rotation.set(a[0] + 0.2 * A, 0, a[1]);
  f.neck.rotation.set(a[2] - 0.12 * A, 0, 0);
  f.arms.L.sh.rotation.set(a[3] + 0.62 * A * s, 0, a[4] + 0.08 * A);
  f.arms.L.el.rotation.set(a[5] - 0.95 * A, 0, 0);
  f.arms.R.sh.rotation.set(a[6] - 0.62 * A * s, 0, a[7] - 0.08 * A);
  f.arms.R.el.rotation.set(a[8] - 0.95 * A, 0, 0);
  f.legs.L.hp.rotation.set(a[9] - sw * s, 0, a[10]);
  f.legs.L.kn.rotation.set(a[11] + kn(-c), 0, 0);
  f.legs.R.hp.rotation.set(a[12] + sw * s, 0, a[13]);
  f.legs.R.kn.rotation.set(a[14] + kn(c), 0, 0);
  f.legs.L.an.rotation.set(a[15] - 0.25 * A * Math.max(0, s), 0, 0);
  f.legs.R.an.rotation.set(a[16] - 0.25 * A * Math.max(0, -s), 0, 0);
  f.pelvis.position.y = 3.3 + a[17] + 0.13 * A * Math.abs(c) - 0.06 * A;
  if (drib) { // prawa ręka kozłuje: ramię nisko z przodu, łokieć i nadgarstek pracują z odbiciem
    const u = drib.bp;
    f.arms.R.sh.rotation.set(-0.5 + 0.18 * u, 0, -0.28);
    f.arms.R.el.rotation.set(-0.95 + 0.55 * u, 0, 0);
    f.arms.L.sh.rotation.set(-0.55, 0, 0.42);
    f.arms.L.el.rotation.set(-0.95, 0, 0);
  }
}
