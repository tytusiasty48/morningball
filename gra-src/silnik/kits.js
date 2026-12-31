/* Stroje 30 klubów (29.12, dopracowane 30.12): własne, uproszczone wzory w barwach klubów, komplet jasny i ciemny. Trzynaście prostych szablonów
   (panele, podwójne pasy, raglan, skos, obręcz, szewrony, przejście tonalne, łuki, kliny, romby, lampas, wypustka, karczek), krój liter z własnych linii, tło ton w ton, logo klubu na spodenkach i karku; przypisanych klubom umownie; bez znaków
   producenta, ligi i sponsora, bez naśladowania konkretnych edycji. Rysowane na płaskim wykroju (współrzędne w stopach jak w model/cloth.py). */
import {CanvasTexture, SRGBColorSpace, NoColorSpace} from "three";

export const S = 1024; // arkusz stroju wspólny dla drużyny i kompletu
const W = "#f5f5f2", K = "#111114";
// klub: [szablon, barwa główna, druga, trzecia, napis na ciemnym, obrys, krój cyfr i liter (0 blok, 1 zaokrąglony, 2 pochyły), dodatki]
// dodatki: w układ napisu (l łuk, p prosto, s skos w górę, v litery rosnące ku środkowi), n dekolt (0 lamówka, 1 potrójna, 2 z klinem, 3 dwubarwna), t tło ton w ton, b pas (1–3 linie), j barwa jasnego kompletu
export const CLUBS = {
  ATL: ["klin", "#c8102e", "#fdb927", K, W, K, 0, {w: "l", n: 2, t: "piora", b: 1}], BOS: ["pasy", "#007a33", W, "#b49a5a", W, "#00491f", 0, {w: "l", n: 1, b: 2}], BKN: ["romb", K, W, "#85888d", W, "#4a4d52", 1, {w: "p", n: 0, t: "jodelka", b: 1}],
  CHA: ["luk", "#1d1160", "#00788c", "#a7a8aa", W, "#00788c", 1, {w: "v", n: 2, t: "prazki", b: 2}], CHI: ["panel", "#ce1141", K, W, W, K, 0, {w: "l", n: 1, b: 3}], CLE: ["szewron", "#6f1d36", "#fdbb30", "#b9a27a", W, "#fdbb30", 0, {w: "l", n: 3, b: 2}],
  DAL: ["karczek", "#00538c", "#b8c4ca", "#002b5e", W, "#002b5e", 2, {w: "s", n: 0, t: "gwiazdki", b: 2}], DEN: ["obrecz", "#0e2240", "#fec524", "#8b2131", "#fec524", "#8b2131", 1, {w: "v", n: 0, t: "zygzak", b: 3}], DET: ["pasy", "#1d42ba", "#c8102e", W, W, "#c8102e", 0, {w: "p", n: 1, b: 3}],
  GSW: ["luk", "#1d428a", "#ffc72c", W, "#ffc72c", "#12295a", 1, {w: "l", n: 0, t: "promienie", b: 1}], HOU: ["klin", "#ce1141", K, "#c4ced4", W, K, 2, {w: "s", n: 3, t: "skosy", b: 2}], IND: ["szewron", "#002d62", "#fdbb30", "#bec0c2", "#fdbb30", "#001938", 0, {w: "v", n: 1, t: "prazki", b: 1}],
  LAC: ["raglan", "#0c2340", "#c8102e", "#8fb8de", W, "#c8102e", 1, {w: "p", n: 0, t: "fale", b: 2}], LAL: ["panel", "#552583", "#fdb927", W, "#fdb927", "#2f1150", 0, {w: "s", n: 2, b: 1, j: "#fdb927"}], MEM: ["romb", "#12173f", "#5d76a9", "#f5b112", W, "#5d76a9", 0, {w: "l", n: 3, b: 2}],
  MIA: ["przejscie", "#98002e", "#f9a01b", K, W, "#f9a01b", 2, {w: "s", n: 1, t: "fale", b: 1}], MIL: ["luk", "#00471b", "#eee1c6", "#0077c0", "#eee1c6", "#002a10", 0, {w: "l", n: 3, t: "kratka", b: 3}], MIN: ["skos", "#0c2340", "#78be20", "#236192", W, "#236192", 1, {w: "p", n: 2, t: "zygzak", b: 1}],
  NOP: ["klin", "#0c2340", "#b4975a", "#c8102e", W, "#b4975a", 0, {w: "l", n: 1, t: "piora", b: 2}], NYK: ["lampas", "#006bb6", "#f58426", W, W, "#f58426", 0, {w: "l", n: 1, b: 3}], OKC: ["skos", "#007ac1", "#ef3b24", "#002d62", W, "#002d62", 1, {w: "s", n: 0, t: "siatka", b: 2}],
  ORL: ["przejscie", "#0077c0", K, "#c4ced4", W, K, 1, {w: "v", n: 2, t: "prazki", b: 1}], PHI: ["lampas", "#006bb6", "#ed174c", W, W, "#ed174c", 0, {w: "l", n: 3, b: 2}], PHX: ["przejscie", "#1d1160", "#e56020", "#f9ad1b", W, "#e56020", 2, {w: "s", n: 0, t: "promienie", b: 1}],
  POR: ["skos", K, "#e03a3e", W, W, "#e03a3e", 1, {w: "p", n: 3, t: "skosy", b: 1}], SAC: ["szewron", "#5a2d81", "#9aa2a8", K, W, "#2f1549", 1, {w: "v", n: 2, t: "kratka", b: 2}], SAS: ["wypustka", K, "#c4ced4", W, "#d6dde1", "#55595e", 0, {w: "p", n: 0, b: 2}],
  TOR: ["raglan", "#ce1141", K, "#b4b5b8", W, K, 1, {w: "l", n: 2, t: "zygzak", b: 1}], UTA: ["klin", "#3e2680", "#79a3dc", K, W, "#79a3dc", 1, {w: "s", n: 1, t: "zygzak", b: 2}], WAS: ["pasy", "#002b5c", "#e31837", "#c4ced4", W, "#e31837", 2, {w: "p", n: 2, b: 3}],
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), lum = (h) => { const c = hex(h); return (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255; };
const mix = (a, b, k) => { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
/* barwy kompletu: light = jasny (umownie gospodarze), inaczej ciemny (umownie goście) */
export function kitSpec(team, light, fb) {
  const c = CLUBS[team] || ["panel", (fb && fb.c) || "#1d428a", (fb && fb.s) || W, W, (fb && fb.s) || W, K, 0], [tpl, m, s, t, tx, ed, ft] = c, x = c[7] || {w: "l", n: 0, b: 1};
  if (light && x.j) return {key: team + "L", tpl, base: x.j, main: m, sec: m, acc: W, tone: mix(x.j, "#000000", 0.10), text: m, edge: W, ft, light: true, x, col: true}; // jasny komplet w barwie klubu
  if (light) { const sec = lum(s) > 0.8 ? m : s; return {key: team + "L", tpl, base: W, main: m, sec, acc: lum(t) > 0.8 ? mix(m, W, 0.45) : t, tone: "#e4e5e6", text: m, edge: lum(m) < 0.09 ? "#a9adb2" : lum(s) > 0.8 ? "#c9ccd0" : s, ft, light: true, x}; }
  return {key: team + "D", tpl, base: m, main: s, sec: lum(m) < 0.09 && lum(s) < 0.1 ? "#85888d" : s, acc: t, tone: lum(m) < 0.09 ? "#24252a" : mix(m, "#000000", 0.24), text: tx, edge: ed, ft, light: false, x};
}
const J = {x: (x, b) => (b ? 0.75 - x * 0.24 : 0.25 + x * 0.24) * S, y: (y) => (1 - (0.42 + (y - 3.3) / 2.32 * 0.575)) * S, w: 250}; // koszulka: punkt wykroju → piksel; w: piksele na stopę
const H = {x: (x, b) => (b ? 0.75 - x / 1.2 * 0.24 : 0.25 + x / 1.2 * 0.24) * S, y: (y) => (1 - (0.005 + (y - 1.93) / 1.95 * 0.4)) * S, w: 207}; // spodenki
function tools(x) {
  const trace = (m, b, P, close) => { x.beginPath(); P.forEach((p, i) => i ? x.lineTo(m.x(p[0], b), m.y(p[1])) : x.moveTo(m.x(p[0], b), m.y(p[1]))); if (close) x.closePath(); };
  const smooth = (P, n) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } } o.push(P[P.length - 1]); return o; };
  return {fill: (m, b, P, col) => { trace(m, b, P, true); x.fillStyle = col; x.fill(); }, line: (m, b, P, col, w, cap) => { trace(m, b, P); x.strokeStyle = col; x.lineWidth = w * m.w; x.lineJoin = "round"; x.lineCap = cap || "butt"; x.stroke(); }, smooth,
    clip: (b, top, f) => { x.save(); x.beginPath(); x.rect(b ? S / 2 : 0, top ? 0 : S * 0.594, S / 2, top ? S * 0.594 : S * 0.406); x.clip(); f(); x.restore(); }};
}
const mir = (P) => P.map((p) => [-p[0], p[1]]), both = (P, f) => { f(P); f(mir(P)); };
/* cyfry z własnych linii: ścięte narożniki (blok) albo zaokrąglone; bez kopiowania krojów klubowych */
const DG = {0: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, -0.001]]], 1: [[[0.12, 0.8], [0.58, 1], [0.58, 0]]], 2: [[[0, 0.72], [0, 1], [1, 1], [1, 0.55], [0, 0.24], [0, 0], [1.06, 0]]], 3: [[[0, 0.75], [0, 1], [1, 1], [1, 0], [0, 0], [0, 0.25]], [[0.36, 0.51], [1, 0.51]]],
  4: [[[0.76, 0], [0.76, 1], [0, 0.32], [1.12, 0.32]]], 5: [[[1.02, 1], [0.05, 1], [0, 0.98], [0, 0.59], [0.05, 0.56], [1, 0.56], [1, 0], [0, 0], [0, 0.24]]], 6: [[[1, 0.75], [1, 1], [0, 1], [0, 0], [1, 0], [1, 0.55], [0, 0.55]]], 7: [[[-0.04, 1], [1, 1], [0.36, 0]]], 8: [[[0, 0], [1, 0], [1, 0.40], [0.84, 0.52], [0.97, 0.63], [0.97, 1], [0.03, 1], [0.03, 0.63], [0.16, 0.52], [0, 0.40], [0, -0.001]], [[0.16, 0.52], [0.84, 0.52]]], 9: [[[1, 0.45], [0, 0.45], [0, 1], [1, 1], [1, 0], [0, 0], [0, 0.25]]]};
