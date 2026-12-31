"""Nagrania ruchu CMU (BVH) → klipy dla szkieletu zawodnika z athlete.js (etap 3, 26.12).

Przeniesienie po kierunkach kości (niezależne od pozy spoczynkowej nagrania):
miednica i klatka z linii bioder/barków i kręgosłupa, ramię i udo z kierunku kości i płaszczyzny zgięcia,
łokieć i kolano jako zawias (oś X), stopa jako pochylenie. Ruch poziomy miednicy i ogólny kierunek nagrania
są usuwane (kierunek i drogę daje plan akcji), zostaje kołysanie, wysokość i obroty bioder.
Wynik: gra-src/silnik/clips.json (int16 base64, 30 kl./s). Źródło: mocap.cs.cmu.edu (konwersja BVH: cgspeed / Bruce Hahne),
bez ograniczeń użycia. Uruchom: python3 gra-src/silnik/mocap/clips.py /ścieżka/do/cmu-mocap/data"""
import base64
import json
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bvh  # noqa: E402

FPS = 30
OUT = os.environ.get("CLIPS_OUT") or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "clips.json")
BONES = ["pelvis", "spine", "neck", "head", "shL", "elL", "shR", "elR", "hpL", "knL", "anL", "hpR", "knR", "anR"]
# nazwa: (plik, początek s, koniec s, pętla, opis)
CLIPS = {
    "dribble": ("006/06_02", 2.30, 4.40, True, "kozioł w marszu do przodu"),
    "cross": ("006/06_13", 6.30, 9.00, True, "nisko, szybko, zmiany ręki (crossover)"),
    "jumpShot": ("124/124_05", 2.10, 4.40, False, "rzut z wyskoku"),
    "layup": ("124/124_06", 1.90, 4.40, False, "lay-up"),
    "slide": ("102/102_27", 0.083, 1.217, True, "krok obronny w bok"),
    "pass": ("015/15_12", 18.5, 19.65, False, "podanie oburącz sprzed klatki"),
}


# chód (30.12): cykl kroku zszyty z półcykli „środek podparcia lewej → środek podparcia prawej” i ich lustrzanych odbić, więc pętla nie ma szwu
# (wcześniej bieg co 0,73 s przeskakiwał o 1 stopę miednicą i o 70° nogą). Faza 0 = środek podparcia lewej stopy, 0,5 = prawej, w obu klipach tak samo.
# nazwa: (plik, [(czas początku półcyklu, czas końca, która stopa podpiera na początku)], (a, b): przejście w lustrzany początek, opis)
GAITS = {
    "walk": ("007/07_01", [(0.305, 0.870, "R"), (0.870, 1.382, "L"), (1.382, 1.950, "R"), (1.950, 2.440, "L")], (0.55, 1.0), "marsz"),
    "jog": ("009/09_02", [(0.385, 0.765, "R")], (0.55, 1.0), "trucht"),
    "run": ("102/102_10", [(0.510, 0.883, "R")], (0.50, 0.82), "bieg bez piłki"),
}
# zwody w biegu (30.12, gra): prawdziwe zagrania ofensywne z nagrań CMU 102 (koszykówka). Zostaje obrót całego ciała względem kierunku biegu (y),
# szybkość (v) i skręt toru (d), bo tor daje plan gry, a z nagrania są tułów, nogi i ręce. Strona ruchu z nagrania, druga strona to lustro.
# nazwa: (plik, początek s, koniec s, opis)
MOVES = {
    "goL": ("102/102_14", 0.02, 1.52, "zmiana kierunku w lewo, piłka z prawej ręki do lewej"),
    "goR": ("102/102_13", 0.02, 1.20, "zmiana kierunku w prawo, piłka z lewej ręki do prawej"),
    "spinL": ("102/102_12", 0.03, 1.36, "obrót przez plecy w lewo"),
}
GFPS = 60  # chód zapisany gęściej (nogi w sprincie obracają się o 30° na klatkę przy 30 kl./s)


