/* Piłka (30.12): wzór szwów z modelu „Basketball” (Mint, mint.gg/free-3d-models, CC0): trzy koła wielkie i dwie pętle, dopasowane do niego
   wzorem, liczone w cieniowaniu (ostre z każdej odległości, bez tekstur do pobrania); rowki szwów i groszkowana skóra jako nierówność. Bez znaków producenta. */
import {Mesh, MeshStandardMaterial, SphereGeometry} from "three";

const PARS = `
varying vec3 vB; uniform mat3 normalMatrix;
float bh3(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
 return mix(mix(mix(bh3(i), bh3(i + vec3(1,0,0)), f.x), mix(bh3(i + vec3(0,1,0)), bh3(i + vec3(1,1,0)), f.x), f.y), mix(mix(bh3(i + vec3(0,0,1)), bh3(i + vec3(1,0,1)), f.x), mix(bh3(i + vec3(0,1,1)), bh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 bbump(vec3 P, vec3 N, float h, float fd) { vec3 sx = dFdx(P), sy = dFdy(P), R1 = cross(sy, N), R2 = cross(N, sx); float det = dot(sx, R1) * fd; return normalize(abs(det) * N - sign(det) * (dFdx(h) * R1 + dFdy(h) * R2)); }
float seam_(vec3 d) { // odległość od najbliższego szwu (rad)
  vec3 s = d * d; float f = s.x - 1.170 * s.y - 0.0649 * s.z + 0.578 * s.y * s.z; vec3 g = 2.0 * d * vec3(1.0, -1.170 + 0.578 * s.z, -0.0649 + 0.578 * s.y); g -= d * dot(g, d);
  return min(min(abs(d.x), min(abs(d.y), abs(d.z))), abs(f) / max(0.12, length(g)));
}
`;
export function makeBall(R) {
  const m = new MeshStandardMaterial({color: "#ffffff", roughness: 0.62, metalness: 0});
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvB = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + PARS)
      .replace("#include <color_fragment>", `#include <color_fragment>
vec3 bd_ = normalize(vB); float bw_ = max(length(dFdx(bd_)), length(dFdy(bd_))), bs_ = seam_(bd_), bl_ = 1.0 - smoothstep(0.021 - 0.6 * bw_, 0.027 + 0.9 * bw_, bs_);
float bp_ = bn3(bd_ * 62.0), bf_ = 1.0 - smoothstep(0.004, 0.012, bw_), bm_ = bn3(bd_ * 3.3 + 5.0), bk_ = bn3(bd_ * 11.0);
vec3 bo_ = mix(vec3(0.58, 0.185, 0.045), vec3(0.47, 0.135, 0.032), clamp(bm_ * 0.7 + bk_ * 0.5 - 0.1, 0.0, 1.0)); bo_ *= 1.0 + (bp_ - 0.5) * 0.30 * bf_;
diffuseColor.rgb = mix(bo_, vec3(0.017, 0.014, 0.012), bl_);
float bg_ = -0.0052 * (1.0 - smoothstep(0.012, 0.040, bs_)) * (1.0 - smoothstep(0.008, 0.02, bw_));`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(0.60 + 0.16 * (bk_ - 0.5), 0.50, bl_);")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = bbump(-vViewPosition, normal, bg_, faceDirection);\nif (bf_ > 0.0) { vec3 q_ = bd_ * 62.0; vec3 gr_ = vec3(bn3(q_ + vec3(0.22, 0.0, 0.0)), bn3(q_ + vec3(0.0, 0.22, 0.0)), bn3(q_ + vec3(0.0, 0.0, 0.22))) - bp_; gr_ -= bd_ * dot(gr_, bd_); normal = normalize(normal - normalMatrix * gr_ * 2.6 * bf_ * (1.0 - bl_)); }");
  };
  m.customProgramCacheKey = () => "pilka"; const b = new Mesh(new SphereGeometry(R, 48, 32), m); b.castShadow = true; return b;
}
