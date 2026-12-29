"""Etap 2: strój jako osobna warstwa. Ten sam płaski krój co w garment.py, ale gęściej, luźniej i z rozcięciem na boku nogawki; symulacja tkaniny (Blender)
w kilku pozach: stojąc, dwutakt (lewe kolano w górze, prawa ręka nad głową), niska pozycja z kozłem albo w obronie, rzut z rękami w górze.
Z różnic między pozami powstają później kształty poprawkowe siatki i mapa fałd (cloth.py). Jednostki: stopy.
Uruchomienie: python garment2.py body3.npz wynik_%s.pkl spoczynek 0|1|2   albo   … poza A|B|C (wymaga gotowego spoczynku sylwetki 1)"""
import sys, os, pickle, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, trimesh, bpy
import garment as g1
from garment import curve, panel, body, place_jersey, place_shorts, build, b3, sm, FT
from body import BONES as B0, PAR as PAR0
from barki import HELP, bark, SHIFT
from scipy.spatial import cKDTree
BONES = B0 + HELP; BI = {b: i for i, b in enumerate(BONES)}; PAR = {**PAR0, **{h: ("an" + h[-1] if h[:2] == "to" else "spine") for h in HELP}}
HJ, HS = float(os.environ.get("HJ", .034)), float(os.environ.get("HS", .037))
GIRTH = [(1.02, .955), (1.065, 1.0), (1.145, 1.085)] # luźniej niż w etapie 1: koszulka ma ok. 10 cm zapasu na klatce
g1.CROTCH = 2.65; VENT = 2.27 # rozcięcie na boku nogawki do tej wysokości
rx = lambda d: (lambda c, s: np.array([[1, 0, 0], [0, c, -s], [0, s, c]]))(math.cos(math.radians(d)), math.sin(math.radians(d)))
ry = lambda d: (lambda c, s: np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]))(math.cos(math.radians(d)), math.sin(math.radians(d)))
rz = lambda d: (lambda c, s: np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]]))(math.cos(math.radians(d)), math.sin(math.radians(d)))
I3 = np.eye(3); OFF = dict(pelvis=(0, 3.3, 0), spine=(0, .2, 0), neck=(0, 1.84, 0), head=(0, .5, .02))
for s, L in ((1, "L"), (-1, "R")): OFF.update({"sh" + L: (.74 * s, 1.68, 0), "el" + L: (0, -1.12, 0), "hd" + L: (0, -1.08, 0), "hp" + L: (.33 * s, -.06, 0), "kn" + L: (0, -1.55, 0), "an" + L: (0, -1.43, 0)})
"""pozy: kąty lokalne kości w stopniach (kolejność składania jak w silniku: obrót × kość), u = 0…1 płynnie od pozy wiązania"""
def pose(name):
    if name == "A": return dict(hpL=(rz, 4, rx, -78), knL=(rx, 98), hpR=(rz, -3, rx, 14), knR=(rx, 14), spine=(rx, 4), shR=(rz, -8, rx, -166), elR=(rx, -12), shL=(rz, 14, rx, 18), elL=(rx, -40))
    if name == "B": return dict(hpL=(rz, 19, rx, -66), knL=(rx, 86), hpR=(rz, -19, rx, -66), knR=(rx, 86), spine=(rx, 32), shL=(rz, 24, rx, -30), elL=(rx, -48), shR=(rz, -24, rx, -30), elR=(rx, -48))
    if name == "C": return dict(hpL=(rz, 5, rx, 4), knL=(rx, 8), hpR=(rz, -5, rx, 4), knR=(rx, 8), spine=(rx, -7), shL=(rz, 10, rx, -160), elL=(rx, -22), shR=(rz, -10, rx, -160), elR=(rx, -22))
def loc(q, u):
    R = I3
    for i in range(0, len(q), 2): R = R @ q[i](q[i + 1] * u)
    return R
def slerpR(A, B, u): # obrót pośredni między macierzami
    from scipy.spatial.transform import Rotation as Ro, Slerp
    return Slerp([0, 1], Ro.from_matrix([A, B]))(u).as_matrix()
