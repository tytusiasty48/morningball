/* Kibice 3D: siedzące postacie (tułów, głowa, włosy, ręce, nogi) na schodkowych trybunach i przy parkiecie.
   Wszystko jako InstancedMesh (kilka wywołań rysowania na tysiące osób); ruch w shaderze: lekkie kołysanie,
   po koszu wstają i podnoszą ręce kibice drużyny, która trafiła. Bliżej boiska więcej szczegółów, wyżej prościej i ciemniej. */
import {BoxGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, Vector2, BufferGeometry, Float32BufferAttribute, InstancedMesh, InstancedBufferAttribute,
  MeshLambertMaterial, Matrix4, Quaternion, Vector3, Color, Group, Mesh, DoubleSide} from "three";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const CROWD = {time: {value: 0}, cheer: {value: 0}, home: {value: 1}};

const M4 = new Matrix4(), Q = new Quaternion(), S = new Vector3(), Pv = new Vector3(), UP = new Vector3(0, 1, 0), C = new Color();
function T(g, x, y, z, rx, sx, sy, sz) { // przesunięcie, obrót wokół X i skala gotowej geometrii
  Q.setFromAxisAngle(new Vector3(1, 0, 0), rx || 0); S.set(sx || 1, sy || 1, sz || 1); Pv.set(x, y, z);
  return g.applyMatrix4(M4.compose(Pv, Q, S));
}
const box = (w, h, d, x, y, z, rx) => T(new BoxGeometry(w, h, d), x, y, z, rx);
const strip = (g) => { g.deleteAttribute("uv"); return g; };
const merge = (list) => mergeGeometries(list.map(strip));

/* postać siedząca, przód = +Z, siedzisko na wysokości 1,55 stopy nad stopniem; ramiona obracają się wokół osi barków (y 2,92).
   Cała postać to jedna geometria: każdy wierzchołek ma numer koloru (koszulka, skóra, włosy, spodnie, buty, rękaw)
   i grupę ruchu (0 tułów i głowa, 1 ręce, 2 uda, 3 podudzia i buty). Kolory osoby idą jako atrybuty instancji,
   więc jedna misa trybun to jedno wywołanie rysowania na poziom szczegółów. */
