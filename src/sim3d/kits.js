/* Stroje 30 klubów (29.12, etap 2): własne, uproszczone wzory w barwach klubów, komplet jasny i ciemny. Dziewięć prostych szablonów
   (panele, podwójne pasy, raglan, skos, obręcz, szewrony, przejście tonalne, łuki, kliny, romby) przypisanych klubom umownie; bez znaków
   producenta, ligi i sponsora, bez naśladowania konkretnych edycji. Rysowane na płaskim wykroju (współrzędne w stopach jak w model/cloth.py). */
import {CanvasTexture, SRGBColorSpace, NoColorSpace} from "three";

export const S = 1024; // arkusz stroju wspólny dla drużyny i kompletu
const W = "#f5f5f2", K = "#111114";
// klub: [szablon, barwa główna, druga, trzecia, napis na ciemnym, obrys, krój cyfr (0 blok, 1 zaokrąglony, 2 pochyły)]
export const CLUBS = {
  ATL: ["klin", "#c8102e", "#fdb927", K, W, K, 0], BOS: ["pasy", "#007a33", W, "#b49a5a", W, "#00491f", 0], BKN: ["romb", K, W, "#85888d", W, "#4a4d52", 1],
  CHA: ["luk", "#1d1160", "#00788c", "#a7a8aa", W, "#00788c", 1], CHI: ["panel", "#ce1141", K, W, W, K, 0], CLE: ["szewron", "#6f1d36", "#fdbb30", "#b9a27a", W, "#fdbb30", 0],
  DAL: ["skos", "#00538c", "#b8c4ca", "#002b5e", W, "#002b5e", 2], DEN: ["obrecz", "#0e2240", "#fec524", "#8b2131", "#fec524", "#8b2131", 1], DET: ["pasy", "#1d42ba", "#c8102e", W, W, "#c8102e", 0],
  GSW: ["luk", "#1d428a", "#ffc72c", W, "#ffc72c", "#12295a", 1], HOU: ["klin", "#ce1141", K, "#c4ced4", W, K, 2], IND: ["szewron", "#002d62", "#fdbb30", "#bec0c2", "#fdbb30", "#001938", 0],
  LAC: ["raglan", "#0c2340", "#c8102e", "#8fb8de", W, "#c8102e", 1], LAL: ["panel", "#552583", "#fdb927", W, "#fdb927", "#2f1150", 0], MEM: ["romb", "#12173f", "#5d76a9", "#f5b112", W, "#5d76a9", 0],
  MIA: ["przejscie", "#98002e", "#f9a01b", K, W, "#f9a01b", 2], MIL: ["luk", "#00471b", "#eee1c6", "#0077c0", "#eee1c6", "#002a10", 0], MIN: ["skos", "#0c2340", "#78be20", "#236192", W, "#236192", 1],
  NOP: ["klin", "#0c2340", "#b4975a", "#c8102e", W, "#b4975a", 0], NYK: ["obrecz", "#006bb6", "#f58426", W, W, "#f58426", 0], OKC: ["skos", "#007ac1", "#ef3b24", "#002d62", W, "#002d62", 1],
  ORL: ["przejscie", "#0077c0", K, "#c4ced4", W, K, 1], PHI: ["raglan", "#006bb6", "#ed174c", W, W, "#ed174c", 0], PHX: ["przejscie", "#1d1160", "#e56020", "#f9ad1b", W, "#e56020", 2],
  POR: ["panel", K, "#e03a3e", W, W, "#e03a3e", 1], SAC: ["szewron", "#5a2d81", "#9aa2a8", K, W, "#2f1549", 1], SAS: ["obrecz", K, "#c4ced4", W, "#d6dde1", "#55595e", 0],
  TOR: ["raglan", "#ce1141", K, "#b4b5b8", W, K, 1], UTA: ["klin", "#3e2680", "#79a3dc", K, W, "#79a3dc", 1], WAS: ["pasy", "#002b5c", "#e31837", "#c4ced4", W, "#e31837", 2],
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), lum = (h) => { const c = hex(h); return (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255; };
const mix = (a, b, k) => { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
/* barwy kompletu: light = jasny (umownie gospodarze), inaczej ciemny (umownie goście) */
export function kitSpec(team, light, fb) {
  const c = CLUBS[team] || ["panel", (fb && fb.c) || "#1d428a", (fb && fb.s) || W, W, (fb && fb.s) || W, K, 0], [tpl, m, s, t, tx, ed, ft] = c;
  if (light) { const sec = lum(s) > 0.8 ? m : s; return {key: team + "L", tpl, base: W, main: m, sec, acc: lum(t) > 0.8 ? mix(m, W, 0.45) : t, tone: "#e4e5e6", text: m, edge: lum(m) < 0.09 ? "#a9adb2" : lum(s) > 0.8 ? W : s, ft, light: true}; }
  return {key: team + "D", tpl, base: m, main: s, sec: lum(m) < 0.09 && lum(s) < 0.1 ? "#85888d" : s, acc: t, tone: lum(m) < 0.09 ? "#24252a" : mix(m, "#000000", 0.24), text: tx, edge: ed, ft, light: false};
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
  4: [[[0.76, 0], [0.76, 1], [0, 0.32], [1.12, 0.32]]], 5: [[[1.02, 1], [0, 1], [0, 0.56], [1, 0.56], [1, 0], [0, 0], [0, 0.24]]], 6: [[[1, 0.75], [1, 1], [0, 1], [0, 0], [1, 0], [1, 0.55], [0, 0.55]]], 7: [[[-0.04, 1], [1, 1], [0.36, 0]]], 8: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, -0.001]], [[0, 0.52], [1, 0.52]]], 9: [[[1, 0.45], [0, 0.45], [0, 1], [1, 1], [1, 0], [0, 0], [0, 0.25]]]};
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
  romb(q, b, c, x) { const s = q.smooth(SIDE.concat([[0.88, 4.66]]), 10), i = q.smooth([[0.66, 3.3], [0.66, 3.9], [0.70, 4.35], [0.82, 4.70]], 10), o = q.smooth(OUT, 10), k = q.smooth([[0.76, 1.9], [0.82, 2.5], [0.80, 3.05], [0.74, 3.5], [0.6, 3.9]], 10);
    for (const [m, A, B, r] of [[J, s, i, 0.105], [H, o, k, 0.115]]) both(A.concat(B.slice().reverse()), (P) => { x.save(); x.beginPath(); P.forEach((p, j) => j ? x.lineTo(m.x(p[0], b), m.y(p[1])) : x.moveTo(m.x(p[0], b), m.y(p[1]))); x.closePath(); x.clip(); x.fillStyle = c.tone; x.fillRect(b ? S / 2 : 0, 0, S / 2, S);
      const sg = P[0][0] < 0 ? -1 : 1; for (let v = 1.85, n = 0; v < 5; v += r, n++) for (let u = 0.5; u < 1.35; u += r * 2) { const X = sg * (u + (n % 2 ? r : 0)); q.fill(m, b, [[X - r * 0.8, v], [X, v + r * 0.8], [X + r * 0.8, v], [X, v - r * 0.8]], n % 4 === 1 ? c.acc : c.sec); } x.restore(); q.line(m, b, sg < 0 ? mir(B) : B, c.sec, 0.028); }); },
};
const TEAM = {}; // tekstury wspólne: klub + komplet
/* arkusz drużyny: podkład, szablon, lamówki, pas, nazwa klubu; numer i nazwisko są osobno (plate) */
export function teamKit(cut, sp, name, abbr) {
  const id = sp.key + (name || ""); if (TEAM[id]) return TEAM[id];
  const c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d"), q = tools(x); x.fillStyle = sp.base; x.fillRect(0, 0, S, S);
  for (const b of [false, true]) {
    const k = b ? "b" : "f"; q.clip(b, true, () => 0);
    x.save(); x.beginPath(); x.rect(b ? S / 2 : 0, 0, S / 2, S); x.clip(); (TPL[sp.tpl] || TPL.panel)(q, b, sp, x); x.restore();
    q.clip(b, true, () => { for (const [col, w] of [[sp.acc, 0.175], [sp.light ? sp.main : sp.sec, 0.125]]) for (const e of ["neckL", "neckR", "armL", "armR"]) q.line(J, b, cut.j[k][e], col, w, "round"); });
    q.clip(b, false, () => { for (const s of ["L", "R"]) { q.line(H, b, cut.s[k]["hem" + s], sp.acc, 0.20); q.line(H, b, cut.s[k]["hem" + s], sp.light ? sp.main : sp.sec, 0.14); }
      const R = (y0, y1, col) => q.fill(H, b, [[-1.2, y0], [1.2, y0], [1.2, y1], [-1.2, y1]], col); R(3.70, 3.95, sp.light ? sp.main : sp.tone); R(3.755, 3.79, sp.light ? W : sp.sec); });
  }
  if (name) word(x, name.toUpperCase(), J.x(0, false), J.y(4.735), 60, 244, sp.text); // bez obrysu: czytelniej z daleka
  if (abbr) word(x, abbr, H.x(-0.46, false), H.y(2.36), 42, 88, sp.text);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return (TEAM[id] = t);
}
/* numer z przodu i z tyłu oraz nazwisko: mała mapa masek zawodnika (czerwony wypełnienie, zielony obrys); barwy dopiero w cieniowaniu */
export const PW = 512, PH = 320, PLATE = { // [środek wykroju x, y, pół szerokości, pół wysokości (stopy)], [okno na mapie w pikselach]
  num: [[0, 4.355, 0.44, 0.31], [286, 120, 226, 159]], back: [[0, 4.42, 0.60, 0.42], [0, 120, 286, 200]], name: [[0, 5.03, 0.505, 0.13], [0, 0, 466, 120]]};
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