function digits(x, txt, cx, cy, h, mw, ft) { // rysuje bieżącym kolorem; h wysokość, mw największa szerokość
  const st = h * 0.2, dw = h * 0.43, gap = h * 0.33, n = txt.length, adv = dw + gap, tw = n * dw + (n - 1) * gap + st, k = Math.min(1, mw / tw), H_ = h - st; x.save(); x.translate(cx, cy); if (ft === 2) x.transform(1, 0, -0.13, 1, 0, 0); x.scale(k, 1); x.lineWidth = st; x.lineCap = "butt"; x.lineJoin = ft === 0 ? "bevel" : "round";
  for (let i = 0; i < n; i++) { const X = -(n * dw + (n - 1) * gap) / 2 + i * adv; for (const P of DG[txt[i]] || []) {
    const Q = P.map((p) => [X + p[0] * dw, (0.5 - p[1]) * H_]); x.beginPath();
    if (ft === 1) { // łuki w narożnikach; w ostrych kątach mały promień, żeby cyfra nie traciła kształtu
      const n_ = Q.length, cl = Math.hypot(Q[0][0] - Q[n_ - 1][0], Q[0][1] - Q[n_ - 1][1]) < 1.5, M = cl ? Q.slice(0, n_ - 1) : Q, m = M.length, at = (j) => M[(j + m) % m], arc = (j) => { const p = at(j - 1), q = at(j), r = at(j + 1), a = Math.hypot(p[0] - q[0], p[1] - q[1]), b_ = Math.hypot(r[0] - q[0], r[1] - q[1]), th = Math.acos(Math.max(-1, Math.min(1, ((p[0] - q[0]) * (r[0] - q[0]) + (p[1] - q[1]) * (r[1] - q[1])) / (a * b_ || 1)))), tl = Math.min(th < 1.35 ? h * 0.06 : h * 0.2, a * 0.48, b_ * 0.48); x.arcTo(q[0], q[1], r[0], r[1], tl * Math.tan(th / 2)); };
      if (cl) { x.moveTo((M[0][0] + M[1][0]) / 2, (M[0][1] + M[1][1]) / 2); for (let j = 1; j <= m; j++) arc(j); x.closePath(); } else { x.moveTo(M[0][0], M[0][1]); for (let j = 1; j < m - 1; j++) arc(j); x.lineTo(M[m - 1][0], M[m - 1][1]); } }
    else { const cl = Math.hypot(Q[0][0] - Q[Q.length - 1][0], Q[0][1] - Q[Q.length - 1][1]) < 1.5; (cl ? Q.slice(0, -1) : Q).forEach((q, j) => j ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cl) x.closePath(); }
    x.stroke(); } }
  x.restore();
}
/* litery z własnych linii (30.12): ten sam charakter co cyfry; ukośne końce wychodzą poza wysokość i są przycinane do linii pisma. [szerokość, łamane…] */
const O_ = [[0.17, 0], [0, 0.13], [0, 0.87], [0.17, 1], [0.83, 1], [1, 0.87], [1, 0.13], [0.83, 0], [0.169, 0]], P_ = [[0, -0.2], [0, 1], [0.84, 1], [1, 0.87], [1, 0.57], [0.84, 0.44], [0, 0.44]];
const LT = {A: [1.02, [[0, -0.2], [0, 0.78], [0.22, 1], [0.78, 1], [1, 0.78], [1, -0.2]], [[0, 0.40], [1, 0.40]]], B: [1, [[0, 0], [0, 1], [0.82, 1], [0.96, 0.88], [0.96, 0.63], [0.82, 0.52], [1, 0.40], [1, 0.13], [0.84, 0], [0, -0.001]], [[0, 0.52], [0.82, 0.52]]], C: [0.98, [[1, 0.70], [1, 0.87], [0.83, 1], [0.17, 1], [0, 0.87], [0, 0.13], [0.17, 0], [0.83, 0], [1, 0.13], [1, 0.30]]],
  D: [1, [[0, 0], [0, 1], [0.78, 1], [1, 0.83], [1, 0.17], [0.78, 0], [0, -0.001]]], E: [0.86, [[1.08, 1], [0, 1], [0, 0], [1.08, 0]], [[0, 0.51], [0.9, 0.51]]], F: [0.84, [[1.08, 1], [0, 1], [0, -0.2]], [[0, 0.49], [0.9, 0.49]]], G: [1, [[1, 0.72], [1, 0.87], [0.83, 1], [0.17, 1], [0, 0.87], [0, 0.13], [0.17, 0], [0.83, 0], [1, 0.13], [1, 0.46], [0.50, 0.46]]],
  H: [1, [[0, -0.2], [0, 1.2]], [[1, -0.2], [1, 1.2]], [[0, 0.5], [1, 0.5]]], I: [0, [[0, -0.2], [0, 1.2]]], J: [0.92, [[1, 1.2], [1, 0.13], [0.83, 0], [0.17, 0], [0, 0.13], [0, 0.34]]], K: [1, [[0, -0.2], [0, 1.2]], [[1.14, 1.2], [0.08, 0.42]], [[0.36, 0.60], [1.16, -0.2]]], L: [0.84, [[0, 1.2], [0, 0], [1.08, 0]]],
  M: [1.3, [[0, -0.2], [0, 1.02], [0.5, 0.36], [1, 1.02], [1, -0.2]]], N: [1.05, [[0, -0.2], [0, 1.02], [1, -0.02], [1, 1.2]]], O: [1, O_], P: [0.96, P_], Q: [1, O_, [[0.62, 0.32], [1.12, -0.14]]], R: [1, P_, [[0.46, 0.44], [1.10, -0.2]]], S: [0.96, [[1, 0.76], [1, 0.87], [0.83, 1], [0.17, 1], [0, 0.87], [0, 0.64], [0.17, 0.52], [0.83, 0.50], [1, 0.38], [1, 0.13], [0.83, 0], [0.17, 0], [0, 0.13], [0, 0.24]]],
  T: [0.96, [[-0.1, 1], [1.1, 1]], [[0.5, 1], [0.5, -0.2]]], U: [1, [[0, 1.2], [0, 0.13], [0.17, 0], [0.83, 0], [1, 0.13], [1, 1.2]]], V: [1.04, [[-0.11, 1.2], [0.5, 0.02], [1.11, 1.2]]], W: [1.5, [[-0.055, 1.2], [0.25, 0.02], [0.5, 0.74], [0.75, 0.02], [1.055, 1.2]]], X: [1.02, [[-0.2, -0.2], [1.2, 1.2]], [[-0.2, 1.2], [1.2, -0.2]]], Y: [1.02, [[-0.2, 1.24], [0.5, 0.46], [1.2, 1.24]], [[0.5, 0.5], [0.5, -0.2]]], Z: [0.94, [[-0.08, 1], [1.02, 1], [-0.02, 0], [1.08, 0]]], " ": [0.32]};
