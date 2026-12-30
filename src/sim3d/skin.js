/* Skóra nowego zawodnika (29.12): nierówny koloryt (plamy, cieplejsze i ciemniejsze miejsca, łokcie, kolana, pieprzyki), pory i drobne
   nierówności, żyły na przedramionach, pot: mokre plamy z ostrym połyskiem, strużki i krople. Wszystko liczone w cieniowaniu z położenia
   spoczynkowego (bez tekstur, więc nic nie dochodzi do pobrania); drobne szczegóły gasną, gdy piksel jest od nich większy (daleka kamera).
   Umowne: ESPN podaje tylko kolor skóry ze zdjęcia; pot rośnie z czasem meczu (swt 0–1, ustawia main.js), a układ plam i pieprzyków jest inny u każdego zawodnika (sdd z nazwiska). */
import {ShaderChunk} from "three";

export const SKIN_VERT = "vSkn = zi == 0 || zi == 9 ? 1.0 : zi == 1 ? 0.35 : 0.0;";
export const SKIN_PARS = `
varying float vSkn; uniform float swt; uniform vec3 sdd; uniform vec4 skh; uniform vec3 skc; float gSkn = 0.0, gBmp = 0.0, gDrp = 0.0, gSok = 0.0; vec3 gDn = vec3(0.0, 0.0, 1.0), gN0 = vec3(0.0, 0.0, 1.0);
vec3 bumpN(vec3 P, vec3 N, float h, float fd) { // normalna z wysokości h (stopy) przez pochodne ekranowe
  vec3 sx = dFdx(P), sy = dFdy(P), R1 = cross(sy, N), R2 = cross(N, sx); float det = dot(sx, R1) * fd;
  vec3 g = sign(det) * (dFdx(h) * R1 + dFdy(h) * R2); return normalize(abs(det) * N - g);
}
float bead(vec3 p, float f, float den, float fw) { // kropla potu: najwyżej jedna w komórce o boku 1/f stopy; wysokość w stopach
  float fade = 1.0 - smoothstep(0.10, 0.24, fw * f); if (fade <= 0.0) return 0.0;
  vec3 g = p * f, c = floor(g); float h = hsh3(c + 1.7); if (h < den) return 0.0;
  vec3 o = c + 0.5 + (vec3(hsh3(c + 7.1), hsh3(c + 13.3), hsh3(c + 19.9)) - 0.5) * 0.42; float r = 0.12 + 0.17 * fract(h * 57.0), d = length(g - o) / r;
  return d < 1.0 ? (1.0 - d * d) * r / f * fade : 0.0;
}
`;
/* skarpeta (30.12): prążki, grubszy ściągacz, dwa paski w barwie klubu, fałdki przy kostce; wysokość skh.x, paski skh.y; umowna */
export const SOCK_COLOR = `
if (vRest.y < 1.6) {
  float y_ = vRest.y, tp_ = skh.x, s_ = smoothstep(tp_ + 0.004, tp_ - 0.004, y_);
  if (s_ > 0.0) {
    float k_ = (y_ - 0.28) / 1.42, an_ = atan(abs(vRest.x) - mix(0.64, 0.483, k_), vRest.z - mix(0.054, 0.113, k_)), rb_ = smoothstep(tp_ - 0.165, tp_ - 0.155, y_), fd_ = 1.0 - smoothstep(0.0025, 0.007, sfw_);
    float ri_ = cos(an_ * 42.0) * fd_, wr_ = smoothstep(0.80, 0.62, y_), fo_ = sin(y_ * 72.0 + 7.0 * vn3(vRest * vec3(6.0, 2.5, 6.0)) + an_ * 0.7) * (1.0 - smoothstep(0.012, 0.03, sfw_));
    vec3 cs_ = pal[5] * (1.0 + 0.055 * ri_) * (1.0 + 0.09 * fo_ * wr_) * (1.0 + 0.04 * (vn3(vRest * 60.0) - 0.5));
    float st_ = max(smoothstep(0.0145, 0.0105, abs(y_ - (tp_ - 0.062))), smoothstep(0.0145, 0.0105, abs(y_ - (tp_ - 0.104)))); cs_ = mix(cs_, skc * (1.0 + 0.05 * ri_), st_ * skh.y); cs_ *= 1.0 - 0.16 * smoothstep(tp_ - 0.014, tp_ - 0.002, y_);
    diffuseColor.rgb = mix(diffuseColor.rgb, cs_, s_); rgh_ = mix(rgh_, 0.92, s_); gDrp *= 1.0 - s_; gSok = s_ * (ri_ * mix(0.0010, 0.0020, rb_) + fo_ * wr_ * 0.0042);
  } else diffuseColor.rgb *= 1.0 - 0.22 * smoothstep(tp_ + 0.035, tp_, y_);
}`;
/* wymaga: vRest, HC (środek głowy), rgh_ (chropowatość), diffuseColor */
export const SKIN_COLOR = `
vec3 sp_ = vRest; float sfw_ = max(length(dFdx(sp_)), length(dFdy(sp_)));
gSkn = vSkn * (sp_.y < 1.6 ? smoothstep(skh.x, skh.x + 0.014, sp_.y) : 1.0);
if (gSkn > 0.01) {
  vec3 p = sp_, q = vec3(abs(p.x), p.yz), c0 = diffuseColor.rgb, c = c0; float fw = sfw_;
  vec3 ps = p + sdd; float n1 = vn3(ps * 2.1), n2 = vn3(ps * 5.7), n3 = vn3(ps * 15.0), L_ = dot(c0, vec3(0.3, 0.6, 0.1)), lt = smoothstep(0.10, 0.42, L_);
  float R = 0.55, oil = 0.0, rd = 0.0, dk = 0.0; // R: jak bardzo poci się miejsce, oil: połysk, rd: cieplejszy odcień, dk: ciemniej
  if (p.y > HC.y - 0.62) {
    vec3 d_ = p - HC; float th = degrees(asin(clamp(d_.y / length(d_), -1.0, 1.0))), ph = degrees(abs(atan(d_.x, d_.z)));
    float fh = smoothstep(1.0, 9.0, th) * smoothstep(84.0, 62.0, ph), no = exp(-ph * ph / 90.0 - (th + 19.0) * (th + 19.0) / 90.0), ck = exp(-(ph - 37.0) * (ph - 37.0) / 260.0 - (th + 20.0) * (th + 20.0) / 150.0), nk = smoothstep(-52.0, -66.0, th);
    R = 0.62 + 0.36 * fh + 0.3 * no + 0.25 * nk; oil = 0.6 * fh + 0.9 * no + 0.3 * ck;
    rd = 0.75 * ck + 0.9 * no + 0.8 * smoothstep(80.0, 88.0, ph) * smoothstep(-32.0, -22.0, th) * smoothstep(16.0, 6.0, th);
    dk = 0.55 * exp(-(ph - 18.0) * (ph - 18.0) / 70.0 - (th + 8.0) * (th + 8.0) / 14.0) + 0.25 * nk;
  } else {
    float sh = smoothstep(0.50, 0.16, length(q - vec3(0.80, 5.12, 0.0))), ch = smoothstep(0.60, 0.28, q.x) * smoothstep(4.45, 4.95, p.y) * smoothstep(-0.05, 0.12, p.z), lg = smoothstep(3.0, 2.6, p.y);
    R = mix(mix(0.66, 0.95, max(sh * 0.85, ch)), mix(0.36, 0.56, smoothstep(1.2, 2.0, p.y)), lg); R = mix(R, 0.40, smoothstep(1.95, 2.08, q.x)); oil = 0.35 * sh + 0.3 * ch;
    float el = smoothstep(0.24, 0.07, length((q - vec3(1.487, 4.35, -0.13)) * vec3(1.0, 0.8, 1.0))), kn = smoothstep(0.30, 0.10, length((q - vec3(0.483, 1.72, 0.30)) * vec3(1.0, 0.75, 1.0)));
    dk = max(el, kn) * 0.9; rd = max(el, kn) * 0.6;
    vec3 a_ = q - vec3(1.487, 4.346, 0.012); float al = dot(a_, vec3(0.500, -0.480, 0.719)); // żyły wzdłuż przedramienia
    if (al > 0.05 && al < 1.0 && fw < 0.016) { vec3 rr = a_ - al * vec3(0.500, -0.480, 0.719); float an = atan(dot(rr, vec3(0.866, 0.277, -0.417)), dot(rr, vec3(0.0, 0.831, 0.556)));
      float w_ = an * 1.1 + 1.5 * vn3(vec3(al * 3.1, an * 0.7, p.x > 0.0 ? 3.0 : 41.0)) + 0.35 * vn3(vec3(al * 9.0, an * 2.0, 7.0)), v_ = smoothstep(0.075, 0.0, abs(fract(w_) - 0.5)) * smoothstep(0.42, 0.62, vn3(vec3(al * 2.6 + 3.0, an, p.x > 0.0 ? 1.0 : 9.0))) * smoothstep(0.05, 0.3, al) * smoothstep(1.0, 0.8, al);
      v_ *= 1.0 - smoothstep(0.008, 0.016, fw); gBmp += v_ * 0.0045; c = mix(c, c * mix(vec3(0.94, 0.95, 0.97), vec3(0.88, 0.94, 0.97), lt), v_ * 0.8); }
  }
  float mo = (n1 - 0.5) * 0.9 + (n2 - 0.5) * 0.8 + (n3 - 0.5) * 0.55; // nierówny koloryt
  c *= 1.0 + mo * mix(0.30, 0.13, lt);
  c *= mix(vec3(1.0), mix(vec3(1.10, 0.97, 0.90), vec3(1.02, 0.96, 0.94), lt), clamp((n2 * 0.6 + n1 * 0.4 - 0.42) * 2.6, 0.0, 1.0) * mix(1.0, 0.7, lt) + rd * mix(0.35, 0.9, lt)); // miejsca lepiej ukrwione
  c *= 1.0 - dk * mix(0.30, 0.14, lt);
  { vec3 g = ps * 6.0, k = floor(g); float h = hsh3(k + 3.7); if (h > 0.90 && fw < 0.02) { vec3 o = k + 0.5 + (vec3(hsh3(k + 5.1), hsh3(k + 11.7), hsh3(k + 23.9)) - 0.5) * 0.6; c *= 1.0 - 0.5 * smoothstep(0.085, 0.045, length(g - o)) * smoothstep(0.02, 0.01, fw); } } // pieprzyki
  float f1 = 1.0 - smoothstep(0.25, 0.7, fw * 120.0), f2 = 1.0 - smoothstep(0.25, 0.7, fw * 42.0), po = f1 > 0.0 ? vn3(p * 120.0) - 0.5 : 0.0, fi = f2 > 0.0 ? vn3(p * 42.0 + 4.0) - 0.5 : 0.0;
  c *= 1.0 + po * f1 * 0.12 + fi * f2 * 0.10; gBmp += po * f1 * 0.0011 + fi * f2 * 0.0020 + (n3 - 0.5) * 0.0030;
  // pot: mokre plamy, strużki, krople (30.12: o połowę mniej plam, strużek i kropli)
  float w0 = R * swt, wet = clamp((w0 + (n2 * 0.55 + n3 * 0.45 - 0.5) * 1.15 - 0.30) / 0.40, 0.0, 1.0) * smoothstep(0.02, 0.2, swt);
  float st = vn3(vec3(ps.x * 30.0, ps.y * 2.4 + n2 * 2.0, ps.z * 30.0)), rv = 0.75 * smoothstep(0.73, 0.83, st) * smoothstep(0.30, 0.75, wet) * (1.0 - smoothstep(0.012, 0.03, fw));
  float dn_ = smoothstep(0.72, 0.98, R), bd_ = wet > 0.25 ? max(bead(ps, 21.0, mix(0.97, 0.91, dn_), fw), max(bead(ps + 3.3, 34.0, mix(0.93, 0.83, dn_), fw), bead(ps + 8.1, 55.0, mix(0.87, 0.75, dn_), fw))) * smoothstep(0.25, 0.6, wet) : 0.0;
  gBmp += rv * 0.0012; gDrp = (rv * 0.0014 + bd_ * 0.62) * gSkn; float dr = clamp(rv + smoothstep(0.0, 0.0008, bd_), 0.0, 1.0);
  c = mix(c, c * mix(vec3(0.86, 0.84, 0.82), vec3(0.955, 0.94, 0.925), lt), wet * 0.4);
  float r1 = rgh_ + 0.05 + (n3 - 0.5) * 0.22 + (n2 - 0.5) * 0.12 - 0.12 * oil; r1 = mix(r1, 0.27 + 0.10 * (n3 - 0.5), wet * 0.42); r1 = mix(r1, 0.10, dr * 0.85);
  diffuseColor.rgb = mix(c0, c, gSkn); rgh_ = mix(rgh_, clamp(r1, 0.09, 0.75), gSkn); gBmp *= gSkn;
}
`;
export const SKIN_NORMAL = "#include <normal_fragment_maps>\ngN0 = normal; if (gSkn > 0.01) { gDn = bumpN(-vViewPosition, normal, gBmp, faceDirection); normal = gDrp > 0.0 || sfw_ < 0.02 ? bumpN(-vViewPosition, normal, gBmp + gDrp, faceDirection) : gDn; } else gDn = normal; if (gSok != 0.0) { normal = bumpN(-vViewPosition, normal, gSok, faceDirection); gDn = normal; }";
/* krople są przezroczyste: rozproszone światło liczy się ze skóry pod nimi (gDn), kropla daje tylko odblask i jaśniejszy brzeg po przeciwnej stronie;
   miękki, cieplejszy przejaw światła na granicy cienia (światło wnika w skórę): łagodniejszy spadek, najdłużej dla czerwieni */
export const SKIN_LIGHTS = ShaderChunk.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );",
  "{ float nb_ = saturate(dot(gDn, directLight.direction)), ns_ = dot(gN0, directLight.direction); vec3 w_ = gSkn * vec3(0.20, 0.085, 0.05), ex_ = max(vec3(0.0), (vec3(ns_) + w_) / (1.0 + w_) - vec3(max(ns_, 0.0))); vec3 wr_ = (vec3(nb_) + ex_) * (1.0 - 0.25 * w_); wr_ *= 1.0 + 0.9 * max(0.0, dot(gDn - geometryNormal, directLight.direction)); reflectedLight.directDiffuse += wr_ * directLight.color * diffuseBRDF * (1.0 - F); }");
