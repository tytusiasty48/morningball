/* MorningBall: animacja asyst w 3D (etap 1, strona testowa). Te same akcje co w wersji 2,5D (plan.js),
   ale prawdziwa scena 3D: parkiet gospodarzy, kosze, hala, manekiny w strojach z numerami, kamera za akcją.
   Prawdziwe (ESPN): podający, strzelec, numery, miejsce i rodzaj akcji, czas, wynik. Umowne: tor ruchu, obrońcy, kibice. */
import {WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, SpotLight, DirectionalLight, Mesh, SphereGeometry,
  MeshStandardMaterial, CanvasTexture, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, PMREMGenerator, Vector3, TextureLoader,
  CircleGeometry, MeshBasicMaterial, PlaneGeometry, CylinderGeometry, BoxGeometry, BackSide, Group, Float32BufferAttribute, Quaternion, Euler, Matrix4, Frustum, Sphere} from "three";
import {Reflector} from "three/examples/jsm/objects/Reflector.js";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as P from "./plan.js";
import * as P2 from "./plan2.js";
import {makeFigure, POSE, blend, apply} from "./figure.js";
import {makeAthlete} from "./athlete.js";
import {makePlayer, build} from "./athlete2.js";
import {logoImg} from "./kits.js";
import {failPlan} from "./gra.js";
import {isoPlan, isoFail, rattle} from "./iso.js";
import * as DR from "./drybling.js";
import * as H from "./hands.js";
import {moveCloth, folds} from "./cloth.js";
import {ground} from "./feet.js";
import {CLIPS, sample, mix, put, pose0, mirror, copyPose} from "./mocap.js";
const DUNK_H0 = 9.1; // wysokość piłki w dłoniach przy wsadzie (skala 1, bez dodatkowego skoku), zmierzona w teście 26.12
import {makeBall} from "./ball.js";
import {makeArena, tickArena, deformNet, REFL, setShotClock} from "./arena.js";
import {CROWD} from "./crowd.js";
import {makePost} from "./post.js";
import {setRig} from "./rig.js";
import {makeReplay} from "./replay.js";

const SPD = 1.0, HOLD = 0.9, INTRO = 4.0;
const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function shadowBlob() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, "rgba(0,0,0,0.55)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}
/* otoczenie do odbić i światła rozproszonego: ciemna hala, pasy LED w barwach gospodarzy, reflektory pod dachem, ciepłe odbicie od parkietu */
let PMG = null; // jeden generator odbić dla wszystkich hal (jego shadery kompilują się raz)
function arenaEnv(renderer, D) {
  const s = new Scene(), bm = (c, k, side) => new MeshBasicMaterial({color: new Color(c).multiplyScalar(k), side: side || 0});
  s.add(new Mesh(new SphereGeometry(400, 32, 16), bm("#04060b", 1, BackSide)));
  const fl = new Mesh(new CircleGeometry(70, 32), bm("#6b4524", 0.55)); fl.rotation.x = -Math.PI / 2; fl.position.y = -7; s.add(fl);
  const ring = (r, y0, y1, c, k) => { const m = new Mesh(new CylinderGeometry(r, r, y1 - y0, 48, 1, true), bm(c, k, BackSide)); m.position.y = (y0 + y1) / 2; s.add(m); };
  ring(95, -7, 16, "#1a2233", 0.3); ring(115, 21, 25, D.hc || "#1d428a", 2.2); ring(165, 69, 72, D.hc || "#1d428a", 1.4);
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, m = new Mesh(new BoxGeometry(7, 1, 7), bm("#fff3df", 14)); m.position.set(72 * Math.cos(a), 92, 56 * Math.sin(a)); s.add(m); }
  if (!PMG || PMG._r !== renderer) { PMG = new PMREMGenerator(renderer); PMG._r = renderer; }
  const t = PMG.fromScene(s, 0.02, 0.1, 1000).texture;
  s.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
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

