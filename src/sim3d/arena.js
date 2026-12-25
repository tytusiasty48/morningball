/* Hala 3D, etap 1: parkiet gospodarzy (ten sam obraz co w wersji 2,5D), kosze, ciemne trybuny z tłumem
   z tekstury, pasy LED w barwach gospodarzy. Jednostki: stopy; boisko x 0-94, z 0-50, y w górę. */
import {Group, Mesh, PlaneGeometry, BoxGeometry, CylinderGeometry, TorusGeometry, BufferGeometry, Float32BufferAttribute,
  MeshStandardMaterial, MeshBasicMaterial, LineSegments, LineBasicMaterial, CanvasTexture, SRGBColorSpace,
  RepeatWrapping, AdditiveBlending, DoubleSide, Color} from "three";

function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function rnd(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function tex(c, rep) { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; if (rep) { t.wrapS = RepeatWrapping; } t.anisotropy = 8; return t; }

/* tłum z daleka: gęste rzędy głów i ramion na ciemnych krzesłach, barwy gospodarzy częściej niż inne */
function crowdTexture(home, seed) {
  const W = 1024, H = 1024, rows = 30, [c, x] = cv(W, H), r = rnd(seed);
  x.fillStyle = "#05070b"; x.fillRect(0, 0, W, H);
  const pal = [[home[0], 26], [home[1], 12], ["#e9e9e9", 12], ["#16181d", 18], ["#9aa0aa", 6], ["#a83232", 5], ["#2b5fb8", 5], ["#2a7d4c", 4], ["#c99a2b", 4], ["#6b3fa6", 3], ["#b85a1c", 3], ["#3b3f49", 8]];
  const tot = pal.reduce((s, p) => s + p[1], 0);
  const pick = () => { let v = r() * tot; for (const [col, w] of pal) { if ((v -= w) < 0) return col; } return pal[0][0]; };
  const skins = ["#e8bf9e", "#cf9a73", "#a8704b", "#7d4f33", "#56351f", "#3b2417"];
  const rh = H / rows;
  for (let i = 0; i < rows; i++) {
    const y0 = i * rh;
    x.fillStyle = "#0b0e15"; x.fillRect(0, y0 + rh * 0.58, W, rh * 0.42);
    let px = (i % 2) * 7 + r() * 5;
    while (px < W + 20) {
      const w = 11 + r() * 4;
      if (r() > 0.06) {
        const cx = px + w / 2, up = r() < 0.05, dy = up ? -rh * 0.18 : 0;
        x.fillStyle = pick();
        x.beginPath(); x.ellipse(cx, y0 + rh * 0.86 + dy, w * 0.62, rh * 0.42, 0, Math.PI, 0); x.fill();
        if (up) { x.fillRect(cx - w * 0.62, y0 + rh * 0.12 + dy, 2.2, rh * 0.45); x.fillRect(cx + w * 0.5, y0 + rh * 0.12 + dy, 2.2, rh * 0.45); }
        x.fillStyle = skins[Math.floor(r() * skins.length)];
        x.beginPath(); x.arc(cx, y0 + rh * 0.36 + dy, w * 0.27, 0, Math.PI * 2); x.fill();
        if (r() < 0.45) { x.fillStyle = r() < 0.7 ? "#14110f" : "#3a2a1c"; x.beginPath(); x.arc(cx, y0 + rh * 0.3 + dy, w * 0.27, Math.PI * 1.05, Math.PI * 1.95); x.fill(); }
      }
      px += w + 1.5 + r() * 2.5;
    }
  }
  const t = tex(c, true); t.wrapT = RepeatWrapping; return t;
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
function bowl(hw, hd, rad, depth, y0, y1, n) {
  const A = rrect(hw, hd, rad, n), B = rrect(hw + depth, hd + depth, rad + depth, n), pos = [], uv = [], idx = [];
  let s = 0;
  for (let i = 0; i < A.length; i++) {
    if (i) s += Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]);
    pos.push(A[i][0], y0, A[i][1], B[i][0], y1, B[i][1]);
    uv.push(s / 30, 0, s / 30, 1);
    if (i) { const a = 2 * (i - 1); idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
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

function basket(left, padCol) {
  const g = new Group(), s = left ? -1 : 1, bx = 47 + s * 43; // tablica 4 stopy od linii końcowej
  const glass = new MeshStandardMaterial({color: "#dfe9f5", transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, envMapIntensity: 1.4, depthWrite: false});
  const white = new MeshStandardMaterial({color: "#f5f7fa", roughness: 0.4});
  const board = new Mesh(new BoxGeometry(0.12, 3.5, 6), glass); board.position.set(bx + s * 0.06, 11.25, 25); g.add(board);
  const fr = (y, z, h, w) => { const m = new Mesh(new BoxGeometry(0.14, h, w), white); m.position.set(bx + s * 0.02, y, z); g.add(m); };
  fr(13.0 - 0.08, 25, 0.16, 6); fr(9.5 + 0.08, 25, 0.16, 6); fr(11.25, 22.08, 3.5, 0.16); fr(11.25, 27.92, 3.5, 0.16);
  fr(11.45, 25, 0.1, 2); fr(10.5, 24.05, 1.9, 0.1); fr(10.5, 25.95, 1.9, 0.1); // mały kwadrat nad obręczą
  const rimM = new MeshStandardMaterial({color: "#ff5a12", roughness: 0.35, metalness: 0.45});
  const rim = new Mesh(new TorusGeometry(0.75, 0.035, 10, 40), rimM); rim.rotation.x = Math.PI / 2; rim.position.set(47 + s * 41.75, 10, 25); rim.castShadow = true; g.add(rim);
  const br = new Mesh(new BoxGeometry(0.55, 0.12, 0.35), rimM); br.position.set(bx - s * 0.3, 10, 25); g.add(br);
  // siatka: pionowe i ukośne nitki
  const pts = [], N = 12, top = 10, bot = 8.55, r0 = 0.75, r1 = 0.47, rcx = 47 + s * 41.75;
  for (let k = 0; k < N; k++) {
    const a = k / N * Math.PI * 2, b = (k + 0.5) / N * Math.PI * 2, c2 = (k + 1) / N * Math.PI * 2;
    const p = (rr, an, y) => [rcx + rr * Math.cos(an), y, 25 + rr * Math.sin(an)];
    const A1 = p(r0, a, top), M1 = p((r0 + r1) / 2, b, (top + bot) / 2), B1 = p(r1, a, bot), M2 = p((r0 + r1) / 2, c2 - Math.PI / N, (top + bot) / 2);
    pts.push(...A1, ...M1, ...M1, ...B1, ...p(r0, c2, top), ...M1, ...M1, ...p(r1, c2, bot));
    void M2;
  }
  const ng = new BufferGeometry(); ng.setAttribute("position", new Float32BufferAttribute(pts, 3));
  const net = new LineSegments(ng, new LineBasicMaterial({color: "#ffffff", transparent: true, opacity: 0.85})); g.add(net);
  // konstrukcja: podstawa z obiciem w barwach gospodarzy i ramię do tablicy
  const pad = new MeshStandardMaterial({color: padCol, roughness: 0.7});
  const base = new Mesh(new BoxGeometry(4.2, 3.2, 5.2), pad); base.position.set(47 + s * 53.2, 1.6, 25); base.castShadow = true; base.receiveShadow = true; g.add(base);
  const steel = new MeshStandardMaterial({color: "#2a2f38", roughness: 0.5, metalness: 0.6});
  const pole = new Mesh(new BoxGeometry(1.0, 9.5, 1.2), pad); pole.position.set(47 + s * 52.6, 7.8, 25); pole.castShadow = true; g.add(pole);
  const arm = new Mesh(new BoxGeometry(9.6, 0.5, 0.7), steel); arm.position.set(47 + s * 48.0, 12.0, 25); arm.rotation.z = s * 0.12; arm.castShadow = true; g.add(arm);
  return {g, net, rim};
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
  const crowdM = new MeshStandardMaterial({map: crowdTexture(home, seed), color: "#8a8f99", roughness: 1, metalness: 0, envMapIntensity: 0.15, side: DoubleSide});
  const lower = bowl(70, 48, 16, 52, 0.6, 27, 10), upper = bowl(126, 104, 72, 50, 35, 74, 10);
  crowdM.map.repeat.set(1, 0.62);
  const lo = new Mesh(lower.g, crowdM); lo.receiveShadow = true; grp.add(lo);
  const upM = crowdM.clone(); upM.map = crowdM.map.clone(); upM.map.repeat.set(1, 0.7); upM.color = new Color("#5b606b");
  grp.add(new Mesh(upper.g, upM));
  const words = ["MORNINGBALL", (D.arena || "").toUpperCase(), (D.city || "").toUpperCase()].filter(Boolean);
  const ledT = ledTexture(home, words), ledM = new MeshBasicMaterial({map: ledT, toneMapped: false, side: DoubleSide});
  const glowT = glowTexture();
  const glowM = new MeshBasicMaterial({map: glowT, color: new Color(home[0]).lerp(new Color("#ffffff"), 0.25), transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide});
  const leds = [];
  for (const [ya, yb, inset] of [[28.2, 31.6, 0], [76.5, 79.0, 0]]) {
    const hw = ya < 40 ? 122 : 176, hd = ya < 40 ? 100 : 154, rad = ya < 40 ? 68 : 122;
    const m = new Mesh(band(hw - inset, hd - inset, rad - inset, ya, yb, 10), ledM.clone()); m.material.map = ledT.clone(); grp.add(m); leds.push(m);
    const gl = new Mesh(band(hw - 0.5, hd - 0.5, rad - 0.5, ya - 2.2, yb + 2.2, 10), glowM); grp.add(gl);
  }
  // reklamy przy boisku (tylko nasze napisy): stolik sędziowski i za koszami
  const sideT = ledTexture(home, ["MORNINGBALL", (D.short || "").toUpperCase(), "ASYSTY"].filter(Boolean));
  const sideM = new MeshBasicMaterial({map: sideT, toneMapped: false});
  const table = new Mesh(new BoxGeometry(34, 2.6, 2.4), new MeshStandardMaterial({color: "#10141c", roughness: 0.6}));
  table.position.set(47, 1.3, -11.5); grp.add(table);
  const tf = new Mesh(new PlaneGeometry(34, 2.2), sideM); tf.position.set(47, 1.35, -10.28); grp.add(tf); leds.push(tf);
  for (const s of [-1, 1]) {
    const bb = new Mesh(new PlaneGeometry(40, 2.6), sideM.clone()); bb.material.map = sideT.clone();
    bb.position.set(47 + s * 64, 1.3, 25); bb.rotation.y = -s * Math.PI / 2; grp.add(bb); leds.push(bb);
  }
  const baskets = [basket(false, D.hc), basket(true, D.hc)];
  baskets.forEach((b) => grp.add(b.g));
  return {grp, leds, baskets, floor: fl};
}

export function tickArena(A, t) {
  for (const m of A.leds) if (m.material.map) m.material.map.offset.x = (t * 0.02) % 1;
}
