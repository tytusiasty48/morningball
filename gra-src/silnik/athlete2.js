/* Nowy zawodnik (29.12, etap 1): anatomiczne ciało z trzech sylwetek mieszanych według wzrostu i wagi z ESPN, dłonie z palcami,
   strój jako osobna warstwa. Kości podstawowe mają te same nazwy i położenia co dotąd (figure.js, athlete.js), więc cały ruch
   działa bez zmian; dochodzą kości palców, skręt przedramienia i obojczyki (hands.js). Model liczbowy: gra-src/silnik/model/ (baza MakeHuman, CC0).
   Gdy modelu nie ma albo coś się nie uda, powstaje dotychczasowa postać. Przód = +Z, lewa strona = +X, jednostki: stopy. */
import {Group, Bone, Skeleton, SkinnedMesh, BufferGeometry, BufferAttribute, Float32BufferAttribute, Uint16BufferAttribute, Uint32BufferAttribute,
  MeshStandardMaterial, Vector2, Vector3, Vector4, Color, Matrix4, Quaternion, DoubleSide} from "three";
import {makeAthlete} from "./athlete.js";
import {kitSpec, teamKit, plate, relief, refKit, refRelief} from "./kits.js";
import {clothGeo, clothMat, depthMat, deltas, folds, uniforms} from "./cloth.js";
import {SKIN_VERT, SKIN_PARS, SKIN_COLOR, SKIN_NORMAL, SKIN_LIGHTS, SOCK_COLOR} from "./skin.js";
import {shoeMat, shoeSet, REF_SHOE} from "./shoes.js";
import {RIG, RIG_PARS, RIG_GLSL} from "./rig.js";

const model = () => (typeof window !== "undefined" && window.MB3D_ATH) || null;
let RAW = null, RAW_A = null;
const GEO = {}; // geometria wspólna dla zawodników o tej samej budowie (co 0,1)
function dec(s, T) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }
function raw() {
  const A = model(); if (RAW && RAW_A === A) return RAW;
  RAW = {}; RAW_A = A; for (const k in GEO) delete GEO[k];
  for (const p of A.parts) {
    const g = {name: p.name, n: p.nv, v: dec(p.v, Int16Array), nr: dec(p.n, Int8Array)};
    for (const c of ["a", "b"]) if (p["v" + c]) { g["v" + c] = dec(p["v" + c], Int16Array); g["n" + c] = dec(p["n" + c], Int8Array); }
    const si = dec(p.si, Uint8Array), sw = dec(p.sw, Uint8Array);
    if (p.name === "cialo" || p.name === "cialo_pelne") barkW(g, si, sw, A);
    if (p.gl) { g.half = p.half; g.ds = p.ds; g.gl = dec(p.gl, Uint8Array); g.dp = {}; g.dq = {}; for (const c of ["A", "B", "C"]) if (p["p" + c]) { g.dp[c] = dec(p["p" + c], Int8Array); g.dq[c] = dec(p["q" + c], Int8Array); } }
    g.att = {skinIndex: new BufferAttribute(si, 4), skinWeight: new BufferAttribute(sw, 4, true)}; if (p.suv) g.att.suv = new BufferAttribute(dec(p.suv, Uint16Array), 2, true); if (p.z) g.att.zone = new Float32BufferAttribute(Float32Array.from(dec(p.z, Uint8Array)), 1);
    if (p.uv) g.att.uv = new BufferAttribute(dec(p.uv, Uint16Array), 2, true);
    g.idx = new BufferAttribute(dec(p.t, Uint16Array), 1);
    (RAW[p.name] = RAW[p.name] || []).push(g);
  }
  return RAW;
}
/* bark (30.12): zewnętrzna strona mięśnia naramiennego obraca się z ręką już tuż pod stawem (dotąd dopiero od połowy ramienia), więc przy ręce
   nad głową nie składa się na oś ramienia i ręka nie chudnie; pacha i część pod koszulką bez zmian. Wagi: ile z obrotu ramienia (0, 1/3, 2/3, 1) */
