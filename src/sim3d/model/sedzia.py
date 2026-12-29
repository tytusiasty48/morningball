"""Etap 3: strój sędziego — koszulka z krótkim rękawem (tułów i dwa rękawy) i długie spodnie, szyte i układane symulacją tkaniny jak strój zawodnika
(garment2.py), dla sylwetki atletycznej w spoczynku; spodnie także w biegu (z różnicy powstaje poprawka ugiętej nogi). Bez numerów, nazwisk i znaków.
Uruchomienie: python sedzia.py body4.npz "r_%s.pkl" spoczynek   albo   … poza"""
import sys, os, pickle, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, trimesh
import garment as g1, garment2 as g2, shoe as sh
from garment import curve, panel, far_hit, sm
H = float(os.environ.get("HR", .050)); G = 1.05
YT = dict(f=5.60, b=5.54)
def shirt(h=H):
    out = {}; ns = lambda e: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); side = [(.93, 3.30), (.97, 3.9), (.985, 4.50)]; nsd = ns(side); na = int(round(.97 / h))
    for k in "fb":
        yt = YT[k]; ah = [(.985, 4.50), (.86, 4.58), (.775, 4.78), (.765, 5.05), (.80, yt - .20)]; nk = [(.30, yt), (.255, 5.40), (.12, 5.21), (0, 5.10)] if k == "f" else [(.30, yt), (.17, 5.465), (0, 5.44)]
        R = [("sideR", curve(side, nsd)), ("armR", curve(ah, na)), ("shoR", curve([(.80, yt - .20), (.30, yt)], int(.54 / h))), ("neckR", curve(nk, ns(nk)))]; L = [(n[:-1] + "L", np.c_[-e[::-1, 0], e[::-1, 1]]) for n, e in R[::-1]]
        out[k] = panel(R + L + [("hem", curve([(-.93, 3.30), (.93, 3.30)], int(1.86 / h)))], h)
    cap = [(.72, 0), (.56, .055), (.37, .23), (.18, .43), (0, .50)]; nu = int(round(.44 / h)); c = curve(cap, na)
    out["s"] = panel([("hem", curve([(-.68, -.44), (.68, -.44)], int(1.36 / h))), ("uF", curve([(.68, -.44), (.72, 0)], nu)), ("capF", c), ("capB", np.c_[-c[::-1, 0], c[::-1, 1]]), ("uB", curve([(-.72, 0), (-.68, -.44)], nu))], h); return out
INS = [(0, 2.65), (.03, 2.2), (.09, 1.6), (.12, 1.0), (.13, .34)]; OUTS = [(.88, .34), (.97, 1.2), (1.06, 1.75), (1.20, 2.35), (1.17, 3.0), (.95, 3.5), (.72, 3.86)]
def trousers(h=H * 1.08):
    ns = lambda e: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); mr = lambda e: np.c_[-e[::-1, 0], e[::-1, 1]]; hem = [(.13, .34), (.88, .34)]
    E = [("insR", curve(INS, ns(INS))), ("hemR", curve(hem, ns(hem))), ("outR", curve(OUTS, ns(OUTS))), ("waist", curve([(.72, 3.86), (-.72, 3.86)], int(1.44 / h)))]; E += [("outL", mr(E[2][1])), ("hemL", mr(E[1][1])), ("insL", mr(E[0][1]))]; return {k: panel(E, h) for k in "fb"}
