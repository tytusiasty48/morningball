/* Zawodnik 3D, etap 3: jedna ciągła siatka ze skórą na kościach (SkinnedMesh), więc barki, łokcie, biodra i kolana
   gną się płynnie zamiast składać z osobnych brył. Kości mają te same nazwy i położenia co w manekinie z figure.js
   (pelvis, spine, neck, head, arms.L/R.{sh,el,hd}, legs.L/R.{hp,kn,an}), więc pozy i bieg z apply() działają bez zmian.
   Siatka budowana z pierścieni wzdłuż kości (loft) w pozie „A” (ręce lekko od tułowia), wagi skóry przechodzą płynnie
   między sąsiednimi kośćmi. Kolory stroju i skóry są w kolorach wierzchołków (jeden materiał = jedno rysowanie).
   Przód postaci = +Z, lewa strona = +X. Jednostki: stopy. */
import {Group, Bone, Skeleton, SkinnedMesh, Mesh, BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute,
  MeshStandardMaterial, PlaneGeometry, CanvasTexture, SRGBColorSpace, Vector3, Color, Matrix4} from "three";

const A_POSE = 0.3; // odchylenie ramion w pozie wiązania (rad)
const BONES = ["pelvis", "spine", "neck", "head", "shL", "elL", "hdL", "shR", "elR", "hdR", "hpL", "knL", "anL", "hpR", "knR", "anR"];
const BI = Object.fromEntries(BONES.map((n, i) => [n, i]));
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function textTex(txt, fill, edge, w, h, size, weight, squeeze) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d");
  x.font = (weight || 900) + " " + size + "px Figtree, Arial Black, Arial, sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
  let s = size;
  if (squeeze) { // nazwisko: litery zostają wysokie, długie nazwisko zwężamy w poziomie (jak na koszulkach NBA)
    const tw = x.measureText(txt).width + (edge ? s * 0.16 : 0), k = Math.min(1, w * 0.95 / tw);
    x.translate(w / 2, 0); x.scale(k, 1); x.translate(-w / 2, 0);
  } else while (x.measureText(txt).width > w * 0.94 && s > 8) { s -= 2; x.font = (weight || 900) + " " + s + "px Figtree, Arial Black, Arial, sans-serif"; }
  if (edge) { x.lineWidth = Math.max(4, s * (squeeze ? 0.16 : 0.1)); x.strokeStyle = edge; x.strokeText(txt, w / 2, h / 2 + s * 0.05); }
  x.fillStyle = fill; x.fillText(txt, w / 2, h / 2 + s * 0.05);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/* bufor siatki: pierścienie elips wokół osi; każdy pierścień ma wspólne wagi kości */
function Buf() { return {pos: [], col: [], rg: [], si: [], sw: [], idx: [], n: 0}; }
function frame(axis) { // osie przekroju: u (szerokość, zwykle w bok), v (głębokość, zwykle do przodu)
  const ref = Math.abs(axis.z) > 0.9 ? new Vector3(1, 0, 0) : new Vector3(0, 0, 1);
  const u = new Vector3().crossVectors(axis, ref).normalize(), v = new Vector3().crossVectors(u, axis).normalize();
  if (u.x < 0 || (Math.abs(u.x) < 1e-6 && u.z < 0)) { u.negate(); v.negate(); }
  return {u, v};
}
/* rings: [{c: Vector3, a, b, w: [[bone, weight]...]}] wzdłuż jednej osi; seg: liczba punktów na obwodzie; zamknięte końce */
function loft(B, rings, seg, col, axisU, axisV) {
  const base = B.n;
  for (let r = 0; r < rings.length; r++) {
    const R = rings[r], nxt = rings[Math.min(r + 1, rings.length - 1)], prv = rings[Math.max(r - 1, 0)];
    const ax = new Vector3().subVectors(nxt.c, prv.c).normalize();
    const f = axisU ? {u: axisU, v: axisV} : frame(ax);
    const w = R.w.slice().sort((p, q) => q[1] - p[1]).slice(0, 4); let ws = 0; for (const q of w) ws += q[1];
    for (let k = 0; k < seg; k++) {
      const th = (k / seg) * Math.PI * 2, cu = Math.cos(th) * R.a, sv = Math.sin(th) * R.b;
      B.pos.push(R.c.x + f.u.x * cu + f.v.x * sv, R.c.y + f.u.y * cu + f.v.y * sv, R.c.z + f.u.z * cu + f.v.z * sv);
      B.col.push(col.r, col.g, col.b); B.rg.push(col.rough == null ? 0.62 : col.rough);
      for (let j = 0; j < 4; j++) { B.si.push(w[j] ? BI[w[j][0]] : 0); B.sw.push(w[j] ? w[j][1] / ws : 0); }
    }
  }
  for (let r = 0; r < rings.length - 1; r++) for (let k = 0; k < seg; k++) {
    const a = base + r * seg + k, b = base + r * seg + (k + 1) % seg, c = a + seg, d = b + seg;
    B.idx.push(a, c, b, b, c, d);
  }
  const cap = (r, flip) => { // zamknięcie końca wachlarzem (środek pierścienia)
    const R = rings[r], ci = base + rings.length * seg + (flip ? 1 : 0);
    return {R, ci};
  };
  const c0 = cap(0, false), c1 = cap(rings.length - 1, true);
  for (const [cc, r] of [[c0, 0], [c1, rings.length - 1]]) {
    B.pos.push(cc.R.c.x, cc.R.c.y, cc.R.c.z); B.col.push(col.r, col.g, col.b); B.rg.push(col.rough == null ? 0.62 : col.rough);
    const w = cc.R.w.slice().sort((p, q) => q[1] - p[1]).slice(0, 4); let ws = 0; for (const q of w) ws += q[1];
    for (let j = 0; j < 4; j++) { B.si.push(w[j] ? BI[w[j][0]] : 0); B.sw.push(w[j] ? w[j][1] / ws : 0); }
  }
  const ce0 = base + rings.length * seg, ce1 = ce0 + 1, last = base + (rings.length - 1) * seg;
  for (let k = 0; k < seg; k++) {
    B.idx.push(ce0, base + k, base + (k + 1) % seg);
    B.idx.push(ce1, last + (k + 1) % seg, last + k);
  }
  B.n = base + rings.length * seg + 2;
}
/* elipsoida jako loft po południkach: środek c, półosie (rx, ry, rz), wycinek od fi0 do fi1 (−π/2 dół … π/2 góra), oś pochylona o tilt wokół X */
function ellipsoid(B, c, rx, ry, rz, w, col, seg, n, fi0, fi1, tilt) {
  const rings = [], ct = Math.cos(tilt || 0), st = Math.sin(tilt || 0);
  const up = new Vector3(0, ct, st), U = new Vector3(1, 0, 0), V = new Vector3(0, -st, ct);
  for (let i = 0; i <= n; i++) {
    const fi = fi0 + (fi1 - fi0) * (i / n), cy = Math.sin(fi) * ry, k = Math.max(0.02, Math.cos(fi));
    rings.push({c: c.clone().addScaledVector(up, cy), a: rx * k, b: rz * k, w});
  }
  loft(B, rings, seg, col, U, V);
}

