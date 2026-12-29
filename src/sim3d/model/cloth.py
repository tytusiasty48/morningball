"""Etap 2: ze zgęszczonych symulacji (garment2.py) powstaje lekki strój dla silnika. Rzadka, lustrzanie symetryczna siatka na tym samym płaskim wykroju,
kształty poprawkowe trzech póz (cofnięte przez skórowanie do pozy wiązania), wagi, luz między tkaniną a ciałem oraz mapa fałd: normalne i zacienienie
czterech ułożeń (spoczynek, A dwutakt, B nisko na nogach, C ręce w górze) w jednym szarym obrazie. Jednostki: stopy."""
import os, sys, io, pickle, math, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, trimesh, triangle
import garment as g1, garment2 as g2
from garment import curve
from garment2 import BI, BONES, sm
from scipy.spatial import cKDTree
HB, HI = .062, .088 # krok brzegu i wnętrza rzadkiej siatki
YJ0 = 3.45 # koszulka poniżej tej linii wykroju jest wpuszczona w spodenki i niewidoczna
UVJ = lambda x, y, b: np.c_[np.where(b, .75 - x * .24, .25 + x * .24), .42 + (y - 3.30) / 2.32 * .575]
UVS = lambda x, y, b: np.c_[np.where(b, .75 - x / 1.2 * .24, .25 + x / 1.2 * .24), .005 + (y - 1.93) / 1.95 * .40]
def halfpanel(edges, line): # połowa wykroju x ≥ 0 (z linią środka) i jej odbicie; kolejność wierzchołków: środek, prawa, lewa
    P, ids = [], {}
    for nm, e in edges: ids[nm] = (len(P), len(P) + len(e) - 1); P += list(e[:-1])
    n = len(P); t = triangle.triangulate(dict(vertices=np.array(P), segments=np.array([[i, (i + 1) % n] for i in range(n)])), "pYYq33a%.6f" % (HI * HI * .5)); v, T = t["vertices"].copy(), t["triangles"]
    mid = np.abs(v[:, 0]) < 1e-6; o = np.r_[np.where(mid)[0], np.where(~mid)[0]]; nc, nr = int(mid.sum()), int((~mid).sum()); inv = np.empty(len(v), int); inv[o] = np.arange(len(v)); V = v[o]; T = inv[T]
    L = V[nc:] * [-1, 1]; m = np.r_[np.arange(nc), np.arange(nr) + nc + nr]; VV = np.vstack([V, L]); TT = np.vstack([T, m[T][:, ::-1]]); p_, q_ = VV[TT[:, 1]] - VV[TT[:, 0]], VV[TT[:, 2]] - VV[TT[:, 0]]; a = p_[:, 0] * q_[:, 1] - p_[:, 1] * q_[:, 0]; TT[a < 0] = TT[a < 0][:, ::-1]
    seam = {nm: ([int(inv[i % n]) for i in range(a, b + 1)]) for nm, (a, b) in ids.items()}; mir = lambda i: i if i < nc else (i + nr if i < nc + nr else i - nr)
    return dict(v=VV, t=TT, nc=nc, nr=nr, seam={**{k + "R": s for k, s in seam.items()}, **{k + "L": [mir(i) for i in s] for k, s in seam.items()}})
def lowjersey():
    out = {}; ns = lambda e, h=HB: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); side = [(.934, YJ0), (.95, 3.9), (.965, 4.58)]; nsd = ns(side)
    for k, yt in (("f", 5.60), ("b", 5.52)):
        ah = [(.965, 4.58), (.80, 4.64), (.665, 4.80), (.60, 5.05), (.595, yt - .06)]; nk = [(.345, yt), (.315, 5.36), (.215, 5.14), (.10, 5.04), (0, 5.01)] if k == "f" else [(.345, yt), (.27, 5.43), (.14, 5.375), (0, 5.36)]; y0 = nk[-1][1]
        E = [("side", curve(side, nsd)), ("arm", curve(ah, ns(ah))), ("sho", curve([(.595, yt - .06), (.345, yt)], 4)), ("neck", curve(nk, ns(nk))), ("mid", curve([(0, y0), (0, YJ0)], int((y0 - YJ0) / HI))), ("hem", curve([(0, YJ0), (.934, YJ0)], 12))]; out[k] = halfpanel(E, "mid")
    return out
