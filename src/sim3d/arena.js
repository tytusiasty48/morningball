/* Hala 3D, etap 1: parkiet gospodarzy (ten sam obraz co w wersji 2,5D), kosze, ciemne trybuny z tłumem
   z tekstury, pasy LED w barwach gospodarzy. Jednostki: stopy; boisko x 0-94, z 0-50, y w górę. */
import {makeFans, bowlLayout, stepsMesh, person} from "./crowd.js";
import NETJ from "./net.json";
import {Group, Mesh, PlaneGeometry, BoxGeometry, CylinderGeometry, TorusGeometry, SphereGeometry, BufferGeometry, Float32BufferAttribute,
  InstancedMesh, Object3D, Matrix4, Quaternion, Vector3, Vector2, Vector4, Uint16BufferAttribute, Points, PointsMaterial,
  MeshStandardMaterial, MeshBasicMaterial, LineSegments, LineBasicMaterial, CanvasTexture, SRGBColorSpace,
  RepeatWrapping, AdditiveBlending, DoubleSide, Color} from "three";

function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function rnd(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function tex(c, rep) { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; if (rep) { t.wrapS = RepeatWrapping; } t.anisotropy = 8; return t; }

function ledTexture(home, words) {
  const W = 2048, H = 96, [c, x] = cv(W, H);
  const g = x.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, home[0]); g.addColorStop(0.5, home[1]); g.addColorStop(1, home[0]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "rgba(0,0,0,0.28)"; x.fillRect(0, 0, W, 7); x.fillRect(0, H - 7, W, 7);
  x.font = "900 54px Figtree, Arial Black, Arial, sans-serif"; x.textBaseline = "middle"; x.fillStyle = "#ffffff";
  let px = 30, k = 0;
  while (px < W) { const wd = words[k % words.length]; x.fillText(wd, px, H / 2 + 2); px += x.measureText(wd).width + 70; x.fillText("•", px - 46, H / 2); k++; }
  return tex(c, true);
}
function glowTexture() {
  const [c, x] = cv(8, 64), g = x.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 8, 64); return tex(c, false);
}

/* zaokrąglony prostokąt (środek boiska), punkty po obwodzie + długość drogi (do współrzędnej u tekstury) */
function rrect(hw, hd, rad, n) {
  const pts = [], cx = 47, cz = 25, segs = [[hw - rad, hd - rad, 0], [-(hw - rad), hd - rad, Math.PI / 2], [-(hw - rad), -(hd - rad), Math.PI], [hw - rad, -(hd - rad), Math.PI * 1.5]];
  for (const [ox, oz, a0] of segs) for (let k = 0; k <= n; k++) { const a = a0 + (Math.PI / 2) * k / n; pts.push([cx + ox + rad * Math.cos(a), cz + oz + rad * Math.sin(a)]); }
  pts.push(pts[0]);
  return pts;
}
function slope(hw, hd, rad, depth, ya, yb, n) { // pochyła wstęga od krawędzi trybun w górę i w tył (zastępczy tłum do odbić)
  const A = rrect(hw, hd, rad, n), B = rrect(hw + depth, hd + depth, rad + depth, n), pos = [], uv = [], idx = [];
  let s = 0;
  for (let i = 0; i < A.length; i++) {
    if (i) s += Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]);
    pos.push(A[i][0], ya, A[i][1], B[i][0], yb, B[i][1]); uv.push(s / 90, 0, s / 90, 1);
    if (i) { const a = 2 * (i - 1); idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}
