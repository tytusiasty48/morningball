/* Kibice 3D: siedzące postacie (tułów, głowa, włosy, ręce, nogi) na schodkowych trybunach i przy parkiecie.
   Wszystko jako InstancedMesh (kilka wywołań rysowania na tysiące osób); ruch w shaderze: lekkie kołysanie,
   po koszu wstają i podnoszą ręce kibice drużyny, która trafiła. Bliżej boiska więcej szczegółów, wyżej prościej i ciemniej. */
import {BoxGeometry, CylinderGeometry, SphereGeometry, BufferGeometry, Float32BufferAttribute, InstancedMesh, InstancedBufferAttribute,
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

/* postać siedząca, przód = +Z, siedzisko na wysokości 1,55 stopy nad stopniem; ramiona obracają się wokół osi barków (y 2,92) */
function figure(detail) {
  if (detail === 2) return { // daleko: prosta bryła
    body: merge([box(0.85, 1.4, 0.55, 0, 2.3, -0.05), box(0.8, 0.35, 1.0, 0, 1.62, 0.4), box(0.7, 1.3, 0.3, 0, 0.9, 0.95)]),
    head: strip(new SphereGeometry(0.31, 6, 4)).translate(0, 3.3, 0),
  };
  const torso = strip(new CylinderGeometry(0.43, 0.36, 1.3, 7)); T(torso, 0, 2.33, -0.06, -0.07, 1, 1, 0.64);
  const legs = merge([box(0.34, 0.3, 1.2, 0.24, 1.66, 0.42), box(0.34, 0.3, 1.2, -0.24, 1.66, 0.42),
    box(0.3, 1.62, 0.34, 0.24, 0.82, 1.04), box(0.3, 1.62, 0.34, -0.24, 0.82, 1.04)]);
  const head = strip(new SphereGeometry(0.3, detail ? 7 : 8, detail ? 5 : 6)).translate(0, 3.36, 0);
  const g = {torso, legs, head};
  if (detail === 0) {
    g.hair = strip(new SphereGeometry(0.315, 8, 3, 0, Math.PI * 2, 0, Math.PI * 0.42)).translate(0, 3.38, -0.03);
    g.arms = merge([box(0.21, 0.95, 0.22, 0.56, 2.45, 0.02), box(0.21, 0.95, 0.22, -0.56, 2.45, 0.02),
      box(0.19, 0.19, 0.86, 0.5, 1.98, 0.4), box(0.19, 0.19, 0.86, -0.5, 1.98, 0.4)]);
  } else {
    g.torso = merge([torso, box(0.2, 0.9, 0.22, 0.55, 2.45, 0.02), box(0.2, 0.9, 0.22, -0.55, 2.45, 0.02)]);
  }
  return g;
}
const SEAT = () => merge([box(1.5, 0.22, 1.2, 0, 1.42, -0.12), box(1.5, 1.25, 0.16, 0, 2.12, -0.8)]);

/* materiał z ruchem w shaderze; uSelf: własne „światło” (jak tłum oświetlony przez kamery), żeby kibiców było widać w ciemnej hali */
function mat(kind, self) {
  const m = new MeshLambertMaterial({color: "#ffffff"});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = CROWD.time; sh.uniforms.uCheer = CROWD.cheer; sh.uniforms.uHome = CROWD.home; sh.uniforms.uSelf = {value: self};
    // reakcje: większość podnosi ręce, co trzeci klaszcze (ręce przed sobą, szybki rytm)
    const arms = kind === "arms" ? `
      float clap = step(fract(aPh.x * 3.7), 0.33);
      float ang = mix(-ch * (2.35 + 0.45 * sin(aPh.x * 17.0)) - ch * 0.3 * sin(uTime * 11.0 + aPh.x * 9.0),
                      -ch * (1.3 + 0.22 * sin(uTime * 17.0 + aPh.x * 23.0)), clap);
      vec3 q = transformed - vec3(0.0, 2.92, 0.0);
      transformed = vec3(0.0, 2.92, 0.0) + vec3(q.x, q.y * cos(ang) - q.z * sin(ang), q.y * sin(ang) + q.z * cos(ang));` : "";
    const lift = kind === "legs" || kind === "seat" ? (kind === "legs" ? "transformed.y += ch * 0.42 * step(1.2, transformed.y);" : "")
      : "transformed.y += bob + ch * (0.85 + 0.35 * max(0.0, sin(uTime * 9.0 + aPh.x * 6.2831)));";
    sh.vertexShader = "attribute vec2 aPh;\nuniform float uTime;\nuniform float uCheer;\nuniform float uHome;\n" + sh.vertexShader.replace("#include <begin_vertex>", `
      vec3 transformed = vec3(position);
      float w = aPh.y > 1.5 ? 0.0 : mix(1.0 - aPh.y, aPh.y, uHome) * step(0.18, fract(aPh.x * 7.31)); // 2 = neutralni (stolik sędziowski)
      float ch = uCheer * w;
      float bob = sin(uTime * 1.6 + aPh.x * 6.2831) * 0.03;
      ${arms}
      ${lift}`);
    sh.fragmentShader = "uniform float uSelf;\n" + sh.fragmentShader.replace("#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uSelf;");
  };
  return m;
}

/* seats: [{x, y, z, yaw, d (0 blisko, 1 średnio, 2 daleko), fan (1 gospodarze, 0 goście, 2 neutralni), shirt, skin, hair, pants, k (jasność), sc (skala)}] */
export function makeFans(seats, opts) {
  const grp = new Group(), self = opts.self || [0.72, 0.62, 0.48]; // trybuny widoczne jak w transmisji (2K)
  for (const d of [0, 1, 2]) {
    const list = seats.filter((s) => s.d === d);
    if (!list.length) continue;
    const parts = figure(d), n = list.length, ph = new Float32Array(n * 2);
    list.forEach((s, i) => { ph[i * 2] = s.ph; ph[i * 2 + 1] = s.fan; });
    for (const k in parts) {
      const geo = parts[k];
      geo.setAttribute("aPh", new InstancedBufferAttribute(ph, 2));
      const im = new InstancedMesh(geo, mat(k === "arms" ? "arms" : (k === "legs" ? "legs" : "body"), self[d]), n);
      list.forEach((s, i) => {
        Q.setFromAxisAngle(UP, s.yaw); Pv.set(s.x, s.y, s.z); S.setScalar(s.sc || 1);
        im.setMatrixAt(i, M4.compose(Pv, Q, S));
        const col = k === "head" ? s.skin : (k === "hair" ? s.hair : (k === "legs" ? s.pants : (k === "arms" ? (s.sleeve ? s.shirt : s.skin) : s.shirt)));
        im.setColorAt(i, C.set(col).multiplyScalar(s.k));
        if (k === "hair" && s.bald) im.setMatrixAt(i, M4.makeScale(0, 0, 0));
      });
      im.frustumCulled = false; im.castShadow = !!opts.shadow && d === 0; im.receiveShadow = false;
      grp.add(im);
    }
  }
  if (opts.chairs) { // krzesła pod wszystkimi miejscami (także pustymi) w dolnej części
    const ch = opts.chairs, geo = SEAT(), m = new MeshLambertMaterial({color: opts.chairCol || "#1a2030"});
    const im = new InstancedMesh(geo, m, ch.length);
    ch.forEach((s, i) => { Q.setFromAxisAngle(UP, s.yaw); Pv.set(s.x, s.y, s.z); S.set(1, 1, 1); im.setMatrixAt(i, M4.compose(Pv, Q, S)); });
    im.frustumCulled = false; grp.add(im);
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