def place_sleeve(M, armm, full, pat, tri, cap, c=.05): # lewy rękaw: rura wokół ramienia (x > 0 z przodu), główka dokładnie na krawędzi pachy tułowia, reszta rozciągnięta równomiernie między nimi
    J, E = M["jp"]["shL"], M["jp"]["elL"]; a = (E - J) / np.linalg.norm(E - J); e1 = np.array([0, 0, 1.]); e1 = e1 - a * (e1 @ a); e1 /= np.linalg.norm(e1); e2 = np.cross(a, e1); ph = pat[:, 0] / .72 * math.pi * .985; s = np.interp(pat[:, 1], [-.44, 0, .50], [.82, .38, .12]); d = np.sin(ph)[:, None] * e1 - np.cos(ph)[:, None] * e2; o = J + a * s[:, None]
    q = o + d * np.clip(far_hit(armm, o, d) + c, .22, .33)[:, None]; n = len(q); ix = np.array(list(cap)); D = np.zeros((n, 3)); D[ix] = np.array([cap[i] for i in ix]) - q[ix]; fix = np.zeros(n, bool); fix[ix] = True; fix[pat[:, 1] < -.40] = True
    e = np.vstack([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); k = np.zeros(n); np.add.at(k, e[:, 0], 1); np.add.at(k, e[:, 1], 1)
    for _ in range(600): t = np.zeros_like(D); np.add.at(t, e[:, 0], D[e[:, 1]]); np.add.at(t, e[:, 1], D[e[:, 0]]); D = np.where(fix[:, None], D, t / k[:, None])
    q = q + D
    for _ in range(3):
        bad = trimesh.proximity.signed_distance(full, q) > -.014
        if not bad.any(): break
        cp, ds, ti = trimesh.proximity.closest_point(full, q[bad]); q[bad] = cp + full.face_normals[ti] * .022
    return q
def place_trousers(m, pat, k, c=.05):
    s = 1 if k == "f" else -1; x, y = pat[:, 0], pat[:, 1]; io = np.array(OUTS); ii = np.array(INS)[::-1]; X = np.interp(y, io[:, 1], io[:, 0]); x0 = np.interp(y, ii[:, 1], ii[:, 0]); th = np.clip(x / np.maximum(X, .3), -1, 1) * math.pi / 2 * .985
    a = np.interp(y, [2.8, 3.2, 3.55, 3.68, 3.86], [.80, .76, .68, .56, .55]); b = np.interp(y, [2.8, 3.2, 3.55, 3.68, 3.86], [.58, .56, .50, .40, .39]); z0 = np.interp(y, [2.8, 3.5, 3.86], [.10, .06, .12]); P1 = np.c_[a * np.sin(th), y, z0 + s * b * np.cos(th)]
    sg = np.where(x >= 0, 1, -1); lx = np.clip((np.abs(x) - x0) / (X - x0), 0, 1) * 2 - 1; t2 = lx * math.pi / 2 * .985; cx = np.interp(y, [.3, .7, 1.0, 1.4, 1.8, 2.2, 3.24], [.655, .60, .55, .535, .47, .43, .38]); cz = np.interp(y, [.3, .7, 1.4, 1.7, 2.2, 2.6, 3.24], [.06, -.02, .0, .08, .09, .12, .08]); r = (X - x0) / math.pi * 1.02; w = sm(2.62, 3.12, y); p = np.zeros((len(x), 3))
    for g in (1, -1):
        i = sg == g; T = m.faces[(m.vertices[m.faces][:, :, 0] * g > -.02).all(1)]; h = trimesh.Trimesh(m.vertices, T, process=False); o = np.c_[g * cx[i], y[i], cz[i]]; d = np.c_[g * np.sin(t2[i]), np.zeros(i.sum()), s * np.cos(t2[i])]; p[i] = o + d * np.maximum(far_hit(h, o, d) + c * .7, r[i])[:, None]
    o = np.c_[np.zeros(len(x)), y, z0]; d = P1 - o; l = np.linalg.norm(d, axis=1); d /= l[:, None]; P1 = o + d * np.maximum(far_hit(m, o, d) + c * .6, l)[:, None]; q = P1 * w[:, None] + p * (1 - w)[:, None]; bad = trimesh.proximity.signed_distance(m, q) > -.012
    if bad.any(): cp, ds, ti = trimesh.proximity.closest_point(m, q[bad]); q[bad] = cp + m.face_normals[ti] * .03
    return q
def collider(M, P, T, W): # ciało bez stóp i buty
    v0, t0, z0, _ = sh.build(); t0 = t0[np.isin(z0[t0[:, 0]], (sh.UP, sh.TONG, sh.MID))]; V, F, WW = [P], [T[~(P[T][:, :, 1] < .5).all(1)]], [W]
    for s, g in (("L", 1), ("R", -1)): b = sum(len(x) for x in V); V.append(v0 * [g, 1, 1] + [M["jp"]["an" + s][0], 0, M["jp"]["an" + s][2]]); F.append((t0 if g > 0 else t0[:, ::-1]) + b); w = np.zeros((len(v0), W.shape[1])); w[:, g2.BI["an" + s]] = 1; WW.append(w)
    return np.vstack(V), np.vstack(F), np.vstack(WW)
def build(M, torso, armm, full, nohead):
    ps, pt = shirt(), trousers(); V, R, T, off, ID, S = [], [], [], 0, {}, []; mirror = np.array([-1, 1, 1])
    for j, k in enumerate(("f", "b", "sL", "sR")):
        p, t, ids = ps[k[0]]
        if k in "fb": yt = YT[k]; ys = np.interp(np.abs(p[:, 0]), [.30, .80], [yt, yt - .20]); py = np.where(p[:, 1] > 4.85, 4.85 + (p[:, 1] - 4.85) * (yt - 4.85) / (ys - 4.85), p[:, 1]); v = g1.place_jersey(torso, np.c_[p[:, 0], py], k, full=nohead); flip = k == "b"; r = np.c_[p[:, 0] * G, p[:, 1]]
        else:
            if k == "sL": # krawędź pachy przodu i tyłu, od dołu do góry i z powrotem
                fa, ba = [V[0][i] for i in ID["f"]["armR"]], [V[1][i - len(V[0])] for i in ID["b"]["armR"][::-1]]; cap = {**dict(zip(ids["capB"], ba)), **dict(zip(ids["capF"], fa))}; sv = place_sleeve(M, armm, full, p, t, cap)
            v = sv * (1 if k == "sL" else mirror); flip = k == "sL"; r = p
        V.append(v); R.append(np.c_[r[:, 0] + 3 * j, r[:, 1], np.zeros(len(r))]); T.append((t[:, ::-1] if flip else t) + off); ID[k] = {n: [i + off for i in e] for n, e in ids.items()}; off += len(p)
    for a, b in (("sideR", "sideR"), ("sideL", "sideL"), ("shoR", "shoR"), ("shoL", "shoL")): S += list(zip(ID["f"][a], ID["b"][b]))
    for q, s in (("sL", "R"), ("sR", "L")): # "R" w nazwach krawędzi = dodatnie x kroju, czyli lewy bok modelu
        fa, ba = ID["f"]["arm" + s], ID["b"]["arm" + s]; fa, ba = (fa[::-1], ba) if s == "L" else (fa, ba[::-1]); assert len(fa) == len(ID[q]["capF"]), (len(fa), len(ID[q]["capF"])); S += list(zip(fa, ID[q]["capF"])) + list(zip(ba, ID[q]["capB"])) + list(zip(ID[q]["uF"], ID[q]["uB"][::-1]))
    J = dict(name="koszulka", V=np.vstack(V), R=np.vstack(R), T=np.vstack(T), S=[e for e in dict.fromkeys(S) if e[0] != e[1]], ID=ID, sizes=[len(ps[k[0]][0]) for k in ("f", "b", "sL", "sR")])
    Tt = g1.build("spodnie", pt, lambda m, p, k: place_trousers(m, p, k), torso, ["outR", "outL", "insR", "insL"]); Tt["sizes"] = [len(pt[k][0]) for k in "fb"]; y, bk = Tt["R"][:, 1], np.arange(len(Tt["R"])) >= Tt["nf"]; x = Tt["R"][:, 0] - 3 * bk; Tt["R"][:, 0] += np.where(bk, .24, .14) * np.tanh(x / .12) * np.exp(-((y - 2.82) / .23) ** 2)
    J["pin"] = [(int(i), 1.0) for i in np.where((J["R"][:, 1] < 3.525) & (np.arange(len(J["R"])) < sum(J["sizes"][:2])))[0]]; Tt["pin"] = [(int(i), 1.0) for i in np.where(Tt["R"][:, 1] > 3.675)[0]]; J["bend"], Tt["bend"] = .06, .12; J["mass"], Tt["mass"] = .12, .16; J["elastic"] = [i for k in "fb" for n in ("neckR", "neckL") for i in ID[k][n]] + ID["sL"]["hem"] + ID["sR"]["hem"]; Tt["elastic"] = []; return J, Tt
def seams(q, O): # szwy trzech i więcej punktów: wspólny środek grupy
    n = len(O); par = np.arange(n)
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for a, b in q["S"]: par[f(a)] = f(b)
    k = np.array([f(i) for i in range(n)]); _, k = np.unique(k, return_inverse=True); s = np.zeros((k.max() + 1, 3)); c = np.bincount(k); np.add.at(s, k, O); return (s / c[:, None])[k]
def allow(P, W, T, q): # wagi: koszulka tułów, barki i ramię; spodnie miednica, uda i podudzia
    mk = [g2.BI[b] for b in (("pelvis", "spine", "clL", "clR", "shL", "shR", *g2.HELP[:4]) if q["name"] == "koszulka" else ("pelvis", "spine", "hpL", "hpR", "knL", "knR"))]; W2 = np.zeros_like(W); W2[:, mk] = W[:, mk]; bad = W2.sum(1) < .05
    from scipy.spatial import cKDTree
    ub = np.unique(T); ub = ub[~bad[ub]]; ds, ix = cKDTree(P[ub]).query(q["O"], 6); w = (W2[ub][ix] * (1 / (ds + .02))[:, :, None]).sum(1); w /= w.sum(1, keepdims=True); key = np.unique(np.round(q["O"], 4), axis=0, return_inverse=True)[1].ravel(); Tw = key[q["T"]]; n = key.max() + 1; ww = np.zeros((n, W.shape[1])); ww[key] = w
    e = np.vstack([Tw[:, [0, 1]], Tw[:, [1, 2]], Tw[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); e = e[e[:, 0] != e[:, 1]]; c = np.zeros(n); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1)
    for _ in range(16): s = np.zeros_like(ww); np.add.at(s, e[:, 0], ww[e[:, 1]]); np.add.at(s, e[:, 1], ww[e[:, 0]]); ww = .5 * ww + .5 * s / np.maximum(c, 1)[:, None]
    return (ww / ww.sum(1, keepdims=True))[key]
# — lekki strój dla silnika: rzadka siatka na tym samym wykroju, poprawka pozy A, mapa fałd dwóch ułożeń (spoczynek, dwutakt) —
import cloth as cl
HB, HI, SM = .10, .14, 288 # krok brzegu i wnętrza siatki, bok jednego ułożenia mapy
UVK = [lambda x, y: np.c_[.25 + x / .985 * .24, .47 + (y - 3.45) / 2.15 * .335], lambda x, y: np.c_[.75 - x / .985 * .24, .47 + (y - 3.45) / 2.15 * .335], lambda x, y: np.c_[.375 + x / .72 * .115, .815 + (y + .44) / .94 * .18], lambda x, y: np.c_[.125 - x / .72 * .115, .815 + (y + .44) / .94 * .18]]
UVT = [lambda x, y: np.c_[.25 + x / 1.22 * .24, .005 + (y - .34) / 3.52 * .455], lambda x, y: np.c_[.75 - x / 1.22 * .24, .005 + (y - .34) / 3.52 * .455]]
INV = [[lambda u, v: ((u - .25) / .24 * .985, 3.45 + (v - .47) / .335 * 2.15), lambda u, v: ((.75 - u) / .24 * .985, 3.45 + (v - .47) / .335 * 2.15), lambda u, v: ((u - .375) / .115 * .72, (v - .815) / .18 * .94 - .44), lambda u, v: ((.125 - u) / .115 * .72, (v - .815) / .18 * .94 - .44)], [lambda u, v: ((u - .25) / .24 * 1.22, .34 + (v - .005) / .455 * 3.52), lambda u, v: ((.75 - u) / .24 * 1.22, .34 + (v - .005) / .455 * 3.52)]]
BOX = [[(0, .5, .465, .81), (.5, 1, .465, .81), (.253, .497, .811, 1), (.003, .247, .811, 1)], [(0, .5, 0, .464), (.5, 1, 0, .464)]]
def union(n, S):
    par = np.arange(n)
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for a, b in S: par[f(a)] = f(b)
    return np.unique([f(i) for i in range(n)], return_inverse=True)[1]
class DenseN(cl.Dense): # jak cloth.Dense, ale dowolna liczba części wykroju i szwy łączące więcej niż dwa punkty
    def __init__(s, q, P):
        s.fl = np.vstack([p[0] for p in P]); s.pt = [p[1] for p in P]; s.off = np.r_[0, np.cumsum([len(p[0]) for p in P])[:-1]]; s.T = q["T"]; s.f = [cl.finder(p[0], p[1]) for p in P]; s.key = union(len(s.fl), q["S"]); s.nk = s.key.max() + 1; s.Tw = s.key[s.T]
        e = np.sort(np.vstack([s.Tw[:, [0, 1]], s.Tw[:, [1, 2]], s.Tw[:, [2, 0]]]), 1); e, c = np.unique(e, axis=0, return_counts=True); s.e = e[e[:, 0] != e[:, 1]]; s.be = e[(c == 1) & (e[:, 0] != e[:, 1])]; s.bv = np.zeros(s.nk, bool); s.bv[s.be] = True
def lowshirt():
    ns = lambda e, h=HB: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); side = [(.937, 3.45), (.97, 3.9), (.985, 4.50)]; na = int(round(.97 / HB)); out = []
    for k in "fb":
        yt = YT[k]; ah = [(.985, 4.50), (.86, 4.58), (.775, 4.78), (.765, 5.05), (.80, yt - .20)]; nk = [(.30, yt), (.255, 5.40), (.12, 5.21), (0, 5.10)] if k == "f" else [(.30, yt), (.17, 5.465), (0, 5.44)]; y0 = nk[-1][1]
        out.append(cl.halfpanel([("side", curve(side, ns(side))), ("arm", curve(ah, na)), ("sho", curve([(.80, yt - .20), (.30, yt)], 5)), ("neck", curve(nk, ns(nk, .07))), ("mid", curve([(0, y0), (0, 3.45)], int((y0 - 3.45) / HI))), ("hem", curve([(0, 3.45), (.937, 3.45)], 8))], "mid"))
    cap = [(.72, 0), (.56, .055), (.37, .23), (.18, .43), (0, .50)]; nu = 4; c = curve(cap, na); sl = panel([("hem", curve([(-.68, -.44), (.68, -.44)], 13)), ("uF", curve([(.68, -.44), (.72, 0)], nu)), ("capF", c), ("capB", np.c_[-c[::-1, 0], c[::-1, 1]]), ("uB", curve([(-.72, 0), (-.68, -.44)], nu))], HI); return out, sl
def lowtrousers():
    ns = lambda e, h=HB: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); hem = [(.13, .34), (.88, .34)]
    return [cl.halfpanel([("ins", curve(INS, ns(INS, .13))), ("hem", curve(hem, 7)), ("out", curve(OUTS, ns(OUTS, .13))), ("waist", curve([(.72, 3.86), (0, 3.86)], 8)), ("mid", curve([(0, 3.86), (0, 2.65)], int(1.21 / HI)))], "mid") for k in "fb"]