/* nazwa klubu na klatce: układ w (l łuk, p prosto, s skos, v litery rosnące ku środkowi), wypełnienie, obrys i cień */
function wordmark(x, txt, cx, cy, h, mw, ft, w, fill, edge, sh) {
  const t = txt.toUpperCase().split(""), n = t.length, dw = h * 0.50, st = h * 0.205, gap = h * 0.30, G = t.map((c) => LT[c] || (DG[c] ? [0.94, ...DG[c]] : LT[" "])), tw = G.reduce((a, g) => a + g[0] * dw + gap, 0) - gap, k = Math.min(1.12, mw / (tw + st + 14)), Z = 2;
  const m = document.createElement("canvas"); m.width = 300 * Z; m.height = 150 * Z; const y = m.getContext("2d"); y.scale(Z, Z); y.translate(150, 75); if (w === "s") { y.rotate(-0.10); y.transform(1, 0, -0.16, 1, 0, 0); } y.strokeStyle = "#fff"; y.lineWidth = st; y.lineCap = "butt"; y.lineJoin = ft === 1 ? "round" : "miter"; y.miterLimit = 2.2;
  let u = -tw / 2; const R = tw * k * 1.35; for (let i = 0; i < n; i++) { const g = G[i], wd = g[0] * dw, c = (u + wd / 2) * k, e = c / Math.max(1, tw * k / 2); y.save();
    if (w === "l") { const a = c / R; y.translate(R * Math.sin(a), R * (1 - Math.cos(a)) - tw * k * 0.032); y.rotate(a * 0.92); } else y.translate(c, 0);
    let hy = 1; if (w === "v") { hy = 1.30 - 0.42 * e * e; y.translate(0, -(hy - 1) * h * 0.5 + h * 0.05); } y.scale(k, hy); y.beginPath(); y.rect(-wd / 2 - st * 1.2, -h / 2, wd + st * 2.4, h); y.clip(); const H_ = h - st;
    for (const P of g.slice(1)) { const Q = P.map((p) => [(p[0] - 0.5) * wd, (0.5 - p[1]) * H_]), cl = Math.hypot(Q[0][0] - Q[Q.length - 1][0], Q[0][1] - Q[Q.length - 1][1]) < 1; y.beginPath(); (cl ? Q.slice(0, -1) : Q).forEach((q, j) => j ? y.lineTo(q[0], q[1]) : y.moveTo(q[0], q[1])); if (cl) y.closePath(); y.stroke(); }
    y.restore(); u += wd + gap; }
  const tint = (col) => { const q = document.createElement("canvas"); q.width = m.width; q.height = m.height; const z = q.getContext("2d"); z.drawImage(m, 0, 0); z.globalCompositeOperation = "source-in"; z.fillStyle = col; z.fillRect(0, 0, q.width, q.height); return q; };
  const put = (im, dx, dy) => x.drawImage(im, cx - 150 + dx, cy - 75 + dy, 300, 150), ring = (im, e, ox, oy) => { for (let i = 0; i < 16; i++) put(im, ox + Math.cos(i * Math.PI / 8) * e, oy + Math.sin(i * Math.PI / 8) * e); };
  if (sh) { const q = tint(sh); ring(q, 2.6, 2.2, 2.6); } if (edge) ring(tint(edge), 2.7, 0, 0); put(tint(fill), 0, 0);
}
/* tło ton w ton: widoczne z bliska, z daleka zlewa się z barwą stroju */
function tonal(x, sp) {
  const t = sp.x && sp.x.t; if (!t) return; const pin = t === "prazki", col = pin ? (sp.light ? mix(sp.base, sp.sec, 0.30) : mix(sp.base, sp.acc, 0.34)) : sp.light ? mix(sp.base, "#000000", 0.055) : lum(sp.base) < 0.12 ? mix(sp.base, W, 0.085) : mix(sp.base, "#000000", 0.13);
  x.save(); x.strokeStyle = x.fillStyle = col; x.lineJoin = "round"; const L = (P, w) => { x.beginPath(); P.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.lineWidth = w; x.stroke(); };
  for (const b of [0, 1]) { const c = (b ? 0.75 : 0.25) * S; x.save(); x.beginPath(); x.rect(b * S / 2, 0, S / 2, S); x.clip();
    if (pin) for (let i = -10; i <= 10; i++) L([[c + i * 25, 0], [c + i * 25, S]], 3.2);
    else if (t === "skosy") for (let i = -30; i < 60; i++) L([[c - 260, i * 24], [c + 260, i * 24 + 190]], 9);
    else if (t === "zygzak") for (let i = 0; i < 44; i++) { const P = []; for (let j = -8; j <= 8; j++) P.push([c + j * 34, i * 26 + (j & 1 ? 0 : 24)]); L(P, 8); }
    else if (t === "jodelka") for (let j = -7; j < 7; j++) for (let i = -2; i < 90; i++) L([[c + j * 38, i * 13 + (j & 1 ? 26 : 0)], [c + (j + 1) * 38 - 3, i * 13 + (j & 1 ? 0 : 26)]], 4.5);
    else if (t === "fale") for (let i = 0; i < 40; i++) { const P = []; for (let j = 0; j <= 64; j++) P.push([c - 256 + j * 8, i * 28 + 8 * Math.sin(j * 0.42 + i * 0.6)]); L(P, 8); }
    else if (t === "promienie") for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * Math.PI, d = Math.PI / 80, q = S * 0.36; x.beginPath(); x.moveTo(c, q); x.lineTo(c + 1300 * Math.cos(a - d), q + 1300 * Math.sin(a - d)); x.lineTo(c + 1300 * Math.cos(a + d), q + 1300 * Math.sin(a + d)); x.fill(); }
    else if (t === "siatka") for (let i = 0; i < 48; i++) for (let j = -7; j <= 7; j++) { const X = c + j * 36 + (i & 1 ? 18 : 0), Y = i * 22, P = []; for (let k = 0; k <= 6; k++) P.push([X + 12 * Math.sin(k * Math.PI / 3), Y + 12 * Math.cos(k * Math.PI / 3)]); L(P, 4); }
    else if (t === "kratka") { for (let i = -7; i <= 7; i++) L([[c + i * 36, 0], [c + i * 36, S]], 10); for (let i = 0; i < 30; i++) L([[c - 256, i * 36], [c + 256, i * 36]], 10); }
    else if (t === "gwiazdki") for (let i = 0; i < 26; i++) for (let j = -5; j <= 5; j++) { const X = c + j * 50 + (i & 1 ? 25 : 0), Y = i * 42; x.beginPath(); for (let k = 0; k < 10; k++) { const r = k & 1 ? 4.4 : 11, a = k * Math.PI / 5; x.lineTo(X + r * Math.sin(a), Y - r * Math.cos(a)); } x.closePath(); x.fill(); }
    else if (t === "piora") for (let i = 0; i < 34; i++) for (const g of [-1, 1]) for (let j = 0; j < 6; j++) { const X = c + g * (14 + j * 42), Y = i * 34 + j * 13; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + g * 24, Y + 2, X + g * 38, Y + 26); x.quadraticCurveTo(X + g * 14, Y + 20, X, Y); x.fill(); }
    x.restore(); }
  x.restore();
}
/* logo klubu (obrazek z ESPN, ten sam co na tablicy wyniku) */
const LOGO = {}; export function logoImg(u) { if (!u || typeof Image === "undefined") return null; if (LOGO[u]) return LOGO[u]; const i = new Image(); i.decoding = "async"; if (!/^data:/.test(u)) i.crossOrigin = "anonymous"; i.src = u; return (LOGO[u] = i); }
function word(x, t, cx, cy, s, mw, fill, edge, lw) { // napis zwykłym, grubym krojem; długi zwęża się w poziomie
  x.save(); x.font = "900 " + s + "px Figtree, Arial Black, Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; const k = Math.min(1, mw / (x.measureText(t).width + (lw || 0))); x.translate(cx, cy); x.scale(k, 1);
  if (edge) { x.lineWidth = lw; x.strokeStyle = edge; x.strokeText(t, 0, 0); } if (fill) { x.fillStyle = fill; x.fillText(t, 0, 0); } x.restore();
}
const SIDE = [[0.934, 3.3], [0.95, 3.9], [0.965, 4.58]], OUT = [[1.15, 1.9], [1.165, 2.5], [1.09, 3.05], [0.92, 3.5], [0.72, 3.9]];
const inset = (P, d) => P.map((p) => [p[0] - (typeof d === "function" ? d(p[1]) : d), p[1]]);
/* szablony: rysują na przodzie i tyle (b), z lewej i prawej symetrycznie, żeby wzór schodził się na szwach */
const TPL = {
  panel(q, b, c) { const s = q.smooth(SIDE.concat([[0.86, 4.66]]), 10), i = q.smooth([[0.70, 3.3], [0.685, 3.9], [0.70, 4.35], [0.80, 4.70]], 10); both(s.concat(i.slice().reverse()), (P) => q.fill(J, b, P, c.sec)); both(i, (P) => q.line(J, b, P, c.acc, 0.03));
    const o = q.smooth(OUT, 10), k = q.smooth([[0.80, 1.9], [0.86, 2.5], [0.84, 3.05], [0.76, 3.5], [0.62, 3.9]], 10); both(o.concat(k.slice().reverse()), (P) => q.fill(H, b, P, c.sec)); both(k, (P) => q.line(H, b, P, c.acc, 0.03)); },
  pasy(q, b, c) { const s = q.smooth(SIDE.concat([[0.93, 4.66]]), 10), o = q.smooth(OUT, 10); for (const [d, w, col] of [[0.03, 0.085, c.sec], [0.135, 0.05, c.acc === W && c.light ? c.main : c.acc], [0.215, 0.05, c.sec]]) { both(inset(s, d), (P) => q.line(J, b, P, col, w)); both(inset(o, d * 1.15), (P) => q.line(H, b, P, col, w * 1.1)); } },
  raglan(q, b, c) { const e = b ? [[0.22, 5.46], [0.40, 5.12], [0.74, 4.70]] : [[0.27, 5.26], [0.42, 5.02], [0.74, 4.70]], l = q.smooth(e, 12); both(l.concat([[1, 4.62], [1, 5.7], [0.2, 5.7]]), (P) => q.fill(J, b, P, c.sec)); both(l, (P) => q.line(J, b, P, c.acc, 0.035)); both(q.smooth(SIDE, 10), (P) => q.line(J, b, P, c.sec, 0.10));
    const h = [[0.02, 2.13], [0.6, 2.13], [1.2, 2.13]]; both(h.concat([[1.2, 1.85], [0, 1.85]]), (P) => q.fill(H, b, P, c.sec)); both(h, (P) => q.line(H, b, P, c.acc, 0.03)); both(q.smooth(OUT, 10), (P) => q.line(H, b, P, c.sec, 0.12)); },
  skos(q, b, c) { const g = b ? -1 : 1, t = c.light ? "#d9dbde" : c.tone, B = (o, w, col) => q.fill(J, b, [[-0.62 * g, 5.75 + o], [-0.62 * g, 5.75 + o - w], [1.02 * g, 3.55 + o - w], [1.02 * g, 3.55 + o]], col); B(0.02, 0.62, t); B(0.12, 0.075, c.sec); B(-0.63, 0.045, c.acc);
    const D = (o, w, col) => q.fill(H, b, [[0.10 * g, 2.62 + o], [0.10 * g, 2.62 + o - w], [1.25 * g, 3.42 + o - w], [1.25 * g, 3.42 + o]], col); D(0.0, 0.34, t); D(0.075, 0.07, c.sec); D(-0.37, 0.045, c.acc); both(q.smooth(SIDE, 8), (P) => q.line(J, b, P, c.sec, 0.06)); both(q.smooth(OUT, 8), (P) => q.line(H, b, P, c.sec, 0.07)); },
  obrecz(q, b, c) { const R = (y, w, col) => q.fill(J, b, [[-1, y - w / 2], [1, y - w / 2], [1, y + w / 2], [-1, y + w / 2]], col); R(3.93, 0.15, c.sec); R(4.045, 0.03, c.acc); R(3.815, 0.03, c.acc);
    const T = (y, w, col) => q.fill(H, b, [[-1.25, y - w / 2], [1.25, y - w / 2], [1.25, y + w / 2], [-1.25, y + w / 2]], col); T(2.2, 0.13, c.sec); T(2.305, 0.028, c.acc); T(2.095, 0.028, c.acc); },
  szewron(q, b, c) { for (const [o, w, col] of [[0, 0.07, c.sec], [-0.12, 0.05, c.acc], [-0.22, 0.035, c.sec]]) { q.line(J, b, [[-1, 4.14 + o], [0, 3.82 + o], [1, 4.14 + o]], col, w); }
    for (const [o, w, col] of [[0, 0.075, c.sec], [0.13, 0.05, c.acc], [0.235, 0.035, c.sec]]) both([[1.25, 2.95 - o], [0.74, 2.62 - o], [1.25, 2.29 - o]], (P) => q.line(H, b, P, col, w)); },
  przejscie(q, b, c, x) { const e = c.light && lum(c.sec) < 0.55 ? c.main : c.sec, y0 = c.light ? 2.95 : 3.86; // jasny: biel przechodzi w barwę klubu dopiero na dole nogawek
    if (!c.light) { const g = x.createLinearGradient(0, J.y(4.75), 0, J.y(3.5)); g.addColorStop(0, c.base); g.addColorStop(1, mix(c.base, e, 0.55)); x.fillStyle = g; x.fillRect(b ? S / 2 : 0, 0, S / 2, S * 0.594); }
    const h = x.createLinearGradient(0, H.y(y0), 0, H.y(1.95)); h.addColorStop(0, c.light ? c.base : mix(c.base, e, 0.55)); h.addColorStop(1, mix(c.base, e, c.light ? 0.9 : 1)); x.fillStyle = h; x.fillRect(b ? S / 2 : 0, S * 0.594, S / 2, S * 0.406); both(q.smooth(SIDE, 8), (P) => q.line(J, b, P, c.acc, 0.05)); both(q.smooth(OUT, 8), (P) => q.line(H, b, P, c.acc, 0.06)); },
  luk(q, b, c) { const a = q.smooth([[0.98, 4.5], [0.78, 4.22], [0.72, 3.9], [0.80, 3.55], [0.98, 3.3]], 12), h = q.smooth([[1.25, 3.3], [0.86, 2.9], [0.76, 2.5], [0.84, 2.15], [1.1, 1.85]], 12); both(a, (P) => q.fill(J, b, P, c.tone)); both(a, (P) => q.line(J, b, P, c.sec, 0.055)); both(inset(a, 0.075), (P) => q.line(J, b, P, c.acc, 0.025)); both(h, (P) => q.fill(H, b, P, c.tone)); both(h, (P) => q.line(H, b, P, c.sec, 0.06)); both(inset(h, 0.085), (P) => q.line(H, b, P, c.acc, 0.028)); },
  klin(q, b, c) { both([[1, 4.42], [0.50, 3.3], [1, 3.3]], (P) => q.fill(J, b, P, c.sec)); both([[0.985, 4.52], [0.445, 3.3]], (P) => q.line(J, b, P, c.acc, 0.03)); both([[1.18, 3.2], [0.52, 1.85], [1.25, 1.85]], (P) => q.fill(H, b, P, c.sec)); both([[1.165, 3.32], [0.45, 1.85]], (P) => q.line(H, b, P, c.acc, 0.032)); },
  karczek(q, b, c, x) { // krój koszuli westernowej (30.12): karczek z wypustką i napami, na spodenkach łukowe kieszenie
    const fl = c.light ? mix(W, c.main, 0.17) : c.acc, pp = c.light ? c.main : c.sec, dot = (m, X, Y) => { x.beginPath(); x.arc(m.x(X, b), m.y(Y), 4.6, 0, 7); x.fillStyle = c.light ? c.main : W; x.fill(); x.lineWidth = 1.5; x.strokeStyle = c.light ? W : c.acc; x.stroke(); };
    const e = b ? q.smooth([[0, 4.858], [0.07, 4.878], [0.34, 4.880], [0.56, 4.876], [0.80, 4.868]], 10) : q.smooth([[0.20, 5.26], [0.34, 5.05], [0.475, 4.915], [0.56, 4.965], [0.80, 4.95]], 10), top = b ? [[0.80, 5.7], [0, 5.7]] : [[0.80, 5.7], [0.16, 5.7]];
    both(e.concat(top), (P) => q.fill(J, b, P, fl)); both(e, (P) => q.line(J, b, P, pp, b ? 0.022 : 0.034)); if (!b) both(e.map((p) => [p[0], p[1] + 0.045]), (P) => q.line(J, b, P, pp, 0.010)); if (!b) for (const g of [-1, 1]) dot(J, g * 0.477, 4.985);
    const s = q.smooth(SIDE.concat([[0.93, 4.66]]), 10), o = q.smooth(OUT, 10); both(inset(s, 0.05), (P) => q.line(J, b, P, fl, 0.13)); both(inset(s, 0.115), (P) => q.line(J, b, P, pp, 0.028)); both(inset(o, 0.06), (P) => q.line(H, b, P, fl, 0.15)); both(inset(o, 0.135), (P) => q.line(H, b, P, pp, 0.032));
    const k = q.smooth(b ? [[0.34, 3.42], [0.52, 3.35], [0.70, 3.42]] : [[0.40, 3.64], [0.47, 3.43], [0.66, 3.31], [0.88, 3.28]], 12); both(k, (P) => q.line(H, b, P, pp, 0.032)); for (const p of [k[0], k[k.length - 1]]) for (const g of [-1, 1]) dot(H, g * p[0], p[1]); },
  lampas(q, b, c) { const s = q.smooth(SIDE.concat([[0.93, 4.66]]), 10), o = q.smooth(OUT, 10), B = (m, P, w0, w) => { both(inset(P, w0), (Q) => q.line(m, b, Q, c.acc === W && c.light ? c.main : c.acc, w * 1.42)); both(inset(P, w0), (Q) => q.line(m, b, Q, c.sec, w)); }; B(J, s, 0.115, 0.17); B(H, o, 0.135, 0.20); }, // szeroki pas z cienkimi brzegami
  wypustka(q, b, c) { const a = q.smooth([[0.98, 4.62], [0.86, 4.30], [0.80, 3.9], [0.82, 3.3]], 12), o = q.smooth([[0.92, 3.9], [0.93, 3.4], [0.99, 2.9], [1.02, 2.4], [0.98, 1.85]], 12); both(a.concat([[1.05, 3.3], [1.05, 4.62]]), (P) => q.fill(J, b, P, c.tone)); both(a, (P) => q.line(J, b, P, c.sec, 0.03)); both(o.concat([[1.3, 1.85], [1.3, 3.9]]), (P) => q.fill(H, b, P, c.tone)); both(o, (P) => q.line(H, b, P, c.sec, 0.032)); }, // cienka linia i ciemniejszy bok
  romb(q, b, c, x) { const s = q.smooth(SIDE.concat([[0.88, 4.66]]), 10), i = q.smooth([[0.66, 3.3], [0.66, 3.9], [0.70, 4.35], [0.82, 4.70]], 10), o = q.smooth(OUT, 10), k = q.smooth([[0.76, 1.9], [0.82, 2.5], [0.80, 3.05], [0.74, 3.5], [0.6, 3.9]], 10);
    for (const [m, A, B, r] of [[J, s, i, 0.105], [H, o, k, 0.115]]) both(A.concat(B.slice().reverse()), (P) => { x.save(); x.beginPath(); P.forEach((p, j) => j ? x.lineTo(m.x(p[0], b), m.y(p[1])) : x.moveTo(m.x(p[0], b), m.y(p[1]))); x.closePath(); x.clip(); x.fillStyle = c.tone; x.fillRect(b ? S / 2 : 0, 0, S / 2, S);
      const sg = P[0][0] < 0 ? -1 : 1; for (let v = 1.85, n = 0; v < 5; v += r, n++) for (let u = 0.5; u < 1.35; u += r * 2) { const X = sg * (u + (n % 2 ? r : 0)); q.fill(m, b, [[X - r * 0.8, v], [X, v + r * 0.8], [X + r * 0.8, v], [X, v - r * 0.8]], n % 4 === 1 ? c.acc : c.sec); } x.restore(); q.line(m, b, sg < 0 ? mir(B) : B, c.sec, 0.028); }); },
};
const TEAM = {}; // tekstury wspólne: klub + komplet
/* arkusz drużyny: podkład, szablon, lamówki, pas, nazwa klubu; numer i nazwisko są osobno (plate) */
const ext = (P) => { const n = P.length, e = (a, b_, d) => { const L = Math.hypot(a[0] - b_[0], a[1] - b_[1]) || 1; return [a[0] + (a[0] - b_[0]) / L * d, a[1] + (a[1] - b_[1]) / L * d]; }; return P[0][1] > P[n - 1][1] ? [e(P[0], P[1], 0.12), ...P] : [...P, e(P[n - 1], P[n - 2], 0.12)]; }; // lamówka wychodzi poza szew barku, bez przerwy na styku
export function teamKit(cut, sp, name, abbr, logo) {
  const id = sp.key + (name || "") + (logo ? "+" : ""); if (TEAM[id]) return TEAM[id];
  const c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d"), q = tools(x), X = sp.x || {}; x.fillStyle = sp.base; x.fillRect(0, 0, S, S); tonal(x, sp);
  const T1 = sp.light ? sp.main : sp.sec, T2 = sp.light && !sp.col && lum(sp.acc) > 0.72 ? sp.sec : sp.acc, SH = sp.light ? "rgba(0,0,0,0.16)" : "rgba(0,0,0,0.30)"; // barwy lamówek, cień pod nimi
  let nY = 9; for (const e of ["neckL", "neckR"]) for (const p of cut.j.f[e]) nY = Math.min(nY, p[1]);
  for (const b of [false, true]) {
    const k = b ? "b" : "f";
    x.save(); x.beginPath(); x.rect(b ? S / 2 : 0, 0, S / 2, S); x.clip(); (TPL[sp.tpl] || TPL.panel)(q, b, sp, x); x.restore();
    q.clip(b, true, () => {
      if (!b && X.n === 2) { q.fill(J, b, [[-0.19, nY + 0.10], [0, nY - 0.165], [0.19, nY + 0.10]], T2); q.fill(J, b, [[-0.15, nY + 0.10], [0, nY - 0.118], [0.15, nY + 0.10]], T1); } // klin pod dekoltem
      const E = ["neckL", "neckR", "armL", "armR"].map((e) => ext(cut.j[k][e])), row = (w, col) => { for (const P of E) q.line(J, b, P, col, w, "round"); };
      row(0.215, SH); if (X.n === 1) { row(0.20, T1); row(0.135, T2); row(0.072, T1); } else { row(0.19, T2); row(0.142, T1); }
      if (X.n === 3) for (const e of ["neckL", "neckR"]) { const P = ext(cut.j[k][e]).filter((p) => b || p[1] < nY + 0.24); if (P.length > 1) q.line(J, b, P, T2, 0.142, "butt"); } // dolna część dekoltu w drugiej barwie
    });
    q.clip(b, false, () => {
      if (!["klin", "luk", "panel", "romb", "lampas"].includes(sp.tpl)) both([[1.30, 2.42], [1.13, 2.40], [1.02, 1.80], [1.30, 1.80]], (P) => { q.fill(H, b, P, T1); q.line(H, b, P.slice(1, 3), T2, 0.03); }); // wstawka w rozcięciu nogawki
      for (const s of ["L", "R"]) { const P = cut.s[k]["hem" + s]; q.line(H, b, P, SH, 0.255); q.line(H, b, P, T2, 0.235); q.line(H, b, P, T1, 0.165); if (X.b > 1) { q.line(H, b, P, T2, 0.075); q.line(H, b, P, T1, 0.035); } }
      const R = (y0, y1, col) => q.fill(H, b, [[-1.2, y0], [1.2, y0], [1.2, y1], [-1.2, y1]], col), wb = sp.light ? sp.main : sp.tone, l1 = sp.light ? (sp.col ? sp.base : W) : sp.sec, l2 = sp.light ? (lum(sp.sec) > 0.8 || sp.sec === sp.main ? sp.acc : sp.sec) : sp.acc; R(3.665, 3.70, SH); R(3.69, 3.95, wb);
      if (X.b === 1) R(3.755, 3.795, l1); else if (X.b === 2) { R(3.725, 3.752, l1); R(3.80, 3.827, l1); } else { R(3.728, 3.748, l1); R(3.762, 3.792, l2); R(3.806, 3.826, l1); }
      if (!b) { const cd = lum(sp.base) > 0.6 ? mix(sp.base, sp.main, 0.12) : "#e9e9e6", C1 = q.smooth([[-0.02, 3.76], [-0.075, 3.66], [-0.05, 3.54], [-0.085, 3.41]], 8), C2 = q.smooth([[0.02, 3.76], [0.06, 3.65], [0.035, 3.55], [0.055, 3.45]], 8); // sznurek
        for (const P of [C1, C2]) q.line(H, b, P.map((p) => [p[0] + 0.012, p[1] - 0.012]), "rgba(0,0,0,0.32)", 0.036, "round"); for (const P of [C1, C2]) { q.line(H, b, P, cd, 0.026, "round"); q.line(H, b, P.slice(-3), mix(cd, "#000000", 0.35), 0.028, "round"); } }
    });
  }
  if (name) wordmark(x, name, J.x(0, false), J.y(4.742), 58, 236, sp.ft, X.w || "l", sp.text, sp.edge === sp.base ? null : sp.edge, null);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const im = logoImg(logo), put = () => { let rg = null; // logo zlewające się z tkaniną dostaje cienką obwódkę
    try { const n = 48, a = document.createElement("canvas"); a.width = a.height = n; const y = a.getContext("2d", {willReadFrequently: true}); y.drawImage(im, 0, 0, n, n); const d = y.getImageData(0, 0, n, n).data, B = hex(sp.base); let c0 = 0, c1 = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { c0++; if (Math.hypot(d[i] - B[0], d[i + 1] - B[1], d[i + 2] - B[2]) < 75) c1++; }
      if (c1 > 0.30 * c0) { const o = document.createElement("canvas"); o.width = im.width; o.height = im.height; const z = o.getContext("2d"); z.drawImage(im, 0, 0); z.globalCompositeOperation = "source-in"; z.fillStyle = sp.light ? sp.main : W; z.fillRect(0, 0, o.width, o.height); rg = o; } } catch (e) { rg = null; }
    const g = (px, py, w) => { const k = Math.min(w / im.width, w / im.height), D = (i, dx, dy) => x.drawImage(i, px - im.width * k / 2 + dx, py - im.height * k / 2 + dy, im.width * k, im.height * k); if (rg) for (let i = 0; i < 12; i++) D(rg, Math.cos(i * Math.PI / 6) * w * 0.03, Math.sin(i * Math.PI / 6) * w * 0.03); D(im, 0, 0); }; x.imageSmoothingQuality = "high"; g(H.x(-0.60, false), H.y(2.50), 96); g(J.x(0, true), J.y(5.285), 40); }; // logo: lewa nogawka i kark
  const late = () => { if (abbr) word(x, abbr, H.x(-0.56, false), H.y(2.40), 42, 88, sp.text); };
  if (im) { if (im.complete && im.width) put(); else { im.addEventListener("load", () => { put(); t.needsUpdate = true; }); im.addEventListener("error", () => { late(); t.needsUpdate = true; }); } } else late();
  return (TEAM[id] = t);
}
/* numer z przodu i z tyłu oraz nazwisko: mała mapa masek zawodnika (czerwony wypełnienie, zielony obrys); barwy dopiero w cieniowaniu */
export const PW = 512, PH = 320, PLATE = { // [środek wykroju x, y, pół szerokości, pół wysokości (stopy)], [okno na mapie w pikselach]
  num: [[0, 4.325, 0.44, 0.31], [286, 120, 226, 159]], back: [[0, 4.42, 0.60, 0.42], [0, 120, 286, 200]], name: [[0, 5.03, 0.505, 0.13], [0, 0, 466, 120]]};