/* opts: {jersey, trim, shorts, num, numFill, numEdge, name, skin, hair, shoe, sock, sole, scale, pants, sleeve} */
export function makeAthlete(opts) {
  const root = new Group(), bones = {};
  const mk = (name, parent, x, y, z) => { const b = new Bone(); b.name = name; b.position.set(x, y, z); (parent || root).add(b); bones[name] = b; return b; };
  const pelvis = mk("pelvis", null, 0, 3.3, 0), spine = mk("spine", pelvis, 0, 0.2, 0);
  const neck = mk("neck", spine, 0, 1.84, 0), head = mk("head", neck, 0, 0.5, 0.02);
  const arms = {}, legs = {};
  for (const [s, L] of [[1, "L"], [-1, "R"]]) {
    const sh = mk("sh" + L, spine, 0.74 * s, 1.68, 0), el = mk("el" + L, sh, 0, -1.12, 0), hd = mk("hd" + L, el, 0, -1.08, 0);
    sh.rotation.z = A_POSE * s; arms[L] = {sh, el, hd};
    const hp = mk("hp" + L, pelvis, 0.33 * s, -0.06, 0), kn = mk("kn" + L, hp, 0, -1.55, 0), an = mk("an" + L, kn, 0, -1.43, 0);
    legs[L] = {hp, kn, an};
  }
  root.updateMatrixWorld(true);
  const W = (n) => bones[n].getWorldPosition(new Vector3());

  const C = (h) => new Color(h);
  const skin = C(opts.skin || "#8d5a3b"), jer = C(opts.jersey), trim = C(opts.trim || opts.numFill || "#ffffff");
  const sho = C(opts.shorts || opts.jersey), sock = C(opts.sock || "#f1f1f1"), shoe = C(opts.shoe || "#141414");
  const pants = opts.pants ? C(opts.pants) : null; // długie spodnie (sędziowie, trenerzy)
  const sole = C(opts.sole || "#e9e9e9"), hair = opts.hair === "" ? skin.clone().multiplyScalar(0.9) : C(opts.hair || "#17120e"); // "" = łysy
  skin.rough = 0.5; jer.rough = 0.82; trim.rough = 0.72; sho.rough = 0.42; sock.rough = 0.9; shoe.rough = 0.36; sole.rough = 0.6; hair.rough = 0.92; if (pants) pants.rough = 0.7;
  const B = Buf();

  // tułów (koszulka): elipsy od bioder do podstawy szyi; dół z miednicą, góra z kręgosłupem
  // koszulka luźna jak w NBA: od barków prawie prosto w dół (mało talii), wpuszczona w spodenki
  const T = [[3.0, 0.62, 0.45], [3.3, 0.612, 0.43], [3.65, 0.588, 0.402], [4.05, 0.602, 0.406], [4.5, 0.665, 0.42], [4.85, 0.71, 0.41],
    [5.08, 0.675, 0.37], [5.2, 0.625, 0.325], [5.29, 0.5, 0.275], [5.34, 0.34, 0.235]]; // góra szersza (30.12): koszulka dochodzi do barków
  const Ta = (y) => { for (let i = 1; i < T.length; i++) if (y <= T[i][0]) { const u = (y - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * u; } return T[T.length - 1][1]; };
  const tw = (y) => { const k = sm(3.35, 3.85, y); return [["pelvis", 1 - k], ["spine", k]]; };
  loft(B, T.map(([y, a, b]) => ({c: new Vector3(0, y, 0.0), a, b, w: tw(y)})), 28, jer, new Vector3(1, 0, 0), new Vector3(0, 0, 1));
  for (const sx of [1, -1]) // boczne paski koszulki (od pachy w dół)
    loft(B, [3.45, 3.8, 4.15, 4.5, 4.78].map((y) => ({c: new Vector3(sx * (Ta(y) + 0.005), y, 0), a: 0.01, b: 0.05, w: tw(y)})), 6, trim,
      new Vector3(1, 0, 0), new Vector3(0, 0, 1));
  // lamówka dekoltu i szyja
  loft(B, [[5.24, 0.33, 0.245], [5.33, 0.255, 0.215]].map(([y, a, b]) => ({c: new Vector3(0, y, 0.01), a, b, w: [["spine", 1]]})), 20, trim, new Vector3(1, 0, 0), new Vector3(0, 0, 1));
  loft(B, [[5.25, 0.21, 0.19, 0], [5.45, 0.19, 0.175, 0.3], [5.66, 0.175, 0.17, 0.75], [5.8, 0.16, 0.16, 1]].map(([y, a, b, k]) =>
    ({c: new Vector3(0, y, 0.02), a, b, w: [["spine", (1 - k) * 0.6], ["neck", 0.4 + (1 - k) * 0.0 + k * 0.3], ["head", k * 0.3]]})), 16, skin, new Vector3(1, 0, 0), new Vector3(0, 0, 1));
  // głowa, uszy, nos, włosy
  const hc = W("head").add(new Vector3(0, 0.13, 0.0));
  ellipsoid(B, hc, 0.29, 0.37, 0.335, [["head", 1]], skin, 22, 14, -Math.PI / 2, Math.PI / 2, 0);
  // fryzura (typ z barw oficjalnego zdjęcia, bez kształtu twarzy): s krótkie, b łysy / ogolony, a duża objętość (afro),
  // l długie / dredy (opadają na kark), t związane (kok); hb: opaska na czole w swoim kolorze
  const hs = opts.hs || "s", HW = [["head", 1]], hp = opts.hp, bd = opts.bd, FW = 0.58; // FW: szerokość twarzy w stopach (jednostka z people.hairprof)
  let rs = 0; for (const ch of String(opts.name || "") + String(opts.num || "")) rs = (rs * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { rs = (rs * 1664525 + 1013904223) >>> 0; return rs / 4294967296; };
  const tex = (n0, amp) => { for (let k = n0; k < B.n; k++) { const f = 1 + (rnd() - 0.5) * amp; B.col[k * 3] *= f; B.col[k * 3 + 1] *= f; B.col[k * 3 + 2] *= f; } };
  if (hp && hs !== "b") {
    /* 28.12 wieczór: fryzura z sylwetki na oficjalnym zdjęciu ESPN (same liczby, nie obraz): warstwa włosów przylegająca do głowy,
       grubsza tam, gdzie na zdjęciu jest objętość (góra, boki, tył), z linią włosów nad czołem i uszami; długie włosy jako pasma */
    const hh = Math.min(0.5, hp[0] * FW), hw = Math.min(0.3, hp[1] * FW / 2), hg = (hp[2] || 0) * FW;
    const curly = hs === "c" || hs === "a" || hh > 0.14 || hw > 0.1, RX = 0.29, RY = 0.37, RZ = 0.335, D2R = Math.PI / 180;
    const big = Math.min(1, hw / 0.2); // duża objętość schodzi niżej na boki i zakrywa uszy (jak afro)
    const HL = [[0, 31], [45, 25], [75, 14 - 22 * big], [95, 12 - 26 * big], [120, -7 - 16 * big], [150, -22 - 8 * big], [180, -29 - 4 * big]];
    const hl = (ph) => { const a = Math.min(180, Math.abs(ph) / D2R);
      for (let i = 1; i < HL.length; i++) if (a <= HL[i][0]) { const u = (a - HL[i - 1][0]) / (HL[i][0] - HL[i - 1][0]); return (HL[i - 1][1] + (HL[i][1] - HL[i - 1][1]) * u * u * (3 - 2 * u)) * D2R; }
      return HL[HL.length - 1][1] * D2R; };
    const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const t0 = curly ? 0.03 : 0.02, q1 = rnd() * 6.28, q2 = rnd() * 6.28, q3 = rnd() * 6.28;
    const camp = curly ? Math.min(0.03, 0.01 + 0.07 * (hh + hw)) : 0.004;
    const off = (th, ph) => { // grubość włosów nad skórą (ujemna = pod skórą, czyli brak włosów)
      const h0 = hl(ph), gb = ss(h0 - 0.05, h0 + 0.05, th), gv = ss(h0 - 0.02, h0 + 0.3, th), pole = 1 - ss(0.95, 1.45, th);
      const top = hh * ss(-0.15, 1.3, th);
      const side = hw * Math.pow(Math.abs(Math.sin(ph)), 0.8) * Math.max(0, Math.cos(th - 0.3)) * pole;
      const back = hw * 0.85 * Math.max(0, -Math.cos(ph)) * Math.max(0, Math.cos(th - 0.2)) * pole;
      const curl = camp * Math.cos(th) * (Math.sin(9 * th + q1) * Math.sin(7 * ph + q2) + 0.5 * Math.sin(17 * th + 13 * ph + q3));
      return -0.012 * (1 - gb) + gb * t0 + gv * (top + Math.max(side, back) + curl);
    };
    const sp = (th, ph) => new Vector3(RX * Math.cos(th) * Math.sin(ph), RY * Math.sin(th), RZ * Math.cos(th) * Math.cos(ph));
    const nr = (th, ph) => new Vector3(Math.cos(th) * Math.sin(ph) / RX, Math.sin(th) / RY, Math.cos(th) * Math.cos(ph) / RZ).normalize();
    { const base = B.n, NL = 24, NM = 48, th0 = -0.75, amp = curly ? 0.3 : 0.14;
      for (let i = 0; i <= NL; i++) for (let j = 0; j <= NM; j++) {
        const th = th0 + (Math.PI / 2 - th0) * i / NL, ph = -Math.PI + 2 * Math.PI * j / NM, P = sp(th, ph).addScaledVector(nr(th, ph), off(th, ph));
        B.pos.push(hc.x + P.x, hc.y + P.y, hc.z + P.z);
        const f = 1 + (rnd() - 0.5) * amp; B.col.push(hair.r * f, hair.g * f, hair.b * f); B.rg.push(hair.rough);
        B.si.push(BI.head, 0, 0, 0); B.sw.push(1, 0, 0, 0);
      }
      for (let i = 0; i < NL; i++) for (let j = 0; j < NM; j++) { const a = base + i * (NM + 1) + j, b2 = a + 1, c2 = a + NM + 1, d2 = c2 + 1; B.idx.push(a, b2, c2, b2, d2, c2); }
      B.n = base + (NL + 1) * (NM + 1); }
    if (hg > 0.3) { // długie włosy / dredy: pasma od czubka i tyłu głowy, opadają po masie włosów i dalej pionowo do zmierzonej długości
      const T = [[5.3, 0.37, 0.255], [5.22, 0.56, 0.315], [5.08, 0.67, 0.37], [4.85, 0.71, 0.41]].map(([y, a, b]) => [y - hc.y, a, b]);
      const ell = (a, b, d) => 1 / Math.sqrt((d.x / a) ** 2 + (d.z / b) ** 2);
      const clear = (y, d) => { // poziomy promień przeszkody (głowa z włosami, szyja, barki) na wysokości y (względem środka głowy)
        let r = 0.2; // szyja
        if (y > -RY && y < RY) { const th = Math.asin(y / RY), ph = Math.atan2(d.x, d.z); r = Math.max(r, ell(RX, RZ, d) * Math.cos(th) + Math.max(0, off(th, ph)) * Math.cos(th)); }
        if (y < T[0][0]) for (let i = 1; i < T.length; i++) if (y >= T[i][0] || i === T.length - 1) { const u = Math.min(1, (T[i - 1][0] - y) / (T[i - 1][0] - T[i][0]));
          r = Math.max(r, ell(T[i - 1][1] + (T[i][1] - T[i - 1][1]) * u, T[i - 1][2] + (T[i][2] - T[i - 1][2]) * u, d)); break; }
        return r; };
      const yEnd = 0.045 - hg, nL = 40;
      for (let k = 0; k < nL; k++) {
        const sg = k % 2 ? 1 : -1, ph = sg * (55 + 125 * (((k >> 1) + 0.15 + rnd() * 0.7) / (nL / 2))) * D2R;
        const h0 = hl(ph), th = h0 + 0.1 + (1.2 - h0) * Math.pow(rnd(), 1.4) * 0.85, P = sp(th, ph).addScaledVector(nr(th, ph), Math.max(0, off(th, ph)) * 0.5);
        const d = new Vector3(P.x, 0, P.z).normalize(), rr = 0.024 + rnd() * 0.014, lay = (k % 3) * 0.022;
        const len = Math.max(0.15, P.y - (yEnd + (rnd() - 0.5) * 0.14)), M = 9, rings = [];
        let R = Math.hypot(P.x, P.z); const sw = (rnd() - 0.5) * 0.05;
        for (let j = 0; j <= M; j++) {
          const u = j / M, y = P.y - u * len;
          if (j) R = Math.max(R, clear(y, d) + rr + 0.012 + lay);
          const rad = R + 0.03 * u * u, tw = sw * u;
          rings.push({c: hc.clone().add(new Vector3(d.x * rad + d.z * tw, y, d.z * rad - d.x * tw)), a: rr * (1 - 0.3 * u), b: rr * (1 - 0.3 * u), w: HW});
        }
        const f = 0.86 + rnd() * 0.28, lc = hair.clone().multiplyScalar(f); lc.rough = hair.rough;
        loft(B, rings, 5, lc);
      }
    }
  } else if (!(hp && hs === "b")) { // bez profilu ze zdjęcia: dawna czapka włosów (łysi z profilem nie mają żadnej)
    ellipsoid(B, hc.clone().add(new Vector3(0, 0.07, -0.025)), 0.305, 0.36, 0.35, HW, hair, 22, 7, 0.15, Math.PI / 2, -0.38);
    if (hs === "a") ellipsoid(B, hc.clone().add(new Vector3(0, 0.15, -0.05)), 0.37, 0.4, 0.405, HW, hair, 22, 9, -0.05, Math.PI / 2, -0.25);
    if (hs === "l") {
      ellipsoid(B, hc.clone().add(new Vector3(0, 0.1, -0.04)), 0.33, 0.37, 0.37, HW, hair, 22, 8, -0.2, Math.PI / 2, -0.3);
      ellipsoid(B, hc.clone().add(new Vector3(0, -0.2, -0.16)), 0.32, 0.46, 0.22, [["head", 0.75], ["neck", 0.25]], hair, 18, 8, -Math.PI / 2, Math.PI / 2, 0.2);
    }
    if (hs === "t") ellipsoid(B, hc.clone().add(new Vector3(0, 0.27, -0.27)), 0.13, 0.12, 0.13, HW, hair, 12, 6, -Math.PI / 2, Math.PI / 2, 0);
  }
  if (bd) { /* zarost ze stref na zdjęciu: wąsy, broda, żuchwa, policzki — gęsty (gruba warstwa w kolorze włosów) albo krótki (cień) */
    const bc = opts.hair ? C(opts.hair) : C("#1d1611"), stub = skin.clone().lerp(bc, 0.5); bc.rough = 0.95; stub.rough = 0.8;
    const D2R = Math.PI / 180;
    const shell = (la0, la1, lo0, lo1, off, col, top) => { // top(lo): górny brzeg zależny od długości (skos policzka)
      const base = B.n, nl = 6, nm = 8;
      for (let i = 0; i <= nl; i++) for (let j = 0; j <= nm; j++) {
        const lj = lo0 + (lo1 - lo0) * j / nm, l1 = top ? top(Math.abs(lj)) : la1, la = (la0 + (l1 - la0) * i / nl) * D2R, lo = lj * D2R;
        const e0 = Math.min(i, nl - i, j, nm - j), ed = e0 === 0 ? 0.35 : 1; // brzegi cieńsze (łagodne przejście)
        B.pos.push(hc.x + (0.29 + off * ed) * Math.cos(la) * Math.sin(lo), hc.y + (0.37 + off * ed) * Math.sin(la), hc.z + (0.335 + off * ed) * Math.cos(la) * Math.cos(lo));
        const f = 1 + (rnd() - 0.5) * 0.25, cc = e0 === 0 ? col.clone().lerp(skin, off < 0.01 ? 1 : 0.55) : col; // brzeg przechodzi w skórę
        B.col.push(cc.r * f, cc.g * f, cc.b * f); B.rg.push(col.rough);
        B.si.push(BI.head, 0, 0, 0); B.sw.push(1, 0, 0, 0);
      }
      for (let i = 0; i < nl; i++) for (let j = 0; j < nm; j++) {
        const a = base + i * (nm + 1) + j, b2 = a + 1, c2 = a + nm + 1, d2 = c2 + 1;
        B.idx.push(a, b2, c2, b2, d2, c2);
      }
      B.n = base + (nl + 1) * (nm + 1);
    };
    const lvl = (v) => v >= 0.3 ? 2 : (v >= 0.14 ? 1 : 0), Z = (v, f) => { const k = lvl(v); if (k) f(k === 2 ? 0.032 : 0.007, k === 2 ? bc : stub); };
    Z(bd[0], (o, c) => shell(-24, -17, -21, 21, o * 0.7, c));                      // wąsy
    Z(bd[1], (o, c) => shell(-74, -31, -24, 24, o, c));                            // broda
    Z(bd[2], (o, c) => { shell(-70, -24, 16, 82, o, c); shell(-70, -24, -82, -16, o, c); }); // żuchwa
    const ck = (a) => -22 + 16 * Math.max(0, Math.min(1, (a - 50) / 34)); // górny brzeg policzka: niżej przy ustach, wyżej przy uchu (baczki)
    Z(bd[3], (o, c) => { shell(-44, 0, 50, 84, o * 0.8, c, ck); shell(-44, 0, -84, -50, o * 0.8, c, ck); }); // policzki / baczki
  }
  if (opts.hb) { const hbC = C(opts.hb); hbC.rough = 0.8; ellipsoid(B, hc.clone().add(new Vector3(0, 0.11, -0.01)), 0.318, 0.37, 0.362, HW, hbC, 22, 2, 0.02, 0.3, -0.32); }
  for (const s of [1, -1]) ellipsoid(B, hc.clone().add(new Vector3(0.285 * s, -0.02, -0.02)), 0.05, 0.1, 0.075, [["head", 1]], skin, 8, 5, -Math.PI / 2, Math.PI / 2, 0);
  ellipsoid(B, hc.clone().add(new Vector3(0, -0.04, 0.325)), 0.055, 0.085, 0.06, [["head", 1]], skin, 8, 5, -Math.PI / 2, Math.PI / 2, 0.35);
  // twarz umowna (nie rysy konkretnej osoby): oczy, brwi w kolorze włosów, usta ciemniejsze od skóry
  const eyeC = C("#17110d"), browC = opts.hair ? C(opts.hair).multiplyScalar(0.8) : C("#241a13"), lipC = skin.clone().multiplyScalar(0.74);
  eyeC.rough = 0.3; browC.rough = 0.9; lipC.rough = 0.55;
  for (const s of [1, -1]) {
    ellipsoid(B, hc.clone().add(new Vector3(0.105 * s, 0.045, 0.298)), 0.048, 0.022, 0.02, [["head", 1]], eyeC, 8, 4, -Math.PI / 2, Math.PI / 2, 0);
    ellipsoid(B, hc.clone().add(new Vector3(0.11 * s, 0.105, 0.302)), 0.062, 0.013, 0.02, [["head", 1]], browC, 8, 3, -Math.PI / 2, Math.PI / 2, 0);
  }
  ellipsoid(B, hc.clone().add(new Vector3(0, -0.165, 0.29)), 0.065, 0.012, 0.02, [["head", 1]], lipC, 8, 3, -Math.PI / 2, Math.PI / 2, 0);

  // ręce: jedna rura bark → łokieć → nadgarstek (płynne zgięcie), dłoń jak rękawica z kciukiem
  for (const L of ["L", "R"]) {
    const s = L === "L" ? 1 : -1, S = W("sh" + L), E = W("el" + L), H = W("hd" + L);
    const up = new Vector3().subVectors(E, S).normalize(), lo = new Vector3().subVectors(H, E).normalize();
    const prof = [[-0.16, 0.12], [-0.08, 0.2], [0.02, 0.235], [0.25, 0.222], [0.55, 0.198], [0.88, 0.17], [1.06, 0.15], [1.12, 0.145],
      [1.2, 0.15], [1.38, 0.162], [1.62, 0.148], [1.86, 0.128], [2.06, 0.108], [2.16, 0.1]];
    const rings = prof.map(([d, r]) => {
      const c = d <= 1.12 ? S.clone().addScaledVector(up, d) : E.clone().addScaledVector(lo, d - 1.12);
      const kS = 0.45 * (1 - sm(-0.16, 0.22, d)), kE = sm(0.95, 1.3, d), kH = 0.45 * sm(1.98, 2.18, d);
      // mięśnie w przekroju: bark szerszy w bok, biceps/triceps grubsze przód-tył, przedramię spłaszczone, wąski nadgarstek
      const [ka, kb] = d < 0.3 ? [1.1, 1.0] : d < 0.95 ? [0.94, 1.1] : d < 1.25 ? [0.95, 0.95] : d < 1.7 ? [1.05, 0.9] : [1.0, 0.78];
      return {c, a: r * ka, b: r * kb, w: [["spine", kS], ["sh" + L, (1 - kS) * (1 - kE)], ["el" + L, kE * (1 - kH)], ["hd" + L, kH]]};
    });
    /* 30.12: ręka zaczyna się przy szyi i przechodzi przez bark jedną bryłą (dotąd zaczynała się dopiero w stawie, więc uniesione ramię wyglądało na oderwane od tułowia) */
    const P = (x, y) => new Vector3(x * s, y, 0), R = (c, a, b, kS) => ({c, a, b, w: [["spine", kS], ["sh" + L, 1 - kS]]}), al = (d) => S.clone().addScaledVector(up, d);
    const br = [R(P(0.10, 5.38), 0.13, 0.17, 1), R(P(0.24, 5.355), 0.145, 0.2, 1), R(P(0.38, 5.31), 0.165, 0.222, 0.97), R(P(0.54, 5.25), 0.195, 0.238, 0.86), R(P(0.665, 5.185), 0.225, 0.246, 0.6), R(al(0.07), 0.246, 0.243, 0.34), R(al(0.2), 0.243, 0.235, 0.12), R(al(0.36), 0.222, 0.226, 0)];
    const arm = br.concat(rings.filter((q, k) => prof[k][0] >= 0.5));
    if (opts.sleeve) { // krótki rękaw (sędziowie): koszulka do połowy ramienia, dalej skóra
      const cut = br.length; loft(B, arm.slice(0, cut + 1).map((q) => Object.assign({}, q, {a: q.a * 1.13, b: q.b * 1.13})), 18, jer); loft(B, arm.slice(cut), 18, skin);
    } else {
      loft(B, arm, 18, skin);
      loft(B, [[1, 0.05], [2, 0], [3, -0.035]].map(([i, dx]) => Object.assign({}, br[i], {c: br[i].c.clone().add(new Vector3(dx * s, 0, 0)), a: br[i].a * 1.04, b: br[i].b * 1.04})), 18, jer); // ramiączko koszulki
    }
    const hd = [[0, 0.095, 0.065], [0.12, 0.12, 0.062], [0.3, 0.128, 0.058], [0.44, 0.112, 0.05], [0.53, 0.07, 0.04]]; // [d, szerokość, grubość]
    const fw = new Vector3(0, 0, 1);
    loft(B, hd.map(([d, wd, th]) => ({c: H.clone().addScaledVector(lo, d).addScaledVector(fw, 0.015), a: th, b: wd, w: [["hd" + L, 1]]})), 12, skin,
      new Vector3(1, 0, 0).applyAxisAngle(new Vector3(0, 0, 1), A_POSE * s), new Vector3(0, 0, -1));
    const th = H.clone().addScaledVector(lo, 0.1).add(new Vector3(-0.05 * s, 0, 0.09));
    const thd = new Vector3(-0.25 * s, -1, 0.55).normalize();
    loft(B, [[0, 0.042], [0.12, 0.045], [0.24, 0.035]].map(([d, r]) => ({c: th.clone().addScaledVector(thd, d), a: r, b: r, w: [["hd" + L, 1]]})), 8, skin);
  }

  // nogi: biodro → kolano → kostka (skóra do połowy łydki, dalej skarpeta), buty za kostkę
  for (const L of ["L", "R"]) {
    const s = L === "L" ? 1 : -1, P = W("hp" + L), K = W("kn" + L), A = W("an" + L);
    const up = new Vector3().subVectors(K, P).normalize(), lo = new Vector3().subVectors(A, K).normalize();
    const at = (d) => (d <= 1.55 ? P.clone().addScaledVector(up, d) : K.clone().addScaledVector(lo, d - 1.55));
    const wl = (d) => { const kP = 0.5 * (1 - sm(-0.2, 0.3, d)), kK = sm(1.4, 1.72, d), kA = 0.5 * sm(2.8, 3.0, d);
      return [["pelvis", kP], ["hp" + L, (1 - kP) * (1 - kK)], ["kn" + L, kK * (1 - kA)], ["an" + L, kA]]; };
    const leg = [[-0.2, 0.2], [-0.08, 0.29], [0.1, 0.305], [0.45, 0.29], [0.9, 0.255], [1.3, 0.2], [1.5, 0.178], [1.58, 0.175],
      [1.72, 0.18], [1.95, 0.195], [2.15, 0.19], [2.3, 0.17]];
    loft(B, leg.map(([d, r]) => ({c: at(d).add(new Vector3(0, 0, d > 1.7 && d < 2.4 ? -0.035 : 0)), a: r * (pants ? 1.12 : d < 1.4 ? 0.97 : 1),
      b: r * (d < 1.4 ? 1.08 : d > 1.7 && d < 2.4 ? 1.12 : 1) * (pants ? 1.12 : 1), w: wl(d)})), 16, pants || skin);
    const sk = [[2.28, 0.172], [2.5, 0.15], [2.72, 0.125], [2.9, 0.118], [3.02, 0.11]];
    loft(B, sk.map(([d, r]) => ({c: at(d), a: r, b: r, w: wl(d)})), 14, sock);
    // but (za kostkę): od pięty do palców, podeszwa jaśniejsza
    const fw = new Vector3(0, 0, 1), base = new Vector3(A.x, 0, A.z);
    const sh = [[-0.2, 0.15, 0.2, 0.36], [-0.12, 0.19, 0.21, 0.46], [0.05, 0.2, 0.2, 0.44], [0.25, 0.2, 0.15, 0.3], [0.45, 0.19, 0.11, 0.22], [0.6, 0.15, 0.085, 0.16], [0.68, 0.08, 0.06, 0.11]];
    const wsh = [["an" + L, 1]];
    loft(B, sh.map(([z, a, bh, y]) => ({c: base.clone().addScaledVector(fw, z).add(new Vector3(0, y * 0.5 + 0.045, 0)), a, b: y * 0.5, w: wsh})), 14, shoe,
      new Vector3(1, 0, 0), new Vector3(0, -1, 0));
    loft(B, sh.map(([z, a]) => ({c: base.clone().addScaledVector(fw, z).add(new Vector3(0, 0.03, 0)), a: a * 1.03, b: 0.03, w: wsh})), 14, sole,
      new Vector3(1, 0, 0), new Vector3(0, -1, 0));
    // nogawka spodenek: luźna, od krocza do nad kolano, lamówka na dole
    const sl = [[-0.18, 0.37], [0.1, 0.375], [0.5, 0.36], [0.95, 0.345], [1.18, 0.34]];
    const wsl = (d) => [["pelvis", 0.5 * (1 - sm(-0.18, 0.45, d))], ["hp" + L, 1 - 0.5 * (1 - sm(-0.18, 0.45, d))]];
    if (!pants) {
      loft(B, sl.map(([d, r]) => ({c: at(d).add(new Vector3(0.02 * s, 0, 0)), a: r, b: r * 1.05, w: wsl(d)})), 18, sho);
      loft(B, [[1.17, 0.343], [1.26, 0.338]].map(([d, r]) => ({c: at(d).add(new Vector3(0.02 * s, 0, 0)), a: r, b: r * 1.05, w: wsl(d)})), 18, trim);
      // pasek z boku nogawki (lamówka), jak w strojach NBA
      loft(B, sl.slice(1).map(([d, r]) => ({c: at(d).add(new Vector3(0.02 * s + s * (r + 0.006), 0, 0)), a: 0.012, b: 0.055, w: wsl(d)})), 6, trim,
        new Vector3(1, 0, 0), new Vector3(0, 0, -1));
    }
  }
  // spodenki: pas i siedzenie (z miednicą), pasek w kolorze lamówki
  loft(B, [[2.98, 0.66, 0.47], [3.2, 0.665, 0.475], [3.45, 0.635, 0.44], [3.55, 0.6, 0.41]].map(([y, a, b]) => ({c: new Vector3(0, y, 0), a, b, w: [["pelvis", 1]]})), 28, sho,
    new Vector3(1, 0, 0), new Vector3(0, 0, 1));
  loft(B, [[3.54, 0.606, 0.416], [3.62, 0.585, 0.4]].map(([y, a, b]) => ({c: new Vector3(0, y, 0), a, b, w: [["pelvis", 0.7], ["spine", 0.3]]})), 28, trim,
    new Vector3(1, 0, 0), new Vector3(0, 0, 1));

  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(B.pos, 3));
  g.setAttribute("color", new Float32BufferAttribute(B.col, 3));
  g.setAttribute("rough", new Float32BufferAttribute(B.rg, 1));
  g.setAttribute("skinIndex", new Uint16BufferAttribute(B.si, 4));
  g.setAttribute("skinWeight", new Float32BufferAttribute(B.sw, 4));
  g.setIndex(B.idx);
  g.computeVertexNormals();
  const mat = new MeshStandardMaterial({vertexColors: true, roughness: 0.62, metalness: 0});
  mat.onBeforeCompile = (sh) => { // chropowatość z wierzchołków: skóra z lekkim połyskiem, koszulka matowa, spodenki satynowe, buty błyszczące
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float rough;\nvarying float vRough;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRough = rough;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vRough;")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vRough;")
      // obwódka światła na krawędziach sylwetki (jak w transmisji i w 2K): zawodnicy odcinają się od ciemnych trybun
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{ float fr = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);\n  totalEmissiveRadiance += diffuseColor.rgb * 0.55 * pow(fr, 3.0) + vec3(0.05, 0.048, 0.045) * pow(fr, 4.0); }");
  };
  const body = new SkinnedMesh(g, mat);
  body.castShadow = true; body.frustumCulled = false;
  root.add(body);
  const list = BONES.map((n) => bones[n]);
  body.bind(new Skeleton(list), new Matrix4());

  // numer z przodu i z tyłu, nazwisko nad numerem na plecach (z danych ESPN)
  if (opts.num !== undefined && opts.num !== "") {
    const nm = new MeshStandardMaterial({map: textTex(String(opts.num), opts.numFill || "#fff", opts.numEdge || "#111", 128, 128, String(opts.num).length > 1 ? 86 : 100),
      transparent: true, alphaTest: 0.4, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2});
    const pg = new PlaneGeometry(0.56, 0.56);
    const f = new Mesh(pg, nm); f.position.set(0, 1.02, 0.438); f.rotation.x = -0.06; spine.add(f);
    const b = new Mesh(new PlaneGeometry(0.66, 0.66), nm); b.position.set(0, 1.0, -0.43); b.rotation.y = Math.PI; b.rotation.x = 0.05; spine.add(b);
    if (opts.team) { // nazwa klubu na piersi nad numerem (zwykłym krojem, bez kopiowania liternictwa klubów)
      const tm = new MeshStandardMaterial({map: textTex(String(opts.team).toUpperCase(), opts.numFill || "#fff", opts.numEdge || "#111", 256, 64, 46, 900),
        transparent: true, alphaTest: 0.4, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2});
      const w = new Mesh(new PlaneGeometry(0.62, 0.155), tm); w.position.set(0, 1.37, 0.425); w.rotation.x = -0.12; spine.add(w);
    }
    if (opts.name) { // 28.12: większe i grubsze nazwisko z obwódką (widoczne także z daleka i na tle parkietu)
      const t = new MeshStandardMaterial({map: textTex(String(opts.name).toUpperCase(), opts.numFill || "#fff", opts.numEdge || "#111", 512, 128, 110, 900, true),
        transparent: true, alphaTest: 0.35, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2});
      const n = new Mesh(new PlaneGeometry(1.0, 0.27), t); n.position.set(0, 1.45, -0.412); n.rotation.y = Math.PI; n.rotation.x = 0.1; spine.add(n);
    }
  }
  if (opts.scale) root.scale.setScalar(opts.scale);
  return {root, pelvis, spine, neck, head, arms, legs, yaw: 0, mats: {body: mat}, body, nm: opts.name || ""};
}