function barkW(g, si, sw, A) {
  const ix = (n) => A.bones.indexOf(n), S = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (const [L, s] of [["L", 1], ["R", -1]]) {
    const J = A.jp["sh" + L], a = new Vector3(0, -1, 0).applyQuaternion(new Quaternion().fromArray(A.jq["sh" + L])), o = new Vector3(s, 0, 0).addScaledVector(a, -a.x * s).normalize(), H = [ix("s1" + L), ix("s2" + L), ix("sh" + L)], low = new Set(A.bones.map((n, i) => (n.endsWith(L) && /^(el|tw|hd)/.test(n)) || n.startsWith("f" + L) ? i : -1)), q = new Vector3();
    if (H[0] < 0) return;
    for (let i = 0; i < g.n; i++) {
      const x = g.v[i * 3] / 4096; if (x * s < 0.42) continue; const w = [0, 0, 0], ot = []; let lw = 0;
      for (let j = 0; j < 4; j++) { const v = sw[i * 4 + j] / 255, b = si[i * 4 + j]; if (!v) continue; const h = H.indexOf(b); if (h >= 0) w[h] += v; else { ot.push([b, v]); if (low.has(b)) lw += v; } }
      if (lw > 0.002 || w[0] + w[1] + w[2] < 0.002) continue;
      q.set(x - J[0], g.v[i * 3 + 1] / 4096 - J[1], g.v[i * 3 + 2] / 4096 - J[2]); const t = q.dot(a); q.addScaledVector(a, -t); const k = S(-0.2, 0.5, q.dot(o) / Math.max(1e-6, q.length())); if (k < 0.002) continue;
      const ph = (w[0] + 2 * w[1] + 3 * w[2]) / 3, f = 3 * (ph + (Math.max(ph, S(-0.05, 0.28, t)) - ph) * k), h = (v) => Math.max(0, 1 - Math.abs(f - v)), os = ot.reduce((c, e) => c + e[1], 0) || 1;
      const L4 = ot.map(([b, v]) => [b, v / os * h(0)]).concat(H.map((b, j) => [b, h(j + 1)])).filter((e) => e[1] > 0.002).sort((p, r) => r[1] - p[1]).slice(0, 4), sm = L4.reduce((c, e) => c + e[1], 0); let rest = 255;
      for (let j = 0; j < 4; j++) { const e = L4[j], v = e ? (j === L4.length - 1 ? rest : Math.min(rest, Math.round(e[1] / sm * 255))) : 0; si[i * 4 + j] = e ? e[0] : 0; sw[i * 4 + j] = v; rest -= v; }
    }
  }
}
/* k: −1 smukły … 0 atletyczny … 1 masywny (z BMI: ESPN podaje wzrost i wagę); bez wagi 0 */
export function build(ht, wt) {
  if (!ht || !wt) return 0;
  const b = 703 * wt / (ht * ht), k = b < 24.6 ? (b - 24.6) / 3.6 : (b - 24.6) / 4.0;
  return Math.max(-1.25, Math.min(1.3, k));
}
function geo(name, i, k) {
  const kq = Math.round(k * 10) / 10, key = name + i + "_" + kq; if (GEO[key]) return GEO[key];
  const g = raw()[name][i]; if (g.gl) return (GEO[key] = clothGeo(g, kq));
  const pos = new Float32Array(g.n * 3), nor = new Int8Array(g.n * 4), dv = kq < 0 ? g.va : g.vb, dn = kq < 0 ? g.na : g.nb, w = Math.abs(kq);
  for (let j = 0; j < g.n; j++) {
    let x = g.nr[j * 3], y = g.nr[j * 3 + 1], z = g.nr[j * 3 + 2];
    for (let c = 0; c < 3; c++) pos[j * 3 + c] = (g.v[j * 3 + c] + (dv && w ? dv[j * 3 + c] * w : 0)) / 4096;
    if (dn && w) { x += dn[j * 3] * 2 * w; y += dn[j * 3 + 1] * 2 * w; z += dn[j * 3 + 2] * 2 * w; }
    const L = Math.hypot(x, y, z) || 1; nor[j * 4] = Math.round(x / L * 127); nor[j * 4 + 1] = Math.round(y / L * 127); nor[j * 4 + 2] = Math.round(z / L * 127);
  }
  const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(pos, 3)); b.setAttribute("normal", new BufferAttribute(nor, 4, true));
  for (const a in g.att) b.setAttribute(a, g.att[a]); b.setIndex(g.idx);
  return (GEO[key] = b);
}
/* ciało sędziego: bez części schowanych pod koszulką z rękawami i długimi spodniami (nic nie przebija tkaniny) */
function refBody() {
  if (GEO.sedzia) return GEO.sedzia; const b = geo("cialo", 0, 0), P = b.attributes.position.array, ix = b.index.array, o = [];
  const hid = (i) => { const x = Math.abs(P[i * 3]), y = P[i * 3 + 1], z = P[i * 3 + 2]; return y > 0.85 && y < 3.7 && x < 0.95 || x > (y > 5.3 ? 0.33 : 0.40) && y > 3.7 && (x - 0.74) * 0.667 - (y - 5.18) * 0.745 + z * 0.011 < 0.66; }; // kostka zostaje: w biegu widać skarpetę
  for (let i = 0; i < ix.length; i += 3) if (!(hid(ix[i]) && hid(ix[i + 1]) && hid(ix[i + 2]))) o.push(ix[i], ix[i + 1], ix[i + 2]);
  const g = new BufferGeometry(); for (const a in b.attributes) g.setAttribute(a, b.attributes[a]); g.setIndex(new Uint16BufferAttribute(o, 1)); return (GEO.sedzia = g);
}
const lum = (c) => 0.3 * c.r + 0.6 * c.g + 0.1 * c.b;
/* brzeg sylwetki i światło odbite od parkietu (jasne, oświetlone z góry drewno doświetla od dołu; siła z natężenia świateł hali) */
const RIM = (k, occ, gl) => "#include <emissivemap_fragment>\n{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);\n  totalEmissiveRadiance += diffuseColor.rgb * " + k + " * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0);\n  totalEmissiveRadiance += diffuseColor.rgb * vec3(0.34, 0.275, 0.20) * (0.5 - 0.5 * inverseTransformDirection(normalize(normal), viewMatrix).y) * " + (occ || "1.0") + "; }" + RIG_GLSL(occ, gl);
const NOISE = RIG_PARS + `
float bel_(float x) { return exp(-x * x); } // zamiast pow(x, 2.0): potęga liczby ujemnej jest w GLSL nieokreślona i na iPhonie dałaby czarne plamy
float hsh3(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
 return mix(mix(mix(hsh3(i), hsh3(i + vec3(1,0,0)), f.x), mix(hsh3(i + vec3(0,1,0)), hsh3(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hsh3(i + vec3(0,0,1)), hsh3(i + vec3(1,0,1)), f.x), mix(hsh3(i + vec3(0,1,1)), hsh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
/* ciało: kolory i chropowatość z palety zawodnika według strefy wierzchołka (skóra, usta, but, wnętrze dłoni…); skarpeta, linia włosów,
   zarost i brwi malowane w cieniowaniu z położenia spoczynkowego (równe krawędzie niezależnie od siatki). Jeden program dla wszystkich.
   hr: {on, fade, hl[17] linia włosów co 11,25°, bd[4] gęstość zarostu: wąsy, broda, żuchwa, policzki, col, bcol} */
function bodyMat(pal, rough, hr, F, hc) {
  const m = new MeshStandardMaterial({metalness: 0}); m.userData = {pal, rough, hr, swt: {value: 0.7}, sdd: {value: new Vector3()}, skh: {value: new Vector4(1.03, 1, 0, 0)}, skc: {value: new Color("#888888")}, shJ: {value: [new Vector4(), new Vector4()]}, shA: {value: [new Vector3(0, -1, 0), new Vector3(0, -1, 0)]}, shM: {value: [new Vector3(-1, 0, 0), new Vector3(1, 0, 0)]}};
  const D = "const vec3 HC = vec3(" + hc.map((v) => v.toFixed(4)).join(",") + "); const float LT = " + F.lipT.toFixed(2) + ", LB = " + F.lipB.toFixed(2) + ", LP = " + F.lipP.toFixed(2) + ", NB = " + F.noseB.toFixed(2) + ", BY = " + F.brow.toFixed(2) + ";\n";
  m.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, RIG); const u = this.userData; sh.uniforms.pal = {value: u.pal}; sh.uniforms.palR = {value: u.rough}; sh.uniforms.hOn = {value: u.hr.on}; sh.uniforms.hFade = {value: u.hr.fade}; sh.uniforms.HLK = {value: u.hr.hl}; sh.uniforms.bdv = {value: u.hr.bd}; sh.uniforms.hCol = {value: u.hr.col}; sh.uniforms.bCol = {value: u.hr.bcol}; sh.uniforms.swt = u.swt; sh.uniforms.sdd = u.sdd; sh.uniforms.skh = u.skh; sh.uniforms.skc = u.skc; sh.uniforms.shJ = u.shJ; sh.uniforms.shA = u.shA; sh.uniforms.shM = u.shM;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float zone;\nuniform vec4 shJ[2];\nuniform vec3 shA[2], shM[2];\nuniform vec3 pal[10];\nuniform float palR[10];\nvarying vec3 vPal;\nvarying float vRough;\nvarying float vShoe;\nvarying float vSkn;\nvarying vec3 vRest;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n{ int zi = int(zone + 0.5); vPal = pal[zi]; vRough = palR[zi]; vShoe = zi == 6 || zi == 7 ? 1.0 : 0.0; " + SKIN_VERT + " vRest = position; }")
      .replace("#include <skinning_vertex>", `#include <skinning_vertex>
{ // bark (30.12): przy ręce nad głową mięsień naramienny wypełnia miejsce między barkiem a bicepsem (samo zginanie siatki zwężało tam rękę prawie do osi)
  int si_ = position.x > 0.0 ? 0 : 1; float k_ = shJ[si_].w;
  if (k_ > 0.0 && abs(position.x) > 0.42 && position.y > 3.4) {
    vec3 d_ = transformed - shJ[si_].xyz, m_ = shM[si_]; float h_ = dot(d_, shA[si_]), u_ = dot(d_, m_), v_ = dot(d_, cross(shA[si_], m_)) / 0.27;
    float p_ = max(0.0, 0.19 * sqrt(max(0.0, 1.0 - v_ * v_)) - u_) * smoothstep(-0.15, 0.4, dot(normalize(objectNormal), m_)) * smoothstep(-0.02, 0.12, h_) * (1.0 - smoothstep(0.6, 0.9, h_)) * k_;
    transformed += m_ * p_; vNormal = normalize(mix(vNormal, normalize(normalMatrix * (m_ + cross(shA[si_], m_) * v_ * 0.8)), min(0.8, p_ * 6.0)));
  }
}`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vPal;\nvarying float vRough;\nvarying float vShoe;\nvarying vec3 vRest;\nuniform vec3 pal[10];\nuniform vec3 hCol, bCol;\nuniform float hOn, hFade, HLK[17];\nuniform vec4 bdv;\n" + D + NOISE + SKIN_PARS)
      .replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb *= vPal; float rgh_ = vRough;
${SKIN_COLOR}
${SOCK_COLOR}
if (vRest.y > HC.y - 0.62) {
  vec3 d_ = vRest - HC; float r_ = length(d_), th = degrees(asin(d_.y / r_)), ph = degrees(abs(atan(d_.x, d_.z)));
  float n_ = vn3(vRest * 150.0), m_ = vn3(vRest * 46.0), e_ = (n_ - 0.5) * 2.6 + (m_ - 0.5) * 2.4;
  float q_ = ph / 11.25; int i_ = int(q_); float h0 = mix(HLK[i_], HLK[min(i_ + 1, 16)], fract(q_)), fd = mix(1.6, hFade, smoothstep(48.0, 66.0, ph));
  float mh = hOn * smoothstep(h0 - 0.8, h0 + fd, th + e_ * mix(0.35, 1.0, smoothstep(48.0, 66.0, ph)));
  float jw = ph < 48.0 ? mix(-53.0, -55.0, ph / 48.0) : mix(-55.0, -32.0, smoothstep(50.0, 92.0, ph)), t_ = th + e_ * 0.8, p_ = ph + e_ * 0.6;
  float mw = smoothstep(LT - 0.5, LT + 0.4, th + e_ * 0.3) * smoothstep(NB + 0.3 - 1.9 * smoothstep(2.0, 7.0, ph), NB - 0.9 - 1.9 * smoothstep(2.0, 7.0, ph), th + e_ * 0.35) * smoothstep(LP + 7.0, LP + 3.0, p_);
  float mc = smoothstep(LP + 1.0, LP + 3.0, p_) * smoothstep(LP + 8.5, LP + 5.0, p_) * smoothstep(LB - 6.0, LB - 3.0, t_) * smoothstep(LT + 0.4, LT - 1.6, t_);
  float ct = LB - 2.0 + 5.0 * smoothstep(LP - 1.0, LP + 6.0, ph) + 1.6 * smoothstep(5.0, 2.5, ph);
  float mb = smoothstep(jw - 9.0, jw - 4.0, t_) * smoothstep(ct + 1.0, ct - 1.4, t_) * smoothstep(LP + 13.0, LP + 7.0, p_);
  float jt = jw + 10.0 + 7.0 * smoothstep(20.0, 80.0, ph), mj = smoothstep(jw - 7.0, jw - 2.0, t_) * smoothstep(jt + 2.5, jt - 2.5, t_) * smoothstep(LP + 4.0, LP + 10.0, p_) * smoothstep(93.0, 87.0, p_);
  float cl = mix(-27.0, 2.0, smoothstep(30.0, 84.0, ph)), mk = smoothstep(jw + 1.0, jw + 6.0, t_) * smoothstep(cl + 2.5, cl - 3.0, t_) * smoothstep(26.0, 36.0, p_) * smoothstep(94.0, 88.0, p_);
  float sb = smoothstep(74.0, 79.0, p_) * smoothstep(92.0, 88.0, p_) * smoothstep(jw + 4.0, jw + 12.0, t_) * smoothstep(h0 + 3.0, h0 - 1.0, th) * hOn;
  float be = max(max(max(mw * bdv.x, mc * min(bdv.x, bdv.y)), max(mb * bdv.y, mj * bdv.z)), max(mk * bdv.w, sb * max(0.35, max(bdv.w, bdv.z * 0.8))));
  float bu = clamp((ph - 8.0) / 29.0, 0.0, 1.0), bc_ = BY + 1.0 * sin(3.1416 * min(1.0, bu * 1.1)) - 4.0 * max(0.0, bu - 0.7), bw = mix(1.75, 0.75, bu), mbr = smoothstep(bw + 0.5, bw - 0.5, abs(th + (n_ - 0.5) * 1.4 - bc_)) * smoothstep(6.5, 9.0, ph) * smoothstep(38.0, 34.0, ph);
  diffuseColor.rgb = mix(diffuseColor.rgb, bCol * (0.75 + 0.5 * n_), max(be * (0.82 + 0.3 * n_), mbr * 0.85)); diffuseColor.rgb = mix(diffuseColor.rgb, hCol * (0.7 + 0.6 * n_), mh * (0.86 + 0.2 * n_)); rgh_ = mix(rgh_, 0.92, max(be, mh));
  gBmp *= 1.0 - 0.9 * max(be, mh); gDrp *= 1.0 - max(be, mh);
}`).replace("#include <roughnessmap_fragment>", "float roughnessFactor = rgh_;").replace("#include <normal_fragment_maps>", SKIN_NORMAL).replace("#include <lights_physical_pars_fragment>", SKIN_LIGHTS).replace("#include <emissivemap_fragment>", RIM("0.5", null, "1.0"));
  };
  m.customProgramCacheKey = () => "ath2-cialo"; return m;
}
/* włosy: drobny szum normalnej i koloru (loki, krótkie włosy, pasma); fz = 0 to oczy (gładkie, błyszczące). nz: [gęstość, siła normalnej, siła koloru] */
function hairMat(nz) {
  const m = new MeshStandardMaterial({vertexColors: true, roughness: 0.92, metalness: 0}); m.userData = {nz};
  m.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, RIG); sh.uniforms.nz = {value: this.userData.nz};
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float fz;\nvarying float vFz;\nvarying vec3 vRest;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvFz = fz; vRest = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vFz;\nvarying vec3 vRest;\nuniform vec3 nz;\n" + NOISE)
      .replace("#include <color_fragment>", "#include <color_fragment>\nfloat hn_ = vn3(vRest * nz.x), hm_ = vn3(vRest * nz.x * 0.43 + 7.0); diffuseColor.rgb *= mix(1.0, 1.0 + nz.z * (hn_ * 0.6 + hm_ * 0.8 - 0.7), vFz);")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(0.12, 0.93, step(0.01, vFz));")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize(normal + nz.y * vFz * (vec3(hn_, vn3(vRest * nz.x + 31.0), hm_) - 0.5));").replace("#include <emissivemap_fragment>", RIM("0.4"));
  };
  m.customProgramCacheKey = () => "ath2-wlosy"; return m;
}