function crowdImpostor(pal, r) { // kolorowe plamki kibiców na ciemnym tle; widzi je tylko kamera odbicia (warstwa 2)
  const W = 1024, H = 256, [c, x] = cv(W, H);
  x.fillStyle = "#0b0f18"; x.fillRect(0, 0, W, H);
  const cols = [...pal.home, ...pal.home, ...pal.mix, ...pal.mix];
  for (let row = 0; row < 18; row++) for (let k = 0; k < 120; k++) {
    if (r() < 0.2) continue;
    const px = (k + (row % 2) * 0.5) / 120 * W, py = H - (row + 0.5) / 18 * H;
    x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(px - 2.5, py - 4, 5, 7);
    x.fillStyle = pal.skin[Math.floor(r() * pal.skin.length)]; x.fillRect(px - 1.6, py - 8, 3.2, 3.5);
  }
  return tex(c, true);
}
function band(hw, hd, rad, ya, yb, n) { // pionowy pas wokół hali (LED)
  const A = rrect(hw, hd, rad, n), pos = [], uv = [], idx = [];
  let s = 0;
  for (let i = 0; i < A.length; i++) {
    if (i) s += Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]);
    pos.push(A[i][0], ya, A[i][1], A[i][0], yb, A[i][1]);
    uv.push(s / 60, 0, s / 60, 1);
    if (i) { const a = 2 * (i - 1); idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/* parkiet z połyskiem: odbicie planarne (tekstura z Reflectora w main.js), fresnel, lekkie rozmycie, nasycone drewno.
   REFL.k = 0 wyłącza odbicie (słabsze telefony). */
export const REFL = {tex: {value: null}, mat: {value: new Matrix4()}, k: {value: 0}, texel: {value: new Vector2(1 / 512, 1 / 512)}};
function floorMat(map) {
  const m = new MeshStandardMaterial({map, roughness: 0.3, metalness: 0, envMapIntensity: 0.25});
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, {tRefl: REFL.tex, uReflMat: REFL.mat, uReflK: REFL.k, uReflTexel: REFL.texel});
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nuniform mat4 uReflMat;\nvarying vec4 vRefl;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRefl = uReflMat * vec4(transformed, 1.0);");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D tRefl;\nuniform float uReflK;\nuniform vec2 uReflTexel;\nvarying vec4 vRefl;")
      .replace("#include <map_fragment>", `#include <map_fragment>
  { float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = max(mix(vec3(l), diffuseColor.rgb, 1.25), 0.0) * 0.9; }`)
      .replace("#include <opaque_fragment>", `if (uReflK > 0.0) {
    vec2 ruv = vRefl.xy / vRefl.w, o = uReflTexel * 1.4;
    vec3 rc = texture2D(tRefl, ruv).rgb * 0.24
      + (texture2D(tRefl, ruv + vec2(o.x, 0.6 * o.y)).rgb + texture2D(tRefl, ruv - vec2(o.x, 0.6 * o.y)).rgb
       + texture2D(tRefl, ruv + vec2(-0.6 * o.x, o.y)).rgb + texture2D(tRefl, ruv - vec2(-0.6 * o.x, o.y)).rgb) * 0.13
      + (texture2D(tRefl, ruv + vec2(1.9 * o.x, -0.3 * o.y)).rgb + texture2D(tRefl, ruv - vec2(1.9 * o.x, -0.3 * o.y)).rgb
       + texture2D(tRefl, ruv + vec2(0.3 * o.x, 1.9 * o.y)).rgb + texture2D(tRefl, ruv - vec2(0.3 * o.x, 1.9 * o.y)).rgb) * 0.06;
    float ndv = clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
    float F = uReflK * (0.26 + 0.74 * pow(1.0 - ndv, 2.0));
    outgoingLight = outgoingLight * (1.0 - 0.6 * F) + rc * F;
  }
  #include <opaque_fragment>`);
  };
  return m;
}

/* siatka (30.12): sznurki z modelu „Basketball Net” (Mint, mint.gg/free-3d-models, CC0; model/siatka.py), góra na haczykach obręczy;
   wychylenie, rozepchnięcie przez piłkę i rozciągnięcie liczy karta graficzna. Kształt wspólny dla wszystkich koszy */
let NET = null;
function netGeo() {
  if (NET) return NET; const d = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }, q = d(NETJ.v, Int16Array), n = q.length / 3, p = new Float32Array(n * 3), g = new BufferGeometry();
  for (let i = 0; i < n; i++) { p[i * 3] = q[i * 3] / 16000 * 0.75; p[i * 3 + 1] = q[i * 3 + 1] / 16000; p[i * 3 + 2] = q[i * 3 + 2] / 16000 * 0.75; } // y: 0 obręcz … 1 dół
  g.setAttribute("position", new Float32BufferAttribute(p, 3)); g.setIndex(new Uint16BufferAttribute(d(NETJ.t, Uint16Array), 1));
  const y = g.attributes.position, L = NETJ.h * 0.75; for (let i = 0; i < n; i++) y.setY(i, -y.getY(i) * L); g.computeVertexNormals(); for (let i = 0; i < n; i++) y.setY(i, -y.getY(i) / L); return (NET = g);
}
function makeNet(rcx) {
  const u = {nD: {value: new Vector4(0, 0, 0, 0)}, nB: {value: new Vector3(0, 9, 0)}}, m = new MeshStandardMaterial({color: "#f1efe9", roughness: 0.85, metalness: 0, side: DoubleSide});
  m.onBeforeCompile = (sh) => { // nD: wychylenie dołu x, z (stopy), rozepchnięcie, rozciągnięcie w dół; nB: środek piłki względem obręczy
    sh.uniforms.nD = u.nD; sh.uniforms.nB = u.nB;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform vec4 nD; uniform vec3 nB;").replace("#include <begin_vertex>", `vec3 transformed = position; { float u_ = clamp(position.y, 0.0, 1.0), w_ = pow(u_, 1.7);
  transformed.xz *= 1.0 + nD.z * sin(3.14159 * min(1.0, u_ * 1.3)); transformed.y = -position.y * ${(NETJ.h * 0.75).toFixed(4)} - nD.w * w_; transformed.xz += nD.xy * w_;
  float dy_ = transformed.y - nB.y, rh_ = sqrt(max(0.0, 0.18 - dy_ * dy_)); vec2 dh_ = transformed.xz - nB.xz; float lh_ = max(1e-3, length(dh_)); if (u_ > 0.02 && lh_ < rh_) transformed.xz = nB.xz + dh_ / lh_ * rh_; } // sznurki opinają piłkę`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.10;"); // cienkie sznurki przepuszczają światło
  };
  m.customProgramCacheKey = () => "siatka"; const obj = new Mesh(netGeo(), m); obj.position.set(rcx, 10.0, 25); obj.frustumCulled = false; return {obj, u, rcx};
}
/* ox, oz: wychylenie dołu siatki (stopy); bulge: rozepchnięcie przez piłkę; drop: rozciągnięcie w dół */
export function deformNet(net, ox, oz, bulge, drop, b) { net.u.nD.value.set(ox, oz, bulge, drop); if (b) net.u.nB.value.set(b.x - net.rcx, b.y - 10, b.z - 25); }

