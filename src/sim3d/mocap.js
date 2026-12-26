/* Nagrania ruchu (motion capture, baza CMU: mocap.cs.cmu.edu, bez ograniczeń użycia) na szkielecie z athlete.js.
   Klipy przygotowuje src/sim3d/mocap/clips.py (clips.json: 30 kl./s, kwaterniony kości lokalnie, kołysanie miednicy).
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
for (const [k, c] of Object.entries(CL.clips)) CLIPS[k] = {name: k, n: c.n, loop: c.loop, speed: c.speed, ev: c.ev, dur: c.n / CL.fps, p: dec(c.p, 1000), q: dec(c.q, 32767)};

const qa = new Quaternion(), qb = new Quaternion();
export function pose0() { return {q: Array.from({length: NB}, () => new Quaternion()), p: new Vector3(0, 3.3, 0)}; }
/* klatka klipu w chwili t (s): pętla albo zatrzymanie na końcach */
export function sample(clip, t, out) {
  let f = t * CL.fps, i0, i1, w;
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