/* opts jak w athlete.js oraz build: budowa ciała (−1…1); zwraca ten sam zestaw pól i dodatkowo hand (kości dłoni dla hands.js) */
export function makePlayer(o) {
  if (!model() || (o.pants || o.sleeve) && !(o.ref && raw().sedzia_koszulka)) return makeAthlete(o); // stary model danych bez stroju sędziego: dotychczasowa postać
  try { return player(o); } catch (e) { if (typeof console !== "undefined") console.warn("nowy model:", e && e.message); return makeAthlete(o); }
}
function player(o) {
  const A = model(), P = raw(), root = new Group(), bn = {}, k = o.ref ? 0 : o.build || 0;
  const wq = (b) => new Quaternion().fromArray(A.jq[b]), wp = (b) => new Vector3().fromArray(A.jp[b]);
  const OFF = {pelvis: [0, 3.3, 0], spine: [0, 0.2, 0], neck: [0, 1.84, 0], head: [0, 0.5, 0.02]};
  for (const [s, L] of [[1, "L"], [-1, "R"]]) Object.assign(OFF, {["sh" + L]: [0.74 * s, 1.68, 0], ["s1" + L]: [0.74 * s, 1.68, 0], ["s2" + L]: [0.74 * s, 1.68, 0], ["el" + L]: [0, -1.12, 0], ["hd" + L]: [0, -1.08, 0], ["hp" + L]: [0.33 * s, -0.06, 0], ["kn" + L]: [0, -1.55, 0], ["an" + L]: [0, -1.43, 0]});
  for (const n of A.bones) { // poza wiązania z modelu; położenia kości podstawowych jak dotąd
    const b = new Bone(), pn = A.par[n]; b.name = n; bn[n] = b; (pn ? bn[pn] : root).add(b);
    const qi = pn ? wq(pn).invert() : new Quaternion(); b.quaternion.copy(qi.clone().multiply(wq(n)));
    if (OFF[n]) b.position.fromArray(OFF[n]); else b.position.copy(wp(n).sub(wp(pn)).applyQuaternion(qi));
  }
  root.updateMatrixWorld(true);
  const skel = new Skeleton(A.bones.map((n) => bn[n])), I4 = new Matrix4(), C = (h) => new Color(h);
  const tone = (c) => { const l = lum(c); return l > 0.42 ? c.lerp(C("#d8a785"), Math.min(0.7, (l - 0.42) * 2.33)) : c; }; // zdjęcia są mocno doświetlone: bardzo jasna skóra bez wybielania
  const skin = tone(C(o.skin || "#8d5a3b")), hairC = o.hair === "" ? skin.clone().multiplyScalar(0.9) : C(o.hair || "#17120e");
  const HR = hairProps(o, hairC);
  const lip = skin.clone().lerp(C("#7a2f2c"), 0.3).multiplyScalar(0.84), palm = skin.clone().lerp(C("#e6b596"), Math.max(0, 0.5 - lum(skin) * 0.55));
  const bm = bodyMat([skin, lip, hairC, C("#d9d6cf"), C("#1b120c"), C(o.sock || "#f1f1f1"), C(o.shoe || "#141414"), C(o.sole || "#e9e9e9"), C("#2a2d34"), palm], [0.46, 0.4, 0.8, 0.2, 0.1, 0.9, 0.5, 0.6, 0.85, 0.55], HR, A.face, A.hc);
  { let h = 7; for (const ch of String(o.name || "") + (o.num || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; bm.userData.sdd.value.set(5 + (h % 97) * 0.37, 9 + ((h >> 7) % 89) * 0.41, 2 + ((h >> 14) % 83) * 0.43); }
  const add = (g, mat) => { const m = new SkinnedMesh(g, mat); m.castShadow = true; m.frustumCulled = false; root.add(m); m.bind(skel, I4); return m; };
  const dbg = TEST ? window.__ath2dbg || "" : ""; // laboratorium: "cialo" bez stroju, "stroj" bez ciała
  const body = dbg === "stroj" ? new Group() : add(o.ref && dbg !== "cialo" ? refBody() : geo(dbg === "cialo" ? "cialo_pelne" : "cialo", 0, k), bm); if (dbg === "stroj") root.add(body);
  const sp = kitSpec(o.club || "", o.light != null ? o.light : lum(C(o.jersey || "#888888")) > 0.6, {c: o.jersey, s: o.trim}), sst = o.shoes || o.ref && REF_SHOE || shoeSet(o.sid || (o.name || "") + (o.num || ""), sp);
  if (dbg !== "stroj") P.buty.forEach((g, i) => add(geo("buty", i, 0), shoeMat(sst, NOISE, RIM)));
  { // skarpety: jeden kolor w drużynie, wysokość stała dla zawodnika (umowne)
    let h = 5; for (const ch of "skar" + (o.sid || o.name || "")) h = (h * 33 + ch.charCodeAt(0)) >>> 0; const q = (h >>> 3) % 10, wh = "#f2f2f0", dark = lum(C(sp.base)) < 0.02;
    bm.userData.pal[5].set(o.sock || (sp.light ? wh : dark ? "#17171a" : wh)); bm.userData.skh.value.set(q < 6 ? 1.03 : q < 8 ? 0.84 : 1.30, o.sock ? 0 : 1, 0, 0); bm.userData.skc.value.set(sp.light ? sp.main : sp.sec); }
  let cloth = null;
  if (dbg !== "cialo" && o.ref) { // sędzia: szara koszulka z rękawami i czarne spodnie z symulacji, bez numerów, nazwisk i znaków
    const F = folds(A.fold2), com = {kit: refKit(), rel: {value: refRelief()}, fA: F.a, fB: F.b, fC: F.c, cF: {value: C("#000000")}, cE: {value: C("#000000")}, swt: {value: 0}, sds: {value: 0}}; bm.userData.swt.value = 0.3; bm.userData.pal[5].set("#101012"); bm.userData.skh.value.set(1.03, 0, 0, 0);
    const mk = (nm, rf) => { const g = P["sedzia_" + nm][0], u = Object.assign(uniforms(0), com, {dTex: {value: rf === 2 ? deltas(g) : null}, ov: {value: null}, par: {value: new Vector2(0, 1.15)}}), m = add(geo("sedzia_" + nm, 0, 0), clothMat(u, rf === 1, NOISE, RIM, rf)); m.customDepthMaterial = depthMat(u, rf); return u; };
    cloth = {j: mk("koszulka", 1), s: mk("spodnie", 2), ref: true, ready: F.ready};
  } else if (dbg !== "cialo") { // strój: arkusz drużyny wspólny, numer i nazwisko osobno, fałdy i kształty póz z symulacji (cloth.js)
    const F = folds(A.fold), num = o.num !== undefined && o.num !== "";
    const com = {kit: teamKit(A.cut, sp, o.team, o.club, o.logo), rel: {value: relief(A.cut)}, fA: F.a, fB: F.b, fC: F.c, cF: {value: C(sp.text)}, cE: {value: C(sp.edge)}, swt: bm.userData.swt, sds: {value: bm.userData.sdd.value.x * 3.1}};
    const mk = (nm, J) => { const g = P[nm][0], u = Object.assign(uniforms(J ? 0 : k), com, {dTex: {value: deltas(g)}, ov: {value: J && num ? plate(o.num, o.name, sp.ft) : null}, par: {value: new Vector2(J && num ? 1 : 0, 1.2)}}), m = add(geo(nm, 0, k), clothMat(u, J, NOISE, RIM)); m.customDepthMaterial = depthMat(u, 0, !J); return u; };
    cloth = {j: mk("koszulka", true), s: mk("spodenki", false), ready: F.ready};
  }
  if (dbg !== "stroj") { add(headMesh(o, A, HR), hairMat(HR.nz)); }
  if (o.scale) root.scale.setScalar(o.scale);
  const arms = {}, legs = {}, hand = {};
  for (const L of ["L", "R"]) {
    arms[L] = {sh: bn["sh" + L], el: bn["el" + L], hd: bn["hd" + L]}; legs[L] = {hp: bn["hp" + L], kn: bn["kn" + L], an: bn["an" + L], to: bn["to" + L]};
    hand[L] = {s: L === "L" ? 1 : -1, sh: bn["sh" + L], el: bn["el" + L], hd: bn["hd" + L], tw: bn["tw" + L], cl: bn["cl" + L], pc: new Vector3().fromArray(A.hands[L].pc), n: new Vector3().fromArray(A.hands[L].n), sp: bn.spine, sh3: o.ref ? null : bm.userData, root, s1: bn["s1" + L], s2: bn["s2" + L], q0i: wq("sh" + L).invert(), a0: new Vector3(0, -1, 0).applyQuaternion(wq("sh" + L)),
      f: [1, 2, 3, 4, 5].map((q) => [1, 2, 3].map((j) => { const b = bn["f" + L + q + j]; return {b, q0: b.quaternion.clone()}; }))};
  }
  return {root, pelvis: bn.pelvis, spine: bn.spine, neck: bn.neck, head: bn.head, arms, legs, hand, yaw: 0, mats: {body: bm}, body, cloth, nm: o.name || "", build: k};
}

/* — głowa: oczy, objętość włosów i gęstego zarostu (jedna siatka na kości głowy); linię włosów, cień zarostu i brwi maluje bodyMat.
   Twarz neutralna, wspólna dla wszystkich; z oficjalnego zdjęcia pochodzą tylko liczby o sylwetce włosów i zaroście (people.py) — */
const D2R = Math.PI / 180, FW = 0.58, ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* zarost ze stref na zdjęciu [wąsy, podbródek, żuchwa, policzki] uporządkowany jak u ludzi: broda na żuchwie idzie razem z podbródkiem i wąsami;
   ciemna żuchwa przy gołym podbródku to zwykle cień na zdjęciu, więc zostaje najwyżej lekki zarost */
function beard(bd) {
  let [m, c, j, k] = bd || [0, 0, 0, 0];
  if (c >= 0.1) { c = Math.max(c, 0.75 * j); m = Math.max(m, 0.45 * Math.min(c, j)); } else j = Math.min(j, 0.1 + 1.5 * c);
  return [m, c, j, k];
}
function hairProps(o, hairC) { // liczby o fryzurze i zaroście → objętości, linia włosów (stopnie) i gęstości
  const hs = o.hs || "s", on = hs !== "b" && o.hair !== "" ? 1 : 0, h = o.hp || [hs === "a" ? 0.45 : hs === "c" ? 0.3 : 0.08, hs === "a" ? 0.4 : hs === "c" ? 0.2 : 0, hs === "l" ? 0.8 : 0];
  const hh = Math.min(0.5, h[0] * FW), hw = Math.min(0.3, h[1] * FW / 2), hg = (h[2] || 0) * FW, curly = hs === "c" || hs === "a" || hh > 0.14 || hw > 0.1, big = Math.min(1, hw / 0.2);
  const HL = [[0, 30], [34, 29.5], [50, 24], [58, 13 - 8 * big], [70, 11 - 14 * big], [82, 8 - 16 * big], [96, 5 - 17 * big], [112, -10 - 9 * big], [130, -20 - 6 * big], [180, -30 - 3 * big]];
  const hl = (ph) => { const a = Math.min(180, Math.abs(ph)); for (let i = 1; i < HL.length; i++) if (a <= HL[i][0]) { const u = (a - HL[i - 1][0]) / (HL[i][0] - HL[i - 1][0]); return HL[i - 1][1] + (HL[i][1] - HL[i - 1][1]) * u * u * (3 - 2 * u); } return HL[HL.length - 1][1]; };
  const dn = (v) => 0.94 * ss(0.08, 0.42, v || 0), b = beard(o.bd), bcol = o.hair ? new Color(o.hair) : new Color("#1d1611");
  return {hs, on, hh, hw, hg, curly, big, fade: big > 0.5 || hg > 0.3 ? 5 : curly ? 9 : 15, hlf: hl, hl: Array.from({length: 17}, (_, i) => hl(i * 11.25)), bd: new Vector4(dn(b[0]), dn(b[1]), dn(b[2]), dn(b[3])), raw: b, col: hairC, bcol, nz: new Vector3(...(hg > 0.3 ? [95, 0.7, 0.9] : curly ? [62, 1.5, 1.25] : [170, 0.7, 0.7]))};
}
function hs3(x, y, z) { let a = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return a - Math.floor(a); }
function vn(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = (t) => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hs3(i, j, k), hs3(i + 1, j, k), u), L(hs3(i, j + 1, k), hs3(i + 1, j + 1, k), u), v), L(L(hs3(i, j, k + 1), hs3(i + 1, j, k + 1), u), L(hs3(i, j + 1, k + 1), hs3(i + 1, j + 1, k + 1), u), v), w); }
function headMesh(o, A, HR) {
  const pos = [], col = [], idx = [], fz = [], wn = []; let nv = 0;
  const R = A.headR, hc = A.hc, NT = R.length - 1, NP = R[0].length - 1, Q = A.face;
  const rad = (th, ph) => { const a = Math.max(0, Math.min(NT, (th / 180 + 0.5) * NT)), b = (((ph / 360 + 0.5) % 1 + 1) % 1) * NP, i = Math.min(NT - 1, a | 0), j = Math.min(NP - 1, b | 0), u = a - i, v = b - j; // kąty w stopniach
    return (R[i][j] * (1 - u) + R[i + 1][j] * u) * (1 - v) + (R[i][j + 1] * (1 - u) + R[i + 1][j + 1] * u) * v; };
  const at = (th, ph, off) => { const r = rad(th, ph) + off, t = th * D2R, p = ph * D2R; return [hc[0] + r * Math.cos(t) * Math.sin(p), hc[1] + r * Math.sin(t), hc[2] + r * Math.cos(t) * Math.cos(p)]; };
  let rs = 0; for (const ch of String(o.name || "") + String(o.num || "")) rs = (rs * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { rs = (rs * 1664525 + 1013904223) >>> 0; return rs / 4294967296; }, sd = rnd() * 50;
  const V = (p, c, f, z, w) => { pos.push(p[0], p[1], p[2]); col.push(c.r * f, c.g * f, c.b * f); fz.push(z); wn.push(w || 0); return nv++; };
  // flip: odwrotna kolejność wierzchołków po lustrzanej stronie (ściany zawsze na zewnątrz)
  const grid = (nl, nm, fn, flip) => { const b = nv; for (let i = 0; i <= nl; i++) for (let j = 0; j <= nm; j++) { const [p, c, f, z] = fn(i, j); V(p, c, f == null ? 1 : f, z == null ? 1 : z); }
    for (let i = 0; i < nl; i++) for (let j = 0; j < nm; j++) { const a = b + i * (nm + 1) + j, c = a + nm + 1; if (flip) idx.push(a, c, a + 1, a + 1, c, c + 1); else idx.push(a, a + 1, c, a + 1, c + 1, c); } };
  // oczy: kula z tęczówką i źrenicą (biegun z przodu, więc okręgi są równe)
  const wh = new Color("#cfcac2"), iris = new Color("#2a1a10"), pup = new Color("#070504"), er = Q.eyeR0;
  for (const e of [Q.eyeL, Q.eyeR]) { const TH = [0, 0.17, 0.2, 0.46, 0.5, 0.75, 1.05, 1.5]; grid(TH.length - 1, 16, (i, j) => { const a = TH[i], b = j / 16 * Math.PI * 2; return [[e[0] - er * Math.sin(a) * Math.cos(b), e[1] + er * Math.sin(a) * Math.sin(b), e[2] + er * Math.cos(a)], i < 2 ? pup : i < 4 ? iris : wh, 1, 0]; }); }
  const mth = new Color("#2c1312"); grid(2, 6, (i, j) => [at(Q.lipB + 2 + (Q.lipT - Q.lipB - 4) * i / 2, (j / 6 - 0.5) * 2 * (Q.lipP - 1), -0.05), mth, 1, 0.02]); // ciemne wnętrze ust (szczelina między wargami)
  const {hh, hw, hg, curly, big, hlf, col: hair} = HR, bandTh = (ph) => 22 - 15 * (1 - Math.cos(ph * D2R)) / 2;
  if (HR.on) {
    // objętość: od linii włosów (zanurzona w skórze, więc bez krawędzi) do zmierzonej wysokości i szerokości; loki z szumu
    const t0 = curly ? 0.03 : 0.012, na = curly ? 0.022 + 0.05 * Math.min(0.5, hh + hw) : 0.003, st = HR.fade * (big > 0.5 ? 0.1 : 0.45);
    const off = (th, ph) => { const a = Math.abs(ph), h0 = hlf(ph) + (a > 50 ? st : 0.6), g = ss(h0, h0 + 7 + 9 * big, th), gv = ss(h0 + 1, h0 + 26, th), t = th * D2R, p = ph * D2R, pole = 1 - ss(62, 84, th);
      const top = hh * ss(-8, 72, th) * 0.92, sd_ = hw * Math.max(Math.pow(Math.abs(Math.sin(p)), 0.7), 0.8 * Math.min(1, big * 1.3)) * Math.max(0, Math.cos(t - 0.25)), bk = hw * 0.85 * Math.max(0, -Math.cos(p)) * Math.max(0, Math.cos(t - 0.2)), X = Math.cos(t) * Math.sin(p), Y = Math.sin(t), Z = Math.cos(t) * Math.cos(p);
      const nn = (vn(X * 5.5 + sd, Y * 5.5, Z * 5.5) - 0.5) * 1.1 + (vn(X * 12 + sd, Y * 12, Z * 12) - 0.5) * 0.8;
      const v = -0.007 + g * (t0 + 0.007) + gv * (top + Math.max(sd_, bk) * pole) + g * na * nn; if (!o.hb) return v; const d = th - bandTh(ph), q = d > 0 ? ss(6, 26, d) : ss(6, 20, -d); return Math.min(v, 0.012) + (v - Math.min(v, 0.012)) * q; };
    const NL = curly ? 34 : 24, NM = curly ? 84 : 60;
    grid(NL, NM, (i, j) => { const ph = -180 + 360 * j / NM, a = Math.abs(ph), h0 = hlf(ph) + (a > 50 ? st : 0.6) - 1.5, th = h0 + (90 - h0) * Math.pow(i / NL, 1.15); return [at(th, ph, off(th, ph)), hair, 1 + (rnd() - 0.5) * 0.12, 1]; });
    if (hg > 0.3) { // długie włosy / dredy: dwie warstwy pasm od czubka i tyłu głowy, po włosach i karku na barki, do zmierzonej długości
      const TT = [[5.52, 0.27, 0.22], [5.42, 0.36, 0.27], [5.32, 0.52, 0.33], [5.2, 0.66, 0.40], [5.05, 0.72, 0.46], [4.8, 0.74, 0.48]].map(([y, a, b]) => [y - hc[1], a, b]), ell = (a, b, d) => 1 / Math.sqrt((d.x / a) ** 2 + (d.z / b) ** 2);
      const RP = {}; const headProf = (pd) => { const key = Math.round(pd / 6); if (RP[key]) return RP[key]; const o_ = []; for (let th = -66; th < 88; th += 4) { const q = rad(th, key * 6) + Math.max(0, off(th, key * 6)) * 0.8; o_.push([q * Math.sin(th * D2R), q * Math.cos(th * D2R)]); } return (RP[key] = o_); };
      const clear = (y, d) => { let r = 0.22; const pr = headProf(Math.atan2(d.x, d.z) / D2R); for (const [yy, rr] of pr) if (Math.abs(yy - y) < 0.03) r = Math.max(r, rr);
        if (y < TT[0][0]) for (let i = 1; i < TT.length; i++) if (y >= TT[i][0] || i === TT.length - 1) { const u = Math.min(1, (TT[i - 1][0] - y) / (TT[i - 1][0] - TT[i][0])); r = Math.max(r, ell(TT[i - 1][1] + (TT[i][1] - TT[i - 1][1]) * u, TT[i - 1][2] + (TT[i][2] - TT[i - 1][2]) * u, d)); break; } return r; };
      const yEnd = 0.02 - hg, nL = 58, up = new Vector3(0, 1, 0);
      for (let q = 0; q < nL; q++) {
        const sg = q % 2 ? 1 : -1, inner = q % 3 === 0, ph = sg * (58 + 122 * (((q >> 1) + 0.15 + rnd() * 0.7) / (nL / 2))), h0 = hlf(ph), th = inner ? h0 + 4 + rnd() * 10 : h0 + 12 + (68 - h0) * Math.pow(rnd(), 1.3) * 0.9, p0 = at(th, ph, Math.max(0, off(th, ph)) * 0.4), X = p0[0] - hc[0], Y = p0[1] - hc[1], Z = p0[2] - hc[2];
        const d = new Vector3(X, 0, Z).normalize(), rr = 0.026 + rnd() * 0.012, lay = inner ? 0 : (q % 2) * 0.018, len = Math.max(0.15, Y - (yEnd + (rnd() - 0.5) * 0.16)), M = 9, f = 0.8 + rnd() * 0.4, wv = 0.012 + rnd() * 0.014, wp = rnd() * 6.28, C0 = []; let Rr = Math.hypot(X, Z);
        for (let j = 0; j <= M; j++) { const u = j / M, y = Y - u * len; if (j) Rr = Math.max(Rr * (inner ? 0.985 : 0.995), clear(y, d) + rr * 0.8 + lay); const sw = wv * Math.sin(wp + u * 9) * u; C0.push(new Vector3(hc[0] + d.x * Rr + d.z * sw, hc[1] + y, hc[2] + d.z * Rr - d.x * sw)); }
        const b = nv; for (let j = 0; j <= M; j++) { const ax = new Vector3().subVectors(C0[Math.min(M, j + 1)], C0[Math.max(0, j - 1)]).normalize(), e1 = new Vector3().crossVectors(ax, Math.abs(ax.y) > 0.9 ? d : up).normalize(), e2 = new Vector3().crossVectors(ax, e1), r2 = rr * (1 - 0.3 * j / M); for (let s = 0; s < 5; s++) { const a = s / 5 * 6.283; V([C0[j].x + (e1.x * Math.cos(a) + e2.x * Math.sin(a)) * r2, C0[j].y + (e1.y * Math.cos(a) + e2.y * Math.sin(a)) * r2, C0[j].z + (e1.z * Math.cos(a) + e2.z * Math.sin(a)) * r2], hair, f, 0.7, 0.5 * Math.max(0, j / M - 0.25)); } }
        for (let j = 0; j < M; j++) for (let s = 0; s < 5; s++) { const a = b + j * 5 + s, c = b + j * 5 + (s + 1) % 5; idx.push(a, a + 5, c, c, a + 5, c + 5); }
        const e = V([C0[M].x, C0[M].y - rr * 0.6, C0[M].z], hair, f, 0.7, 0.4); for (let s = 0; s < 5; s++) idx.push(b + M * 5 + s, e, b + M * 5 + (s + 1) % 5);
      }
    }
    if (HR.hs === "t") { const c = [hc[0], hc[1] + 0.30, hc[2] - 0.42]; grid(8, 14, (i, j) => { const a = i / 8 * Math.PI, b = j / 14 * Math.PI * 2; return [[c[0] + 0.12 * Math.sin(a) * Math.sin(b), c[1] + 0.12 * Math.cos(a), c[2] + 0.12 * Math.sin(a) * Math.cos(b)], hair, 1, 1]; }); }
  }
  // gęsty zarost: wypukłość o kształcie strefy malowanej na skórze (brzegi schodzą w skórę)
  const gb = HR.bd, G = (v) => ss(0.7, 1, v); if (Math.max(gb.y, gb.z, gb.w) > 0.78) { // rzadszy zarost jest tylko malowany
    const LT = Q.lipT, LB = Q.lipB, LP = Q.lipP, th3 = 0.012 + 0.022 * Math.max(0, Math.max(...HR.raw) - 0.35);
    const mask = (t, p) => { p = Math.abs(p); const jw = p < 48 ? -53 - 2 * p / 48 : -55 + 23 * ss(50, 92, p), ct = LB - 3 + 5 * ss(LP - 1, LP + 6, p), jt = jw + 9 + 7 * ss(20, 80, p), cl = -29 + 29 * ss(30, 84, p);
      const mb = ss(jw - 9, jw - 2, t) * (1 - ss(ct - 4, ct, t)) * (1 - ss(LP + 7, LP + 13, p)), mj = ss(jw - 7, jw - 1, t) * (1 - ss(jt - 4, jt + 1, t)) * ss(LP + 3, LP + 10, p) * (1 - ss(82, 90, p)), mk = ss(jw + 1, jw + 7, t) * (1 - ss(cl - 6, cl, t)) * ss(30, 42, p) * (1 - ss(82, 90, p));
      return Math.max(mb * G(gb.y), mj * G(gb.z), mk * G(gb.w)); };
    const i0 = idx.length, mv = []; grid(20, 46, (i, j) => { const ph = -92 + 184 * j / 46, th = -64 + 62 * i / 20, q = mask(th, ph); mv[nv] = q; return [at(th, ph, -0.012 + (th3 + 0.012) * Math.min(1, q * 1.5) + 0.004 * q * (rnd() - 0.5)), HR.bcol, 1, 1]; });
    for (let a = i0, b = i0, e = idx.length; a <= e; a += 3) { if (a === e) { idx.length = b; break; } if (mv[idx[a]] > 0.02 || mv[idx[a + 1]] > 0.02 || mv[idx[a + 2]] > 0.02) { idx[b++] = idx[a]; idx[b++] = idx[a + 1]; idx[b++] = idx[a + 2]; } } // tylko tam, gdzie jest zarost
  }
  if (o.hb) { // opaska na czole (z sylwetki na zdjęciu): dzianina z miękkim brzegiem, z tyłu głowy niżej; włosy pod nią przyciśnięte
    const c = new Color(o.hb); grid(7, 64, (i, j) => { const ph = -180 + j / 64 * 360, u = i / 7, e = Math.sin(Math.PI * u); return [at(bandTh(ph) + 15 * (u - 0.5), ph, 0.004 + 0.027 * Math.pow(e, 0.45)), c, 0.93 + 0.07 * e, 0.05]; }); }
  const n = pos.length / 3, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), hb = A.bones.indexOf("head"), sp = A.bones.indexOf("spine"); for (let i = 0; i < n; i++) { si[i * 4] = hb; si[i * 4 + 1] = sp; sw[i * 4] = 1 - wn[i]; sw[i * 4 + 1] = wn[i]; }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("color", new Float32BufferAttribute(col, 3)); g.setAttribute("fz", new Float32BufferAttribute(fz, 1)); g.setAttribute("skinIndex", new BufferAttribute(si, 4)); g.setAttribute("skinWeight", new Float32BufferAttribute(sw, 4));
  g.setIndex(n > 65535 ? new Uint32BufferAttribute(idx, 1) : new Uint16BufferAttribute(idx, 1)); g.computeVertexNormals(); return g;
}