def make(src, pat, log=print):
    """części stroju sędziego dla silnika i obraz fałd (3 rzędy × 2 ułożenia, bok SM)"""
    h = float(os.environ.get("HR", .047)); M = np.load(src, allow_pickle=True)["meta"][0]; P, W, TB, fb = g1.body(src, 1); P = g2.smoothed(P, TB, W); PC, TC, WC = collider(M, P, TB, W); gs = pickle.load(open(pat % "s", "rb")); A = pickle.load(open(pat % "A", "rb")); X = A[2]; S = SM # A: tylko spodnie
    atlas = np.zeros((3 * S, 2 * S), np.uint8); atlas[:2 * S] = 128; atlas[2 * S:] = 255; ps, pt = shirt(h), trousers(h * 1.08); D = [DenseN(gs[0], [ps["f"], ps["b"], ps["s"], ps["s"]]), DenseN(gs[1], [pt["f"], pt["b"]])]; dense = {"R": [q["O"] for q in gs], "A": [None, A[0]]}; bodyV = {"R": PC, "A": A[3]}; bm = trimesh.Trimesh(P, TB, process=False); parts = []
    swp = np.array([g2.BONES.index(b[:-1] + ("R" if b[-1] == "L" else "L")) if b[-1] in "LR" and len(b) > 2 else j for j, b in enumerate(g2.BONES)])
    hi0 = cl.HI
    for i, nm in enumerate(("koszulka", "spodnie")):
        De = D[i]; sl = None; cl.HI = (HI, HI * 1.12)[i]
        if i == 0: lows, sl = lowshirt(); L = [(q["v"], q["t"], j == 1) for j, q in enumerate(lows)] + [(sl[0], sl[1], True), (sl[0], sl[1], False)]
        else: lows = lowtrousers(); L = [(q["v"], q["t"], j == 1) for j, q in enumerate(lows)]
        off = np.r_[0, np.cumsum([len(l[0]) for l in L])]; n = off[-1]; T = np.vstack([(t[:, ::-1] if fl else t) + off[j] for j, (v, t, fl) in enumerate(L)]); fl2 = np.vstack([l[0] for l in L]); pid = np.repeat(np.arange(len(L)), [len(l[0]) for l in L]); SS = []; f_, b_ = lows
        for a in (("sideR", "sideL", "shoR", "shoL") if i == 0 else ("outR", "outL", "insR", "insL")): SS += [(p, q + off[1]) for p, q in zip(f_["seam"][a], b_["seam"][a])]
        if i == 0:
            ids = sl[2]
            for k, s in ((2, "R"), (3, "L")): fa, ba = f_["seam"]["arm" + s], b_["seam"]["arm" + s]; assert len(fa) == len(ids["capF"]); SS += [(p, q + off[k]) for p, q in zip(fa, ids["capF"])] + [(p + off[1], q + off[k]) for p, q in zip(ba[::-1], ids["capB"])] + [(p + off[k], q + off[k]) for p, q in zip(ids["uF"], ids["uB"][::-1])]
        key = union(n, SS); nk = key.max() + 1; Tw = key[T]; cnt = np.bincount(key)
        def wd(O): r = np.zeros((nk,) + O.shape[1:]); np.add.at(r, key, O); return r / cnt.reshape((-1,) + (1,) * (O.ndim - 1))
        nrm = lambda O: np.array(trimesh.Trimesh(wd(O), Tw, process=False).vertex_normals)[key]
        def samp(*Q): r = [De.sample(j, L[j][0], *Q) for j in range(len(L))]; return [np.concatenate(x) for x in zip(*r)]
        half = [[q["nc"], q["nr"]] for q in lows] + ([[0, len(sl[0])]] if i == 0 else []); mi, o = [], 0
        for nc, nr in half: mi += list(range(o, o + nc)) + list(range(o + nc + nr, o + nc + 2 * nr)) + list(range(o + nc, o + nc + nr)); o += nc + 2 * nr
        mi = np.array(mi); w = samp(allow(P, W, TB, gs[i]))[0]; w = wd(.5 * (w + w[mi][:, swp]))[key]; si = np.argsort(-w, 1)[:, :4]; sw = np.take_along_axis(w, si, 1); sw /= sw.sum(1, keepdims=True); qv = np.round(sw * 255).astype(int); qv[np.arange(n), qv.argmax(1)] += 255 - qv.sum(1); sw = qv / 255.; it = int(round((.085 / h) ** 2 / .25))
        def soft(O): N_ = De.normals(O); y = De.fl[:, 1] + 9 * (np.arange(len(De.fl)) >= (De.off[2] if i == 0 else 1 << 30)); O = De.smooth(O, it); return O + N_ * [1, 0, 1] * ((.014 * np.clip((y - 3.60) / .10, 0, 1)) if i else (-.018 * np.clip((3.60 - y) / .08, 0, 1)))[:, None]
        v = wd(samp(soft(dense["R"][i]))[0])[key]; v = .5 * (v + v[mi] * [-1, 1, 1]); nn = nrm(v); posed = {"R": (v, nn)} # spoczynek symetryczny
        if i == 0: # rękaw po wygładzeniu nie może dotykać ramienia (główka przy barku zostaje, żeby nie robiła się poduszka)
            y_ = fl2[:, 1]
            for _ in range(4): sd = -trimesh.proximity.signed_distance(bm, v); need = np.where(pid > 1, np.clip(.042 - sd, 0, .06), 0) * np.clip((.32 - y_) / .3, 0, 1); v = v + nn * need[:, None]; v = .5 * (v + v[mi] * [-1, 1, 1]); v = wd(v)[key]; nn = nrm(v)
            posed["R"] = (v, nn); print("rękaw: najmniejszy luz %.3f" % (-trimesh.proximity.signed_distance(bm, v))[pid > 1].min())
        dp = dn = None
        if i: va = wd(samp(soft(dense["A"][i]))[0])[key]; na = nrm(va); R, t = cl.mats(X, si, sw); u, s, vt = np.linalg.svd(R); s = np.maximum(s, .35); Ri = np.einsum("nji,nj,nkj->nik", vt, 1 / s, u); q = np.einsum("nij,nj->ni", Ri, va - t); m = np.einsum("nij,nj->ni", Ri, na); m /= np.linalg.norm(m, axis=1, keepdims=True); posed["A"] = (va, na); dp, dn = q - v, m - nn
        gap = np.abs(trimesh.proximity.signed_distance(bm, v)); y = fl2[:, 1]; loose = np.clip((3.4 - y) / 1.6, 0, 1) ** 1.2 * .45 if i else np.where(pid < 2, np.clip(np.sin(np.clip((y - 3.6) / 1.2, 0, 1) * np.pi), 0, 1) * np.clip(gap / .08, .15, 1), .25 * np.clip((.1 - y) / .5, 0, 1))
        cl.HI = hi0; uv = np.vstack([(UVK, UVT)[i][j](L[j][0][:, 0], L[j][0][:, 1]) for j in range(len(L))]); parts.append(dict(name=nm, v=v, n=nn, t=T, si=si, sw=qv, uv=uv, dp=dp, dn=dn, gap=gap, loose=loose, half=half)); log("sędzia", nm, "wierzch.", n, "trójkąty", len(T), "poprawka największa %.2f" % (np.linalg.norm(dp, axis=1).max() if i else 0))
        g = (np.arange(S) + .5) / S; gx, gy = np.meshgrid(g, g); ao = []
        for j in range(len(L)):
            x0, x1, y0, y1 = BOX[i][j]; ok = (gx > x0) & (gx < x1) & (gy > y0) & (gy < y1); Q = np.c_[INV[i][j](gx[ok], gy[ok])]; fi = cl.finder(L[j][0], L[j][1]); far = fi(Q)[2] < -.6; w_ = np.where(ok); ok[w_[0][far], w_[1][far]] = False; Q = Q[~far]; ct, cb, _ = fi(Q); ctf = L[j][1][ct] + off[j]; dt_, db, _ = De.f[j](Q); dtf = De.pt[j][dt_] + De.off[j]; r = S - 1 - np.where(ok)[0]; c = np.where(ok)[1]
            for z, k in enumerate("RA"):
                if z and not i: continue
                dN = De.normals(De.smooth(dense[k][i], 2)); nd = (dN[dtf] * db[:, :, None]).sum(1); vv, n1 = posed[k]; Nc = (n1[ctf] * cb[:, :, None]).sum(1); Nc /= np.linalg.norm(Nc, axis=1, keepdims=True); e1, e2 = vv[ctf[:, 1]] - vv[ctf[:, 0]], vv[ctf[:, 2]] - vv[ctf[:, 0]]; nf = np.cross(e1, e2); nf /= np.maximum(np.linalg.norm(nf, axis=1, keepdims=True), 1e-9)
                A_ = np.stack([e1, e2, nf], 1) + np.eye(3) * 1e-7; du = np.stack([uv[ctf[:, 1]] - uv[ctf[:, 0]], uv[ctf[:, 2]] - uv[ctf[:, 0]]], 1); G_ = np.linalg.solve(A_, np.concatenate([du, np.zeros((len(Q), 1, 2))], 1)); Tt, Bt = G_[:, :, 0], G_[:, :, 1]; Tt = Tt - Nc * (Tt * Nc).sum(1, keepdims=True); Bt = Bt - Nc * (Bt * Nc).sum(1, keepdims=True)
                sc = 1 / np.sqrt(np.maximum((Tt ** 2).sum(1), (Bt ** 2).sum(1)) + 1e-12)[:, None]; F = np.stack([Tt * sc, Bt * sc, Nc], 2); a = np.linalg.solve(F + np.eye(3) * 1e-6, nd[:, :, None])[:, :, 0]; a /= np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-9); a = np.where(a[:, 2:3] < .05, [[0, 0, 1.]], a); atlas[r, c + z * S] = np.clip(128 + 127 * a[:, 0], 0, 255); atlas[S + r, c + z * S] = np.clip(128 + 127 * a[:, 1], 0, 255)
            ao.append((r, c, dtf, db))
        parts[-1]["_ao"] = ao
    for z, k in enumerate("RA"):
        O = dense[k]; us = [i for i in range(2) if O[i] is not None]; V = np.vstack([bodyV[k]] + [O[i] for i in us]); o_ = np.r_[0, np.cumsum([len(O[i]) for i in us])] + len(bodyV[k]); T_ = np.vstack([TC] + [D[i].T + o_[j] for j, i in enumerate(us)])
        for i in us:
            N_ = D[i].normals(O[i]); first = np.unique(D[i].key, return_index=True)[1]; oc = cl.occl(V, O[i][first], N_[first], T_); oc = D[i].smooth(oc[D[i].key][:, None], 1)[:, 0]
            for r, c, dtf, db in parts[i]["_ao"]: a_ = (oc[dtf] * db).sum(1); atlas[2 * S + r, c + z * S] = np.clip(255 * a_, 0, 255); f_ = sm(.22, .62, a_); atlas[r, c + z * S] = np.round(128 + (atlas[r, c + z * S] - 128.) * f_); atlas[S + r, c + z * S] = np.round(128 + (atlas[S + r, c + z * S] - 128.) * f_)
    kos = S - int(.465 * S); [atlas.__setitem__((slice(j * S, j * S + kos), slice(S, 2 * S)), atlas[j * S:j * S + kos, :S]) for j in range(3)] # koszulka w biegu: te same fałdy
    for p in parts: p.pop("_ao")
    return parts, cl.dilate(atlas, S, 6)