def lowshorts():
    ns = lambda e, h=HB: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h))); c = g1.CROTCH
    os_ = [(1.15, 1.93), (1.165, 2.5), (1.09, 3.05), (.92, 3.5), (.72, 3.86)]; ins = [(.0, c), (.012, 2.32), (.02, 1.93)]; hem = [(.02, 1.93), (1.15, 1.93)]
    E = [("ins", curve(ins, ns(ins))), ("hem", curve(hem, ns(hem))), ("out", curve(os_, ns(os_, .075))), ("waist", curve([(.72, 3.86), (0, 3.86)], 10)), ("mid", curve([(0, 3.86), (0, c)], int((3.86 - c) / HI)))]; return {k: halfpanel(E, "mid") for k in "fb"}
def finder(v, t): # barycentryczne położenie punktów płaskiego wykroju w gęstej siatce
    tr = cKDTree(v[t].mean(1)); a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; d = (b[:, 1] - c[:, 1]) * (a[:, 0] - c[:, 0]) + (c[:, 0] - b[:, 0]) * (a[:, 1] - c[:, 1])
    def f(q, K=14):
        _, ix = tr.query(q, K); w0 = ((b[ix, 1] - c[ix, 1]) * (q[:, None, 0] - c[ix, 0]) + (c[ix, 0] - b[ix, 0]) * (q[:, None, 1] - c[ix, 1])) / d[ix]; w1 = ((c[ix, 1] - a[ix, 1]) * (q[:, None, 0] - c[ix, 0]) + (a[ix, 0] - c[ix, 0]) * (q[:, None, 1] - c[ix, 1])) / d[ix]
        w = np.stack([w0, w1, 1 - w0 - w1], -1); j = w.min(-1).argmax(1); r = np.arange(len(q)); m = w[r, j].min(-1); w = np.clip(w[r, j], 0, None); return ix[r, j], w / w.sum(1, keepdims=True), m # m < 0: punkt poza wykrojem
    return f
def weld(O): k = np.unique(np.round(O, 4), axis=0, return_inverse=True)[1].ravel(); return k, k.max() + 1
class Dense: # gęsta siatka jednego stroju: płaskie współrzędne (niezależne od sylwetki), ściany, szwy
    def __init__(s, q, pats):
        s.n = len(pats["f"][0]); s.fl = np.vstack([pats[k][0] for k in "fb"]); s.pt = {k: pats[k][1] for k in "fb"}; s.T = q["T"]; s.S = np.array(q["S"]); s.f = {k: finder(pats[k][0], pats[k][1]) for k in "fb"}; s.off = dict(f=0, b=s.n)
        n = len(s.fl); par = np.arange(n); [par.__setitem__(b, a) for a, b in s.S]; par = par[par]; _, s.key = np.unique(par, return_inverse=True); s.nk = s.key.max() + 1; s.Tw = s.key[s.T]
        e = np.vstack([s.Tw[:, [0, 1]], s.Tw[:, [1, 2]], s.Tw[:, [2, 0]]]); e = np.sort(e, 1); e, c = np.unique(e, axis=0, return_counts=True); s.e = e[e[:, 0] != e[:, 1]]; bd = e[(c == 1) & (e[:, 0] != e[:, 1])]; s.bv = np.zeros(s.nk, bool); s.bv[bd] = True; s.be = bd
    def w(s, O): r = np.zeros((s.nk,) + O.shape[1:]); r[s.key] = O; return r
    def smooth(s, O, it): # wygładzenie do skali rzadkiej siatki; brzeg gładzony tylko wzdłuż brzegu
        V = s.w(O); e, be, bv = s.e, s.be, s.bv; ca, cb = np.zeros(s.nk), np.zeros(s.nk); np.add.at(ca, e[:, 0], 1); np.add.at(ca, e[:, 1], 1); np.add.at(cb, be[:, 0], 1); np.add.at(cb, be[:, 1], 1)
        for _ in range(it):
            a, b = np.zeros_like(V), np.zeros_like(V); np.add.at(a, e[:, 0], V[e[:, 1]]); np.add.at(a, e[:, 1], V[e[:, 0]]); np.add.at(b, be[:, 0], V[be[:, 1]]); np.add.at(b, be[:, 1], V[be[:, 0]])
            V = V + .5 * (np.where(bv[:, None], b / np.maximum(cb, 1)[:, None], a / np.maximum(ca, 1)[:, None]) - V)
        return V[s.key]
    def normals(s, O): return np.array(trimesh.Trimesh(s.w(O), s.Tw, process=False).vertex_normals)[s.key]
    def sample(s, k, xy, *A): ti, b, _ = s.f[k](xy); f = s.pt[k][ti] + s.off[k]; return [(x[f] * b.reshape(b.shape + (1,) * (x.ndim - 1))).sum(1) for x in A]
