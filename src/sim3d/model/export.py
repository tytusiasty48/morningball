"""Składa model zawodnika dla silnika: ciało, dłonie, oczy, buty i strój z trzech sylwetek (różnice do mieszania według wagi i wzrostu),
upraszcza siatkę i zapisuje liczby upakowane (16 i 8 bitów). Uruchomienie: python export.py body2.npz gar_%d.pkl wynik.json"""
import sys, pickle, json, base64, gzip
import numpy as np, trimesh, pyfqmr, mh
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator as PI
from body import BI, BONES, PAR, quat
src, garf, outf = sys.argv[1:4]
V0, VT, F, G = mh.obj(); G = np.array(G); d = np.load(src, allow_pickle=True); P3, W, M = d["P"], d["W"], d["meta"][0]; P = P3[1]; NB = len(BONES)
gar = [pickle.load(open(garf % k, "rb")) for k in range(3)]
wsum = lambda *b: W[:, [BI[x] for x in b]].sum(1)
tri = lambda fs: np.array([t for q in fs for t in ([(q[0], q[1], q[2]), (q[0], q[2], q[3])] if len(q) == 4 else [tuple(q)])])
fb = [f[0] for f, g in zip(F, G) if g == "body"]; TB = tri(fb); nrm = lambda V, T: np.array(trimesh.Trimesh(V, T, process=False).vertex_normals); N3 = [nrm(p, TB) for p in P3]; N = N3[1]
def edges(T): e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); return np.unique(np.sort(e, 1), axis=0)
def lap(V, T, it, lam=.5, mask=None):
    e = edges(T); n = len(V); V = V.copy()
    for _ in range(it):
        s = np.zeros_like(V); c = np.zeros(n); np.add.at(s, e[:, 0], V[e[:, 1]]); np.add.at(s, e[:, 1], V[e[:, 0]]); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1)
        V = V + (s / np.maximum(c, 1)[:, None] - V) * np.where(c > 0, lam if mask is None else lam * mask, 0)[:, None]
    return V
# — co widać spod stroju —
g1 = trimesh.util.concatenate([trimesh.Trimesh(q["O"], q["T"], process=False) for q in gar[1]])
core = wsum("pelvis", "spine", "hpL", "hpR", "knL", "knR") > .35; far = np.full(len(P), 9.); loc, ri, _ = g1.ray.intersects_location(P + N * .002, N, multiple_hits=False); far[ri] = np.linalg.norm(loc - P[ri], axis=1)
under = (far < .45) & core; hid = under | ((P[:, 1] > 2.25) & (P[:, 1] < 3.66) & (wsum("pelvis", "spine", "hpL", "hpR") > .6))
for _ in range(2): keep = (~hid)[TB].any(1); hid &= ~np.isin(np.arange(len(P)), TB[keep].ravel())
isf = P[:, 1] < .46; sock = (P[:, 1] >= .3) & (P[:, 1] < 1.06); und = (P[:, 1] > 2.72) & (P[:, 1] < 3.62) & (wsum("pelvis", "spine", "hpL", "hpR") > .6)
# — strefy koloru: 0 skóra, 1 usta, 2 brwi, 3 białko, 4 tęczówka, 5 skarpeta, 6 but, 7 podeszwa, 8 bielizna, 9 wnętrze dłoni —
zone = np.zeros(len(P), int); fc = M["face"]; head = W[:, BI["head"]] > .5; eL, mo = fc["eyeL"], fc["mouth"]
for t in ("lowerlip", "upperlip"): i, x = mh.target("mouth/mouth-%s-volume-incr" % t); m_ = np.linalg.norm(x, axis=1); zone[i[m_ > .22 * m_.max()]] = 1
zone[und] = 8
for s in "LR":
    h = M["hand"][s]; hd = wsum("hd" + s, *["f%s%d%d" % (s, k, j) for k in range(1, 6) for j in range(1, 4)]) > .7; zone[hd & ((N @ h["n"]) > .45)] = 9