const V = (x, y, z) => new Vector3(x, y, z);
function tag(g, id, mg) {
  strip(g); const n = g.attributes.position.count, a = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { a[i * 2] = id; a[i * 2 + 1] = mg; }
  g.setAttribute("aPart", new Float32BufferAttribute(a, 2));
  return g;
}
function limb(a, b, r0, r1, seg, cap) { // walec od punktu a do b (promień r0 przy a, r1 przy b)
  const d = new Vector3().subVectors(b, a), L = d.length(), g = new CylinderGeometry(r1, r0, L, seg, 1, !cap);
  Q.setFromUnitVectors(UP, d.normalize()); Pv.addVectors(a, b).multiplyScalar(0.5); S.set(1, 1, 1);
  return g.applyMatrix4(M4.compose(Pv, Q, S));
}
const lathe = (pts, seg) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg);
function box4(w, h, d, x, y, z) { // prostopadłościan bez spodu i tyłu (tych ścian kamera nigdy nie widzi)
  const g = box(w, h, d, x, y, z), ix = Array.from(g.index.array);
  g.clearGroups(); g.setIndex([...ix.slice(0, 18), ...ix.slice(24, 30)]);
  return g;
}
function figure(detail) {
  const P = [];
  if (detail === 2) { // daleko: proste bryły
    P.push(tag(box4(0.85, 1.4, 0.55, 0, 2.3, -0.05), 0, 0), tag(new SphereGeometry(0.31, 5, 3).translate(0, 3.3, 0), 1, 0),
      tag(box4(0.8, 0.35, 1.0, 0, 1.62, 0.4), 3, 2), tag(box4(0.7, 1.3, 0.3, 0, 0.9, 0.95), 3, 3));
    return mergeGeometries(P);
  }
  const d0 = detail === 0, seg = d0 ? 7 : 6, ls = d0 ? 6 : 5;
  // tułów: zaokrąglone barki, szersza klatka, węższa talia (profil obracany wokół osi Y, spłaszczony przód-tył)
  P.push(tag(T(lathe(d0 ? [[0.05, 0], [0.35, 0.04], [0.385, 0.5], [0.45, 1.12], [0.37, 1.32], [0.13, 1.39]] : [[0.05, 0], [0.36, 0.05], [0.41, 0.62], [0.45, 1.12], [0.3, 1.36]], seg),
    0, 1.64, -0.06, -0.07, 1, 1, 0.62), 0, 0));
  P.push(tag(T(new SphereGeometry(0.29, seg, 5), 0, 3.38, -0.02, 0, 1, 1.12, 1), 1, 0)); // głowa
  P.push(tag(T(new SphereGeometry(0.305, seg, 2, 0, Math.PI * 2, 0, Math.PI * 0.42), 0, 3.41, -0.05, 0, 1, 1.12, 1), 2, 0)); // włosy
  if (d0) P.push(tag(limb(V(0, 2.94, -0.08), V(0, 3.2, -0.05), 0.12, 0.11, 6, false), 1, 0)); // szyja
  for (const s of [1, -1]) {
    if (d0) {
      P.push(tag(limb(V(s * 0.5, 2.9, -0.04), V(s * 0.54, 2.5, -0.02), 0.115, 0.105, ls, false), 0, 1)); // krótki rękaw
      P.push(tag(limb(V(s * 0.54, 2.52, -0.02), V(s * 0.56, 1.98, 0.0), 0.1, 0.09, ls, false), 5, 1)); // ramię
      P.push(tag(T(new SphereGeometry(0.1, 5, 2), s * 0.47, 1.95, 0.88, 0, 0.75, 0.55, 1.2), 1, 1)); // dłoń
    } else P.push(tag(limb(V(s * 0.52, 2.9, -0.03), V(s * 0.56, 1.98, 0.0), 0.11, 0.09, ls, false), 5, 1));
    P.push(tag(limb(V(s * 0.56, 1.98, -0.06), V(s * 0.48, 1.96, 0.8), 0.085, 0.07, ls, false), 5, 1)); // przedramię na kolanach
    P.push(tag(limb(V(s * 0.21, 1.68, -0.05), V(s * 0.22, 1.68, 1.0), 0.16, 0.14, ls, false), 3, 2)); // udo
    P.push(tag(limb(V(s * 0.22, 1.84, 1.0), V(s * 0.22, d0 ? 0.16 : 0.08, 1.04), 0.125, 0.1, ls, d0), 3, 3)); // podudzie
    if (d0) P.push(tag(box(0.22, 0.16, 0.46, s * 0.22, 0.08, 1.12), 4, 3)); // but
  }
  return mergeGeometries(P);
}
const SEAT = () => merge([box(1.5, 0.22, 1.2, 0, 1.42, -0.12), box(1.5, 1.25, 0.16, 0, 2.12, -0.8)]);

/* materiał z ruchem w shaderze; uSelf: własne „światło” (jak tłum oświetlony przez kamery), żeby kibiców było widać w ciemnej hali.
   Po koszu kibice drużyny wstają (udo obraca się wokół kolana do pionu, tułów idzie w górę i do przodu), większość podnosi ręce,
   co trzeci klaszcze (ręce przed sobą, dłonie się schodzą), część podskakuje. */