export function plate(num, name, ft) {
  const c = document.createElement("canvas"); c.width = PW; c.height = PH; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, PW, PH);
  const item = (w, draw, e) => { const m = document.createElement("canvas"); m.width = w[2]; m.height = w[3]; const y = m.getContext("2d"); y.strokeStyle = y.fillStyle = "#0f0"; draw(y, w[2], w[3]); x.save(); x.beginPath(); x.rect(w[0], w[1], w[2], w[3]); x.clip(); if (e) for (let i = 0; i < 16; i++) x.drawImage(m, w[0] + Math.cos(i * Math.PI / 8) * e, w[1] + Math.sin(i * Math.PI / 8) * e);
    y.globalCompositeOperation = "source-in"; y.fillStyle = "#f00"; y.fillRect(0, 0, w[2], w[3]); x.drawImage(m, w[0], w[1]); x.restore(); };
  const n = num === undefined || num === null ? "" : String(num).replace(/\D/g, "");
  if (n) { item(PLATE.num[1], (y, w, h) => digits(y, n, w / 2, h / 2, h * 0.84, w * 0.9, ft), 5); item(PLATE.back[1], (y, w, h) => digits(y, n, w / 2, h / 2, h * 0.88, w * 0.9, ft), 7); }
  if (name) item(PLATE.name[1], (y, w, h) => word(y, String(name).toUpperCase(), w / 2, h * 0.53, h * 0.98, w - 12, "#0f0"), 0);
  const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 8; return t;
}
function bump(x, S) { // szara wysokość → nachylenie (R, G) i zagłębienie (B)
  const d = x.getImageData(0, 0, S, S), a = d.data, h = new Float32Array(S * S); for (let i = 0; i < S * S; i++) h[i] = a[i * 4] / 255;
  const g = new Float32Array(S * S); for (let y = 1; y < S - 1; y++) for (let i = y * S + 1; i < y * S + S - 1; i++) g[i] = (h[i] * 4 + (h[i - 1] + h[i + 1] + h[i - S] + h[i + S]) * 2 + h[i - S - 1] + h[i - S + 1] + h[i + S - 1] + h[i + S + 1]) / 16;
  for (let y = 0; y < S; y++) for (let i = y * S, e = i + S; i < e; i++) { const X = i % S, l = X ? g[i - 1] : g[i], r = X < S - 1 ? g[i + 1] : g[i], u = y ? g[i - S] : g[i], v = y < S - 1 ? g[i + S] : g[i]; a[i * 4] = 128 + Math.max(-1, Math.min(1, (r - l) * 4)) * 127; a[i * 4 + 1] = 128 + Math.max(-1, Math.min(1, (u - v) * 4)) * 127; a[i * 4 + 2] = Math.min(255, 255 * (0.5 + g[i])); a[i * 4 + 3] = 255; } x.putImageData(d, 0, 0);
}
/* rzeźba wspólna dla wszystkich: lamówki, szwy, ściągacz w pasie, dziurki tkaniny (R, G nachylenie, B zagłębienia) */
let RELIEF = null;
export function relief(cut) {
  if (RELIEF) return RELIEF;
  const c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d", {willReadFrequently: true}), q = tools(x); x.fillStyle = "#808080"; x.fillRect(0, 0, S, S);
  for (const b of [false, true]) { const k = b ? "b" : "f";
    q.clip(b, true, () => { for (const s of ["L", "R"]) q.line(J, b, cut.j[k]["side" + s], "#6a6a6a", 0.028); for (const [col, w] of [["#5e5e5e", 0.155], ["#b4b4b4", 0.13], ["#a2a2a2", 0.05]]) for (const e of ["neckL", "neckR", "armL", "armR"]) q.line(J, b, cut.j[k][e], col, w, "round"); });
    q.clip(b, false, () => { for (const s of ["L", "R"]) { q.line(H, b, cut.s[k]["out" + s], "#6a6a6a", 0.03); q.line(H, b, cut.s[k]["hem" + s], "#5c5c5c", 0.155); q.line(H, b, cut.s[k]["hem" + s], "#949494", 0.14); q.line(H, b, cut.s[k]["hem" + s], "#707070", 0.09); q.line(H, b, cut.s[k]["hem" + s], "#909090", 0.075); }
      for (let i = 0; i < 46; i++) { const u0 = -1.15 + i * 0.05 + ((i * 7919) % 17 - 8) * 0.0016, L_ = 0.16 + ((i * 104729) % 29) / 29 * 0.42, g = x.createLinearGradient(0, H.y(3.70), 0, H.y(3.70 - L_)), cc = i % 2 ? "150,150,150" : "104,104,104"; g.addColorStop(0, "rgba(" + cc + ",0.95)"); g.addColorStop(1, "rgba(" + cc + ",0)"); q.line(H, b, [[u0, 3.71], [u0 * 1.015, 3.70 - L_ * 0.5], [u0 * 1.03, 3.70 - L_]], g, 0.034); } // marszczenie od gumki w pasie
      const y0 = H.y(3.93), y1 = H.y(3.705); x.fillStyle = "#4e4e4e"; x.fillRect(b ? S / 2 : 0, y1, S / 2, 3); let u = b ? S / 2 : 0, i = 0; while (u < (b ? S : S / 2)) { const w = 4 + ((i * 7919) % 5); x.fillStyle = i % 2 ? "#8f8f8f" : "#7a7a7a"; x.fillRect(u, y0, w, y1 - y0); u += w; i++; } }); }
  bump(x, S); const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 4; return (RELIEF = t);
}
/* strój sędziego (etap 3): szara koszulka z krótkim rękawem i czarnymi wstawkami, czarne spodnie z paskiem; wygląd umowny, bez numeru, nazwiska
   i znaków ligi. Układ jak w model/sedzia.py: u góry rękawy, w środku koszulka (przód, tył), na dole spodnie (przód, tył). */