parts = []
def part(name, V3, T, w, z, N3_, uv=None):
    u, inv = np.unique(T, return_inverse=True); o = np.argsort(-w[u], 1)[:, :4]; sw = np.take_along_axis(w[u], o, 1); sw /= np.maximum(sw.sum(1, keepdims=True), 1e-9)
    parts.append(dict(name=name, v=[v[u] for v in V3], n=[n[u] for n in N3_], t=inv.reshape(-1, 3), si=o, sw=sw, z=z[u], uv=None if uv is None else uv[u]))
# wnętrze ust i inne ściany niewidoczne z zewnątrz (głowa): odsłonięcie liczone promieniami w 60 kierunkach
import bpy; from mathutils.bvhtree import BVHTree; from mathutils import Vector
hf = np.where((W[:, BI["head"]] > .5)[TB].all(1))[0]; fmB = trimesh.Trimesh(P, TB, process=False); ctr, fn = fmB.triangles_center[hf], fmB.face_normals[hf]; bvh = BVHTree.FromPolygons(P.tolist(), TB.tolist())
gr = np.arange(60) + .5; pz_ = 1 - 2 * gr / 60; az_ = np.pi * (1 + 5 ** .5) * gr; dirs = np.c_[np.cos(az_) * np.sqrt(1 - pz_ ** 2), np.sin(az_) * np.sqrt(1 - pz_ ** 2), pz_]; op = np.zeros(len(hf)); dv = [Vector(q_) for q_ in dirs]; dd_ = fn @ dirs.T
for a_ in range(len(hf)):
    o_ = Vector(ctr[a_] + fn[a_] * .002); op[a_] = sum(1 for b_ in np.where(dd_[a_] > .05)[0] if bvh.ray_cast(o_, dv[b_], 3.0)[0] is None)
inside = np.zeros(len(TB), bool); inside[hf[op < 2]] = True; print("ściany wewnątrz głowy", int(inside.sum()))
# resztki gardła wystające pod brodą: po usunięciu wnętrza zostają jako małe wyspy ścian odcięte od skóry
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
kp = np.where(~inside)[0]; te = TB[kp]; ed = np.vstack([te[:, [0, 1]], te[:, [1, 2]]]); lab = connected_components(coo_matrix((np.ones(len(ed)), (ed[:, 0], ed[:, 1])), shape=(len(P), len(P))), directed=False)[1][te[:, 0]]
cn = np.bincount(lab, minlength=lab.max() + 1); isl = kp[(cn[lab] < 40) & np.isin(kp, hf)]; inside[isl] = True; print("wyspy ścian w głowie", len(isl), "z", sorted(set(cn[lab[np.isin(kp, isl)]].tolist())))
Tv = TB[~hid[TB].all(1) & ~isf[TB].all(1) & ~inside]
def skin_off(k, inside): # punkty ciała: pod strojem lekko do środka, skarpeta grubsza od skóry
    Q = P3[k].copy(); Q[sock] += N3[k][sock] * .012
    if inside: Q[under] -= N3[k][under] * .035
    else: Q[und] += N3[k][und] * .012
    return Q