# ile pochylenia tułowia do przodu zdjąć (0–1): nagrania CMU mają bardzo niską postawę (klatka ~50–60° od pionu),
# zawodnicy NBA w obronie i przy kozłowaniu stoją prościej; biodra, nogi i ręce zostają z nagrania (kierunki kości w świecie)
UPRIGHT = {"slide": 0.42, "cross": 0.36}
# głowa wyżej (część pochylenia szyi i głowy do przodu): w studiu CMU patrzą w podłogę, w NBA kozłuje się z głową w górze
HEADUP = {"dribble": 0.5, "cross": 0.55, "walk": 0.4}


def nrm(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def basis(x, y):
    """Macierze obrotu z osi X (lewo) i przybliżonej Y (góra): Z = X × Y (przód), Y = Z × X."""
    x = nrm(x); z = nrm(np.cross(x, y)); y = np.cross(z, x)
    return np.stack([x, y, z], axis=-1)  # kolumny = osie


def quat(M):
    """(N,3,3) → (N,4) kwaterniony [x,y,z,w] z ciągłym znakiem."""
    N = M.shape[0]
    q = np.zeros((N, 4))
    for i in range(N):
        m = M[i]; tr = m[0, 0] + m[1, 1] + m[2, 2]
        if tr > 0:
            s = np.sqrt(tr + 1.0) * 2; q[i] = [(m[2, 1] - m[1, 2]) / s, (m[0, 2] - m[2, 0]) / s, (m[1, 0] - m[0, 1]) / s, 0.25 * s]
        elif m[0, 0] > m[1, 1] and m[0, 0] > m[2, 2]:
            s = np.sqrt(1.0 + m[0, 0] - m[1, 1] - m[2, 2]) * 2; q[i] = [0.25 * s, (m[0, 1] + m[1, 0]) / s, (m[0, 2] + m[2, 0]) / s, (m[2, 1] - m[1, 2]) / s]
        elif m[1, 1] > m[2, 2]:
            s = np.sqrt(1.0 + m[1, 1] - m[0, 0] - m[2, 2]) * 2; q[i] = [(m[0, 1] + m[1, 0]) / s, 0.25 * s, (m[1, 2] + m[2, 1]) / s, (m[0, 2] - m[2, 0]) / s]
        else:
            s = np.sqrt(1.0 + m[2, 2] - m[0, 0] - m[1, 1]) * 2; q[i] = [(m[0, 2] + m[2, 0]) / s, (m[1, 2] + m[2, 1]) / s, 0.25 * s, (m[1, 0] - m[0, 1]) / s]
        if i and np.dot(q[i], q[i - 1]) < 0:
            q[i] = -q[i]
    return q


def rx(a):
    c, s = np.cos(a), np.sin(a); N = len(a)
    R = np.zeros((N, 3, 3)); R[:, 0, 0] = 1; R[:, 1, 1] = c; R[:, 1, 2] = -s; R[:, 2, 1] = s; R[:, 2, 2] = c
    return R


def ry(a):
    c, s = np.cos(a), np.sin(a); N = len(a)
    R = np.zeros((N, 3, 3)); R[:, 1, 1] = 1; R[:, 0, 0] = c; R[:, 0, 2] = s; R[:, 2, 0] = -s; R[:, 2, 2] = c
    return R


def rmin(a, b):
    """Najmniejszy obrót przenoszący wektory a → b (N,3)."""
    a = nrm(a); b = nrm(b); v = np.cross(a, b); c = np.sum(a * b, -1)
    N = len(a); R = np.zeros((N, 3, 3))
    for i in range(N):
        vx = np.array([[0, -v[i, 2], v[i, 1]], [v[i, 2], 0, -v[i, 0]], [-v[i, 1], v[i, 0], 0]])
        R[i] = np.eye(3) + vx + vx @ vx * (1 / (1 + c[i] + 1e-9))
    return R


def limb(Mparent, a, b, c, hinge_sign, fallback):
    """Ramię/udo: oś kości −Y wzdłuż a→b, płaszczyzna zgięcia przez c. hinge_sign +1: zgięcie do przodu (łokieć), −1: do tyłu (kolano)."""
    du = nrm(b - a); df = nrm(c - b)
    perp = df - np.sum(df * du, -1, keepdims=True) * du
    ok = np.linalg.norm(perp, axis=-1) > 0.12
    fb = fallback - np.sum(fallback * du, -1, keepdims=True) * du
    Z = nrm(np.where(ok[:, None], perp * hinge_sign, fb))
    Y = -du; X = np.cross(Y, Z)
    Mw = np.stack([X, Y, Z], axis=-1)
    loc = np.einsum("nji,njk->nik", Mparent, Mw)  # Mparent^T · Mw
    th = np.arccos(np.clip(np.sum(du * df, -1), -1, 1))
    return Mw, loc, th


def build(path, t0, t1, loop, up=0.0, hu=0.0, fps=None, straight=False, win=0.6, info=None):
    """straight: stały kierunek (droga miednicy), bez usuwania drogi — do cykli chodu; win: wygładzenie kierunku i drogi (s); info: słownik na kierunek i drogę"""
    FPS = fps or globals()["FPS"]
    J, data, ft = bvh.parse(path)
    P, _ = bvh.fk(J, data)
    sc = 3.3 / P["Hips"][0, 1]  # wysokość miednicy w pozie T → 3,3 stopy (jak w athlete.js)
    pad = 0 if straight or not loop else int(min(0.6, t0 - 5 * ft) * FPS) if t0 > 5 * ft else 0; pad2 = 0 if straight or not loop else int(max(0, min(0.6, (len(data) - 1) * ft - t1)) * FPS)  # zapas, żeby wygładzona droga nie uciekała na końcach klipu
    n0 = len(np.arange(t0, t1, 1 / FPS)); idx = np.clip(np.round((t0 + np.arange(-pad, n0 + pad2) / FPS) / ft).astype(int), 0, len(data) - 1)
    G = {k: v[idx] * sc for k, v in P.items()}
    T0 = {k: v[0:1] * sc for k, v in P.items()}  # poza T (pierwsza klatka) do kalibracji stopy
    N = len(idx)
    # miednica i klatka
    Mp = basis(G["LeftUpLeg"] - G["RightUpLeg"], G["Spine"] - G["Hips"])
    Mc = basis(G["LeftArm"] - G["RightArm"], G["Neck"] - G["Spine"])
    # kierunek nagrania (przód miednicy na podłodze), wygładzony; wszystko obracamy, żeby średnio patrzył w +Z
    fz = Mp[:, :, 2].copy(); fz[:, 1] = 0; h = np.arctan2(fz[:, 0], fz[:, 2]); h = np.unwrap(h)
    k = max(1, int(win * FPS)); ker = np.ones(k) / k
    hs = np.convolve(np.pad(h, (k, k), mode="edge"), ker, mode="same")[k:-k]
    if straight:
        d = G["Hips"][-1] - G["Hips"][0]; hs = np.full(N, np.arctan2(d[0], d[2]))
    Rh = ry(-hs)
    rot = lambda M: np.einsum("nij,njk->nik", Rh, M)
    for kk in G:
        G[kk] = np.einsum("nij,nj->ni", Rh, G[kk])
    Mp, Mc = rot(Mp), rot(Mc)
    if up:  # prostsza postawa: miednica i klatka obrócone wokół osi X o część pochylenia do przodu (osobno w każdej klatce)
        Mp, Mc = (np.einsum("nij,njk->nik", rx(-up * np.arctan2(M[:, 2, 1], M[:, 1, 1])), M) for M in (Mp, Mc))
    # droga: miednica minus wygładzona droga (zostaje kołysanie); wysokość bez zmian
    hip = G["Hips"]
    sm = np.stack([np.convolve(np.pad(hip[:, i], (k, k), mode="edge"), ker, mode="same")[k:-k] for i in range(3)], -1)
    off = hip - sm; off[:, 1] = hip[:, 1]
    speed = float(np.mean(np.linalg.norm(np.diff(sm[:, [0, 2]], axis=0), axis=1)) * FPS)
    if info is not None: info["hs"] = hs
    if straight: off = hip.copy()
    Q = {}
    Q["pelvis"] = Mp
    Q["spine"] = np.einsum("nji,njk->nik", Mp, Mc)
    Mn = np.einsum("nij,njk->nik", rmin(Mc[:, :, 1], G["Head"] - G["Neck"]), Mc)
    Q["neck"] = np.einsum("nji,njk->nik", Mc, Mn)
    Mh = np.einsum("nij,njk->nik", rmin(Mn[:, :, 1], G["Head_End"] - G["Head"]), Mn)
    if hu:  # podniesiona głowa: szyja o 60% poprawki, głowa o całą (pochylenie wokół osi X w każdej klatce)
        pitch = lambda M: np.arctan2(M[:, 2, 1], M[:, 1, 1])
        Mn2 = np.einsum("nij,njk->nik", rx(-0.6 * hu * pitch(Mn)), Mn)
        Mh = np.einsum("nij,njk->nik", rx(-hu * pitch(Mh)), Mh)
        Mn = Mn2; Q["neck"] = np.einsum("nji,njk->nik", Mc, Mn)
    Q["head"] = np.einsum("nji,njk->nik", Mn, Mh)
    for s, S in (("L", "Left"), ("R", "Right")):
        Mua, Q["sh" + s], th = limb(Mc, G[S + "Arm"], G[S + "ForeArm"], G[S + "Hand"], 1, Mc[:, :, 2])
        Q["el" + s] = rx(-th)
        Mth, Q["hp" + s], kt = limb(Mp, G[S + "UpLeg"], G[S + "Leg"], G[S + "Foot"], -1, Mp[:, :, 2])
        Q["kn" + s] = rx(kt)
        Msh = np.einsum("nij,njk->nik", Mth, rx(kt))
        f = np.einsum("nji,nj->ni", Msh, nrm(G[S + "ToeBase"] - G[S + "Foot"]))
        f0 = nrm(T0[S + "ToeBase"] - T0[S + "Foot"])[0]
        phi = np.arctan2(-f[:, 1], f[:, 2]) - np.arctan2(-f0[1], f0[2])
        Q["an" + s] = rx(phi)
    quats = np.concatenate([quat(Q[b]) for b in BONES], axis=1)  # (N, 14*4)
    qx, ox = quats, off
    if pad or pad2: quats, off, N = quats[pad:pad + n0].copy(), off[pad:pad + n0].copy(), n0; G = {k: v[pad:pad + n0] for k, v in G.items()}
    if loop:  # szew pętli bez skoku: ostatnie 0,25 s przechodzi w klatki sprzed początku klipu (albo początek wychodzi z klatek po jego końcu)
        m = int(0.25 * FPS); back = pad >= m; m = m if back else min(m, pad2)
        def mixq(qa, qb, w):
            r = np.zeros_like(qa)
            for j in range(0, len(qa), 4):
                q0, q1 = qa[j:j + 4], qb[j:j + 4]; q = q0 * (1 - w) + (q1 if np.dot(q0, q1) >= 0 else -q1) * w; r[j:j + 4] = q / np.linalg.norm(q)
            return r
        for i in range(m):
            w = (i + 1) / (m + 1); w = w * w * (3 - 2 * w)
            if back: k = N - m + i; quats[k] = mixq(quats[k], qx[pad - m + i], w); off[k] = off[k] * (1 - w) + ox[pad - m + i] * w
            else: quats[i] = mixq(qx[pad + N + i], quats[i], w); off[i] = ox[pad + N + i] * (1 - w) + off[i] * w
    return off, quats, speed, {k: v for k, v in G.items() if k in ("LeftHand", "RightHand", "Hips")}


def move(path, t0, t1):
    """zwód w biegu: pozy względem wygładzonego kierunku bioder, do tego obrót bioder względem kierunku biegu (y, rad), szybkość (v) i skręt toru (d, rad)"""
    info = {}; J, data, ft = bvh.parse(path); off, q, _, G = build(path, t0, t1, False, 0.0, 0.35, GFPS, False, 0.14, info); n = len(q)
    P, _ = bvh.fk(J, data); H = P["Hips"] * (3.3 / P["Hips"][0, 1]); F = 1 / ft; k = int(0.16 * F); ker = np.ones(k) / k
    s = np.stack([np.convolve(np.pad(H[:, i], (k, k), mode="reflect", reflect_type="odd"), ker, mode="same")[k:-k] for i in (0, 2)], -1); v = np.gradient(s, axis=0) * F
    i = np.clip(np.round((t0 + np.arange(n) / GFPS) * F).astype(int), 2, len(H) - 3); vd = np.unwrap(np.arctan2(v[:, 0], v[:, 1]))[i]; y = info["hs"][:n] - vd; y -= 2 * np.pi * np.round(y[0] / (2 * np.pi))
    return off, q, y, np.hypot(*v[i].T), vd - vd[:6].mean(), G


MIR = [0, 1, 2, 3, 6, 7, 4, 5, 11, 12, 13, 8, 9, 10]
LEG = {"hpL": ("pelvis", [.33, -.06, 0]), "knL": ("hpL", [0, -1.55, 0]), "anL": ("knL", [0, -1.43, 0]), "hpR": ("pelvis", [-.33, -.06, 0]), "knR": ("hpR", [0, -1.55, 0]), "anR": ("knR", [0, -1.43, 0])}


def rotv(q, v):
    u, w = q[..., :3], q[..., 3:]; v = np.broadcast_to(np.array(v, float), u.shape)
    return v + 2 * np.cross(u, np.cross(u, v) + w * v)


def qmul(a, b):
    ax, ay, az, aw = np.moveaxis(a, -1, 0); bx, by, bz, bw = np.moveaxis(b, -1, 0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz], -1)


