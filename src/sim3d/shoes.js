/* Buty (30.12, etap 3): własny model koszykarski bez znaków firmowych (model/shoe.py). Wzór cholewki, szwy, siateczka, pianka i bieżnik malowane
   w cieniowaniu ze współrzędnych buta: u od czubka do pięty (bok zewnętrzny > 0), v od podeszwy do górnej krawędzi. Kolory umowne, stałe dla zawodnika. */
import {MeshStandardMaterial, Color, Vector4, DoubleSide} from "three";
import {RIG} from "./rig.js";
/* zestawy: [cholewka, panel, podeszwa, spód i dodatki, sznurówki, wzór]; "T" barwa klubu, "S" druga barwa. Wzory: 0 pięta i nosek, 1 siodło, 2 dolny pas, 3 podział po skosie, 4 warstwice, 5 gładki */
const SETS = [["#f4f4f2", "#d9dadc", "#f6f6f4", "T", "#f4f4f2", 0], ["#17171a", "#2c2d32", "#f3f3f1", "T", "#17171a", 2], ["#f4f4f2", "T", "#f6f6f4", "#dfe1e4", "#f4f4f2", 1], ["#1a1a1d", "S", "#1c1c20", "S", "#e9e9e7", 3], ["T", "#f2f2f0", "#f5f5f3", "T", "#f2f2f0", 0],
  ["#eceae4", "#b9b2a4", "#f3f0e8", "#a87b4f", "#eceae4", 2], ["T", "T", "#f4f4f2", "S", "#f2f2f0", 4], ["#8f959c", "#5f656d", "#f0f0ee", "#2a2c31", "#d7dade", 1], ["#f4f4f2", "S", "#f6f6f4", "T", "#f4f4f2", 3], ["#c8102e", "#8d0b20", "#f4f4f2", "#c8102e", "#f1f1ef", 0],
  ["#1d428a", "#12295a", "#f3f3f1", "#ffc72c", "#f1f1ef", 2], ["#141416", "#141416", "#141416", "#3a3b40", "#2a2b30", 4], ["#f2f2f0", "#17171a", "#f5f5f3", "#17171a", "#f2f2f0", 1], ["#37b5a5", "#1d7f86", "#f4f4f2", "#e8487a", "#f1f1ef", 4], ["#e9772e", "#b4531a", "#f3f3f1", "#1b1b1f", "#f1f1ef", 3], ["#f4f4f2", "#e6e7ea", "#eef0f2", "S", "#f4f4f2", 5]];