part("cialo", [skin_off(k, True) for k in range(3)], Tv, W, zone, N3); part("cialo_pelne", [skin_off(k, False) for k in range(3)], TB[~isf[TB].all(1) & ~inside], W, zone, N3)
# — buty: umowny model koszykarski bez znaków firmowych —
def shoe(side):
    ax, ay, az = M["jp"]["an" + side]; sg = 1 if side == "L" else -1; V, T, Z, WW = [], [], [], []
    def loft(R, z, cap=True, wk=0.):
        b = sum(len(x) for x in V); n = len(R[0]); m = len(R); V.append(np.vstack(R)); Z.append(np.full(n * m, z)); w = np.zeros((n * m, NB)); w[:, BI["an" + side]] = 1 - wk; w[:, BI["kn" + side]] = wk; WW.append(w)
        for i in range(m - 1):
            for j in range(n): a, c = b + i * n + j, b + i * n + (j + 1) % n; T.extend([(a, c, a + n), (c, c + n, a + n)])
        if cap:
            for r0, fl in ((0, 0), (m - 1, 1)):
                for j in range(1, n - 1): q = (b + r0 * n, b + r0 * n + j, b + r0 * n + j + 1); T.append(q if fl else q[::-1])
    K = [(-.30, .085, .26), (-.27, .125, .36), (-.20, .155, .43), (-.08, .165, .46), (.04, .165, .455), (.14, .167, .41), (.24, .176, .345), (.36, .19, .285), (.48, .197, .24), (.60, .185, .205), (.70, .152, .175), (.765, .10, .145), (.80, .045, .115)]
    zz = np.linspace(-.30, .80, 23); kz = [k[0] for k in K]; fw, fh = PI(kz, [k[1] for k in K]), PI(kz, [k[2] for k in K]); ph = np.linspace(0, 2 * np.pi, 18, endpoint=False); pw = lambda v, e: np.sign(v) * np.abs(v) ** e
    spr = lambda z: .035 * max(0, (z - .45) / .35) ** 2; cx = lambda z: ax - sg * .02 * max(0, z) ** 1.5
    loft([np.c_[cx(z) + fw(z) * pw(np.cos(ph), .8), spr(z) + .05 + np.where(np.sin(ph) > 0, (fh(z) - .05) * pw(np.sin(ph), .85), 0), np.full(18, az + z)][::-1] for z in zz], 6)
    loft([np.c_[cx(z) + (fw(z) * 1.05 + .008) * pw(np.cos(ph), .7), spr(z) + .046 + .046 * pw(np.sin(ph), .35), np.full(18, az + z * 1.015)][::-1] for z in zz], 7)
    loft([np.c_[ax + a * np.cos(ph), np.full(18, y) + .03 * np.cos(ph + np.pi / 2) * k, az + dz + b * np.sin(ph)] for y, a, b, dz, k in ((.30, .150, .205, -.035, 0), (.42, .148, .20, -.04, .4), (.53, .142, .185, -.045, 1), (.545, .125, .165, -.045, 1), (.50, .118, .155, -.045, 1))], 6, False, .15)
    for z in np.linspace(.13, .42, 6):
        y = fh(z) + .006; w = fw(z) * .52; u = np.linspace(-1, 1, 6); loft([np.c_[np.r_[u, u[::-1]] * w + cx(z), np.r_[y - .035 * np.abs(u) ** 2.2 + .008, (y - .035 * np.abs(u) ** 2.2 - .012)[::-1]], np.full(12, az + z + q)] for q in (-.013, .013)], 7)
    return np.vstack(V), np.array(T), np.concatenate(Z), np.vstack(WW)
for s in "LR": v, t, z, w = shoe(s); part("buty", [v] * 3, t, w, z, [nrm(v, t)] * 3)
# — strój: wagi z najbliższego ciała, wygładzone po tkaninie; sylwetki mają ten sam podział na trójkąty —
def cloth(name, i, uvf, keep, allow, it):
    q = gar[1][i]; V, T = q["O"], q["T"]; ub = np.unique(TB); ds, ix = cKDTree(P[ub]).query(V, 6); w = (W[ub][ix] * (1 / (ds + .02))[:, :, None]).sum(1); mk = np.zeros(NB); mk[[BI[b] for b in allow]] = 1
    fold = w[:, BI["clL"]] + 0; w[:, BI["spine"]] += .0; w = w * mk; w /= np.maximum(w.sum(1, keepdims=True), 1e-9)
    key = np.unique(np.round(V, 4), axis=0, return_inverse=True)[1].ravel(); Tw = key[T]; nk = key.max() + 1; ww = np.zeros((nk, NB)); ww[key] = w; ww = lap(ww, Tw, it); V3, NN = [], []
    for k in range(3):
        O = gar[k][i]["O"]; Vw = np.zeros((nk, 3)); Vw[key] = O; n = nrm(Vw, Tw)[key]; O = O.copy()
        if name == "spodenki": O += n * [1, 0, 1] * (.028 * np.clip((q["R"][:, 1] - 3.62) / .08, 0, 1))[:, None]
        else: O -= n * [1, 0, 1] * (.022 * np.clip((3.93 - O[:, 1]) / .06, 0, 1))[:, None]
        V3.append(O); NN.append(n)
    part(name, V3, T[keep(V)[T].all(1)], ww[key], np.zeros(len(V), int), NN, uvf(q))
