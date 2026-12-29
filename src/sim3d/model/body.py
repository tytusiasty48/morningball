"""Nowy zawodnik, etap 1: ciało. Trzy sylwetki (smukła, atletyczna, masywna) z otwartej bazy MakeHuman (CC0),
dopasowane do dotychczasowego szkieletu (te same stawy, więc cały ruch działa bez zmian) i uzupełnione o kości palców,
skręt przedramienia i obojczyki. Wynik: body.npz (punkty trzech sylwetek, wagi, kości w pozie wiązania, dłonie).
Jednostki: stopy; przód = +Z, lewa strona = +X (jak w athlete.js)."""
import numpy as np, sys
import mh
from scipy.interpolate import PchipInterpolator
CORE = ["pelvis","spine","neck","head","shL","elL","hdL","shR","elR","hdR","hpL","knL","anL","hpR","knR","anR"]
EXTRA = ["clL","twL","clR","twR"] + ["f%s%d%d" % (s, k, j) for s in "LR" for k in range(1, 6) for j in range(1, 4)]
BONES = CORE + EXTRA; BI = {b: i for i, b in enumerate(BONES)}
PAR = dict(spine="pelvis", neck="spine", head="neck", **{a + s: b + (s if b != "spine" and b != "pelvis" else "") for s in "LR" for a, b in (("sh","spine"),("el","sh"),("hd","el"),("hp","pelvis"),("kn","hp"),("an","kn"),("cl","spine"),("tw","el"))})
for s in "LR":
    for k in range(1, 6):
        for j in range(1, 4): PAR["f%s%d%d" % (s, k, j)] = "hd" + s if j == 1 else "f%s%d%d" % (s, k, j - 1)
UA, FA, TH, SHN = 1.12, 1.08, 1.55, 1.43 # długości kości jak dotąd
def both(n, w): return [("armslegs/l-" + n, w), ("armslegs/r-" + n, w)]
def extra(k, thigh=.4, calf=.6): return [("torso/torso-vshape-incr", .45 * k), ("torso/torso-muscle-pectoral-incr", .3 * k), ("torso/torso-muscle-dorsi-incr", .6 * k), ("stomach/stomach-tone-incr", 1.0), ("neck/neck-scale-horiz-incr", .25 * k), ("hip/hip-scale-horiz-decr", .35), ("buttocks/buttocks-volume-incr", .2)] \
    + both("upperarm-muscle-incr", .55 * k) + both("upperarm-shoulder-muscle-incr", .85 * k) + both("lowerarm-muscle-incr", .6 * k) + both("lowerleg-muscle-incr", calf * k) + both("upperleg-muscle-incr", thigh * k) + both("hand-scale-incr", .35)