/* zegar nad tablicą (jak w hali): czerwone cyfry z czasem gry z ESPN (zegara 24 s ESPN nie podaje, więc go nie zmyślamy) */
const CLK = (() => { const c = document.createElement("canvas"); c.width = 256; c.height = 128; const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.userData.shared = true; return {c, t, key: ""}; })(); // wspólny dla wszystkich hal
export function setShotClock(p) {
  if (!p) return;
  const txt = p.s >= 60 || (p.s === Math.floor(p.s) && !p.bz) ? Math.floor(p.s / 60) + ":" + String(Math.floor(p.s % 60)).padStart(2, "0") : p.s.toFixed(1);
  if (txt === CLK.key) return; CLK.key = txt;
  const x = CLK.c.getContext("2d"); x.fillStyle = "#070707"; x.fillRect(0, 0, 256, 128);
  x.font = "900 86px 'Courier New', monospace"; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "rgba(255,40,30,0.16)"; x.fillText("8:88", 128, 66); x.fillStyle = "#ff3324"; x.shadowColor = "#ff2a1a"; x.shadowBlur = 14; x.fillText(txt, 128, 66);
  CLK.t.needsUpdate = true;
}
function basket(left, padCol) {
  const g = new Group(), s = left ? -1 : 1, bx = 47 + s * 43; // tablica 4 stopy od linii końcowej
  const glass = new MeshStandardMaterial({color: "#dfe9f5", transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, envMapIntensity: 1.4, depthWrite: false});
  const white = new MeshStandardMaterial({color: "#f5f7fa", roughness: 0.4});
  const board = new Mesh(new BoxGeometry(0.12, 3.5, 6), glass); board.position.set(bx + s * 0.06, 11.25, 25); g.add(board);
  const fr = (y, z, h, w) => { const m = new Mesh(new BoxGeometry(0.14, h, w), white); m.position.set(bx + s * 0.02, y, z); g.add(m); };
  fr(13.0 - 0.08, 25, 0.16, 6); fr(9.5 + 0.08, 25, 0.16, 6); fr(11.25, 22.08, 3.5, 0.16); fr(11.25, 27.92, 3.5, 0.16);
  fr(11.5, 25, 0.12, 2.1); fr(10.75, 23.98, 1.5, 0.12); fr(10.75, 26.02, 1.5, 0.12); fr(10.02, 25, 0.12, 2.1); // prostokąt 24x18 cali od obręczy w górę
  const rimM = new MeshStandardMaterial({color: "#ff5a12", roughness: 0.35, metalness: 0.45});
  const rim = new Mesh(new TorusGeometry(0.76, 0.05, 12, 48), rimM); rim.rotation.x = Math.PI / 2; rim.position.set(47 + s * 41.75, 10, 25); rim.castShadow = true; g.add(rim);
  const hooks = new Mesh(new TorusGeometry(0.73, 0.022, 8, 48), rimM); hooks.rotation.x = Math.PI / 2; hooks.position.set(47 + s * 41.75, 9.95, 25); g.add(hooks); // pierścień z haczykami siatki
  const br = new Mesh(new BoxGeometry(0.55, 0.12, 0.35), rimM); br.position.set(bx - s * 0.3, 10, 25); g.add(br);
  const net = makeNet(47 + s * 41.75); g.add(net.obj);
  // czerwone światło wokół tablicy (syrena końca kwarty): zapala się, gdy zegar dojdzie do zera
  const ledM = new MeshBasicMaterial({color: "#ff2216", toneMapped: false}), led = new Group();
  for (const [y, z, h, w] of [[13.0, 25, 0.1, 6.06], [9.5, 25, 0.1, 6.06], [11.25, 21.98, 3.6, 0.1], [11.25, 28.02, 3.6, 0.1]]) {
    const m = new Mesh(new BoxGeometry(0.12, h, w), ledM); m.position.set(bx + s * 0.03, y, z); led.add(m);
  }
  led.visible = false; g.add(led);
  const clkBox = new Mesh(new BoxGeometry(0.7, 1.15, 2.3), [new MeshBasicMaterial({map: CLK.t, toneMapped: false}), new MeshBasicMaterial({map: CLK.t, toneMapped: false}),
    white, white, white, white]);
  clkBox.position.set(bx + s * 0.3, 13.62, 25); clkBox.scale.x = 1; g.add(clkBox);
  // konstrukcja: podstawa z obiciem w barwach gospodarzy i ramię do tablicy
  const pad = new MeshStandardMaterial({color: padCol, roughness: 0.7});
  const base = new Mesh(new BoxGeometry(4.2, 3.2, 5.2), pad); base.position.set(47 + s * 53.2, 1.6, 25); base.castShadow = true; base.receiveShadow = true; g.add(base);
  const steel = new MeshStandardMaterial({color: "#2a2f38", roughness: 0.5, metalness: 0.6});
  const pole = new Mesh(new BoxGeometry(1.0, 9.5, 1.2), pad); pole.position.set(47 + s * 52.6, 7.8, 25); pole.castShadow = true; g.add(pole);
  const arm = new Mesh(new BoxGeometry(9.6, 0.5, 0.7), steel); arm.position.set(47 + s * 48.0, 12.0, 25); arm.rotation.z = s * 0.12; arm.castShadow = true; g.add(arm);
  return {g, net, rim, led};
}