def flat(q): x = q["R"][:, 0].copy(); b = np.arange(len(x)) >= q["nf"]; x[b] -= 3; return x / q["w"], q["R"][:, 1], b
def uvJ(q): x, y, b = flat(q); return np.c_[np.where(b, .75 - x * .24, .25 + x * .24), .42 + (y - 3.30) / 2.32 * .575]
def uvS(q): x, y, b = flat(q); return np.c_[np.where(b, .75 - x / 1.2 * .24, .25 + x / 1.2 * .24), .005 + (y - 1.93) / 1.95 * .40]
cloth("koszulka", 0, uvJ, lambda V: V[:, 1] > 3.70, ("pelvis", "spine", "clL", "clR", "shL", "shR"), 14); cloth("spodenki", 1, uvS, lambda V: V[:, 1] > 0, ("pelvis", "spine", "hpL", "hpR", "knL", "knR"), 22)
# — uproszczenie: atletyczna sylwetka, pozostałe i cechy przeniesione z najbliższego miejsca siatki —
def regions(p): # podział trójkątów: (maska trójkątów, liczba docelowa); None = całość
    V, T = p["v"][1], p["t"]
    if p["uv"] is not None: return [((p["uv"][:, 0] < .5)[T].all(1), None), ((p["uv"][:, 0] >= .5)[T].all(1), None)]
    if p["name"] != "cialo": return [(np.ones(len(T), bool), None)]
    hb_ = [i for b, i in BI.items() if b[:2] in ("hd", "fL", "fR")]; w = np.zeros((len(V), NB)); np.put_along_axis(w, p["si"], p["sw"], 1); hd = (w[:, hb_].sum(1) > .5)[T].all(1); he = (w[:, BI["head"]] > .5)[T].all(1)
    return [(he, 3300), (hd & (V[T][:, :, 0].mean(1) > 0), 1500), (hd & (V[T][:, :, 0].mean(1) <= 0), 1500), (~he & ~hd, 3600)]
def slim(p, n, border):
    V, T = p["v"][1], p["t"]; O = {k: [] for k in ("v0", "v1", "v2", "n0", "n1", "n2", "t", "si", "sw", "z", "uv")}; off = 0
    full = np.zeros((len(V), NB)); np.put_along_axis(full, p["si"], p["sw"], 1)
    for g, ng in regions(p):
        t = T[g]; u, inv = np.unique(t, return_inverse=True); t0 = inv.reshape(-1, 3); s = pyfqmr.Simplify(); s.setMesh(V[u], t0); s.simplify_mesh(target_count=ng or max(40, int(n * len(t) / len(T))), aggressiveness=4, preserve_border=border, verbose=False); v2, t2, _ = s.getMesh()
        m = trimesh.Trimesh(V[u], t0, process=False); cp, ds, ti = trimesh.proximity.closest_point(m, v2); bc = trimesh.triangles.points_to_barycentric(m.triangles[ti], cp); bc = np.clip(np.nan_to_num(bc, nan=1 / 3, posinf=1, neginf=0), 0, 1); bc /= np.maximum(bc.sum(1, keepdims=True), 1e-9); f = u[t0[ti]]; mixv = lambda A: (A[f] * bc[:, :, None]).sum(1)
        for k in range(3): O["v%d" % k].append(v2 if k == 1 else v2 + mixv(p["v"][k] - V)); nn = mixv(p["n"][k]); O["n%d" % k].append(nn / np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9))
        w = mixv(full); o = np.argsort(-w, 1)[:, :4]; sw = np.take_along_axis(w, o, 1); O["si"].append(o); O["sw"].append(sw / sw.sum(1, keepdims=True)); O["z"].append(p["z"][f[np.arange(len(f)), bc.argmax(1)]]); O["t"].append(t2 + off); off += len(v2)
        if p["uv"] is not None: O["uv"].append(mixv(p["uv"]))
    c = {k: np.concatenate(v) for k, v in O.items() if v}; return dict(name=p["name"], v=[c["v%d" % k] for k in range(3)], n=[c["n%d" % k] for k in range(3)], t=c["t"], si=c["si"], sw=c["sw"], z=c["z"], uv=c.get("uv"))