def feet(q, p):
    """(N,14,4), (N,3) → punkty podeszwy na szkielecie zawodnika: (N, stopa L/P, podbicie/pięta, 3)"""
    Q, P = {"pelvis": q[:, 0]}, {"pelvis": p}
    for b, (a, o) in LEG.items(): P[b] = P[a] + rotv(Q[a], o); Q[b] = qmul(Q[a], q[:, BONES.index(b)])
    return np.stack([np.stack([P["an" + s] + rotv(Q["an" + s], v) for v in ([.02, -.282, .47], [.02, -.282, -.22])], 1) for s in "LR"], 1)


def mirq(q): r = q[:, MIR].copy(); r[..., 1:3] *= -1; return r


def cycle(path, halves, ab, hu=0.0):
    """półcykle → pełny, symetryczny cykl bez szwu; zwraca (kołysanie miednicy, kwaterniony, szybkość stopy podporowej, długość s)"""
    J, d, ft = bvh.parse(path); F = round(1 / ft); hip, q, _, _ = build(path, 0, len(d) * ft, False, 0.0, hu, F, True); q = q.reshape(len(q), 14, 4)
    n = int(round(np.mean([b - a for a, b, _ in halves]) * GFPS)); T = 2 * n / GFPS; u = np.arange(n) / n; W = np.clip((ab[1] - u) / (ab[1] - ab[0]), 0, 1); W = W * W * (3 - 2 * W); Hq, Hp = np.zeros((n, 14, 4)), np.zeros((n, 3))
    lo, hi = halves[0][0] - 0.06, min(halves[-1][1], len(d) * ft - 2 * ft); i = np.arange(int(lo * F), int(hi * F)); fit = np.polyfit(i / F, hip[i], 1)  # droga: prosta (szybkość, dryf w bok, dryf wysokości)
    if len(halves) == 1: fit[0, 1] = 0; fit[1, 1] = 0
    else: fit[1, 1] -= hip[i, 1].mean() - (hip[i, 1] - fit[0, 1] * i / F).mean(); fit[1, 1] = 0
    ref = None
    for a, b, s in halves:
        def at(uu):
            t = a + uu * (b - a); f = np.clip(t * F, 5, len(q) - 1.001); k = f.astype(int); w = (f - k)[:, None]; q0, q1 = q[k], q[k + 1]; q1 = np.where((q0 * q1).sum(-1, keepdims=True) < 0, -q1, q1); r = q0 * (1 - w[..., None]) + q1 * w[..., None]
            p = hip[k] * (1 - w) + hip[k + 1] * w - (fit[0] * t[:, None] + fit[1]); return r / np.linalg.norm(r, axis=-1, keepdims=True), p
        q0, p0 = at(u); q1, p1 = at(u - 1); q1 = mirq(q1); p1 = p1 * [-1, 1, 1]
        if s == "R": q0, q1 = mirq(q0), mirq(q1); p0, p1 = p0 * [-1, 1, 1], p1 * [-1, 1, 1]
        q1 = np.where((q0 * q1).sum(-1, keepdims=True) < 0, -q1, q1); m = q0 * W[:, None, None] + q1 * (1 - W)[:, None, None]; m /= np.linalg.norm(m, axis=-1, keepdims=True); ref = m if ref is None else ref
        Hq += np.where((m * ref).sum(-1, keepdims=True) < 0, -m, m) / len(halves); Hp += (p0 * W[:, None] + p1 * (1 - W)[:, None]) / len(halves)
    Hq /= np.linalg.norm(Hq, axis=-1, keepdims=True); Q, P = np.concatenate([Hq, mirq(Hq)]), np.concatenate([Hp, Hp * [-1, 1, 1]])
    for k in range(1, len(Q)): Q[k] = np.where((Q[k] * Q[k - 1]).sum(-1, keepdims=True) < 0, -Q[k], Q[k])
    O = feet(Q, P); P[:, 1] += 0.0 - np.percentile(O[..., 1].min((1, 2)), 10); O = feet(Q, P); v = []  # podparcie na wysokości parkietu
    for k in range(len(Q)):
        for L in (0, 1):
            j = O[k, L, :, 1].argmin()
            if O[k, L, j, 1] < 0.06: v.append(-(O[(k + 1) % len(Q), L, j, 2] - O[k - 1, L, j, 2]) * GFPS / 2)
    return P, Q.reshape(len(Q), -1), float(np.median(v)), T


