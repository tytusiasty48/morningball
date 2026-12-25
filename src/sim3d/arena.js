/* Hala 3D, etap 1: parkiet gospodarzy (ten sam obraz co w wersji 2,5D), kosze, ciemne trybuny z tłumem
   z tekstury, pasy LED w barwach gospodarzy. Jednostki: stopy; boisko x 0-94, z 0-50, y w górę. */
import {Group, Mesh, PlaneGeometry, BoxGeometry, CylinderGeometry, TorusGeometry, SphereGeometry, BufferGeometry, Float32BufferAttribute,
  InstancedMesh, Matrix4, Quaternion, Vector3, Points, PointsMaterial,
  MeshStandardMaterial, MeshBasicMaterial, LineSegments, LineBasicMaterial, CanvasTexture, SRGBColorSpace,
  RepeatWrapping, AdditiveBlending, DoubleSide, Color} from "three";

function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function rnd(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function tex(c, rep) { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; if (rep) { t.wrapS = RepeatWrapping; } t.anisotropy = 8; return t; }

/* tłum z daleka (styl pierwszej wersji, gęściej): rzędy sylwetek, koszulka + głowa, barwy gospodarzy częściej */
function crowdTexture(home, seed) {
  const W = 1024, H = 512, rows = 24, [c, x] = cv(W, H), r = rnd(seed);
  x.fillStyle = "#07090e"; x.fillRect(0, 0, W, H);
  const pal = [[home[0], 30], [home[1], 14], ["#f4f4f4", 12], ["#1b1d22", 12], ["#c9cdd6", 6], ["#d23b3b", 5], ["#2f6fd6", 5], ["#2e9e5b", 4], ["#e8b931", 4], ["#8a4fd1", 3], ["#e06a1f", 3]];
  const tot = pal.reduce((s, p) => s + p[1], 0);
  const pick = () => { let v = r() * tot; for (const [col, w] of pal) { if ((v -= w) < 0) return col; } return pal[0][0]; };
  const skins = ["#f1c7a5", "#d9a47c", "#b97a52", "#8d5a3b", "#5e3a24", "#3f271a"];
  const rh = H / rows;
  for (let i = 0; i < rows; i++) {
    const y0 = i * rh;
    x.fillStyle = i % 2 ? "#0f131b" : "#0c1017"; x.fillRect(0, y0 + rh * 0.62, W, rh * 0.38);
    let px = (i % 2) * 7 + r() * 5;
    while (px < W + 20) {
      const w = 12 + r() * 5;
      if (r() > 0.06) {
        const cx = px + w / 2, up = r() < 0.06;
        x.fillStyle = pick();
        x.beginPath(); x.roundRect ? x.roundRect(cx - w * 0.42, y0 + rh * 0.34, w * 0.84, rh * 0.62, 4) : x.rect(cx - w * 0.42, y0 + rh * 0.34, w * 0.84, rh * 0.62); x.fill();
        if (up) { x.fillRect(cx - w * 0.5, y0 + rh * 0.04, 2.5, rh * 0.36); x.fillRect(cx + w * 0.42, y0 + rh * 0.04, 2.5, rh * 0.36); }
        x.fillStyle = skins[Math.floor(r() * skins.length)];
        x.beginPath(); x.arc(cx, y0 + rh * 0.26, w * 0.25, 0, Math.PI * 2); x.fill();
      }
      px += w + 1.5 + r() * 2.5;
    }
  }
  return tex(c, true);
}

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
function bowl(hw, hd, rad, depth, y0, y1, n, k0, k1) {  // k0/k1: jasność przedniego i tylnego rzędu (kolory wierzchołków)
  const A = rrect(hw, hd, rad, n), B = rrect(hw + depth, hd + depth, rad + depth, n), pos = [], uv = [], idx = [], col = [];
  let s = 0;
  for (let i = 0; i < A.length; i++) {
    if (i) s += Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]);
    pos.push(A[i][0], y0, A[i][1], B[i][0], y1, B[i][1]);
    uv.push(s / 34, 0, s / 34, 1); col.push(k0, k0, k0, k1, k1, k1);
    if (i) { const a = 2 * (i - 1); idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return {g, len: s};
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

/* siatka: 12 nitek x 7 pierścieni, ukośny splot; góra przypięta do obręczy, ugina się głównie węższy dół */
const NR = 7, NS = 12;
function makeNet(rcx) {
  const base = [];
  for (let k = 0; k < NR; k++) {
    const u = k / (NR - 1), y = 10 - 1.5 * u, rr = 0.75 - 0.29 * Math.pow(u, 0.8);
    for (let j = 0; j < NS; j++) { const a = (j + (k % 2) * 0.5) / NS * Math.PI * 2; base.push([rcx + rr * Math.cos(a), y, 25 + rr * Math.sin(a), u, a, rr]); }
  }
  const idx = [];
  for (let k = 0; k < NR - 1; k++) for (let j = 0; j < NS; j++) {
    const a = k * NS + j, b1 = (k + 1) * NS + j, b2 = (k + 1) * NS + ((j + (k % 2 ? 1 : NS - 1)) % NS);
    idx.push(a, b1, a, b2);
  }
  const pos = new Float32Array(base.length * 3), g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const obj = new LineSegments(g, new LineBasicMaterial({color: "#ffffff", transparent: true, opacity: 0.9}));
  obj.frustumCulled = false;
  const net = {obj, base, rcx};
  deformNet(net, 0, 0, 0, 0);
  return net;
}
/* ox, oz: wychylenie dołu siatki (stopy); bulge: rozepchnięcie przez piłkę; drop: rozciągnięcie w dół */
export function deformNet(net, ox, oz, bulge, drop) {
  const p = net.obj.geometry.attributes.position, b = net.base;
  for (let i = 0; i < b.length; i++) {
    const [x, y, z, u, a, rr] = b[i], w = Math.pow(u, 1.7), rad = rr * (1 + bulge * Math.sin(Math.PI * Math.min(1, u * 1.3)));
    p.setXYZ(i, net.rcx + rad * Math.cos(a) + ox * w, y - drop * w, 25 + rad * Math.sin(a) + oz * w);
    void x; void z;
  }
  p.needsUpdate = true;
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
  const rim = new Mesh(new TorusGeometry(0.75, 0.035, 10, 40), rimM); rim.rotation.x = Math.PI / 2; rim.position.set(47 + s * 41.75, 10, 25); rim.castShadow = true; g.add(rim);
  const br = new Mesh(new BoxGeometry(0.55, 0.12, 0.35), rimM); br.position.set(bx - s * 0.3, 10, 25); g.add(br);
  const net = makeNet(47 + s * 41.75); g.add(net.obj);
  // konstrukcja: podstawa z obiciem w barwach gospodarzy i ramię do tablicy
  const pad = new MeshStandardMaterial({color: padCol, roughness: 0.7});
  const base = new Mesh(new BoxGeometry(4.2, 3.2, 5.2), pad); base.position.set(47 + s * 53.2, 1.6, 25); base.castShadow = true; base.receiveShadow = true; g.add(base);
  const steel = new MeshStandardMaterial({color: "#2a2f38", roughness: 0.5, metalness: 0.6});
  const pole = new Mesh(new BoxGeometry(1.0, 9.5, 1.2), pad); pole.position.set(47 + s * 52.6, 7.8, 25); pole.castShadow = true; g.add(pole);
  const arm = new Mesh(new BoxGeometry(9.6, 0.5, 0.7), steel); arm.position.set(47 + s * 48.0, 12.0, 25); arm.rotation.z = s * 0.12; arm.castShadow = true; g.add(arm);
  return {g, net, rim};
}

function courtside(home, seed) {
  const r = rnd(seed ^ 0x5bd1e995), seats = [];
  for (const [z, face] of [[57.6, -1], [60.2, -1]]) for (let x = 1; x <= 93; x += 2.1) if (r() > 0.08) seats.push([x + (r() - 0.5) * 0.3, z + (z > 59 ? 0.9 : 0), face, z > 59 ? 1.5 : 0]);
  for (const s of [-1, 1]) for (let z = 3; z <= 47; z += 2.2) if (r() > 0.2 && Math.abs(z - 25) > 4.5) seats.push([47 + s * 57.8, z, 0, 0, s]);
  const n = seats.length, grp = new Group();
  const parts = {
    torso: new InstancedMesh(new BoxGeometry(1.0, 1.35, 0.62), new MeshStandardMaterial({roughness: 0.8}), n),
    head: new InstancedMesh(new SphereGeometry(0.33, 12, 10), new MeshStandardMaterial({roughness: 0.65}), n),
    legs: new InstancedMesh(new BoxGeometry(0.9, 0.42, 1.5), new MeshStandardMaterial({color: "#1d2129", roughness: 0.85}), n),
    chair: new InstancedMesh(new BoxGeometry(1.25, 2.2, 1.2), new MeshStandardMaterial({color: "#121722", roughness: 0.6}), n),
  };
  const pal = [home[0], home[1], "#f2f2f2", "#16181d", "#16181d", "#2b2f38", "#8f949e", "#b8322f", "#2f6fd6"];
  const skins = ["#f1c7a5", "#d9a47c", "#b97a52", "#8d5a3b", "#5e3a24", "#3f271a"];
  const m = new Matrix4(), q = new Quaternion(), sc = new Vector3(1, 1, 1), up = new Vector3(0, 1, 0), c = new Color();
  seats.forEach(([x, z, face, lift, endS], i) => {
    const yaw = endS ? (endS > 0 ? -Math.PI / 2 : Math.PI / 2) : (face < 0 ? Math.PI : 0);
    q.setFromAxisAngle(up, yaw + (r() - 0.5) * 0.25);
    const fwd = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), at = (dx, y, dz) => new Vector3(x + fwd.x * dz, y + lift, z + fwd.z * dz);
    m.compose(at(0, 1.1, -0.35), q, sc); parts.chair.setMatrixAt(i, m);
    m.compose(at(0, 2.75, -0.1), q, sc); parts.torso.setMatrixAt(i, m);
    m.compose(at(0, 3.72, -0.05), q, sc); parts.head.setMatrixAt(i, m);
    m.compose(at(0, 1.95, 0.55), q, sc); parts.legs.setMatrixAt(i, m);
    parts.torso.setColorAt(i, c.set(pal[Math.floor(r() * pal.length)]));
    parts.head.setColorAt(i, c.set(skins[Math.floor(r() * skins.length)]));
  });
  for (const k in parts) { parts[k].castShadow = k !== "chair"; parts[k].receiveShadow = true; grp.add(parts[k]); }
  return grp;
}

export function makeArena(D, floorTex, maxAniso) {
  const grp = new Group(), home = [D.hc, D.hc2], seed = (D.arena || "MB").split("").reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7);
  // parkiet: obraz 2048x1024 obejmuje x -6..100, z -6.4..54.4 (jak w wersji 2,5D)
  floorTex.colorSpace = SRGBColorSpace; floorTex.anisotropy = Math.min(8, maxAniso || 8);
  const fl = new Mesh(new PlaneGeometry(106, 60.8), new MeshStandardMaterial({map: floorTex, roughness: 0.36, metalness: 0, envMapIntensity: 0.55}));
  fl.rotation.x = -Math.PI / 2; fl.position.set(47, 0, 24); fl.receiveShadow = true; grp.add(fl);
  const out = new Mesh(new PlaneGeometry(320, 260), new MeshStandardMaterial({color: "#0b0e14", roughness: 0.9}));
  out.rotation.x = -Math.PI / 2; out.position.set(47, -0.02, 25); out.receiveShadow = true; grp.add(out);
  // trybuny: dolna i górna misa (tłum z tekstury), między nimi pas LED
  const ct = crowdTexture(home, seed);
  // tłum bez cieniowania (jak oświetlony przez kamery TV), z góry ciemniej: górna misa niknie w ciemności
  const crowdM = new MeshBasicMaterial({map: ct, vertexColors: true, side: DoubleSide});
  const lower = bowl(70, 48, 16, 52, 0.6, 27, 10, 0.92, 0.62), upper = bowl(126, 104, 72, 50, 35, 74, 10, 0.5, 0.06);
  crowdM.map.repeat.set(1, 1);
  grp.add(new Mesh(lower.g, crowdM));
  const upM = crowdM.clone(); upM.map = ct.clone(); upM.map.repeat.set(1, 1.15);
  grp.add(new Mesh(upper.g, upM));
  const fas = new Mesh(band(121.5, 99.5, 67.5, 26.5, 35.2, 10), new MeshBasicMaterial({color: "#05070b", side: DoubleSide})); grp.add(fas); // ciemny pas między misami
  const words = ["MORNINGBALL", (D.arena || "").toUpperCase(), (D.city || "").toUpperCase()].filter(Boolean);
  const ledT = ledTexture(home, words), ledM = new MeshBasicMaterial({map: ledT, toneMapped: false, side: DoubleSide});
  const glowT = glowTexture();
  const glowM = new MeshBasicMaterial({map: glowT, color: new Color(home[0]).lerp(new Color("#ffffff"), 0.3), transparent: true, opacity: 0.8, blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide});
  const leds = [];
  for (const [ya, yb, inset] of [[28.2, 31.6, 0], [76.5, 79.0, 0]]) {
    const hw = ya < 40 ? 122 : 176, hd = ya < 40 ? 100 : 154, rad = ya < 40 ? 68 : 122;
    const m = new Mesh(band(hw - inset, hd - inset, rad - inset, ya, yb, 10), ledM.clone()); m.material.map = ledT.clone(); grp.add(m); leds.push(m);
    const gl = new Mesh(band(hw - 0.6, hd - 0.6, rad - 0.6, ya - 3.2, yb + 3.2, 10), glowM); grp.add(gl);
  }
  // reklamy wzdłuż boiska (strona stolika sędziowskiego, naprzeciw kamery telewizyjnej): tylko nasze napisy
  const sideT = ledTexture(home, ["MORNINGBALL", (D.short || "").toUpperCase(), "ASYSTY", (D.arena || "").toUpperCase()].filter(Boolean));
  const sideM = new MeshBasicMaterial({map: sideT, toneMapped: false});
  const table = new Mesh(new BoxGeometry(30, 2.6, 2.4), new MeshStandardMaterial({color: "#10141c", roughness: 0.6}));
  table.position.set(47, 1.3, -11.6); grp.add(table);
  const tf = new Mesh(new PlaneGeometry(30, 2.2), sideM); tf.position.set(47, 1.35, -10.38); grp.add(tf); leds.push(tf);
  for (const [x0, x1] of [[-2, 30.5], [63.5, 96]]) {
    const L = x1 - x0, bm = new Mesh(new PlaneGeometry(L, 2.0), new MeshBasicMaterial({map: sideT.clone(), toneMapped: false}));
    bm.material.map.repeat.set(L / 30, 1); bm.position.set((x0 + x1) / 2, 1.05, -10.0); grp.add(bm); leds.push(bm);
    const back = new Mesh(new BoxGeometry(L, 2.1, 0.4), new MeshStandardMaterial({color: "#0c0f15", roughness: 0.7})); back.position.set((x0 + x1) / 2, 1.05, -10.25); grp.add(back);
  }
  grp.add(courtside(home, seed));
  const lp = [];
  for (const [hw, hd, y] of [[96, 74, 104], [132, 108, 112], [60, 42, 98]]) for (let k = 0; k < 140; k++) { const a = k / 140 * Math.PI * 2; lp.push(47 + hw * Math.cos(a), y + 2 * Math.sin(a * 3), 25 + hd * Math.sin(a)); }
  const lg = new BufferGeometry(); lg.setAttribute("position", new Float32BufferAttribute(lp, 3));
  grp.add(new Points(lg, new PointsMaterial({color: "#fff6e0", size: 3.2, sizeAttenuation: false, toneMapped: false})));
  const baskets = [basket(false, D.hc), basket(true, D.hc)];
  baskets.forEach((b) => grp.add(b.g));
  return {grp, leds, baskets, floor: fl};
}

export function tickArena(A, t) {
  for (const m of A.leds) if (m.material.map) m.material.map.offset.x = (t * 0.02) % 1;
}