def mats(X, si, sw): g_ = lambda b: X[b] if b in X else X["an" + b[-1]]; R = np.stack([g_(b)[0] for b in BONES]); t = np.stack([g_(b)[1] for b in BONES]); return (R[si] * sw[:, :, None, None]).sum(1), (t[si] * sw[:, :, None]).sum(1)
def make(src, pat, log=print):
    """zwraca części stroju dla silnika i obraz fałd (liczby 0–255, wysokość 3 rzędy × szerokość 4 ułożenia, po 512)"""
    d = np.load(src, allow_pickle=True); M = d["meta"][0]; W = d["W"]; g2.HJ, g2.HS = float(os.environ.get("HJ", .036)), float(os.environ.get("HS", .040)); load = lambda k: pickle.load(open(pat % k, "rb")); rest = [load("s%d" % k) for k in range(3)]; pos = {k: load(k) for k in "ABC"}
    P, _, TB, fb = g1.body(src, 1); Pp = {"R": g2.smoothed(P, TB, W), **{k: pos[k][4] for k in "ABC"}}; S = 512; atlas = np.zeros((3 * S, 4 * S), np.uint8); atlas[:2 * S] = 128; atlas[2 * S:] = 255; parts = []; body_n = trimesh.Trimesh(P, TB, process=False)
    # wspólne zasłanianie: ciało, koszulka i spodenki razem
    names = ("koszulka", "spodenki"); pats = (g1.jersey(None, g2.HJ), g1.shorts(g2.HS)); D = [Dense(rest[1][i], pats[i]) for i in range(2)]
    dense = {"R": [rest[1][i]["O"] for i in range(2)], **{k: [pos[k][0][n] for n in names] for k in "ABC"}}
    for i, (nm, low, uvf) in enumerate(zip(names, (lowjersey(), lowshorts()), (UVJ, UVS))):
        De = D[i]; off = {"f": 0, "b": len(low["f"]["v"])}; fl = np.vstack([low[k]["v"] for k in "fb"]); isb = np.arange(len(fl)) >= off["b"]; T = np.vstack([low["f"]["t"], low["b"]["t"][:, ::-1] + off["b"]]); n = len(fl); par = np.arange(n)
        for a in (("sideR", "sideL", "shoR", "shoL") if i == 0 else ("outR", "outL", "insR", "insL")):
            for p, q in zip(low["f"]["seam"][a], low["b"]["seam"][a]):
                if a[:3] == "out" and fl[p, 1] < g2.VENT - .02: continue # rozcięcie na boku nogawki
                par[q + off["b"]] = p
        key = np.unique(par, return_inverse=True)[1]; Tw = key[T]; nk = key.max() + 1; wd = lambda O: (lambda r: (r.__setitem__(key, O), r)[1])(np.zeros((nk,) + O.shape[1:])); nrm = lambda O: np.array(trimesh.Trimesh(wd(O), Tw, process=False).vertex_normals)[key]
        def samp(*A): r = [De.sample(k, low[k]["v"], *A) for k in "fb"]; return [np.concatenate(x) for x in zip(*r)]
        mi = np.concatenate([np.r_[np.arange(low[k]["nc"]), np.arange(low[k]["nr"]) + low[k]["nc"] + low[k]["nr"], np.arange(low[k]["nr"]) + low[k]["nc"]] + off[k] for k in "fb"])
        w = np.empty(0); q = dict(rest[1][i]); w = g2.gweights(q, P, W, TB, nm); sw_ = np.array([BONES.index(b[:-1] + ("R" if b[-1] == "L" else "L")) if b[-1] in "LR" and len(b) > 2 else j for j, b in enumerate(BONES)]); w = samp(w)[0]; w = .5 * (w + w[mi][:, sw_]); w = wd(w)[key]
        si = np.argsort(-w, 1)[:, :4]; sw = np.take_along_axis(w, si, 1); sw /= sw.sum(1, keepdims=True); qv = np.round(sw * 255).astype(int); qv[np.arange(n), qv.argmax(1)] += 255 - qv.sum(1); sw = qv / 255.; it = int(round((.052 / (g2.HJ if i == 0 else g2.HS)) ** 2 / .25))
        def soft(O): # spodenki nad koszulką w pasie, koszulka pod nimi lekko do środka
            N_ = De.normals(O); y = De.fl[:, 1]; O = De.smooth(O, it); return O + N_ * [1, 0, 1] * ((.012 * np.clip((y - 3.60) / .10, 0, 1)) if i else (-.016 * np.clip((3.58 - y) / .08, 0, 1)))[:, None]
        v3 = [samp(soft(rest[k][i]["O"]))[0] for k in range(3)]; v3 = [wd(v)[key] for v in v3]; n3 = [nrm(v) for v in v3]; dp, dn, posed = {}, {}, {"R": (v3[1], n3[1])}
        ps = {k: soft(pos[k][0][nm]) for k in "ABC"}
        for k in "ABC":
            v = wd(samp(ps[k])[0])[key]; nn = nrm(v); R, t = mats(pos[k][3], si, sw); u, s, vt = np.linalg.svd(R); s = np.maximum(s, .35); Ri = np.einsum("nji,nj,nkj->nik", vt, 1 / s, u); q = np.einsum("nij,nj->ni", Ri, v - t); m = np.einsum("nij,nj->ni", Ri, nn); m /= np.linalg.norm(m, axis=1, keepdims=True); dp[k] = q - v3[1]; dn[k] = m - n3[1]; posed[k] = (v, nn)
        log(nm, "wierzch.", n, "trójkąty", len(T), {k: "największa poprawka %.2f, średnia %.3f" % (np.linalg.norm(x, axis=1).max(), np.linalg.norm(x, axis=1).mean()) for k, x in dp.items()})
        # luz: odległość tkaniny od ciała w spoczynku; swoboda ruchu: 0 w pasie i na barkach, 1 przy brzegu nogawki
        gap = np.abs(trimesh.proximity.signed_distance(body_n, v3[1])); y = fl[:, 1]; loose = np.clip((3.55 - y) / 1.62, 0, 1) ** 1.4 if i else np.clip(np.sin(np.clip((y - 3.55) / 1.25, 0, 1) * np.pi), 0, 1) ** .8 * np.clip(gap / .08, .15, 1)
        parts.append(dict(name=nm, v=v3, n=n3, t=T, si=si, sw=qv, uv=uvf(fl[:, 0], fl[:, 1], isb), dp=dp, dn=dn, gap=gap, loose=loose, half=[[low[k]["nc"], low[k]["nr"]] for k in "fb"], fl=fl, isb=isb))
        # — mapa fałd: normalna gęstej tkaniny w układzie rzadkiej siatki w tej samej pozie —
        uv = parts[-1]["uv"]; gx, gy = np.meshgrid((np.arange(S) + .5) / S, (np.arange(S) + .5) / S)
        for kk in "fb":
            b = kk == "b"; box = (gx >= .5) == b; x = np.where(b, (.75 - gx), (gx - .25)) / .24 * (1 if i == 0 else 1.2); yy = (3.30 + (gy - .42) / .575 * 2.32) if i == 0 else (1.93 + (gy - .005) / .40 * 1.95); lo, hi = (YJ0 - .03, 5.64) if i == 0 else (1.88, 3.90); ok = box & (yy > lo) & (yy < hi) & (np.abs(x) < (1.0 if i == 0 else 1.2)); Q = np.c_[x[ok], yy[ok]]
            cf = finder(low[kk]["v"], low[kk]["t"]); ct, cb, _ = cf(Q); ctf = low[kk]["t"][ct] + off[kk]; dt_, db, _ = De.f[kk](Q); dtf = De.pt[kk][dt_] + De.off[kk]
            for j, k in enumerate("RABC"):
                if i == 1 and k == "C": continue
                O = dense[k][i]; dN = De.normals(De.smooth(O, 4 if i == 1 and k in 'AB' else 1)); nd = (dN[dtf] * db[:, :, None]).sum(1); v, nn = posed[k]; Nc = (nn[ctf] * cb[:, :, None]).sum(1); Nc /= np.linalg.norm(Nc, axis=1, keepdims=True); e1, e2 = v[ctf[:, 1]] - v[ctf[:, 0]], v[ctf[:, 2]] - v[ctf[:, 0]]; nf = np.cross(e1, e2); nf /= np.maximum(np.linalg.norm(nf, axis=1, keepdims=True), 1e-9)
                A = np.stack([e1, e2, nf], 1) + np.eye(3) * 1e-7; du = np.stack([uv[ctf[:, 1]] - uv[ctf[:, 0]], uv[ctf[:, 2]] - uv[ctf[:, 0]]], 1); G = np.linalg.solve(A, np.concatenate([du, np.zeros((len(Q), 1, 2))], 1)); Tt, Bt = G[:, :, 0], G[:, :, 1]; Tt = Tt - Nc * (Tt * Nc).sum(1, keepdims=True); Bt = Bt - Nc * (Bt * Nc).sum(1, keepdims=True)
                sc = 1 / np.sqrt(np.maximum((Tt ** 2).sum(1), (Bt ** 2).sum(1)) + 1e-12)[:, None]; F = np.stack([Tt * sc, Bt * sc, Nc], 2); a = np.linalg.solve(F + np.eye(3) * 1e-6, nd[:, :, None])[:, :, 0]; a /= np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-9); a = np.where(a[:, 2:3] < .05, [[0, 0, 1.]], a)
                r = (S - 1 - np.where(ok)[0]); c = np.where(ok)[1]; atlas[r, c + j * S] = np.clip(128 + 127 * a[:, 0], 0, 255); atlas[S + r, c + j * S] = np.clip(128 + 127 * a[:, 1], 0, 255); parts[-1].setdefault("_ao", []).append((j, k, kk, r, c, dtf, db))
    for j, k in enumerate("RABC"): # zacienienie z promieni: wspólna scena w danej pozie
        O = [dense[k][i] for i in range(2)]; allV = np.vstack([Pp[k], O[0], O[1]]); o1 = len(Pp[k]); o2 = o1 + len(O[0]); T_ = np.vstack([TB, D[0].T + o1, D[1].T + o2])
        for i in range(2):
            if i == 1 and k == "C": continue
            N_ = D[i].normals(O[i]); first = np.unique(D[i].key, return_index=True)[1]; o = occl(allV, O[i][first], N_[first], T_); o = D[i].smooth(o[D[i].key][:, None], 1)[:, 0]
            for (jj, kk_, pan, r, c, dtf, db) in parts[i]["_ao"]: # w głębi zgięcia (zasłonięte) bez drobnego szumu fałd
                if jj == j: a_ = (o[dtf] * db).sum(1); atlas[2 * S + r, c + j * S] = np.clip(255 * a_, 0, 255); f_ = sm(.22, .62, a_); atlas[r, c + j * S] = np.round(128 + (atlas[r, c + j * S] - 128.) * f_); atlas[S + r, c + j * S] = np.round(128 + (atlas[S + r, c + j * S] - 128.) * f_)
        log("zacienienie", k, flush=True)
    for p in parts: p.pop("_ao")
    return parts, dilate(atlas, S), M