TGT = dict(cialo=9000, buty=900, koszulka=2600, spodenki=2600)
parts = [p if p["name"] == "cialo_pelne" else slim(p, TGT[p["name"]], p["name"] in ("koszulka", "spodenki", "cialo")) for p in parts]
# — głowa: promień powierzchni co 5° (dla włosów i zarostu) —
ey0 = np.mean([P[np.unique(np.concatenate([f[0] for f, g in zip(F, G) if g == "helper-%s-eye" % q]))].mean(0) for q in "lr"], 0); hc = np.array([0, ey0[1] + .03, ey0[2] - .285]); th = np.radians(np.linspace(-90, 90, 37)); ph = np.radians(np.linspace(-180, 180, 73)); D = np.array([[np.cos(a) * np.sin(b), np.sin(a), np.cos(a) * np.cos(b)] for a in th for b in ph])
ear = np.zeros(len(P), bool); hm = trimesh.Trimesh(P, TB[(W[:, BI["head"]] > .35)[TB].all(1)], process=False); loc, ri, _ = hm.ray.intersects_location(hc + D * 2, -D, multiple_hits=False); R = np.full(len(D), .3); R[ri] = np.linalg.norm(loc - hc, axis=1); R = R.reshape(37, 73)
# — punkty odniesienia neutralnej twarzy (stopnie od środka głowy): usta, nos, brew, linia żuchwy —
Dp = P - hc; rr = np.linalg.norm(Dp, axis=1); tha = np.degrees(np.arcsin(Dp[:, 1] / rr)); pha = np.degrees(np.arctan2(Dp[:, 0], Dp[:, 2])); lp = zone == 1
up_ = np.zeros(len(P), bool); i, x = mh.target("mouth/mouth-upperlip-volume-incr"); up_[i] = True; fm = trimesh.Trimesh(P, TB, process=False)
def Rn(t, p): # promień i normalna powierzchni głowy
    a, c = np.radians(t), np.radians(p); e = np.array([np.cos(a) * np.sin(c), np.sin(a), np.cos(a) * np.cos(c)]); l, _, f = fm.ray.intersects_location([hc + e * 1.2], [-e], multiple_hits=False); return (np.linalg.norm(l[0] - hc), fm.face_normals[f[0]]) if len(l) else (0, np.zeros(3))