def frames(M, ps, u): # macierze skórowania kości: u=0 poza wiązania, u=1 poza docelowa (kości podstawowe w położeniach silnika, barki jak w hands.js)
    jp, jr = M["jp"], M["jr"]; bl = {b: (jr[PAR[b]].T @ jr[b] if b in PAR else jr[b]) for b in BONES}; bo = {b: (jr[PAR[b]].T @ (jp[b] - jp[PAR[b]]) if b in PAR else jp[b]) for b in BONES}; G = {}; dn = np.array([0, -1., 0])
    for b in BONES:
        core = b in OFF; q = ps.get(b); s_ = b[-1] if b[-1] in "LR" else ""; g = 1 if s_ == "L" else -1
        if core: R = slerpR(bl[b], loc(q, 1.0) if q else I3, u); o = np.array(OFF[b], float)
        else: R = bl[b]; o = bo[b]
        if b[:2] in ("cl", "sh", "s1", "s2"):
            Q = slerpR(bl["sh" + s_], loc(ps["sh" + s_], 1.0) if "sh" + s_ in ps else I3, u); e = math.acos(np.clip(-(Q @ dn)[1], -1, 1)); k = float(sm(0, 1, (e - .9) / 1.9))
            if b[:2] == "cl": R = rz(math.degrees(g * .36 * k)) @ R # obojczyk unosi się z ręką
            else: o = np.array(OFF["sh" + s_], float) + np.array([-g * SHIFT[1], SHIFT[0], 0]) * k # staw barkowy idzie w górę i do środka
            if b[:2] in ("s1", "s2"): R = bark(Q, jr["sh" + s_], g, int(b[1]) / 3)
        if b in PAR: Rp, pp = G[PAR[b]]; G[b] = (Rp @ R, pp + Rp @ o)
        else: G[b] = (R, o)
    return {b: (G[b][0] @ jr[b].T, G[b][1] - G[b][0] @ jr[b].T @ jp[b]) for b in BONES}
def lbs(V, W, X): return sum(W[:, i:i + 1] * (V @ X[b][0].T + X[b][1]) for b, i in BI.items() if W[:, i].any())
def pats(k):
    J, S = g1.jersey(None, HJ), g1.shorts(HS); a, b = GIRTH[k]; sc = lambda p, w: {q: (np.c_[v[:, 0] * w, v[:, 1]], t, ids) for q, (v, t, ids) in p.items()}; return sc(J, a), sc(S, b), a, b