/* telebim nad środkiem boiska: 4 ekrany (wynik, kwarta, czas, logo klubów), pierścienie LED, konstrukcja i liny */
function drawScreen(x, w, h, D, p, L, wide) {
  const F = "Figtree, Arial Black, Arial, sans-serif", qs = p.q <= 4 ? p.q + ". KWARTA" : (p.q === 5 ? "DOGRYWKA" : (p.q - 4) + ". DOGR.");
  const clk = p.s >= 60 || (p.s === Math.floor(p.s) && !p.bz) ? Math.floor(p.s / 60) + ":" + String(Math.floor(p.s % 60)).padStart(2, "0")
    : "0:" + (p.s < 10 ? "0" : "") + p.s.toFixed(1).replace(".", ","); // jak w 2,5D: poniżej minuty z dziesiątymi
  x.fillStyle = "#05070d"; x.fillRect(0, 0, w, h);
  const half = (col, x0, x1) => { const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, col); g.addColorStop(1, "rgba(5,7,13,0)"); x.fillStyle = g; x.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), h); };
  x.textAlign = "center"; x.textBaseline = "middle";
  if (wide) {
    x.globalAlpha = 0.7; half(D.vc, 0, w * 0.5); half(D.hc, w, w * 0.5); x.globalAlpha = 1;
    const ls = h * 0.42;
    if (L.a) x.drawImage(L.a, w * 0.05, h * 0.1, ls, ls);
    if (L.h) x.drawImage(L.h, w * 0.95 - ls, h * 0.1, ls, ls);
    x.fillStyle = "#ffffff"; x.font = "900 " + Math.round(h * 0.4) + "px " + F;
    x.fillText(String(p.sa), w * 0.37, h * 0.36); x.fillText(String(p.sh), w * 0.63, h * 0.36);
    x.font = "800 " + Math.round(h * 0.1) + "px " + F; x.fillText(D.away, w * 0.05 + ls / 2, h * 0.62); x.fillText(D.home, w * 0.95 - ls / 2, h * 0.62);
    x.fillStyle = "#fbbf24"; x.font = "900 " + Math.round(h * 0.085) + "px " + F; x.fillText(qs, w * 0.5, h * 0.6);
    x.fillStyle = "#ffffff"; x.font = "800 " + Math.round(h * 0.11) + "px " + F; x.fillText(clk, w * 0.5, h * 0.71);
    x.fillStyle = "#0b0d12"; x.fillRect(0, h * 0.82, w, h * 0.18); x.fillStyle = D.hc; x.fillRect(0, h * 0.82, w, h * 0.014);
    x.fillStyle = "#e6e9ef"; x.font = "800 " + Math.round(h * 0.075) + "px " + F;
    x.fillText("MORNINGBALL  ·  " + (D.name || "").toUpperCase() + "  ·  " + D.n + " " + (D.aw || "AST").toUpperCase(), w * 0.5, h * 0.915);
  } else {
    x.globalAlpha = 0.65; half(D.vc, 0, w); x.globalAlpha = 1;
    const g = x.createLinearGradient(0, h * 0.42, 0, h * 0.84); g.addColorStop(0, "rgba(5,7,13,0)"); g.addColorStop(1, D.hc);
    x.globalAlpha = 0.75; x.fillStyle = g; x.fillRect(0, h * 0.42, w, h * 0.42); x.globalAlpha = 1;
    const ls = h * 0.3;
    for (const [img, ab, sc, y] of [[L.a, D.away, p.sa, 0.22], [L.h, D.home, p.sh, 0.6]]) {
      if (img) x.drawImage(img, w * 0.06, h * y - ls / 2, ls, ls);
      x.fillStyle = "#ffffff"; x.font = "800 " + Math.round(h * 0.1) + "px " + F; x.textAlign = "left"; x.fillText(ab, w * 0.08 + ls, h * y);
      x.textAlign = "right"; x.font = "900 " + Math.round(h * 0.27) + "px " + F; x.fillText(String(sc), w * 0.95, h * y + h * 0.01);
    }
    x.textAlign = "center"; x.fillStyle = "#0b0d12"; x.fillRect(0, h * 0.84, w, h * 0.16);
    x.fillStyle = "#fbbf24"; x.font = "900 " + Math.round(h * 0.085) + "px " + F; x.fillText(qs + "  " + clk, w * 0.5, h * 0.92);
  }
}
function jumbo(D, ledMat) {
  const g = new Group(), y0 = 44, H = 16, Wx = 30, Wz = 19, L = {};
  const [cs, xs] = cv(1024, 512), [cb, xb] = cv(640, 512), ts = tex(cs), tb = tex(cb);
  const ms = new MeshBasicMaterial({map: ts, toneMapped: false}), mb = new MeshBasicMaterial({map: tb, toneMapped: false});
  const dark = new MeshStandardMaterial({color: "#0b0d13", roughness: 0.55, metalness: 0.4});
  const body = new Mesh(new BoxGeometry(Wx, H, Wz), [mb, mb, dark, dark, ms, ms]); body.position.set(47, y0 + H / 2, 25); g.add(body);
  for (const [y, hh, k] of [[y0 + H + 1.0, 2.0, 1], [y0 - 1.0, 2.0, 1], [y0 - 3.6, 2.4, 0.62]]) {
    const ring = new Mesh(new BoxGeometry(Wx * k + 0.4, hh, Wz * k + 0.4), [ledMat, ledMat, dark, dark, ledMat, ledMat]); ring.position.set(47, y, 25); g.add(ring);
  }
  const top = new Mesh(new BoxGeometry(Wx * 0.75, 6, Wz * 0.75), dark); top.position.set(47, y0 + H + 5, 25); g.add(top);
  // poświata wokół ekranów (bez bloomu): ramka z rozmytym światłem, środek przezroczysty, żeby nie wybielać obrazu
  const [cg2, xg] = cv(256, 256); xg.shadowColor = "#ffffff"; xg.shadowBlur = 34; xg.fillStyle = "#ffffff"; xg.fillRect(40, 40, 176, 176);
  xg.globalCompositeOperation = "destination-out"; xg.shadowBlur = 0; xg.fillRect(40, 40, 176, 176);
  const gm = new MeshBasicMaterial({map: tex(cg2), color: new Color(D.hc || "#ffffff").lerp(new Color("#ffffff"), 0.55).multiplyScalar(0.9), transparent: true,
    blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide});
  const sc = 256 / 176;
  for (const [w, nx, nz] of [[Wx, 0, 1], [Wx, 0, -1], [Wz, 1, 0], [Wz, -1, 0]]) {
    const pl = new Mesh(new PlaneGeometry(w * sc, H * sc), gm);
    pl.position.set(47 + nx * (Wz / 2 * 0 + (nx ? Wx / 2 : 0) + 0.15), y0 + H / 2, 25 + nz * ((nz ? Wz / 2 : 0) + 0.15));
    pl.rotation.y = nx ? Math.PI / 2 : 0; g.add(pl);
  }
  const cab = [];
  for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cab.push(47 + dx * Wx * 0.33, y0 + H + 8, 25 + dz * Wz * 0.33, 47 + dx * Wx * 0.45, 118, 25 + dz * Wz * 0.45);
  const cg = new BufferGeometry(); cg.setAttribute("position", new Float32BufferAttribute(cab, 3));
  g.add(new LineSegments(cg, new LineBasicMaterial({color: "#2a303b"})));
  let cur = null, made = false, key = "";
  function draw() {
    if (!cur) return;
    const p = cur, sa = p.a - (!made && D.side === "a" ? (p.p || 0) : 0), sh = p.h - (!made && D.side === "h" ? (p.p || 0) : 0);
    const k = [sa, sh, p.q, p.s, !!L.a, !!L.h].join(":"); if (k === key) return; key = k;
    const q = Object.assign({}, p, {sa, sh});
    drawScreen(xs, 1024, 512, D, q, L, true); drawScreen(xb, 640, 512, D, q, L, false); ts.needsUpdate = true; tb.needsUpdate = true;
  }
  function update(p, m) { if (p) cur = p; made = !!m; draw(); }  // przed koszem wynik sprzed akcji, po koszu nowy
  for (const k of ["a", "h"]) {
    const url = D["l" + k]; if (!url) continue;
    const im = new Image(); im.onload = () => { L[k] = im; draw(); }; im.src = url;
  }
  return {g, update};
}