jaw = [[0, -53], [24, -54], [48, -55], [60, -52], [72, -44], [84, -36], [96, -32]] # linia żuchwy neutralnej głowy (zmierzona na siatce: normalna w dół)
lipT, lipB = float(tha[lp & (np.abs(pha) < 4)].max()), float(tha[lp & (np.abs(pha) < 4)].min()); prof = [(Rn(t, 0)[0], t) for t in np.arange(lipT + .5, lipT + 9, .5)]; noseB = float(min(prof)[1])
eyr = float(np.mean([np.linalg.norm(P[u_] - P[u_].mean(0), axis=1).mean() for u_ in [np.unique(np.concatenate([f[0] for f, g in zip(F, G) if g == "helper-l-eye"]))]])); ec = [P[np.unique(np.concatenate([f[0] for f, g in zip(F, G) if g == "helper-%s-eye" % q]))].mean(0) for q in "lr"]
FACE = dict(eyeL=np.round(ec[0], 4).tolist(), eyeR=np.round(ec[1], 4).tolist(), eyeR0=round(eyr, 4), lipT=round(lipT, 1), lipB=round(lipB, 1), lipP=round(float(np.abs(pha[lp]).max()), 1), noseB=round(noseB, 1), brow=round(float(np.degrees(np.arctan2(ec[0][1] + .082 - hc[1], np.hypot(.40, 0)))), 1), jaw=[[a, round(b, 1)] for a, b in jaw]); print(FACE)
b64 = lambda a: base64.b64encode(a.tobytes()).decode(); q16 = lambda v: np.round(v * 4096).astype("<i2"); q8 = lambda v: np.round(np.clip(v, -1, 1) * 127).astype("i1")
def bdr(q, k): off = 0 if k == "f" else 3; return {n: np.round((q["R"][e][:, :2] - [off, 0]) / [q["w"], 1], 3).tolist() for n, e in q["ID"][k].items()}
hands = {s: dict(pc=np.round(M["jr"]["hd" + s].T @ (h["pc"] - M["jp"]["hd" + s]), 4).tolist(), n=np.round(M["jr"]["hd" + s].T @ h["n"], 4).tolist()) for s, h in M["hand"].items()}
for s, h in M["hand"].items(): # punkt styku: skóra wnętrza dłoni
    hb = trimesh.Trimesh(P, TB, process=False); l, _, _ = hb.ray.intersects_location([h["pc"] + h["n"] * .5], [-h["n"]], multiple_hits=False); hands[s]["pc"] = np.round(M["jr"]["hd" + s].T @ (l[0] - M["jp"]["hd" + s]), 4).tolist()
out = dict(bones=BONES, par=PAR, jp={b: np.round(v, 5).tolist() for b, v in M["jp"].items()}, jq={b: np.round(quat(v), 6).tolist() for b, v in M["jr"].items()}, hands=hands, face=FACE, headR=np.round(R, 4).tolist(), hc=hc.tolist(), cut=dict(j={k: bdr(gar[1][0], k) for k in "fb"}, s={k: bdr(gar[1][1], k) for k in "fb"}), parts=[])
raw = b""; tot = 0
def w255(w): # wagi w bajtach o sumie dokładnie 255: brakująca jedynka ściągała wierzchołek o ~0,02 stopy w stronę podłogi (kolce, postrzępione brzegi)
    q = np.round(w * 255).astype(int); k = q.argmax(1); q[np.arange(len(q)), k] += 255 - q.sum(1); return q.astype("u1")
for p in parts:
    e = dict(name=p["name"], nv=len(p["v"][1]), nt=len(p["t"]), v=b64(q16(p["v"][1])), n=b64(q8(p["n"][1])), t=b64(p["t"].astype("<u2")), si=b64(p["si"].astype("u1")), sw=b64(w255(p["sw"])), z=b64(p["z"].astype("u1")))
    if p["name"] != "buty":
        for k, c in ((0, "a"), (2, "b")): e["v" + c] = b64(q16(p["v"][k] - p["v"][1])); e["n" + c] = b64(q8((p["n"][k] - p["n"][1]) / 2))
    if p["uv"] is not None: e["uv"] = b64(np.round(np.clip(p["uv"], 0, 1) * 65535).astype("<u2"))
    out["parts"].append(e); print("%-12s wierzch. %5d  trójkąty %5d" % (p["name"], e["nv"], e["nt"]))
    if p["name"] != "cialo_pelne": tot += e["nt"]; raw += b"".join(base64.b64decode(v) for k, v in e.items() if isinstance(v, str) and k != "name")
print("razem trójkąty %d, plik %.0f KB, po kompresji %.0f KB" % (tot, len(raw) / 1024, len(gzip.compress(raw, 9)) / 1024)); json.dump(out, open(outf, "w"), separators=(",", ":"))