def gweights(q, P, W, T, name): # wagi stroju z najbliższego ciała, wygładzone po tkaninie
    V = q["O"]; ub = np.unique(T); ds, ix = cKDTree(P[ub]).query(V, 6); w = (W[ub][ix] * (1 / (ds + .02))[:, :, None]).sum(1); mk = np.zeros(W.shape[1])
    mk[[BI[b] for b in (("pelvis", "spine", "clL", "clR", "shL", "shR", *HELP[:4]) if name == "koszulka" else ("pelvis", "spine", "hpL", "hpR", "knL", "knR"))]] = 1; w = w * mk; w /= np.maximum(w.sum(1, keepdims=True), 1e-9)
    key = np.unique(np.round(V, 4), axis=0, return_inverse=True)[1].ravel(); Tw = key[q["T"]]; n = key.max() + 1; ww = np.zeros((n, W.shape[1])); ww[key] = w; e = np.vstack([Tw[:, [0, 1]], Tw[:, [1, 2]], Tw[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); e = e[e[:, 0] != e[:, 1]]
    c = np.zeros(n); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1)
    for _ in range(int((14 if name == "koszulka" else 22) * (.05 / HJ) ** 2)):
        s = np.zeros_like(ww); np.add.at(s, e[:, 0], ww[e[:, 1]]); np.add.at(s, e[:, 1], ww[e[:, 0]]); ww = .5 * ww + .5 * s / np.maximum(c, 1)[:, None]
    return (ww / np.maximum(ww.sum(1, keepdims=True), 1e-9))[key]
def simulate(gs, bodyP, bodyF, nf, steps=None, log=print):
    """steps: [(klatka, punkty ciała, [punkty stroju])] — ciało i przypięte brzegi idą po kolejnych kształtach"""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.gravity = (0, 0, -9.81); sc.frame_start = 1; sc.frame_end = nf
    me = bpy.data.meshes.new("cialo"); me.from_pydata(b3(bodyP).tolist(), [], [list(map(int, f)) for f in bodyF]); bo = bpy.data.objects.new("cialo", me); sc.collection.objects.link(bo); keys = []
    def addkeys(o, L):
        if not o.data.shape_keys: o.shape_key_add(name="Basis")
        r = []
        for i, P in enumerate(L): kb = o.shape_key_add(name="k%d" % i); kb.data.foreach_set("co", b3(P).ravel()); kb.value = 0; r.append(kb)
        keys.append(r)
    if steps: addkeys(bo, [s[1] for s in steps])
    bo.modifiers.new("c", "COLLISION"); bo.collision.thickness_outer = .0035; bo.collision.thickness_inner = .02; bo.collision.cloth_friction = 5; bo.collision.damping = .4; obs = []
    for gi, g in enumerate(gs):
        me = bpy.data.meshes.new(g["name"]); me.from_pydata(b3(g["V"]).tolist(), [tuple(map(int, s)) for s in g["S"]], g["T"].tolist()); me.update(); o = bpy.data.objects.new(g["name"], me); sc.collection.objects.link(o)
        o.shape_key_add(name="Basis"); rk = o.shape_key_add(name="kroj"); rk.data.foreach_set("co", (g["R"] * FT).ravel()); rk.value = 0
        if steps: addkeys(o, [s[2][gi] for s in steps])
        vg = o.vertex_groups.new(name="pin"); [vg.add([int(i)], w, "REPLACE") for i, w in g["pin"]]; eg = o.vertex_groups.new(name="guma"); [eg.add([int(i)], 1.0, "REPLACE") for i in g["elastic"]]
        c = o.modifiers.new("cloth", "CLOTH"); s = c.settings; s.quality = 9; s.mass = g.get("mass", .10); s.tension_stiffness = 22; s.compression_stiffness = 12; s.shear_stiffness = 4; s.bending_model = "ANGULAR"; s.bending_stiffness = g.get("bend", .05)
        s.tension_damping = s.compression_damping = 5; s.shear_damping = 5; s.bending_damping = .4; s.air_damping = 1.2; s.use_sewing_springs = True; s.sewing_force_max = 6; s.vertex_group_mass = "pin"; s.pin_stiffness = 20; s.rest_shape_key = rk
        s.vertex_group_shrink = "guma"; s.shrink_min = 0; s.shrink_max = .05
        cs = c.collision_settings; cs.collision_quality = 3; cs.distance_min = .0035; cs.use_self_collision = True; cs.self_distance_min = .0025; c.point_cache.frame_start = 1; c.point_cache.frame_end = nf; obs.append(o)
    if steps: # wartości kształtów jako klatki kluczowe (ręczne ustawianie w pętli kasuje pamięć symulacji)
        bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"; fr = [q[0] for q in steps]; n = len(fr)
        for r in keys:
            for i, kb in enumerate(r):
                for f, v in {**({1: 0.} if i else {}), **({fr[i - 1]: 0.} if i else {}), fr[i]: 1., **({fr[i + 1]: 0.} if i + 1 < n else {nf: 1.})}.items(): kb.value = v; kb.keyframe_insert("value", frame=f)
    t = time.time()
    for f in range(1, nf + 1):
        sc.frame_set(f)
        if f % 10 == 0: log("klatka", f, "%.0f s" % (time.time() - t), flush=True)
    dg = bpy.context.evaluated_depsgraph_get(); out = []
    for o in obs:
        e = o.evaluated_get(dg).to_mesh(); q = np.zeros(len(e.vertices) * 3); e.vertices.foreach_get("co", q); q = q.reshape(-1, 3) / FT; out.append(np.c_[q[:, 0], q[:, 2], -q[:, 1]])
    return out
def seams(q, O): e = np.array(q["S"]); mid = (O[e[:, 0]] + O[e[:, 1]]) / 2; O = O.copy(); O[e[:, 0]] = mid; O[e[:, 1]] = mid; return O
def smoothed(P, T, W): # ciało zderzeniowe: biodra i krok wygładzone jak w spodenkach kompresyjnych (tkanina nie wchodzi w zagłębienia)
    n = len(P); e = np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.unique(np.sort(e, 1), axis=0); c = np.zeros(n); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1); Q = P.copy(); arm = W[:, [i for b, i in BI.items() if b[:2] in ("el", "tw", "hd", "fL", "fR", "sh")]].sum(1)
    m = sm(2.35, 2.75, P[:, 1]) * (1 - sm(3.45, 3.75, P[:, 1])) * (1 - sm(.5, .72, np.abs(P[:, 0]))) * (arm < .1)
    for it in range(70):
        s = np.zeros_like(Q); np.add.at(s, e[:, 0], Q[e[:, 1]]); np.add.at(s, e[:, 1], Q[e[:, 0]]); d = np.where(c[:, None] > 0, s / np.maximum(c, 1)[:, None] - Q, 0); Q = Q + d * (m * (.6 if it % 2 == 0 else -.58))[:, None] # na przemian ściąga i rozpręża: gładzi bez kurczenia
    return Q
