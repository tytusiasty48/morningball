"""Etap 3: but koszykarski własnego projektu, bez znaków firmowych. Lewy but w układzie kostki (x w bok, + na zewnątrz; y od parkietu; z do przodu),
prawy to odbicie. Części: cholewka, język, sznurówki, wyściółka kołnierza, podeszwa środkowa, spód. Do każdego punktu współrzędne do malowania
w cieniowaniu: u (od czubka 0 do pięty 1, bok zewnętrzny dodatni, wewnętrzny ujemny), v (od podeszwy 0 do górnej krawędzi 1)."""
import numpy as np
from scipy.interpolate import PchipInterpolator as PI
UP, TONG, LACE, LIN, MID, OUT = range(6)
ZK = [-.290, -.268, -.215, -.12, 0, .12, .25, .38, .50, .60, .70, .765, .805]
LAT = PI(ZK, [.020, .096, .138, .152, .150, .160, .184, .210, .220, .210, .176, .130, .026])
MED = PI(ZK, [.020, -.060, -.104, -.114, -.104, -.102, -.118, -.144, -.156, -.152, -.130, -.092, .026])
YT = PI([-.29, -.2, 0, .2, .4, .6, .72, .805], [.172, .156, .132, .118, .112, .116, .130, .158]) # górna krawędź podeszwy
YB = PI([-.29, -.25, -.2, 0, .5, .60, .70, .77, .805], [.040, .014, .002, 0, 0, .008, .030, .055, .078]) # spód: ścięta pięta, uniesiony czubek
def topline(t): # t 0…1 od czubka do pięty (jedna strona): punkt górnej krawędzi (|x| względem środka, y, z) i rodzaj
    K = np.array([[0, .208, .742], [0, .232, .690], [0, .258, .610], [0, .290, .515], [.034, .322, .430], [.044, .366, .345], [.054, .428, .272], [.066, .496, .208], [.086, .545, .158], [.120, .534, .078], [.136, .490, -.018], [.134, .474, -.100], [.114, .500, -.185], [.068, .548, -.238], [0, .568, -.256]])
    k = np.linspace(0, 1, len(K)); return np.array([PI(k, K[:, i])(t) for i in range(3)])
CX = .021 # środek stopy względem kostki
def outline(side, n): # punkty obrysu podeszwy od czubka do pięty, gęściej na łukach
    z = np.concatenate([.805 - .24 * (1 - np.cos(np.linspace(0, np.pi / 2, 7)))[:-1] ** 1.0, np.linspace(.565, -.16, 200)[1:-1], -.16 - .13 * np.sin(np.linspace(0, np.pi / 2, 60))]); x = LAT(z) if side > 0 else MED(z)
    s = np.r_[0, np.cumsum(np.hypot(np.diff(x), np.diff(z)))]; u = np.linspace(0, 1, n); u = u - .035 * np.sin(2 * np.pi * u) * .6; q = np.interp(u * s[-1], s, np.arange(len(s))); return np.interp(q, np.arange(len(s)), x), np.interp(q, np.arange(len(s)), z), u