export function shoeSet(id, sp) { // id: stały dla zawodnika; sp: barwy kompletu (kits.js)
  let h = 2166136261; for (const ch of "but3" + id) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } h = (h ^ (h >>> 15)) >>> 0; const s = SETS[h % SETS.length], T = sp ? (sp.light ? sp.main : sp.base) : "#1d428a", S = sp ? sp.sec : "#c8102e";
  return s.map((c) => (c === "T" ? T : c === "S" ? S : c));
}
export const REF_SHOE = ["#121214", "#1c1d20", "#17171a", "#0e0e10", "#1a1b1e", 5];
export function shoeMat(s, NOISE, RIM) {
  const m = new MeshStandardMaterial({roughness: 0.6, metalness: 0, side: DoubleSide}); m.userData = {c: s.slice(0, 5).map((c) => new Color(c)), p: s[5]};
  m.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, RIG); sh.uniforms.sc = {value: this.userData.c}; sh.uniforms.sp = {value: this.userData.p};
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float zone; attribute vec2 suv; varying vec2 vS; varying float vZ; varying vec3 vRest;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS = vec2(suv.x * 2.0 - 1.0, suv.y * 1.2); vZ = zone; vRest = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vS; varying float vZ; varying vec3 vRest; uniform vec3 sc[5]; uniform float sp;\n" + NOISE)
      .replace("#include <color_fragment>", `#include <color_fragment>
float z_ = floor(vZ + 0.5), su = abs(vS.x), v_ = vS.y, rg_ = 0.6, ao_ = 1.0; vec2 bn_ = vec2(0.0); vec3 cb = sc[0]; float fw_ = max(fwidth(su), 0.0008), fv_ = max(fwidth(v_), 0.0008);
if (z_ < 0.5) { // cholewka
 float d_; if (sp < 0.5) d_ = max(su - (0.745 + 0.09 * v_), (0.185 - 0.06 * v_) - su); else if (sp < 1.5) d_ = 0.125 - 0.05 * v_ - abs(su - (0.50 - 0.13 * v_)); else if (sp < 2.5) d_ = 0.30 + 0.09 * sin(su * 8.0 + 0.6) + 0.30 * smoothstep(0.22, 0.10, su) + 0.34 * smoothstep(0.80, 0.93, su) - v_; else if (sp < 3.5) d_ = su - (0.38 + 0.30 * v_); else if (sp < 4.5) { float n_ = vn3(vRest * vec3(9.0, 11.0, 6.0)) * 7.0; d_ = 0.10 - abs(fract(n_) - 0.5); } else d_ = -1.0;
 float w_ = fwidth(d_) * 0.75 + 0.0006, p_ = smoothstep(-w_, w_, d_), sm_ = sp > 3.5 ? 0.0 : (1.0 - smoothstep(0.004, 0.012 + w_, abs(d_))); cb = mix(sc[0], sc[1], p_ * (sp > 3.5 ? 0.75 : 1.0));
 float st_ = sp > 3.5 ? 0.0 : (1.0 - smoothstep(0.003, 0.006 + w_, abs(abs(d_) - 0.022))) * step(0.5, fract((su + v_ * 0.6) * 55.0)) * (1.0 - smoothstep(0.004, 0.012, max(fw_, fv_))); cb *= 1.0 - 0.28 * sm_ - 0.16 * st_;
 { float ey_ = max(max(0.80 - 0.10 * smoothstep(0.30, 0.52, su) - v_, 0.255 - su), su - 0.60), we_ = fwidth(ey_) * 0.75 + 0.0006, e_ = smoothstep(we_, -we_, ey_); cb = mix(cb, mix(sc[1], sc[0], 0.25), e_ * 0.85); cb *= 1.0 - 0.26 * (1.0 - smoothstep(0.003, 0.010 + we_, abs(ey_))); p_ = max(p_, e_); // wzmocnienie przy sznurówkach
  float tb_ = max(max(0.955 - su, 0.34 - v_), v_ - 0.80), wt_ = fwidth(tb_) * 0.75 + 0.0006; cb = mix(cb, sc[3], smoothstep(wt_, -wt_, tb_)); } // pasek na pięcie
 vec2 g_ = vec2(su * 62.0, v_ * 26.0); g_.x += 0.5 * mod(floor(g_.y), 2.0); vec2 c_ = fract(g_) - 0.5; float k_ = (1.0 - smoothstep(0.25, 0.7, max(fw_ * 62.0, fv_ * 26.0))) * (1.0 - p_ * 0.8), h_ = smoothstep(0.38, 0.18, length(c_)); cb *= 1.0 - 0.16 * h_ * k_; bn_ -= c_ * 0.9 * h_ * k_;
 ao_ = mix(0.62, 1.0, smoothstep(0.0, 0.13, v_)) * mix(1.0, 0.8, smoothstep(0.93, 1.0, v_)); rg_ = mix(0.66, 0.46, p_); cb *= 1.0 - 0.10 * smoothstep(0.86, 0.9, v_) * step(0.52, su); }
else if (z_ < 1.5) { cb = mix(sc[1], sc[0], 0.35) * (1.0 - 0.18 * smoothstep(0.82, 1.0, abs(vS.x))); cb = mix(cb, sc[3], smoothstep(0.86, 0.88, v_)); ao_ = mix(0.55, 1.0, smoothstep(0.55, 0.8, v_)); rg_ = 0.75; } // język
else if (z_ < 2.5) { cb = sc[4] * (0.86 + 0.14 * step(0.5, fract(vS.x * 14.0 + v_ * 1.5))); rg_ = 0.85; } // sznurówki
else if (z_ < 3.5) { cb = mix(sc[1], sc[0], 0.5) * mix(0.72, 0.22, smoothstep(0.35, 1.0, v_)); rg_ = 0.9; } // wyściółka
else if (z_ < 4.5) { // podeszwa: pianka z rowkiem, u dołu cienka guma
 float lp_ = smoothstep(0.255 + fv_, 0.235 - fv_, v_); cb = mix(sc[2], sc[3], lp_); float gr_ = 1.0 - smoothstep(0.012, 0.03 + fv_, abs(v_ - (0.62 + 0.10 * sin(su * 5.0 + 0.8)))); cb *= 1.0 - 0.20 * gr_ * (1.0 - lp_); float r2_ = (1.0 - smoothstep(0.2, 0.5, abs(fract(su * 34.0) - 0.5))) * step(0.62, su) * step(v_, 0.56) * (1.0 - lp_) * (1.0 - smoothstep(0.15, 0.5, fw_ * 34.0)); cb *= 1.0 - 0.10 * r2_; ao_ = mix(1.0, 0.72, smoothstep(0.95, 1.08, v_)) * mix(0.80, 1.0, smoothstep(0.0, 0.3, v_)); rg_ = 0.55; }
else { vec2 q_ = vRest.xz * 24.0; float hb_ = smoothstep(0.35, 0.5, abs(fract(q_.y + abs(fract(q_.x * 0.5) - 0.5) * 2.0) - 0.5) * 2.0); cb = sc[3] * (0.72 + 0.28 * hb_); rg_ = 0.7; } // spód: jodełka
diffuseColor.rgb *= cb * ao_;`).replace("#include <roughnessmap_fragment>", "float roughnessFactor = rg_;")
      .replace("#include <emissivemap_fragment>", RIM("0.35", "ao_"));
  };
  m.customProgramCacheKey = () => "ath2-but"; return m;
}
