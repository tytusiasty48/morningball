/* MorningBall: animacja asyst w 3D (etap 1, strona testowa). Te same akcje co w wersji 2,5D (plan.js),
   ale prawdziwa scena 3D: parkiet gospodarzy, kosze, hala, manekiny w strojach z numerami, kamera za akcją.
   Prawdziwe (ESPN): podający, strzelec, numery, miejsce i rodzaj akcji, czas, wynik. Umowne: tor ruchu, obrońcy, kibice. */
import {WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, SpotLight, DirectionalLight, Mesh, SphereGeometry,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, PMREMGenerator, Vector3, TextureLoader,
  CircleGeometry, MeshBasicMaterial} from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import * as P from "./plan.js";
import {makeFigure, POSE, blend, apply} from "./figure.js";
import {makeArena, tickArena, deformNet} from "./arena.js";
import {CROWD} from "./crowd.js";

const SPD = 1.0, HOLD = 0.9;
const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function ballTexture() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, "#e07a2e"); g.addColorStop(1, "#c45f1c");
  x.fillStyle = g; x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 2600; i++) { x.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.05)"; x.fillRect(Math.random() * 256, Math.random() * 128, 1.5, 1.5); }
  x.strokeStyle = "#1c120c"; x.lineWidth = 3.2;
  x.beginPath(); x.moveTo(0, 64); x.lineTo(256, 64); x.stroke();
  x.beginPath(); x.moveTo(64, 0); x.lineTo(64, 128); x.moveTo(192, 0); x.lineTo(192, 128); x.stroke();
  x.beginPath(); x.ellipse(0, 64, 40, 64, 0, -Math.PI / 2, Math.PI / 2); x.stroke();
  x.beginPath(); x.ellipse(256, 64, 40, 64, 0, Math.PI / 2, Math.PI * 1.5); x.stroke();
  x.beginPath(); x.ellipse(128, 64, 40, 64, 0, 0, Math.PI * 2); x.stroke();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
function shadowBlob() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, "rgba(0,0,0,0.55)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; }

