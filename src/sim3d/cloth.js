/* Strój jako osobna warstwa (29.12, etap 2): lekka siatka na płaskim wykroju, ułożona wcześniej symulacją tkaniny (model/garment2.py, cloth.py).
   W silniku: kształty poprawkowe póz (dwutakt, nisko na nogach, ręce w górze) mieszane według kątów ud, ramion i tułowia, mapa fałd z tych samych
   póz, bezwładność nogawek i dołu koszulki (sprężyny liczone z ruchu ud i tułowia), rozcięcie na boku nogawki. Pot na tkaninie umowny.
   Strój sędziego (model/sedzia.py) idzie tą samą drogą: koszulka z rękawami bez poprawek póz, spodnie z poprawką zgiętej nogi (osobno udo i kolano). */
import {BufferGeometry, BufferAttribute, DataTexture, RGBAFormat, FloatType, UnsignedByteType, NearestFilter, LinearFilter, LinearMipmapLinearFilter,
  MeshStandardMaterial, MeshDepthMaterial, RGBADepthPacking, DoubleSide, ShaderChunk, Vector2, Vector3, Vector4, Quaternion, Color} from "three";
import {PLATE, PW, PH} from "./kits.js";
import {RIG} from "./rig.js";

const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const TW = 1024; // szerokość tekstury kształtów poprawkowych: na wierzchołek 8 tekseli (A, lustrzane A, B, C × położenie, normalna)
export function deltas(g) {
  if (g.dtex) return g.dtex;
  const n = g.n, h = Math.ceil(n * 8 / TW), D = new Float32Array(TW * h * 4), mir = new Int32Array(n); let o = 0;
  for (const [nc, nr] of g.half) { for (let i = 0; i < nc; i++) mir[o + i] = o + i; for (let i = 0; i < nr; i++) { mir[o + nc + i] = o + nc + nr + i; mir[o + nc + nr + i] = o + nc + i; } o += nc + 2 * nr; }
  const put = (i, s, P, j, k, sx) => { const a = (i * 8 + s) * 4; D[a] = P[j * 3] * k * sx; D[a + 1] = P[j * 3 + 1] * k; D[a + 2] = P[j * 3 + 2] * k; };
  for (let i = 0; i < n; i++) {
    if (!g.dp.A) break; const m = mir[i]; put(i, 0, g.dp.A, i, g.ds[0] / 127, 1); put(i, 1, g.dq.A, i, 2 / 127, 1); put(i, 2, g.dp.A, m, g.ds[0] / 127, -1); put(i, 3, g.dq.A, m, 2 / 127, -1);
    if (g.dp.B) { put(i, 4, g.dp.B, i, g.ds[1] / 127, 1); put(i, 5, g.dq.B, i, 2 / 127, 1); } if (g.dp.C) { put(i, 6, g.dp.C, i, g.ds[2] / 127, 1); put(i, 7, g.dq.C, i, 2 / 127, 1); }
  }
  const t = new DataTexture(D, TW, h, RGBAFormat, FloatType); t.minFilter = t.magFilter = NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return (g.dtex = t);
}
/* mapa fałd: szary obraz 4 ułożenia (sędzia: 2) × 3 rzędy (nachylenie x, nachylenie y, zacienienie) → trzy tekstury */
const FOLDS = new Map();
const flat1 = (a, b, c, d) => { const t = new DataTexture(new Uint8Array([a, b, c, d]), 1, 1, RGBAFormat, UnsignedByteType); t.needsUpdate = true; return t; };
export function folds(src) {
  if (FOLDS.has(src)) return FOLDS.get(src);
  const F = {a: {value: flat1(128, 128, 128, 128)}, b: {value: flat1(128, 128, 128, 128)}, c: {value: flat1(255, 255, 255, 255)}, ready: null}; FOLDS.set(src, F); if (!src) return F;
  F.ready = new Promise((ok) => {
    const im = new Image(); im.onload = () => {
      const W = im.width, H = im.height, S = H / 3, np = Math.round(W / S), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", {willReadFrequently: true}); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, W, H).data, at = (p, r, X, Y) => d[((r * S + (S - 1 - Y)) * W + (p < np ? p : 0) * S + X) * 4];
      const mk = (f) => { const u = new Uint8Array(S * S * 4); for (let Y = 0; Y < S; Y++) for (let X = 0; X < S; X++) f(u, (Y * S + X) * 4, X, Y); const t = new DataTexture(u, S, S, RGBAFormat, UnsignedByteType); t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
      F.a.value = mk((u, i, X, Y) => { u[i] = at(0, 0, X, Y); u[i + 1] = at(0, 1, X, Y); u[i + 2] = at(1, 0, X, Y); u[i + 3] = at(1, 1, X, Y); }); F.b.value = mk((u, i, X, Y) => { u[i] = at(2, 0, X, Y); u[i + 1] = at(2, 1, X, Y); u[i + 2] = at(3, 0, X, Y); u[i + 3] = at(3, 1, X, Y); });
      F.c.value = mk((u, i, X, Y) => { u[i] = at(0, 2, X, Y); u[i + 1] = at(1, 2, X, Y); u[i + 2] = at(2, 2, X, Y); u[i + 3] = at(3, 2, X, Y); }); ok(true);
    }; im.onerror = () => ok(false); im.src = src;
  });
  return F;
}
const VERT = `attribute vec3 aux; // luz (stopy), swoboda ruchu, numer wierzchołka
uniform highp sampler2D dTex; uniform vec4 pw; uniform vec3 lagL, lagR; uniform vec4 flu; uniform float fat;
vec3 dlt(int s){ int k = int(aux.z + 0.5) * 8 + s; return texelFetch(dTex, ivec2(k % ${TW}, k / ${TW}), 0).xyz; }
vec3 sway(vec3 p, vec3 n, vec3 e){ // bezwładność: tkanina zostaje za udem, ale nie wchodzi w nogę głębiej niż luz w tej pozie (e: poprawka pozy)
 float l = smoothstep(-0.14, 0.14, p.x), m = aux.y; vec3 d = mix(vec3(min(lagR.x, 0.10), lagR.yz), vec3(max(lagL.x, -0.10), lagL.yz), l) * m; /* do środka mniej: obok jest druga noga */
 float w = flu.x * m; if (w > 0.0) d += n * w * (sin(p.y * 7.0 + flu.y + 2.4 * atan(p.x, p.z)) + 0.6 * sin(p.y * 12.0 - flu.y * 1.7 + p.x * 9.0));
 return d - n * min(0.0, dot(d, n) + 0.85 * max(0.0, aux.x + min(0.02, dot(e, n)))); }
// udo w pozie wiązania (przekrój prawie okrągły, zmierzony na modelu, model/udo.py): nogawka zostaje na zewnątrz także między pozami z symulacji i przy szerokim wykroku
vec3 thigh(vec3 p){ float s = position.x < 0.0 ? -1.0 : 1.0; vec3 q = vec3(p.x * s, p.yz) - vec3(0.3300, 3.2400, 0.0000); float t = dot(q, vec3(0.0638, -0.6403, 0.0469)); if (t < 0.1 || t > 1.25) return p;
 vec2 c = vec2(dot(q, vec3(0.9951, 0.0987, -0.0072)) - (-0.1452 + t * (0.5460 + t * ((-1.0334) + t * 0.6129))), dot(q, vec3(0.0000, 0.0731, 0.9973)) - (0.1529 + t * ((-0.1560) + t * (0.3077 + t * (-0.3383))))), r = vec2((0.1430 + t * (1.0576 + t * ((-1.8876) + t * 0.8874))), (0.0541 + t * (1.6246 + t * ((-2.8298) + t * 1.4019)))) * flu.z + 0.012; float e = length(c / r); if (e >= 1.0) return p;
 c *= (1.0 / max(e, 0.2) - 1.0) * smoothstep(0.14, 0.34, t); vec3 d = vec3(0.9951, 0.0987, -0.0072) * c.x + vec3(0.0000, 0.0731, 0.9973) * c.y; return p + vec3(d.x * s, d.yz); }`;
/* rf: 0 zawodnik, 1 koszulka sędziego (bez poprawek), 2 spodnie sędziego (pw: udo lewe, prawe, kolano lewe, prawe) */
const PQ = "float kq_ = smoothstep(2.50, 2.05, position.y); vec2 pq_ = mix(pw.xy, pw.zw, kq_); ";
const POS = (rf, leg) => "{ " + (rf === 1 ? "vec3 e_ = vec3(0.0);" : rf ? PQ + "vec3 e_ = pq_.x * dlt(0) + pq_.y * dlt(2);" : "vec3 e_ = pw.x * dlt(0) + pw.y * dlt(2) + pw.z * dlt(4) + pw.w * dlt(6) + normalize(normal) * fat * aux.y * min(1.0, pw.x + pw.y + pw.z);") + " transformed += e_ + sway(position, normalize(normal), e_); " + (leg ? "transformed = thigh(transformed); " : "") + "}"; // leg: spodenki zawodnika
const NRM = (rf) => rf === 1 ? "" : rf ? "\n{ " + PQ + "objectNormal = normalize(objectNormal + pq_.x * dlt(1) + pq_.y * dlt(3)); }" : "\nobjectNormal = normalize(objectNormal + pw.x * dlt(1) + pw.y * dlt(3) + pw.z * dlt(5) + pw.w * dlt(7));";
const FRAG = `uniform sampler2D fA, fB, fC, rel, ov; uniform vec4 pw; uniform vec3 cF, cE; uniform float swt, sds; uniform vec2 par; vec3 gG = vec3(0.0, 0.0, 1.0);
vec4 plt(vec2 u, vec2 dx, vec2 dy){ // numer i nazwisko: maska z małej mapy zawodnika
 bool b = u.x > 0.5; vec4 c = b ? (u.y > YN ? R2 : R1) : R0, a = b ? (u.y > YN ? A2 : A1) : A0; vec2 q = (u - c.xy) / c.zw;
 if (max(abs(q.x), abs(q.y)) > 1.0) return vec4(0.0); vec2 k = 0.5 / c.zw * a.zw; return textureGrad(ov, a.xy + (q * 0.5 + 0.5) * a.zw, dx * k, dy * k); }
`;
/* światło na tkaninie: łagodne przejście w cień (hala świeci z wielu stron), fałdy liczone częściowo z gładkiej powierzchni; tuż przy granicy cienia
   własnego mapa cieni nie decyduje, bo przy świetle prawie równoległym do materiału dawała postrzępione plamy */
const LIT = ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );",
  "{ float n_ = mix(dot(gG, directLight.direction), dot(geometryNormal, directLight.direction), 0.62), w_ = pow(saturate((n_ + 0.28) / 1.28), 1.3); reflectedLight.directDiffuse += w_ * directLight.color * diffuseBRDF * (1.0 - F); }");