export function init(box, D0, opts) {
  opts = opts || {};
  opts = opts || {};
  const wrap = box.querySelector(".s3w"), canvas = wrap.querySelector("canvas");
  const renderer = new WebGLRenderer({canvas, antialias: !opts.game, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.capture});
  canvas.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); vis = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (opts.onLost && !dead) opts.onLost(); });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  const camera = new PerspectiveCamera(48, 0.8, 0.5, 900);
  camera.layers.enable(1); // warstwa 1: górna misa (bez odbicia)
  // stan pętli i kamery — wspólny dla wszystkich hal (akcje nocy: każda akcja może być w innej hali)
  let pt = -0.35, paused = false, raf = 0, last = 0, vis = typeof IntersectionObserver !== "function", clock = 0;
  const onCap = opts.onCaption || (() => {}), onSeg = opts.onSeg || (() => {}), onTick = opts.onTick || (() => {});
  const scoreSt = {i: -1, made: null}; // tabliczka z wynikiem: przed koszem wynik sprzed akcji, po koszu nowy (onScore)
  const camState = {pos: new Vector3(), look: new Vector3(), init: false}, SAFE = new Vector3();
  const MC = {a: pose0(), b: pose0(), c: pose0(), d: pose0(), e: pose0(), m: pose0()}; let curDt = 1 / 30, frameNo = 0;
  let qLvl = opts.quality != null ? opts.quality : 2, RS = 0.5, fpsN = 0, fpsT = 0, warm = 0, slow = 0, fine = 0; const FINE = opts.game ? [1.6, 1.35, 1.15] : [2, 1.8, 1.6]; // fine: najpierw łagodnie mniej pikseli (cel ~46 kl./s), dopiero potem niższa jakość
  const REEL = !!D0.reel, GAMES = REEL ? D0.games : [D0], FT = Array.isArray(opts.floorTex) ? opts.floorTex : [opts.floorTex];
  const WS = [], WIP = []; // sceny hal według meczu, budowane przy pierwszym użyciu; WIP: hala w budowie (generator)
  function world(g) {
    if (!WS[g]) { const it = WIP[g] || buildWorld(GAMES[g], FT[g] || FT[0]); WIP[g] = null; let r; do r = it.next(); while (!r.done); done(g, r.value); }
    return WS[g];
  }
  function done(g, w) { WIP[g] = null; WS[g] = w; w.refl.visible = qLvl >= 1; sizeRefl(w); }
  /* następna hala (30.12) powstaje po kawałku, jeden krok na klatkę: trybuny, postacie, shadery, na końcu tekstury na kartę graficzną. Wcześniej wszystko naraz
     przy zmianie meczu zatrzymywało obraz. rp: powtórka bieżącej akcji (wybór ujęć też policzony zawczasu) */
  function* prep(g, rp) {
    if (!WS[g]) { const it = WIP[g] || (WIP[g] = buildWorld(GAMES[g], FT[g] || FT[0])); for (;;) { const r = it.next(); if (r.done) { done(g, r.value); break; } yield; if (WIP[g] !== it) return; } yield; }
    const w = WS[g];
    if (!w.prep) {
      const tx = new Set(), add = (v) => { if (v && v.isTexture && !v.isRenderTargetTexture && v.image) tx.add(v); };
      for (const o of [...w.scene.children]) {
        renderer.setRenderTarget(post ? post.rt : null); const ms = renderer.compile(o, camera, w.scene); renderer.setRenderTarget(null); // światła tej hali liczą się przy okazji, więc cienie biorą gotowe shadery
        for (const m of ms) { for (const k in m) add(m[k]); const u = renderer.properties.get(m).uniforms; for (const k in u) add(u[k] && u[k].value); }
        if (ms.size > 2) { yield; if (WS[g] !== w) return; }
      }
      for (const t of tx) { renderer.initTexture(t); yield; if (WS[g] !== w) return; }
      w.prep = true;
    }
    if (rp) { yield; rsh(rp); }
  }
  /* rolka: w pamięci karty graficznej tylko bieżąca i następna hala; pozostałe zwalniane (przy powrocie budowane od nowa) */
  function dropWorld(g) {
    const w = WS[g]; if (!w) return; WS[g] = null;
    const keep = new Set(); for (const x of WS) if (x) x.scene.traverse((o) => { if (o.geometry) keep.add(o.geometry); }); // siatki ciał wspólne z halą, która zostaje
    const seen = new Set(), tex = (m) => { for (const k in m) { const v = m[k]; if (v && v.isTexture && !v.userData.shared && !seen.has(v)) { seen.add(v); v.dispose(); } } };
    w.scene.traverse((o) => {
      if (o.geometry && !seen.has(o.geometry) && !keep.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
      for (const m of [].concat(o.material || [])) if (!seen.has(m)) { seen.add(m); tex(m); if (m.uniforms) for (const u of Object.values(m.uniforms)) if (u && u.value && u.value.isTexture && !u.value.userData.shared) u.value.dispose(); m.dispose(); }
      if (o.isLight && o.shadow && o.shadow.map) { o.shadow.map.dispose(); o.shadow.map = null; }
    });
    w.refl.getRenderTarget().dispose();
    if (w.scene.environment) w.scene.environment.dispose();
  }
  let post = null, noPost = false; // obraz jak z kamery (post.js): nieostre tło, poświata, kolory; noPost: bufor nie działa na tym urządzeniu
  function applyQuality() {
    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(qLvl >= 2 ? Math.min(FINE[fine], dpr) : qLvl === 1 ? Math.min(opts.game ? 1.1 : 1.5, dpr) : 1);
    RS = qLvl >= 2 ? 0.5 : 0.36; for (const w of WS) if (w) w.refl.visible = qLvl >= 1; REFL.k.value = qLvl >= 1 ? 0.92 : 0; if (post) post.level = qLvl;
  }
  applyQuality();
  if (opts.post !== false) post = makePost(renderer); if (post) post.level = qLvl;

  /* jedna hala: scena, światła, parkiet z odbiciem, kibice, zawodnicy, piłka i plan akcji tego meczu */
  function* buildWorld(D, floorTex) { // generator: przerwy (yield) dla prep()
    const scene = new Scene();
    scene.background = new Color("#010204"); scene.fog = new Fog("#010204", 120, 300);
    scene.environment = arenaEnv(renderer, D); yield;
    scene.add(new HemisphereLight("#9aabc9", "#3a2614", 0.34));
    // światło jak w transmisji: równo na całym parkiecie (szerszy stożek), spadek dopiero na trybunach; doświetlenie od strony kamery TV
    const key = new SpotLight("#fff1dc", 3.5, 0, 0.64, 0.32, 0); key.position.set(47, 95, 30); key.target.position.set(47, 0, 25);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 40; key.shadow.camera.far = 140; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 2.4; key.shadow.intensity = 0.84; /* 30.12: miększy brzeg i jaśniejszy środek cienia, bo w hali świeci wiele lamp naraz */
    scene.add(key, key.target);
    const rimL = new DirectionalLight("#c9dcff", 0.35); rimL.position.set(-40, 50, -60); scene.add(rimL);
    const tvL = new DirectionalLight("#fff4e6", 0.55); tvL.position.set(47, 40, 110); tvL.target.position.set(47, 0, 25); scene.add(tvL, tvL.target);
    if (opts.logos) { D = Object.assign({}, D); if (!D.la) D.la = opts.logos.a; if (!D.lh) D.lh = opts.logos.h; }
    const arena = yield* makeArena(D, floorTex, renderer.capabilities.getMaxAnisotropy());
    scene.add(arena.grp);
    // odbicie w parkiecie: druga kamera pod parkietem renderuje scenę do tekstury (warstwa 0), parkiet miesza ją z drewnem
    const refl = new Reflector(new PlaneGeometry(106, 60.8), {textureWidth: 256, textureHeight: 256, clipBias: 0.002, multisample: 0});
    refl.rotation.x = -Math.PI / 2; refl.position.set(47, 0, 24); refl.renderOrder = -10;
    refl.material.colorWrite = false; refl.material.depthWrite = false;
    refl.getReflectionCamera(camera).layers.set(0); refl.getReflectionCamera(camera).layers.enable(2); // warstwa 2: zastępczy tłum
    scene.add(refl);
    REFL.tex.value = refl.getRenderTarget().texture; REFL.mat.value = refl.material.uniforms.textureMatrix.value;
    // zawodnicy: podający, strzelec (barwy drużyny z najlepszym podającym), dwaj umowni obrońcy
    const tc = D.c, nf = D.jt || (lum(tc) > 0.6 ? "#0b0d12" : "#ffffff"), oc = D.co, onf = lum(oc) > 0.6 ? "#0b0d12" : "#ffffff";
    // etap 3: ciągłe ciała ze skórą na kościach (athlete.js); numer i nazwisko z danych ESPN
    // wygląd z danych (people.py): sk kolor skóry, hr włosy ("" = łysy), ht wzrost w calach → skala postaci
    const PP = D.ppl || {}, look = (id, dsk) => { const e = PP[id] || {}; return {sk: e.sk || dsk, hr: e.hr, hs: e.hs, hb: e.hb, hp: e.hp, bd: e.bd, id, sc: e.ht ? Math.min(1.14, Math.max(0.92, e.ht / 76.5)) : 1, b: build(e.ht, e.wt)}; };
    // buty (akcje nocy): kolor umowny, stały dla zawodnika (ESPN go nie podaje) — biel, czerń, barwa drużyny i kilka popularnych
    const SHOES = [["#f4f4f4", "#f4f4f4"], ["#151515", "#151515"], ["#151515", "#f2f2f2"], ["#f4f4f4", "#151515"], [null, "#f2f2f2"], ["#c8102e", "#f2f2f2"],
      ["#8f959c", "#f2f2f2"], ["#f4f4f4", "#a8754a"], ["#1d428a", "#f2f2f2"], ["#e8e1cf", "#f2f2f2"], [null, "#151515"], ["#f4f4f4", "#f4f4f4"]];
    const shoeOf = (lk, col) => { if (!D.reel || !lk.id) return [lum(col) < 0.3 ? "#ececec" : "#141414", "#e9e9e9"]; const z = SHOES[P.hsh("but" + lk.id) % SHOES.length]; return [z[0] || col, z[1]]; };
    const NICK = {ATL: "Hawks", BOS: "Celtics", BKN: "Nets", CHA: "Hornets", CHI: "Bulls", CLE: "Cavaliers", DAL: "Mavericks", DEN: "Nuggets", DET: "Pistons",
      GSW: "Warriors", HOU: "Rockets", IND: "Pacers", LAC: "Clippers", LAL: "Lakers", MEM: "Grizzlies", MIA: "Heat", MIL: "Bucks", MIN: "Timberwolves",
      NOP: "Pelicans", NYK: "Knicks", OKC: "Thunder", ORL: "Magic", PHI: "76ers", PHX: "Suns", POR: "Trail Blazers", SAC: "Kings", SAS: "Spurs",
      TOR: "Raptors", UTA: "Jazz", WAS: "Wizards"};
    const tmA = NICK[D.t] || "", tmO = NICK[D.t === D.home ? D.away : D.home] || ""; // klub podającego i rywala
    // strój (29.12, etap 2): własny wzór klubu; komplet umowny (ESPN go nie podaje): gospodarze jasny, goście ciemny
    const cA = D.t || "", cO = D.t === D.home ? D.away : D.home;
    const mk = (col, num, fill, name, lk, team) => { const [shoe, sole] = shoeOf(lk, col), club = (team === tmA ? cA : cO) || ""; return makePlayer({club, logo: club === D.home ? D.lh : D.la, light: club === D.home, sid: lk.id ? "n" + lk.id : "", jersey: col, num, numFill: fill, numEdge: lum(fill) > 0.5 ? "#0b0d12" : "#ffffff", trim: fill,
      name, team, skin: lk.sk || "#8a5a3c", hair: D.reel && lk.hs === "b" ? "" : lk.hr, hs: D.reel ? lk.hs : null, hb: D.reel ? lk.hb : null, hp: D.reel ? lk.hp : null, bd: D.reel ? lk.bd : null, scale: lk.sc, build: lk.b, shoe, sole}); };
    const F = {pa: mk(tc, D.j || "", nf, D.short, look(D.id), tmA), sc: null}; yield;
    F.ds = mk(oc, "", onf, "", look(null, "#7a4e33"), tmO); yield; F.dp = mk(oc, "", onf, "", look(null, "#b07a55"), tmO); yield;
    for (const k of ["pa", "ds", "dp"]) scene.add(F[k].root);
    /* akcje nocy (28.12): podający zmienia się z akcją (asystujący z ESPN), w kontrze dochodzą rywal, który stracił piłkę,
       i trzeci zawodnik (przechwyt albo zbiórka); tworzeni od razu przy starcie, widoczni tylko w swojej akcji */
    const paBy = {}, obBy = {}, xaBy = {}, pa0 = F.pa;
    const roleFig = (by, d, mine, dsk) => {
      const id = d[2] || d[1];
      if (!by[id]) { by[id] = mine ? mk(tc, d[0] || "", nf, d[1], look(d[2]), tmA) : mk(oc, d[0] || "", onf, d[1], look(d[2], dsk), tmO); by[id].root.visible = false; scene.add(by[id].root); }
      return by[id];
    };
    for (const p of D.plays) { if (p.pa) { roleFig(paBy, p.pa, true); yield; } if (p.tr && p.tr.o) { roleFig(obBy, p.tr.o, false, "#7a4e33"); yield; if (p.bl) { roleFig(obBy, p.bl.rv, false); yield; } } if (p.tr && p.tr.x) { roleFig(xaBy, p.tr.x, true); yield; } }
    function setRole(p, pl, t) {
      const pa = p.pa ? roleFig(paBy, p.pa, true) : pa0, ob = pl.OB && p.tr.o ? roleFig(obBy, pl.blk && t > 0.2 ? p.bl.rv : p.tr.o, false, "#7a4e33") : null, xa = pl.XA && p.tr.x ? roleFig(xaBy, p.tr.x, true) : null;
      for (const by of [paBy, obBy, xaBy]) for (const k in by) { const f = by[k]; f.root.visible = f === pa || f === ob || f === xa; }
      pa0.root.visible = pa === pa0; if (pl.solo) pa.root.visible = false;
      F.pa = pa; F.ob = ob; F.xa = xa;
    }
    // sędziowie (jak w transmisji): szare koszulki z krótkim rękawem, czarne spodnie; chodzą za akcją. Postacie umowne: bez nazwisk, numerów i znaków
    const REFS = [];
    for (const [sk, hr, sc] of [["#c98f66", "#77736e", 0.95], ["#6e452d", "#121010", 0.97], ["#dcae88", "", 0.93]]) {
      const f = makePlayer({ref: true, jersey: "#8f949b", trim: "#202126", pants: "#141519", sock: "#101012", shoe: "#0d0d0f", sole: "#1d1d20", sleeve: true, skin: sk, hair: hr, num: "", scale: sc});
      scene.add(f.root); REFS.push(f); yield;
    }
    // miękkie cienie kontaktowe pod zawodnikami i sędziami (jak okluzja w grach); słabną, gdy postać jest w powietrzu
    const blobTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 1, 32, 32, 31);
      g.addColorStop(0, "rgba(0,0,0,0.8)"); g.addColorStop(0.5, "rgba(0,0,0,0.38)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new CanvasTexture(c); })();
    const blobs = Array.from({length: 16}, () => { const m = new Mesh(new CircleGeometry(1.2, 24), new MeshBasicMaterial({map: blobTex, color: "#000000", transparent: true, depthWrite: false}));
      m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.layers.set(1); scene.add(m); return m; });
    // trenerzy przy ławkach (garnitury, stoją przy linii bocznej)
    for (const [x, col, sk] of [[31.6, "#1b1f28", "#e0b08a"], [62.4, "#23262e", "#7f5036"]]) {
      const f = makeFigure({jersey: col, num: "", numFill: "#ffffff", numEdge: "#000000", skin: sk, shoe: "#0c0c0e", suit: true});
      f.root.position.set(x, 0, -3.0); apply(f, POSE.stand, {a: 0, ph: 0}); scene.add(bake(f)); yield;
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
    for (const p of D.plays) { for (const d of p.tm || []) { xFig(d, true); yield; } for (const d of p.op || []) { xFig(d, false); yield; } }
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
    function xPos(pl, t) { // kontra: przed stratą rywale atakują lewy kosz (nasi ich kryją), potem wszyscy biegną na swoje miejsca
      if (!pl.tr) return xHalf(pl, t);
      if (!pl._xt) {
        const xs = xSpots(pl), tm = pl.p.tm || [], op = pl.p.op || [], LR = P.V(P2.LX, P.RZ), mir = (q) => P.V(94 - q.x, 50 - q.z), X = pl.X;
        const t0 = pl.t0 - 0.1, end = pl.dur + 0.4;
        // przed stratą: rywale na lustrzanych miejscach wokół lewego kosza (z dala od piłki i od głównych zawodników), nasi 3 stopy przed nimi
        const main0 = [[pl.PA.at(t0), 5.5], [pl.SC.at(t0), 5.5], [dSf(pl, t0), 5], [dPf(pl, t0), 5], [X.G, 8]];
        if (pl.OB) main0.push([pl.OB.at(t0), 7]); if (pl.XA) main0.push([pl.XA.at(t0), 5.5]);
        const preO = P2.spread(op.map((_, j) => mir(xs.T[xs.A[j]] || xs.T[0] || P.V(70, 25))), main0, 7);
        const preT = P2.spread(tm.map((_, k) => { const j = xs.A.indexOf(k), o = j >= 0 ? preO[j] : mir(xs.T[k] || P.V(70, 25)); return P.add(o, P.mul(P.nrm(P.sub(LR, o)), 3)); }),
          [...main0, ...preO.map((q) => [q, 2.8])], 5);
        const av = (tt) => { const o = [pl.PA.at(tt), pl.SC.at(tt), dSf(pl, tt), dPf(pl, tt)]; if (pl.OB) o.push(pl.OB.at(tt)); if (pl.XA) o.push(pl.XA.at(tt)); return o; };
        const nT = preT.length, rk = [...preT.map((_, k) => X.react + 0.3 + 0.25 * k), ...preO.map((_, j) => X.react + 0.25 + 0.22 * j)];
        const all = P2.steerAll(t0, end, [...preT, ...preO], (tt) => { const h = xHalf(pl, tt), S0 = [...preT, ...preO];
          return S0.map((q, j) => tt < rk[j] ? q : (j < nT ? h.T[j] : h.O[j - nT]) || q); },
          [...preT.map((_, k) => 19 + 1.5 * (k % 2)), ...preO.map((_, j) => 19.5 + (j % 2) * 1.5)], 24, av, 3.0); // 30.12: biegną szybciej (było 16–17 stóp/s), ale wolniej od piłki, więc grupa rozciąga się za akcją
        pl._xt = {T: all.slice(0, nT), O: all.slice(nT)};
      }
      return {T: pl._xt.T.map((s) => s.at(t)), O: pl._xt.O.map((s) => s.at(t))};
    }
    function xHalf(pl, t) { // pozycje w ustawionym ataku (układ planu); funkcja czasu, więc ruch jest płynny w obie strony
      const xs = xSpots(pl), R = P.V(P.RX, P.RZ), pa = pl.PA.at(t), sc = pl.SC.at(t), tm = pl.p.tm || [];
      const main = [pa, sc, dSf(pl, t), dPf(pl, t)], ref = t < pl.tC ? pa : sc;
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
    const ball = makeBall(0.4); scene.add(ball);
    const bsh = new Mesh(new CircleGeometry(0.55, 24), new MeshBasicMaterial({map: shadowBlob(), transparent: true, depthWrite: false}));
    bsh.rotation.x = -Math.PI / 2; scene.add(bsh);

    // akcje nocy: solo i kontry z plan2.js; akcje z asystą w ustawionym ataku (i całe archiwum) jak dotąd z plan.js
    const PL = D.plays.map((p, i) => p.iso ? isoPlan(p, i, D.side) : (p.tr || p.k === "solo" || (D.reel && P.W(p.x, p.y).x < 46)) ? P2.plan2(p, i, D.side) : P.plan(p, i, D.side));
    for (const pl of PL) { const b0 = pl.B[0]; if (b0 && (b0.k === "drib" || b0.k === "hold")) b0.a -= P2.LEAD; } // 30.12: piłka w rękach także w czasie przelotu nad halą (czas w nim płynie)
    // 29.12: tory z planu mają ostre załamania prędkości na styku odcinków (szarpnięcia); średnia ważona z ±0,1 s je wygładza
    const KW = [1, 2, 3, 2, 1];
    for (const pl of PL) for (const k of ["SC", "PA", "OB", "XA"]) { const tr = pl[k]; if (!tr || !tr.at || tr._sm) continue;
      const raw = tr.at.bind(tr); tr._raw = raw; tr._sm = 1;
      tr.at = (t) => { let x = 0, z = 0; for (let i = 0; i < 5; i++) { const q = raw(t + (i - 2) * 0.05); x += q.x * KW[i]; z += q.z * KW[i]; } return P.V(x / 9, z / 9); }; }
    const dSf = (pl, x) => pl.DS ? pl.DS.at(x) : P.defS(pl, x), dPf = (pl, x) => pl.DPt ? pl.DPt.at(x) : P.defP(pl, x);

    /* 29.12: obrońcy i zawodnicy bez piłki poruszają się jak ludzie: za celem z planu, najwyżej 20 stóp/s, przyspieszenie do 32 stóp/s²
       (wcześniej cele potrafiły skakać nawet o 80 stóp/s), nikt nie wchodzi w nikogo; gdy zawodnik z piłką wpada na obrońcę, obrońca
       ustępuje i jest kontakt (przepychanie barkiem). Liczone raz na akcję co 1/60 s, więc każde odtworzenie jest takie samo. */
    function simSec(pl) {
      if (pl._sim) return pl._sim;
      const dt = 1 / 60, t0 = (pl.t0 != null ? pl.t0 : -0.25) - P2.LEAD - 0.1, t1 = pl.dur + 1.4, N = Math.ceil((t1 - t0) / dt) + 2;
      const X0 = xPos(pl, t0), nT = X0.T.length, nO = X0.O.length, nA = 2 + nT + nO;
      const tg = (X, k, t) => k === 0 ? dSf(pl, t) : (k === 1 ? (pl.solo ? null : dPf(pl, t)) : (k < 2 + nT ? X.T[k - 2] : X.O[k - 2 - nT]));
      const pos = new Float32Array(N * nA * 2), vis = new Uint8Array(N * nA), con = new Float32Array(N * (nA + 1) * 3);
      const px = [], pz = [], vx = new Array(nA).fill(0), vz = new Array(nA).fill(0), on = [];
      for (let k = 0; k < nA; k++) { const q = tg(X0, k, t0); px.push(q ? q.x : 0); pz.push(q ? q.z : 0); on.push(!!q); }
      const VMAX = pl.tr ? 28 : 20, AMAX = pl.tr ? 42 : 32, MIN = 1.9, MINF = 2.0;
      const fixAt = (t) => [pl.SC.at(t), ...(pl.solo ? [] : [pl.PA.at(t)]), ...(pl.OB ? [pl.OB.at(t)] : []), ...(pl.XA ? [pl.XA.at(t)] : [])];
      const fTm = [0, ...(pl.solo ? [] : [0]), ...(pl.OB ? [1] : []), ...(pl.XA ? [0] : [])], aTm = (k) => (k >= 2 && k < 2 + nT ? 0 : 1); // drużyny: 0 = atakujący (strzelec), 1 = rywale
      let Xc = X0, Xn = X0, Fc = fixAt(t0);
      for (let n = 0; n < N; n++) {
        const t = t0 + n * dt; Xn = xPos(pl, t + dt); const Fn = fixAt(t + dt);
        for (let k = 0; k < nA; k++) {
          const q = tg(Xc, k, t), qn = tg(Xn, k, t + dt);
          if (!q) { on[k] = false; continue; }
          if (!on[k]) { px[k] = q.x; pz[k] = q.z; vx[k] = vz[k] = 0; on[k] = true; }
          let dx = ((qn || q).x - q.x) / dt + (q.x - px[k]) / 0.16, dz = ((qn || q).z - q.z) / dt + (q.z - pz[k]) / 0.16;
          const sep = (ox, oz, R0, kk) => { const ex = px[k] - ox, ez = pz[k] - oz, d = Math.hypot(ex, ez); if (d < R0 && d > 1e-3) { dx += ex / d * (R0 - d) * kk; dz += ez / d * (R0 - d) * kk; } };
          Fc.forEach((f, j) => sep(f.x, f.z, k === 0 && j === 0 ? 2.3 : 2.9, 9)); // osobista przestrzeń (obrońca strzelca może dojść do kontaktu bark w bark)
          for (let j = 0; j < nA; j++) if (j !== k && on[j]) sep(px[j], pz[j], 2.7, 6);
          const L = Math.hypot(dx, dz); if (L > VMAX) { dx *= VMAX / L; dz *= VMAX / L; }
          let ax = dx - vx[k], az = dz - vz[k]; const A = Math.hypot(ax, az), am = AMAX * dt; if (A > am) { ax *= am / A; az *= am / A; }
          vx[k] += ax; vz[k] += az; px[k] += vx[k] * dt; pz[k] += vz[k] * dt;
        }
        const cb = n * (nA + 1) * 3;
        for (let k = 0; k < nA; k++) { // zderzenia: z zawodnikiem z piłką (on ma pierwszeństwo, obrońca ustępuje) i między sobą
          if (!on[k]) continue;
          Fc.forEach((f, j) => {
            const ex = px[k] - f.x, ez = pz[k] - f.z, d = Math.hypot(ex, ez);
            const riv = fTm[j] !== aTm(k); // pochylenie i przepychanie tylko między rywalami
            if (riv && d < 2.5 && d > 1e-3) { // kontakt bark w bark: zawodnik z piłką mija albo naciera na obrońcę z prędkością
              const fvx = (Fn[j].x - f.x) / dt, fvz = (Fn[j].z - f.z) / dt, sp = Math.hypot(fvx, fvz);
              if (sp > 5) { const s_ = Math.min(1, (2.5 - d) / 0.45) * Math.min(1, sp / 10), c = cb + k * 3, nx = ex / d, nz = ez / d;
                if (s_ > con[c]) { con[c] = s_; con[c + 1] = -nx; con[c + 2] = -nz; }
                if (j === 0 && s_ > con[cb + nA * 3]) { con[cb + nA * 3] = s_; con[cb + nA * 3 + 1] = nx; con[cb + nA * 3 + 2] = nz; } } // strzelec tylko z rywalami
            }
            if (d < MINF) {
              const nx = d > 1e-3 ? ex / d : 0, nz = d > 1e-3 ? ez / d : 1, pen = MINF - d;
              const mv = Math.min(pen, 0.12 + Math.max(0, pen - 0.35) * 0.6); px[k] += nx * mv; pz[k] += nz * mv; // głębszy kontakt: obrońca odskakuje szybciej (odepchnięcie barkiem, najwyżej ~17 stóp/s)
              const vn = vx[k] * nx + vz[k] * nz; if (vn < 0) { vx[k] -= vn * nx; vz[k] -= vn * nz; } // nie napiera dalej na zawodnika z piłką
              const fvx = (Fn[j].x - f.x) / dt, fvz = (Fn[j].z - f.z) / dt, push = -(fvx * nx + fvz * nz); // zawodnik z piłką naciera na obrońcę
              if (riv && push > 2) { const s_ = Math.min(1, pen / 0.3) * Math.min(1, push / 8), c = cb + k * 3;
                if (s_ > con[c]) { con[c] = s_; con[c + 1] = -nx; con[c + 2] = -nz; }
                if (j === 0 && s_ > con[cb + nA * 3]) { con[cb + nA * 3] = s_; con[cb + nA * 3 + 1] = nx; con[cb + nA * 3 + 2] = nz; } }
            }
          });
          for (let j = k + 1; j < nA; j++) {
            if (!on[j]) continue;
            const ex = px[k] - px[j], ez = pz[k] - pz[j], d = Math.hypot(ex, ez);
            if (d < MIN) { const nx = d > 1e-3 ? ex / d : 1, nz = d > 1e-3 ? ez / d : 0, h = Math.min(0.05, (MIN - d) / 2); px[k] += nx * h; pz[k] += nz * h; px[j] -= nx * h; pz[j] -= nz * h; }
          }
        }
        for (let k = 0; k < nA; k++) { pos[(n * nA + k) * 2] = px[k]; pos[(n * nA + k) * 2 + 1] = pz[k]; vis[n * nA + k] = on[k] ? 1 : 0; }
        Xc = Xn; Fc = Fn;
      }
      return (pl._sim = {t0, dt, N, nA, nT, nO, pos, vis, con});
    }
    function simAt(S, k, t) { // pozycja agenta k w chwili t (plan), null gdy niewidoczny
      if (S.ct != null && t > S.ct) t = S.ct; // gra: akcja zatrzymana po nieudanym przechwycie
      const u = Math.max(0, Math.min(S.N - 1.001, (t - S.t0) / S.dt)), n = Math.floor(u), w = u - n, i0 = (n * S.nA + k), i1 = ((n + 1) * S.nA + k);
      if (!S.vis[i0] && !S.vis[i1]) return null;
      return P.V(S.pos[i0 * 2] + (S.pos[i1 * 2] - S.pos[i0 * 2]) * w, S.pos[i0 * 2 + 1] + (S.pos[i1 * 2 + 1] - S.pos[i0 * 2 + 1]) * w);
    }
    function simCon(S, k, t) { // kontakt (0–1) i kierunek natarcia, uśredniony z ±0,12 s (płynne wychylenie)
      let s = 0, x = 0, z = 0, c = 0;
      for (let d = -0.12; d <= 0.1201; d += 0.04) { const n = Math.max(0, Math.min(S.N - 1, Math.round((t + d - S.t0) / S.dt))), b = (n * (S.nA + 1) + k) * 3;
        s += S.con[b] * (1 - Math.abs(d) / 0.16); x += S.con[b + 1] * S.con[b]; z += S.con[b + 2] * S.con[b]; c++; }
      const L = Math.hypot(x, z) || 1; return {s: s / c * 1.6, x: x / L, z: z / L};
    }

    /* współrzędne akcji: w 2. połowie (pl.left) obrót o 180° wokół środka boiska */
    const fx = (pl, x) => (pl.left ? 94 - x : x), fz = (pl, z) => (pl.left ? 50 - z : z);
    let faceMax = 1e9, pl0 = null, lastT = 0; // 29.12: obrót najwyżej ~9 rad/s (wcześniej obrońca potrafił obrócić się o 180° w kilka klatek, stopy wirowały)
    function face(f, dx, dz, k) { if (Math.hypot(dx, dz) < 1e-4) return; const y = Math.atan2(dx, dz); let d = y - f.yaw; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const cn = faceMax < 1e8; if (cn && Math.abs(d) > 2.3 && f._ts && lastT - f._tt < 0.3 && lastT >= f._tt && Math.sign(d) !== f._ts) d += f._ts * 2 * Math.PI; // obrót o prawie 180°: raz wybrana strona zostaje (bez kręcenia się tam i z powrotem)
      if (Math.abs(d) > 0.3) { f._ts = Math.sign(d); f._tt = lastT; }
      f.yaw += Math.max(-faceMax, Math.min(faceMax, d * (k == null || !cn ? 1 : k))); if (f.yaw > Math.PI * 2) f.yaw -= Math.PI * 2; if (f.yaw < -Math.PI * 2) f.yaw += Math.PI * 2; f.root.rotation.y = f.yaw; }
    /* bez obrony (sędzia, kolega bez piłki): stojąc przodem do piłki, w ruchu przodem do kierunku biegu, tułów najwyżej ~35° w stronę akcji (głowa patrzy na
       piłkę); wcześniej ruszali bokiem w niskim kroku obronnym i dopiero po chwili się odwracali (widoczne przysiady) */
    function faceGo(f, vx, vz, v, bx, bz, k) {
      const yb = Math.atan2(bx, bz), ym = v > 0.5 ? Math.atan2(vx, vz) : yb, lim = Math.PI - (Math.PI - 0.6) * P.sm((v - 0.6) / 1.4); let d = yb - ym; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const y = ym + Math.max(-lim, Math.min(lim, d)); face(f, Math.sin(y), Math.cos(y), k);
    }
    /* nikt nie przechodzi przez nikogo (30.12): ostatnie rozsunięcie postaci w kadrze; zawodnik z piłką i rzucający nie zmieniają toru,
       ustępują pozostali, płynnie (najwyżej ~8 stóp/s) i wracają na swój tor, gdy robi się miejsce */
    const sepL = []; let sepH = null;
    function separate(cont, fixed) {
      const dt = curDt, D0 = 1.8; sepL.length = 0;
      for (const f of figList()) { if (!f.root.visible || !f.nm) continue; const m = f.mo || (f.mo = {}); if (!cont || m.ox == null) m.ox = m.oz = 0; const e = Math.exp(-dt / 0.45), c = Math.cos(f.yaw), s = Math.sin(f.yaw), p = f.pelvis.position, k = f.root.scale.x;
        sepL.push({f, m, w: fixed.indexOf(f) >= 0 ? 0 : 1, x: f.root.position.x + (p.x * c + p.z * s) * k, z: f.root.position.z + (p.z * c - p.x * s) * k, ox: m.ox * e, oz: m.oz * e, h: f.head.getWorldPosition(new Vector3())}); }
      for (let it = 0; it < 3; it++) for (let i = 0; i < sepL.length; i++) for (let j = i + 1; j < sepL.length; j++) {
        const a = sepL[i], b = sepL[j]; if (!a.w && !b.w) continue; let dx = a.x + a.ox - b.x - b.ox, dz = a.z + a.oz - b.z - b.oz; const d = Math.hypot(dx, dz); if (d >= D0) continue;
        if (d < 0.05) { dx = Math.cos(i * 2.4); dz = Math.sin(i * 2.4); } else { dx /= d; dz /= d; } const q = (D0 - d) / (a.w + b.w); a.ox += dx * q * a.w; a.oz += dz * q * a.w; b.ox -= dx * q * b.w; b.oz -= dz * q * b.w; }
      for (let it = 0; it < 2; it++) for (let i = 0; i < sepL.length; i++) for (let j = i + 1; j < sepL.length; j++) { // pochyleni ku sobie: głowy co najmniej 1,2 stopy od siebie
        const a = sepL[i], b = sepL[j]; if (!a.w && !b.w) continue; const dy = a.h.y - b.h.y, D1 = 1.44 - dy * dy; if (D1 <= 0) continue; let dx = a.h.x + a.ox - b.h.x - b.ox, dz = a.h.z + a.oz - b.h.z - b.oz; const d = Math.hypot(dx, dz), D = Math.sqrt(D1); if (d >= D) continue;
        if (d < 0.05) { dx = a.x - b.x; dz = a.z - b.z; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; } else { dx /= d; dz /= d; } const q = (D - d) / (a.w + b.w); a.ox += dx * q * a.w; a.oz += dz * q * a.w; b.ox -= dx * q * b.w; b.oz -= dz * q * b.w; }
      for (const a of sepL) { const lim = cont ? 8 * dt : 9, ux = a.ox - a.m.ox, uz = a.oz - a.m.oz, u = Math.hypot(ux, uz), g = u > lim ? lim / u : 1; a.m.ox += ux * g; a.m.oz += uz * g; a.f.root.position.x += a.m.ox; a.f.root.position.z += a.m.oz; if (!a.w && a.f === sepH) { ball.position.x += a.m.ox; ball.position.z += a.m.oz; } } // przejmuje piłkę w trakcie ustępowania: piłka idzie razem z nim
    }
    /* obrót w miejscu (30.12): drobne kroki zamiast stóp sunących po łuku; tylko nogi, gdy zawodnik stoi na parkiecie */
    /* biodra w stronę ruchu, tułów zostaje (30.12): gdy ktoś idzie albo biegnie skosem do kierunku, w którym patrzy, nogi idą po torze ruchu, a nie obok niego
       (wcześniej stopy sunęły w bok); przy cofaniu tak samo względem pleców, w kroku obronnym bez zmian */
    const qH = new Quaternion(), qH2 = new Quaternion(), YA = new Vector3(0, 1, 0);
    function hips(f, cont, off) {
      const m = f.mo || (f.mo = {}), vw = m.vw; let a = 0;
      if (!off && vw && m.lf === frameNo && m.lpc) { const sy = Math.sin(f.yaw), cy = Math.cos(f.yaw), s = Math.hypot(vw[0], vw[1]), vf = vw[0] * sy + vw[1] * cy, vl = vw[0] * cy - vw[1] * sy, k = vf < 0 && s < 9 ? -1 : 1; a = Math.max(-0.9, Math.min(0.9, Math.atan2(k * vl, k * vf))) * P.sm((s - 1) / 1.5) * (1 - (m.wS || 0)); }
      m.hq = cont && m.hq != null ? m.hq + Math.max(-7 * curDt, Math.min(7 * curDt, a - m.hq)) : a; if (Math.abs(m.hq) < 0.01) return;
      qH.copy(f.pelvis.quaternion); f.pelvis.quaternion.premultiply(qH2.setFromAxisAngle(YA, m.hq)); f.spine.quaternion.premultiply(qH).premultiply(qH2.copy(f.pelvis.quaternion).invert());
    }
    function turnSteps(f, cont, off) {
      const m = f.mo || (f.mo = {}), dt = curDt; let d = m.yp == null ? 0 : f.yaw - m.yp; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; m.yp = f.yaw;
      const w = cont && Math.abs(d) < 1 ? Math.abs(d) / dt : 0; m.yw = (m.yw || 0) + (w - (m.yw || 0)) * (1 - Math.exp(-dt / 0.05));
      const dx = m.px == null ? 0 : f.root.position.x - m.px, dz = m.px == null ? 0 : f.root.position.z - m.pz; m.px = f.root.position.x; m.pz = f.root.position.z; const s = cont ? Math.hypot(dx, dz) / dt : 0;
      const k = P.sm((m.yw - 1.3) / 2.4) * (1 - P.sm((s - 1.6) / 2)) * (f.root.position.y < 0.05 ? 1 : 0); if (k < 0.02 || off) return;
      m.wk = (m.wk || 0) + dt * Math.min(1.7, 0.5 + 0.18 * m.yw); copyPose(MC.d, CLIPS.walk.mean); mix(MC.d, sample(CLIPS.walk, m.wk, MC.e), 0.62); put(f, MC.d, 0, 0, k * 0.92);
    }
    function place(f, pl, q, y) { f.root.position.set(fx(pl, q.x), y || 0, fz(pl, q.z)); }
    function gait(tr, t) { const c = tr.cut, a = tr.at(c != null && t >= c ? Math.max(c, t - 0.05) : t - 0.05), b = tr.at(c != null && t < c ? Math.min(c - 1e-3, t + 0.05) : t + 0.05), /* cut: tor z cięciem (gra), szybkość tylko z jednej strony */ v = Math.hypot(b.x - a.x, b.z - a.z) / 0.1; return {a: Math.min(1, v / 14), v, dx: b.x - a.x, dz: b.z - a.z}; }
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
    /* 29.12: nogi zawsze z ruchu względem tułowia (f.mo.vw = prędkość w świecie, stopy/s, ustawiana przed wywołaniem):
       przód — marsz, trucht, bieg (wolniej = krótszy krok przy podobnym rytmie, a nie zwolniony sprint); tył — cofanie się;
       bok — krok odstawno-dostawny (nagranie idzie w prawo, w lewo lustro). Faza kroku rośnie z przebytą drogą, więc stopa nie sunie. */
    const LEGI = [0, 8, 9, 10, 11, 12, 13];
    function legPose(f, v) {
      const m = f.mo || (f.mo = {}), vw = m.vw, dt = curDt;
      if (m.lf === frameNo) { if (!m.lpc) return null; copyPose(MC.c, m.lpc); return MC.c; } // już policzone w tej klatce (bez podwójnego kroku)
      m.lf = frameNo; const res = legPose0(f, v, m, vw, dt);
      if (res) copyPose(m.lpc || (m.lpc = pose0()), res); else m.lpc = null;
      return res;
    }
    const qS = new Quaternion(), eS = new Euler(), NBN = CLIPS.run.mean.q.length;
    const GAIT = ["walk", "jog", "run"].map((k) => { const c = CLIPS[k]; return {c, v: c.speed, f: 1 / c.dur, l: c.speed * c.dur}; }); // szybkość stopy podporowej, częstość, długość cyklu
    function legPose0(f, v, m, vw, dt) {
      const vx = vw ? vw[0] : Math.sin(f.yaw) * v, vz = vw ? vw[1] : Math.cos(f.yaw) * v, s = Math.hypot(vx, vz);
      m.rd0 = 0; if (s < 0.9) return null;
      const sy = Math.sin(f.yaw), cy = Math.cos(f.yaw), vf = vx * sy + vz * cy, vl = vx * cy - vz * sy, c2 = vf * vf / (s * s), wL = 1 - c2;
      const out = MC.c;
      /* krok (30.12): marsz, trucht i bieg mają wspólną fazę (0: środek podparcia lewej stopy, 0,5: prawej), więc przejście między nimi nie plącze nóg.
         Częstość kroków jak u ludzi (marsz ~1 cykl/s, trucht 1,3, sprint do 1,7), a długość kroku z szybkości: stopa podporowa stoi w miejscu */
      const u = s / f.root.scale.x, back = vf < 0 && s < 9, G3 = GAIT; let i = u < G3[1].v || back ? 0 : 1; const a = G3[i], b = G3[i + 1];
      const sp = u > b.v && !back && i ? Math.min(1.16, Math.pow(u / b.v, 0.45)) : 1; // sprint (30.12): szybciej niż w nagraniu biegu, więc krok dłuższy (do 16%) i częstszy
      const fq = u <= a.v ? a.f * Math.sqrt(u / a.v) : u >= b.v ? b.f * u / (b.v * sp) : a.f + (b.f - a.f) * (u - a.v) / (b.v - a.v), l = Math.min(b.l, u / fq), w0 = back ? 0 : P.cl((l - a.l) / (b.l - a.l)); if (faceMax > 1e8 || m.wi !== i || m.wj == null) { m.wi = i; m.wj = w0; } else m.wj += Math.max(-7 * dt, Math.min(7 * dt, w0 - m.wj)); const w = m.wj; // przejście w cofanie się bez przeskoku nóg
      if (m.phx != null) { m.ph = m.phx; m.phx = null; } else m.ph = (m.ph || 0) + dt * (back ? -fq : fq); m.rcyc = m.ph - Math.floor(m.ph); m.rd0 = back ? 0 : P.sm((u - 5.2) / 2.6);
      const am = Math.min(1, l / a.l); if (am < 1) mix(copyPose(out, a.c.mean), sample(a.c, m.rcyc * a.c.dur, MC.e), am); else sample(a.c, m.rcyc * a.c.dur, out);
      if (w > 0) mix(out, sample(b.c, m.rcyc * b.c.dur, MC.e), w);
      if (sp > 1) { const kA = 1 + (sp - 1) * 1.7; for (let j = 4; j < NBN; j++) { qS.copy(b.c.mean.q[j]); if (qS.dot(out.q[j]) < 0) qS.set(-qS.x, -qS.y, -qS.z, -qS.w); out.q[j].copy(qS.slerp(out.q[j], j < 8 ? kA : sp)); } } // zamach nóg i rąk szerszy niż w nagraniu
      m.spr = P.sm((u - 16) / 9) * (back ? 0 : 1); if (m.spr > 0) { eS.set(0.13 * m.spr, 0, 0); out.q[1].multiply(qS.setFromEuler(eS)); eS.set(-0.09 * m.spr, 0, 0); out.q[2].multiply(qS.setFromEuler(eS)); } // sprint: tułów pochylony do przodu, głowa patrzy przed siebie
      // w bok: krok odstawno-dostawny obrońcy (kto nie broni, idzie przodem); udział zmienia się płynnie (~0,2 s), bo nagły spadek bioder wyglądał jak przysiad
      const tS = wL > 0.04 && s < 12 && !m.nosl ? P.sm((wL - 0.15) / 0.55) : 0; m.wS = m.wS == null || faceMax > 1e8 ? tS : m.wS + (tS - m.wS) * (1 - Math.exp(-dt / 0.2));
      if (m.wS > 0.01) {
        m.sl = (m.sl || 0) + dt * s * Math.sqrt(Math.max(0.2, wL)) / 6.0; if (Math.abs(vl) > 0.35 * s) m.sd = vl > 0;
        sample(CLIPS.slide, m.sl, MC.d); if (m.sd) mirror(MC.d);
        mix(out, MC.d, m.wS);
      }
      return out;
    }
    function loco(f, v, ball, cross) { // cross: crossovery w miejscu (pojedynek, otwarcie akcji)
      const m = f.mo || (f.mo = {});
      if (ball) { // górna część ciała: kozioł z nagrania (marsz z piłką albo crossovery) albo bieg z kozłem; nogi zawsze z ruchu (legPose)
        const rd = cross ? 0 : P.sm((v - 7) / 3);
        m.rd = rd;
        const cwT = cross ? 1 : 0; m.cw = m.cw == null ? cwT : m.cw + Math.max(-curDt / 0.25, Math.min(curDt / 0.25, cwT - m.cw)); // crossovery ↔ kozioł w marszu: 0,25 s przejścia
        const cw = P.sm(m.cw), c = cw >= 0.5 ? CLIPS.cross : CLIPS.dribble;
        m.dr_cross = (m.dr_cross || 0) + curDt; m.dr_dribble = (m.dr_dribble || 0) + curDt * Math.max(1, Math.min(2.0, v / CLIPS.dribble.speed));
        m.drn = c.name;
        const one = (out, h) => { // klatka górnej części ciała: kozioł albo crossover (płynne przejście), lewą ręką w lustrze
          sample(CLIPS.dribble, m.dr_dribble, out); if (cw > 0) mix(out, sample(CLIPS.cross, m.dr_cross, MC.e), cw); if (h === "L") mirror(out); return out; };
        const up = one(MC.a, m.hand);
        if (m.hu != null && m.hu < 1) { one(MC.b, m.hx || (m.hand === "L" ? "R" : "L")); mix(MC.b, up, P.sm(m.hu)); copyPose(up, MC.b); } // zmiana ręki
        // nogi: postawa z nagrania w miejscu, w ruchu z legPose (płynnie od 0,9 do 2,1 stopy/s)
        copyPose(MC.d, CLIPS.dribble.mean); if (cw > 0) mix(MC.d, CLIPS.cross.mean, cw);
        for (const i of LEGI) up.q[i].copy(MC.d.q[i]); up.p.copy(MC.d.p);
        const lp = legPose(f, v);
        if (lp) { const kk = P.sm((Math.hypot(...(m.vw || [v, 0])) - 0.9) / 1.2); if (rd > 0) mix(up, lp, rd); for (const i of LEGI) up.q[i].slerp(lp.q[i], kk); up.p.lerp(lp.p, kk); }
        return up;
      }
      if (v < 1.2) return null;
      return legPose(f, v);
    }
    // piłka w dłoniach: punkt dłoni z kości ręki (po pozie), kozioł w rytmie prawej dłoni z nagrania (taps = dłoń najwyżej)
    const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), vH = new Vector3(), vT = new Vector3(), vT2 = new Vector3(), vS = new Vector3(), PALM = new Vector3(0, -0.32, 0.07);
    const qLean = new Quaternion(), XAX = new Vector3(1, 0, 0);
    const bPrev = new Vector3(), bVel = new Vector3(), bAx = new Vector3();
    const palm = (f, side, out) => f.hand ? H.palm(f, side, out) : out.copy(PALM).applyMatrix4(f.arms[side].hd.matrixWorld);
    const drp = (f) => f.hand ? 0.415 : 0.42 * f.root.scale.x; // środek piłki pod dłonią (nowy zawodnik: promień piłki, dłoń na jej powierzchni)
    /* środek piłki w dłoniach: między dłońmi; gdy ręce z nagrania są jeszcze rozrzucone przy ciele (ostatni kozioł przed wejściem), piłka czeka przed
       biodrami, a dłonie do niej sięgają; w końcówce lay-upu i rzutu (oneW) leży na prawej dłoni, bo lewa już ją puściła */
    let oneW = 0; const spW = new Vector3(), vA = new Vector3(), cpt = new Vector3(); // cpt: punkt złapania podania
    function handBall(f, out) {
      f.root.updateMatrixWorld(true); palm(f, "L", v1); palm(f, "R", v2);
      const sy = Math.sin(f.yaw), cy = Math.cos(f.yaw), sep = v1.distanceTo(v2);
      out.addVectors(v1, v2).multiplyScalar(0.5); out.x += sy * 0.12; out.z += cy * 0.12;
      if (sep > 1.2) {
        f.spine.getWorldPosition(spW); const s_ = f.root.scale.x, fw = (out.x - spW.x) * sy + (out.z - spW.z) * cy, k = P.sm((sep - 1.2) / 0.8) * (1 - P.sm((fw - 1.2) / 0.5)) * (1 - P.sm((out.y - spW.y - 0.7 * s_) / (0.8 * s_))) * (f === F.sc ? 1 - oneW : 1); // tylko ręce nisko
        if (k > 0) { const sd = (f.mo && f.mo.hand === "L" ? 0.2 : -0.2) * s_; vA.set(spW.x + sy * 1.4 * s_ + cy * sd, spW.y - 0.05 * s_, spW.z + cy * 1.4 * s_ - sy * sd); out.lerp(vA, k); }
      }
      if (f === F.sc && oneW > 0) out.lerp(vA.set(v2.x + sy * 0.2, v2.y + 0.36, v2.z + cy * 0.2), oneW);
      if (TEST && window.__hb) window.__hb.push([sep, out.toArray().map((x) => +x.toFixed(2)), [+f.yaw.toFixed(2), ...f.root.position.toArray().map((x) => +x.toFixed(2)), +oneW.toFixed(2)], f.nm]);
      return out;
    }
    /* kozioł z nagrania: zdarzenia [złapanie, ręka 0 L / 1 P, wypuszczenie]; w dłoni piłka pod dłonią, w locie od dłoni,
       która puściła, przez parkiet do dłoni, która łapie (przy crossoverze do drugiej ręki) */
    function dribBall(f, clip, ct, out) {
      f.root.updateMatrixWorld(true);
      const E = clip.ev.drib, d = clip.dur, x = ((ct % d) + d) % d, n = E.length, drop = drp(f);
      const fx_ = Math.sin(f.yaw) * 0.12, fz_ = Math.cos(f.yaw) * 0.12;
      let i = -1; for (let k = 0; k < n; k++) if (x >= E[k][0]) i = k;
      let r0, h0, c1, h1;
      if (i < 0) { r0 = E[n - 1][2] - d; h0 = E[n - 1][1]; c1 = E[0][0]; h1 = E[0][1]; }
      else { r0 = E[i][2]; h0 = E[i][1]; const j = i + 1 < n ? i + 1 : 0; c1 = E[j][0] + (i + 1 < n ? 0 : d); h1 = E[j][1]; }
      const mr = f.mo && f.mo.hand === "L" ? 1 : 0; // nagranie w lustrze: ręce zamienione
      const pA = palm(f, (h0 ^ mr) ? "R" : "L", v1);
      if (x < r0) return out.set(pA.x + fx_, pA.y - drop, pA.z + fz_);
      const pB = palm(f, (h1 ^ mr) ? "R" : "L", v2), u = Math.min(1, (x - r0) / Math.max(0.05, c1 - r0));
      const yr = Math.max(0, pA.y - drop - 0.4), yc = Math.max(0, pB.y - drop - 0.4), ub = yr / Math.max(0.01, yr + yc);
      const y = u < ub ? 0.4 + yr * (1 - u / Math.max(0.01, ub)) : 0.4 + yc * ((u - ub) / Math.max(0.01, 1 - ub));
      return out.set(pA.x + (pB.x - pA.x) * u + fx_, y, pA.z + (pB.z - pA.z) * u + fz_);
    }
    /* kozioł w biegu: prawa ręka (bark, łokieć) w rytmie kroków z nagrania biegu, piłka wypychana przed zawodnika */
    const qA = new Quaternion(), eA = new Euler();
    function runArm(f, w) {
      const m = f.mo; if (!m || !(m.rd > 0) || !(w > 0)) return;
      const ph = Math.PI * ((m.rcyc || 0) - (m.rc0 || 0)), bp = Math.pow(Math.sin(ph), 2); m.rbp = 1 - Math.abs(Math.cos(ph)); // ręka płynnie, piłka z ostrym odbiciem od parkietu
      const arm = (hd, k) => { if (k <= 0) return; const sg = hd === "L" ? -1 : 1; eA.set(-0.68 + 0.36 * bp, 0, -0.3 * sg); qA.setFromEuler(eA); f.arms[hd].sh.quaternion.slerp(qA, k);
        eA.set(-1.0 + 0.62 * bp, 0, 0); qA.setFromEuler(eA); f.arms[hd].el.quaternion.slerp(qA, k); };
      const hu = m.hu != null ? P.sm(m.hu) : 1, h = m.hand || "R";
      arm(h, m.rd * w * hu); if (hu < 1) arm(h === "L" ? "R" : "L", m.rd * w * (1 - hu));
    }
    function dribBallRun(f, out) {
      f.root.updateMatrixWorld(true); palm(f, f.mo.hand || "R", v2);
      const bp = f.mo.rbp || 0, lead = 0.2 + (1.15 + 1.5 * (f.mo.spr || 0)) * bp; // w sprincie piłka wypychana dalej do przodu (30.12)
      return out.set(v2.x + Math.sin(f.yaw) * lead, 0.4 + Math.max(0, v2.y - drp(f) - 0.4) * (1 - bp), v2.z + Math.cos(f.yaw) * lead);
    }
    /* skąd piłka bierze rytm kozła: nagranie w marszu, nagranie crossoverów w miejscu albo krok w biegu. Zmiana rytmu (i początek kozła)
       tylko z piłką w dłoni, a nowy rytm zaczyna się od piłki w dłoni; bez tego piłka przeskakiwała z ręki na parkiet */
    const IN_HAND = {dribble: 0.2, cross: 0.6};
    function dribSrc(f, sg, cont) {
      const m = f.mo || (f.mo = {}), want = m.rd >= 0.5 ? "run" : (m.drn || "dribble"), hand0 = () => { if (m.ds === "run") { m.rc0 = m.rcyc || 0; m.rbp = 0; } else m["dr_" + m.ds] = IN_HAND[m.ds]; };
      if (m.dsg !== sg || !cont || !m.ds) { const st = cont && m.dsg !== sg; m.dsg = sg; m.ds = want; m.dw = 0; if (st) hand0(); }
      else if (want !== m.ds) { m.dw = (m.dw || 0) + curDt; if (m.bn || m.dw > 0.6) { m.ds = want; m.dw = 0; hand0(); } }
      else m.dw = 0;
      if (m.he) { m.he = false; hand0(); } // po zmianie ręki piłka jest w nowej dłoni
      return m.ds;
    }
    function dribBallBp(f, bp, out) { // kozioł z rytmem z planu pod dłonią kozłującą (bp 0: piłka w dłoni, 1: przy parkiecie)
      f.root.updateMatrixWorld(true); palm(f, (f.mo && f.mo.hand) || "R", v2);
      out.set(v2.x + Math.sin(f.yaw) * 0.12, 0.4 + Math.max(0, v2.y - drp(f) - 0.4) * (1 - bp), v2.z + Math.cos(f.yaw) * 0.12);
      return out;
    }
    /* dłonie nowego zawodnika (29.12): kto trzyma albo kozłuje, ma dłonie na powierzchni piłki; podający i odbierający prowadzą ją dłońmi,
       po rzucie nadgarstek opada; w obronie dłonie otwarte, w biegu luźno zaciśnięte. Umowne (nagrania ruchu nie mają palców). */
    const hN = new Vector3(), hT = new Vector3(), hP = new Vector3(), hD = new Vector3(), BR = 0.44;
    function dlonie(pl, t, c) {
      const sg = c.sg, B = ball.position, dt = curDt, sm_ = P.sm;
      for (const f of figList()) {
        if (!f.hand || !f.root.visible) continue;
        H.raise(f); f.root.updateMatrixWorld(true);
        const m = f.mo || (f.mo = {}), v = m.vw ? Math.hypot(m.vw[0], m.vw[1]) : 0, sy = Math.sin(f.yaw), cy = Math.cos(f.yaw), shot = f === c.fsc;
        const slam = shot && c.dunk && pl.dkT && t > pl.tR - 0.45 && t <= pl.tR + 0.06, hold = (sg.k === "hold" && c.FIG[sg.w] === f) || slam, drib = sg.k === "drib" && c.FIG[sg.w] === f;
        const gives = (sg.pass || sg.poke) && !Array.isArray(sg.p) && (c.FIG[sg.p.w] || F.pa) === f, takes = (sg.pass || sg.poke) && (c.FIG[(sg.q && sg.q.w) || "S"] || c.fsc) === f && !slam;
        for (const L of ["L", "R"]) {
          palm(f, L, hP); hN.subVectors(B, hP); const D = Math.max(1e-4, hN.length()); hN.multiplyScalar(1 / D);
          const o = {nd: hN, w: 0, flex: 0, P: hP, T: null, wt: 0, cont: c.cont, dt, fast: false, leg: opts.game && mvS.on && f === c.FIG.P}, near = 1 - sm_((D - 0.5) / 0.4); o.fast = near > 0.2;
          let cu = 0.2 + 0.34 * sm_((v - 7) / 7), sp = 0.1, th = 0.15;
          const grab = (k) => { hT.copy(B).addScaledVector(hN, -BR); o.T = hT; o.wt = k; o.flex = -0.17 * k; }; // dłoń na powierzchni piłki po swojej stronie
          const bw = pl.blk && f === F.sc && L === "R" && !pl.fk ? sm_((t - pl.blk.t + 0.12) / 0.09) * (1 - sm_((t - pl.blk.t - 0.02) / 0.07)) : 0;
          const reach = (1 - sm_((D - 2.2) / 0.8)) * (shot && L === "L" ? 1 - oneW : 1); // dłoń w zasięgu piłki trzymanej albo zbieranej
          if (bw > 0) { o.w = bw; grab(bw); o.quick = o.fast = true; cu += (0.08 - cu) * bw; sp = 0.8 * bw; th = 0.6 * bw; } // blok: otwarta dłoń na piłce
          else if (hold && reach > 0) { o.w = reach; grab(reach); o.fast = near > 0.2; cu += (0.24 - cu) * reach; sp = 0.9 * reach; th = reach; }
          else if (drib && mvS.on && f === c.FIG.P && !(c.gw > 0.5)) { const k = mvS[L]; if (mvS.pw > 0 && mvS.ph === L) { const q = mvS.pm; hN.lerp(hD.set(q[0] * cy + q[2] * sy, q[1], q[2] * cy - q[0] * sy), mvS.pw).normalize(); } if (k > 0.01) { o.w = Math.max(k, near); grab(k); if (mvS.vb && mvS.ph === L) hT.copy(mvS.vb).addScaledVector(hN, -BR); o.quick = true; o.fast = true; cu += (0.18 - cu) * k; sp = 0.85 * k; th = 0.9 * k; } } // zwody: dłoń prowadzi piłkę po planowanym torze
          else if (drib) { // dłoń nad piłką patrzy w dół także wtedy, gdy piłka jest przy parkiecie
            const over = (1 - sm_((Math.hypot(B.x - hP.x, B.z - hP.z) - 0.45) / 0.6)) * (B.y < hP.y + 0.05 ? 1 : 0), gk = c.gw * reach, k = Math.max(near, over, gk);
            if (k > 0) { o.w = k; hT.copy(B).addScaledVector(hN, -BR).lerp(hP, 1 - Math.max(near, gk)); o.T = hT; o.wt = k; cu += (0.12 + 0.1 * Math.max(near, gk) - cu) * k; sp = 0.8 * k; th = 0.8 * k; }
          } else if (gives && t - sg.a < 0.4) { const k = 1 - sm_((t - sg.a - 0.14) / 0.24); if (D > 0.6 && c.cont && bVel.lengthSq() > 1e-4) hN.copy(bVel).normalize(); o.fast = true; // po wypuszczeniu dłonie w stronę podania
            o.w = k; if (near > 0) grab(near * k); cu += (0.1 - cu) * k; sp = 0.7 * k; th = 0.6 * k; }
          else if (takes && sg.b - t < 0.5) { const k = sm_((0.5 - (sg.b - t)) / 0.28), kc = cpt.on ? sm_((0.34 - (sg.b - t)) / 0.24) : 0; o.w = k;
            if (kc > 0) { hD.subVectors(cpt, hP); const dc = hD.length(); if (dc > 0.05) hD.multiplyScalar(1 / dc); hT.copy(cpt).addScaledVector(hD, -BR); o.T = hT; o.wt = kc; } else if (reach > 0) grab(reach * k); // dłonie schodzą się tam, gdzie doleci piłka
            cu += (0.1 - cu) * k; sp = 0.8 * k; th = 0.8 * k; }
          else if (shot && !pl.nd && t >= pl.tR - 0.02 && t < (pl.mkP || pl.ev.make) + 0.8) {
            if (c.rimF || L === "L") { const k = (1 - sm_((t - pl.tR - 0.12) / 0.25)) * (L === "R" || D < 1.2 ? 1 : 0); o.w = k; if (near > 0) grab(near * k); cu += (0.14 - cu) * k; sp = 0.5 * k; }
            else { const k = 1 - sm_((t - (pl.mkP || pl.ev.make) - 0.2) / 0.45), k0 = sm_((t - pl.tR) / 0.09); hD.set(sy * 0.5, -0.86, cy * 0.5); hN.lerp(hD, k0).normalize(); o.w = k; o.fast = t < pl.tR + 0.2; cu += (0.16 - cu) * k; sp = 0.35 * k; } // „łabędzia szyja”
          } else if (m.df === frameNo) { // obrona: dłonie przodem do rywala, palce szeroko
            const k = 0.65; hD.set(sy, 0.12, cy); hN.lerp(hD, sm_((D - 0.8) / 1.0)).normalize(); o.w = k; cu = 0.05; sp = 0.75; th = 0.5;
          } else if (D < 1.4) { o.w = 0.7 * (1 - sm_((D - 0.8) / 0.6)); cu = 0.15; sp = 0.5; }
          // kosz: ręka bez piłki nie przechodzi przez obręcz i siatkę (dłoń z piłką przy wsadzie idzie nad obręczą)
          if (!(shot && L === "R" && t < pl.tR + 0.06)) H.clearRim(f, L, hP, o, {x: fx(pl, P.RX), z: fz(pl, P.RZ)});
          H.solve(f, L, o); H.fingers(f, L, cu, sp, th, c.cont, dt); H.wrap(f, L, B, 0.4, c.cont, dt);
        }
        H.clavicle(f); moveCloth(f, dt, c.cont, t);
      }
    }
    /* tory sędziów (30.12), liczone raz na akcję: idą za zawodnikiem z piłką (nie za lotem piłki), ruszają, gdy akcja się oddali, hamują i biegną
       jak ludzie (najwyżej 17 stóp/s, przyspieszenie do 13 stóp/s²); wcześniej powtarzali każdy ruch piłki i zawracali w miejscu */
    function refPath(pl, t) {
      const h = 0.05, tS = (pl.t0 != null ? pl.t0 : -0.25) - 2.5, dd = pl.left ? -1 : 1, base = pl.left ? 0 : 94;
      if (!pl.rfp) {
        const at = (tt) => { // miejsce akcji: kto ma piłkę, przy podaniu między podającym a odbierającym, po rzucie między strzelcem a koszem
          const u = Math.max(pl.B[0].a, tt); let q;
          if (u >= pl.tR) { const a = pl.SC.at(Math.min(u, pl.tR + 1)), k = 0.35 * P.sm((u - pl.tR) / 0.8); q = P.V(a.x + (P.RX - a.x) * k, a.z + (P.RZ - a.z) * k); }
          else { const s = pl.B.find((x) => u >= x.a && u < x.b) || pl.B[pl.B.length - 1], w = s.w && s.k !== "air" ? P2.trk(pl, s.w).at(u) : null; if (w) q = w; else { const b = P.ballAt(pl, u); q = P.V(b[0], b[2]); } }
          return [fx(pl, q.x), fz(pl, q.z)]; };
        const goal = ([bx, bz]) => [Math.min(44, Math.max(6, 25 + (bz - 25) * 0.45 - 5)), Math.min(90, Math.max(4, bx - dd * 13)), Math.min(90, Math.max(4, bx - dd * 3))];
        const n = Math.ceil((pl.dur + 5 - tS) / h), o = [], g0 = goal(at(tS)), S = g0.map((x, i) => ({x, v: 0, mv: 0, V: i ? 17 : 11}));
        for (let i = 0; i <= n; i++) { const g = goal(at(tS + i * h)); o.push(S.map((q) => q.x)); S.forEach((q, k) => { const e = g[k] - q.x; if (Math.abs(e) > 2.6) q.mv = 1; else if (Math.abs(e) < 0.7 && Math.abs(q.v) < 1) q.mv = 0;
          const a = Math.max(-13, Math.min(13, q.mv ? 3.4 * e - 3.1 * q.v : -5 * q.v)); q.v = Math.max(-q.V, Math.min(q.V, q.v + a * h)); q.x += q.v * h; }); }
        pl.rfp = o;
      }
      const u = Math.max(0, Math.min(pl.rfp.length - 1.001, (t - tS) / h)), i = Math.floor(u), A = pl.rfp[i], B = pl.rfp[i + 1], m = (k) => A[k] + (B[k] - A[k]) * (u - i);
      return [[base + dd * 1.7, m(0)], [m(1), 52.6], [m(2), -0.6]]; // przed fotoreporterami i trenerami
    }
    /* sędzia (30.12): przy rzucie za trzy najbliższy strzelca podnosi rękę z trzema palcami, po trafieniu obie (zwykła mechanika sędziowska,
       wybór sędziego umowny); stopy na parkiecie, luźne dłonie i strój liczone jak u zawodników */
    const qUp = {L: new Quaternion(), R: new Quaternion()}, qEl = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -0.14); for (const L of ["L", "R"]) qUp[L].setFromEuler(new Euler(-2.9, 0, L === "L" ? 0.2 : -0.2));
    function refSignal(f, w) { for (const L of ["L", "R"]) if (w[L] > 0) { f.arms[L].sh.quaternion.slerp(qUp[L], w[L]); f.arms[L].el.quaternion.slerp(qEl, w[L]); } f.sg3 = w; }
    function refHands(f, cont, t) {
      H.soften(f, cont, curDt); hips(f, cont, false); turnSteps(f, cont, false); ground(f, cont, curDt, false); H.raise(f); f.root.updateMatrixWorld(true); const v = Math.hypot(f.mo.vw[0], f.mo.vw[1]);
      for (const L of ["L", "R"]) { const w = f.sg3 ? f.sg3[L] : 0; palm(f, L, hP); hN.set(Math.sin(f.yaw), 0.05, Math.cos(f.yaw)); H.solve(f, L, {nd: hN, w: w * 0.9, flex: 0, P: hP, T: null, wt: 0, cont, dt: curDt}); H.fingers(f, L, 0.24 + 0.34 * P.sm((v - 7) / 7), 0.1, 0.15, cont, curDt, w); }
      H.clavicle(f); moveCloth(f, curDt, cont, t);
    }
    function lookAt(f, tp, k) { // obrót szyi i głowy w stronę celu (świat), względem kierunku tułowia, z limitem
      let r = Math.atan2(tp.x - f.root.position.x, tp.z - f.root.position.z) - f.yaw;
      while (r > Math.PI) r -= 2 * Math.PI; while (r < -Math.PI) r += 2 * Math.PI;
      r = Math.max(-1.2, Math.min(1.2, r)) * k;
      f.neck.rotation.y = r * 0.4; f.head.rotation.y = r * 0.6;
    }
    /* kontra (akcje nocy), zanim zawodnik przejmie piłkę: krycie rywala (postawa obronna), przechwyt (sięgnięcie po piłkę),
       z piłką obrót w stronę ataku i podanie otwierające, potem bieg do przodu bez piłki */
    const setV = (f, pl, g) => { const sg = pl.left ? -1 : 1; (f.mo || (f.mo = {})).vw = [sg * g.dx * 10, sg * g.dz * 10]; }; // gait: przesunięcie w 0,1 s (plan)
    function defLegs(f, g, ck, pl) { // obrońca: w bok krok odstawno-dostawny, w przód/tył marsz i bieg (nogi z ruchu); tułów z postawy, w biegu z biegu
      if (g.v < 8) f.mo ? (f.mo.df = frameNo) : (f.mo = {df: frameNo}); if (f.mo) f.mo.nosl = false; // postawa obronna: otwarte dłonie
      setV(f, pl, g); const lz = loco(f, g.v, false); if (!lz) return;
      const wl = P.sm((g.v - 0.9) / 1.2), wu = P.sm((g.v - 7) / 3);
      put(f, lz, wu * (1 - ck), wu * (1 - ck), wl);
    }
    function slideLegs(f, g, ck, pl) { defLegs(f, g, ck, pl); }
    /* 29.12: ręka kozłująca: dalej od obrońcy (zasłania piłkę ciałem); zmiana ręki przez crossover (0,32 s, piłka przez parkiet
       między stopami do drugiej dłoni); bez obrońcy z boku przy skręcie w biegu ręka po stronie skrętu. Leworęczni (umownie co siódmy) zaczynają lewą. */
    function handCtl(f, opp) {
      const m = f.mo || (f.mo = {});
      if (!m.hand) { let h = 0; for (const ch of (f.nm || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; m.hand = h % 7 === 3 ? "L" : "R"; }
      let want = null;
      if (opp) {
        const ox = opp.x - f.root.position.x, oz = opp.z - f.root.position.z, side = ox * Math.cos(f.yaw) - oz * Math.sin(f.yaw); // > 0: obrońca po lewej
        if (Math.hypot(ox, oz) < 9 && Math.abs(side) > 0.6) want = side > 0 ? "R" : "L";
      }
      // bez obrońcy z boku: przy wyraźnym skręcie w biegu piłka przechodzi do ręki po stronie skrętu (crossover przy zmianie kierunku)
      const vw = m.vw, sp = vw ? Math.hypot(vw[0], vw[1]) : 0;
      if (sp > 6) {
        const hd = Math.atan2(vw[0], vw[1]); let d = m.hd0 == null ? 0 : hd - m.hd0; d = Math.atan2(Math.sin(d), Math.cos(d));
        if (Math.abs(d) < 0.5 && curDt > 0) m.tr = (m.tr || 0) * 0.85 + 0.15 * Math.max(-4, Math.min(4, d / curDt)); // wygładzona szybkość skrętu (rad/s); skok czasu pomijany
        m.hd0 = hd;
        if (want == null && Math.abs(m.tr || 0) > 0.9) want = m.tr > 0 ? "L" : "R";
      } else { m.hd0 = null; m.tr = 0; }
      if (want == null) want = m.hand;
      if (want !== m.hand && !(m.hu < 1)) { m.wt = (m.wt || 0) + curDt; if (m.wt > 0.22 && (m.bn || m.wt > 0.9)) { m.hx = m.hand; m.hand = want; m.hu = 0; m.wt = 0; } } else m.wt = 0;
      if (m.hu != null && m.hu < 1) { m.hu = Math.min(1, m.hu + curDt / 0.32); if (m.hu >= 1) m.he = true; }
    }
    const qL = new Quaternion(), eL = new Euler();
    function leanTo(f, c) { // kontakt (przepychanie): bark w stronę rywala, lekko do przodu
      if (!c || c.s < 0.03) return;
      const k = Math.min(1, c.s), lat = c.x * Math.cos(f.yaw) - c.z * Math.sin(f.yaw), fw = c.x * Math.sin(f.yaw) + c.z * Math.cos(f.yaw);
      eL.set(0.16 * fw * k, 0, -0.3 * lat * k); qL.setFromEuler(eL); f.spine.quaternion.multiply(qL);
    }
    function preT(f, pl, role, t) {
      const tr = P2.trk(pl, role), q = tr.at(t), g = gait(tr, t), X = pl.X, sgn = pl.left ? -1 : 1, isH = pl.H0 === role, bw = ball.position;
      place(f, pl, q);
      if (pl.fk === "steal" && isH && t > pl.tSt) { // gra: spóźniony przechwyt, ręka trafia w powietrze, wzrok za piłką
        const rw = 1 - P.sm((t - pl.tSt - 0.16) / 0.3), fr = P.sm((t - pl.tSt - 0.8) / 0.4); face(f, bw.x - f.root.position.x, bw.z - f.root.position.z, 0.3);
        apply(f, blend([[POSE.reach, rw], [POSE.stand, (1 - rw) * (1 - fr)], [POSE.frus, (1 - rw) * fr]]), {a: 0, ph: 0}); slideLegs(f, g, rw, pl);
      } else if (isH && t < pl.tG + 0.02) {
        if (X.ic && t > pl.tSt) { face(f, sgn, 0, 0.2); apply(f, POSE.hold, {a: 0, ph: 0}); setV(f, pl, g); const lz = loco(f, g.v, false); if (lz) put(f, lz, P.sm((g.v - 1.2) / 1.5) * 0.8); } // złapane podanie
        else if (X.steal) {
          const o = pl.OB.at(t); face(f, sgn * (o.x - q.x), sgn * (o.z - q.z), 0.35);
          const rw = P.sm((t - (pl.tSt - 0.24)) / 0.14) * (1 - P.sm((t - (pl.tSt + 0.1)) / 0.2));
          apply(f, rw > 0 ? blend([[POSE.defend, 1 - rw], [POSE.reach, rw]]) : POSE.defend, {a: 0, ph: 0});
          slideLegs(f, g, rw, pl);
        } else { face(f, sgn, 0, 0.12); apply(f, POSE.hold, {a: 0, ph: 0}); } // zbiórka: z piłką, obrót w stronę ataku
      } else if (isH && X.tThrow != null && t < X.tThrow + 0.35) {
        const tw = X.tThrow, rc = P2.trk(pl, pl.CH).at(X.tO), d = P.sub(rc, q);
        face(f, sgn * d.x, sgn * d.z, 0.3);
        const pw = P.sm((t - (tw - 0.5)) / 0.16) * (1 - P.sm((t - (tw + 0.3)) / 0.25));
        apply(f, blend([[POSE.hold, 1 - pw], [POSE.pass, pw * 1.6]]), {a: g.a, ph: t * 2 * Math.PI * 1.5});
        if (pw > 0) put(f, sample(CLIPS.pass, t - tw + CLIPS.pass.ev.release, MC.b), pw, pw, pw * (1 - P.sm((g.v - 2) / 3)));
      } else if (!isH && t < X.react) {
        face(f, bw.x - f.root.position.x, bw.z - f.root.position.z, 0.25);
        apply(f, POSE.defend, {a: 0, ph: 0}); slideLegs(f, g, 0, pl);
      } else {
        if (g.v > 1.5) face(f, sgn * g.dx, sgn * g.dz, 0.25); else face(f, bw.x - f.root.position.x, bw.z - f.root.position.z, 0.2);
        apply(f, POSE.stand, {a: 0, ph: 0});
        setV(f, pl, g); const lz = loco(f, g.v, false); if (lz) put(f, lz, P.sm((g.v - 1.2) / 1.5));
      }
      lookAt(f, bw, 0.9);
    }
    /* gra, poziom „blok”: blokujący dobiega do rogu, wyskakuje i strąca piłkę wyprostowaną ręką; rzucający składa się do rzutu i opada */
    function poseBlock(f, pl, t) {
      const B = pl.blk, q = pl.SC.at(t), g = gait(pl.SC, t), y = P.hop(B.J, t), sgn = pl.left ? -1 : 1, o = B.sh.at(t), miss = pl.fk === "block"; place(f, pl, q, y);
      if (t < 0.02) face(f, sgn * (o.x - q.x), sgn * (o.z - q.z), 0.35); else face(f, sgn, sgn * 0.25, 0.3);
      const up = P.sm((t - B.t + 0.40) / 0.24) * (1 - P.sm((t - B.t - (miss ? 0.14 : 0.06)) / 0.26)), dip = P.sm((t - B.t + 0.62) / 0.16) * (1 - P.sm((t - B.t + 0.36) / 0.10)), fr = miss ? P.sm((t - B.t - 0.75) / 0.4) : 0;
      apply(f, blend([[POSE.stand, Math.max(0.001, (1 - up) * (1 - dip) * (1 - fr))], [POSE.release, up], [POSE.defend, dip * 0.9], [POSE.frus, fr]]), {a: 0, ph: 0}); setV(f, pl, g);
      if (y < 0.05) { const lz = loco(f, g.v, false), w = P.sm((g.v - 1.2) / 1.5) * (1 - fr); if (lz) put(f, lz, w * (1 - up) * (1 - dip), w * (1 - up) * (1 - dip), w * (1 - 0.6 * dip)); }
      lookAt(f, ball.position, 0.9);
    }
    function poseShooter(f, pl, t) {
      const B = pl.blk, q = B.sh.at(t), sgn = pl.left ? -1 : 1, x = t - B.tR0; place(f, pl, q, P.hop(B.JO, t)); face(f, sgn * (P2.LX - q.x), sgn * (P.RZ - q.z), 1);
      const a = P.sm((x + 0.62) / 0.30), b = P.sm((x + 0.16) / 0.14), c = pl.fk ? 0 : P.sm((x - 0.26) / 0.3);
      apply(f, blend([[POSE.hold, 1 - a], [POSE.setShot, a * (1 - b)], [POSE.release, b * (1 - c)], [POSE.stand, c]]), {a: 0, ph: 0}); lookAt(f, ball.position, 0.9);
    }
    function poseOB(pl, t) {
      if (pl.blk) return poseShooter(F.ob, pl, t); // rywal z piłką: kozioł w stronę swojego kosza, po stracie odwraca się i goni
      const f = F.ob, q = pl.OB.at(t), g = gait(pl.OB, t), sgn = pl.left ? -1 : 1;
      place(f, pl, q);
      const X = pl.X, tp = X.ic ? X.tPass : null;
      if (tp != null && t > tp - 0.5 && t < tp + 0.55) { // złe podanie: zatrzymuje kozioł i podaje (przechwycone)
        const to = pl.SC && P2.trk(pl, pl.H0).at(pl.tSt), d = P.sub(to, q); face(f, sgn * d.x, sgn * d.z, 0.35);
        const pw = P.sm((t - (tp - 0.5)) / 0.16) * (1 - P.sm((t - (tp + 0.3)) / 0.25));
        apply(f, blend([[POSE.stand, 1 - pw], [POSE.pass, pw * 1.6]]), {a: 0, ph: 0}, t < tp - 0.05 ? {bp: 0.5} : null);
        setV(f, pl, g); { const lz0 = loco(f, g.v, false); if (lz0) put(f, lz0, 0, 0, P.sm((g.v - 1.2) / 1.5)); } // nogi z ruchu także przy podaniu
        if (t < tp - 0.05) { handCtl(f, null); put(f, loco(f, g.v, true), 1 - pw); runArm(f, 1 - pw); }
        if (pw > 0) put(f, sample(CLIPS.pass, t - tp + CLIPS.pass.ev.release, MC.b), pw, pw, pw * (1 - P.sm((g.v - 2) / 3)));
      } else if (t < (tp != null ? tp : pl.tSt)) {
        if (g.v > 1.2) face(f, sgn * g.dx, sgn * g.dz, 0.3);
        apply(f, POSE.stand, {a: 0, ph: 0}, {bp: 0.5}); setV(f, pl, g);
        const st = P2.trk(pl, pl.H0); handCtl(f, st ? (() => { const q2 = st.at(t); return {x: fx(pl, q2.x), z: fz(pl, q2.z)}; })() : null);
        put(f, loco(f, g.v, true), 1); runArm(f, 1);
      } else {
        if (g.v > 2) face(f, sgn * g.dx, sgn * g.dz, 0.25); else face(f, ball.position.x - f.root.position.x, ball.position.z - f.root.position.z, 0.3);
        apply(f, POSE.stand, {a: 0, ph: 0});
        setV(f, pl, g); const lz = loco(f, g.v, false); if (lz) put(f, lz, P.sm((g.v - 1.2) / 1.5));
      }
      lookAt(f, ball.position, 0.9);
    }
    /* — gra: zwody w koźle (drybling.js) — */
    const mvV = new Vector3(), mvA = new Vector3(), mvB = new Vector3(), mvS = {on: false, W: 0, L: 0, R: 0, wp: 0, hd: null, pm: null, pw: 0, ph: null, vb: null};
    const bodyPt = (f, q, out) => { const s_ = f.root.scale.x, c = Math.cos(f.yaw), n = Math.sin(f.yaw), r = f.root.position; return out.set(r.x + (q[0] * c + q[2] * n) * s_, r.y + q[1] * s_, r.z + (q[2] * c - q[0] * n) * s_); };
    const bodyLoc = (f, w) => { const s_ = f.root.scale.x, c = Math.cos(f.yaw), n = Math.sin(f.yaw), dx = (w.x - f.root.position.x) / s_, dz = (w.z - f.root.position.z) / s_; return [dx * c - dz * n, (w.y - f.root.position.y) / s_, dx * n + dz * c]; };
    const palmBall = (f, hd, out) => { f.root.updateMatrixWorld(true); palm(f, hd, out); out.x += Math.sin(f.yaw) * 0.12; out.z += Math.cos(f.yaw) * 0.12; out.y -= drp(f); return out; };
    /* ręka w planowanym koźle: ta sama praca barku i łokcia co w biegu z piłką, ale w rytmie zwodów (bp 0: piłka w dłoni, 1: przy parkiecie) */
    function armDrib(f, hd, bp, w) { const sg = hd === "L" ? -1 : 1; eA.set(-0.66 + 0.34 * bp, 0, -0.34 * sg); qA.setFromEuler(eA); f.arms[hd].sh.quaternion.slerp(qA, w); eA.set(-1.0 + 0.62 * bp, 0, 0); qA.setFromEuler(eA); f.arms[hd].el.quaternion.slerp(qA, w); }
    /* rozkład kozła prowadzącego: odcinki między zwodami z jednym pełnym odbiciem; zwraca {hd, bp} albo null, gdy piłkę prowadzi zwód */
    function dribGap(dr, tH, t) {
      const [m1, m2] = dr.M, inv = (m, x) => m.te + (x - m.K.te) / m.K.sp, a1 = tH + 0.02, b1 = inv(m1, m1.K.hold) - 0.02, a2 = inv(m1, m1.K.ct) + 0.04, b2 = inv(m2, m2.K.h2) - 0.02;
      if (t < b1) { const n = Math.max(1, Math.round((b1 - a1) / 0.55)), u = P.cl((t - a1) / (b1 - a1)) * n; return {hd: m1.A, bp: Math.pow(Math.sin(Math.PI * u), 2), b: 1 - Math.abs(Math.cos(Math.PI * u)), w: 1}; }
      if (t > a2 && t < b2 && b2 - a2 > 0.24) { const u = (t - a2) / (b2 - a2); return {hd: m1.B, bp: Math.pow(Math.sin(Math.PI * u), 2), b: 1 - Math.abs(Math.cos(Math.PI * u)), w: P.sm((t - a2) / 0.1)}; }
      return null;
    }
    const handAt = (dr, t) => { const [m1, m2] = dr.M, ct = (m) => m.te + (m.K.rel - m.K.te) / m.K.sp + 0.06; return t < ct(m1) ? m1.A : t < ct(m2) ? m1.B : m2.B; };
    /* ciało w zwodzie: poza z nagrania i obrót względem kierunku biegu */
    function poseMoves(f, pl, MV, g, t) {
      const sgn = pl.left ? -1 : 1, dir = Math.atan2(sgn * g.dx, sgn * g.dz); let y = f.yaw, W = 0;
      for (const a of MV) { if (a.w <= 0.001) continue; sample(CLIPS[a.K.clip], Math.max(0, a.x), MC.m); if (a.m.mir) mirror(MC.m); put(f, MC.m, a.w); let d = dir + DR.yawRel(a) - y; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; if (a.K.spin && a.w < 1 && !a.pv && a.x < 0.2) d = (a.m.mir ? 1 : -1) * Math.abs(d); y += d * a.w; W = Math.max(W, a.w);
        if (a.K.tw) { const k = P.sm((a.x - 0.34) / 0.16) * (1 - P.sm((a.x - 0.60) / 0.16)) * a.w; if (k > 0) { eA.set(0, a.K.tw * (a.m.mir ? -1 : 1) * k, 0); f.spine.quaternion.multiply(qA.setFromEuler(eA)); } } } // za plecami: bark ręki z piłką idzie do tyłu
      f.yaw = y; f.root.rotation.y = y; return W;
    }
    /* piłka nie przechodzi przez nogi prowadzącego (31.12): udo, łydka i stopa odsuwają ją na zewnątrz dokładnie o tyle, o ile by w nie weszła; przy parkiecie tylko w bok */
    const lgA = new Vector3(), lgB = new Vector3(), lgC = new Vector3(), lgD = new Vector3(), lgE = new Vector3(), lgV = new Vector3(), lgW = new Vector3(), lgP = new Vector3(), lgO = new Vector3();
    function ballLegs(f, st, cont, out) {
      f.root.updateMatrixWorld(true); lgO.set(0, 0, 0); const s_ = f.root.scale.x;
      for (let n = 0; n < 5; n++) { let bd = 0.004;
        for (const K of ["L", "R"]) { const g = f.legs[K]; lgA.setFromMatrixPosition(g.hp.matrixWorld); lgB.setFromMatrixPosition(g.kn.matrixWorld); lgC.setFromMatrixPosition(g.an.matrixWorld); lgD.set(0, -0.25, -0.2).applyMatrix4(g.an.matrixWorld); lgE.set(0, -0.25, 0.6).applyMatrix4(g.an.matrixWorld);
          for (const [a, b, r] of [[lgA, lgB, 0.35], [lgB, lgC, 0.20], [lgD, lgE, 0.17]]) { lgV.subVectors(b, a); lgP.copy(out).add(lgO).sub(a); const u = P.cl(lgP.dot(lgV) / lgV.lengthSq()); lgP.addScaledVector(lgV, -u); const d = Math.max(1e-4, lgP.length()), q = 0.43 + r * s_ - d; if (q > bd) { bd = q; lgW.copy(lgP).multiplyScalar(q / d); if (out.y < 1.0) { lgW.y = 0; const h = lgW.length(); if (h > 1e-3) lgW.multiplyScalar(q / h); } } } }
        if (bd <= 0.004) break; lgO.add(lgW); }
      const p = st.lgp || (st.lgp = new Vector3()); lgO.sub(p); const m = lgO.length(), mx = 13 * curDt; if (cont && m > mx) lgO.multiplyScalar(mx / m); p.add(lgO); out.add(p); if (out.y < 0.4) out.y = 0.4;
    }
    /* piłka w planowanym koźle i w zwodach; ustawia mvS (która dłoń i jak mocno jej dotyka) */
    function ballMoves(f, pl, MV, t, out) {
      const dr = pl.dr, gp = dribGap(dr, pl.tH, t), st = dr.st || (dr.st = {}); mvS.L = mvS.R = mvS.pw = 0; mvS.vb = null; mvS.on = true; let a = null; for (const q of MV) if (q.x >= DR.holdOf(q) - 0.10 && (!a || q.i > a.i || a.x > a.K.ct)) a = q;
      const gap = (o) => { f.root.updateMatrixWorld(true); palm(f, gp.hd, v2); const lead = 0.16 + 1.5 * gp.b, sd = (gp.hd === "L" ? 0.42 : -0.42) * gp.b; o.set(v2.x + Math.sin(f.yaw) * lead + Math.cos(f.yaw) * sd, 0.4 + Math.max(0, v2.y - drp(f) - 0.4) * (1 - gp.b), v2.z + Math.cos(f.yaw) * lead - Math.sin(f.yaw) * sd); return P.cl(1.35 - 2.4 * gp.b); }; // odbicie na zewnątrz stopy, żeby unoszone kolano nie weszło w piłkę
      if (gp && (!a || a.x > a.K.ct)) { const w = gap(out); mvS[gp.hd] = w; if (a && gp.w < 1) { const k = DR.ballKey(a); if (k.p) { bodyPt(f, k.p, mvV); out.lerp(mvV, 1 - gp.w); } else out.lerp(palmBall(f, k.h, mvV), 1 - gp.w); mvS[gp.hd] = Math.max(w, 1 - gp.w); } return; }
      if (!a) { palmBall(f, handAt(dr, t), out); mvS[handAt(dr, t)] = 1; return; }
      const k = DR.ballKey(a); if (k.pw > 0) { mvS.pm = k.pm; mvS.pw = k.pw; mvS.ph = k.h || k.A; }
      if (!k.fly) { if (k.p) bodyPt(f, k.p, out); else palmBall(f, k.h, out); mvS[k.h] = 1; if (k.in < 1 && gp) { gap(mvV); out.lerpVectors(mvV, out, k.in); mvS[k.h] = k.in; } if (k.wA) { st.i = a.i; st.pr = bodyLoc(f, out); } return; }
      const pr = k.pr || (st.i === a.i && st.pr) || bodyLoc(f, palmBall(f, k.A, mvV)), pc = k.pc || bodyLoc(f, palmBall(f, k.B, mvV)), P0 = k.fly === 1 ? pr : k.bn, P1 = k.fly === 1 ? k.bn : pc, u = k.u, uy = k.fly === 1 ? u * (0.75 + 0.25 * u) : 1 - (1 - u) * (0.75 + 0.25 * (1 - u));
      bodyPt(f, [P.lerp(P0[0], P1[0], u), P.lerp(P0[1], P1[1], uy), P.lerp(P0[2], P1[2], u)], out); if (out.y < 0.4) out.y = 0.4; mvS[k.A] = Math.max(mvS[k.A], k.wA); mvS[k.B] = Math.max(mvS[k.B], k.wB); if (k.pw > 0 && st.i === a.i && st.pr) mvS.vb = bodyPt(f, st.pr, mvB); // po puszczeniu za plecami ręka jeszcze chwilę zostaje z tyłu i wraca łukiem obok biodra
    }
    /* zbiórka w ataku (gra, poziom „trójka”): podchodzi pod piłkę, wyskakuje, łapie ją oburącz nad głową i ściąga do klatki */
    function poseReb(f, pl, t, g) {
      const sg = pl.left ? -1 : 1, q = pl.SC.at(t), miss = pl.fk === "reb", u = P.cl((t + 0.34) / 0.62), y = 2.0 * 4 * u * (1 - u), up = P.sm((t + 0.40) / 0.30) * (1 - P.sm((t - (miss ? 0.12 : 0.02)) / 0.24)), dip = P.sm((t + 0.62) / 0.16) * (1 - P.sm((t + 0.40) / 0.12)), h = miss ? 0 : P.sm((t - 0.04) / 0.2), rx = fx(pl, P.RX) - fx(pl, q.x), rz = fz(pl, P.RZ) - fz(pl, q.z), o = pl.iso.O1;
      place(f, pl, q, y); if (t < 0.26) face(f, rx, rz, 0.3); else face(f, sg * o.x, sg * o.z, 0.35); // po wylądowaniu obrót w stronę wyjścia za łuk
      apply(f, blend([[POSE.stand, Math.max(0.001, (1 - up) * (1 - dip) * (1 - h))], [POSE.dunk, up], [POSE.defend, dip * 0.8], [POSE.hold, h * (1 - up)]]), {a: 0, ph: 0}); setV(f, pl, g);
      if (y < 0.05 && dip < 0.5) { const lz = loco(f, g.v, false); if (lz) put(f, lz, P.sm((g.v - 1.2) / 1.5) * (1 - up) * (1 - h), 0, P.sm((g.v - 1.2) / 1.5) * (1 - up)); }
    }
    /* rywal na drodze: wraca sprintem, zatrzymuje się przodem do piłki, po zwodzie rusza w złą stronę; gdy zwód się nie uda, wybija piłkę */
    function poseGuard(f, pl, d, t) {
      const q = d.at(t), g = gait(pl.iso ? {at: d.at, cut: pl.iso.tc} : d, t), sgn = pl.left ? -1 : 1, x = t - (pl.iso && pl.nb ? pl.tF : d.te), lost = pl.fk === "drb" && pl.fi === d.i && t > d.te || pl.iso && pl.nb && t > pl.tF, h = (pl.iso ? F.sc : F.pa).root.position, tx = h.x - f.root.position.x, tz = h.z - f.root.position.z; place(f, pl, q);
      if (lost && x > 0.24) face(f, ball.position.x - f.root.position.x, ball.position.z - f.root.position.z, 0.3);
      else if (t < d.tc + 0.02 && g.v > 6 || x > 0.95 && g.v > 3) face(f, sgn * g.dx, sgn * g.dz, 0.25);
      else if (x < 0.55) face(f, h.x - f.root.position.x, h.z - f.root.position.z, x > 0 ? 0.12 : 0.3);
      else face(f, tx, tz, 0.08);
      const L = d.side * -1 > 0; // po której ręce rywala jest piłka przed zwodem (stoi przodem do prowadzącego)
      const wl = lost ? 0 : P.sm((x - 0.03) / 0.13) * (1 - P.sm((x - (d.q === "p" && !d.mild ? 0.85 : d.mild ? 0.34 : 0.42)) / (d.mild ? 0.22 : 0.3))), wr = lost ? P.sm((x + 0.08) / 0.1) * (1 - P.sm((x - 0.2) / 0.25)) : 0, w = Math.max(wl, wr);
      const arr = t < d.tc - 0.05 ? POSE.stand : POSE.defend, big = d.q === "p" && !d.mild ? (L ? POSE.slipL : POSE.slipR) : (L ? POSE.lungeL : POSE.lungeR);
      apply(f, w > 0 ? blend([[arr, 1 - w], [lost ? (L ? POSE.reachL : POSE.reach) : big, w]]) : arr, {a: 0, ph: 0}); defLegs(f, g, w, pl);
      lookAt(f, ball.position, 0.9);
    }
    function pose(pl, t) {
      const R = P.V(P.RX, P.RZ), p = pl.p, rimF = (p.f === "d" || p.f === "l") && !pl.nd, TR = pl.tr, X = pl.X, MK = pl.mkP || pl.ev.make; // nd, nb, fk, mkP: tylko gra (nieudane zagrania, gra.js)
      const cont = pl._lt != null && t > pl._lt && t - pl._lt < 0.25 && !(pl.iso && pl._lt < pl.iso.tc && t >= pl.iso.tc); pl._lt = t; faceMax = cont ? curDt * 9 : 1e9; pl0 = pl; lastT = t; // ciągłe odtwarzanie: obrót z limitem; w poziomie „trójka” przy cięciu wszystko zaczyna się od nowa
      setNum(p.j || "", p.n, p.id); setDef(p.dd); setExtra(p); setRole(p, pl, t);
      if (pl.solo) F.dp.root.visible = false;
      const swt = Math.min(1, 0.45 + 0.55 * ((Math.min(p.q || 1, 5) - 1) * 12 + 12 - Math.min(720, p.s || 0) / 60) / 40); // pot (umownie): więcej z każdą minutą meczu
      for (const f of figList()) { const u = f.mats && f.mats.body && f.mats.body.userData && f.mats.body.userData.swt; if (u) u.value = swt; }
      for (const f of figList()) if (f.hand) H.reset(f); // dłonie od pozycji neutralnej (ustawia je dlonie() na końcu)
      const S_ = simSec(pl), sgW = pl.left ? -1 : 1, wq = (q) => q && {x: fx(pl, q.x), z: fz(pl, q.z)};
      const cW = (c) => c && {s: c.s, x: sgW * c.x, z: sgW * c.z};
      // kontra: zanim podający / strzelec przejmie piłkę albo ruszy do przodu (pozy z preT)
      const preP = TR && !pl.solo && t < (pl.H0 === "P" ? pl.tG + 0.02 : pl.tH);
      const preS = pl.fk === "steal" || pl.fk === "block" || TR && (pl.H0 === "S" ? (t < pl.tG + 0.02 || (pl.CH !== "S" && t < X.tThrow + 0.3)) : t < X.react);
      // podający: kozioł i wjazd, podanie, potem zostaje
      const one = pl.one != null, asP = one && t < pl.one && t >= pl.tH, hs = !one || t >= pl.one; // gra, poziom „trójka”: jeden zawodnik kozłuje (część „z piłką”), a od chwili one rzuca (część „strzelec”)
      const pa = pl.PA.at(t), gpa = gait(pl.PA, t), fpa = one ? F.sc : F.pa;
      const toS = one ? P.sub(R, pa) : P.sub(pl.SC.at(pl.tC), pa), passW = Math.max(0, 1 - Math.abs(t - pl.tP) / 0.22);
      const dribbling = t < pl.tP - 0.05 && (!TR && !one || t >= pl.tH) && !pl.pHold && !pl.nb && !(one && hs);
      const bp = Math.abs(Math.sin(Math.PI * t / 0.34)); mvS.on = false; mvS.W = 0; const MV = pl.dr && dribbling ? DR.active(pl.dr, t) : null;
      if (MV) { const m1 = pl.dr.M[0], te0 = m1.a + 0.07; if (t < te0) { if (pl.dr.ph0 == null) pl.dr.ph0 = DR.phaseOf(m1.K.clip, m1.mir, Math.max(0, pl.dr.tau(m1, te0))); (fpa.mo || (fpa.mo = {})).phx = pl.dr.ph0 - 1.36 * (te0 - t) + 8; } // krok w biegu dochodzi do zwodu z pasującą nogą
        const m2 = pl.dr.M[1], tx = m2.b + 0.5 * m2.wo; if (t >= tx - 0.02 && t < tx + 0.05 && !pl.dr.ph2) { pl.dr.ph2 = 1; (fpa.mo || (fpa.mo = {})).phx = DR.phaseOf(m2.K.clip, m2.mir, pl.dr.tau(m2, t)) + 16; } }
      const dribW = dribbling ? 1 - P.sm((t - (pl.tP - 0.32)) / 0.26) : 0; // kozioł z nagrania, przed podaniem przejście w podanie
      if (preP) preT(fpa, pl, "P", t);
      else if (one && t < pl.tH) poseReb(fpa, pl, t, gpa);
      else if (!pl.solo || asP) {
        place(fpa, pl, pa);
        if (t < pl.tD - 0.05 && !TR && !one) { const dR = P.sub(R, pa); face(fpa, (pl.left ? -1 : 1) * dR.x, (pl.left ? -1 : 1) * dR.z, 0.2); } // otwarcie: przodem do kosza i obrońcy
        else if (one && pl.nb) { /* stracona piłka: zostaje tak, jak stał */ }
        else if (t < pl.tP - 0.18 && gpa.v > 1.5) face(fpa, (pl.left ? -1 : 1) * gpa.dx, (pl.left ? -1 : 1) * gpa.dz, 0.25);
        else face(fpa, (pl.left ? -1 : 1) * toS.x, (pl.left ? -1 : 1) * toS.z, 0.3);
        const fr = pl.fk === "drb" || one && pl.nb ? P.sm((t - pl.tF - 0.28) / 0.3) : 0;
        apply(fpa, fr > 0 ? blend([[POSE.stand, 1 - fr], [POSE.frus, fr]]) : blend([[POSE.stand, 1 - passW], [POSE.pass, passW * 1.6]]), {a: 0, ph: 0}, dribbling ? {bp} : null);
        setV(fpa, pl, gpa);
        { const lz = loco(fpa, gpa.v, false), wv = P.sm((gpa.v - 1.2) / 1.5), wu = (dribW > 0 ? 0 : (t > pl.tP + 0.3 || pl.nb ? wv : 0)) * (1 - fr); if (lz) put(fpa, lz, wu, wu, wv); } // nogi zawsze z ruchu
        if (dribW > 0) { if (pl.dr) { const m = fpa.mo || (fpa.mo = {}), hw = handAt(pl.dr, t); if (m.hand !== hw) { m.hand = hw; m.he = true; } m.hu = 1; m.wt = 0; } else handCtl(fpa, pl.solo ? null : wq(simAt(S_, 1, t))); const lb = loco(fpa, gpa.v, true, t < pl.tD && !TR && !one), wl = P.sm((gpa.v - 1.2) / 1.5); put(fpa, lb, dribW, dribW, dribW * (1 - wl)); if (pl.dr) { mvS.W = poseMoves(fpa, pl, MV, gpa, t); const gp = dribGap(pl.dr, pl.tH, t); if (gp) armDrib(fpa, gp.hd, gp.bp, gp.w * dribW); } else runArm(fpa, dribW); }
        // podanie z nagrania (CMU 15_12, oburącz sprzed klatki): tułów i ręce zawsze, nogi tylko gdy podający stoi (w biegu zostaje krok)
        const pw = P.sm((t - (pl.tP - 0.5)) / 0.16) * (1 - P.sm((t - (pl.tP + 0.3)) / 0.25));
        if (pw > 0) put(fpa, sample(CLIPS.pass, t - pl.tP + CLIPS.pass.ev.release, MC.b), pw, pw, pw * (1 - P.sm((gpa.v - 2) / 3)));
      }
      // strzelec
      const sc = pl.SC.at(t), gsc = gait(pl.SC, t), fsc = F.sc, jy0 = P.hop(pl.J, t);
      // rzut z wyskoku / lay-up z nagrania: klatka wypuszczenia piłki w chwili wypuszczenia z planu; skok daje nagranie, nie plan
      const shotClip = pl.nd ? null : p.f === "j" ? CLIPS.jumpShot : (rimF || p.f === "f" ? CLIPS.layup : null);
      let shotW = 0, armW = 0;
      const dunk = p.f === "d" && !pl.nd;
      if (shotClip) {
        const st = pl.tR - shotClip.ev.release + (p.f === "j" ? (p.m === "step" || p.m === "pull" ? 0.85 : 0.55) : 0.5); // po koźle rzut później
        shotW = P.sm((t - st) / 0.25) * (1 - P.sm((t - (MK + 0.45)) / 0.4));
        // wsad: rozbieg, wybicie, lot i lądowanie z nagrania (nogi, biodra, tułów); ręce przy obręczy z pozy wsadu
        if (dunk) armW = P.sm((t - (pl.tR - (pl.lob && pl.dkT ? 0.38 : 0.22))) / 0.16) * (1 - P.sm((t - (pl.tR + 0.2)) / 0.25));
      }
      oneW = shotClip && !dunk ? P.sm((t - (pl.tR - (p.f === "j" ? 0.1 : 0.2))) / 0.1) : 0; // lewa dłoń schodzi z piłki tuż przed wypuszczeniem
      // wsad: plan daje kształt skoku (1 = szczyt), wysokość tak, by piłka w dłoniach była nad obręczą (niżsi skaczą wyżej)
      let jy = dunk ? jy0 * Math.max(0.3, Math.min(3, (pl.dkT ? 11.0 : 10.55) - fsc.root.scale.x * (DUNK_H0 + (fsc.hand && fsc.hand.R.s1 ? 0.17 : 0)))) : jy0 * (1 - shotW);
      if (p.m === "step") { const u = (t - (pl.tC + 0.31)) / 0.22; if (u > 0 && u < 1) jy += 0.5 * 4 * u * (1 - u); } // step-back: odskok od obrońcy
      if (hs) place(fsc, pl, sc, jy);
      const toR = P.sub(R, sc);
      if (!hs) { /* kozioł i zbiórka: wyżej */ }
      else if (preS) { /* pozę ustawia preT (niżej) */ }
      else if (pl.bk && t > pl.bk[0] && t < pl.bk[1]) face(fsc, -(pl.left ? -1 : 1) * toR.x, -(pl.left ? -1 : 1) * toR.z, 0.3); // solo tyłem do kosza: wjazd plecami
      else if (pl.solo && t < pl.tC && (pl.tAt == null || t < pl.tAt)) face(fsc, (pl.left ? -1 : 1) * toR.x, (pl.left ? -1 : 1) * toR.z, 0.3); // pojedynek: przodem do obrońcy i kosza
      else if (t < pl.tC - 0.25 && gsc.v > 1.2) face(fsc, (pl.left ? -1 : 1) * gsc.dx, (pl.left ? -1 : 1) * gsc.dz, 0.3);
      else if (pl.lob && dunk && t > pl.tC - 0.45) face(fsc, (pl.left ? -1 : 1) * toR.x, (pl.left ? -1 : 1) * toR.z, 0.3); // alley-oop wsadem: od wybicia przodem do obręczy
      else if (t < pl.tC && !pl.solo) face(fsc, (pl.left ? -1 : 1) * (pa.x - sc.x), (pl.left ? -1 : 1) * (pa.z - sc.z), 0.25);
      else if (p.m === "turn" && t < pl.tC + 0.56) { // rzut z obrotu: po złapaniu tyłem do kosza, potem obrót do obręczy (w czasie, nie w klatkach)
        const s_ = pl.left ? -1 : 1, aP = Math.atan2(s_ * (pa.x - sc.x), s_ * (pa.z - sc.z)), aR = Math.atan2(s_ * toR.x, s_ * toR.z);
        let d = aR - aP; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        fsc.yaw = aP + d * P.sm((t - (pl.tC + 0.28)) / 0.26); fsc.root.rotation.y = fsc.yaw;
      } else face(fsc, (pl.left ? -1 : 1) * toR.x, (pl.left ? -1 : 1) * toR.z, 0.3);
      let ws;
      const lobD = dunk && pl.lob && pl.dkT && t > pl.tR - 0.42 && t < pl.tR; // alley-oop wsadem: w locie ręce w górę po podanie
      if (pl.nd) { const u = P.sm((t - pl.tC - 0.55) / 0.4); ws = [[POSE.stand, 1 - u], [POSE.frus, u]]; }
      else if (lobD) { const u = P.sm((t - (pl.tR - 0.42)) / 0.2); ws = [[POSE.stand, 1 - u], [POSE.dunk, u]]; }
      else if (t < pl.tC - 0.15) ws = [[POSE.stand, 1]];
      else if (t < pl.tR) ws = dunk && t > pl.tR - 0.24 ? [[POSE.dunk, 1]] : [[POSE.hold, 1]];
      else if (rimF) { const u = P.sm((t - pl.tR - 0.02) / 0.14); ws = dunk ? [[POSE.dunk, 1 - u], [POSE.slam, u]] : [[POSE.layup, 1]]; }
      else { const u = P.cl((t - pl.tR + 0.14) / 0.22), e = one ? P.sm((t - pl.tR - 0.22) / 0.30) : 0; ws = [[POSE.setShot, 1 - u], [POSE.release, u * (1 - e)], [POSE.three, u * e]]; }
      // radość po koszu tylko przy efektownych akcjach (wsad, alley-oop, końcówka, trójka); po zwykłym rzucie za 2 ręce opadają
      if (t > MK + 0.35 && !pl.nd) { const cu = P.cl((t - MK - 0.35) / 0.3), cp = pl.fk ? POSE.frus : one && t < MK + 1.3 ? POSE.three : pl.I >= 1 || p.p === 3 ? POSE.celebrate : POSE.stand;
        ws = [[cp, cu], ...ws.map(([a, w]) => [a, w * (1 - cu)])]; }
      const airborne = jy > 0.15;
      const scDrib = pl.B.some((s) => s.k === "drib" && s.w === "S" && t >= s.a && t < s.b) || one && hs && !pl.nd && !pl.nb && shotW > 0 && t < pl.tR; // poziom „trójka”: ręce z kozła przechodzą w rzut bez zmiany pozy po drodze
      if (hs) apply(fsc, blend(ws), {a: 0, ph: 0}, scDrib ? {bp} : null);
      if (shotW < 1 && !preS && hs) {
        setV(fsc, pl, gsc);
        if (scDrib) { if (one) { const m = fsc.mo || (fsc.mo = {}), h = pl.dr.M[1].B; if (m.hand !== h) { m.hand = h; m.he = true; } m.hu = 1; m.wt = 0; } else handCtl(fsc, wq(simAt(S_, 0, t))); put(fsc, loco(fsc, gsc.v, true, pl.solo && pl.tAt != null && t < pl.tAt), 1 - shotW); runArm(fsc, 1 - shotW); } // solo: zmiany ręki w miejscu
        else if (!airborne) { const lz = loco(fsc, gsc.v, false); if (lz) put(fsc, lz, (1 - shotW) * P.sm((gsc.v - 1.2) / 1.5), (1 - shotW) * P.sm((gsc.v - 1.2) / 1.5) * (t < pl.tC - 0.1 ? 1 : 0), (1 - shotW) * P.sm((gsc.v - 1.2) / 1.5)); } // z piłką w dłoniach: nogi z biegu, ręce trzymają
      }
      const up = one && hs ? P.sm((t - pl.tR - 0.04) / 0.14) * (1 - P.sm((t - MK - (pl.fk ? 0.10 : 1.3)) / 0.30)) : 0; // gra: ręce po rzucie zostają w górze, aż piłka doleci
      if (shotW > 0 && hs) put(fsc, sample(shotClip, t - pl.tR + shotClip.ev.release, MC.b), shotW, dunk ? shotW * (1 - armW) * (pl.lob && pl.dkT ? 0.3 : 1) : shotW * (1 - up)); // alley-oop: piłki jeszcze nie ma, więc dłonie nie składają się przy pasie
      if (p.f === "j" && (p.fl || "").indexOf("f") >= 0) { // rzut z odchylenia: w locie tułów odchylony od kosza, nogi wysunięte do przodu
        const lw = P.sm((t - (pl.tR - 0.3)) / 0.24) * (1 - P.sm((t - (pl.tR + 0.22)) / 0.26));
        if (lw > 0) fsc.pelvis.quaternion.premultiply(qLean.setFromAxisAngle(XAX, -0.32 * lw));
      }
      if (pl.blk && (t < X.react || pl.fk === "block")) poseBlock(fsc, pl, t); else if (preS) preT(fsc, pl, "S", t);
      const g1 = pl.dr && !one && t > pl.dr.D[0].ta, g2 = pl.dr && !one && t > pl.dr.D[1].ta; // gra: ci dwaj biegną zatrzymać prowadzącego
      const gd = one && pl.dr && (pl.nb || t < pl.tR - 0.42 || pl.dr.D[1].q === "p") ? pl.dr.D[pl.nb ? pl.fi || 0 : t < pl.dr.D[1].tc ? 0 : 1] : null; // jeden obrońca przy obu zwodach
      if (pl.OB && F.ob) { if (g1) poseGuard(F.ob, pl, pl.dr.D[0], t); else poseOB(pl, t); }
      if (pl.XA && F.xa) preT(F.xa, pl, "X", t);
      // obrońcy (umowni): przy strzelcu i przy podającym
      const ds = !one && simAt(S_, 0, t) || dSf(pl, t), dp = g2 ? pl.dr.D[1].at(t) : (pl.solo ? null : simAt(S_, 1, t)) || dPf(pl, t), jd = P.hop(pl.JD, t);
      place(F.ds, pl, ds, jd); place(F.dp, pl, dp);
      const gds = gait({at: (x) => !one && simAt(S_, 0, x) || dSf(pl, x), cut: one ? pl.iso.tc : null}, t), gdp = gait({at: (x) => (pl.solo ? null : simAt(S_, 1, x)) || dPf(pl, x)}, t);
      const atk = TR && t < X.react + 0.1; // kontra: przed stratą obrońcy jeszcze atakują (stoją, patrzą na piłkę)
      // obrońca w szybkim biegu (np. pogoń pod kosz przy wsadzie) patrzy, dokąd biegnie; wolniej: przodem do rywala
      if (gd) poseGuard(F.ds, pl, gd, t);
      else if (atk) { for (const f of g2 ? [F.ds] : [F.ds, F.dp]) face(f, ball.position.x - f.root.position.x, ball.position.z - f.root.position.z, 0.3); }
      else if (gds.v > 8 && jd < 0.1) face(F.ds, (pl.left ? -1 : 1) * gds.dx, (pl.left ? -1 : 1) * gds.dz, 0.3);
      else face(F.ds, (pl.left ? -1 : 1) * (sc.x - ds.x), (pl.left ? -1 : 1) * (sc.z - ds.z), 0.35);
      if (atk || g2) { /* już obrócony */ }
      else if (gdp.v > 8) face(F.dp, (pl.left ? -1 : 1) * gdp.dx, (pl.left ? -1 : 1) * gdp.dz, 0.3);
      else face(F.dp, (pl.left ? -1 : 1) * (pa.x - dp.x), (pl.left ? -1 : 1) * (pa.z - dp.z), 0.35);
      // doskok do rzucającego: od zebrania piłki do rzutu obrońca prostuje się i podnosi rękę (potem wyskok z planu)
      const cw = Math.max(jd > 0.1 ? 1 : 0, p.f === "j" ? P.sm((t - (pl.tR - 0.55)) / 0.3) * (1 - P.sm((t - (pl.ev.make + 0.2)) / 0.4)) : 0);
      const dpose = atk ? POSE.stand : POSE.defend;
      if (!gd) apply(F.ds, cw > 0 ? blend([[dpose, 1 - cw], [POSE.contest, cw]]) : dpose, {a: 0, ph: 0});
      if (g2) poseGuard(F.dp, pl, pl.dr.D[1], t); else apply(F.dp, dpose, {a: 0, ph: 0});
      for (const [f, g, jj, ck] of g2 ? [[F.ds, gds, jd, cw]] : [[F.ds, gds, jd, cw], [F.dp, gdp, 0, 0]]) { // nogi z ruchu: w bok krok obronny, w przód i w tył marsz albo bieg
        if (jj > 0.1 || gd && f === F.ds) continue;
        defLegs(f, g, ck, pl);
      }
      if (!atk && !gd) { leanTo(F.ds, cW(simCon(S_, 0, t))); if (!pl.solo && !g2) leanTo(F.dp, cW(simCon(S_, 1, t))); } // kontakt: przepychanie barkiem
      if (!airborne && !one) leanTo(fsc, cW(simCon(S_, S_.nA, t)));
      for (const f of new Set([fpa, fsc, F.ds, F.dp, F.ob, F.xa])) if (f && f.hand && f.root.visible) H.soften(f, cont, curDt, f === fsc && shotW > 0.6 && t < MK + 0.3); // przejścia rąk i tułowia bez przeskoków (raz na klatkę także wtedy, gdy kozłuje i rzuca ten sam zawodnik)
      // piłka: z planu, z przesunięciem do ręki zależnym od kierunku zawodnika
      const FIG = {P: fpa, S: fsc, O: F.ob || fsc, X: F.xa || fsc};
      const hold = pl.B.find((s) => t >= s.a && t < s.b) || pl.B[pl.B.length - 1], who = FIG[hold.w] || fsc;
      const yaw = who.yaw, fwx = Math.sin(yaw), fwz = Math.cos(yaw), rtx = -fwz, rtz = fwx;
      const ho = {x: (fwx * 0.75 + rtx * 0.38) * (pl.left ? -1 : 1), z: (fwz * 0.75 + rtz * 0.38) * (pl.left ? -1 : 1)};
      const b = P.ballAt(pl, t, ho);
      ball.position.set(fx(pl, b[0]), b[1], fz(pl, b[2]));
      // piłka z dłoni (etap 3): kozioł z nagrania, złapanie i rzut między dłońmi, podanie i rzut płynnie od dłoni do toru z planu
      const sg = hold; cpt.on = false; let gw = 0; // gw: ile z zebrania piłki po koźle w obie dłonie (0–1)
      if (sg.k === "drib") { // kozioł zawsze od dłoni; przed podaniem i przed rzutem piłka przechodzi w obie dłonie
        const isP = sg.w === "P", isO = sg.w === "O", f = FIG[sg.w] || fsc, dw = isP ? dribW : (isO ? 1 : (scDrib ? 1 - shotW : 0));
        const gather = isO ? (pl.X && pl.X.ic ? P.sm((t - (sg.b - 0.32)) / 0.22) : 0) : (isP ? P.sm((t - (pl.tP - 0.3)) / 0.18) : Math.max(shotW, P.sm((t - (sg.b - 0.25)) / 0.2)));
        const src = dribSrc(f, sg, cont), hm = f.mo, L_ = sg.b - sg.a;
        if (L_ < 0.8) dribBallBp(f, 1 - Math.abs(Math.cos(Math.PI * P.cl((t - sg.a - 0.02) / Math.max(0.2, L_ - 0.12)))), ball.position); // krótki odcinek: dokładnie jeden kozioł
        else if (src === "run") dribBallRun(f, ball.position); else dribBall(f, CLIPS[src], hm["dr_" + src] || 0, ball.position);
        if (hm.hu != null && hm.hu < 1 && dw > 0.5) { // zmiana ręki (crossover): od dłoni przez parkiet między stopami do drugiej dłoni
          f.root.updateMatrixWorld(true); const u = hm.hu, s_ = f.root.scale.x, lead = 0.75 * s_ + (hm.rd > 0.5 ? 1.0 : 0);
          const flx = f.root.position.x + Math.sin(f.yaw) * lead, flz = f.root.position.z + Math.cos(f.yaw) * lead;
          if (u < 0.5) { const pa_ = palm(f, hm.hx || "R", v1), k = 1 - Math.cos(Math.PI * u); ball.position.set(pa_.x + (flx - pa_.x) * k, (pa_.y - drp(f)) * (1 - k) + 0.4 * k, pa_.z + (flz - pa_.z) * k); }
          else { const pb_ = palm(f, hm.hand, v2), k = Math.sin(Math.PI * (u - 0.5)); ball.position.set(flx + (pb_.x - flx) * k, 0.4 * (1 - k) + (pb_.y - drp(f)) * k, flz + (pb_.z - flz) * k); }
        }
        if (isP && MV) { ballMoves(f, pl, MV, t, ball.position); ballLegs(f, pl.dr, cont, ball.position); }
        f.root.updateMatrixWorld(true); palm(f, hm.hand || "R", v1); hm.bn = Math.hypot(ball.position.x - v1.x, ball.position.y - v1.y + drp(f), ball.position.z - v1.z) < 0.5; // piłka w dłoni: wolno zmienić rękę albo rytm
        if (gather > 0) ball.position.lerp(handBall(f, v3), gather); gw = gather;
      } else if (sg.k === "hold" && FIG[sg.w]) handBall(FIG[sg.w], ball.position);
      else if (sg.pass || sg.poke) { // podanie (też otwierające w kontrze) i wybicie piłki przy przechwycie: od dłoni do dłoni
        const u0 = P.sm((t - sg.a) / (sg.poke ? 0.06 : 0.14)), u1 = P.sm((sg.b - t) / Math.min(0.5, (sg.b - sg.a) * 0.7)), rl = (sg.q && sg.q.w) || "S", rc = FIG[rl] || fsc;
        if (u1 < 1 && !(dunk && pl.lob && pl.dkT && sg.b > pl.tR - 0.1)) { // alley-oop wsadem: podanie wprost nad obręcz, tam czekają ręce
          // tor z planu przesuwa się łagodnie tak, by skończył się w dłoniach odbierającego (tam, gdzie będą w chwili złapania)
          const e = P.ballAt(pl, sg.b - 1e-3, ho), q1 = P2.trk(pl, rl).at(sg.b); handBall(rc, v3); cpt.copy(v3); cpt.on = true;
          v3.x += fx(pl, q1.x) - rc.root.position.x - fx(pl, e[0]); v3.y -= e[1]; v3.z += fz(pl, q1.z) - rc.root.position.z - fz(pl, e[2]);
          ball.position.addScaledVector(v3, 1 - u1);
        }
        if (u0 < 1 && !Array.isArray(sg.p)) ball.position.lerpVectors(handBall(FIG[sg.p.w] || fpa, v3), ball.position, u0);
      } else if (pl.blk && sg.k === "air" && t < pl.blk.t && F.ob) ball.position.lerpVectors(handBall(F.ob, v3), ball.position, P.sm((t - sg.a) / Math.max(0.02, sg.b - sg.a))); // z dłoni rzucającego do dłoni blokującego
      else if ((sg.k === "air" || sg.k === "line") && sg.a >= pl.tR - 0.01 && t - pl.tR < 0.3 && !(dunk && pl.dkT)) { // lay-up: od dłoni do toru z planu
        ball.position.lerpVectors(handBall(fsc, v3), ball.position, dunk ? P.sm((t - (pl.tR + 0.03)) / 0.09) : P.sm((t - pl.tR) / 0.28));
        if (!dunk) { // piłka z dłoni mija obręcz z zewnątrz (nie wchodzi w pierścień z boku)
          const rx = ball.position.x - fx(pl, P.RX), rz = ball.position.z - fz(pl, P.RZ), h = Math.hypot(rx, rz) || 1e-3, dh = h - 0.75, dy = ball.position.y - 10, dd = Math.hypot(dh, dy);
          if (dd < 0.43 && dd > 1e-3) { const g = 0.43 / dd, h2 = (0.75 + dh * g) / h; ball.position.set(ball.position.x + rx * (h2 - 1), 10 + dy * g, ball.position.z + rz * (h2 - 1)); }
        }
      }
      if (dunk && pl.dkT) { // wsad (29.12): w locie dłonie wynoszą piłkę nad przednią część obręczy, potem razem z nią w dół przez obręcz;
        // ciało w powietrzu przesuwa się za dłońmi (stopy nie dotykają parkietu, więc nic się nie ślizga); przy alley-oopie ręce czekają na podanie
        const tA = pl.tR - 0.4, tE = pl.tR + 0.05, tF = tE + 0.25;
        if (t > tA && t < tF) {
          const hn = handBall(fsc, vH); dbgHN = hn.toArray();
          if (t <= tE) {
            const k = pl.dkT, mx = P.RX + (k[0] - P.RX) * 0.33, mz = P.RZ + (k[2] - P.RZ) * 0.33, d = t - pl.tR;
            if (d <= 0) vT.copy(hn).lerp(vT2.set(fx(pl, k[0]), k[1], fz(pl, k[2])), P.sm((t - tA) / (pl.tR - 0.08 - tA)));
            else { const u = Math.min(1, d / 0.06); vT.set(fx(pl, k[0] + (mx - k[0]) * u), k[1] + (10.55 - k[1]) * u, fz(pl, k[2] + (mz - k[2]) * u)); } // tor wsadu z planu
            vS.subVectors(vT, hn);
            const hl = Math.hypot(vS.x, vS.z); if (hl > 2.6) { vS.x *= 2.6 / hl; vS.z *= 2.6 / hl; }
            vS.y = Math.max(-0.8, Math.min(1.8, vS.y));
            (pl._dk || (pl._dk = new Vector3())).copy(vS);
          } else vS.copy(pl._dk || vT.set(0, 0, 0)).multiplyScalar(1 - P.sm((t - tE) / (tF - tE))); // po puszczeniu piłki ciało wraca na swój tor
          fsc.root.position.add(vS);
          if (t <= tE && (!pl.lob || t >= pl.tR)) handBall(fsc, ball.position);
        }
      }
      // piłka bez przeskoków: gdy zmienia się rodzaj kozła, chwyt albo odcinek toru, różnica położenia wygasa w 0,1–0,22 s
      const bs = pl._bs || (pl._bs = {o: new Vector3(), q: new Vector3(), v: new Vector3(), d: new Vector3(), u: 1, T: 0.2, sk: 1, sg: null});
      if (cont) {
        vT.subVectors(ball.position, bs.q); const chg = sg !== bs.sg, lim = (pl.iso && sg.k === "hold" && !chg ? 300 : sg.k === "drib" || sg.k === "hold" || chg ? 42 : 95) * curDt + 0.08;
        const sk = bs.sk; bs.sk = 0; // sk: pierwsza klatka po skoku (prędkość jeszcze nieznana)
        if (sk ? vT.length() > lim + 0.6 : vT.length() > lim && vT2.subVectors(vT, bs.v).length() > (chg && sg.k === "hold" ? 75 : 50) * curDt + 0.1) { bs.d.subVectors(bs.o, ball.position); if (!chg && !sk) bs.d.add(bs.v); bs.u = 0; bs.T = Math.max(0.1, Math.min(0.22, bs.d.length() / 16)); bs.sk = 1; }
        bs.q.copy(ball.position); if (!bs.sk) bs.v.copy(vT);
        if (bs.u < 1) { bs.u = Math.min(1, bs.u + curDt / bs.T); ball.position.addScaledVector(bs.d, 1 - P.sm(bs.u)); if (ball.position.y < 0.4) ball.position.y = 0.4; }
      } else { bs.u = 1; bs.sk = 1; bs.q.copy(ball.position); }
      bs.o.copy(ball.position); bs.sg = sg;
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
      const rNow = refPath(pl, t), rPrev = refPath(pl, t - 0.1), tri = p.p === 3; if (tri && pl.rs3 == null) { const q = pl.SC.at(pl.tR), sx = fx(pl, q.x), sz = fz(pl, q.z), r = refPath(pl, pl.tR); pl.rs3 = [0, 1, 2].sort((a_, b_) => Math.hypot(r[a_][0] - sx, r[a_][1] - sz) - Math.hypot(r[b_][0] - sx, r[b_][1] - sz))[0]; }
      REFS.forEach((f, k) => {
        if (f.hand) H.reset(f);
        const [x, z] = rNow[k], v = Math.hypot(x - rPrev[k][0], z - rPrev[k][1]) / 0.1;
        f.root.position.set(x, 0, z); faceGo(f, x - rPrev[k][0], z - rPrev[k][1], v, ball.position.x - x, ball.position.z - z, 0.2);
        apply(f, POSE.stand, {a: 0, ph: 0});
        Object.assign(f.mo || (f.mo = {}), {vw: [(x - rPrev[k][0]) / 0.1, (z - rPrev[k][1]) / 0.1], nosl: true});
        const lz = loco(f, v, false); if (lz) put(f, lz, P.sm((v - 1.0) / 1.5));
        const end = tri && k === pl.rs3 ? 1 - P.sm((t - pl.ev.make - 1.5) / 0.5) : 0; refSignal(f, {R: P.sm((t - pl.tR + 0.15) / 0.38) * end, L: P.sm((t - pl.ev.make - 0.12) / 0.36) * end});
        lookAt(f, ballW0, 0.9);
      });
      if (XT.length || XO.length) { // pełne piątki: koledzy patrzą na piłkę i przesuwają się, rywale kryją swojego i pomagają
        const X = xPos(pl, t), X0 = xPos(pl, t - 0.06), big = pl.I >= 1 && t > pl.ev.make + 0.4;
        XT.forEach((f, k) => {
          if (!X.T[k]) { f.root.visible = false; return; }
          const q = simAt(S_, 2 + k, t) || X.T[k], q0 = simAt(S_, 2 + k, t - 0.06) || X0.T[k] || q;
          place(f, pl, q); const v = Math.hypot(q.x - q0.x, q.z - q0.z) / 0.06;
          faceGo(f, sgW * (q.x - q0.x), sgW * (q.z - q0.z), v, ballW0.x - f.root.position.x, ballW0.z - f.root.position.z, v > 2 ? 0.2 : 0.12); (f.mo || (f.mo = {})).nosl = true;
          apply(f, big ? blend([[POSE.stand, 0.4], [POSE.celebrate, 0.6]]) : POSE.stand, {a: 0, ph: 0});
          setV(f, pl, {dx: (q.x - q0.x) / 0.6, dz: (q.z - q0.z) / 0.6});
          const lz = loco(f, v, false); if (lz) put(f, lz, P.sm((v - 1.0) / 1.5));
          lookAt(f, ballW0, 0.9);
        });
        XO.forEach((f, j) => {
          if (!X.O[j]) { f.root.visible = false; return; }
          const q = simAt(S_, 2 + S_.nT + j, t) || X.O[j], q0 = simAt(S_, 2 + S_.nT + j, t - 0.06) || X0.O[j] || q;
          place(f, pl, q); const v = Math.hypot(q.x - q0.x, q.z - q0.z) / 0.06, man = X.T[xSpots(pl).A[j]] || q;
          const tx = (man.x + (t < pl.tC ? pa.x : sc.x)) / 2 - q.x, tz = (man.z + (t < pl.tC ? pa.z : sc.z)) / 2 - q.z;
          if (v > 8) face(f, (pl.left ? -1 : 1) * (q.x - q0.x), (pl.left ? -1 : 1) * (q.z - q0.z), 0.2); // szybki powrót: biegnie przodem
          else face(f, (pl.left ? -1 : 1) * tx, (pl.left ? -1 : 1) * tz, 0.15);
          apply(f, POSE.defend, {a: 0, ph: 0});
          defLegs(f, {v, dx: (q.x - q0.x) / 0.6, dz: (q.z - q0.z) / 0.6}, 0, pl);
          leanTo(f, cW(simCon(S_, 2 + S_.nT + j, t)));
          lookAt(f, ballW0, 0.9);
        });
      }
      for (const f of [...XT, ...XO]) if (f.hand && f.root.visible) H.soften(f, cont, curDt);
      const BL = [...new Set([fpa, fsc, F.ds, F.dp, ...REFS, ...XT, ...XO, F.ob, F.xa])].filter(Boolean);
      BL.forEach((f, k) => {
        const bl = blobs[k]; if (!bl) return;
        const y = f.root.position.y, sc_ = f.root.scale.x * (1 + y * 0.12);
        bl.position.set(f.root.position.x, 0.012, f.root.position.z); bl.scale.set(sc_, sc_, sc_); bl.material.opacity = f.root.visible ? 0.62 * Math.max(0, 1 - y / 5) : 0;
      });
      for (let k = BL.length; k < blobs.length; k++) blobs[k].material.opacity = 0;
      // głowa za akcją (etap 3): strzelec patrzy na podającego, po złapaniu na obręcz; podający na odbiorcę, potem za piłką; obrońcy na piłkę
      const rimW = {x: fx(pl, P.RX), z: fz(pl, P.RZ)}, ballW = {x: ball.position.x, z: ball.position.z};
      if (!preS) lookAt(fsc, pl.fk || one && t < pl.tH ? ballW : t < pl.tC && !pl.solo ? fpa.root.position : rimW, 1);
      if (!preP && !pl.solo) lookAt(fpa, t < pl.tP && !pl.nb ? fsc.root.position : ballW, 0.8);
      lookAt(F.ds, ballW, 0.9); lookAt(F.dp, ballW, 0.9); if (g1) lookAt(F.ob, ballW, 0.9);
      // nadgarstek ręki rzucającej: odchylony po złapaniu, przy wypuszczeniu „łabędzia szyja”, potem rozluźnienie
      const s2 = (a0, a1, x) => P.sm((x - a0) / (a1 - a0));
      if (!fsc.hand) fsc.arms.R.hd.rotation.x = rimF ? 0.5 * s2(pl.tR, pl.tR + 0.15, t) - 0.5 * s2(pl.ev.make + 0.2, pl.ev.make + 0.5, t)
        : -0.75 * s2(pl.tC, pl.tC + 0.25, t) + 1.75 * s2(pl.tR - 0.1, pl.tR + 0.06, t) - 1.0 * s2(pl.ev.make + 0.25, pl.ev.make + 0.7, t);
      sepH = sg.k === "drib" || sg.k === "hold" ? FIG[sg.w] : null; separate(cont, [fsc, FIG[sg.w] || fsc, (sg.p && FIG[sg.p.w]) || fsc, (sg.q && FIG[sg.q.w]) || fsc]);
      for (const f of figList()) if (f.root.visible) { const off = f === fsc && (shotW > 0.05 || !pl.nd && t > pl.tR - 0.3 && t < MK + 0.6) || f === fpa && mvS.W > 0.35; hips(f, cont, off); turnSteps(f, cont, off); }
      for (const f of figList()) if (f.root.visible && f.hand) ground(f, cont, curDt, f === fsc && !pl.nd && t > pl.tR - (rimF ? 0.37 : 0.3) && t < MK + 0.35);
      dlonie(pl, t, {sg, gw, FIG, fsc, dunk, rimF, cont}); for (const f of REFS) if (f.hand) refHands(f, cont, t);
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
      deformNet(net, ox, oz, bulge * 0.45, drop, ball.position);
      return b;
    }

    /* kamera za akcją: patrzy wzdłuż boiska na kosz, wygładzona; kadr pionowy */
    function camFor(pl, t, b) {
      // kadr mieści podającego, strzelca, piłkę i obręcz: kamera za akcją, odsuwana aż wszystko wejdzie w kadr
      const pa = pl.PA.at(t), sc = pl.SC.at(t), pts = [pa, sc, P.V(b[0], b[2]), P.V(P.RX, P.RZ)];
      const hf = Math.atan(Math.tan(baseFov * Math.PI / 360) * camera.aspect) * 0.86;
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
    /* kontra (30.12): kamera jedzie z akcją. Do wyboru: pogoń zza pleców, z boku nisko, z przodu (zawodnicy biegną na kamerę); raz na akcję wybiera się tę,
       w której piłkę i zawodnika najmniej zasłaniają inni; drugi wybór przy podobnym wyniku zależy od akcji, żeby kontry nie wyglądały tak samo */
    const RAIL = [["pogon", -0.80, 0.36, 0.48], ["skos", -0.52, 0.30, 0.80], ["bok", -0.12, 0.26, 0.96], ["przod", 0.40, 0.25, 0.88], ["gora", -0.62, 0.62, 0.48]];
    function railPick(pl) {
      if (pl._rc) return pl._rc; const cz = pl.left ? -1 : 1, a = pl.tH + 0.1, e = pl.tC - 0.4; let bc = 1e9;
      RAIL.forEach((q, k) => { let c = 0, n = 0; const l = Math.hypot(q[1], q[2], q[3]);
        for (let t = a; t <= e + 0.01; t += 0.12) { const w = t < pl.tP + 0.1 ? pl.CH : "S", h = P2.trk(pl, w).at(t), D = 20, C = {x: h.x + 3 + q[1] / l * D, y: 3.4 + q[2] / l * D, z: h.z + cz * q[3] / l * D};
          c += REP.occ(pl, t, w, C, [[{x: h.x, y: 6, z: h.z}, 1.2], [{x: h.x, y: 4.2, z: h.z}, 1], [{x: h.x + 2, y: 2.2, z: h.z}, 0.6]]); n++; }
        c = c / Math.max(1, n) + (k === 4 ? 0.35 : 0) + 0.08 * ((k + (pl.i || 0) + (pl.p.s | 0)) % 4); if (TEST) (pl._ra = pl._ra || []).push([q[0], +c.toFixed(2)]); if (c < bc) { bc = c; pl._rc = q; } });
      return pl._rc;
    }
    function camTV(pl, t, b) {
      // kamera jak w 2K: blisko akcji, za piłką. Przed podaniem kadr na kozłującym, przy podaniu obaj, po złapaniu strzelec i obręcz
      const d = pl.left ? -1 : 1, pa = pl.PA.at(t), sc = pl.SC.at(t);
      const pts = [new Vector3(fx(pl, b[0]), b[1], fz(pl, b[2])), new Vector3(fx(pl, pa.x), 3, fz(pl, pa.z)), new Vector3(fx(pl, sc.x), 3, fz(pl, sc.z)),
        new Vector3(fx(pl, P.RX), 10, fz(pl, P.RZ))];
      const pre = 1 - P.sm((t - (pl.tP - 0.7)) / 0.5), post = P.sm((t - (pl.tC - 0.1)) / 0.45), mid = Math.max(0, 1 - pre - post);
      const W = [0.55 * pre + 0.45 * mid + 0.5 * post, 0.35 * pre + 0.2 * mid + 0.04 * post, 0.05 * pre + 0.3 * mid + 0.38 * post, 0.05 * pre + 0.05 * mid + 0.08 * post];
      const F = new Vector3(); W.forEach((w, i) => F.addScaledVector(pts[i], w)); F.y = 3.4;
      let need = [pts[0], pts[1], pts[2]].filter((_, i) => i === 0 || (i === 1 ? pre + mid > 0.3 : post + mid > 0.3));
      if (pl.solo) need = [pts[0], pts[2]];
      let kS = 0;
      if (pl.heave && t > pl.tR + 0.2) { // rzut zza połowy: po wypuszczeniu kamera leci z piłką do kosza (strzelec zostaje z tyłu)
        const k = P.sm((t - pl.tR - 0.2) / 0.6);
        F.lerp(new Vector3().addScaledVector(pts[0], 0.45).addScaledVector(pts[3], 0.55), k); F.y = 3.4 + 3.2 * k;
        need = k > 0.5 ? [pts[0], pts[3]] : need;
      } else if (pl.p.f === "j" && t > pl.tR + 0.02) { // rzut z dystansu (30.12): po wypuszczeniu kamera idzie za piłką i pokazuje kosz (wcześniej piłka uciekała z kadru)
        kS = P.sm((t - pl.tR - 0.02) / 0.4); F.lerp(new Vector3().addScaledVector(pts[0], 0.2).addScaledVector(pts[2], 0.18).addScaledVector(pts[3], 0.62), kS); F.y = 3.4 + 2.6 * kS;
        need = kS > 0.35 ? [pts[0], pts[3]] : need;
      }
      if (pl.tr) { // kontra: najpierw piłka i ten, kto ją ma (rywal przed przechwytem), kadr lekko do przodu w stronę ataku
        const wT = 1 - P.sm((t - pl.tH) / 0.6), hw = t < pl.tSt && pl.OB ? pl.OB.at(t) : P2.trk(pl, pl.H0).at(t);
        const hv = new Vector3(fx(pl, hw.x), 3, fz(pl, hw.z)), b0 = P.ballAt(pl, t - 0.1), b1 = P.ballAt(pl, t + 0.1);
        const lead = Math.max(-5, Math.min(7, (b1[0] - b0[0]) / 0.2 * 0.28)) * d;
        if (wT > 0) { F.lerp(new Vector3().addScaledVector(pts[0], 0.7).addScaledVector(hv, 0.3), wT); F.y = 3.4; need = wT > 0.5 ? [pts[0], hv] : need; }
        if (t < pl.tC) F.x += lead;
      }
      // wykończenie pod koszem (wsad, lay-up): obręcz i piłka nad nią w kadrze z zapasem (29.12: przy wsadzie obręcz uciekała za górny brzeg)
      const fin = (pl.p.f === "d" || pl.p.f === "l") && !pl.heave ? P.sm((t - (pl.tR - 0.8)) / 0.4) * (1 - P.sm((t - (pl.ev.make + 0.6)) / 0.5)) : 0;
      if (fin > 0) {
        const top = new Vector3(fx(pl, P.RX), pl.p.f === "d" ? 12 : 10.8, fz(pl, P.RZ));
        const c3x = (pts[0].x + pts[2].x + top.x) / 3, c3z = (pts[0].z + pts[2].z + top.z) / 3; // piłka, strzelec, obręcz
        F.y += (pl.p.f === "d" ? 2.4 : 1.4) * fin; F.x += (c3x - F.x) * 0.45 * fin; F.z += (c3z - F.z) * 0.45 * fin;
        if (fin > 0.2) need = [...need.filter((q) => q !== pts[1] || fin < 0.5), top]; // przy wykończeniu podający już nie musi być w kadrze
      }
      // kontra (30.12): kamera w pogoni za akcją, niżej i bliżej, z szerszym kątem; parkiet ucieka spod obiektywu, z przodu widać kosz. Przy wykończeniu wraca do ujęcia z boku
      const rail = pl.tr ? P.sm((t - (pl.tH - 0.2)) / 0.7) * (1 - P.sm((t - (pl.tC - 0.6)) / 0.75)) : 0, fov = baseFov + 9 * rail, rc = rail > 0 ? railPick(pl) : RAIL[0];
      const u = new Vector3(P.lerp(-0.3, rc[1], rail) * d, P.lerp(0.47, rc[2], rail), P.lerp(0.83, rc[3], rail)).normalize(), vf = fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * camera.aspect);
      const pos = new Vector3(), fwd = new Vector3(), rt = new Vector3(), up = new Vector3(), v = new Vector3(), Y = new Vector3(0, 1, 0);
      let D = 23 - 7.5 * rail;
      for (let it = 0; it < 10; it++) { // od ~23 stóp: zawodnicy duzi jak w grze; oddala się tylko, gdy ważni nie mieszczą się w kadrze
        pos.copy(F).addScaledVector(u, D); fwd.subVectors(F, pos).normalize(); rt.crossVectors(fwd, Y).normalize(); up.crossVectors(rt, fwd);
        let ok = true;
        for (const q of need) { v.subVectors(q, pos); const z = v.dot(fwd); if (Math.abs(v.dot(rt) / z) > Math.tan(hf) * 0.78 || Math.abs(v.dot(up) / z) > Math.tan(vf) * 0.74) { ok = false; break; } }
        if (ok) break; D += 3;
      }
      return {pos: pos.clone(), look: F.clone(), fov, kl: Math.max(pl.tr ? 2.6 + 2.6 * rail : 2.6, 2.6 + 3.4 * kS)};
    }
    /* ujęcie otwierające (akcje nocy: różne, żeby nie zaczynać każdej akcji tak samo):
       top — wysoko za przeciwległym koszem (telebim i cała hala), zjazd do kamery za akcją; base — wysoko za atakowanym koszem,
       wzdłuż całego boiska na akcję; side — nisko przy linii bocznej naprzeciw akcji, wznosi się do kamery TV;
       corner — z narożnika za linią końcową, łukiem do kamery TV */
    function introCam(pl, u, b, ik) {
      ik = ik || "top";
      const hold = ik === "top" ? 0.14 : 0.06, d = pl.left ? -1 : 1, t0 = pl.t0 != null ? pl.t0 + 0.1 : 0;
      u = Math.max(0, (u - hold) / (1 - hold)); // chwila bez ruchu na początku (przy „top”: telebim z wynikiem w kadrze)
      const e = u * u * u * (u * (u * 6 - 15) + 10), end = camTV(pl, t0, b);
      const bw = P.ballAt(pl, t0), ax = fx(pl, bw[0]), az = fz(pl, bw[2]);
      let sp, sl, py = 1.5;
      if (ik === "base") { sp = new Vector3(47 + d * 60, 27, 25 + 5 * d); sl = new Vector3(ax, 3, az); py = 1.0; }
      else if (ik === "side") { sp = new Vector3(ax - d * 6, 4.6, 57); sl = new Vector3(ax + d * 4, 4.2, Math.min(30, az)); py = 0.7; }
      else if (ik === "corner") { sp = new Vector3(47 + d * 55, 9, 54); sl = new Vector3(ax, 3.5, az); py = 1.2; }
      else { sp = new Vector3(-38, 55, 25); sl = new Vector3(50, 32, 25); if (pl.left) { sp.set(132, 55, 25); sl.set(44, 32, 25); } }
      const pos = new Vector3().lerpVectors(sp, end.pos, e); pos.y = sp.y + (end.pos.y - sp.y) * Math.pow(e, py);
      return {pos, look: new Vector3().lerpVectors(sl, end.look, e)};
    }
    const REP = makeReplay({P, F, fx, fz, simSec, simAt, refPath}); // powtórki: replay.js
    /* kamera „za koszem” (przełącznik): wysoko za tablicą atakowanego kosza, patrzy w głąb boiska za piłką */
    function baseCam(pl, t, b) {
      const bw = new Vector3(fx(pl, b[0]), 0, fz(pl, b[2]));
      return {pos: new Vector3(fx(pl, P.RX + 22), 24, fz(pl, P.RZ) * 0.65 + bw.z * 0.35), look: new Vector3(bw.x, 4, bw.z * 0.8 + fz(pl, P.RZ) * 0.2)};
    }
    function caption(i) { const p = PL[i].p; arena.jumbo.update(p, false); setShotClock(p); }
    const figList = () => [...["pa", "sc", "ds", "dp", "ob", "xa"].map((k) => F[k]), ...XT, ...XO].filter(Boolean);
    const figs = !TEST ? null : () => { const o = {}; o.refs = REFS.map((f) => [f.root.position.x, f.root.position.z, f.yaw, !!f.hand, f.sg3 && +f.sg3.R.toFixed(2), f.sg3 && +f.sg3.L.toFixed(2)]); o.rim = pl0 ? [fx(pl0, P.RX), fz(pl0, P.RZ)] : null; o.arm = []; for (const f of figList()) if (f.hand && f.root.visible) for (const L of ["L", "R"]) { const h = f.hand[L], a = new Vector3(), b = new Vector3(), c = new Vector3(); f.root.updateMatrixWorld(true); h.sh.getWorldPosition(a); h.el.getWorldPosition(b); H.palm(f, L, c); o.arm.push([f.nm, a.toArray(), b.toArray(), c.toArray(), L]); } for (const k of ["pa", "sc", "ds", "dp", "ob", "xa"]) if (F[k] && F[k].root.visible) o[k] = F[k].root.position.toArray().map((v) => +v.toFixed(2));
      o.ball = ball.position.toArray().map((v) => +v.toFixed(2)); o.nm = {S: F.sc && F.sc.nm, P: F.pa && F.pa.nm};
      { const hs = pl0 && pl0.B.find((x) => x.k === "drib" && lastT >= x.a && lastT < x.b); o.drib = hs ? hs.w : null; } // testy: kto kozłuje i którą ręką
      o.hands = {S: F.sc && F.sc.mo && F.sc.mo.hand, P: F.pa && F.pa.mo && F.pa.mo.hand, O: F.ob && F.ob.mo && F.ob.mo.hand};
      if (pl0 && pl0._sim) o.con = [+simCon(pl0._sim, 0, lastT).s.toFixed(2), +simCon(pl0._sim, pl0._sim.nA, lastT).s.toFixed(2)]; /* testy: kontakt obrońcy i strzelca */
      if (F.sc) { o.scS = +F.sc.root.scale.x.toFixed(3); o.hb = handBall(F.sc, new Vector3()).toArray().map((v) => +v.toFixed(2)); o.hn = dbgHN && dbgHN.map((v) => +v.toFixed(2)); dbgHN = null; }
      o.x = [...XT, ...XO].filter((f) => f.root.visible).map((f) => f.root.position.toArray().map((v) => +v.toFixed(2)));
      if (F.sc) { const q = new Quaternion(); F.sc.pelvis.getWorldQuaternion(q); const up = new Vector3(0, 1, 0).applyQuaternion(q), fw = new Vector3(0, 0, 1).applyQuaternion(F.sc.root.quaternion);
        o.lean = +up.dot(fw).toFixed(3); o.fw = fw.toArray().map((v) => +v.toFixed(2)); }
      const hv = new Vector3(); // testy: głowy wszystkich widocznych postaci (pozycja, kierunek twarzy, nazwisko)
      o.hd = figList().filter((f) => f.root.visible).map((f) => {
        f.head.getWorldPosition(hv); const hq = new Quaternion(); f.head.getWorldQuaternion(hq); const fw = new Vector3(0, 0, 1).applyQuaternion(hq);
        return [...hv.toArray().map((v) => +v.toFixed(2)), +fw.x.toFixed(2), +fw.z.toFixed(2), f.nm, +f.root.scale.x.toFixed(3)]; });
      const w3 = (b) => { b.getWorldPosition(hv); return hv.toArray().map((v) => +v.toFixed(2)); }; // testy: stopy, klatka, miednica
      o.lim = figList().filter((f) => f.root.visible).map((f) => [f.nm, w3(f.legs.L.an), w3(f.legs.R.an), w3(f.spine), w3(f.pelvis), w3(f.root), +f.yaw.toFixed(2)]);
      o.ft = figList().filter((f) => f.root.visible).map((f) => [f.nm, ...["L", "R"].flatMap((L) => [[0, -0.22, 0.75], [0, -0.28, 0.45], [0, -0.27, -0.24]].map((q) => +f.legs[L].an.localToWorld(hv.fromArray(q)).y.toFixed(3)))]); // testy: wysokość czubka, podbicia i pięty buta
      o.fp = [...figList(), ...REFS].filter((f) => f.root.visible && f.hand).map((f, i) => [f.nm || "sędzia" + i, ...["L", "R"].map((L) => [[0, -0.28, 0.45], [0, -0.27, -0.24]].map((q) => f.legs[L].an.localToWorld(hv.fromArray(q)).toArray().map((v) => +v.toFixed(3)))), f.root.position.x, f.root.position.z]); // testy: podbicie i pięta (położenie)
      o.hn = figList().filter((f) => f.root.visible).map((f) => [f.nm, w3(f.arms.L.hd), w3(f.arms.R.hd), w3(f.arms.L.el), w3(f.arms.R.el)]); // testy: nadgarstki i łokcie
      o.hw = figList().filter((f) => f.root.visible && f.hand).map((f) => { f.root.updateMatrixWorld(true); return [f.nm, ...["L", "R"].flatMap((L) => { const h = f.hand[L]; palm(f, L, hv); return [+(h.al || 0).toFixed(3), +(h.be || 0).toFixed(3), hv.toArray().map((v) => +v.toFixed(3)), +(h.fc ? h.fc[0] : 0).toFixed(2)]; })]; }); // testy: skręt, zgięcie, dłoń, palce
      return o; };
    // strzelcy, obrońcy i tory biegu od razu, a nie dopiero w pierwszej klatce akcji
    for (const pl of PL) { yield; const p = pl.p; setNum(p.j || "", p.n, p.id); yield; setDef(p.dd); yield; setRole(p, pl); simSec(pl); yield; xPos(pl, pl.t0 != null ? pl.t0 : -0.25); }
    const pin = (nm, v) => { // gra: miejsce na scenie, przy którym nakładka rysuje znak
      if (nm === "ball") return v.copy(ball.position); if (nm === "rim") return pl0 ? v.set(fx(pl0, P.RX), 10, fz(pl0, P.RZ)) : v; const f = nm[0] === "P" ? F.pa : F.sc; if (nm[1] === "f") return v.copy(f.root.position).setY(0.05); return (nm[1] === "h" ? f.head : f.spine).getWorldPosition(v); }; // h głowa, f stopy
    const rotV = (v, a) => P.V(v.x * Math.cos(a) - v.z * Math.sin(a), v.x * Math.sin(a) + v.z * Math.cos(a));
    /* gra, ekran startowy: strzelec w locie do obręczy, kamera powoli okrąża go od strony boiska (u: 0–1) */
    function menuCam(pl, u) {
      if (pl.iso) { const e = rotV(pl.iso.dR, P.lerp(-0.12, 0.60, P.sm(u))), S = pl.S, C = P.add(S, P.mul(e, 13)); return {pos: new Vector3(fx(pl, C.x), 3.4, fz(pl, C.z)), look: new Vector3(fx(pl, S.x), 3.4, fz(pl, S.z)), fov: 52, dof: {f: 13, k: 1, z: 4, r: 8}, kl: 50, hide: 11}; } // rzut z przodu, twarz widać między rękami
      const d = pl.left ? -1 : 1, q = pin("S", new Vector3()), a = P.lerp(-0.30, 0.42, P.sm(u)), R = 14.5, look = new Vector3(fx(pl, P.RX), 8.4, fz(pl, P.RZ)).lerp(q, 0.5); look.y -= 2.5;
      return {pos: new Vector3(q.x - d * R * Math.cos(a), 5.2, q.z + R * Math.sin(a) * d), look, fov: 52, dof: {f: R, k: 1, z: 4, r: 8}, kl: 50, hide: 11};
    }
    /* gra (30.12): bliskie kamery prowadzone za zawodnikiem, dobrane do pionowego ekranu. os: zza pleców przechwytującego na rywala z piłką; out: zza pleców podającego
       na kolegę; run: z przodu, prowadzący biegnie na kamerę; chase: zza jego pleców na biegnącego do kosza i obręcz. Stronę wybiera rachunek zasłonięć */
    const gsm = (tr, t) => { let x = 0, z = 0; for (const e of [-0.2, -0.1, 0, 0.1, 0.2]) { const q = tr.at(t + e); x += q.x / 5; z += q.z / 5; } return P.V(x, z); };
    const GCAM = {
      /* poziom „blok”: zza blokującego na rzucającego w rogu; potem zza pleców w stronę kosza po drugiej stronie, żeby było widać znaki biegu na parkiecie */
      blk: {who: "S", span: (pl) => [pl.tSt - 1.3, pl.tSt + 0.1], list: [[7.6, 10.5, 5.0]], fov: 57,
        at(pl, t, q) { const B = pl.blk, s = gsm(pl.SC, Math.min(t, pl.tSt + 0.1)), o = B.sh.at(-1), u = B.u, n0 = P.prp(u), n = n0.x > 0 ? n0 : P.mul(n0, -1), z = P.sm((t - pl.tSt + 0.55) / 0.5); return {C: [s.x + u.x * q[0] + n.x * q[1], q[2], s.z + u.z * q[0] + n.z * q[1]], L: [P.lerp(s.x, o.x, 0.42 + 0.62 * z), P.lerp(5.0, 7.2, z), P.lerp(s.z, o.z, 0.42 + 0.62 * z)], f: s}; }},
      feed: {who: "P", dyn: 1, span: (pl) => [pl.tP - 0.8, pl.tP], list: [[23, 0, 9.0]], fov: 60, // podanie do biegnącego obok: obaj w kadrze
        at(pl, t, q) { const p = gsm(pl.PA, t), s = gsm(pl.SC, t), m = P.mul(P.add(p, s), 0.5), v = P.nrm(P.sub(P.V(P.RX, P.lerp(P.RZ, m.z, 0.5)), m)), D = P.lerp(14, Math.max(q[0], Math.min(34, (P.len(P.sub(p, s)) / 2 + 2.4) / 0.30)), P.sm((t - pl.dr.M[1].te - 0.2) / 0.45)); return {C: [m.x - v.x * D, 2 + 0.31 * D, m.z - v.z * D], L: [m.x + v.x * 6, 3.6, m.z + v.z * 6], f: p}; }},
      go: {who: "S", span: (pl) => [pl.X.react, pl.blk.run + 0.4], list: [[11.5, 2.6, 7.4], [11.5, -2.6, 7.4], [12.5, 0.8, 8.2]], fov: 57,
        at(pl, t, q) { const B = pl.blk, s = gsm(pl.SC, t), v = P.nrm(P.sub(B.out, B.end)), n = P.prp(v); return {C: [s.x - v.x * q[0] + n.x * q[1], q[2], s.z - v.z * q[0] + n.z * q[1]], L: [s.x + v.x * 7, 2.6, s.z + v.z * 7], f: s}; }},
      os: {who: "S", span: (pl) => [pl.tSt - 1.4, pl.tSt], list: [[7.6, 2.8, 6.4], [7.6, -2.8, 6.4], [6.8, 4.4, 6.0], [6.8, -4.4, 6.0], [9.0, 1.6, 7.6], [9.0, -1.6, 7.6]], fov: 52,
        at(pl, t, q) { const s = gsm(pl.SC, t), o = gsm(pl.OB, t), u = P.nrm(P.sub(s, o)), n = P.prp(u); return {C: [s.x + u.x * q[0] + n.x * q[1], q[2], s.z + u.z * q[0] + n.z * q[1]], L: [P.lerp(s.x, o.x, 0.42), 4.1, P.lerp(s.z, o.z, 0.42)], f: s}; }},
      out: {who: "S", span: (pl) => [pl.tSt, pl.X.tO], list: [[10.2, 3.2, 6.2], [10.2, -3.2, 6.2], [9.0, 5.4, 5.6], [9.0, -5.4, 5.6], [11, 1.6, 7.6], [11, -1.6, 7.6]], fov: 53,
        at(pl, t, q) { const s = gsm(pl.SC, t), p0 = pl.SC.at(pl.X.tThrow), p1 = pl.PA.at(pl.X.tO), u = P.nrm(P.sub(p0, p1)), n = P.prp(u), p = gsm(pl.PA, t); return {C: [s.x + u.x * q[0] + n.x * q[1], q[2], s.z + u.z * q[0] + n.z * q[1]], L: [P.lerp(s.x, p.x, 0.27), 4.2, P.lerp(s.z, p.z, 0.27)], f: s}; }},
      run: {who: "P", span: (pl) => [pl.X.tO + 0.1, P.lerp(pl.X.tO, pl.tP, 0.5)], list: [[9.6, 4.6, 3.6], [9.6, -4.6, 3.6], [8.2, 7.4, 3.8], [8.2, -7.4, 3.8], [10.8, 1.6, 4.2], [3.4, 11.0, 3.6], [3.4, -11.0, 3.6], [5.6, 9.6, 6.6], [5.6, -9.6, 6.6]], fov: 53,
        at(pl, t, q) { const p = gsm(pl.PA, t), v = P.nrm(P.sub(pl.PA.at(pl.tP - 0.2), pl.PA.at(pl.X.tO + 0.2))), n = P.prp(v); return {C: [p.x + v.x * q[0] + n.x * q[1], q[2], p.z + v.z * q[0] + n.z * q[1]], L: [p.x + v.x * 0.9, 3.7, p.z + v.z * 0.9], f: p, ball: 0.34}; }},
      drb: {who: "P", dyn: 1, span: (pl) => [pl.tH + 0.05, pl.dr.M[1].te + 0.3], list: [[11.8, 3.0, 7.3]], fov: 55, // zwody: zza pleców prowadzącego, od strony, z której stoi rywal, więc widać obu; kamera idzie za nim w bok tylko częściowo, więc zwód widać
        at(pl, t, q) { const dr = pl.dr, p = dr.cam.at(t), v = dr.cv.at(t), n = P.prp(v), [m1, m2] = dr.M, l = -P.lerp(m1.s, m2.s, P.sm((t - m1.te - 0.12) / (m2.te - m1.te - 0.30))) * q[1] * (1 - 1.8 * P.sm((t - m2.te - 0.02) / 0.42)) * (m1.s === m2.s ? 1 - 1.7 * P.sm((t - m1.te - 0.04) / 0.32) * (1 - P.sm((t - m1.te - 0.52) / 0.30)) : 1); return {C: [p.x - v.x * q[0] + n.x * l, q[2], p.z - v.z * q[0] + n.z * l], L: [p.x + v.x * 5.0 - n.x * l * 0.22, 3.5, p.z + v.z * 5.0 - n.z * l * 0.22], f: p}; }},
      chase: {who: "P", span: (pl) => [P.lerp(pl.X.tO, pl.tP, 0.5), pl.tP], list: [[13.5, 3.2, 7.4], [13.5, 0, 7.8], [13.5, -3.2, 7.4], [15.5, 4.6, 8.2], [15.5, -4.6, 8.2], [14.5, 1.6, 9.6], [14.5, -1.6, 9.6]], fov: 66, // szeroko, żeby w kadrze była cała obręcz, do której idzie alley-oop
        at(pl, t, q) { const p = gsm(pl.PA, t), s = gsm(pl.SC, t), v = P.nrm(P.sub(P.V(P.RX, P.RZ), p)), n = P.prp(v), C = P.V(p.x - v.x * q[0] + n.x * q[1], p.z - v.z * q[0] + n.z * q[1]);
          const an = (z) => Math.atan2(z.z - C.z, z.x - C.x), A = [an(p), an(s), an(P.V(P.RX, P.RZ))], m = Math.max(A[0] - 0.13, Math.min(A[0] + 0.13, (Math.min(...A) + Math.max(...A)) / 2)); return {C: [C.x, q[2], C.z], L: [C.x + 20 * Math.cos(m), 5.2, C.z + 20 * Math.sin(m)], f: p}; }},
    };
    /* poziom „trójka”: lob zbiórka i wyjście za łuk jednym ujęciem (kamera na obwodzie, zawodnik biegnie na nią), potem zwody zza pleców, rzut zza pleców na kosz, siatka, radość */
    Object.assign(GCAM, {
      reb: {who: "S", dyn: 1, span: (pl) => [-1.2, pl.iso.tc], list: [[13.6, 0.8, 6.6]], fov: 56, // po złapaniu odjeżdża w tył i w górę, żeby było widać parkiet, na którym leżą znaki biegu; zawodnik biegnie prosto na nią
        at(pl, t, q) { const I = pl.iso, h = gsm(pl.SC, Math.min(t, I.tc - 0.25)), w = P.sm((t + 0.26) / 0.38), z = P.sm((t - 0.55) / 0.95), n = P.prp(I.O1), d = q[0] + 7.4 * w + 1.6 * z, C = P.V(I.RB.x + I.O1.x * d + n.x * q[1], I.RB.z + I.O1.z * d + n.z * q[1]), R0 = P.V(P.RX, P.RZ), u = P.lerp(0.30, 0.12, w);
          return {C: [C.x, q[2] + 3.6 * w - 3.4 * z, C.z], L: [P.lerp(h.x, R0.x, u), P.lerp(7.1, 3.1, w) + 1.0 * z, P.lerp(h.z, R0.z, u)], f: h}; }},
      iso: {who: "S", dyn: 1, span: (pl) => [pl.iso.tc, pl.iso.one], list: [[11.6, 2.8, 7.0]], fov: 55,
        at(pl, t, q) { const dr = pl.dr, p = dr.cam.at(t), v = dr.cv.at(t), n = P.prp(v), [m1, m2] = dr.M, l = -P.lerp(m1.s, m2.s, P.sm((t - m1.te - 0.12) / (m2.te - m1.te - 0.30))) * q[1] * (1 - 1.4 * P.sm((t - m2.te - 0.02) / 0.42)); return {C: [p.x - v.x * q[0] + n.x * l, q[2], p.z - v.z * q[0] + n.z * l], L: [p.x + v.x * 5.0 - n.x * l * 0.22, 3.7, p.z + v.z * 5.0 - n.z * l * 0.22], f: p}; }},
      shot: {who: "S", dyn: 1, span: (pl) => [pl.iso.one - 0.1, pl.tR + 0.4], list: [[11.0, 2.2, 5.6], [11.0, -2.2, 5.6], [11.4, 3.5, 6.0], [11.4, -3.5, 6.0]], fov: 53,
        at(pl, t, q) { const I = pl.iso, d = I.dR, n = P.prp(d), h_ = gsm(pl.SC, t), w_ = pl.fk && pl.nb ? 1 : P.sm((t - I.one) / 0.5), S = P.V(P.lerp(h_.x, pl.S.x, w_), P.lerp(h_.z, pl.S.z, w_)), k = P.sm((t - pl.tR) / 1.1), up = P.sm((t - pl.tR + 0.34) / 0.30), a = q[0] - 1.1 * k; return {C: [S.x - d.x * a + n.x * q[1], q[2] + 0.4 * k, S.z - d.z * a + n.z * q[1]], L: [P.lerp(S.x, P.RX, 0.42), P.lerp(5.9, 7.7, up), P.lerp(S.z, P.RZ, 0.42)], f: S}; }},
      net: {who: "S", dyn: 1, span: (pl) => [pl.tR + 0.8, pl.ev.make + 0.5], list: [[-6.8, 7.2, 4.2]], fov: 54, rim: 1,
        at(pl, t, q) { return {C: [P.RX + q[0], q[1], P.RZ - q[2] * pl.iso.zs], L: [P.RX, 10.25, P.RZ], f: P.V(P.RX, P.RZ)}; }},
      cel: {who: "S", dyn: 1, span: (pl) => [pl.tR, pl.ev.make + 1.6], list: [[8.6, 0.50, 4.6], [8.6, -0.50, 4.6]], fov: 48,
        at(pl, t, q) { const e = rotV(pl.iso.dR, q[1] + 0.05 * (t - pl.ev.make)), S = pl.S; return {C: [S.x + e.x * q[0], q[2], S.z + e.z * q[0]], L: [S.x, 4.7, S.z], f: S}; }},
    });
    /* kto zasłania bohatera przez większą część ujęcia, na to ujęcie znika (inaczej goniący obrońca stałby między kamerą a piłką) */
    function blockers(src, S_, q, a, e, tr, tr2, dr) { // dr: plan ze zwodami, w nim dwaj rywale na drodze biegną inaczej (liczeni osobno, w każdej rundzie)
      const Z = simSec(src), L = dr ? [[F.dp, (x) => (x > dr.D[1].ta ? dr.D[1].at(x) : simAt(Z, 1, x))], [F.ob, (x) => dr.D[0].at(x)]] : [[F.ds, (x) => simAt(Z, 0, x)], ...(opts.game ? [] : [[F.dp, (x) => simAt(Z, 1, x)]]), ...XT.map((f, k) => [f, (x) => simAt(Z, 2 + k, x)]), ...XO.map((f, j) => [f, (x) => simAt(Z, 2 + Z.nT + j, x)]), ...(src.OB && !opts.game ? [[F.ob, (x) => src.OB.at(x)]] : [])], o = [];
      for (const [f, at] of L) { let n = 0; for (let i = 0; i <= 14; i++) { const x = a + (e - a) * i / 14, p = at(x), g = S_.at(src, x, q); if (!p) continue; let hit = false;
        for (const T of [tr, tr2]) { if (!T) continue; const h = T.at(x), dx = h.x - g.C[0], dz = h.z - g.C[2], L2 = dx * dx + dz * dz, u = ((p.x - g.C[0]) * dx + (p.z - g.C[2]) * dz) / L2; if (u > 0.02 && u < 0.94 && Math.hypot(g.C[0] + dx * u - p.x, g.C[2] + dz * u - p.z) < 1.5) hit = true; } n += hit; } if (n >= 2) o.push(f); }
      return o;
    }
    /* zwody: kto choć przez chwilę byłby w kadrze bliżej niż prowadzący (biegnący z tyłu mijają kamerę), znika na całe ujęcie; zostają prowadzący, dwaj rywale na drodze i biegnący do kosza */
    function crowders(pl, S_, q, own) { // own: obrońca jest bohaterem ujęcia, zostaje
      const Z = simSec(pl), [a, e] = S_.span(pl), L = [...(own ? [] : [[F.ds, (x) => simAt(Z, 0, x)]]), ...XT.map((f, k) => [f, (x) => simAt(Z, 2 + k, x)]), ...XO.map((f, j) => [f, (x) => simAt(Z, 2 + Z.nT + j, x)])], o = [];
      for (const [f, at] of L) for (let x = a; x < e + 0.4; x += 0.05) { const p = at(x); if (!p) continue; const g = S_.at(pl, x, q), dx = g.L[0] - g.C[0], dz = g.L[2] - g.C[2], h = Math.hypot(dx, dz), X = p.x - g.C[0], Y = p.z - g.C[2], z = (X * dx + Y * dz) / h, l = Math.abs(X * dz - Y * dx) / h; if (z > -1 && z < (own || 13.5) && l < 0.30 * Math.max(0, z) + 1.5) { o.push(f); break; } }
      return o;
    }
    /* kto stoi tuż za brzegiem nieruchomego kadru (w obrazie byłaby sama jego ręka), znika na to ujęcie */
    function edgers(pl, S_, q, t) {
      const Z = simSec(pl), g = S_.at(pl, t, q), dx = g.L[0] - g.C[0], dz = g.L[2] - g.C[2], h = Math.hypot(dx, dz), w = Math.tan(S_.fov * Math.PI / 360) * camera.aspect, o = [];
      for (const [f, k] of [...XT.map((f, j) => [f, 2 + j]), ...XO.map((f, j) => [f, 2 + Z.nT + j])]) { const p = simAt(Z, k, t); if (!p) continue; const X = p.x - g.C[0], Y = p.z - g.C[2], z = (X * dx + Y * dz) / h, l = Math.abs(X * dz - Y * dx) / h; if (z > 0 && z < 34 && l > w * z - 0.5 && l < w * z + 3.6) o.push(f); }
      return o;
    }
    /* kamery poziomu „trójka”: ustawienie wybrane raz na rundę (najmniej zasłonięte), kto wszedłby między obiektyw a bohatera, znika na to ujęcie */
    function isoCam(pl, t, k) {
      const S_ = GCAM[k], dr = pl.dr, gc = dr.gc || (dr.gc = {}); let q = gc[k];
      if (!q) { q = S_.list[0]; if (S_.list.length > 1) { const [a, e] = S_.span(pl); let bc = 1e9; S_.list.forEach((l, i) => { let c = 0; for (let j = 0; j < 6; j++) { const x = a + (e - a) * j / 5, g = S_.at(pl, x, l), h = pl.SC.at(x); c += REP.occ(pl, x, "S", {x: g.C[0], y: g.C[1], z: g.C[2]}, [[{x: h.x, y: 5.6, z: h.z}, 1.2], [{x: h.x, y: 3.6, z: h.z}, 1], ...(k === "shot" ? [[{x: P.RX, y: 10, z: P.RZ}, 1.6]] : [])]); } c = c / 6 + i * 0.05; if (c < bc) { bc = c; q = l; } }); }
        gc[k] = q; gc[k + "_"] = k === "net" ? [] : crowders(pl, S_, q, k === "reb" ? 11.5 : k === "iso" ? 10.5 : 8.5); if (k === "shot" || k === "cel") gc[k + "_"].push(...edgers(pl, S_, q, k === "shot" ? pl.tR - 0.2 : pl.ev.make + 0.6)); }
      const g = S_.at(pl, t, q), W = (a) => new Vector3(fx(pl, a[0]), a[1], fz(pl, a[2])), pos = W(g.C), look = W(g.L); let f = pos.distanceTo(new Vector3(fx(pl, g.f.x), S_.rim ? 10 : 4, fz(pl, g.f.z))), z = 13;
      if (k === "shot" && t > pl.tR) { const c = g.C, b = ball.position, h = Math.hypot(g.L[0] - c[0], g.L[2] - c[2]), el = Math.atan2(b.y - c[1], Math.hypot((pl.left ? 94 - b.x : b.x) - c[0], (pl.left ? 50 - b.z : b.z) - c[2])), e0 = Math.atan2(g.L[1] - c[1], h), w = P.sm((t - pl.tR) / 0.35); look.y = c[1] + h * Math.tan(P.lerp(e0, Math.max(e0, Math.min(0.42, el - 0.24)), w)); f = P.lerp(f, pos.distanceTo(W([P.RX, 9.6, P.RZ])), P.sm((t - pl.tR - 0.1) / 0.7)); z = 12; } // lot piłki zostaje w kadrze, ostrość przechodzi na kosz
      if (S_.rim) { const m = pl.hit, b = ball.position.clone().sub(look), n = Math.min(3.6, b.length()); if (m && t > m) { const h = Math.min(1, 1.9 / Math.max(0.01, Math.hypot(b.x, b.z))); b.set(b.x * h, Math.max(-1.2, Math.min(2.8, b.y)), b.z * h); look.addScaledVector(b, P.lerp(0.24, 0.80, P.sm((t - m - 0.02) / 0.34))); } else look.addScaledVector(b.setLength(Math.max(0.01, n)), m ? 0.24 : 0.24 * (1 - P.sm((t - pl.ev.make - 0.1) / 0.3))); z = m ? 6 : 3.4; } // po pudle kamera odprowadza odbitą piłkę, ale obręcz zostaje w kadrze
      return {pos, look, fov: S_.fov, kl: k === "reb" ? 6.5 : k === "iso" ? 9 : k === "net" ? (pl.hit && t > pl.hit ? 15 : 9) : 8, dof: {f, k: k === "net" || k === "cel" ? 1 : 0.95, z, r: k === "net" ? 8 : 5}, hide: k === "reb" ? 3.2 : 4.4, block: k === "shot" && dr.D[1].q === "p" || k === "cel" ? gc[k + "_"].concat(F.ds) : gc[k + "_"]}; // po idealnym zwodzie obrońca został z boku, tuż za brzegiem kadru: sama ręka na skraju wyglądałaby źle
    }
    /* miniony rywal, gdy raz wyjdzie z kadru z boku, już do niego nie wraca (inaczej wbiegałby tuż przed obiektyw) */
    function beaten(pl, t, C, L, ch) {
      const dx = L.x - C.x, dz = L.z - C.z, h = Math.hypot(dx, dz), o = [], gone = pl.dr.gone || (pl.dr.gone = [0, 0]); if (ch && pl.dr.cut) gone[1] = 1; // po cięciu stałby między kamerą a podającym
      pl.dr.D.forEach((d, i) => { if (t < d.te + 0.2 || pl.fk) return; const f = i ? F.dp : F.ob, X = f.root.position.x - C.x, Y = f.root.position.z - C.z, z = (X * dx + Y * dz) / h, l = Math.abs(X * dz - Y * dx) / h; if (z < 11 && l > 0.27 * Math.max(0, z) + 1.0 || t > d.te + 0.62) gone[i] = 1; if (gone[i]) o.push(f); }); return o;
    }
    const heroBehind = (pl, t, g) => { const p = pl.SC.at(t), dx = g.L[0] - g.C[0], dz = g.L[2] - g.C[2], h = Math.hypot(dx, dz), X = p.x - g.C[0], Y = p.z - g.C[2], z = (X * dx + Y * dz) / h, l = Math.abs(X * dz - Y * dx) / h; if (z > 14) pl.dr.hs2 = true; return !pl.dr.hs2 && l < 0.30 * Math.max(0, z) + 2.2; }; // biegnący do kosza startuje zza kamery: pokazuje się dopiero, gdy wbiega w kadr z boku
    function gameCam(pl, t, k, pl0_) {
      if (pl.iso) return isoCam(pl, t, k); const S_ = GCAM[k], dr = pl.dr, dyn = S_.dyn || dr && k === "chase", src = dyn ? pl : pl0_ || pl, gc = dyn ? dr.gc || (dr.gc = {}) : src._gc || (src._gc = {}), list = k === "chase" && dr ? [[13.8, -3.6 * dr.sF, 7.5]] : S_.list; let q = gc[k]; // podanie nad obręcz: kamera z drugiej strony niż biegnący do kosza, więc obaj mieszczą się w kadrze
      if (!q) { const [a, e] = S_.span(src), tr = P2.trk(src, S_.who); let bc = 1e9; // raz na akcję: najmniej zasłonięte ustawienie; wyższa kolejność na liście = większe upodobanie
        list.forEach((l, i) => { let c = 0, n = 0; for (let x = a; x <= e + 1e-6; x += (e - a) / 9) { const g = S_.at(src, x, l), h = tr.at(x); c += REP.occ(src, x, S_.who, {x: g.C[0], y: g.C[1], z: g.C[2]}, [[{x: h.x, y: 6, z: h.z}, 1.2], [{x: h.x, y: 4.2, z: h.z}, 1], [{x: h.x, y: 2.2, z: h.z}, 0.4]]); n++; } c = c / n + i * 0.03; if (TEST) (src._ga = src._ga || {})[k + i] = +c.toFixed(2); if (c < bc) { bc = c; q = l; } }); gc[k] = q; gc[k + "_"] = blockers(src, S_, q, a, e, tr, S_.who === "P" && k === "chase" ? src.SC : null); }
      if (k === "drb" && !dr.hs) dr.hs = crowders(pl, S_, q); if (dr && !(dr.bl || (dr.bl = {}))[k]) { const [a, e] = S_.span(pl); dr.bl[k] = k === "drb" ? [] : k === "chase" && dr.hs ? dr.hs.slice() : blockers(pl, S_, q, a, e, P2.trk(pl, S_.who), k === "chase" ? pl.SC : null, dr); }
      const g = S_.at(pl, t, q), W = (a) => new Vector3(fx(pl, a[0]), a[1], fz(pl, a[2])), pos = W(g.C), f = pos.distanceTo(new Vector3(fx(pl, g.f.x), 4, fz(pl, g.f.z)));
      const look = W(g.L); if (g.ball) { look.x += (ball.position.x - look.x) * g.ball; look.z += (ball.position.z - look.z) * g.ball; } // kozłowana piłka zostaje w kadrze
      return {pos, look, fov: S_.fov, kl: dr && k === "chase" ? P.lerp(4.5, 11, P.sm((t - dr.M[1].te - 0.35) / 0.5)) : 11, dof: {f, k: 0.95, z: k === "chase" ? 26 : 13, r: 5}, hide: k === "drb" ? 5.2 : 3.6, block: k === "blk" ? figList().filter((f) => f !== F.sc && f !== F.ob && f !== F.pa) : k === "go" ? dr.go || (dr.go = figList().filter((f) => f === F.ob || f !== F.sc && Math.hypot(f.root.position.x - F.sc.root.position.x, f.root.position.z - F.sc.root.position.z) < 15)) : k === "feed" ? [F.ob, F.dp, F.ds, ...XT, ...XO] : k === "drb" ? dr.hs.concat(heroBehind(pl, t, g) ? [F.sc] : [], beaten(pl, t, pos, look)) : dr && k === "chase" ? gc[k + "_"].concat(dr.bl[k], beaten(pl, t, pos, look, 1)) : dr ? gc[k + "_"].concat(dr.bl[k]) : gc[k + "_"]};
    }
    return {D, scene, arena, refl, PL, pose, camTV, introCam, REP, baseCam, caption, figs, figList, refs: REFS, pin, menuCam, gameCam, hero: () => F.sc, foes: () => [F.ds, F.dp, F.ob].filter(Boolean)};
  }
  /* — wspólne: rozmiar, kolejka ujęć (wstęp hali, akcja, powtórka), pętla, sterowanie — */
  function sizeRefl(w) {
    const r = wrap.getBoundingClientRect(), pr = renderer.getPixelRatio();
    const rw = Math.max(64, Math.round(Math.max(10, r.width) * pr * RS)), rh = Math.max(64, Math.round(Math.max(10, r.height) * pr * RS));
    w.refl.getRenderTarget().setSize(rw, rh); REFL.texel.value.set(1 / rw, 1 / rh);
  }
  let baseFov = 42;
  function size() {
    const r = wrap.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 10 || h < 10) return; // sekcja zamknięta (wczesne ładowanie): rozmiar ustawi ResizeObserver po otwarciu
    renderer.setSize(w, h, false); camera.aspect = w / h; baseFov = w / h < 0.7 ? 50 : 42; camera.fov = baseFov; camera.updateProjectionMatrix();
    if (post) { const pr = renderer.getPixelRatio(); post.setSize(w * pr, h * pr); }
    for (const x of WS) if (x) sizeRefl(x);
  }
  // kolejność: akcje nocy (rolka) — każda akcja: wstęp nowej hali, akcja na żywo, powtórka z innego ujęcia w zwolnionym tempie;
  // dawny tryb (asysty jednego meczu): przelot na początku, potem akcje po kolei
  const INTRO_R = 3.0, RSPD = 0.42, IK = ["base", "cut", "side", "corner"]; // pierwsza akcja: przelot spod dachu, dalej różne ujęcia (albo od razu akcja)
  const ORDER = REEL ? D0.order : GAMES[0].plays.map((_, i) => [0, i]);
  const SEG = [];
  ORDER.forEach(([g, i], k) => {
    const pg = k ? ORDER[k - 1][0] : -1;
    const ik = REEL ? (k === 0 ? "top" : IK[(k - 1) % IK.length]) : "top";
    if ((REEL ? (g !== pg || k === 0) && !RM : k === 0 && opts.intro !== false && !RM) && ik !== "cut") SEG.push({k: "intro", g, i, r: k, ik, dur: !REEL ? INTRO : (ik === "top" ? INTRO_R : 2.4)});
    SEG.push({k: "live", g, i, r: k});
    if (REEL) SEG.push({k: "replay", g, i, r: k});
  });
  let CAM = opts.camera === "tv" || opts.camera === "base" ? opts.camera : "auto", si = 0, st = 0, dbg = null, solo = null, job = null, lastR = -1, curClk = null, dbgHN = null;
  const segPl = (s) => world(s.g).PL[s.i];
  const plT0 = (s) => { const t0 = segPl(s).t0; return t0 != null ? t0 : -0.25; };
  const segT0 = (s) => s.k === "replay" ? segPl(s).tR - 1.15 : (s.k === "live" ? plT0(s) - (si > 0 && SEG[si - 1].k === "intro" && SEG[si - 1].i === s.i ? 0.1 : 0) : plT0(s) - 0.1);
  const rsh = (s) => world(s.g).REP.shots(segPl(s), s.r); // ujęcia powtórki
  const segEnd = (s) => s.k === "intro" ? s.dur : (s.k === "replay" ? world(s.g).REP.dur(rsh(s)) : (segPl(s).dur + HOLD - segT0(s)) / SPD);
  const segTime = (s) => s.k === "intro" ? Math.max(plT0(s) - P2.LEAD + 0.15, plT0(s) - 0.1 - (s.dur - st)) : s.k === "replay" ? world(s.g).REP.at(rsh(s), st) : segT0(s) + st * SPD;
  const skip = (s) => s.k === "replay" && CAM !== "auto";
  function enter(n) {
    const prev = SEG[si]; si = (n + SEG.length) % SEG.length; st = 0;
    let s = SEG[si]; let guard = 0;
    while (skip(s) && guard++ < SEG.length) { si = (si + 1) % SEG.length; s = SEG[si]; }
    const w = world(s.g);
    if (!(s.k === "live" && prev && prev.k === "intro" && prev.i === s.i && prev.g === s.g)) camState.init = false;
    if (REEL && s.r !== lastR) { lastR = s.r; // nowa akcja: zwolnij hale poza bieżącą i następną, następną zbuduj w wolnej chwili
      const cur = ORDER[s.r][0], nxt = ORDER[(s.r + 1) % ORDER.length][0];
      for (let g = 0; g < WS.length; g++) if (WS[g] && g !== cur && g !== nxt) dropWorld(g);
      job = prep(nxt, SEG.find((q) => q.k === "replay" && q.r === s.r)); // reszta dzieje się w step(), po jednym kroku na klatkę
    }
    w.caption(s.i);
    onCap({i: s.r, n: ORDER.length, p: w.PL[s.i].p, D: w.D, k: s.k});
    onSeg({k: s.k, r: s.r, n: ORDER.length, p: w.PL[s.i].p, D: w.D, after: !!(prev && prev.k === "intro" && prev.r === s.r)});
  }
  function frameAt(s, t, dt, gm) { // gm: gra (krok czasu akcji, widok, kąt, wstrząs) z pętli strony
    const rs = s.k === "replay" ? rsh(s) : null; let ri = 0; if (rs) { ri = rs.findIndex((q) => t < q.b - 1e-6); if (ri < 0) ri = rs.length - 1; if (s.ri !== ri) { s.ri = ri; camState.init = false; } } // nowe ujęcie powtórki: cięcie
    curDt = gm ? Math.max(1e-4, Math.min(0.1, gm.sdt)) : dt == null ? 1 / 30 : Math.max(0.001, Math.min(0.1, dt)) * (rs ? rs[ri].vf(t) : SPD); frameNo++; // krok w czasie akcji: w zwolnionej powtórce nogi, ręce i kozioł też zwalniają
    const w = world(s.g), pl = w.PL[s.i], tq = s.k === "intro" ? -99 : (pl.t0 != null ? pl.t0 : -0.25) - 0.1, b = w.pose(pl, Math.max(tq, t));
    let c;
    if (dbg) c = {pos: new Vector3(...dbg[0]), look: new Vector3(...dbg[1])};
    else if (gm && gm.view === "menu") c = w.menuCam(pl, gm.u);
    else if (gm && gm.view !== "rim" && gm.view !== "live") c = w.gameCam(pl, t, gm.view, GPL);
    else if (gm && gm.view === "rim") { const L = w.REP.shots(GPL || pl, gm.r == null ? 2 : gm.r), sh = L[L.length - 1]; c = w.REP.cam(pl, t, b, sh, 2); c.kl = 7; if (pl.blk) { c.hide = 7; if (pl.ev.make < 900 && t > pl.ev.make) c.block = w.foes(); } }
    else if (s.k === "intro") c = w.introCam(pl, Math.min(1, st / s.dur), b, s.ik);
    else if (rs) c = w.REP.cam(pl, t, b, rs[ri], s.r);
    else if (CAM === "base") c = w.baseCam(pl, Math.max(tq, t), b);
    else c = w.camTV(pl, Math.max(tq, t), b);
    if (dbg || s.k === "intro") dt = null;
    const made = t > pl.ev.make;
    if (pl.p.bz && s.k !== "intro") { // rzut z syreną: zegar biegnie do zera (w chwili wypuszczenia piłki czas z ESPN), przy zerze czerwone światło tablicy
      const ck = Math.max(0, pl.p.s + (pl.tR - t)), q = Object.assign({}, pl.p, {s: Math.round(ck * 10) / 10});
      w.arena.jumbo.update(q, made); setShotClock(q); curClk = q.s;
      for (const bk of w.arena.baskets) bk.led.visible = ck <= 0;
    } else { w.arena.jumbo.update(null, made); curClk = null; for (const bk of w.arena.baskets) bk.led.visible = false; if (pl.clk) setShotClock({s: Math.round(pl.clk(t) * 10) / 10 + 1e-6}); } // gra: zegar nad tablicą biegnie od pudła do trafienia (chwile z ESPN)
    if (made !== scoreSt.made || s.r !== scoreSt.i) { scoreSt.made = made; scoreSt.i = s.r; if (opts.onScore) opts.onScore({i: s.r, p: pl.p, made, side: w.D.side, D: w.D}); }
    const cut = !camState.init || dt == null; if (cut) { camState.pos.copy(c.pos); camState.look.copy(c.look); camState.init = true; }
    else { const k = 1 - Math.exp(-dt * (c.kl || 2.6)); camState.pos.lerp(c.pos, k); camState.look.lerp(c.look, k); }
    if (gm) c.fov = (c.fov || baseFov) + (gm.fov || 0);
    if ((rs || gm && gm.view === "rim") && c.safe && c.who) { // bohater powtórki nie wychodzi z kadru, gdy nagle ruszy w bok: głowa i tułów najdalej w c.safe szerokości od środka
      const hw = Math.tan((c.fov || baseFov) * Math.PI / 360) * camera.aspect, L = camState.look, C = camState.pos; let dx = L.x - C.x, dz = L.z - C.z; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n; let lo = 0, hi = 0;
      for (const b of [c.who.head, c.who.pelvis]) { b.getWorldPosition(SAFE); const X = SAFE.x - C.x, Z = SAFE.z - C.z, z = X * dx + Z * dz, x = -X * dz + Z * dx, m = c.safe * hw * z; if (z > 1) { lo = Math.min(lo, (x + m) / z); hi = Math.max(hi, (x - m) / z); } }
      const e = (hi + lo) * n; if (e) { L.x -= dz * e; L.z += dx * e; }
    }
    camera.position.copy(camState.pos); camera.lookAt(camState.look); if (gm && gm.shake) { camera.translateX(gm.shake[0]); camera.translateY(gm.shake[1]); } const dof = camState.dof || (camState.dof = {f: 30, k: 0, z: 13, r: 3.5}), dt_ = c.dof || {f: c.pos.distanceTo(c.look), k: s.k === "intro" ? 0 : 0.9, z: 22, r: 3.5}, dk = cut ? 1 : 1 - Math.exp(-dt * 5), fv = c.fov || baseFov; for (const q of ["f", "k", "z", "r"]) dof[q] += (dt_[q] - dof[q]) * dk; /* nieostrość: w transmisji lekka, w powtórkach wyraźna, po wstępie narasta płynnie */ if (Math.abs(camera.fov - fv) > 0.01) { camera.fov = fv; camera.updateProjectionMatrix(); } camState.rig = camState.rig == null || cut ? (c.rig || 0) : camState.rig + ((c.rig || 0) - camState.rig) * (1 - Math.exp(-dt * 4)); setRig(camState.rig, w.D.hc);
    // sędzia tuż przed obiektywem niskiej kamery znika na tę chwilę, bo zasłaniałby akcję (stoi przy linii, skąd kamera często patrzy)
    for (const f of w.refs) { const d = Math.hypot(f.root.position.x - camera.position.x, f.root.position.z - camera.position.z); f.hid = !dbg && camera.position.y < 16 && d < (f.hid ? 15 : 12); f.root.visible = !f.hid; }
    REFL.tex.value = w.refl.getRenderTarget().texture; REFL.mat.value = w.refl.material.uniforms.textureMatrix.value;
    tickArena(w.arena, clock);
    // kibice: wstają po koszu (mocniej przy wsadzie, alley-oopie, w końcówce); cieszą się kibice drużyny, która trafiła
    const dm = t - pl.ev.make;
    CROWD.time.value = clock; CROWD.home.value = w.D.side === "h" ? 1 : 0;
    CROWD.cheer.value = dm > 0 ? Math.min(1, 0.35 + pl.I) * P.sm(dm / 0.25) * (1 - P.sm((dm - 1.3) / 0.9)) : 0;
    const hid = []; // testy: zbliżenie jednej postaci (pozostałe chwilowo ukryte)
    if ((rs || gm) && !dbg) for (const f of w.figList()) if (f !== c.who && f.root.visible && !(gm && f === w.hero() && !(c.block && c.block.includes(f))) && (c.block && c.block.includes(f) || Math.hypot(f.root.position.x - camera.position.x, f.root.position.z - camera.position.z) < (c.hide || 2.6) && camera.position.y < 8.5)) { f.root.visible = false; hid.push(f); } // nikt nie stoi w obiektywie
    if (solo != null) for (const f of w.figList()) if (f.root.visible && f.nm !== solo) { f.root.visible = false; hid.push(f); }
    if (gm) { // gra: kto jest poza kadrem (razem z cieniem i odbiciem), nie jest rysowany
      camera.updateMatrixWorld(); gFr.setFromProjectionMatrix(gM4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const f of [...w.figList(), ...w.refs]) if (f.root.visible && (gSp.center.copy(f.root.position).setY(f.root.position.y + 3.2), gSp.radius = 6.4, !gFr.intersectsSphere(gSp))) { f.root.visible = false; hid.push(f); } }
    if (gm) { // gra: cień i odbicie liczone na zmianę, co drugą klatkę (więcej klatek na sekundę); w zwolnieniu różnicy nie widać
      const n = gm.cut ? 0 : ++gN, full = gm.cut; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = full || n % 2 === 0; w.refl.visible = qLvl >= 1 && (full || n % 2 === 1); }
    if (post) { post.render(w.scene, camera, dof); if (!post.imageOk) { post.dispose(); post = null; noPost = true; } } if (!post) renderer.render(w.scene, camera);
    camState.hid = hid.map((f) => f.nm); for (const f of hid) f.root.visible = true;
  }
  function step(ts) { try { step1(ts); } catch (e) { if (!opts.onError) throw e; vis = false; opts.onError(e); } } // błąd w trakcie: strona przechodzi na silnik zapasowy
  /* — gra (30.12): jedna akcja; zegar, widok i rozgałęzienia prowadzi strona (gra-src/gra.js), silnik tylko rysuje — */
  const gFr = new Frustum(), gM4 = new Matrix4(), gSp = new Sphere();
  const infoOf = (pl) => { const X = pl.X || {}, I = pl.iso; return I ? {t0: pl.t0, mk: pl.ev.make, tR: pl.tR, p: pl.p, iso: 1, te: I.te, cut: I.tc, hit: I.hit, out: [I.RB.x + I.O1.x * 7.6, I.RB.z + I.O1.z * 7.6]} : {t0: pl.t0, tPass: X.tPass, tSt: pl.tSt, tThrow: X.tThrow, tO: X.tO, tP: pl.tP, tC: pl.tC, tJ: pl.J.length ? pl.J[0].a : pl.tC, tR: pl.tR, mk: pl.ev.make, p: pl.p, run: pl.blk && pl.blk.run, out: pl.blk && [pl.blk.out.x, pl.blk.out.z]}; };
  const floorOf = (g) => FT[g] && FT[g].image || !opts.floors ? Promise.resolve() : new Promise((ok, no) => new TextureLoader().load(opts.floors[g], (t) => { FT[g] = t; ok(); }, undefined, no)); // parkiet następnej hali wczytany dopiero przy wyborze poziomu
  let gFn = null, gAfter = null, gN = 0, GPL = null, gLast = null; const gF = {n: 0, t: 0, lo: 1e9, win: [], all: 0, cnt: 0, adj: [0, 0], cap: false};
  function gameStep(ts) {
    raf = 0; const rdt = (ts - last) / 1000, dt = Math.max(0, Math.min(0.1, rdt)); last = ts; clock += dt;
    if (rdt > 0 && rdt < 0.5) { gF.all += rdt; gF.cnt++; gF.win.push(rdt); gF.t += rdt; if (gF.t >= 1) { const f = gF.win.length / gF.t; gF.lo = Math.min(gF.lo, f); gF.win = []; gF.t = 0; }
      if (opts.quality == null) { gF.adj[0]++; gF.adj[1] += rdt; if (gF.adj[0] >= 60) { const a = gF.adj[1] / gF.adj[0]; gF.adj = [0, 0]; if (a > 0.0192 && qLvl === 2 && fine < 2 && !gF.cap) { fine++; applyQuality(); size(); } else if (a > 0.0262 && qLvl > 0 && !(qLvl === 2 && fine < 2) && !gF.cap) {
          if (qLvl === 1 && a > 0.0322 && a < 0.0348) { gF.cap = true; qLvl = 2; fine = 1; } else qLvl--; applyQuality(); size(); } } } } // równe 30 kl./s mimo niższej jakości: ogranicza telefon (oszczędzanie baterii), więc jakość wraca
    const o = gFn(dt, ts); if (o) { gLast = o; const s = SEG[si = liveSeg(LV)]; pt = o.t; frameAt(s, o.t, o.cut ? null : dt, o); if (gAfter) gAfter(ts); }
    if (vis && !paused && !raf) raf = requestAnimationFrame(step);
  }
  let LV = 0; const gW = () => world(ORDER[LV][0]), gI = () => ORDER[LV][1], gV = new Vector3(), gV2 = new Vector3(); // LV: poziom gry (akcja z ORDER)
  const scr = (pl, x, y, z) => { const c = renderer.domElement; gV.set(pl && pl.left ? 94 - x : x, y, pl && pl.left ? 50 - z : z).applyMatrix4(camera.matrixWorldInverse); const d = -gV.z; if (d < 0.6) return null; const k = c.clientHeight / (2 * Math.tan(camera.fov * Math.PI / 360) * d); return [c.clientWidth / 2 + gV.x * k, c.clientHeight / 2 - gV.y * k, k]; }; // punkt sceny (pl: układ planu) → [x, y, piksele na stopę]
  const game = !opts.game ? null : {
    get info() { const w = gW(); if (!GPL) GPL = w.PL[gI()]; return infoOf(GPL); },
    loop(fn, after) { gFn = fn; gAfter = after; kick(); },
    get level() { return LV; },
    /* zmiana poziomu: hala budowana po kawałku (jak w rolce), poprzednia zwalniana; obietnica spełnia się, gdy nowa jest gotowa do rysowania */
    setLevel(n) {
      if (n === LV && WS[ORDER[n][0]]) return Promise.resolve(false); const old = ORDER[LV][0], g = ORDER[n][0], hold = gFn; gFn = null; if (raf) cancelAnimationFrame(raf); raf = 0;
      return floorOf(g).then(() => new Promise((ok, no) => { const it = prep(g, null), step = () => { try { const e = performance.now() + 12; do { if (it.next().done) { LV = n; GPL = null; if (old !== g) dropWorld(old); si = liveSeg(n); lastR = n; camState.init = false; gW().caption(gI()); size(); gFn = hold; kick(); ok(true); return; } } while (performance.now() < e); setTimeout(step, 0); } catch (e) { gFn = hold; no(e); } }; step(); }));
    },
    reset(o) { // o: {s: [strony zwodów], k: [rodzaje]}; bez niego plan z meczu. Zwraca zwody i chwile zagrań
      const w = gW(), i = gI(); if (!GPL) GPL = w.PL[i]; const pl = w.PL[i] = !o ? GPL : GPL.iso ? isoPlan(GPL.p, i, w.D.side, o) : DR.dribPlan(GPL, o); pl._lt = null; camState.init = false;
      return {info: infoOf(pl), mv: !o ? null : pl.iso ? pl.iso.mv : pl.dr.M.map((m) => ({te: m.te, s: m.s, nm: m.K.nm, A: m.A, B: m.B, cut: pl.dr.cut}))}; },
    grade(j, q) { const d = gW().PL[gI()].dr; if (d) d.D[j].q = q; }, // jak dobrze wyszedł zwód: od tego zależy, jak bardzo rywal się pomyli
    rattle() { return rattle(gW().PL[gI()]); }, // rzut „na styk”: obręcz i do środka; zwraca chwilę wpadnięcia
    gray(v) { if (post) { post.grade.z = 1 - v; post.grade.y = 0.16 + 0.16 * v; } else canvas.style.filter = v > 0.01 ? "grayscale(" + v.toFixed(2) + ")" : ""; }, // obraz czarno-biały po idealnym wsadzie
    fail(k, te, j, o) { // rozgałęzienie w chwili te: dalej biegnie wariant nieudany; zwraca zdarzenia lotu piłki (do dźwięku)
      const w = gW(), i = gI(), pl = w.PL[i]; if (pl.fk) return pl.fev; const m = w.pin("ball", gV), pos = pl.left ? [94 - m.x, m.y, 50 - m.z] : [m.x, m.y, m.z];
      if (pl.iso) { const a = P.ballAt(pl, te - 0.02), b = P.ballAt(pl, te - 0.001); w.PL[i] = isoFail(pl, k, te, pos, a.map((x, c) => (b[c] - x) / 0.019), j, o); } else w.PL[i] = failPlan(pl, k, te, pos, pl.left ? -1 : 1, j); return w.PL[i].fev; },
    get hit() { return gW().PL[gI()].hit; },
    at(nm) { const w = gW(), r = renderer.domElement; gW().pin(nm, gV); gV.project(camera); return [(gV.x * 0.5 + 0.5) * r.clientWidth, (0.5 - gV.y * 0.5) * r.clientHeight, gV.z < 1]; },
    ball() { return gW().pin("ball", gV).toArray(); },
    /* tor podania, które zaraz poleci (prawdziwy tor piłki z planu), na ekranie: n punktów [x, y, piksele na stopę] od piłki do miejsca złapania */
    path(te, n) { const w = gW(), pl = w.PL[gI()], s = pl.B.find((q) => q.pass && Math.abs(q.a - te) < 0.03); if (!s) return null; const a = s.a + 1e-3, b = s.b - 1e-3, m = w.pin("ball", gV), p0 = P.ballAt(pl, a), d = [(pl.left ? 94 - m.x : m.x) - p0[0], m.y - p0[1], (pl.left ? 50 - m.z : m.z) - p0[2]], o = [];
      for (let i = 0; i < n; i++) { const u = i / (n - 1), q = P.ballAt(pl, a + (b - a) * u), k = (1 - u) * (1 - u); const r = scr(pl, q[0] + d[0] * k, q[1] + d[1] * k, q[2] + d[2] * k); if (r) o.push(r); } return o.length > 3 ? o : null; },
    /* pas na parkiecie od stóp zawodnika a do zawodnika b (strzałka podania): n punktów [środek x, y, lewy brzeg x, y, prawy brzeg x, y]; ga, gb: odstęp od stóp, hw: połowa szerokości (stopy) */
    lane(a, b, ga, gb, hw, n) { const w = gW(), pl = w.PL[gI()], A = w.pin(a, gV).toArray(), B = Array.isArray(b) ? [pl.left ? 94 - b[0] : b[0], 0, pl.left ? 50 - b[1] : b[1]] : w.pin(b, gV).toArray(), dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, o = []; if (L < ga + gb + 1) return null;
      for (let i = 0; i < n; i++) { const d = ga + (L - ga - gb) * i / (n - 1), x = A[0] + ux * d, z = A[2] + uz * d, c = scr(null, x, 0.05, z), l = scr(null, x + uz * hw, 0.05, z - ux * hw), r = scr(null, x - uz * hw, 0.05, z + ux * hw); if (c && l && r) o.push([c[0], c[1], l[0], l[1], r[0], r[1]]); } return o.length > 3 ? o : null; },
    /* okrąg w poziomie (obręcz albo miejsce pod stopami zawodnika) na ekranie: wierzchołki [x, y] */
    ring(nm, r, n) { const w = gW(), c = w.pin(nm, gV).toArray(), o = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, q = scr(null, c[0] + r * Math.cos(a), c[1], c[2] + r * Math.sin(a)); if (!q) return null; o.push(q); } return o; },
    stats() { return {avg: gF.cnt ? gF.cnt / gF.all : 0, lo: gF.lo < 1e8 ? gF.lo : 0, q: qLvl, pr: renderer.getPixelRatio()}; }, resetStats() { Object.assign(gF, {n: 0, t: 0, lo: 1e9, win: [], all: 0, cnt: 0}); },
  };
  function step1(ts) {
    if (opts.game) return gFn ? gameStep(ts) : void (raf = 0);
    raf = 0; const dt = Math.max(0, Math.min(0.05, (ts - last) / 1000)); last = ts;
    clock += dt;
    // płynność: gdy telefon nie wyrabia (średnio < 28 kl./s), obniżamy jakość o stopień (rozdzielczość, potem bez odbicia);
    // próg poniżej 30 kl./s, bo tryb oszczędzania baterii w iPhonie sam ogranicza animację do 30 kl./s
    // na najniższym stopniu poniżej 20 kl./s przez ok. 10 s: strona dostaje znać i przechodzi na lżejszy, dotychczasowy silnik (onSlow)
    if (opts.quality == null) { warm += dt; if (warm > 2) { fpsN++; fpsT += dt; if (fpsN >= 90) { const a = fpsT / fpsN; if (a > 0.0217 && qLvl === 2 && fine < 2) { fine++; applyQuality(); size(); } else if (a > 0.036 && qLvl > 0) { qLvl--; applyQuality(); size(); slow = 0; } else if (qLvl === 0) { slow = a > 0.0495 ? slow + 1 : 0; if (slow === 2 && opts.onSlow) opts.onSlow(); } fpsN = 0; fpsT = 0; } } }
    if (!paused) { st += dt; if (st > segEnd(SEG[si])) enter(si + 1); }
    const s = SEG[si]; pt = segTime(s);
    frameAt(s, pt, camState.init ? dt : null);
    onTick({k: s.k, st, r: s.r, clk: curClk});
    if (job && live && st > 0.04 && job.next().done) job = null;
    if (vis && !RM && !paused) raf = requestAnimationFrame(step); // pauza: ostatni kadr zostaje, bez rysowania w kółko
  }
  let dead = false, live = false; // rysujemy dopiero po kompilacji shaderów w tle (KHR_parallel_shader_compile), bez zacięcia strony
  function kick() { if (!raf && vis && live && !dead) { last = performance.now(); raf = requestAnimationFrame(step); } }
  const OBS = [new ResizeObserver(() => { if (dead) return; size(); if (!raf && live && !opts.game) frameAt(SEG[si], pt, null); })]; OBS[0].observe(wrap);
  size();
  if (typeof IntersectionObserver === "function") { const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) kick(); }, {threshold: 0.05}); OBS.push(io); io.observe(wrap); }
  document.addEventListener("visibilitychange", () => { vis = !document.hidden; if (vis) kick(); });
  if (opts.game) LV = Math.min(ORDER.length - 1, opts.level || 0); const s00 = opts.game ? SEG.findIndex((s) => s.k === "live" && s.r === LV) : 0; // gra: od razu hala wybranego poziomu
  si = s00; enter(s00);
  const w0 = world(SEG[s00].g);
  const MA = window.MB3D_ATH; // mapa fałd strojów ładuje się razem ze shaderami
  if (post) renderer.setRenderTarget(post.rt); // te same odmiany shaderów, których użyje rysowanie do bufora
  const comp = renderer.compileAsync && !opts.capture ? renderer.compileAsync(w0.scene, camera).catch(() => null) : null, compP = comp && post ? post.compile() : null; renderer.setRenderTarget(null);
  const ready = Promise.all([comp, compP, MA && MA.fold ? folds(MA.fold).ready : null])
    .then(() => { live = true; if (REEL && !opts.game) enter(si); if (!opts.capture) kick(); else frameAt(SEG[si], 0, null); }); // rolka: plansza tytułowa od pierwszej klatki
  const liveSeg = (i) => SEG.findIndex((s) => s.k === "live" && s.r === i);
  const api = {
    pause(v) { paused = v == null ? !paused : v; if (!paused) kick(); return paused; },
    next() { // do następnej akcji (z wstępem hali, jeśli zmienia się mecz)
      const r = (SEG[si].r + (SEG[si].k === "intro" ? 0 : 1)) % ORDER.length;
      const j = SEG.findIndex((s) => s.r === r && (s.k === "intro" || s.k === "live"));
      enter(SEG[si].k === "intro" ? liveSeg(SEG[si].r) : j); if (paused) frameAt(SEG[si], segTime(SEG[si]), null);
    },
    go(r) { const j = SEG.findIndex((s) => s.r === r && !skip(s)); if (j >= 0) { enter(j); if (paused) frameAt(SEG[si], segTime(SEG[si]), null); } },
    camera(m) { if (m) { CAM = m; if (skip(SEG[si])) enter(si + 1); camState.init = false; if (paused) frameAt(SEG[si], segTime(SEG[si]), null); } return CAM; },
    quality(l) { if (l != null) { qLvl = l; applyQuality(); size(); } return qLvl; },
    resize() { size(); if (!raf && live) frameAt(SEG[si], pt, null); }, renderer, ready, info() { return {q: qLvl, pr: renderer.getPixelRatio(), dof: post ? post.depthOk : false, img: !!post, bad: noPost}; },
    destroy() { // zwolnienie wszystkiego (strona przechodzi na silnik zapasowy)
      dead = true; vis = false; paused = true; if (raf) cancelAnimationFrame(raf); raf = 0; for (const o of OBS) o.disconnect(); for (let g = 0; g < WS.length; g++) dropWorld(g); if (post) post.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
  if (game) api.game = game;
  if (TEST) Object.defineProperties(api, Object.getOwnPropertyDescriptors({ // tylko w laboratorium (esbuild --define:TEST=true)
    tick(dt) { // film: krok pętli o dt sekund (bez requestAnimationFrame), z wywołaniami jak w zwykłej pętli
      clock += dt; st += dt; if (st > segEnd(SEG[si])) enter(si + 1);
      const s = SEG[si]; pt = segTime(s); frameAt(s, pt, camState.init ? dt : null); onTick({k: s.k, st, r: s.r, clk: curClk});
      if (job && st > 0.04 && job.next().done) job = null;
    },
    get segs() { return SEG.map((s) => ({k: s.k, r: s.r, dur: segEnd(s)})); },
    debugCam(pos, look, only) { dbg = pos ? [pos, look] : null; solo = pos && only != null ? only : null; },
    renderAt(i, t, dt) { si = liveSeg(i); const s = SEG[si]; st = 0; clock = i * 10 + t; world(s.g).caption(s.i); pt = t; frameAt(s, t, dt); },
    renderReplay(i, t, dt) { const j = SEG.findIndex((s) => s.k === "replay" && s.r === i); if (j < 0) return; si = j; const s = SEG[si]; world(s.g).caption(s.i); pt = t; frameAt(s, t, dt); },
    figs() { return world(SEG[si].g).figs(); }, // testy
    skel(nm) { const f = world(SEG[si].g).figList().find((q) => q.nm === nm); if (!f || !f.cloth) return null; f.root.updateMatrixWorld(true); let k = null; f.root.traverse((o) => { if (o.isSkinnedMesh && !k) k = o.skeleton; }); k.update(); const u = (c) => ({pw: c.pw.value.toArray(), lagL: c.lagL.value.toArray(), lagR: c.lagR.value.toArray(), flu: c.flu.value.toArray(), fat: c.fat.value}); return {bm: Array.from(k.boneMatrices), j: u(f.cloth.j), s: u(f.cloth.s), sc: f.root.scale.x}; }, // testy
    bodyd(nm) { const f = world(SEG[si].g).figList().find((q) => q.nm === nm && q.root.visible); if (!f || !f.body.geometry) return null; f.root.updateMatrixWorld(true); const g = f.body.geometry, k = f.body.skeleton; k.update(); const c = (n) => { const a = g.attributes[n], o = []; for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) o.push(+a.getComponent(i, j).toFixed(4)); return o; };
      return {bm: Array.from(k.boneMatrices), nm: k.bones.map((b) => b.name), inv: k.boneInverses.map((m) => m.elements.slice()), P: c("position"), N: c("normal"), I: c("skinIndex"), W: c("skinWeight"), T: Array.from(g.index.array), s: f.root.scale.x, bw: k.bones.map((b) => b.matrixWorld.elements.slice())}; }, // testy
    armq(nm) { // testy: grubość ręki względem pozy spoczynkowej co 0,08 stopy od stawu barkowego (średni promień przekroju), kąt uniesienia
      const f = world(SEG[si].g).figList().find((q) => q.nm === nm && q.root.visible); if (!f || !f.body.geometry) return null; f.root.updateMatrixWorld(true); const g = f.body.geometry, k = f.body.skeleton; k.update(); const bm = k.boneMatrices, P0 = g.attributes.position, I = g.attributes.skinIndex, Wg = g.attributes.skinWeight, s = f.root.scale.x, r = {};
      const nm_ = k.bones.map((b) => b.name), M = new Array(16);
      for (const L of ["L", "R"]) { const h = f.hand[L], J = new Vector3().setFromMatrixPosition(new Matrix4().copy(k.boneInverses[nm_.indexOf("sh" + L)]).invert()), a = h.a0, bin = {}, el = new Set(nm_.map((n, i) => n.endsWith(L) && /^(sh|s1|s2|el|tw)/.test(n) ? i : -1));
        for (let i = 0; i < P0.count; i++) { let w = 0; for (let j = 0; j < 4; j++) if (el.has(I.getComponent(i, j))) w += Wg.getComponent(i, j); if (w < 0.6) continue; const x = P0.getX(i), y = P0.getY(i), z = P0.getZ(i), t = (x - J.x) * a.x + (y - J.y) * a.y + (z - J.z) * a.z; if (t < 0.08 || t > 1.9) continue; M.fill(0); for (let j = 0; j < 4; j++) { const q = Wg.getComponent(i, j); if (q) { const b = I.getComponent(i, j) * 16; for (let c = 0; c < 16; c++) M[c] += q * bm[b + c]; } }
          const rx = x - J.x - a.x * t, ry = y - J.y - a.y * t, rz = z - J.z - a.z * t, r0 = Math.hypot(rx, ry, rz), X = M[0] * rx + M[4] * ry + M[8] * rz, Y = M[1] * rx + M[5] * ry + M[9] * rz, Z = M[2] * rx + M[6] * ry + M[10] * rz, q = bin[Math.floor(t / 0.08)] || (bin[Math.floor(t / 0.08)] = [0, 0]); q[0] += Math.hypot(X, Y, Z) / s; q[1] += r0; }
        const e = new Vector3(0, -1, 0).applyQuaternion(h.sh.quaternion); r[L] = {up: Math.round(Math.acos(Math.max(-1, Math.min(1, -e.y))) * 57.3), k: Object.keys(bin).map((b) => +(bin[b][0] / bin[b][1]).toFixed(2))}; }
      return r; },
    cam() { camera.updateMatrixWorld(); return {p: camera.position.toArray(), m: camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse).toArray(), hid: camState.hid || [], fov: camera.fov}; }, // testy
    postInfo() { return post ? {depth: post.depthOk, q: qLvl} : null; }, // testy
    replays() { return SEG.filter((s) => s.k === "replay").map((s) => s.r); }, // testy
    rshots(i) { const s = SEG.find((s) => s.k === "replay" && s.r === i); if (!s) return null; const pl = segPl(s); return {f: pl.p.f, n: pl.p.n, tP: pl.tP, tC: pl.tC, tR: pl.tR, mk: pl.ev.make, dur: +segEnd(s).toFixed(2), s: rsh(s).map((q) => ({k: q.k, a: +q.a.toFixed(3), b: +q.b.toFixed(3), v: +((q.b - q.a) / q.d).toFixed(3), d: +q.d.toFixed(2), nm: q.c.nm, cost: q.cost, off: q.off && +q.off.toFixed(2), fv: q.fv && +q.fv.toFixed(1)}))}; }, // testy
    force(i, nm) { const s = SEG.find((s) => s.k === "replay" && s.r === i), pl = segPl(s); pl.rsh = null; const R = world(s.g).REP; R.only = nm; R.log = true; rsh(s); R.only = null; R.log = false; return pl.rsh.map((q) => [q.k, q.all]); }, // testy
    stop() { vis = false; if (raf) cancelAnimationFrame(raf); raf = 0; },  // testy: zatrzymuje pętlę (kadr zostaje)
    renderIntro(i, u) { const j = SEG.findIndex((s) => s.k === "intro" && s.r === i); si = j >= 0 ? j : 0; const s = SEG[si]; st = u * (s.dur || INTRO); clock = st; world(s.g).caption(s.i); frameAt(s, segTime(s), null); },
    get plays() { return ORDER.map(([g, i]) => { const pl = world(g).PL[i]; return {dur: pl.dur, make: pl.ev.make, m: pl.p.m, f: pl.p.f, p: pl.p.p, tR: pl.tR, tC: pl.tC, tP: pl.tP, g, t0: pl.t0 != null ? pl.t0 : -0.25, tr: !!pl.tr, rail: pl._rc && pl._rc[0], ra: pl._ra, solo: !!pl.solo, n: pl.p.n, B: pl.B.map((x) => [x.k || (x.pass ? "pass" : x.poke ? "poke" : "?"), x.w || "", +x.a.toFixed(2), +x.b.toFixed(2)])}; }); },
  }));
  return api;
}

