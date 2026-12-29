"""Bark, etap 2: przy ręce w górze zwykłe skórowanie zapadało mięsień naramienny. Dochodzą po dwie kości pomocnicze na bark (1/3 i 2/3 obrotu ramienia, liczone
w silniku z ustawienia ręki) i łagodne, harmoniczne przejście wag od tułowia do ramienia. Uruchomienie: python barki.py body3.npz body4.npz"""
import sys, numpy as np, mh
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve
from body import BI, BONES
HELP = ["s1L", "s2L", "s1R", "s2R", "toL", "toR"] # barki i przód buta (zgina się przy odbiciu)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
SHIFT = (.17, .09) # staw barkowy przy ręce nad głową: w górę, do środka (stopy)
def bark(Q, jr, g, f): # obrót kości pomocniczej: część f obrotu ramienia; średnia z najkrótszego obrotu i osobno wychylenia ze skrętem
    import math; from scipy.spatial.transform import Rotation as Ro, Slerp
    a = jr @ np.array([0, -1., 0]); R = Q @ jr.T; d = R @ a; q = Ro.from_matrix(R).as_quat(); ref = np.array([-1, 0, g])
    if q[3] < 0: q = -q
    if q[3] < .26 and q[:3] @ ref < 0: q = -q # ręka nad głową: zawsze droga przodem albo bokiem
    n = q[:3] / max(1e-9, np.linalg.norm(q[:3])); A = Ro.from_rotvec(n * 2 * math.acos(np.clip(q[3], -1, 1)) * f)
    ax = np.cross(a, d); s = np.linalg.norm(ax); th = math.atan2(s, a @ d); ax = ax / max(s, 1e-9); t = float(Ro.from_matrix(Ro.from_rotvec(ax * th).as_matrix().T @ R).as_rotvec() @ a)
    if t * g > math.radians(110): t -= g * 2 * math.pi
    B = Ro.from_rotvec(ax * th * f) * Ro.from_rotvec(a * t * f); return Slerp([0, 1], Ro.concatenate([A, B]))(.5).as_matrix()
def lapl(T, n):
    e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); return A
def weights(P, W, M, T):
    n = len(P); A = lapl(T, n); deg = np.asarray(A.sum(1)).ravel(); D = diags(np.where(deg > 0, 1 / np.maximum(deg, 1), 0)); W4 = np.c_[W, np.zeros((n, len(HELP)))]
    for si, s in enumerate("LR"):
        g = 1 if s == "L" else -1; J = M["jp"]["sh" + s]; a = M["jr"]["sh" + s] @ np.array([0, -1., 0]); q = P - J; t = q @ a; x = P[:, 0] * g; y = P[:, 1]; z = P[:, 2]
        arm = sum(W[:, BI[b]] for b in BONES if b[-1] == s and b[:2] in ("el", "tw", "hd") or b[:2] == "f" + s) + W[:, BI["sh" + s]]
        one = (arm > .6) & (t > .52) # od przyczepu mięśnia naramiennego w dół: pełny obrót
        top = sm(-.35, .35, (q[:, 1] - .10) * 2) # 1 = góra barku (kaptur), 0 = pacha i bok
        lim = .47 * top + (.33) * (1 - top) # odtąd do środka tułów stoi w miejscu
        zero = (x < lim) | ((y < 4.52) & (arm < .5)) | (y > 5.62); fr = ~(one | zero) & (deg > 0); phi = np.where(one, 1., 0.)
        L = diags(deg) - A; i = np.where(fr)[0]; k = np.where(~fr)[0]; phi[i] = spsolve(L[i][:, i].tocsc(), -L[i][:, k] @ phi[k]); phi = np.clip(phi, 0, 1)
        for _ in range(3): phi = np.where(fr | (zero & (x > lim - .12) & (y < 5.7) & (y > 4.4)) | (one & (t < .62)), .5 * phi + .5 * (D @ (A @ phi)), phi)
        # reszta wag (tułów, obojczyk, szyja) rozciągnięta z sąsiadów na miejsca, gdzie dotąd było samo ramię
        base = W.copy(); base[:, [BI[b] for b in BONES if b[-1] == s and b[:2] in ("sh", "el", "tw", "hd") or b[:2] == "f" + s]] = 0; m = base.sum(1); w0 = m[:, None] * 1.0; B = base.copy()
        for _ in range(40): B = np.where(w0 > .3, B, D @ (A @ B)); w0 = np.where(w0 > .3, w0, D @ (A @ w0))
        B = B / np.maximum(B.sum(1, keepdims=True), 1e-9)
        reg = (phi > 1e-4) & (phi < 1 - 1e-4) | (zero & (arm > 0) & (x > 0)) | (one & (t < .62)); f = phi * 3
        low = W.copy(); low[:, [BI[b] for b in BONES if b != "sh" + s and not (b[-1] == s and b[:2] in ("el", "tw", "hd") or b[:2] == "f" + s)]] = 0; ls = low.sum(1, keepdims=True); low = np.where(ls > .02, low / np.maximum(ls, 1e-9), 0); low[(ls < .02)[:, 0], BI["sh" + s]] = 1
        N = np.zeros_like(W4); h = lambda c: np.clip(1 - np.abs(f - c), 0, 1)[:, None]; N[:, :len(BONES)] = B * h(0) + low * h(3); N[:, len(BONES) + si * 2] = h(1)[:, 0]; N[:, len(BONES) + si * 2 + 1] = h(2)[:, 0]; W4[reg] = N[reg]
    return W4 / np.maximum(W4.sum(1, keepdims=True), 1e-9)
if __name__ == "__main__":
    src, out = sys.argv[1:3]; V, VT, F, G = mh.obj(); d = np.load(src, allow_pickle=True); M = d["meta"][0]; fb = [f[0] for f, g in zip(F, G) if g == "body"]; T = np.array([t for q in fb for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))])
    M = dict(M); M["jp"] = dict(M["jp"]); M["jr"] = dict(M["jr"]); M["bones"] = BONES + HELP
    for s in "LR":
        M["jp"]["to" + s] = M["jp"]["an" + s] + np.array([.021 * (1 if s == "L" else -1), -.20, .44]); M["jr"]["to" + s] = np.eye(3)
        for k in "12": M["jp"]["s%s%s" % (k, s)] = M["jp"]["sh" + s]; M["jr"]["s%s%s" % (k, s)] = np.eye(3)
    W = weights(d["P"][1], d["W"], M, T); np.savez(out, P=d["P"], W=W, meta=np.array([M], dtype=object)); print("wagi", W.shape, "suma", W.sum(1).min().round(3), W.sum(1).max().round(3), "wpływów", int((W > .004).sum(1).max()))