const LFB = ShaderChunk.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? )(getShadow\( spotShadowMap[^;]*?\))( : 1\.0;)/, "$1mix(1.0, $2, smoothstep(0.0, 0.34, dot(gG, directLight.direction)))$3");
/* prostokąty numeru i nazwiska w układzie tekstury */
function rects() {
  const U = (x, b) => (b ? 0.75 - x * 0.24 : 0.25 + x * 0.24), V = (y) => 0.42 + (y - 3.3) / 2.32 * 0.575, f = (v) => v.toFixed(5); let s = "";
  [["num", false], ["back", true], ["name", true]].forEach(([k, b], i) => { const [[x, y, hw, hh], [px, py, w, h]] = PLATE[k]; s += "const vec4 R" + i + " = vec4(" + [U(x, b), V(y), hw * 0.24, hh / 2.32 * 0.575].map(f).join(",") + "), A" + i + " = vec4(" + [px / PW, 1 - (py + h) / PH, w / PW, h / PH].map(f).join(",") + ");\n"; });
  return [s, f(V(PLATE.name[0][1] - PLATE.name[0][3]))];
}
export function clothMat(u, isJ, NOISE, RIM, rf) {
  const m = new MeshStandardMaterial({roughness: 0.8, metalness: 0, side: DoubleSide, map: u.kit}); m.userData = {u};
  const [RC, YN] = rects(), frag = RC + FRAG.replace(/YN/g, YN);
  m.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, RIG); const w = this.userData.u; for (const k of ["dTex", "pw", "lagL", "lagR", "flu", "fat", "fA", "fB", "fC", "rel", "ov", "cF", "cE", "swt", "sds", "par"]) sh.uniforms[k] = w[k];
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + VERT).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>" + NRM(rf)).replace("#include <begin_vertex>", "#include <begin_vertex>\n" + POS(rf, !isJ && !rf));
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + NOISE + frag)
      .replace("#include <map_fragment>", `#include <map_fragment>
vec2 uv_ = vMapUv, um_ = vec2((uv_.x < 0.5 ? 0.5 : 1.5) - uv_.x, uv_.y), dx_ = dFdx(uv_), dy_ = dFdy(uv_); ${rf === 1 ? "vec4 p_ = vec4(0.0);" : rf ? "vec4 p_ = clamp(vec4(mix(pw.xy, pw.zw, smoothstep(2.50, 2.05, 0.34 + (uv_.y - 0.005) / 0.455 * 3.52)), 0.0, 0.0), 0.0, 1.0);" : "vec4 p_ = clamp(pw, 0.0, 1.0);"} float ps_ = p_.x + p_.y + p_.z + p_.w; if (ps_ > 1.0) { p_ /= ps_; ps_ = 1.0; }
vec4 fa_ = texture2D(fA, uv_), fb_ = texture2D(fB, uv_), fc_ = texture2D(fC, uv_), fm_ = texture2D(fA, um_); vec4 pa_ = p_ * p_ * p_; float ao_ = (1.0 - pa_.x - pa_.y - pa_.z - pa_.w) * fc_.x + pa_.x * fc_.y + pa_.y * texture2D(fC, um_).y + pa_.z * fc_.z + pa_.w * fc_.w; // głębokie zgięcie zamyka się dopiero przy pełnej pozie
vec2 nf_ = ((1.0 - ps_) * fa_.xy + p_.x * fa_.zw + p_.z * fb_.xy + p_.w * fb_.zw - (1.0 - p_.y) * 0.50196) * 2.008 + p_.y * (fm_.zw - 0.50196) * 2.008 * vec2(-1.0, 1.0);
vec4 rl_ = texture2D(rel, uv_); float tx_ = max(length(dx_), length(dy_)) * 1024.0, dt_ = 1.0 / (1.0 + tx_ * tx_ * 0.35);
vec2 rn_ = (rl_.xy - 0.50196) * 2.0 * min(1.0, dt_ * 1.4); vec4 pl_ = vec4(0.0);
${isJ && !rf ? `if (par.x > 0.5) { pl_ = plt(uv_, dx_, dy_); float e_ = clamp(pl_.x + pl_.y, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, mix(cE, cF, clamp(pl_.x / max(e_, 0.001), 0.0, 1.0)), smoothstep(0.25, 0.75, e_)); }` : ""}
${rf ? "float wet_ = 0.0;" : `{ // drobna siateczka dzianiny, widoczna tylko z bliska
 vec2 g_ = uv_ * vec2(1024.0, 1024.0) * 0.36; g_.x += 0.5 * mod(floor(g_.y), 2.0); vec2 c_ = fract(g_) - 0.5; float px_ = tx_ * 0.36, k_ = (1.0 - smoothstep(0.22, 0.6, px_)) * (1.0 - 0.75 * clamp(pl_.x + pl_.y, 0.0, 1.0)); float h_ = smoothstep(0.34, 0.16, length(c_ * vec2(1.0, 1.25))); diffuseColor.rgb *= 1.0 - 0.17 * h_ * k_; rn_ += -c_ * 1.5 * h_ * k_; }
float wet_ = 0.0;
{ // pot na stroju (umowny, rośnie z minutami): plama na klatce, plecach i w pasie o nieregularnym brzegu
 float X_ = (uv_.x < 0.5 ? uv_.x - 0.25 : 0.75 - uv_.x) / 0.24, Y_ = ${isJ ? "3.3 + (uv_.y - 0.42) / 0.575 * 2.32" : "1.93 + (uv_.y - 0.005) / 0.40 * 1.95"}; bool B_ = uv_.x > 0.5; vec3 q_ = vec3(X_ * 3.0 + sds, Y_ * 3.0, B_ ? 7.0 : 1.0); float n_ = vn3(q_) * 0.6 + vn3(q_ * 2.7) * 0.28 + vn3(q_ * 7.0) * 0.12;
 ${isJ ? "float a_ = B_ ? max(exp(-X_ * X_ * 9.0) * smoothstep(3.4, 3.9, Y_) * smoothstep(5.5, 4.9, Y_), exp(-pow((Y_ - 3.62) / 0.24, 2.0))) : max(exp(-X_ * X_ * 7.0) * smoothstep(5.05, 4.75, Y_) * smoothstep(3.9, 4.6, Y_), exp(-pow((Y_ - 3.58) / 0.20, 2.0)) * 0.9); a_ = max(a_, smoothstep(0.80, 0.98, abs(X_)) * smoothstep(3.9, 4.5, Y_));" : "float a_ = exp(-pow((Y_ - 3.86) / 0.26, 2.0)) * 0.9 + (B_ ? 0.45 * exp(-X_ * X_ * 14.0) * smoothstep(2.6, 3.2, Y_) : 0.0);"}
 wet_ = smoothstep(0.52, 0.70, a_ * (0.35 + 0.75 * swt) * 0.62 + n_ * 0.62) * smoothstep(0.35, 0.8, swt) * smoothstep(0.12, 0.4, a_); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * diffuseColor.rgb * 0.35 + diffuseColor.rgb * vec3(0.47, 0.455, 0.44), wet_ * 0.62); }`}
diffuseColor.rgb *= (0.86 + 0.28 * (rl_.z - 0.5)) * mix(${isJ ? "0.45" : "0.66"}, 1.05, smoothstep(0.12, 0.96, ao_));`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, 0.62, wet_) - 0.12 * clamp(pl_.x + pl_.y, 0.0, 1.0);")
      .replace("#include <lights_physical_pars_fragment>", LIT).replace("#include <lights_fragment_begin>", LFB)
      .replace("#include <normal_fragment_maps>", `gG = normal; { vec3 q0_ = dFdx(-vViewPosition), q1_ = dFdy(-vViewPosition), N_ = normal * faceDirection, a_ = cross(q1_, N_), b_ = cross(N_, q0_), T_ = a_ * dx_.x + b_ * dy_.x, B_ = a_ * dx_.y + b_ * dy_.y; float d_ = max(dot(T_, T_), dot(B_, B_)), s_ = d_ == 0.0 ? 0.0 : inversesqrt(d_);
 vec2 n_ = nf_ * par.y + rn_ * 0.30; ${isJ ? "vec2 gp_ = vec2(dFdx(pl_.x + pl_.y), dFdy(pl_.x + pl_.y)); n_ -= clamp(vec2(dot(gp_, vec2(dx_.x, dy_.x)), dot(gp_, vec2(dx_.y, dy_.y))) / max(dot(dx_, dx_) + dot(dy_, dy_), 1e-12) * 0.00035, -0.35, 0.35);" : ""}
 normal = normalize((T_ * s_ * n_.x + B_ * s_ * n_.y) + N_ * sqrt(max(0.15, 1.0 - dot(n_, n_)))) * faceDirection; }`)
      .replace("#include <emissivemap_fragment>", RIM("0.30", "ao_"));
  };
  m.customProgramCacheKey = () => "ath2-tkanina-" + (isJ ? "k" : "s") + (rf || ""); return m;
}
export function depthMat(u, rf, leg) { // cień liczony z tej samej, ułożonej tkaniny
  const m = new MeshDepthMaterial({depthPacking: RGBADepthPacking, side: DoubleSide}); m.userData = {u};
  m.onBeforeCompile = function (sh) { const w = this.userData.u; for (const k of ["dTex", "pw", "lagL", "lagR", "flu", "fat"]) sh.uniforms[k] = w[k]; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + VERT).replace("#include <begin_vertex>", "#include <begin_vertex>\n" + POS(rf, leg)); };
  m.customProgramCacheKey = () => "ath2-tkanina-cien" + (rf || "") + (leg ? "n" : ""); return m;
}
export const uniforms = (k) => ({fat: {value: Math.max(0, k || 0) * 0.055}, pw: {value: new Vector4()}, lagL: {value: new Vector3()}, lagR: {value: new Vector3()}, flu: {value: new Vector4(0, 0, 1 + (k || 0) * (k < 0 ? 0.083 : 0.135), 0)}}); // flu: trzepotanie (siła, faza), grubość uda według budowy