def drib_events(G):
    """Kozioł: [czas złapania, ręka (0 lewa, 1 prawa), czas wypuszczenia] — złapanie to szczyt dłoni, po którym dłoń
    schodzi ≥ 0,25 stopy (pchnięcie piłki), wypuszczenie to dołek po nim. Działa też przy zmianach ręki (crossover)."""
    evs = []
    for h, key in ((0, "LeftHand"), (1, "RightHand")):
        y = G[key][:, 1].copy()
        y = np.convolve(np.pad(y, (1, 1), mode="edge"), np.ones(3) / 3, mode="same")[1:-1]
        n = len(y)
        for i in range(1, n - 1):
            if y[i] >= y[i - 1] and y[i] >= y[i + 1] and y[i] == y[max(0, i - 5):i + 6].max():
                j1 = min(n, i + 12)
                k = i + int(np.argmin(y[i:j1]))
                if y[i] - y[k] >= 0.25 and k > i:
                    evs.append([i, h, k, float(y[i] - y[k])])
    evs.sort()
    out = []
    for e in evs:  # dwa złapania bliżej niż 0,2 s: zostaje silniejsze pchnięcie
        if out and e[0] - out[-1][0] < 6:
            if e[3] > out[-1][3]:
                out[-1] = e
            continue
        out.append(e)
    return [[round(a / FPS, 3), h, round(k / FPS, 3)] for a, h, k, _ in out]