/* generator: przerwy (yield) pozwalają budować następną halę po kawałku, bez zacięcia obrazu (main.js: prep) */
export function* makeArena(D, floorTex, maxAniso) {
  const grp = new Group(), home = [D.hc, D.hc2], seed = (D.arena || "MB").split("").reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7);
  // parkiet: obraz 2048x1024 obejmuje x -6..100, z -6.4..54.4 (jak w wersji 2,5D)
  floorTex.colorSpace = SRGBColorSpace; floorTex.anisotropy = Math.min(8, maxAniso || 8);
  const fl = new Mesh(new PlaneGeometry(106, 60.8), floorMat(floorTex));
  fl.rotation.x = -Math.PI / 2; fl.position.set(47, 0, 24); fl.receiveShadow = true; fl.layers.set(1); grp.add(fl);
  const out = new Mesh(new PlaneGeometry(320, 260), new MeshStandardMaterial({color: "#0b0e14", roughness: 0.9}));
  out.rotation.x = -Math.PI / 2; out.position.set(47, -0.02, 25); out.receiveShadow = true; out.layers.set(1); grp.add(out);
  // kibice 3D na schodkowych trybunach (dolna misa: blisko szczegółowo, dalej prościej; górna: prosto i ciemniej)
  const r = rnd(seed ^ 0x2545f491);
  const pal = {home: [home[0], home[1], home[0]], away: [D.vc, D.vc2], awayShare: 0.08,
    mix: ["#f2f2f2", "#f2f2f2", "#16181d", "#16181d", "#2b2f38", "#8f949e", "#b8322f", "#2f6fd6", "#3f7d4e", "#d9a441"],
    skin: ["#f1c7a5", "#e0b08a", "#c68f66", "#a8714c", "#7f5036", "#5a3825", "#3f271a"],
    hair: ["#14110f", "#14110f", "#2a1d14", "#4a3222", "#8a6a3a", "#c9b48a", "#6b6b6b"],
    pants: ["#1d2129", "#2a3446", "#3b4e72", "#5a5f69", "#c2b59b", "#1d2129"]};
  const lowB = bowlLayout({hw: 70, hd: 48, rad: 16, depth: 52, y0: 0.6, y1: 27, rows: 18, sp: 2.5, occ: [0.9, 0.72], detail: [7, 13], k0: 1.0, k1: 0.72, chairs: 18}, r, pal); yield;
  const upB = bowlLayout({hw: 126, hd: 104, rad: 72, depth: 50, y0: 35, y1: 74, rows: 16, sp: 3.2, occ: [0.6, 0.45], detail: [0, 0], k0: 0.55, k1: 0.14}, r, pal); yield;
  // trybuny tylko w kamerze głównej (warstwa 1); w odbiciu parkietu zastępuje je tania pochyła wstęga z plamkami (warstwa 2)
  const stands = [stepsMesh(lowB.steps, "#121722"), stepsMesh(upB.steps, "#0b0e15")]; yield; stands.push(makeFans(lowB.seats, {chairs: lowB.chairs, chairCol: "#161c2a"})); yield; stands.push(makeFans(upB.seats, {})); yield;
  for (const o of stands) { o.traverse((q) => q.layers.set(1)); grp.add(o); }
  const imp = new Mesh(slope(70, 48, 16, 52, 0.6, 27, 10), new MeshBasicMaterial({map: crowdImpostor(pal, r), color: new Color(0.55, 0.55, 0.6), side: DoubleSide}));
  imp.layers.set(2); grp.add(imp); yield;
  // przy parkiecie: dwa rzędy wzdłuż boiska (naprzeciw stolika) i rząd za każdym koszem
  const cs = [], csCh = [];
  for (const [z, lift] of [[57.4, 0], [60.4, 1.4]]) for (let x = 1.2; x <= 93; x += 2.3) { if (r() > 0.1) cs.push(person(x, lift, z, Math.PI, 0, 1, r, pal)); csCh.push({x, y: lift, z, yaw: Math.PI}); }
  for (const sd of [-1, 1]) for (let z = 3; z <= 47; z += 2.3) { if (Math.abs(z - 25) < 4.5) continue; const x = 47 + sd * 58, yaw = sd > 0 ? -Math.PI / 2 : Math.PI / 2; if (r() > 0.18) cs.push(person(x, 0, z, yaw, 0, 1, r, pal)); csCh.push({x, y: 0, z, yaw}); }
  grp.add(makeFans(cs, {chairs: csCh, chairCol: "#10141d", shadow: true})); yield;
  // fotoreporterzy na parkiecie za linią końcową, po obu stronach kosza: siedzą nisko, aparat z obiektywem przy twarzy (neutralni); 4–5 stóp za linią, przed nimi przechodzi sędzia
  const ph = [], camM = [];
  for (const sd of [-1, 1]) for (const z of [9.6, 12.4, 15.2, 34.8, 37.6, 40.4]) {
    if (r() < 0.2) continue;
    const x = 47 + sd * (51.6 + r() * 0.8), yaw = (sd > 0 ? -Math.PI / 2 : Math.PI / 2) + (r() - 0.5) * 0.6;
    const s = person(x, -1.05, z, yaw, 0, 0.9, r, pal);
    ph.push(Object.assign(s, {shirt: r() < 0.7 ? "#15171c" : "#3a3f4a", pants: "#15171c", sleeve: true, fan: 2}));
    camM.push(new Matrix4().compose(new Vector3(x, -1.05, z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), yaw), new Vector3(1, 1, 1)));
  }
  grp.add(makeFans(ph, {})); yield;
  const cb = new BoxGeometry(0.42, 0.34, 0.3).translate(0.05, 3.32, 0.42), lens = new CylinderGeometry(0.11, 0.13, 0.62, 10).rotateX(Math.PI / 2).translate(0.05, 3.3, 0.86);
  const camI = new InstancedMesh(cb, new MeshStandardMaterial({color: "#0c0d10", roughness: 0.45, metalness: 0.3}), camM.length);
  const lensI = new InstancedMesh(lens, new MeshStandardMaterial({color: "#16181d", roughness: 0.3, metalness: 0.5}), camM.length);
  camM.forEach((m, i) => { camI.setMatrixAt(i, m); lensI.setMatrixAt(i, m); });
  grp.add(camI, lensI);
  const riser = new Mesh(new BoxGeometry(96, 1.4, 3.2), new MeshStandardMaterial({color: "#0e121a", roughness: 0.8})); riser.position.set(47, 0.7, 61.2); grp.add(riser);
  const fas = new Mesh(band(121.5, 99.5, 67.5, 26.5, 35.2, 10), new MeshBasicMaterial({color: "#05070b", side: DoubleSide})); grp.add(fas); // ciemny pas między misami
  const words = ["MORNINGBALL", (D.arena || "").toUpperCase(), (D.city || "").toUpperCase()].filter(Boolean);
  const ledT = ledTexture(home, words), ledM = new MeshBasicMaterial({map: ledT, toneMapped: false, side: DoubleSide});
  const glowT = glowTexture(); yield;
  const glowM = new MeshBasicMaterial({map: glowT, color: new Color(home[0]).lerp(new Color("#ffffff"), 0.3), transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide});
  const leds = [];
  for (const [ya, yb, inset] of [[28.2, 31.6, 0], [76.5, 79.0, 0]]) {
    const hw = ya < 40 ? 122 : 176, hd = ya < 40 ? 100 : 154, rad = ya < 40 ? 68 : 122;
    const m = new Mesh(band(hw - inset, hd - inset, rad - inset, ya, yb, 10), ledM.clone()); m.material.map = ledT.clone(); grp.add(m); leds.push(m);
    const gl = new Mesh(band(hw - 0.6, hd - 0.6, rad - 0.6, ya - 3.2, yb + 3.2, 10), glowM); grp.add(gl);
  }
  // reklamy wzdłuż boiska (strona stolika sędziowskiego, naprzeciw kamery telewizyjnej): tylko nasze napisy
  const sideT = ledTexture(home, D.ledw || ["MORNINGBALL", (D.short || "").toUpperCase(), "ASYSTY", (D.arena || "").toUpperCase()].filter(Boolean));
  const sideM = new MeshBasicMaterial({map: sideT, toneMapped: false});
  const table = new Mesh(new BoxGeometry(30, 2.6, 2.4), new MeshStandardMaterial({color: "#10141c", roughness: 0.6}));
  table.position.set(47, 1.3, -11.6); grp.add(table);
  const tf = new Mesh(new PlaneGeometry(30, 2.2), sideM); tf.position.set(47, 1.35, -10.38); grp.add(tf); leds.push(tf);
  for (const [x0, x1] of [[-2, 30.5], [63.5, 96]]) {
    const L = x1 - x0, bm = new Mesh(new PlaneGeometry(L, 2.0), new MeshBasicMaterial({map: sideT.clone(), toneMapped: false}));
    bm.material.map.repeat.set(L / 30, 1); bm.position.set((x0 + x1) / 2, 1.05, -10.0); grp.add(bm); leds.push(bm);
    const back = new Mesh(new BoxGeometry(L, 2.1, 0.4), new MeshStandardMaterial({color: "#0c0f15", roughness: 0.7})); back.position.set((x0 + x1) / 2, 1.05, -10.25); grp.add(back);
  }
  const lp = [];
  for (const [hw, hd, y] of [[96, 74, 104], [132, 108, 112], [60, 42, 98]]) for (let k = 0; k < 140; k++) { const a = k / 140 * Math.PI * 2; lp.push(47 + hw * Math.cos(a), y + 2 * Math.sin(a * 3), 25 + hd * Math.sin(a)); }
  const lg = new BufferGeometry(); lg.setAttribute("position", new Float32BufferAttribute(lp, 3));
  grp.add(new Points(lg, new PointsMaterial({color: "#fff6e0", size: 3.2, sizeAttenuation: false, toneMapped: false})));
  { // 30.12: reflektory na kratownicach nad parkietem (układ umowny); jasność ponad biel, żeby w rozmyciu i poświacie świeciły jak lampy
    const L = [], tr = []; for (const z of [-7, 57]) { for (let x = -10; x <= 104; x += 5.7) L.push([x, 84, z]); tr.push([47, 85.4, z, 122, 1.1, 1.6]); } for (const x of [-16, 110]) { for (let z = -4; z <= 54; z += 5.8) L.push([x, 82, z]); tr.push([x, 83.4, 25, 1.6, 1.1, 72]); } for (const z of [11, 39]) for (const x of [6, 14, 80, 88]) L.push([x, 90, z]);
    const lm = new InstancedMesh(new PlaneGeometry(2.5, 1.5), new MeshBasicMaterial({color: new Color(11, 10.2, 8.8), side: DoubleSide, fog: false}), L.length), q = new Object3D(); L.forEach(([x, y, z], i) => { q.position.set(x, y, z); q.lookAt(47 + (x - 47) * 0.35, 0, 25 + (z - 25) * 0.2); q.updateMatrix(); lm.setMatrixAt(i, q.matrix); }); lm.layers.set(1); lm.frustumCulled = false; grp.add(lm);
    for (const [x, y, z, a, b, c] of tr) { const m = new Mesh(new BoxGeometry(a, b, c), new MeshBasicMaterial({color: "#0b0d12"})); m.position.set(x, y, z); m.layers.set(1); grp.add(m); }
  }
  yield; const baskets = [basket(false, D.hc), basket(true, D.hc)]; yield;
  baskets.forEach((b) => grp.add(b.g));
  // telebim (pierścienie LED z tą samą przewijaną teksturą co pasy wokół hali)
  const ledJ = new MeshBasicMaterial({map: ledT.clone(), toneMapped: false}); leds.push({material: ledJ});
  const jb = jumbo(D, ledJ); grp.add(jb.g); yield;
  // ławki rezerwowych przy stoliku sędziowskim (gospodarze z lewej), rezerwowi w dresach w barwach klubu wstają po koszu swojej drużyny
  const bench = (x0, col, col2, fan) => {
    const seats = [], chairs = [];
    for (let i = 0; i < 12; i++) {
      const x = x0 + i * 1.72, z = -5.4; chairs.push({x, y: 0, z, yaw: 0});
      if (r() < 0.14) continue;
      const s = person(x, 0, z, (r() - 0.5) * 0.4, 0, 1, r, pal);
      seats.push(Object.assign(s, {shirt: r() < 0.7 ? col : col2, pants: r() < 0.6 ? col : "#16181d", sleeve: true, fan, sc: 1.16, bald: r() < 0.25}));
    }
    return makeFans(seats, {chairs, chairCol: col, shadow: true});
  };
  grp.add(bench(12.2, D.hc, D.hc2, 1)); yield; grp.add(bench(62.8, D.vc, D.vc2, 0)); yield;
  // stolik sędziowski: sędziowie stolikowi i spiker (neutralni, nie wstają)
  const off = [];
  for (let k = 0; k < 6; k++) { const s = person(35 + k * 4.8, 0, -13.7, 0, 0, 1, r, pal); off.push(Object.assign(s, {shirt: k % 3 === 1 ? "#7a7f89" : "#1b1e25", pants: "#1b1e25", sleeve: true, fan: 2})); }
  grp.add(makeFans(off, {}));
  return {grp, leds, baskets, floor: fl, jumbo: jb};
}

export function tickArena(A, t) {
  for (const m of A.leds) if (m.material.map) m.material.map.offset.x = (t * 0.02) % 1;
}