if __name__ == "__main__":
    src, out, mode = sys.argv[1:4]; P, W, T, fb = g1.body(src, 1); M = np.load(src, allow_pickle=True)["meta"][0]; P = g2.smoothed(P, T, W); PC, TC, WC = collider(M, P, T, W)
    if mode == "spoczynek":
        arm = W[:, [i for b, i in g2.BI.items() if b[:2] in ("el", "tw", "hd", "fL", "fR")]].sum(1); up = W[:, [i for b, i in g2.BI.items() if b[:2] in ("sh", "s1", "s2")]].sum(1); torso = trimesh.Trimesh(P, T[((arm + up)[T] < .62).all(1)], process=False); full = trimesh.Trimesh(P, T, process=False); armm = trimesh.Trimesh(P, T[((arm + up)[T] > .45).all(1)], process=False)
        nohead = trimesh.Trimesh(P, T[(P[T][:, :, 1] < 5.72).all(1)], process=False); gs = build(M, torso, armm, full, nohead); pickle.dump(gs, open(out % "0", "wb"))
        if len(sys.argv) > 4: sys.exit(0)
        r = g2.simulate(list(gs), PC, TC, 90)
        for q, O in zip(gs, r): q["O"] = seams(q, O)
        pickle.dump(gs, open(out % "s", "wb")); print("sędzia, spoczynek", [len(q["V"]) for q in gs])
    else:
        # poza biegu tylko dla spodni: lewa noga w przodzie, ugięta; koszulka z rękawami układa się w ruchu dobrze samym skórowaniem (ciało pod nią jest wycięte)
        gs = pickle.load(open(out % "s", "rb")); q = gs[1]; ps = dict(hpL=(g2.rz, 3, g2.rx, -52), knL=(g2.rx, 64), hpR=(g2.rz, -3, g2.rx, 14), knR=(g2.rx, 12), spine=(g2.rx, 4)); N, steps = 10, []; q["W"] = allow(P, W, T, q); q["V"] = q["O"]
        for i in range(N + 1): X = g2.frames(M, ps, i / N); steps.append((5 + 4 * i, g2.lbs(PC, WC, X), [g2.lbs(q["O"], q["W"], X)]))
        r = g2.simulate([q], PC, TC, 74, steps); pickle.dump((seams(q, r[0]), q["W"], g2.frames(M, ps, 1.0), steps[-1][1], TC), open(out % "A", "wb")); print("sędzia, bieg")