def occl(V, Pt, N, T, rays=36, far=.42):
    from mathutils.bvhtree import BVHTree; from mathutils import Vector
    bvh = BVHTree.FromPolygons(V.tolist(), T.tolist()); g = np.arange(rays) + .5; r = np.sqrt(g / rays); ph = np.pi * (1 + 5 ** .5) * g; D = np.c_[r * np.cos(ph), r * np.sin(ph), np.sqrt(1 - r * r)]; up = np.where(np.abs(N[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); t = np.cross(up, N); t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9); b = np.cross(N, t); out = np.zeros(len(N))
    for i in range(len(N)):
        o = Vector(Pt[i] + N[i] * .008); h = 0.
        for q in (D[:, :1] * t[i] + D[:, 1:2] * b[i] + D[:, 2:] * N[i]).tolist():
            s = bvh.ray_cast(o, q, far)[3]
            if s is not None: h += 1 - s / far
        out[i] = 1 - h / rays
    return out
def dilate(A, S, it=10): # rozlanie wartości poza brzeg wykroju (mniejsze poziomy tekstury nie ciągną tła)
    H = A.astype(float); m = np.zeros(A.shape, bool); m[:2 * S] = A[:2 * S] != 128; m[2 * S:] = A[2 * S:] != 255
    for _ in range(it):
        s = np.zeros_like(H); c = np.zeros_like(H)
        for ax, d in ((0, 1), (0, -1), (1, 1), (1, -1)): s += np.roll(H * m, d, ax); c += np.roll(m, d, ax)
        n = ~m & (c > 0); H[n] = s[n] / c[n]; m |= n
    return np.round(H).astype(np.uint8)
