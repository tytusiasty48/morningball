/* Nagrania ruchu (motion capture, baza CMU: mocap.cs.cmu.edu, bez ograniczeń użycia) na szkielecie z athlete.js.
   Klipy przygotowuje gra-src/silnik/mocap/clips.py (clips.json: 30 kl./s, kwaterniony kości lokalnie, kołysanie miednicy).
   Każda postać ma własną fazę ruchu (f.mo), więc kozioł, marsz i bieg idą w rytmie prędkości z planu akcji. */
import {Quaternion, Vector3} from "three";
import CL from "./clips.json";

const NB = CL.bones.length;
function dec(b64, scale) {
  const bin = atob(b64), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const i16 = new Int16Array(u8.buffer), f = new Float32Array(i16.length);
  for (let i = 0; i < i16.length; i++) f[i] = i16[i] / scale;
  return f;
}
export const CLIPS = {};
for (const [k, c] of Object.entries(CL.clips)) CLIPS[k] = {name: k, n: c.n, loop: c.loop, speed: c.speed, ev: c.ev, fps: c.fps || CL.fps, dur: c.n / (c.fps || CL.fps), p: dec(c.p, 1000), q: dec(c.q, 32767), mv: c.mv};

const qa = new Quaternion(), qb = new Quaternion();
export function pose0() { return {q: Array.from({length: NB}, () => new Quaternion()), p: new Vector3(0, 3.3, 0)}; }
/* klatka klipu w chwili t (s): pętla albo zatrzymanie na końcach */
export function sample(clip, t, out) {
  let f = t * clip.fps, i0, i1, w;
  if (clip.loop) { f = ((f % clip.n) + clip.n) % clip.n; i0 = Math.floor(f); i1 = (i0 + 1) % clip.n; w = f - i0; }
  else { f = Math.max(0, Math.min(clip.n - 1, f)); i0 = Math.floor(f); i1 = Math.min(clip.n - 1, i0 + 1); w = f - i0; }
  for (let b = 0; b < NB; b++) {
    qa.fromArray(clip.q, (i0 * NB + b) * 4); qb.fromArray(clip.q, (i1 * NB + b) * 4);
    out.q[b].slerpQuaternions(qa, qb, w);
  }
  const p = clip.p;
  out.p.set(p[i0 * 3] + (p[i1 * 3] - p[i0 * 3]) * w, p[i0 * 3 + 1] + (p[i1 * 3 + 1] - p[i0 * 3 + 1]) * w, p[i0 * 3 + 2] + (p[i1 * 3 + 2] - p[i0 * 3 + 2]) * w);
  return out;
}
/* 29.12: lustro lewa↔prawa (płaszczyzna strzałkowa): kości L↔P, obrót (x, −y, −z, w), miednica −x. Kozioł lewą ręką, krok w lewo. */
const MIR = [0, 1, 2, 3, 6, 7, 4, 5, 11, 12, 13, 8, 9, 10], tmpM = {q: Array.from({length: NB}, () => new Quaternion()), p: new Vector3()};
export function mirror(pz) { // w miejscu
  for (let i = 0; i < NB; i++) tmpM.q[i].copy(pz.q[i]); tmpM.p.copy(pz.p);
  for (let i = 0; i < NB; i++) { const s = tmpM.q[MIR[i]]; pz.q[i].set(s.x, -s.y, -s.z, s.w); }
  pz.p.set(-tmpM.p.x, tmpM.p.y, tmpM.p.z); return pz;
}
export function copyPose(dst, src) { for (let i = 0; i < NB; i++) dst.q[i].copy(src.q[i]); dst.p.copy(src.p); return dst; }
/* średnia poza klipu: zmniejszenie wychyleń względem niej = krótszy krok, mniejszy zamach rąk (trucht zamiast zwolnionego sprintu) */
for (const c of Object.values(CLIPS)) {
  const m = {q: Array.from({length: NB}, () => new Quaternion(0, 0, 0, 0)), p: new Vector3()};
  for (let f = 0; f < c.n; f++) for (let b = 0; b < NB; b++) {
    qa.fromArray(c.q, (f * NB + b) * 4); const r = m.q[b], s = (f && r.x * qa.x + r.y * qa.y + r.z * qa.z + r.w * qa.w < 0) ? -1 : 1;
    r.set(r.x + qa.x * s, r.y + qa.y * s, r.z + qa.z * s, r.w + qa.w * s);
  }
  for (let b = 0; b < NB; b++) m.q[b].normalize();
  for (let f = 0; f < c.n; f++) m.p.x += c.p[f * 3] / c.n, m.p.y += c.p[f * 3 + 1] / c.n, m.p.z += c.p[f * 3 + 2] / c.n;
  c.mean = m;
}
/* a ← mieszanka a i b z wagą w (dla b) */
export function mix(a, b, w) {
  if (w <= 0) return a;
  for (let i = 0; i < NB; i++) a.q[i].slerp(b.q[i], Math.min(1, w));
  a.p.lerp(b.p, Math.min(1, w));
  return a;
}
const bonesOf = (f) => [f.pelvis, f.spine, f.neck, f.head, f.arms.L.sh, f.arms.L.el, f.arms.R.sh, f.arms.R.el,
  f.legs.L.hp, f.legs.L.kn, f.legs.L.an, f.legs.R.hp, f.legs.R.kn, f.legs.R.an];
/* nakłada pozę z nagrania na kości postaci (po pozie z apply()), z wagą w: 1 = sam motion capture */
export function put(f, pz, w, wa, wl) { // wa: osobna waga ramion (wsad: ręce z pozy), wl: miednicy i nóg (podanie w biegu: nogi z biegu)
  if (w <= 0 && !(wa > 0) && !(wl > 0)) return;
  const bs = f._mb || (f._mb = bonesOf(f)), lw = wl != null ? wl : w;
  for (let i = 0; i < NB; i++) { const k = i >= 4 && i <= 7 && wa != null ? wa : (i === 0 || i >= 8 ? lw : w); if (k > 0) bs[i].quaternion.slerp(pz.q[i], Math.min(1, k)); }
  if (lw > 0) f.pelvis.position.lerp(pz.p, Math.min(1, lw));
}