/* start ze strony: wczytuje parkiet(y) (WebP; w akcjach nocy jeden na halę) i uruchamia scenę; bez WebGL2 zwraca null */
export function start(box, D, floorUrl, opts) {
  try {
    const c = document.createElement("canvas");
    if (!c.getContext("webgl2")) return Promise.resolve(null); // three.js wymaga WebGL2
  } catch (e) { return Promise.resolve(null); }
  const urls = Array.isArray(floorUrl) ? floorUrl : [floorUrl], L = new TextureLoader(), lv = opts && opts.game && D.order ? D.order[Math.min(D.order.length - 1, opts.level || 0)][0] : -1; // gra: na start tylko parkiet wybranego poziomu
  for (const g of D.games || [D]) for (const u of [g.la, g.lh]) logoImg(u); // loga na stroje gotowe przed budową pierwszej hali
  return Promise.all(urls.map((u, k) => lv >= 0 && k !== lv ? null : new Promise((ok, no) => L.load(u, ok, undefined, no)))).then((ts) => {
    let api = null;
    try { api = init(box, D, Object.assign({}, opts, {floorTex: Array.isArray(floorUrl) ? ts : ts[0]})); } catch (e) { if (typeof console !== "undefined") console.error(e); if (opts && opts.onError) opts.onError(e); return null; }
    return api.ready.then(() => api, () => api);  // shadery kompilowane w tle (bez zacięcia strony przy przewijaniu)
  }, () => null);
}