def build(nu=17, nv=8):
    V, T, Z, UV = [], [], [], []
    def grid(P, zone, uv, flip): # P: (n, m, 3)
        b = sum(len(x) for x in V); n, m = P.shape[:2]; V.append(P.reshape(-1, 3)); Z.append(np.full(n * m, zone)); UV.append(uv.reshape(-1, 2))
        for i in range(n - 1):
            for j in range(m - 1): a, c = b + i * m + j, b + (i + 1) * m + j; q = [(a, c, a + 1), (a + 1, c, c + 1)]; T.extend([t[::-1] for t in q] if flip else q)
    vv = np.linspace(0, 1, nv); ring = {}
    for side in (1, -1):
        x, z, u = outline(side, nu); y = YT(z); tp = topline(np.clip((u - .012) / .988, 0, 1) ** 1.0); P = np.zeros((nu, nv, 3))
        for i in range(nu):
            k = float(np.clip((u[i] - .50) / .22, 0, 1)); k = k * k * (3 - 2 * k); B = np.array([x[i], y[i] - .012, z[i]]); E = np.array([CX + side * tp[0, i], tp[1, i], tp[2, i]]); inn = np.array([CX - x[i], 0, 0]); inn = inn / max(1e-6, np.linalg.norm(inn))
            for j, v in enumerate(vv):
                a = (1 - np.cos(v * np.pi / 2)) * (1 - k) + k * (v ** 1.7); h = np.sin(v * np.pi / 2) ** (.92) * (1 - k) + k * v ** .96
                p = B + (E - B) * [a, h, a]; out = np.array([x[i] - CX, 0, z[i] - (.35 if z[i] > .35 else -.05 if z[i] < -.05 else z[i])]); l = np.linalg.norm(out); out = out / l if l > 1e-6 else out; p = p + out * (.010 * np.sin(np.pi * min(1, v * 1.6)) - .012 * (1 - v) ** 3 * 0) # lekkie wypukłości nad podeszwą
                P[i, j] = p
        grid(P, UP, np.stack(np.broadcast_arrays((u * side)[:, None], vv[None]), -1), side < 0)
        ring[side] = P[:, -1].copy()
        # wyściółka: od krawędzi kołnierza zaokrągleniem do środka i w dół
        ks = [i for i in range(nu) if u[i] > .50]; L = np.zeros((len(ks), 4, 3))
        for q, i in enumerate(ks):
            e = P[i, -1]; c = np.array([CX, e[1], -.05]); d = c - e; d[1] = 0; d = d / max(1e-6, np.linalg.norm(d)); L[q] = [e, e + d * .012 + [0, .010, 0], e + d * .026 + [0, .002, 0], e + d * .034 - [0, .075, 0]]
        grid(L, LIN, np.stack(np.broadcast_arrays((u[ks] * side)[:, None], np.linspace(0, 1, 4)[None]), -1), side < 0)
    # język: pod sznurówkami, wystaje nad kołnierz i lekko odchyla się do przodu
    tz = np.array([.500, .42, .340, .264, .206, .164, .144, .126]); ty = np.array([.272, .308, .352, .412, .480, .552, .606, .600]); w = np.array([.030, .050, .062, .072, .082, .092, .090, .078]); P = np.zeros((len(tz), 7, 3))
    for i in range(len(tz)):
        for j, a in enumerate(np.linspace(-1, 1, 7)): P[i, j] = [CX + a * w[i], ty[i] + .012 - .020 * a * a, tz[i] - .010 * a * a]
    grid(P, TONG, np.stack(np.broadcast_arrays(np.linspace(-1, 1, 7)[None], np.linspace(0, 1, len(tz))[:, None]), -1), True)
    # sznurówki: poprzeczne odcinki między krawędziami, lekko skośne na zmianę
    for i, t in enumerate(np.linspace(.300, .545, 6)):
        a, c = topline(t), topline(t + (.018 if i % 2 else -.018)); A, C = np.array([CX + a[0] + .014, a[1] - .004, a[2]]), np.array([CX - c[0] - .014, c[1] - .004, c[2]]); n = 7; P = np.zeros((n, 5, 3)); s_ = topline(min(1, t + .03)) - topline(t - .03); tg = np.array([0, s_[1], s_[2]]); tg /= np.linalg.norm(tg); nr = np.array([0, -tg[2], tg[1]]); nr = nr if nr[1] > 0 else -nr
        for q, k in enumerate(np.linspace(0, 1, n)):
            m = A + (C - A) * k + nr * (.030 * np.sin(np.pi * k) ** .6 - .002)
            for j, f in enumerate(np.linspace(0, np.pi, 5)): P[q, j] = m + tg * np.cos(f) * .0145 + nr * np.sin(f) * .011
        grid(P, LACE, np.stack(np.broadcast_arrays(np.linspace(-1, 1, n)[:, None], np.linspace(0, 1, 5)[None]), -1), True)
    # podeszwa: pierścień wokół obrysu, od góry ku dołowi; profil z wypukłą pianką i cofniętym spodem
    prof = [(-.014, 1.10), (.004, 1.10), (.013, .86), (.017, .56), (.010, .27), (.016, .20), (.013, .03), (-.006, .0)]
    for side in (1, -1):
        x, z, u = outline(side, nu); n = nu; tx, tz_ = np.gradient(x), np.gradient(z); nx, nz = -tz_ * side, tx * side; l = np.hypot(nx, nz); nx, nz = nx / l, nz / l
        nx[0], nz[0], nx[-1], nz[-1] = 0, 1, 0, -1; P = np.zeros((n, len(prof), 3))
        for i in range(n):
            fl = 1 + .9 * np.exp(-((z[i] + .2) / .09) ** 2) # szersza podstawa pięty
            for j, (o, h) in enumerate(prof): yb, yt = YB(z[i]), YT(z[i]); P[i, j] = [x[i] + nx[i] * o * (fl if o > 0 else 1), yb + (yt - yb) * h, z[i] + nz[i] * o * (fl if o > 0 else 1)]
        grid(P, MID, np.stack(np.broadcast_arrays((u * side)[:, None], np.array([h for _, h in prof])[None]), -1), side > 0); ring["b%d" % side] = P[:, -1].copy()
    A, C = ring["b1"], ring["b-1"]; P = np.stack([A, A * .5 + C * .5 + [0, .001, 0], C], 1); grid(P, OUT, np.stack(np.broadcast_arrays(np.linspace(0, 1, len(A))[:, None], np.array([-1., 0, 1])[None]), -1), False)
    return np.vstack(V), np.array(T), np.concatenate(Z), np.vstack(UV)
if __name__ == "__main__": # podgląd: python shoe.py wynik.jpg
    import sys; sys.path[:0] = ["/home/claude/tools/bl"]; import clay
    V, T, Z, UV = build(); print("wierzchołki", len(V), "trójkąty", len(T), "wymiary", V.min(0).round(3), V.max(0).round(3)); col = {UP: (.75, .75, .73), TONG: (.6, .6, .62), LACE: (.12, .12, .13), LIN: (.25, .25, .27), MID: (.92, .92, .9), OUT: (.35, .12, .10)}; ps = []; clay.reset()
    for k, c in col.items(): clay.mesh("c%d" % k, V, T[(Z[T] == k).all(1)], c, .6)
    clay.light()
    for i, (a, e) in enumerate(((100, 8), (35, 22), (-80, 8), (160, 20), (20, 65), (90, -35))): p = "/tmp/m2/shoe_%d.png" % i; clay.shot(p, a, w=420, h=330, dist=4.2, y=.24, lens=95, el=e); ps.append(p)
    clay.sheet(ps[:3], "/tmp/m2/_a.jpg"); clay.sheet(ps[3:], "/tmp/m2/_b.jpg"); from PIL import Image; a, b = Image.open("/tmp/m2/_a.jpg"), Image.open("/tmp/m2/_b.jpg"); s = Image.new("RGB", (a.width, a.height * 2)); s.paste(a, (0, 0)); s.paste(b, (0, a.height)); s.save(sys.argv[1], quality=90)