# twarz neutralna, dorosły mężczyzna (nie rysy konkretnej osoby): mocniejsza żuchwa, łuk brwiowy, lekko starsza
FACE = [("head/head-square", .22), ("head/head-age-incr", .22), ("chin/chin-width-incr", .35), ("chin/chin-bones-incr", .40), ("chin/chin-prominent-incr", .12), ("cheek/l-cheek-bones-incr", .25), ("cheek/r-cheek-bones-incr", .25), ("eyebrows/eyebrows-trans-forward", .16), ("eyebrows/eyebrows-trans-down", .12), ("neck/neck-scale-horiz-incr", .30), ("neck/neck-scale-depth-incr", .25)]
# (mięśnie, waga, wzrost, proporcje, dodatki, grubość rąk, grubość nóg): smukły ok. BMI 21, atletyczny ok. 24,6, masywny ok. 29
TYPES = [("smukly", (.82, .22, .7, .9), extra(.6), .95, .95), ("atletyczny", (1.0, .42, .7, .9), extra(1.0), 1.0, 1.0), ("masywny", (1.0, .70, .7, .9), extra(1.05, .25, .45), 1.06, 1.03)]
def merged(n):
    W = np.zeros((n, len(BONES))); w = mh.weights(n)
    for b, (i, x) in w.items():
        s = b[-1] if b[-2:] in (".L", ".R") else ""; c = b[:-2] if s else b
        if c in ("root", "pelvis"): m = [("pelvis", 1)]
        elif c == "spine05": m = [("pelvis", .75), ("spine", .25)]
        elif c == "spine04": m = [("pelvis", .3), ("spine", .7)]
        elif c.startswith("spine") or c == "breast": m = [("spine", 1)]
        elif c == "clavicle": m = [("cl" + s, 1)]
        elif c == "shoulder01": m = [("cl" + s, .42), ("sh" + s, .58)]
        elif c.startswith("upperarm"): m = [("sh" + s, 1)]
        elif c == "lowerarm01": m = [("el" + s, 1)]
        elif c == "lowerarm02": m = [("tw" + s, 1)]
        elif c.startswith(("wrist", "metacarpal")): m = [("hd" + s, 1)]
        elif c.startswith("finger"): m = [("f%s%s%s" % (s, c[6], c[8]), 1)]
        elif c == "neck01": m = [("spine", .5), ("neck", .5)]
        elif c == "neck02": m = [("neck", 1)]
        elif c == "neck03": m = [("neck", .5), ("head", .5)]
        elif c == "upperleg01": m = [("pelvis", .2), ("hp" + s, .8)]
        elif c.startswith("upperleg"): m = [("hp" + s, 1)]
        elif c.startswith("lowerleg"): m = [("kn" + s, 1)]
        elif c.startswith(("foot", "toe")): m = [("an" + s, 1)]
        else: m = [("head", 1)]
        for k, f in m: W[i, BI[k]] += x * f
    t = W.sum(1, keepdims=True); return np.where(t > 0, W / np.maximum(t, 1e-9), 0)
