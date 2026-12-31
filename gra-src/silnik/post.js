/* Obraz jak z kamery (30.12, etap 4). Scena rysuje się do bufora z głębią, a dopiero potem na ekran:
   — nieostre tło: wszystko wyraźnie dalej niż zawodnik w centrum ujęcia (trybuny, ławki, koniec parkietu) rozmywa się jak w obiektywie; zawodnicy zostają ostrzy,
   — lekka poświata jasnych miejsc (lampy, pasy LED, mokra skóra),
   — kolory: kontrast, nasycenie i ściemnienie brzegów kadru.
   Rozmycie i poświata liczą się w ćwiartce rozdzielczości, więc kosztują mało. Bez bufora zmiennoprzecinkowego (stare telefony) scena rysuje się jak dotąd. */
import {WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, LinearFilter, NearestFilter, ShaderMaterial, Mesh, BufferGeometry, Float32BufferAttribute, Scene, Camera, Vector2, Vector3, Vector4, NoBlending} from "three";

const TAPS = 26, GA = 2.39996323;
const VS = "varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }";
const DEPTH = `uniform sampler2D tDepth; uniform vec2 nf; uniform vec3 foc; // foc: odległość ostrości, siła, zapas ostrości (stopy)
float viewZ(vec2 u) { float d = texture2D(tDepth, u).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }
float coc(float z) { return clamp(foc.y * (z - foc.x - foc.z) / z, 0.0, 1.0); }`;