def dress(path, k, nf=95):
    P, W, T, fb = body(path, k); P = smoothed(P, T, W); arm = W[:, [i for b, i in BI.items() if b[:2] in ("el", "tw", "hd", "fL", "fR")]].sum(1); up = W[:, [BI["shL"], BI["shR"]]].sum(1)
    torso = trimesh.Trimesh(P, T[((arm + up)[T] < .62).all(1)], process=False); full = trimesh.Trimesh(P, T, process=False); pj, ps, a, b = pats(k)
    J = build("koszulka", pj, lambda m, p, q: place_jersey(m, np.c_[p[:, 0] / a, p[:, 1]], q, full=full), torso, ["sideR", "sideL", "shoR", "shoL"]); S = build("spodenki", ps, lambda m, p, q: place_shorts(m, np.c_[p[:, 0] / b, p[:, 1]], q), torso, ["outR", "outL", "insR", "insL"])
    y, bk = S["R"][:, 1], np.arange(len(S["R"])) >= S["nf"]; x = S["R"][:, 0] - 3 * bk; S["R"] = S["R"].copy(); S["R"][:, 0] += np.where(bk, .26, .15) * np.tanh(x / .12) * np.exp(-((y - 2.82) / .23) ** 2) # zapas tkaniny w kroku (jak wydłużenie kroku w prawdziwym wykroju)
    out = {i for n in ("outR", "outL") for f in "fb" for i in S["ID"][f][n]}; S["S"] = [e for e in S["S"] if not (e[0] in out and S["R"][e[0], 1] < VENT)]
    J["pin"] = [(int(i), 1.0) for i in np.where(J["R"][:, 1] < 3.525)[0]]; S["pin"] = [(int(i), 1.0) for i in np.where(S["R"][:, 1] > 3.675)[0]]; J["bend"], S["bend"] = .045, .09; J["mass"], S["mass"] = .10, .13
    J["elastic"] = [i for f in "fb" for n in ("neckR", "neckL", "armR", "armL") for i in J["ID"][f][n]]; S["elastic"] = []
    r = simulate([J, S], P, fb, nf); J["w"], S["w"] = a, b
    for q, O in zip((J, S), r): q["O"] = seams(q, O)
    return J, S
def dressed(path, rest, name, nf=74):
    """z gotowego spoczynku do pozy: ciało przechodzi w 40 klatek, potem tkanina się układa"""
    P, W, T, fb = body(path, 1); P = smoothed(P, T, W); M = np.load(path, allow_pickle=True)["meta"][0]; J, S = rest; ps = pose(name); N = 10; steps = []
    # w pachwinie i pachach skóra modelu nachodzi na siebie: te ściany nie zderzają się z tkaniną
    for q in (J, S): q["W"] = gweights(q, P, W, T, q["name"]); q["V"] = q["O"]
    for i in range(N + 1): X = frames(M, ps, i / N); steps.append((5 + 4 * i, lbs(P, W, X), [lbs(q["O"], q["W"], X) for q in (J, S)]))
    r = simulate([J, S], P, fb, nf, steps); return {q["name"]: seams(q, O) for q, O in zip((J, S), r)}, J["W"], S["W"], frames(M, ps, 1.0), steps[-1][1]
if __name__ == "__main__":
    src, out, mode, arg = sys.argv[1:5]
    if mode == "spoczynek": r = dress(src, int(arg)); pickle.dump(r, open(out % ("s" + arg), "wb")); print("spoczynek", arg, len(r[0]["V"]), len(r[1]["V"]), len(r[0]["T"]), len(r[1]["T"]))
    else: r = dressed(src, pickle.load(open(out % "s1", "rb")), arg); pickle.dump(r, open(out % arg, "wb")); print("poza", arg, "gotowa")