def smooth_neck(V, W, T, it=14): # głowa i uszy w całości na kości głowy, szyja z łagodnym przejściem (wagi bazy zmieniają się tam skokowo)
    e = np.unique(np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0); W = W.copy(); H, N = BI["head"], BI["neck"]; c = np.zeros(len(V)); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1)
    w0 = W[:, [H, N, BI["spine"], BI["clL"], BI["clR"]]].sum(1) > .6; y, z = V[:, 1], V[:, 2]; q = (y - 6.15) + .5 * (z - .1); t = np.clip((q + .05) / .6, 0, 1); hd = t * t * (3 - 2 * t) # 0 u podstawy szyi, 1 od żuchwy i potylicy (układ bazy, dm)
    r = w0 & (y > 5.6); mv = np.clip(hd * 1.0, 0, 1); old = W[r].copy(); W[r] *= (1 - mv[r])[:, None]; W[r, H] += mv[r]
    for _ in range(it):
        s = np.zeros_like(W); np.add.at(s, e[:, 0], W[e[:, 1]]); np.add.at(s, e[:, 1], W[e[:, 0]]); W[r] = .5 * W[r] + .5 * (s / np.maximum(c, 1)[:, None])[r]
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)
nz = lambda v: v / np.linalg.norm(v)
def rot_to(a, b): # najkrótszy obrót a → b (macierz)
    a, b = nz(a), nz(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def quat(R):
    t = np.trace(R)
    if t > 0: s = np.sqrt(t + 1) * 2; q = [(R[2, 1] - R[1, 2]) / s, (R[0, 2] - R[2, 0]) / s, (R[1, 0] - R[0, 1]) / s, .25 * s]
    else:
        i = int(np.argmax(np.diag(R))); j, k = (i + 1) % 3, (i + 2) % 3; s = np.sqrt(R[i, i] - R[j, j] - R[k, k] + 1) * 2; q = [0, 0, 0, 0]; q[i] = .25 * s; q[j] = (R[j, i] + R[i, j]) / s; q[k] = (R[k, i] + R[i, k]) / s; q[3] = (R[k, j] - R[j, k]) / s
    return nz(np.array(q))
def fit(P, F, G, W, arm=1., leg=1.):
    ix = {}
    def J(n, Q=None):
        if n not in ix: ix[n] = np.unique(np.concatenate([f[0] for f, g in zip(F, G) if g == "joint-" + n]))
        return (P if Q is None else Q)[ix[n]].mean(0)
    hy, sy, ny = J("l-upper-leg")[1], J("l-shoulder")[1], J("neck")[1]; S = .3383
    ym = PchipInterpolator([hy - 11, hy, sy, ny, ny + 4], [3.26 - S * 11, 3.26, 5.18, 5.50, 5.50 + .36 * 4]); tx, tz = .352, .350
    # szerokość tułowia dopasowana do rozstawu barków szkieletu (0,74 stopy od osi)
    tx = tx * .5 + .5 * .74 / J("l-shoulder")[0]
    zb = lambda y: .085 * (lambda t: t * t * (3 - 2 * t))(np.clip((y - sy) / (J("head")[1] - sy), 0, 1)) # głowa nad barkami (baza ma ją wysuniętą do przodu)
    tor = np.stack([P[:, 0] * tx, ym(P[:, 1]), (P[:, 2] - .05) * tz - zb(P[:, 1])], 1)
    eye = (J("l-eye") + J("r-eye")) / 2; hs, hj = .327, J("head"); E0 = np.array([0, ym(hj[1]), (hj[2] - .05) * tz - .085]) + (eye - hj) * hs; hea = (P - eye) * hs + E0 # głowa: podobieństwo (wysokość ok. 1/8 wzrostu), zgodne z szyją w stawie głowy, więc skóra się nie zagina
    T = dict(pelvis=tor, spine=tor, neck=tor * .5 + hea * .5, head=hea); jp, jr = {}, {}
    jp.update(pelvis=np.array([0, 3.3, 0.]), spine=np.array([0, 3.5, 0.]), neck=np.array([0, 5.34, 0.]), head=np.array([0, 5.84, .02])); jr.update({b: np.eye(3) for b in jp})
    def seg(a, b, ja, L, cs):
        A, B = J(a), J(b); d = B - A; l = np.linalg.norm(d); d /= l; r = P - A; al = r @ d; return ja + np.outer(al * L / l, d) + (r - np.outer(al, d)) * cs, ja + d * L, d, al / l
    dn = np.array([0, -1., 0]); hand = {}
    for s, L in ((1, "L"), (-1, "R")):
        c = "l" if s > 0 else "r"; sh = np.array([.74 * s, 5.18, 0.]); hp = np.array([.33 * s, 3.24, 0.])
        T["cl" + L] = tor; jp["cl" + L] = np.array([J(c + "-clavicle")[0] * tx, ym(J(c + "-clavicle")[1]), (J(c + "-clavicle")[2] - .05) * tz]); jr["cl" + L] = np.eye(3)
        T["sh" + L], el, d1, _ = seg(c + "-shoulder", c + "-elbow", sh, UA, .3460 * arm); T["el" + L], wr, d2, _ = seg(c + "-elbow", c + "-hand", el, FA, .3400 * arm); T["tw" + L] = T["el" + L]
        hsz = .3220 * (.6 + .4 * arm); T["hd" + L] = wr + (P - J(c + "-hand")) * hsz
        for k in range(1, 6):
            for j in range(1, 4): T["f%s%d%d" % (L, k, j)] = T["hd" + L]
        T["hp" + L], kn, d3, _ = seg(c + "-upper-leg", c + "-knee", hp, TH, .3440 * leg); T["kn" + L], an, d4, _ = seg(c + "-knee", c + "-ankle", kn, SHN, .3380 * leg); T["an" + L] = an + (P - J(c + "-ankle")) * .3440
        R1 = rot_to(dn, d1); R2 = R1 @ rot_to(dn, R1.T @ d2); R3 = rot_to(dn, d3); R4 = R3 @ rot_to(dn, R3.T @ d4)
        for b, p, r in (("sh", sh, R1), ("el", el, R2), ("hp", hp, R3), ("kn", kn, R4), ("an", an, np.eye(3))): jp[b + L], jr[b + L] = p, r
        # dłoń: kierunek palców, normalna wnętrza dłoni; neutralnie palce wzdłuż przedramienia, wnętrze do uda i lekko do tyłu
        H = lambda n: wr + (J(c + "-finger-" + n) - J(c + "-hand")) * hsz
        k2, k3, k4, k5 = (H("%d-1" % k) for k in (2, 3, 4, 5)); dh = nz((k2 + k3 + k4 + k5) / 4 - wr); n = np.cross(k5 - wr, k2 - wr); bend = (H("3-4") - k3) - ((H("3-4") - k3) @ dh) * dh; n = nz(n if n @ bend > 0 else -n); n = nz(n - (n @ dh) * dh)
        n0 = nz(np.array([-.92 * s, 0, -.38])); A = np.stack([n0, dn, np.cross(n0, dn)], 1); B = np.stack([n, dh, np.cross(n, dh)], 1); Rh = B @ A.T; jp["hd" + L], jr["hd" + L] = wr, Rh
        q = quat(R2.T @ Rh); tau = 2 * np.arctan2(q[1], q[3]); tau = (tau + np.pi) % (2 * np.pi) - np.pi; ca, sa = np.cos(tau / 2), np.sin(tau / 2)
        jp["tw" + L] = el + d2 * FA * .5; jr["tw" + L] = R2 @ np.array([[ca, 0, sa], [0, 1, 0], [-sa, 0, ca]])
        pc = wr * .30 + (k2 + k3 + k4 + k5) / 4 * .70
        for k in range(1, 6):
            q_ = [H("%d-%d" % (k, j)) for j in range(1, 5)]
            for j in range(3):
                d = nz(q_[j + 1] - q_[j]); m = n if k > 1 else nz(pc + n * .10 + dh * .06 - q_[0]); m = nz(m - (m @ d) * d); x = np.cross(d, m); jp["f%s%d%d" % (L, k, j + 1)] = q_[j]; jr["f%s%d%d" % (L, k, j + 1)] = np.stack([x, -d, np.cross(x, -d)], 1)
        hand[L] = dict(pc=pc, n=n, d=dh, tau=float(tau), tips=[H("%d-4" % k) for k in range(1, 6)])
    out = sum(T[b] * W[:, i:i + 1] for i, b in enumerate(BONES)); return out, jp, jr, hand, dict(eyeL=(J("l-eye") - eye) * hs + E0, eyeR=(J("r-eye") - eye) * hs + E0, mouth=(J("mouth") - eye) * hs + E0)
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/tmp/m2/body2.npz"; V, VT, F, G = mh.obj(); W = merged(len(V)); R = []
    fb = np.array([t for f, g in zip(F, G) if g == "body" for t in ((f[0][0], f[0][1], f[0][2]), (f[0][0], f[0][2], f[0][3]))]); W = smooth_neck(V, W, fb)
    for n, a, ex, ar, lg in TYPES: R.append(fit(mh.body(V, *a, extra=ex + FACE), F, G, W, ar, lg))
    P = np.stack([r[0] for r in R]); jp, jr, hand, face = R[1][1:]
    # głowa taka sama we wszystkich sylwetkach (fryzura i zarost muszą pasować): różnice wygasają na szyi
    hw = np.clip(W[:, BI["head"]] * 1.6, 0, 1)[:, None]; P[0] = P[0] * (1 - hw) + P[1] * hw; P[2] = P[2] * (1 - hw) + P[1] * hw
    np.savez(out, P=P, W=W, meta=np.array([dict(bones=BONES, par=PAR, jp=jp, jr=jr, hand=hand, face=face)], dtype=object))
    b = np.unique(np.concatenate([f[0] for f, g in zip(F, G) if g == "body"])); print("wysokość", P[1][b, 1].min().round(3), P[1][b, 1].max().round(3), "skręt przedramienia", round(np.degrees(hand["L"]["tau"])), "bez wag", int((W[b].sum(1) < .99).sum()), {k: np.round(v, 2).tolist() for k, v in face.items()})