def enc(a, scale):
    return base64.b64encode(np.clip(np.round(a * scale), -32767, 32767).astype("<i2").tobytes()).decode()


def main(root):
    out = {"fps": FPS, "bones": BONES, "src": "CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH: cgspeed", "clips": {}}
    for name, (f, halves, ab, desc) in GAITS.items():
        off, q, speed, T = cycle(os.path.join(root, f + ".bvh"), halves, ab, HEADUP.get(name, 0.0))
        out["clips"][name] = {"n": len(q), "loop": True, "fps": GFPS, "speed": round(speed, 2), "ev": {}, "desc": desc, "file": f, "p": enc(off, 1000), "q": enc(q, 32767)}
        print("%-10s %3d kl. %.2fs  stopa podporowa %.1f ft/s, krok %.1f ft" % (name, len(q), T, speed, speed * T / 2))
    for name, (f, t0, t1, loop, desc) in CLIPS.items():
        off, q, speed, G = build(os.path.join(root, f + ".bvh"), t0, t1, loop, UPRIGHT.get(name, 0.0), HEADUP.get(name, 0.0))
        ev = {}
        if name in ("dribble", "cross"):
            ev["drib"] = drib_events(G)
        if name == "pass":  # wypuszczenie = dłonie najdalej przed barkami (ciało ustawione przodem do +Z)
            fw = (G["LeftHand"][:, 2] + G["RightHand"][:, 2]) / 2 - G["Hips"][:, 2]; ev["release"] = round(float(np.argmax(fw)) / FPS, 3)
        if name in ("jumpShot", "layup"):
            hh = np.maximum(G["LeftHand"][:, 1], G["RightHand"][:, 1]); ev["release"] = round(float(np.argmax(hh)) / FPS, 3)
            hy = G["Hips"][:, 1]; ev["peak"] = round(float(np.argmax(hy)) / FPS, 3)
            lo = np.argmin(hy[: int(np.argmax(hy))]) if np.argmax(hy) > 0 else 0; ev["dip"] = round(float(lo) / FPS, 3)
        out["clips"][name] = {"n": len(q), "loop": loop, "speed": round(speed, 2), "ev": ev, "desc": desc, "file": f,
                              "p": enc(off, 1000), "q": enc(q, 32767)}
        print("%-10s %3d kl. %.2fs  prędkość %.1f ft/s  %s" % (name, len(q), len(q) / FPS, speed, ev))
    for name, (f, t0, t1, desc) in MOVES.items():
        off, q, y, v, d, G = move(os.path.join(root, f + ".bvh"), t0, t1); r3 = lambda a: [round(float(x), 3) for x in a[::3]]
        out["clips"][name] = {"n": len(q), "loop": False, "fps": GFPS, "speed": round(float(v.mean()), 2), "ev": {}, "mv": {"y": r3(y), "v": r3(v), "d": r3(d)}, "desc": desc, "file": f, "p": enc(off, 1000), "q": enc(q, 32767)}
        print("%-10s %3d kl. %.2fs  %.1f–%.1f ft/s  obrót %.0f…%.0f°  skręt %.0f…%.0f°" % (name, len(q), len(q) / GFPS, v.min(), v.max(), np.degrees(y[0]), np.degrees(y[-1]), np.degrees(d.min()), np.degrees(d.max())))
    json.dump(out, open(OUT, "w"), separators=(",", ":"))
    print("zapisano", OUT, os.path.getsize(OUT), "B")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "/tmp/cmumo/data")