const YR = {f: 5.6, b: 5.54}, NKR = {f: [[0.30, 5.6], [0.255, 5.40], [0.12, 5.21], [0, 5.10]], b: [[0.30, 5.54], [0.17, 5.465], [0, 5.44]]}, SDR = [[0.93, 3.30], [0.97, 3.9], [0.985, 4.50]], AHR = (k) => [[0.985, 4.50], [0.86, 4.58], [0.775, 4.78], [0.765, 5.05], [0.80, YR[k] - 0.20]];
const OUTR = [[0.88, 0.34], [0.97, 1.2], [1.06, 1.75], [1.20, 2.35], [1.17, 3.0], [0.95, 3.5], [0.72, 3.86]];
const maps = (Z) => ({J: {x: (x, b) => (b ? 0.75 - x / 0.985 * 0.24 : 0.25 + x / 0.985 * 0.24) * Z, y: (y) => (1 - (0.47 + (y - 3.45) / 2.15 * 0.335)) * Z, w: 0.2 * Z}, A: {x: (x, l) => (l ? 0.375 + x / 0.72 * 0.115 : 0.125 - x / 0.72 * 0.115) * Z, y: (y) => (1 - (0.815 + (y + 0.44) / 0.94 * 0.18)) * Z, w: 0.175 * Z}, T: {x: (x, b) => (b ? 0.75 - x / 1.22 * 0.24 : 0.25 + x / 1.22 * 0.24) * Z, y: (y) => (1 - (0.005 + (y - 0.34) / 3.52 * 0.455)) * Z, w: 0.16 * Z}});
let RK = null, RR = null;
const part = (x, b, y0, y1, Z, f) => { x.save(); x.beginPath(); x.rect(b ? Z / 2 : 0, (1 - y1) * Z, Z / 2, (y1 - y0) * Z); x.clip(); f(); x.restore(); };
export function refKit() {
  if (RK) return RK; const Z = 1024, c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d"), q = tools(x), {J: j, A: a, T: t_} = maps(Z), G = "#969ba2", D = "#1a1b1f", TR = "#15161a";
  x.fillStyle = G; x.fillRect(0, 0, Z, Z); x.fillStyle = TR; x.fillRect(0, Z * (1 - 0.4645), Z, Z);
  for (const b of [false, true]) { const k = b ? "b" : "f";
    part(x, b, 0.4645, 0.81, Z, () => { const s = q.smooth(SDR.concat([[0.93, 4.56]]), 10), i = q.smooth([[0.80, 3.3], [0.79, 3.9], [0.80, 4.3], [0.90, 4.56]], 10); both(s.concat(i.slice().reverse()), (P) => q.fill(j, b, P, D)); both(q.smooth(NKR[k], 10), (P) => q.line(j, b, P, D, 0.15, "round")); });
    part(x, b, 0, 0.4645, Z, () => { both(q.smooth(OUTR, 10), (P) => q.line(t_, b, P, "#24262b", 0.09)); q.fill(t_, b, [[-1.3, 3.715], [1.3, 3.715], [1.3, 3.9], [-1.3, 3.9]], "#0b0b0d"); if (!b) { q.fill(t_, b, [[-0.075, 3.735], [0.075, 3.735], [0.075, 3.845], [-0.075, 3.845]], "#8f9296"); q.fill(t_, b, [[-0.048, 3.757], [0.048, 3.757], [0.048, 3.823], [-0.048, 3.823]], "#0b0b0d"); } }); }
  for (const l of [true, false]) { x.save(); x.beginPath(); x.rect(l ? Z / 4 : 0, 0, Z / 4, Z * 0.19); x.clip(); q.fill(a, l, [[-0.8, -0.6], [0.8, -0.6], [0.8, -0.372], [-0.8, -0.372]], D); x.restore(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return (RK = t);
}
export function refRelief() {
  if (RR) return RR; const Z = 1024, c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d", {willReadFrequently: true}), q = tools(x), {J: j, A: a, T: t_} = maps(Z); x.fillStyle = "#808080"; x.fillRect(0, 0, Z, Z);
  for (const b of [false, true]) { const k = b ? "b" : "f";
    part(x, b, 0.4645, 0.81, Z, () => { both(q.smooth(SDR, 10), (P) => q.line(j, b, P, "#686868", 0.03)); both(q.smooth(AHR(k), 10), (P) => q.line(j, b, P, "#686868", 0.045)); both([[0.80, YR[k] - 0.20], [0.30, YR[k]]], (P) => q.line(j, b, P, "#686868", 0.035)); for (const [col, w] of [["#5e5e5e", 0.18], ["#b0b0b0", 0.15], ["#a0a0a0", 0.05]]) both(q.smooth(NKR[k], 10), (P) => q.line(j, b, P, col, w, "round")); });
    part(x, b, 0, 0.4645, Z, () => { both(q.smooth(OUTR, 10), (P) => q.line(t_, b, P, "#666666", 0.03)); both(b ? [[0.42, 3.5], [0.45, 2.4], [0.5, 0.34]] : [[0.46, 3.6], [0.50, 2.4], [0.505, 0.34]], (P) => q.line(t_, b, P, "#8c8c8c", 0.02)); // kant, kieszenie, pasek, podwinięcie
      both(b ? [[0.22, 3.42], [0.66, 3.40]] : [[0.58, 3.70], [0.98, 3.26]], (P) => q.line(t_, b, P, "#5a5a5a", 0.03)); if (!b) q.line(t_, b, [[0.0, 3.7], [0.0, 3.05]], "#666666", 0.028); q.line(t_, b, [[-1.3, 3.715], [1.3, 3.715]], "#4c4c4c", 0.035); q.fill(t_, b, [[-1.3, 3.735], [1.3, 3.735], [1.3, 3.9], [-1.3, 3.9]], "#a4a4a4");
      if (!b) { q.fill(t_, b, [[-0.085, 3.725], [0.085, 3.725], [0.085, 3.855], [-0.085, 3.855]], "#d8d8d8"); } q.line(t_, b, [[-1.3, 0.45], [1.3, 0.45]], "#6c6c6c", 0.025); }); }
  for (const l of [true, false]) { x.save(); x.beginPath(); x.rect(l ? Z / 4 : 0, 0, Z / 4, Z * 0.19); x.clip(); q.line(a, l, [[-0.8, -0.372], [0.8, -0.372]], "#5c5c5c", 0.03); q.fill(a, l, [[-0.8, -0.6], [0.8, -0.6], [0.8, -0.385], [-0.8, -0.385]], "#989898"); x.restore(); }
  bump(x, Z); const t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.anisotropy = 4; return (RR = t);
}