export function makePost(renderer, samples) {
  const gl = renderer.getContext(); if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) return null;
  const o = {type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false};
  const rt = new WebGLRenderTarget(4, 4, {type: HalfFloatType, samples: samples == null ? 4 : samples, minFilter: LinearFilter, magFilter: LinearFilter}); rt.depthTexture = new DepthTexture(4, 4, UnsignedIntType); rt.depthTexture.minFilter = rt.depthTexture.magFilter = NearestFilter;
  const A = new WebGLRenderTarget(4, 4, o), B = new WebGLRenderTarget(4, 4, o), G1 = new WebGLRenderTarget(4, 4, o), G2 = new WebGLRenderTarget(4, 4, o);
  const cam = new Camera(), sc = new Scene(), tri = new BufferGeometry(); tri.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const quad = new Mesh(tri, null); quad.frustumCulled = false; sc.add(quad);
  const U = {tDepth: {value: rt.depthTexture}, nf: {value: new Vector2(0.5, 900)}, foc: {value: new Vector3(20, 0, 6)}};
  const mat = (fs, un, tm) => new ShaderMaterial({vertexShader: VS, fragmentShader: "varying vec2 vUv;\n" + fs, uniforms: un, depthTest: false, depthWrite: false, blending: NoBlending, toneMapped: !!tm});
  // ćwiartka: kolor ważony nieostrością, żeby ostre postacie nie wylewały się na tło
  const mDown = mat(`${DEPTH} uniform sampler2D tCol; uniform vec2 px; void main() { vec3 s = vec3(0.0); float w = 0.0, m = 0.0;
 for (int i = 0; i < 4; i++) { vec2 u = vUv + vec2(i % 2 == 0 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * px; float c = coc(viewZ(u)), k = c + 1e-3; vec3 q = min(max(texture2D(tCol, u).rgb, 0.0), vec3(16.0)); k /= 1.0 + 0.35 * max(q.r, max(q.g, q.b)); s += q * k; w += k; m += c; }
 gl_FragColor = vec4(s / w, m * 0.25); }`, {...U, tCol: {value: rt.texture}, px: {value: new Vector2()}});
  // krążek rozmycia: punkty na złotej spirali; próbka liczy się tylko wtedy, gdy sama jest tak nieostra, że sięga do tego piksela
  const mBlur = mat(`uniform sampler2D tA; uniform vec2 px; uniform float rad; void main() { vec4 c = texture2D(tA, vUv); vec3 s = c.rgb * (c.a + 1e-3); float w = c.a + 1e-3;
 for (int i = 1; i <= ${TAPS}; i++) { float r = sqrt(float(i) / ${TAPS}.0), a = float(i) * ${GA}; vec4 q = texture2D(tA, vUv + vec2(cos(a), sin(a)) * r * rad * px); float k = q.a * smoothstep(r - 0.12, r + 0.12, q.a + 0.02) + 1e-4; s += q.rgb * k; w += k; }
 gl_FragColor = vec4(s / w, c.a); }`, {tA: {value: A.texture}, px: {value: new Vector2()}, rad: {value: 6}});
  // drugie, małe rozmycie: wypełnia przerwy między próbkami krążka (bez niego tło było ziarniste)
  const mFill = mat(`uniform sampler2D tA; uniform vec2 px; uniform float rad; void main() { vec4 c = texture2D(tA, vUv); vec3 s = c.rgb; float w = 1.0;
 for (int i = 0; i < 8; i++) { float a = float(i) * 0.7853982 + 0.39; vec4 q = texture2D(tA, vUv + vec2(cos(a), sin(a)) * (i % 2 == 0 ? 0.42 : 0.24) * rad * px * max(c.a, 0.15)); float k = smoothstep(0.0, 0.2, q.a) + 0.02; s += q.rgb * k; w += k; } gl_FragColor = vec4(s / w, 1.0); }`, {tA: {value: B.texture}, px: {value: new Vector2()}, rad: {value: 6}});
  const mGlow = mat(`uniform sampler2D tCol; uniform vec2 px; void main() { vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) { vec3 c = min(texture2D(tCol, vUv + vec2(i % 2 == 0 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * px * 2.0).rgb, vec3(6.0)); c = max(c, 0.0); float l = max(c.r, max(c.g, c.b)); s += c * smoothstep(1.15, 2.4, l); } gl_FragColor = vec4(s * 0.25, 1.0); }`, {tCol: {value: rt.texture}, px: {value: new Vector2()}});
  const mGau = mat(`uniform sampler2D tA; uniform vec2 dir; void main() { vec3 s = texture2D(tA, vUv).rgb * 0.204; s += (texture2D(tA, vUv + dir * 1.41).rgb + texture2D(tA, vUv - dir * 1.41).rgb) * 0.304; s += (texture2D(tA, vUv + dir * 3.29).rgb + texture2D(tA, vUv - dir * 3.29).rgb) * 0.094; gl_FragColor = vec4(s, 1.0); }`, {tA: {value: null}, dir: {value: new Vector2()}});
  const mOut = mat(`${DEPTH} uniform sampler2D tCol, tB, tG; uniform vec2 bpx; uniform vec4 grd; uniform float seed; // grd: poświata, kontrast, nasycenie, winieta
void main() {
 vec3 c = min(max(texture2D(tCol, vUv).rgb, 0.0), vec3(64.0)); // max(NaN, 0) = 0
 if (foc.y > 0.0) { float k = smoothstep(0.03, 0.22, coc(viewZ(vUv))); if (k > 0.0) { vec3 b = (texture2D(tB, vUv + bpx * vec2(0.5, 0.25)).rgb + texture2D(tB, vUv + bpx * vec2(-0.25, 0.5)).rgb + texture2D(tB, vUv + bpx * vec2(-0.5, -0.25)).rgb + texture2D(tB, vUv + bpx * vec2(0.25, -0.5)).rgb) * 0.25; c = mix(c, b, k); } }
 c += texture2D(tG, vUv).rgb * grd.x; gl_FragColor = vec4(c, 1.0);
 #include <tonemapping_fragment>
 vec3 t = gl_FragColor.rgb; float l = dot(t, vec3(0.2126, 0.7152, 0.0722)); t = max(mix(vec3(l), t, grd.z), 0.0); 
 vec2 q = vUv - 0.5; t *= 1.0 - grd.w * smoothstep(0.35, 0.95, length(q * vec2(1.0, 0.92)) * 1.35); gl_FragColor.rgb = t;
 #include <colorspace_fragment>
 { vec3 e = clamp(gl_FragColor.rgb, 0.0, 1.0); gl_FragColor.rgb = mix(e, e * e * (3.0 - 2.0 * e), grd.y); } // krzywa S w wartościach ekranowych
 gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; // drobny szum: gładkie przejścia w ciemnym tle
}`, {...U, tCol: {value: rt.texture}, tB: {value: A.texture}, tG: {value: G2.texture}, bpx: {value: new Vector2()}, grd: {value: new Vector4(0.35, 0.16, 1.0, 0.14)}, seed: {value: 0}}, true);
  // sprawdzian głębi (raz, po pierwszym kadrze): gdy przeglądarka nie oddaje prawdziwych odległości, obraz zostaje ostry zamiast rozmyty w całości
  const mChk = mat(`${DEPTH} void main() { float z = viewZ(vUv); gl_FragColor = vec4(z / 255.0, step(1.0, z), 0.0, 1.0); }`, U), T8 = new WebGLRenderTarget(12, 12, {depthBuffer: false}); let seen = 0, okZ = true, okI = true, lvl = 2;
  function check() { const b = new Uint8Array(12 * 12 * 4); pass(mChk, T8); try { renderer.readRenderTargetPixels(T8, 0, 0, 12, 12, b); } catch (e) { return; } let lo = 255, hi = 0; for (let i = 0; i < b.length; i += 4) { lo = Math.min(lo, b[i]); hi = Math.max(hi, b[i]); } okZ = hi - lo > 6 && lo < 200; }
  // sprawdzian obrazu (raz): gdy bufor zmiennoprzecinkowy nie działa, kadr byłby czarny albo jednolity → scena rysuje się dalej wprost na ekran
  function look() { const b = new Uint8Array(12 * 12 * 4); pass(mOut, T8); try { renderer.readRenderTargetPixels(T8, 0, 0, 12, 12, b); } catch (e) { return; } let lo = 255, hi = 0; for (let i = 0; i < b.length; i++) if (i % 4 < 3) { lo = Math.min(lo, b[i]); hi = Math.max(hi, b[i]); } okI = hi > 24 && hi - lo > 12; }
  /* shadery obróbki kompilowane razem ze sceną, a nie dopiero przy pierwszej powtórce; mOut ma dwie odmiany: na ekran i do sprawdzianu obrazu */
  function compile() { const l = [[mDown, A], [mBlur, A], [mFill, A], [mGlow, G1], [mGau, G1], [mChk, T8], [mOut, T8], [mOut, null]]; return Promise.all(l.map(([m, t]) => { quad.material = m; renderer.setRenderTarget(t); return renderer.compileAsync(sc, cam); })).then(() => null, () => null); }
  let W = 4, H = 4; const pass = (m, t) => { quad.material = m; renderer.setRenderTarget(t); renderer.render(sc, cam); };
  return {
    rt, compile, grade: mOut.uniforms.grd.value, get depthOk() { return okZ; }, get imageOk() { return okI; }, set level(l) { lvl = l; }, // poziom 0: bez nieostrości i poświaty (słaby telefon)
    setSize(w, h) { w = Math.max(4, Math.round(w)); h = Math.max(4, Math.round(h)); if (w === W && h === H) return; W = w; H = h; rt.setSize(w, h); const w4 = Math.max(2, w >> 2), h4 = Math.max(2, h >> 2), w8 = Math.max(2, w >> 3), h8 = Math.max(2, h >> 3); A.setSize(w4, h4); B.setSize(w4, h4); G1.setSize(w8, h8); G2.setSize(w8, h8);
      mDown.uniforms.px.value.set(1 / w, 1 / h); mBlur.uniforms.px.value.set(1 / w4, 1 / h4); mFill.uniforms.px.value.set(1 / w4, 1 / h4); mGlow.uniforms.px.value.set(1 / w, 1 / h); mOut.uniforms.bpx.value.set(1 / w4, 1 / h4); },
    /* d: {f: odległość ostrości (stopy), k: siła 0–1, z: zapas ostrości za postacią, r: promień rozmycia w ćwiartce (piksele przy 428 px szerokości kadru)} */
    render(scene, camera, d) {
      const au = renderer.shadowMap.autoUpdate; renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.shadowMap.autoUpdate = false;
      U.nf.value.set(camera.near, camera.far); if (seen < 2 && ++seen === 2) check(); const on = d && d.k > 0.01 && okZ && lvl > 0; U.foc.value.set(on ? d.f : 20, on ? d.k : 0, on ? d.z : 6);
      if (on) { pass(mDown, A); mBlur.uniforms.rad.value = d.r * W / 856; pass(mBlur, B); mFill.uniforms.rad.value = d.r * W / 856; pass(mFill, A); }
      mOut.uniforms.grd.value.x = lvl > 0 ? 0.35 : 0; if (lvl > 0) { pass(mGlow, G1); const w8 = 1 / Math.max(2, W >> 3), h8 = 1 / Math.max(2, H >> 3); mGau.uniforms.tA.value = G1.texture; mGau.uniforms.dir.value.set(w8, 0); pass(mGau, G2); mGau.uniforms.tA.value = G2.texture; mGau.uniforms.dir.value.set(0, h8); pass(mGau, G1); mOut.uniforms.tG.value = G1.texture; }
      mOut.uniforms.seed.value = (mOut.uniforms.seed.value + 7.13) % 97; if (seen === 2) { seen = 3; look(); } pass(mOut, null); renderer.shadowMap.autoUpdate = au;
    },
    dispose() { for (const t of [rt, A, B, G1, G2, T8]) t.dispose(); rt.depthTexture.dispose(); for (const m of [mChk, mDown, mBlur, mFill, mGlow, mGau, mOut]) m.dispose(); tri.dispose(); },
  };
}