export function init(box, D, opts) {
  opts = opts || {};
  const wrap = box.querySelector(".s3w"), canvas = wrap.querySelector("canvas");
  const renderer = new WebGLRenderer({canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.capture});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  scene.background = new Color("#010204"); scene.fog = new Fog("#010204", 120, 300);
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new HemisphereLight("#7f93b8", "#24180f", 0.14));
  const key = new SpotLight("#fff1dc", 3.7, 0, 0.47, 0.5, 0); key.position.set(47, 95, 30); key.target.position.set(47, 0, 25);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 40; key.shadow.camera.far = 140; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const rimL = new DirectionalLight("#c9dcff", 0.35); rimL.position.set(-40, 50, -60); scene.add(rimL);
  const camera = new PerspectiveCamera(48, 0.8, 0.5, 900);

  const arena = makeArena(D, opts.floorTex, renderer.capabilities.getMaxAnisotropy());
  scene.add(arena.grp);

  // zawodnicy: podający, strzelec (barwy drużyny z najlepszym podającym), dwaj umowni obrońcy
  const tc = D.c, nf = D.jt || (lum(tc) > 0.6 ? "#0b0d12" : "#ffffff"), oc = D.co, onf = lum(oc) > 0.6 ? "#0b0d12" : "#ffffff";
  const mk = (col, num, fill) => makeFigure({jersey: col, num, numFill: fill, numEdge: lum(fill) > 0.5 ? "#0b0d12" : "#ffffff", skin: "#9a6a4a"});
  const F = {pa: mk(tc, D.j || "", nf), sc: null, ds: mk(oc, "", onf), dp: mk(oc, "", onf)};
  for (const k of ["pa", "ds", "dp"]) scene.add(F[k].root);
  const scBy = {};  // strzelcy według numeru (każdy tworzony raz)
  const ballM = new MeshStandardMaterial({map: ballTexture(), roughness: 0.62, metalness: 0});
  const ball = new Mesh(new SphereGeometry(0.4, 28, 20), ballM); ball.castShadow = true; scene.add(ball);
  const bsh = new Mesh(new CircleGeometry(0.55, 24), new MeshBasicMaterial({map: shadowBlob(), transparent: true, depthWrite: false}));
  bsh.rotation.x = -Math.PI / 2; scene.add(bsh);

  const PL = D.plays.map((p, i) => P.plan(p, i, D.side));
  let qi = 0, pt = -0.35, paused = false, raf = 0, last = 0, vis = true, clock = 0, onCap = opts.onCaption || (() => {});
  const camState = {pos: new Vector3(), look: new Vector3(), init: false};

  /* współrzędne akcji: w 2. połowie (pl.left) obrót o 180° wokół środka boiska */
  const fx = (pl, x) => (pl.left ? 94 - x : x), fz = (pl, z) => (pl.left ? 50 - z : z);
  function face(f, dx, dz, k) { if (Math.hypot(dx, dz) < 1e-4) return; const y = Math.atan2(dx, dz); let d = y - f.yaw; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; f.yaw += d * (k == null ? 1 : k); f.root.rotation.y = f.yaw; }
  function place(f, pl, q, y) { f.root.position.set(fx(pl, q.x), y || 0, fz(pl, q.z)); }
  function gait(tr, t) { const a = tr.at(t - 0.05), b = tr.at(t + 0.05), v = Math.hypot(b.x - a.x, b.z - a.z) / 0.1; return {a: Math.min(1, v / 14), v, dx: b.x - a.x, dz: b.z - a.z}; }
  function setNum(n) {
    if (!scBy[n]) { scBy[n] = mk(tc, n, nf); scene.add(scBy[n].root); }
    for (const k in scBy) scBy[k].root.visible = k === n;
    F.sc = scBy[n];
  }

  function pose(pl, t) {
    const R = P.V(P.RX, P.RZ), p = pl.p, rimF = p.f === "d" || p.f === "l";
    setNum(p.j || "");
    // podający: kozioł i wjazd, podanie, potem zostaje
    const pa = pl.PA.at(t), gpa = gait(pl.PA, t), fpa = F.pa;
    place(fpa, pl, pa);
    const toS = P.sub(pl.SC.at(pl.tC), pa), passW = Math.max(0, 1 - Math.abs(t - pl.tP) / 0.22);
    if (t < pl.tP - 0.18 && gpa.v > 1.5) face(fpa, (pl.left ? -1 : 1) * gpa.dx, (pl.left ? -1 : 1) * gpa.dz, 0.25);
    else face(fpa, (pl.left ? -1 : 1) * toS.x, (pl.left ? -1 : 1) * toS.z, 0.3);
    const dribbling = t < pl.tP - 0.05;
    const bp = Math.abs(Math.sin(Math.PI * t / 0.34));
    apply(fpa, blend([[POSE.stand, 1 - passW], [POSE.pass, passW * 1.6]]), {a: gpa.a, ph: t * 2 * Math.PI * 1.55}, dribbling ? {bp} : null);
    // strzelec
    const sc = pl.SC.at(t), gsc = gait(pl.SC, t), fsc = F.sc, jy = P.hop(pl.J, t);
    place(fsc, pl, sc, jy);
    const toR = P.sub(R, sc);
    if (t < pl.tC - 0.25 && gsc.v > 2) face(fsc, (pl.left ? -1 : 1) * gsc.dx, (pl.left ? -1 : 1) * gsc.dz, 0.3);
    else if (t < pl.tC) face(fsc, (pl.left ? -1 : 1) * (pa.x - sc.x), (pl.left ? -1 : 1) * (pa.z - sc.z), 0.25);
    else face(fsc, (pl.left ? -1 : 1) * toR.x, (pl.left ? -1 : 1) * toR.z, 0.3);
    let ws;
    if (t < pl.tC - 0.15) ws = [[POSE.stand, 1]];
    else if (t < pl.tR) ws = [[POSE.hold, 1]];
    else if (rimF) { const u = P.cl((t - pl.tR) / 0.3); ws = p.f === "d" ? [[POSE.dunk, 1 - u * 0.7], [POSE.slam, (t > pl.ev.make - 0.05) ? 1 : 0]] : [[POSE.layup, 1]]; }
    else { const u = P.cl((t - pl.tR + 0.14) / 0.22); ws = [[POSE.setShot, 1 - u], [POSE.release, u]]; }
    if (t > pl.ev.make + 0.35) ws = [[POSE.celebrate, P.cl((t - pl.ev.make - 0.35) / 0.3)], ...ws.map(([a, w]) => [a, w * (1 - P.cl((t - pl.ev.make - 0.35) / 0.3))])];
    const airborne = jy > 0.15;
    const scDrib = pl.B.some((s) => s.k === "drib" && s.w === "S" && t >= s.a && t < s.b);
    apply(fsc, blend(ws), {a: airborne ? 0 : gsc.a, ph: t * 2 * Math.PI * 1.6}, scDrib ? {bp} : null);
    // obrońcy (umowni): przy strzelcu i przy podającym
    const ds = P.defS(pl, t), dp = P.defP(pl, t), jd = P.hop(pl.JD, t);
    place(F.ds, pl, ds, jd); place(F.dp, pl, dp);
    face(F.ds, (pl.left ? -1 : 1) * (sc.x - ds.x), (pl.left ? -1 : 1) * (sc.z - ds.z), 0.35);
    face(F.dp, (pl.left ? -1 : 1) * (pa.x - dp.x), (pl.left ? -1 : 1) * (pa.z - dp.z), 0.35);
    const gds = gait({at: (x) => P.defS(pl, x)}, t), gdp = gait({at: (x) => P.defP(pl, x)}, t);
    apply(F.ds, jd > 0.1 ? POSE.contest : POSE.defend, {a: jd > 0.1 ? 0 : gds.a * 0.7, ph: t * 2 * Math.PI * 1.9});
    apply(F.dp, POSE.defend, {a: gdp.a * 0.7, ph: t * 2 * Math.PI * 1.9});
    // piłka: z planu, z przesunięciem do ręki zależnym od kierunku zawodnika
    const hold = pl.B.find((s) => t >= s.a && t < s.b) || pl.B[pl.B.length - 1], who = hold.w === "P" ? fpa : fsc;
    const yaw = who.yaw, fwx = Math.sin(yaw), fwz = Math.cos(yaw), rtx = -fwz, rtz = fwx;
    const ho = {x: (fwx * 0.75 + rtx * 0.38) * (pl.left ? -1 : 1), z: (fwz * 0.75 + rtz * 0.38) * (pl.left ? -1 : 1)};
    const b = P.ballAt(pl, t, ho);
    ball.position.set(fx(pl, b[0]), b[1], fz(pl, b[2]));
    ball.rotation.x += 0.12; ball.rotation.z += 0.05;
    bsh.position.set(ball.position.x, 0.02, ball.position.z); bsh.material.opacity = Math.max(0.15, 1 - b[1] / 14);
    // siatka: piłka przechodzi przez obręcz, dół siatki wychyla się w kierunku lotu piłki i wraca (wygaszane drgania)
    const net = arena.baskets[pl.left ? 1 : 0].net, rcx = pl.left ? 94 - 88.75 : 88.75;
    const tt = t - pl.ev.make + 0.12;
    let ox = 0, oz = 0, bulge = 0, drop = 0;
    if (tt > 0 && tt < 2.2) {
      const b0 = P.ballAt(pl, pl.ev.make - 0.08, ho), b1 = P.ballAt(pl, pl.ev.make, ho);
      let vx = fx(pl, b1[0]) - fx(pl, b0[0]), vz = fz(pl, b1[2]) - fz(pl, b0[2]); const vl = Math.hypot(vx, vz) || 1; vx /= vl; vz /= vl;
      const amp = 0.38 * Math.exp(-tt * 2.6) * Math.sin(tt * 11.5);
      ox = vx * amp; oz = vz * amp;
      const by = ball.position.y, inside = Math.hypot(ball.position.x - rcx, ball.position.z - 25) < 0.8 && by < 10.1 && by > 8.2;
      bulge = inside ? 0.28 : 0; drop = inside ? 0.25 : 0.12 * Math.exp(-tt * 4);
    }
    deformNet(net, ox, oz, bulge, drop);
    return b;
  }

  /* kamera za akcją: patrzy wzdłuż boiska na kosz, wygładzona; kadr pionowy */
  function camFor(pl, t, b) {
    // kadr mieści podającego, strzelca, piłkę i obręcz: kamera za akcją, odsuwana aż wszystko wejdzie w kadr
    const pa = pl.PA.at(t), sc = pl.SC.at(t), pts = [pa, sc, P.V(b[0], b[2]), P.V(P.RX, P.RZ)];
    const hf = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect) * 0.86;
    const cz = 0.3 * b[2] + 0.25 * sc.z + 0.2 * pa.z + 0.25 * P.RZ, minX = Math.min(...pts.map((q) => q.x));
    let back = 22, px = 0;
    for (let it = 0; it < 14; it++) {
      px = minX - back; let worst = 0;
      for (const q of pts) worst = Math.max(worst, Math.abs(Math.atan2(q.z - cz, q.x - px)));
      if (worst < hf) break; back += 3;
    }
    const lx = Math.max(...pts.map((q) => q.x)) * 0.6 + (px + back) * 0.4;
    const pos = new Vector3(px, 9.0 + back * 0.12, cz);
    const look = new Vector3(lx + 4, 7.4, 0.7 * cz + 0.3 * P.RZ);
    if (pl.left) { pos.set(94 - pos.x, pos.y, 50 - pos.z); look.set(94 - look.x, look.y, 50 - look.z); }
    return {pos, look};
  }
  function size() {
    const r = wrap.getBoundingClientRect(), w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height));
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.7 ? 56 : 48; camera.updateProjectionMatrix();
  }
  let dbg = null;
  function frameAt(i, t, dt) {
    const pl = PL[i], b = pose(pl, Math.max(0, t));
    const c = dbg ? {pos: new Vector3(...dbg[0]), look: new Vector3(...dbg[1])} : camFor(pl, Math.max(0, t), b);
    if (dbg) dt = null;
    if (!camState.init || dt == null) { camState.pos.copy(c.pos); camState.look.copy(c.look); camState.init = true; }
    else { const k = 1 - Math.exp(-dt * 2.6); camState.pos.lerp(c.pos, k); camState.look.lerp(c.look, k); }
    camera.position.copy(camState.pos); camera.lookAt(camState.look);
    tickArena(arena, clock);
    // kibice: wstają po koszu (mocniej przy wsadzie, alley-oopie, w końcówce); cieszą się kibice drużyny, która trafiła
    const dm = t - pl.ev.make;
    CROWD.time.value = clock; CROWD.home.value = D.side === "h" ? 1 : 0;
    CROWD.cheer.value = dm > 0 ? Math.min(1, 0.35 + pl.I) * P.sm(dm / 0.25) * (1 - P.sm((dm - 1.3) / 0.9)) : 0;
    renderer.render(scene, camera);
  }
  function caption(i) { const p = PL[i].p; onCap({i, n: PL.length, p, D}); }
  function step(ts) {
    raf = 0; const dt = Math.max(0, Math.min(0.05, (ts - last) / 1000)); last = ts;
    clock += dt;
    if (!paused) { pt += dt * SPD; if (pt > PL[qi].dur + HOLD) { qi = (qi + 1) % PL.length; pt = -0.25; camState.init = false; caption(qi); } }
    frameAt(qi, pt, camState.init ? dt : null);
    if (vis && !RM) raf = requestAnimationFrame(step);
  }
  function kick() { if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(step); } }
  new ResizeObserver(() => { size(); if (!raf) frameAt(qi, pt, null); }).observe(wrap);
  size();
  if (typeof IntersectionObserver === "function") new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) kick(); }, {threshold: 0.05}).observe(wrap);
  document.addEventListener("visibilitychange", () => { vis = !document.hidden; if (vis) kick(); });
  caption(0);
  if (!opts.capture) kick(); else frameAt(0, 0, null);
  return {
    pause(v) { paused = v == null ? !paused : v; return paused; },
    next() { qi = (qi + 1) % PL.length; pt = -0.25; camState.init = false; caption(qi); },
    debugCam(pos, look) { dbg = pos ? [pos, look] : null; },
    renderAt(i, t, dt) { qi = i; pt = t; clock = i * 10 + t; caption(i); frameAt(i, t, dt); },
    plays: PL.map((pl) => ({dur: pl.dur, make: pl.ev.make, m: pl.p.m, f: pl.p.f})),
    resize: size, renderer,
  };
}

/* start ze strony: wczytuje parkiet (WebP) i uruchamia scenę; bez WebGL zwraca null (strona zostawia wersję 2,5D) */
export function start(box, D, floorUrl, opts) {
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return Promise.resolve(null);
  } catch (e) { return Promise.resolve(null); }
  return new Promise((res) => {
    new TextureLoader().load(floorUrl, (t) => res(init(box, D, Object.assign({}, opts, {floorTex: t}))), undefined, () => res(null));
  });
}
