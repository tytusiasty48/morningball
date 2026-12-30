"""Prosty nadruk (30.12): symulacja tkaniny lekko rozciąga oczka siatki, więc pasy, numery i litery falowały.
Rozkłada współrzędne wykroju (uv) równo po ułożonej powierzchni: odwzorowanie harmoniczne z wagami cotangens, brzegi (szwy, dekolt, pachy, podłożenia) zostają.
Użycie: python prosty.py  (poprawia vendor/zawodnik.js w miejscu; wołane na końcu pack.py)."""
import base64, json, os, sys
import numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve

SC = {"koszulka": np.array([1 / 0.24, 2.32 / 0.575]), "spodenki": np.array([1.2 / 0.24, 1.95 / 0.40])}  # uv → stopy wykroju


def smooth(v, t, u0, mu):
    n = len(v); W = np.zeros(0); I = np.zeros(0, int); J = np.zeros(0, int); ar = np.zeros(n)
    for a, b, c in ((0, 1, 2), (1, 2, 0), (2, 0, 1)):  # kąt przy c naprzeciw krawędzi a–b
        A, B, C = v[t[:, a]], v[t[:, b]], v[t[:, c]]; p, q = A - C, B - C
        cr = np.linalg.norm(np.cross(p, q), axis=1); w = np.clip((p * q).sum(1) / np.maximum(cr, 1e-9), 0.05, 4) / 2
        I = np.r_[I, t[:, a], t[:, b]]; J = np.r_[J, t[:, b], t[:, a]]; W = np.r_[W, w, w]; np.add.at(ar, t[:, c], cr / 6)
    L = coo_matrix((W, (I, J)), shape=(n, n)).tocsr(); L = diags(np.asarray(L.sum(1)).ravel()) - L
    E = np.sort(np.r_[t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]], axis=1); e, cnt = np.unique(E, axis=0, return_counts=True); bd = np.zeros(n, bool); bd[e[cnt == 1].ravel()] = True
    M = L + diags(mu * ar); f = ~bd; out = u0.copy(); R = mu * ar[:, None] * u0
    for k in range(2): out[f, k] = spsolve(M[f][:, f].tocsc(), R[f, k] - M[f][:, bd] @ u0[bd, k])
    return out, bd


def strain(v, t, u):  # rozrzut skali odwzorowania (1 = równo)
    A, B = v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]; ex = A / np.linalg.norm(A, axis=1)[:, None]; nn = np.cross(A, B); nn /= np.linalg.norm(nn, axis=1)[:, None]; ey = np.cross(nn, ex)
    P = np.stack([np.stack([(A * ex).sum(1), (B * ex).sum(1)], 1), np.stack([(A * ey).sum(1), (B * ey).sum(1)], 1)], 1); U = np.stack([u[t[:, 1]] - u[t[:, 0]], u[t[:, 2]] - u[t[:, 0]]], 2)
    s = np.linalg.svd(U @ np.linalg.inv(P), compute_uv=False); return s


def run(path, mu=6.0):
    s = open(path, encoding="utf-8").read(); i = s.index("=", s.index("MB3D_ATH")) + 1; A = json.loads(s[i:].rstrip().rstrip(";"))
    for p in A["parts"]:
        if p["name"] not in SC: continue
        if p.get("pr"): print(p["name"], "już wyrównane"); continue
        d = lambda k, ty: np.frombuffer(base64.b64decode(p[k]), ty)
        v = d("v", "<i2").reshape(-1, 3) / 4096.0; uv = d("uv", "<u2").reshape(-1, 2) / 65535.0; t = d("t", "<u2").reshape(-1, 3).astype(int); sc = SC[p["name"]]
        u, bd = smooth(v, t, uv * sc, mu); a, b = strain(v, t, uv * sc), strain(v, t, u); mv = np.linalg.norm(u - uv * sc, axis=1)
        print("%s: skala (odchylenie) %.3f → %.3f, przesunięcie śr. %.3f, 99%% %.3f, najw. %.3f stopy, brzeg %d z %d" % (p["name"], a.std(), b.std(), mv.mean(), np.quantile(mv, .99), mv.max(), bd.sum(), len(v)))
        p["uv"] = base64.b64encode(np.clip(np.round(u / sc * 65535), 0, 65535).astype("<u2").tobytes()).decode(); p["pr"] = 1
    open(path, "w", encoding="utf-8").write(s[:i] + json.dumps(A, ensure_ascii=False, separators=(",", ":")) + (";" if s.rstrip().endswith(";") else "") + "\n")


if __name__ == "__main__":
    run(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "vendor", "zawodnik.js"), float(sys.argv[2]) if len(sys.argv) > 2 else 6.0)
