/* MorningBall: animacja asyst w 3D (etap 1, strona testowa). Te same akcje co w wersji 2,5D (plan.js),
   ale prawdziwa scena 3D: parkiet gospodarzy, kosze, hala, manekiny w strojach z numerami, kamera za akcją.
   Prawdziwe (ESPN): podający, strzelec, numery, miejsce i rodzaj akcji, czas, wynik. Umowne: tor ruchu, obrońcy, kibice. */
import {WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, SpotLight, DirectionalLight, Mesh, SphereGeometry,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, PMREMGenerator, Vector3, TextureLoader,
  CircleGeometry, MeshBasicMaterial, PlaneGeometry, CylinderGeometry, BoxGeometry, BackSide, Group, Float32BufferAttribute, Quaternion} from "three";
import {Reflector} from "three/examples/jsm/objects/Reflector.js";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as P from "./plan.js";
import {makeFigure, POSE, blend, apply} from "./figure.js";
import {makeAthlete} from "./athlete.js";
import {CLIPS, sample, mix, put, pose0} from "./mocap.js";
const DUNK_H0 = 9.1; // wysokość piłki w dłoniach przy wsadzie (skala 1, bez dodatkowego skoku), zmierzona w teście 26.12
import {makeArena, tickArena, deformNet, REFL, setShotClock} from "./arena.js";
import {CROWD} from "./crowd.js";

const SPD = 1.0, HOLD = 0.9, INTRO = 4.0;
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
/* otoczenie do odbić i światła rozproszonego: ciemna hala, pasy LED w barwach gospodarzy, reflektory pod dachem, ciepłe odbicie od parkietu */
function arenaEnv(renderer, D) {
  const s = new Scene(), bm = (c, k, side) => new MeshBasicMaterial({color: new Color(c).multiplyScalar(k), side: side || 0});
  s.add(new Mesh(new SphereGeometry(400, 32, 16), bm("#04060b", 1, BackSide)));
  const fl = new Mesh(new CircleGeometry(70, 32), bm("#6b4524", 0.55)); fl.rotation.x = -Math.PI / 2; fl.position.y = -7; s.add(fl);
  const ring = (r, y0, y1, c, k) => { const m = new Mesh(new CylinderGeometry(r, r, y1 - y0, 48, 1, true), bm(c, k, BackSide)); m.position.y = (y0 + y1) / 2; s.add(m); };
  ring(95, -7, 16, "#1a2233", 0.3); ring(115, 21, 25, D.hc || "#1d428a", 2.2); ring(165, 69, 72, D.hc || "#1d428a", 1.4);
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, m = new Mesh(new BoxGeometry(7, 1, 7), bm("#fff3df", 14)); m.position.set(72 * Math.cos(a), 92, 56 * Math.sin(a)); s.add(m); }
  const pm = new PMREMGenerator(renderer), t = pm.fromScene(s, 0.02, 0.1, 1000).texture; pm.dispose();
  return t;
}
/* nieruchoma postać (trener) scalona w jedną siatkę na materiał: kilka wywołań rysowania zamiast kilkudziesięciu */
function bake(f) {
  f.root.updateMatrixWorld(true);
  const inv = f.root.matrixWorld.clone().invert(), byMat = new Map();
  f.root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    if (!byMat.has(o.material)) byMat.set(o.material, []); byMat.get(o.material).push(g);
  });
  const out = new Group(); out.position.copy(f.root.position); out.rotation.copy(f.root.rotation);
  for (const [m, gs] of byMat) { const merged = mergeGeometries(gs); if (merged) { const mesh = new Mesh(merged, m); mesh.castShadow = true; out.add(mesh); } }
  return out;
}
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; }

