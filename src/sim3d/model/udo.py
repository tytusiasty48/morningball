"""Kształt uda w pozie wiązania dla cloth.js (funkcja thigh): przekrój prostopadły do kości udowej jest prawie okrągły, więc wystarczą cztery
wielomiany trzeciego stopnia (środek i promień w bok oraz do przodu) i mnożnik zależny od budowy ciała. Dzięki temu nogawka zostaje na zewnątrz
uda także między pozami z symulacji. Uruchomienie: python udo.py body4.npz   (wypisuje liczby wpisane w cloth.js)"""
import sys, numpy as np, mh
from garment2 import BI
d = np.load(sys.argv[1], allow_pickle=True); P3, W, M = d["P"], d["W"], d["meta"][0]; jp = M["jp"]
H, K = np.array(jp["hpL"]), np.array(jp["knL"]); L = np.linalg.norm(K - H); a = (K - H) / L; e1 = np.array([1., 0, 0]); e1 -= a * (e1 @ a); e1 /= np.linalg.norm(e1); e2 = np.cross(a, e1)
V0, VT, F, G = mh.obj(); G = np.array(G); body = np.unique(np.concatenate([np.ravel(f[0]) for f, g in zip(F, G) if g == "body"]).astype(int))
sel = np.zeros(len(W), bool); sel[body] = True; sel &= (W[:, BI["hpL"]] + W[:, BI["knL"]] > .8) & (P3[1][:, 0] > 0)
def slices(P): # t: 0 biodro … 1 kolano; środek i promień przekroju w bok (e1) i do przodu (e2)
    q = P - H; t = q @ a / L; u, v = q @ e1, q @ e2; o = []
    for t0 in np.arange(.28, 1.13, .06):
        s = sel & (np.abs(t - t0) < .05)
        if s.sum() >= 10: x0, x1, z0, z1 = u[s].min(), u[s].max(), v[s].min(), v[s].max(); o.append((t0, (x0 + x1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (z1 - z0) / 2))
    return np.array(o).T
S = [slices(P) for P in P3]; fit = [np.polyfit(S[1][0], S[1][i], 3)[::-1] for i in (1, 2, 3, 4)]; ev = lambda c, t: sum(x * t ** i for i, x in enumerate(c))
print("biodro", H.round(4), "oś / długość", (a / L).round(4), "e1", e1.round(4), "e2", e2.round(4))
for n, c in zip(("środek w bok", "środek do przodu", "promień w bok", "promień do przodu"), fit): print("%-18s" % n, c.round(4))
for k, n in enumerate(("smukły", "atletyczny", "masywny")): print(n, "promienie względem atletycznego: %.3f w bok, %.3f do przodu" % tuple(np.mean(S[k][i] / ev(fit[i - 1], S[k][0])) for i in (3, 4)))
