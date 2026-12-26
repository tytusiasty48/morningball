"""Nagrania ruchu CMU (BVH) → klipy dla szkieletu zawodnika z athlete.js (etap 3, 26.12).

Przeniesienie po kierunkach kości (niezależne od pozy spoczynkowej nagrania):
miednica i klatka z linii bioder/barków i kręgosłupa, ramię i udo z kierunku kości i płaszczyzny zgięcia,
łokieć i kolano jako zawias (oś X), stopa jako pochylenie. Ruch poziomy miednicy i ogólny kierunek nagrania
są usuwane (kierunek i drogę daje plan akcji), zostaje kołysanie, wysokość i obroty bioder.
Wynik: src/sim3d/clips.json (int16 base64, 30 kl./s). Źródło: mocap.cs.cmu.edu (konwersja BVH: cgspeed / Bruce Hahne),
bez ograniczeń użycia. Uruchom: python3 src/sim3d/mocap/clips.py /ścieżka/do/cmu-mocap/data"""
import base64
import json
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bvh  # noqa: E402

FPS = 30
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "clips.json")
BONES = ["pelvis", "spine", "neck", "head", "shL", "elL", "shR", "elR", "hpL", "knL", "anL", "hpR", "knR", "anR"]
# nazwa: (plik, początek s, koniec s, pętla, opis)
CLIPS = {
    "dribble": ("006/06_02", 2.30, 4.40, True, "kozioł w marszu do przodu"),
    "cross": ("006/06_13", 6.30, 9.00, True, "nisko, szybko, zmiany ręki (crossover)"),
    "walk": ("006/06_01", 1.00, 3.20, True, "marsz"),
    "run": ("102/102_10", 0.05, 0.78, True, "bieg bez piłki"),
    "jumpShot": ("124/124_05", 2.10, 4.40, False, "rzut z wyskoku"),
    "layup": ("124/124_06", 1.90, 4.40, False, "lay-up"),
    "slide": ("102/102_27", 0.15, 1.30, True, "krok obronny w bok"),
    "spin": ("102/102_11", 0.0, 1.45, False, "piruet z piłką"),
    "pass": ("015/15_12", 18.5, 19.65, False, "podanie oburącz sprzed klatki"),
}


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


def build(path, t0, t1, loop, up=0.0, hu=0.0):
    J, data, ft = bvh.parse(path)
    P, _ = bvh.fk(J, data)
    sc = 3.3 / P["Hips"][0, 1]  # wysokość miednicy w pozie T → 3,3 stopy (jak w athlete.js)
    idx = np.clip(np.round(np.arange(t0, t1, 1 / FPS) / ft).astype(int), 0, len(data) - 1)
    G = {k: v[idx] * sc for k, v in P.items()}
    T0 = {k: v[0:1] * sc for k, v in P.items()}  # poza T (pierwsza klatka) do kalibracji stopy
    N = len(idx)
    # miednica i klatka
    Mp = basis(G["LeftUpLeg"] - G["RightUpLeg"], G["Spine"] - G["Hips"])
    Mc = basis(G["LeftArm"] - G["RightArm"], G["Neck"] - G["Spine"])
    # kierunek nagrania (przód miednicy na podłodze), wygładzony; wszystko obracamy, żeby średnio patrzył w +Z
    fz = Mp[:, :, 2].copy(); fz[:, 1] = 0; h = np.arctan2(fz[:, 0], fz[:, 2]); h = np.unwrap(h)
    k = max(1, int(0.6 * FPS)); ker = np.ones(k) / k
    hs = np.convolve(np.pad(h, (k, k), mode="edge"), ker, mode="same")[k:-k]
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
    if loop:  # wygładzenie szwu pętli: ostatnie 0,15 s przechodzi w początek
        m = int(0.15 * FPS)
        for i in range(m):
            w = (i + 1) / (m + 1); a, b = N - m + i, i
            for j in range(0, quats.shape[1], 4):
                qa, qb = quats[a, j:j + 4], quats[b, j:j + 4]
                if np.dot(qa, qb) < 0: qb = -qb
                q = qa * (1 - w) + qb * w; quats[a, j:j + 4] = q / np.linalg.norm(q)
            off[a] = off[a] * (1 - w) + off[b] * w
    return off, quats, speed, {k: v for k, v in G.items() if k in ("LeftHand", "RightHand", "Hips")}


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
    json.dump(out, open(OUT, "w"), separators=(",", ":"))
    print("zapisano", OUT, os.path.getsize(OUT), "B")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "/tmp/cmumo/data")