/* — ruch: wagi póz i bezwładność (raz na klatkę dla widocznej postaci) — */
const v = new Vector3(), a = new Vector3(), q = new Quaternion(), qi = new Quaternion(), s1 = new Vector3(), Y = new Vector3(0, -1, 0);
const flex = (b) => { v.copy(Y).applyQuaternion(b.quaternion); return Math.atan2(v.z, -v.y); }; // kąt uda do przodu (rad)
const elev = (b) => { v.copy(Y).applyQuaternion(b.quaternion); return Math.acos(Math.max(-1, Math.min(1, -v.y))); }; // uniesienie ramienia
function spring(st, bone, y, dt, cont, L, kw, zeta, drag, lim) { // sprężyna z tłumieniem: odchylenie L (świat) od punktu na kości, napędzane jego przyspieszeniem i oporem powietrza
  v.set(0, y, 0).applyMatrix4(bone.matrixWorld);
  if (!cont || !st.on || dt > 0.2) { st.on = true; st.p = (st.p || new Vector3()).copy(v); st.v = (st.v || new Vector3()).set(0, 0, 0); st.L = (st.L || new Vector3()).set(0, 0, 0); st.u = (st.u || new Vector3()).set(0, 0, 0); st.fresh = 3; }
  else if (dt > 1e-5) {
    a.subVectors(v, st.p).multiplyScalar(1 / dt); if (a.lengthSq() > 3600) { a.copy(st.v); } // przeskok ujęcia, nie ruch
    if (st.fresh > 0) { st.fresh--; st.v.copy(a); } const n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n; s1.subVectors(a, st.v).multiplyScalar(1 / dt).clampLength(0, 260);
    for (let i = 0; i < n; i++) for (const c of ["x", "y", "z"]) { const f = -kw * kw * st.L[c] - 2 * zeta * kw * st.u[c] - s1[c] - drag * kw * kw * a[c]; st.u[c] += f * h; st.L[c] += st.u[c] * h; }
    const l = st.L.length(); if (l > lim) { st.L.multiplyScalar(lim / l); st.u.multiplyScalar(0.6); } st.v.copy(a); st.p.copy(v);
  }
  bone.getWorldQuaternion(qi).invert(); L.copy(st.L).applyQuaternion(qi).multiplyScalar(1 / (bone.matrixWorld.getMaxScaleOnAxis() || 1)); if (L.y < 0) L.y *= 0.25; return st.v.length(); // tkanina podjeżdża, ale się nie wydłuża
}
export function moveCloth(f, dt, cont, t) {
  const c = f.cloth; if (!c) return; const L = f.legs.L.hp, R = f.legs.R.hp, sat = (x, k) => cl(x / k);
  if (c.ref) { // sędzia: spodnie według zgięcia uda i kolana, bez trzepotania
    const u = c.st || (c.st = {l: {}, r: {}, t: {}}), k = (x) => Math.max(0, Math.min(1.15, x)); c.s.pw.value.set(k((flex(L) - 0.03) / 0.88), k((flex(R) - 0.03) / 0.88), k(-flex(f.legs.L.kn) / 1.117), k(-flex(f.legs.R.kn) / 1.117));
    spring(u.l, L, -1.2, dt, cont, c.s.lagL.value, 17, 0.3, 0.003, 0.22); spring(u.r, R, -1.2, dt, cont, c.s.lagR.value, 17, 0.3, 0.003, 0.22); spring(u.t, f.spine, 0.5, dt, cont, c.j.lagL.value, 22, 0.32, 0.003, 0.12); c.j.lagR.value.copy(c.j.lagL.value); return;
  }
  const fl = sat(flex(L) - 0.10, 1.26), fr = sat(flex(R) - 0.10, 1.26), j = c.j, s = c.s; s.pw.value.set(fl * (1 - fr), fr * (1 - fl), fl * fr * 1.14, 0);
  const el = sm((elev(f.arms.L.sh) - 0.75) / 1.95), er = sm((elev(f.arms.R.sh) - 0.75) / 1.95), b = cl(Math.asin(Math.max(-1, Math.min(1, v.set(0, 1, 0).applyQuaternion(f.spine.quaternion).z))) / 0.56) * (1 - 0.7 * Math.max(el, er)); j.pw.value.set(er * (1 - el), el * (1 - er), b, el * er); // poza A: prawa ręka w górze
  const u = c.st || (c.st = {l: {}, r: {}, t: {}}), V = Math.max(spring(u.l, L, -1.2, dt, cont, s.lagL.value, 19, 0.26, 0.0042, 0.34), spring(u.r, R, -1.2, dt, cont, s.lagR.value, 19, 0.26, 0.0042, 0.34)); spring(u.t, f.spine, 0.5, dt, cont, j.lagL.value, 24, 0.32, 0.0030, 0.16); j.lagR.value.copy(j.lagL.value);
  const k = cl((V - 4) / 18); u.ph = (u.ph || 0) + dt * (7 + 13 * k); s.flu.value.x = 0.026 * k; s.flu.value.y = u.ph; j.flu.value.x = 0.010 * k; j.flu.value.y = u.ph * 1.2;
}
export function clothGeo(g, k) { // k: budowa (−1 smukły … 1 masywny)
  const n = g.n, pos = new Float32Array(n * 3), nor = new Int8Array(n * 4), aux = new Float32Array(n * 3), Z = g.va ? null : new Int8Array(n * 3), dv = Z || (k < 0 ? g.va : g.vb), dn = Z || (k < 0 ? g.na : g.nb), w = Math.abs(k); // sędzia: jedna budowa
  for (let j = 0; j < n; j++) {
    let x = g.nr[j * 3] + dn[j * 3] * 2 * w, y = g.nr[j * 3 + 1] + dn[j * 3 + 1] * 2 * w, z = g.nr[j * 3 + 2] + dn[j * 3 + 2] * 2 * w; for (let c = 0; c < 3; c++) pos[j * 3 + c] = (g.v[j * 3 + c] + dv[j * 3 + c] * w) / 4096;
    const L = Math.hypot(x, y, z) || 1; nor[j * 4] = Math.round(x / L * 127); nor[j * 4 + 1] = Math.round(y / L * 127); nor[j * 4 + 2] = Math.round(z / L * 127); aux[j * 3] = g.gl[j * 2] / 510; aux[j * 3 + 1] = g.gl[j * 2 + 1] / 255; aux[j * 3 + 2] = j;
  }
  const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(pos, 3)); b.setAttribute("normal", new BufferAttribute(nor, 4, true)); b.setAttribute("aux", new BufferAttribute(aux, 3)); for (const c in g.att) b.setAttribute(c, g.att[c]); b.setIndex(g.idx); return b;
}