function mat(self) {
  const m = new MeshLambertMaterial({color: "#ffffff"});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = CROWD.time; sh.uniforms.uCheer = CROWD.cheer; sh.uniforms.uHome = CROWD.home; sh.uniforms.uSelf = {value: self};
    sh.vertexShader = `attribute vec2 aPart;
attribute vec4 c0;
attribute vec4 c1;
attribute vec4 c2;
attribute vec4 c3;
uniform float uTime;
uniform float uCheer;
uniform float uHome;
varying vec3 vCol;
vec3 rotX(vec3 v, float t) { float c = cos(t), s = sin(t); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
` + sh.vertexShader.replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
      vec2 aPh = vec2(c0.w, c1.w);
      int cid = int(aPart.x + 0.5), mg = int(aPart.y + 0.5), fl = int(c2.w + 0.5);
      float lsl = float(fl & 1), bald = float((fl >> 1) & 1), wsh = step(fract(aPh.x * 13.7), 0.35);
      vCol = cid == 0 ? c0.rgb : cid == 1 ? c1.rgb : cid == 2 ? c2.rgb : cid == 3 ? c3.rgb : cid == 4 ? mix(vec3(0.05), vec3(0.75), wsh) * c3.w : mix(c1.rgb, c0.rgb, lsl);
      float wgt = aPh.y > 1.5 ? 0.0 : mix(1.0 - aPh.y, aPh.y, uHome) * step(0.18, fract(aPh.x * 7.31)); // 2 = neutralni (stolik, fotoreporterzy)
      float ch = uCheer * wgt;
      float bob = sin(uTime * 1.6 + aPh.x * 6.2831) * 0.03;
      float clap = step(fract(aPh.x * 3.7), 0.33);
      float ang = mix(-ch * (2.35 + 0.45 * sin(aPh.x * 17.0)) - ch * 0.3 * sin(uTime * 11.0 + aPh.x * 9.0),
                      -ch * (1.3 + 0.22 * sin(uTime * 17.0 + aPh.x * 23.0)), clap);
      float sq = 1.0 - clap * ch * (0.5 + 0.3 * sin(uTime * 17.0 + aPh.x * 23.0));
      float th = ch * 1.45;
      float jump = ch * 0.28 * max(0.0, sin(uTime * 9.0 + aPh.x * 6.2831)) * step(0.5, fract(aPh.x * 3.3));
      if (mg == 1) objectNormal = rotX(objectNormal, ang);
      if (mg == 2) objectNormal = rotX(objectNormal, th);`).replace("#include <begin_vertex>", `#include <begin_vertex>
      if (cid == 2 && bald > 0.5) transformed = vec3(0.0, 3.3, 0.0);
      if (mg == 1) { vec3 q = transformed - vec3(0.0, 2.92, 0.0); q.x *= mix(1.0, sq, clamp(length(q.yz) / 1.1, 0.0, 1.0)); transformed = vec3(0.0, 2.92, 0.0) + rotX(q, ang); }
      if (mg == 2) transformed = vec3(0.0, 1.66, 0.95) + rotX(transformed - vec3(0.0, 1.66, 0.95), th);
      if (mg <= 1) transformed += vec3(0.0, sin(th) + bob, 1.0 - cos(th));
      transformed.y += jump;`);
    sh.fragmentShader = "uniform float uSelf;\nvarying vec3 vCol;\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.rgb *= vCol;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uSelf;");
  };
  return m;
}

/* seats: [{x, y, z, yaw, d (0 blisko, 1 średnio, 2 daleko), fan (1 gospodarze, 0 goście, 2 neutralni), shirt, skin, hair, pants, k (jasność), sc (skala)}] */
export function makeFans(seats, opts) {
  const grp = new Group(), self = opts.self || [0.72, 0.62, 0.48]; // trybuny widoczne jak w transmisji (2K)
  const fr = (x) => x - Math.floor(x);
  // 30.12: trybuny podzielone na sektory (co 20° dookoła boiska), więc karta graficzna liczy tylko te, które widać w kadrze; wcześniej w każdej klatce całą halę (~70% wszystkich trójkątów)
  const NS = 18, sec = (s) => Math.floor(((Math.atan2(s.z - 25, (s.x - 47) * 0.75) / Math.PI + 1) / 2) * NS) % NS, share = (g0) => { const g = new BufferGeometry(); g.setIndex(g0.index); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); return g; };
  const cull = (im) => { im.computeBoundingSphere(); im.boundingSphere.radius += 2.5; im.frustumCulled = true; };
  for (const d of [0, 1, 2]) {
    const all = seats.filter((s) => s.d === d); if (!all.length) continue; const geo0 = figure(d), mt = mat(self[d]);
    for (let q = 0; q < NS; q++) {
    const list = all.filter((s) => sec(s) === q);
    if (!list.length) continue;
    const geo = share(geo0), n = list.length, A = [0, 1, 2, 3].map(() => new Float32Array(n * 4));
    const im = new InstancedMesh(geo, mt, n);
    list.forEach((s, i) => {
      const sc = s.sc || 1, bw = 0.93 + 0.16 * fr(s.ph * 5.31), bh = 0.95 + 0.1 * fr(s.ph * 3.17); // różna budowa i wzrost
      Q.setFromAxisAngle(UP, s.yaw); Pv.set(s.x, s.y, s.z); S.set(sc * bw, sc * bh, sc * bw);
      im.setMatrixAt(i, M4.compose(Pv, Q, S));
      const put = (arr, col, w) => { C.set(col).multiplyScalar(s.k); arr[i * 4] = C.r; arr[i * 4 + 1] = C.g; arr[i * 4 + 2] = C.b; arr[i * 4 + 3] = w; };
      put(A[0], s.shirt, s.ph); put(A[1], s.skin, s.fan); put(A[2], s.hair, (s.sleeve ? 1 : 0) + (s.bald ? 2 : 0)); put(A[3], s.pants, s.k);
    });
    A.forEach((a, j) => geo.setAttribute("c" + j, new InstancedBufferAttribute(a, 4)));
    cull(im); im.castShadow = !!opts.shadow && d === 0; im.receiveShadow = false;
    grp.add(im); }
  }
  if (opts.chairs) { // krzesła pod wszystkimi miejscami (także pustymi) w dolnej części
    const geo = SEAT(), m = new MeshLambertMaterial({color: opts.chairCol || "#1a2030"});
    for (let q = 0; q < NS; q++) { const ch = opts.chairs.filter((s) => sec(s) === q); if (!ch.length) continue; const im = new InstancedMesh(geo, m, ch.length);
      ch.forEach((s, i) => { Q.setFromAxisAngle(UP, s.yaw); Pv.set(s.x, s.y, s.z); S.set(1, 1, 1); im.setMatrixAt(i, M4.compose(Pv, Q, S)); });
      cull(im); grp.add(im); }
  }
  return grp;
}

/* — rozmieszczenie: rzędy po zaokrąglonym prostokącie wokół boiska — */
function ring(hw, hd, rad) { // zamknięta droga: 4 narożniki po 24 odcinki (ta sama liczba punktów dla każdego rzędu)
  const pts = [], cx = 47, cz = 25, n = 24, segs = [[hw - rad, hd - rad, 0], [-(hw - rad), hd - rad, Math.PI / 2], [-(hw - rad), -(hd - rad), Math.PI], [hw - rad, -(hd - rad), Math.PI * 1.5]];
  for (const [ox, oz, a0] of segs) for (let k = 0; k <= n; k++) { const a = a0 + (Math.PI / 2) * k / n; pts.push([cx + ox + rad * Math.cos(a), cz + oz + rad * Math.sin(a), a]); }
  pts.push(pts[0]);
  return pts;
}
function sample(pts, step, off) { // punkty co „step” stóp wzdłuż drogi, z kierunkiem do środka hali
  const out = []; let acc = off;
  for (let i = 1; i < pts.length; i++) {
    const [x0, z0] = pts[i - 1], [x1, z1] = pts[i], L = Math.hypot(x1 - x0, z1 - z0);
    if (L < 1e-6) continue;
    while (acc <= L) {
      const u = acc / L, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u;
      let nx = -(z1 - z0) / L, nz = (x1 - x0) / L;
      if (nx * (47 - x) + nz * (25 - z) < 0) { nx = -nx; nz = -nz; }
      out.push({x, z, nx, nz});
      acc += step;
    }
    acc -= L;
  }
  return out;
}
function aisle(p) { // przejścia między sektorami: wzdłuż prostych co 22 stopy, w narożnikach co 24 stopy łuku
  const dx = Math.abs(p.x - 47), dz = Math.abs(p.z - 25);
  if (dx < 54 && dz > 30) return (dx % 22) < 1.7;
  if (dz < 32 && dx > 52) return (dz % 22) < 1.7;
  return ((Math.atan2(p.z - 25, p.x - 47) * 60) % 24 + 24) % 24 < 1.7;
}

export function bowlLayout(cfg, rnd, pal) {
  const seats = [], chairs = [], steps = [];
  const {hw, hd, rad, depth, y0, y1, rows, sp, occ, detail, k0, k1} = cfg, rd = depth / rows, rise = (y1 - y0) / rows;
  for (let i = 0; i < rows; i++) {
    const y = y0 + i * rise, off = i * rd, pts = ring(hw + off + 1.15, hd + off + 1.15, rad + off + 1.15);
    const u = i / Math.max(1, rows - 1), k = k0 + (k1 - k0) * u, o = occ[0] + (occ[1] - occ[0]) * u;
    for (const p of sample(pts, sp, (i % 2) * sp * 0.5)) {
      if (aisle(p)) continue;
      const yaw = Math.atan2(p.nx, p.nz);
      if (cfg.chairs && i < cfg.chairs) chairs.push({x: p.x, y, z: p.z, yaw});
      if (rnd() > o) continue;
      seats.push(person(p.x, y, p.z, yaw + (rnd() - 0.5) * 0.3, i < detail[0] ? 0 : (i < detail[1] ? 1 : 2), k, rnd, pal));
    }
    steps.push([hw + off, hd + off, rad + off, y, y + rise, rd]);
  }
  return {seats, chairs, steps};
}

export function person(x, y, z, yaw, d, k, rnd, pal) {
  const away = rnd() < pal.awayShare;
  const shirt = away ? pal.away[Math.floor(rnd() * pal.away.length)] : (rnd() < 0.42 ? pal.home[Math.floor(rnd() * pal.home.length)] : pal.mix[Math.floor(rnd() * pal.mix.length)]);
  return {x, y, z, yaw, d, k, ph: rnd(), fan: away ? 0 : 1, shirt, skin: pal.skin[Math.floor(rnd() * pal.skin.length)],
    hair: pal.hair[Math.floor(rnd() * pal.hair.length)], pants: pal.pants[Math.floor(rnd() * pal.pants.length)], sleeve: rnd() < 0.45, bald: rnd() < 0.12};
}

/* stopnie trybun (podest + podstopnica) jako jedna geometria na misę */
export function stepsMesh(steps, color) {
  const pos = [], idx = [];
  for (const [hw, hd, rad, ya, yb, rd] of steps) {
    const A = ring(hw, hd, rad), B = ring(hw + rd, hd + rd, rad + rd), n = Math.min(A.length, B.length), base = pos.length / 3;
    for (let i = 0; i < n; i++) pos.push(A[i][0], ya, A[i][1], B[i][0], ya, B[i][1], B[i][0], yb, B[i][1]);
    for (let i = 0; i < n - 1; i++) { const a = base + i * 3, b = a + 3; idx.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1); }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new MeshLambertMaterial({color, side: DoubleSide});
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * 0.35;"); };
  return new Mesh(g, m);
}