export function init(box, D, opts) {
  opts = opts || {};
  const wrap = box.querySelector(".s3w"), canvas = wrap.querySelector("canvas");
  const renderer = new WebGLRenderer({canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.capture});
  canvas.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); vis = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (opts.onLost) opts.onLost(); });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  scene.background = new Color("#010204"); scene.fog = new Fog("#010204", 120, 300);
  scene.environment = arenaEnv(renderer, D);
  scene.add(new HemisphereLight("#9aabc9", "#3a2614", 0.34));
  // światło jak w transmisji: równo na całym parkiecie (szerszy stożek), spadek dopiero na trybunach; doświetlenie od strony kamery TV
  const key = new SpotLight("#fff1dc", 3.5, 0, 0.64, 0.32, 0); key.position.set(47, 95, 30); key.target.position.set(47, 0, 25);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 40; key.shadow.camera.far = 140; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const rimL = new DirectionalLight("#c9dcff", 0.35); rimL.position.set(-40, 50, -60); scene.add(rimL);
  const tvL = new DirectionalLight("#fff4e6", 0.55); tvL.position.set(47, 40, 110); tvL.target.position.set(47, 0, 25); scene.add(tvL, tvL.target);
  const camera = new PerspectiveCamera(48, 0.8, 0.5, 900);

  if (opts.logos) { D = Object.assign({}, D); if (!D.la) D.la = opts.logos.a; if (!D.lh) D.lh = opts.logos.h; }
  const arena = makeArena(D, opts.floorTex, renderer.capabilities.getMaxAnisotropy());
  scene.add(arena.grp);
  camera.layers.enable(1); // warstwa 1: górna misa (bez odbicia)
  // odbicie w parkiecie: druga kamera pod parkietem renderuje scenę do tekstury (warstwa 0), parkiet miesza ją z drewnem
  const refl = new Reflector(new PlaneGeometry(106, 60.8), {textureWidth: 256, textureHeight: 256, clipBias: 0.002, multisample: 0});
  refl.rotation.x = -Math.PI / 2; refl.position.set(47, 0, 24); refl.renderOrder = -10;
  refl.material.colorWrite = false; refl.material.depthWrite = false;
  refl.getReflectionCamera(camera).layers.set(0); refl.getReflectionCamera(camera).layers.enable(2); // warstwa 2: zastępczy tłum
  scene.add(refl);
  REFL.tex.value = refl.getRenderTarget().texture; REFL.mat.value = refl.material.uniforms.textureMatrix.value;
  let qLvl = opts.quality != null ? opts.quality : 2, RS = 0.5, fpsN = 0, fpsT = 0, warm = 0;
  function applyQuality() {
    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(qLvl >= 2 ? Math.min(2, dpr) : qLvl === 1 ? Math.min(1.5, dpr) : 1);
    RS = qLvl >= 2 ? 0.5 : 0.36; refl.visible = qLvl >= 1; REFL.k.value = qLvl >= 1 ? 0.92 : 0;
  }
  applyQuality();

  // zawodnicy: podający, strzelec (barwy drużyny z najlepszym podającym), dwaj umowni obrońcy
  const tc = D.c, nf = D.jt || (lum(tc) > 0.6 ? "#0b0d12" : "#ffffff"), oc = D.co, onf = lum(oc) > 0.6 ? "#0b0d12" : "#ffffff";
  // etap 3: ciągłe ciała ze skórą na kościach (athlete.js); numer i nazwisko z danych ESPN
  // wygląd z danych (people.py): sk kolor skóry, hr włosy ("" = łysy), ht wzrost w calach → skala postaci
  const PP = D.ppl || {}, look = (id, dsk) => { const e = PP[id] || {}; return {sk: e.sk || dsk, hr: e.hr, sc: e.ht ? Math.min(1.14, Math.max(0.92, e.ht / 76.5)) : 1}; };
  const NICK = {ATL: "Hawks", BOS: "Celtics", BKN: "Nets", CHA: "Hornets", CHI: "Bulls", CLE: "Cavaliers", DAL: "Mavericks", DEN: "Nuggets", DET: "Pistons",
    GSW: "Warriors", HOU: "Rockets", IND: "Pacers", LAC: "Clippers", LAL: "Lakers", MEM: "Grizzlies", MIA: "Heat", MIL: "Bucks", MIN: "Timberwolves",
    NOP: "Pelicans", NYK: "Knicks", OKC: "Thunder", ORL: "Magic", PHI: "76ers", PHX: "Suns", POR: "Trail Blazers", SAC: "Kings", SAS: "Spurs",
    TOR: "Raptors", UTA: "Jazz", WAS: "Wizards"};
  const tmA = NICK[D.t] || "", tmO = NICK[D.t === D.home ? D.away : D.home] || ""; // klub podającego i rywala
  const mk = (col, num, fill, name, lk, team) => makeAthlete({jersey: col, num, numFill: fill, numEdge: lum(fill) > 0.5 ? "#0b0d12" : "#ffffff", trim: fill,
    name, team, skin: lk.sk || "#8a5a3c", hair: lk.hr, scale: lk.sc, shoe: lum(col) < 0.3 ? "#ececec" : "#141414"});
  const F = {pa: mk(tc, D.j || "", nf, D.short, look(D.id), tmA), sc: null, ds: mk(oc, "", onf, "", look(null, "#7a4e33"), tmO), dp: mk(oc, "", onf, "", look(null, "#b07a55"), tmO)};
  for (const k of ["pa", "ds", "dp"]) scene.add(F[k].root);
  // sędziowie (jak w transmisji): szare koszulki z krótkim rękawem, czarne spodnie; chodzą za akcją
  const REFS = [["#c98f66", "#2a1c13"], ["#6e452d", "#121010"], ["#e8bc96", ""]].map(([sk, hr]) => {
    const f = makeAthlete({jersey: "#8f949b", trim: "#202126", pants: "#141519", sock: "#101012", shoe: "#0d0d0f", sole: "#1d1d20", sleeve: true, skin: sk, hair: hr, num: ""});
    scene.add(f.root); return f;
  });
  // miękkie cienie kontaktowe pod zawodnikami i sędziami (jak okluzja w grach); słabną, gdy postać jest w powietrzu
  const blobTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 1, 32, 32, 31);
    g.addColorStop(0, "rgba(0,0,0,0.8)"); g.addColorStop(0.5, "rgba(0,0,0,0.38)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new CanvasTexture(c); })();
  const blobs = Array.from({length: 13}, () => { const m = new Mesh(new CircleGeometry(1.2, 24), new MeshBasicMaterial({map: blobTex, color: "#000000", transparent: true, depthWrite: false}));
    m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.layers.set(1); scene.add(m); return m; });
  // trenerzy przy ławkach (garnitury, stoją przy linii bocznej)
  for (const [x, col, sk] of [[31.6, "#1b1f28", "#e0b08a"], [62.4, "#23262e", "#7f5036"]]) {
    const f = makeFigure({jersey: col, num: "", numFill: "#ffffff", numEdge: "#000000", skin: sk, shoe: "#0c0c0e", suit: true});
    f.root.position.set(x, 0, -2.4); apply(f, POSE.stand, {a: 0, ph: 0}); scene.add(bake(f));
  }
  const scBy = {};  // strzelcy według numeru (każdy tworzony raz)
  /* pełne piątki (28.12): pozostali zawodnicy, którzy w tej chwili byli na parkiecie (ESPN: piątki ze zmian w play-by-play) —
     3 koledzy podającego i 3 rywale; numery, nazwiska, kolor skóry i wzrost z danych, ustawienie i ruch bez piłki umowne.
     Postacie tworzone od razu przy starcie (bez przycięć przy zmianie akcji), widoczne tylko te z bieżącej akcji. */
  const xBy = {};
  const xFig = (d, mine) => {
    const id = (mine ? "t" : "o") + (d[2] || d[1]);
    if (!xBy[id]) {
      const f = mine ? mk(tc, d[0] || "", nf, d[1], look(d[2]), tmA) : mk(oc, d[0] || "", onf, d[1], look(d[2], "#7a4e33"), tmO);
      f.root.visible = false; scene.add(f.root); xBy[id] = f;
    }
    return xBy[id];
  };
  D.plays.forEach((p) => { (p.tm || []).forEach((d) => xFig(d, true)); (p.op || []).forEach((d) => xFig(d, false)); });
  let XT = [], XO = [];
  function setExtra(p) {
    const nt = (p.tm || []).map((d) => xFig(d, true)), no = (p.op || []).map((d) => xFig(d, false));
    for (const f of [...XT, ...XO]) if (!nt.includes(f) && !no.includes(f)) f.root.visible = false;
    XT = nt; XO = no; for (const f of [...XT, ...XO]) f.root.visible = true;
  }
  // miejsca na parkiecie (układ „atak w prawo”, od obręczy: r stóp, kąt od kierunku na środek boiska; ±88° = narożnik)
  const XS = (() => { const at = (r, a) => P.V(P.RX - r * Math.cos(a * Math.PI / 180), P.RZ + r * Math.sin(a * Math.PI / 180));
    return {c1: at(22, 88), c2: at(22, -88), w1: at(23.8, 52), w2: at(23.8, -52), t1: at(24.5, 18), t2: at(24.5, -18),
      d1: at(6, 72), d2: at(6, -72), e1: at(15.5, 38), e2: at(15.5, -38)}; })();
  const XPREF = {C: ["d1", "d2", "e1", "e2", "w1", "w2"], F: ["c1", "c2", "w1", "w2", "e1", "e2"], G: ["w1", "w2", "t1", "t2", "c1", "c2"]};
  function xSpots(pl) { // raz na akcję: miejsca kolegów (z dala od toru podającego i strzelca) i kto kogo kryje (ta sama pozycja)
    if (pl._xs) return pl._xs;
    const tm = pl.p.tm || [], op = pl.p.op || [], busy = [], used = [], T = [];
    for (let t = -0.25; t <= pl.tR + 0.01; t += 0.2) busy.push(pl.PA.at(t), pl.SC.at(t));
    const order = tm.map((_, k) => k).sort((a, b) => "CFG".indexOf(tm[a][3] || "F") - "CFG".indexOf(tm[b][3] || "F"));
    for (const k of order) {
      const cands = XPREF[tm[k][3]] || XPREF.F; let best = null, bs = -1e9;
      for (const nm of cands) {
        if (used.includes(nm)) continue;
        const q = XS[nm]; let md = 99;
        for (const b of busy) md = Math.min(md, Math.hypot(q.x - b.x, q.z - b.z));
        for (const u of used) md = Math.min(md, Math.hypot(q.x - XS[u].x, q.z - XS[u].z));
        const sc_ = Math.min(md, 14) - cands.indexOf(nm) * 1.2;
        if (sc_ > bs) { bs = sc_; best = nm; }
      }
      used.push(best); T[k] = XS[best];
    }
    const free = tm.map((_, k) => k), A = op.map((d) => {
      let k = free.find((k) => (tm[k][3] || "F") === (d[3] || "F")); if (k == null) k = free[0];
      if (k != null) free.splice(free.indexOf(k), 1); return k == null ? 0 : k;
    });
    return (pl._xs = {T, A});
  }
  function xPos(pl, t) { // pozycje w danej chwili (układ planu); funkcja czasu, więc ruch jest płynny w obie strony
    const xs = xSpots(pl), R = P.V(P.RX, P.RZ), pa = pl.PA.at(t), sc = pl.SC.at(t), tm = pl.p.tm || [];
    const main = [pa, sc, P.defS(pl, t), P.defP(pl, t)], ref = t < pl.tC ? pa : sc;
    const T = xs.T.map((q0, k) => {
      if (!q0) return null;
      const rr = P.nrm(P.sub(q0, R)), tg = P.prp(rr), big = (tm[k][3] || "F") === "C";
      const sgn = tg.x * (q0.x - pl.O.x) + tg.z * (q0.z - pl.O.z) >= 0 ? 1 : -1; // przy wjeździe odsuwa się od jego linii
      const a = 0.5 * Math.sin(t * 1.2 + k * 2.1) + sgn * 2.2 * P.sm((t - pl.tD) / 0.8);
      const r = 0.3 * Math.cos(t * 1.5 + k) - (big ? 4.2 * P.sm((t - pl.tR - 0.15) / 0.7) : 0); // wysoki idzie pod kosz po rzucie
      return P.add(q0, P.add(P.mul(tg, a), P.mul(rr, r)));
    });
    const O = (pl.p.op || []).map((_, j) => { // między swoim zawodnikiem a koszem, z pomocą w stronę piłki (słaba strona głębiej)
      const man = T[xs.A[j]] || T[0]; if (!man) return null;
      const help = Math.max(0.15, Math.min(0.85, P.len(P.sub(man, ref)) / 26));
      return P.add(man, P.add(P.mul(P.nrm(P.sub(R, man)), 3.0), P.mul(P.nrm(P.sub(ref, man)), 2.6 * help)));
    });
    const all = [...T, ...O];
    for (let it = 0; it < 2; it++) for (let i = 0; i < all.length; i++) { // nikt nie wchodzi na innego zawodnika
      if (!all[i]) continue;
      for (const m of [...main, ...all.filter((q, j) => j !== i && q)]) {
        const d = P.sub(all[i], m), L = P.len(d);
        if (L < 3.2) all[i] = P.add(m, P.mul(L > 1e-3 ? P.mul(d, 1 / L) : P.V(0, 1), 3.2));
      }
    }
    return {T: all.slice(0, T.length), O: all.slice(T.length)};
  }
  const ballM = new MeshStandardMaterial({map: ballTexture(), roughness: 0.62, metalness: 0});
  const ball = new Mesh(new SphereGeometry(0.4, 28, 20), ballM); ball.castShadow = true; scene.add(ball);
  const bsh = new Mesh(new CircleGeometry(0.55, 24), new MeshBasicMaterial({map: shadowBlob(), transparent: true, depthWrite: false}));
  bsh.rotation.x = -Math.PI / 2; scene.add(bsh);

  const PL = D.plays.map((p, i) => P.plan(p, i, D.side));
  // vis ustawia IntersectionObserver (przy wczesnym ładowaniu w zamkniętej sekcji scena jest gotowa, ale nic nie rysuje)
  let qi = 0, pt = -0.35, paused = false, raf = 0, last = 0, vis = typeof IntersectionObserver !== "function", clock = 0, onCap = opts.onCaption || (() => {});
  let intro = opts.intro === false || RM ? -1 : 0; // ujęcie otwierające: przelot spod dachu nad telebimem do akcji
  const scoreSt = {i: -1, made: null}; // tabliczka z wynikiem: przed koszem wynik sprzed akcji, po koszu nowy (onScore)
  const camState = {pos: new Vector3(), look: new Vector3(), init: false};

  /* współrzędne akcji: w 2. połowie (pl.left) obrót o 180° wokół środka boiska */
  const fx = (pl, x) => (pl.left ? 94 - x : x), fz = (pl, z) => (pl.left ? 50 - z : z);
  function face(f, dx, dz, k) { if (Math.hypot(dx, dz) < 1e-4) return; const y = Math.atan2(dx, dz); let d = y - f.yaw; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; f.yaw += d * (k == null ? 1 : k); f.root.rotation.y = f.yaw; }
  function place(f, pl, q, y) { f.root.position.set(fx(pl, q.x), y || 0, fz(pl, q.z)); }
  function gait(tr, t) { const a = tr.at(t - 0.05), b = tr.at(t + 0.05), v = Math.hypot(b.x - a.x, b.z - a.z) / 0.1; return {a: Math.min(1, v / 14), v, dx: b.x - a.x, dz: b.z - a.z}; }
  function setNum(n, name, id) {
    const key = id || n;
    if (!scBy[key]) { scBy[key] = mk(tc, n, nf, name, look(id), tmA); scene.add(scBy[key].root); }
    for (const k in scBy) scBy[k].root.visible = k === key;
    F.sc = scBy[key];
  }
  // obrońcy (etap 3): rywale, którzy byli wtedy na parkiecie (p.dd z espn.py: [numer, nazwisko, id]); krycie umowne
  const dBy = {}, gen = {ds: F.ds, dp: F.dp};
  function setDef(dd) {
    const want = {};
    for (const [k, d] of [["ds", dd && dd[0]], ["dp", dd && dd[1]]]) {
      if (!d) { F[k] = gen[k]; want["g" + k] = 1; continue; }
      const id = d[2] || d[1];
      if (!dBy[id]) { dBy[id] = mk(oc, d[0] || "", onf, d[1], look(d[2], k === "ds" ? "#7a4e33" : "#b07a55"), tmO); scene.add(dBy[id].root); }
      F[k] = dBy[id]; want[id] = 1;
    }
    for (const id in dBy) dBy[id].root.visible = !!want[id];
    gen.ds.root.visible = !!want.gds; gen.dp.root.visible = !!want.gdp;
  }

  // motion capture (etap 3): kozioł, marsz, bieg, rzut z wyskoku, lay-up nakładane na pozy z apply(); faza ruchu idzie z prędkością z planu
  const MC = {a: pose0(), b: pose0()}; let curDt = 1 / 30;
  function loco(f, v, ball, cross) { // cross: crossovery także w ruchu (otwarcie akcji: kozioł w bok, zwód)
    const m = f.mo || (f.mo = {});
    if (ball) { // osobna faza dla każdego klipu kozła (marsz z piłką / crossovery w miejscu); piłka czyta m.drc i m.drt
      const c = v > 1.6 && !cross ? CLIPS.dribble : CLIPS.cross, k = "dr_" + c.name;
      m[k] = (m[k] || 0) + curDt * (c === CLIPS.dribble ? Math.min(2.2, v / c.speed) : 1); m.drc = c; m.drt = m[k];
      return sample(c, m[k], MC.a);
    }
    if (v < 1.2) return null;
    m.wk = (m.wk || 0) + curDt * v / CLIPS.walk.speed; m.rn = (m.rn || 0) + curDt * Math.min(1.6, v / CLIPS.run.speed);
    const wr = P.sm((v - 5.5) / 1.5);
    if (wr < 1) sample(CLIPS.walk, m.wk, MC.a);
    if (wr > 0) { sample(CLIPS.run, m.rn, MC.b); if (wr < 1) mix(MC.a, MC.b, wr); else return MC.b; }
    return MC.a;
  }
  // piłka w dłoniach: punkt dłoni z kości ręki (po pozie), kozioł w rytmie prawej dłoni z nagrania (taps = dłoń najwyżej)
  const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), PALM = new Vector3(0, -0.32, 0.07);
  const qLean = new Quaternion(), XAX = new Vector3(1, 0, 0);
  const bPrev = new Vector3(), bVel = new Vector3(), bAx = new Vector3();
  const palm = (f, side, out) => out.copy(PALM).applyMatrix4(f.arms[side].hd.matrixWorld);
  function handBall(f, out) {
    f.root.updateMatrixWorld(true); palm(f, "L", v1); palm(f, "R", v2);
    out.addVectors(v1, v2).multiplyScalar(0.5); out.x += Math.sin(f.yaw) * 0.12; out.z += Math.cos(f.yaw) * 0.12;
    return out;
  }
  /* kozioł z nagrania: zdarzenia [złapanie, ręka 0 L / 1 P, wypuszczenie]; w dłoni piłka pod dłonią, w locie od dłoni,
     która puściła, przez parkiet do dłoni, która łapie (przy crossoverze do drugiej ręki) */
  function dribBall(f, clip, ct, out) {
    f.root.updateMatrixWorld(true);
    const E = clip.ev.drib, d = clip.dur, x = ((ct % d) + d) % d, n = E.length, s = f.root.scale.x, drop = 0.42 * s;
    const fx_ = Math.sin(f.yaw) * 0.12, fz_ = Math.cos(f.yaw) * 0.12;
    let i = -1; for (let k = 0; k < n; k++) if (x >= E[k][0]) i = k;
    let r0, h0, c1, h1;
    if (i < 0) { r0 = E[n - 1][2] - d; h0 = E[n - 1][1]; c1 = E[0][0]; h1 = E[0][1]; }
    else { r0 = E[i][2]; h0 = E[i][1]; const j = i + 1 < n ? i + 1 : 0; c1 = E[j][0] + (i + 1 < n ? 0 : d); h1 = E[j][1]; }
    const pA = palm(f, h0 ? "R" : "L", v1);
    if (x < r0) return out.set(pA.x + fx_, pA.y - drop, pA.z + fz_);
    const pB = palm(f, h1 ? "R" : "L", v2), u = Math.min(1, (x - r0) / Math.max(0.05, c1 - r0));
    const yr = Math.max(0, pA.y - drop - 0.4), yc = Math.max(0, pB.y - drop - 0.4), ub = yr / Math.max(0.01, yr + yc);
    const y = u < ub ? 0.4 + yr * (1 - u / Math.max(0.01, ub)) : 0.4 + yc * ((u - ub) / Math.max(0.01, 1 - ub));
    return out.set(pA.x + (pB.x - pA.x) * u + fx_, y, pA.z + (pB.z - pA.z) * u + fz_);
  }
  function dribBallBp(f, bp, out) { // kozioł z rytmem z planu, ale zawsze pod prawą dłonią (bp 0: piłka w dłoni, 1: przy parkiecie)
    f.root.updateMatrixWorld(true); palm(f, "R", v2);
    out.set(v2.x + Math.sin(f.yaw) * 0.12, 0.4 + Math.max(0, v2.y - 0.42 * f.root.scale.x - 0.4) * (1 - bp), v2.z + Math.cos(f.yaw) * 0.12);
    return out;
  }
  function lookAt(f, tp, k) { // obrót szyi i głowy w stronę celu (świat), względem kierunku tułowia, z limitem
    let r = Math.atan2(tp.x - f.root.position.x, tp.z - f.root.position.z) - f.yaw;
    while (r > Math.PI) r -= 2 * Math.PI; while (r < -Math.PI) r += 2 * Math.PI;
    r = Math.max(-1.2, Math.min(1.2, r)) * k;
    f.neck.rotation.y = r * 0.4; f.head.rotation.y = r * 0.6;
  }
  function pose(pl, t) {
    const R = P.V(P.RX, P.RZ), p = pl.p, rimF = p.f === "d" || p.f === "l";
    setNum(p.j || "", p.n, p.id); setDef(p.dd); setExtra(p);
    // podający: kozioł i wjazd, podanie, potem zostaje
    const pa = pl.PA.at(t), gpa = gait(pl.PA, t), fpa = F.pa;
    place(fpa, pl, pa);
    const toS = P.sub(pl.SC.at(pl.tC), pa), passW = Math.max(0, 1 - Math.abs(t - pl.tP) / 0.22);
    if (t < pl.tD - 0.05) { const dR = P.sub(R, pa); face(fpa, (pl.left ? -1 : 1) * dR.x, (pl.left ? -1 : 1) * dR.z, 0.2); } // otwarcie: przodem do kosza i obrońcy
    else if (t < pl.tP - 0.18 && gpa.v > 1.5) face(fpa, (pl.left ? -1 : 1) * gpa.dx, (pl.left ? -1 : 1) * gpa.dz, 0.25);
    else face(fpa, (pl.left ? -1 : 1) * toS.x, (pl.left ? -1 : 1) * toS.z, 0.3);
    const dribbling = t < pl.tP - 0.05;
    const bp = Math.abs(Math.sin(Math.PI * t / 0.34));
    apply(fpa, blend([[POSE.stand, 1 - passW], [POSE.pass, passW * 1.6]]), {a: gpa.a, ph: t * 2 * Math.PI * 1.55}, dribbling ? {bp} : null);
    const dribW = dribbling ? 1 - P.sm((t - (pl.tP - 0.32)) / 0.26) : 0; // kozioł z nagrania, przed podaniem przejście w podanie
    if (dribW > 0) put(fpa, loco(fpa, gpa.v, true, t < pl.tD), dribW);
    else if (t > pl.tP + 0.3) { const lz = loco(fpa, gpa.v, false); if (lz) put(fpa, lz, P.sm((gpa.v - 1.2) / 1.5)); }
    // podanie z nagrania (CMU 15_12, oburącz sprzed klatki): tułów i ręce zawsze, nogi tylko gdy podający stoi (w biegu zostaje krok)
    const pw = P.sm((t - (pl.tP - 0.5)) / 0.16) * (1 - P.sm((t - (pl.tP + 0.3)) / 0.25));
    if (pw > 0) put(fpa, sample(CLIPS.pass, t - pl.tP + CLIPS.pass.ev.release, MC.b), pw, pw, pw * (1 - P.sm((gpa.v - 2) / 3)));
    // strzelec
    const sc = pl.SC.at(t), gsc = gait(pl.SC, t), fsc = F.sc, jy0 = P.hop(pl.J, t);
    // rzut z wyskoku / lay-up z nagrania: klatka wypuszczenia piłki w chwili wypuszczenia z planu; skok daje nagranie, nie plan
    const shotClip = p.f === "j" ? CLIPS.jumpShot : (rimF || p.f === "f" ? CLIPS.layup : null);
    let shotW = 0, armW = 0;
    const dunk = p.f === "d";
    if (shotClip) {
      const st = pl.tR - shotClip.ev.release + (p.f === "j" ? (p.m === "step" || p.m === "pull" ? 0.85 : 0.55) : 0.5); // po koźle rzut później
      shotW = P.sm((t - st) / 0.25) * (1 - P.sm((t - (pl.ev.make + 0.45)) / 0.4));
      // wsad: rozbieg, wybicie, lot i lądowanie z nagrania (nogi, biodra, tułów); ręce przy obręczy z pozy wsadu
      if (dunk) armW = P.sm((t - (pl.tR - 0.22)) / 0.16) * (1 - P.sm((t - (pl.tR + 0.2)) / 0.25));
    }
    // wsad: plan daje kształt skoku (1 = szczyt), wysokość tak, by piłka w dłoniach była nad obręczą (niżsi skaczą wyżej)
    let jy = dunk ? jy0 * Math.max(0.3, Math.min(3, 10.55 - fsc.root.scale.x * DUNK_H0)) : jy0 * (1 - shotW);
    if (p.m === "step") { const u = (t - (pl.tC + 0.31)) / 0.22; if (u > 0 && u < 1) jy += 0.5 * 4 * u * (1 - u); } // step-back: odskok od obrońcy
    place(fsc, pl, sc, jy);
    const toR = P.sub(R, sc);
    if (t < pl.tC - 0.25 && gsc.v > 1.2) face(fsc, (pl.left ? -1 : 1) * gsc.dx, (pl.left ? -1 : 1) * gsc.dz, 0.3);
    else if (t < pl.tC) face(fsc, (pl.left ? -1 : 1) * (pa.x - sc.x), (pl.left ? -1 : 1) * (pa.z - sc.z), 0.25);
    else if (p.m === "turn" && t < pl.tC + 0.56) { // rzut z obrotu: po złapaniu tyłem do kosza, potem obrót do obręczy (w czasie, nie w klatkach)
      const s_ = pl.left ? -1 : 1, aP = Math.atan2(s_ * (pa.x - sc.x), s_ * (pa.z - sc.z)), aR = Math.atan2(s_ * toR.x, s_ * toR.z);
      let d = aR - aP; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      fsc.yaw = aP + d * P.sm((t - (pl.tC + 0.28)) / 0.26); fsc.root.rotation.y = fsc.yaw;
    } else face(fsc, (pl.left ? -1 : 1) * toR.x, (pl.left ? -1 : 1) * toR.z, 0.3);
    let ws;
    if (t < pl.tC - 0.15) ws = [[POSE.stand, 1]];
    else if (t < pl.tR) ws = dunk && t > pl.tR - 0.24 ? [[POSE.dunk, 1]] : [[POSE.hold, 1]];
    else if (rimF) { const u = P.sm((t - pl.tR - 0.02) / 0.14); ws = dunk ? [[POSE.dunk, 1 - u], [POSE.slam, u]] : [[POSE.layup, 1]]; }
    else { const u = P.cl((t - pl.tR + 0.14) / 0.22); ws = [[POSE.setShot, 1 - u], [POSE.release, u]]; }
    // radość po koszu tylko przy efektownych akcjach (wsad, alley-oop, końcówka, trójka); po zwykłym rzucie za 2 ręce opadają
    if (t > pl.ev.make + 0.35) { const cu = P.cl((t - pl.ev.make - 0.35) / 0.3), cp = pl.I >= 1 || p.p === 3 ? POSE.celebrate : POSE.stand;
      ws = [[cp, cu], ...ws.map(([a, w]) => [a, w * (1 - cu)])]; }
    const airborne = jy > 0.15;
    const scDrib = pl.B.some((s) => s.k === "drib" && s.w === "S" && t >= s.a && t < s.b);
    apply(fsc, blend(ws), {a: airborne ? 0 : gsc.a, ph: t * 2 * Math.PI * 1.6}, scDrib ? {bp} : null);
    if (shotW < 1) {
      if (scDrib) put(fsc, loco(fsc, gsc.v, true), 1 - shotW);
      else if (t < pl.tC - 0.1) { const lz = loco(fsc, gsc.v, false); if (lz) put(fsc, lz, (1 - shotW) * P.sm((gsc.v - 1.2) / 1.5)); }
    }
    if (shotW > 0) put(fsc, sample(shotClip, t - pl.tR + shotClip.ev.release, MC.b), shotW, dunk ? shotW * (1 - armW) : shotW);
    if (p.f === "j" && (p.fl || "").indexOf("f") >= 0) { // rzut z odchylenia: w locie tułów odchylony od kosza, nogi wysunięte do przodu
      const lw = P.sm((t - (pl.tR - 0.3)) / 0.24) * (1 - P.sm((t - (pl.tR + 0.22)) / 0.26));
      if (lw > 0) fsc.pelvis.quaternion.premultiply(qLean.setFromAxisAngle(XAX, -0.32 * lw));
    }
    // obrońcy (umowni): przy strzelcu i przy podającym
    const ds = P.defS(pl, t), dp = P.defP(pl, t), jd = P.hop(pl.JD, t);
    place(F.ds, pl, ds, jd); place(F.dp, pl, dp);
    const gds = gait({at: (x) => P.defS(pl, x)}, t), gdp = gait({at: (x) => P.defP(pl, x)}, t);
    // obrońca w szybkim biegu (np. pogoń pod kosz przy wsadzie) patrzy, dokąd biegnie; wolniej: przodem do rywala
    if (gds.v > 8 && jd < 0.1) face(F.ds, (pl.left ? -1 : 1) * gds.dx, (pl.left ? -1 : 1) * gds.dz, 0.3);
    else face(F.ds, (pl.left ? -1 : 1) * (sc.x - ds.x), (pl.left ? -1 : 1) * (sc.z - ds.z), 0.35);
    face(F.dp, (pl.left ? -1 : 1) * (pa.x - dp.x), (pl.left ? -1 : 1) * (pa.z - dp.z), 0.35);
    // doskok do rzucającego: od zebrania piłki do rzutu obrońca prostuje się i podnosi rękę (potem wyskok z planu)
    const cw = Math.max(jd > 0.1 ? 1 : 0, p.f === "j" ? P.sm((t - (pl.tR - 0.55)) / 0.3) * (1 - P.sm((t - (pl.ev.make + 0.2)) / 0.4)) : 0);
    apply(F.ds, cw > 0 ? blend([[POSE.defend, 1 - cw], [POSE.contest, cw]]) : POSE.defend, {a: jd > 0.1 ? 0 : gds.a * 0.7, ph: t * 2 * Math.PI * 1.9});
    apply(F.dp, POSE.defend, {a: gdp.a * 0.7, ph: t * 2 * Math.PI * 1.9});
    for (const [f, g, jj, ck] of [[F.ds, gds, jd, cw], [F.dp, gdp, 0, 0]]) { // krok obronny z nagrania, gdy obrońca się przesuwa
      if (jj > 0.1) continue;
      const m = f.mo || (f.mo = {}), rw = P.sm((g.v - 6.5) / 2.5); // szybko: bieg zamiast kroku odstawno-dostawnego
      m.sl = (m.sl || 0) + curDt * Math.min(1.8, g.v / CLIPS.slide.speed);
      if (rw < 1) { const k = P.sm((g.v - 1.5) / 2) * 0.85 * (1 - rw) * (1 - ck); if (k > 0) put(f, sample(CLIPS.slide, m.sl, MC.a), k); }
      if (rw > 0) { const lz = loco(f, g.v, false); if (lz) put(f, lz, rw, rw * (1 - ck)); }
    }
    // piłka: z planu, z przesunięciem do ręki zależnym od kierunku zawodnika
    const hold = pl.B.find((s) => t >= s.a && t < s.b) || pl.B[pl.B.length - 1], who = hold.w === "P" ? fpa : fsc;
    const yaw = who.yaw, fwx = Math.sin(yaw), fwz = Math.cos(yaw), rtx = -fwz, rtz = fwx;
    const ho = {x: (fwx * 0.75 + rtx * 0.38) * (pl.left ? -1 : 1), z: (fwz * 0.75 + rtz * 0.38) * (pl.left ? -1 : 1)};
    const b = P.ballAt(pl, t, ho);
    ball.position.set(fx(pl, b[0]), b[1], fz(pl, b[2]));
    // piłka z dłoni (etap 3): kozioł z nagrania, złapanie i rzut między dłońmi, podanie i rzut płynnie od dłoni do toru z planu
    const sg = hold;
    if (sg.k === "drib") { // kozioł zawsze od dłoni; przed podaniem i przed rzutem piłka przechodzi w obie dłonie
      const isP = sg.w === "P", f = isP ? fpa : fsc, dw = isP ? dribW : (scDrib ? 1 - shotW : 0);
      const gather = isP ? P.sm((t - (pl.tP - 0.3)) / 0.18) : Math.max(shotW, P.sm((t - (sg.b - 0.25)) / 0.2));
      if (dw > 0.5 && f.mo && f.mo.drc) dribBall(f, f.mo.drc, f.mo.drt, ball.position);
      else dribBallBp(f, Math.abs(Math.sin(Math.PI * (t - sg.a) / 0.34)), ball.position);
      if (gather > 0) ball.position.lerp(handBall(f, v3), gather);
    } else if (sg.k === "hold" && sg.w === "S") handBall(fsc, ball.position);
    else if (sg.pass) {
      const u0 = P.sm((t - sg.a) / 0.14), u1 = P.sm((sg.b - t) / 0.16);
      if (u0 < 1) ball.position.lerpVectors(handBall(fpa, v3), ball.position, u0);
      if (u1 < 1) ball.position.lerpVectors(handBall(fsc, v3), ball.position, u1);
    } else if ((sg.k === "air" || sg.k === "line") && sg.a >= pl.tR - 0.01 && t - pl.tR < 0.3) { // wsad: piłka w dłoniach aż nad obręcz, potem w dół przez obręcz
      ball.position.lerpVectors(handBall(fsc, v3), ball.position, dunk ? P.sm((t - (pl.tR + 0.03)) / 0.09) : P.sm((t - pl.tR) / 0.28));
    }
    // obrót piłki: w locie (rzut, podanie) rotacja wsteczna ~2,5 obrotu/s wokół osi poziomej prostopadłej do lotu,
    // w dłoniach bez obrotu, przy koźle lekko do przodu, po koszu wolniej
    bVel.subVectors(ball.position, bPrev); bPrev.copy(ball.position);
    const bsp = Math.min(30, Math.hypot(bVel.x, bVel.z) / curDt);
    if (bsp > 0.5 && sg.k !== "hold") {
      bAx.set(-bVel.z, 0, bVel.x).normalize(); // oś = lot × pion (rotacja wsteczna)
      if (sg.k === "drib") ball.rotateOnWorldAxis(bAx.negate(), bsp / 0.4 * curDt * 0.5);
      else ball.rotateOnWorldAxis(bAx, 15.7 * curDt * (sg.k === "fall" ? 0.35 : 1));
    }
    bsh.position.set(ball.position.x, 0.02, ball.position.z); bsh.material.opacity = Math.max(0.15, 1 - b[1] / 14);
    const ballW0 = {x: ball.position.x, z: ball.position.z};
    // sędziowie: prowadzący za linią końcową, główny przy bliższej linii bocznej za akcją, środkowy po stronie ławek; idą za piłką z opóźnieniem
    const refAt = (tt) => {
      const bb = P.ballAt(pl, Math.max(0, tt), ho), bx = fx(pl, bb[0]), bz = fz(pl, bb[2]), dd = pl.left ? -1 : 1, base = pl.left ? 0 : 94;
      return [[base + dd * 2.6, Math.min(44, Math.max(6, 25 + (bz - 25) * 0.45 - 5))], [Math.min(90, Math.max(4, bx - dd * 13)), 52.6], [Math.min(90, Math.max(4, bx - dd * 3)), -2.6]];
    };
    const rNow = refAt(t - 0.7), rPrev = refAt(t - 0.8);
    REFS.forEach((f, k) => {
      const [x, z] = rNow[k], v = Math.hypot(x - rPrev[k][0], z - rPrev[k][1]) / 0.1;
      f.root.position.set(x, 0, z); face(f, ball.position.x - x, ball.position.z - z, 0.2);
      apply(f, POSE.stand, {a: Math.min(1, v / 11), ph: t * 2 * Math.PI * 1.35});
      const lz = loco(f, v, false); if (lz) put(f, lz, P.sm((v - 1.0) / 1.5));
      lookAt(f, ballW0, 0.9);
    });
    if (XT.length || XO.length) { // pełne piątki: koledzy patrzą na piłkę i przesuwają się, rywale kryją swojego i pomagają
      const X = xPos(pl, t), X0 = xPos(pl, t - 0.06), big = pl.I >= 1 && t > pl.ev.make + 0.4;
      XT.forEach((f, k) => {
        const q = X.T[k], q0 = X0.T[k]; if (!q) { f.root.visible = false; return; }
        place(f, pl, q); const v = Math.hypot(q.x - q0.x, q.z - q0.z) / 0.06;
        if (v > 2.6) face(f, (pl.left ? -1 : 1) * (q.x - q0.x), (pl.left ? -1 : 1) * (q.z - q0.z), 0.2);
        else face(f, ballW0.x - f.root.position.x, ballW0.z - f.root.position.z, 0.12);
        apply(f, big ? blend([[POSE.stand, 0.4], [POSE.celebrate, 0.6]]) : POSE.stand, {a: Math.min(1, v / 14), ph: t * 2 * Math.PI * 1.4 + k});
        const lz = loco(f, v, false); if (lz) put(f, lz, P.sm((v - 1.0) / 1.5));
        lookAt(f, ballW0, 0.9);
      });
      XO.forEach((f, j) => {
        const q = X.O[j], q0 = X0.O[j]; if (!q) { f.root.visible = false; return; }
        place(f, pl, q); const v = Math.hypot(q.x - q0.x, q.z - q0.z) / 0.06, man = X.T[xSpots(pl).A[j]] || q;
        const tx = (man.x + (t < pl.tC ? pa.x : sc.x)) / 2 - q.x, tz = (man.z + (t < pl.tC ? pa.z : sc.z)) / 2 - q.z;
        face(f, (pl.left ? -1 : 1) * tx, (pl.left ? -1 : 1) * tz, 0.15);
        apply(f, POSE.defend, {a: Math.min(1, v / 14) * 0.7, ph: t * 2 * Math.PI * 1.9 + j});
        const m = f.mo || (f.mo = {}); m.sl = (m.sl || 0) + curDt * Math.min(1.8, v / CLIPS.slide.speed);
        const ks = P.sm((v - 1.5) / 2) * 0.85; if (ks > 0) put(f, sample(CLIPS.slide, m.sl, MC.a), ks);
        lookAt(f, ballW0, 0.9);
      });
    }
    [fpa, fsc, F.ds, F.dp, ...REFS, ...XT, ...XO].forEach((f, k) => {
      const bl = blobs[k]; if (!bl) return;
      const y = f.root.position.y, sc_ = f.root.scale.x * (1 + y * 0.12);
      bl.position.set(f.root.position.x, 0.012, f.root.position.z); bl.scale.set(sc_, sc_, sc_); bl.material.opacity = f.root.visible ? 0.62 * Math.max(0, 1 - y / 5) : 0;
    });
    for (let k = 7 + XT.length + XO.length; k < blobs.length; k++) blobs[k].material.opacity = 0;
    // głowa za akcją (etap 3): strzelec patrzy na podającego, po złapaniu na obręcz; podający na odbiorcę, potem za piłką; obrońcy na piłkę
    const rimW = {x: fx(pl, P.RX), z: fz(pl, P.RZ)}, ballW = {x: ball.position.x, z: ball.position.z};
    lookAt(fsc, t < pl.tC ? fpa.root.position : rimW, 1);
    lookAt(fpa, t < pl.tP ? fsc.root.position : ballW, 0.8);
    lookAt(F.ds, ballW, 0.9); lookAt(F.dp, ballW, 0.9);
    // nadgarstek ręki rzucającej: odchylony po złapaniu, przy wypuszczeniu „łabędzia szyja”, potem rozluźnienie
    const s2 = (a0, a1, x) => P.sm((x - a0) / (a1 - a0));
    fsc.arms.R.hd.rotation.x = rimF ? 0.5 * s2(pl.tR, pl.tR + 0.15, t) - 0.5 * s2(pl.ev.make + 0.2, pl.ev.make + 0.5, t)
      : -0.75 * s2(pl.tC, pl.tC + 0.25, t) + 1.75 * s2(pl.tR - 0.1, pl.tR + 0.06, t) - 1.0 * s2(pl.ev.make + 0.25, pl.ev.make + 0.7, t);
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
  /* kamera jak w transmisji / NBA 2K: zawsze z tej samej strony hali (naprzeciw ławek), wysoko (~29°), lekko za akcją;
     środek kadru między piłką, zawodnikami i obręczą; odsuwa się, aż piłka, podający, strzelec i obręcz wejdą w kadr */
  function camTV(pl, t, b) {
    // kamera jak w 2K: blisko akcji, za piłką. Przed podaniem kadr na kozłującym, przy podaniu obaj, po złapaniu strzelec i obręcz
    const d = pl.left ? -1 : 1, pa = pl.PA.at(t), sc = pl.SC.at(t);
    const pts = [new Vector3(fx(pl, b[0]), b[1], fz(pl, b[2])), new Vector3(fx(pl, pa.x), 3, fz(pl, pa.z)), new Vector3(fx(pl, sc.x), 3, fz(pl, sc.z)),
      new Vector3(fx(pl, P.RX), 10, fz(pl, P.RZ))];
    const pre = 1 - P.sm((t - (pl.tP - 0.7)) / 0.5), post = P.sm((t - (pl.tC - 0.1)) / 0.45), mid = Math.max(0, 1 - pre - post);
    const W = [0.55 * pre + 0.45 * mid + 0.5 * post, 0.35 * pre + 0.2 * mid + 0.04 * post, 0.05 * pre + 0.3 * mid + 0.38 * post, 0.05 * pre + 0.05 * mid + 0.08 * post];
    const F = new Vector3(); W.forEach((w, i) => F.addScaledVector(pts[i], w)); F.y = 3.4;
    const need = [pts[0], pts[1], pts[2]].filter((_, i) => i === 0 || (i === 1 ? pre + mid > 0.3 : post + mid > 0.3));
    const u = new Vector3(-0.3 * d, 0.47, 0.83).normalize(), vf = camera.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * camera.aspect);
    const pos = new Vector3(), fwd = new Vector3(), rt = new Vector3(), up = new Vector3(), v = new Vector3(), Y = new Vector3(0, 1, 0);
    let D = 23;
    for (let it = 0; it < 10; it++) { // od ~23 stóp: zawodnicy duzi jak w grze; oddala się tylko, gdy ważni nie mieszczą się w kadrze
      pos.copy(F).addScaledVector(u, D); fwd.subVectors(F, pos).normalize(); rt.crossVectors(fwd, Y).normalize(); up.crossVectors(rt, fwd);
      let ok = true;
      for (const q of need) { v.subVectors(q, pos); const z = v.dot(fwd); if (Math.abs(v.dot(rt) / z) > Math.tan(hf) * 0.78 || Math.abs(v.dot(up) / z) > Math.tan(vf) * 0.74) { ok = false; break; } }
      if (ok) break; D += 3;
    }
    return {pos: pos.clone(), look: F.clone()};
  }
  /* ujęcie otwierające: start wysoko za przeciwległym koszem (telebim i cała hala w kadrze), zjazd do kamery za akcją */
  function introCam(pl, u, b) {
    u = Math.max(0, (u - 0.14) / 0.86); // chwila bez ruchu na początku: telebim z wynikiem w kadrze
    const e = u * u * u * (u * (u * 6 - 15) + 10), end = camTV(pl, 0, b);
    const sp = new Vector3(-38, 55, 25), sl = new Vector3(50, 32, 25);
    if (pl.left) { sp.set(132, 55, 25); sl.set(44, 32, 25); }
    const pos = new Vector3().lerpVectors(sp, end.pos, e); pos.y = sp.y + (end.pos.y - sp.y) * Math.pow(e, 1.5);
    return {pos, look: new Vector3().lerpVectors(sl, end.look, e)};
  }
  function size() {
    const r = wrap.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 10 || h < 10) return; // sekcja zamknięta (wczesne ładowanie): rozmiar ustawi ResizeObserver po otwarciu
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.7 ? 50 : 42; camera.updateProjectionMatrix();
    const pr = renderer.getPixelRatio(), rw = Math.max(64, Math.round(w * pr * RS)), rh = Math.max(64, Math.round(h * pr * RS));
    refl.getRenderTarget().setSize(rw, rh); REFL.texel.value.set(1 / rw, 1 / rh);
  }
  let dbg = null;
  function frameAt(i, t, dt, iu) {
    curDt = dt == null ? 1 / 30 : Math.max(0.001, Math.min(0.1, dt));
    const pl = PL[i], b = pose(pl, Math.max(0, t));
    const c = dbg ? {pos: new Vector3(...dbg[0]), look: new Vector3(...dbg[1])} : (iu != null ? introCam(pl, iu, b) : camTV(pl, Math.max(0, t), b));
    if (dbg || iu != null) dt = null;
    const made = t > pl.ev.make; arena.jumbo.update(null, made);
    if (made !== scoreSt.made || i !== scoreSt.i) { scoreSt.made = made; scoreSt.i = i; if (opts.onScore) opts.onScore({i, p: pl.p, made, side: D.side}); }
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
  function caption(i) { const p = PL[i].p; arena.jumbo.update(p, false); setShotClock(p); onCap({i, n: PL.length, p, D}); }
  function step(ts) {
    raf = 0; const dt = Math.max(0, Math.min(0.05, (ts - last) / 1000)); last = ts;
    clock += dt;
    // płynność: gdy telefon nie wyrabia (średnio < 28 kl./s), obniżamy jakość o stopień (rozdzielczość, potem bez odbicia);
    // próg poniżej 30 kl./s, bo tryb oszczędzania baterii w iPhonie sam ogranicza animację do 30 kl./s
    if (opts.quality == null && qLvl > 0) { warm += dt; if (warm > 2) { fpsN++; fpsT += dt; if (fpsN >= 90) { if (fpsT / fpsN > 0.036) { qLvl--; applyQuality(); size(); } fpsN = 0; fpsT = 0; } } }
    if (intro >= 0) {
      if (!paused) intro += dt;
      if (intro < INTRO) { frameAt(qi, -0.35, null, intro / INTRO); if (vis && !RM && !paused) raf = requestAnimationFrame(step); return; }
      intro = -1; pt = -0.35;
    }
    if (!paused) { pt += dt * SPD; if (pt > PL[qi].dur + HOLD) { qi = (qi + 1) % PL.length; pt = -0.25; camState.init = false; if (qi === 0 && opts.intro !== false) intro = 0; caption(qi); } }
    frameAt(qi, pt, camState.init ? dt : null);
    if (vis && !RM && !paused) raf = requestAnimationFrame(step); // pauza: ostatni kadr zostaje, bez rysowania w kółko
  }
  let live = false; // rysujemy dopiero po kompilacji shaderów w tle (KHR_parallel_shader_compile), bez zacięcia strony
  function kick() { if (!raf && vis && live) { last = performance.now(); raf = requestAnimationFrame(step); } }
  new ResizeObserver(() => { size(); if (!raf && live) frameAt(qi, pt, null); }).observe(wrap);
  size();
  if (typeof IntersectionObserver === "function") new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) kick(); }, {threshold: 0.05}).observe(wrap);
  document.addEventListener("visibilitychange", () => { vis = !document.hidden; if (vis) kick(); });
  caption(0);
  const ready = (renderer.compileAsync && !opts.capture ? renderer.compileAsync(scene, camera) : Promise.resolve()).catch(() => null)
    .then(() => { live = true; if (!opts.capture) kick(); else frameAt(0, 0, null); });
  return {
    pause(v) { paused = v == null ? !paused : v; if (!paused) kick(); return paused; },
    next() {
      if (intro >= 0) { intro = -1; pt = -0.35; camState.init = false; if (paused) frameAt(qi, pt, null); return; } // w przelocie: od razu do 1. akcji
      qi = (qi + 1) % PL.length; pt = -0.25; camState.init = false; caption(qi); if (paused) frameAt(qi, pt, null);
    },
    debugCam(pos, look) { dbg = pos ? [pos, look] : null; },
    renderAt(i, t, dt) { intro = -1; qi = i; pt = t; clock = i * 10 + t; caption(i); frameAt(i, t, dt); },
    figs() { const o = {}; for (const k of ["pa", "sc", "ds", "dp"]) if (F[k]) o[k] = F[k].root.position.toArray().map((v) => +v.toFixed(2));
      o.ball = ball.position.toArray().map((v) => +v.toFixed(2)); if (F.sc) o.scS = +F.sc.root.scale.x.toFixed(3);
      o.x = [...XT, ...XO].filter((f) => f.root.visible).map((f) => f.root.position.toArray().map((v) => +v.toFixed(2)));
      if (F.sc) { const q = new Quaternion(); F.sc.pelvis.getWorldQuaternion(q); const up = new Vector3(0, 1, 0).applyQuaternion(q), fw = new Vector3(0, 0, 1).applyQuaternion(F.sc.root.quaternion);
        o.lean = +up.dot(fw).toFixed(3); o.fw = fw.toArray().map((v) => +v.toFixed(2)); }
      return o; }, // testy
    stop() { vis = false; if (raf) cancelAnimationFrame(raf); raf = 0; },  // testy: zatrzymuje pętlę (kadr zostaje)
    renderIntro(i, u) { intro = -1; qi = i; clock = u * INTRO; caption(i); frameAt(i, -0.35, null, u); },
    plays: PL.map((pl) => ({dur: pl.dur, make: pl.ev.make, m: pl.p.m, f: pl.p.f, tR: pl.tR, tC: pl.tC, tP: pl.tP})),
    quality(l) { if (l != null) { qLvl = l; applyQuality(); size(); } return qLvl; },
    resize() { size(); if (!raf && live) frameAt(qi, pt, null); }, renderer, ready,
  };
}

/* start ze strony: wczytuje parkiet (WebP) i uruchamia scenę; bez WebGL zwraca null (strona zostawia wersję 2,5D) */
export function start(box, D, floorUrl, opts) {
  try {
    const c = document.createElement("canvas");
    if (!c.getContext("webgl2")) return Promise.resolve(null); // three.js wymaga WebGL2
  } catch (e) { return Promise.resolve(null); }
  return new Promise((res) => {
    new TextureLoader().load(floorUrl, (t) => {
      let api = null;
      try { api = init(box, D, Object.assign({}, opts, {floorTex: t})); } catch (e) { if (typeof console !== "undefined") console.error(e); res(null); return; }
      api.ready.then(() => res(api), () => res(api));  // shadery kompilowane w tle (bez zacięcia strony przy przewijaniu)
    }, undefined, () => res(null));
  });
}
