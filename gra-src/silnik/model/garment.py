"""Koszulka i spodenki jako osobna warstwa: płaski krój (przód + tył) zszyty i ułożony na sylwetce symulacją tkaniny (Blender)."""
import sys, os, pickle, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, mh, trimesh, triangle, bpy
from body import BI, TYPES
FT = .3048
def curve(pts, n): # gładka krzywa przez punkty (Catmull-Rom), n odcinków
    p = np.array(pts, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i-1:i+3]
        for t in np.linspace(0, 1, 24, endpoint=False): out.append(.5 * ((2*b) + (-a+c)*t + (2*a-5*b+4*c-d)*t*t + (-a+3*b-3*c+d)*t**3))
    out = np.array(out + [q[-2]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(out, axis=0), axis=1))]; u = np.linspace(0, s[-1], n + 1)
    return np.c_[np.interp(u, s, out[:, 0]), np.interp(u, s, out[:, 1])]
def panel(edges, h): # edges: [(nazwa, punkty)] po obwodzie; zwraca wierzchołki 2D, trójkąty, indeksy krawędzi
    P, ids = [], {}
    for nm, e in edges: ids[nm] = list(range(len(P), len(P) + len(e))); P += list(e[:-1]); ids[nm][-1] = len(P)
    n = len(P); ids[edges[-1][0]][-1] = 0
    seg = [[i, (i + 1) % n] for i in range(n)]
    t = triangle.triangulate(dict(vertices=np.array(P), segments=np.array(seg)), "pYYq32a%.6f" % (h * h * .5)); return t["vertices"], t["triangles"], ids
def body(path, k):
    V, VT, F, G = mh.obj(); d = np.load(path, allow_pickle=True); P, W = d["P"][k], d["W"]
    fb = [f[0] for f, g in zip(F, G) if g == "body"]; T = np.array([t for q in fb for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))]); return P, W, T, fb
def far_hit(m, o, d): # najdalsze trafienie w ciało wzdłuż promienia z zewnątrz do środka (o: środek, d: kierunek na zewnątrz)
    loc, ri, _ = m.ray.intersects_location(o + d * 3, -d, multiple_hits=False); r = np.zeros(len(o)); r[ri] = np.einsum("ij,ij->i", loc - o[ri], d[ri]); return r
def jersey(m, h=.05):
    ns = lambda e: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h)))
    YT = dict(f=5.60, b=5.52); out = {}
    side = [(.93, 3.30), (.95, 3.9), (.965, 4.58)]; nsd = ns(side)
    for k in "fb":
        yt = YT[k]; ah = [(.965, 4.58), (.80, 4.64), (.665, 4.80), (.60, 5.05), (.595, yt - .06)]; sh = [(.595, yt - .06), (.345, yt)]
        nk = [(.345, yt), (.315, 5.36), (.215, 5.14), (.10, 5.04), (0, 5.01)] if k == "f" else [(.345, yt), (.27, 5.43), (.14, 5.375), (0, 5.36)]
        R = [("side", side), ("arm", ah), ("sho", sh), ("neck", nk)]; E = [(n + "R", curve(e, nsd if n == "side" else 6 if n == "sho" else ns(e))) for n, e in R]
        L = [(n[:-1] + "L", np.c_[-e[::-1, 0], e[::-1, 1]]) for n, e in E[::-1]]
        hem = curve([(-.93, 3.30), (.93, 3.30)], int(1.86 / h)); out[k] = panel(E + L + [("hem", hem)], h)
    return out
CROTCH = 2.74
def shorts(h=.055):
    ns = lambda e: max(2, int(round(np.linalg.norm(np.diff(curve(e, 40), axis=0), axis=1).sum() / h)))
    os_ = [(1.15, 1.93), (1.165, 2.5), (1.09, 3.05), (.92, 3.5), (.72, 3.86)]; ins = [(.0, CROTCH), (.012, 2.32), (.02, 1.93)]; hem = [(.02, 1.93), (1.15, 1.93)]
    E = [("ins", curve(ins, ns(ins))), ("hemR", curve(hem, ns(hem))), ("outR", curve(os_, ns(os_))), ("waist", curve([(.72, 3.86), (-.72, 3.86)], int(1.44 / h)))]
    mr = lambda e: np.c_[-e[::-1, 0], e[::-1, 1]]
    E = [(n + "R" if n == "ins" else n, e) for n, e in E] + [("outL", mr(E[2][1])), ("hemL", mr(E[1][1])), ("insL", mr(E[0][1]))]
    return {k: panel(E, h) for k in "fb"}
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def place_jersey(m, pat, k, c=.05, full=None):
    """dół pod gumką spodenek przy ciele (wpuszczona koszulka), nad gumką nadmiar długości, który symulacja układa w wybrzuszenie i fałdy"""
    s = 1 if k == "f" else -1; x, y = pat[:, 0], pat[:, 1]; yt = y.max(); th = x / .985 * math.pi / 2
    yy = np.minimum(y, 4.85); y3 = np.interp(yy, [3.30, 3.52, 3.80, 4.85], [3.60, 3.83, 3.97, 4.85]); o = np.c_[np.zeros(len(x)), y3, np.full(len(x), .08)]
    d = np.c_[np.sin(th), np.zeros(len(x)), s * np.cos(th)]; r = far_hit(m, o, d)
    ta = np.interp(y3, [3.83, 3.95, 4.1, 4.5, 4.85], [.55, .66, .70, .76, .76]); tb = np.interp(y3, [3.83, 3.95, 4.1, 4.5, 4.85], [.40, .48, .52, .52, .53]); re = 1 / np.sqrt((np.sin(th) / ta) ** 2 + (np.cos(th) / tb) ** 2)
    k_ = sm(3.83, 3.95, y3); p = o + d * np.maximum(r + .022 + (c - .022) * k_, re * k_)[:, None]
    up = y > 4.85; f = (y[up] - 4.85) / (yt - 4.85); a = f * math.pi / 2 * .985; x3 = p[up, 0] * (1 - sm(0, 1, f)) + x[up] * sm(0, 1, f)
    o2 = np.c_[x3, np.full(up.sum(), 4.85), np.full(up.sum(), .03)]; d2 = np.c_[np.zeros(up.sum()), np.sin(a), s * np.cos(a)]; r2 = far_hit(full or m, o2, d2); r0 = np.abs(p[up, 2] - .03) * (1 - sm(0, .55, f)); p[up] = o2 + d2 * np.maximum(np.maximum(r2, .3) + .03, r0)[:, None] # ciągłość z częścią na klatce
    return p
def place_shorts(m, pat, k, c=.05):
    s = 1 if k == "f" else -1; x, y = pat[:, 0], pat[:, 1]; X = np.interp(y, [2.5, 3.05, 3.5, 3.86], [1.165, 1.09, .92, .72]); th = np.clip(x / X, -1, 1) * math.pi / 2 * .985
    a = np.interp(y, [2.8, 3.2, 3.55, 3.68, 3.86], [.80, .76, .68, .56, .55]); b = np.interp(y, [2.8, 3.2, 3.55, 3.68, 3.86], [.58, .56, .50, .40, .39]); z0 = np.interp(y, [2.8, 3.5, 3.86], [.10, .06, .12])
    P1 = np.c_[a * np.sin(th), y, z0 + s * b * np.cos(th)]
    sg = np.where(x >= 0, 1, -1); lx = (np.abs(x) - .585) / .575; t2 = np.clip(lx, -1, 1) * math.pi / 2 * .985; cx = np.interp(y, [1.7, 3.24], [.47, .36]) + .02; cz = np.interp(y, [1.7, 2.6, 3.24], [.12, .15, .08]); r = .362
    w = sm(2.62, 3.12, y); p = np.zeros((len(x), 3))
    for g in (1, -1): # każda nogawka względem swojej nogi (bez drugiej), zawsze na zewnątrz ciała
        i = sg == g; T = m.faces[(m.vertices[m.faces][:, :, 0] * g > -.02).all(1)]; h = trimesh.Trimesh(m.vertices, T, process=False)
        o = np.c_[g * cx[i], y[i], cz[i]]; d = np.c_[g * np.sin(t2[i]), np.zeros(i.sum()), s * 1.12 * np.cos(t2[i])]; l = np.linalg.norm(d, axis=1); d /= l[:, None]
        p[i] = o + d * np.maximum(far_hit(h, o, d) + c * .8, r * l)[:, None]
    o = np.c_[np.zeros(len(x)), y, z0]; d = P1 - o; l = np.linalg.norm(d, axis=1); d /= l[:, None]; P1 = o + d * np.maximum(far_hit(m, o, d) + c * .6, l)[:, None]
    q = P1 * w[:, None] + p * (1 - w)[:, None]; bad = trimesh.proximity.signed_distance(m, q) > -.012 # punkty po zmieszaniu wewnątrz ciała: na zewnątrz po normalnej
    if bad.any(): cp, ds, ti = trimesh.proximity.closest_point(m, q[bad]); q[bad] = cp + m.face_normals[ti] * .03
    return q
def build(name, pats, place, m, seams, **kw):
    V3, V2, T, off, ID = [], [], [], 0, {}
    for j, k in enumerate("fb"):
        p, t, ids = pats[k]; V3.append(place(m, p, k, **kw)); V2.append(np.c_[p[:, 0] + (3 if k == "b" else 0), p[:, 1], np.zeros(len(p))]); tt = t if k == "f" else t[:, ::-1]; T.append(tt + off); ID[k] = {n: [i + off for i in e] for n, e in ids.items()}; off += len(p)
    V3, V2, T = np.vstack(V3), np.vstack(V2), np.vstack(T); S = []
    for n in seams: a, b = ID["f"][n], ID["b"][n]; assert len(a) == len(b), (n, len(a), len(b)); S += list(zip(a, b))
    return dict(name=name, V=V3, R=V2, T=T, S=sorted(set(S)), ID=ID, nf=len(pats["f"][0]))
def b3(P): return np.c_[P[:, 0], -P[:, 2], P[:, 1]] * FT # stopy, nasze osie → metry, osie Blendera
def simulate(gs, bodyP, bodyF, frames=90, log=print):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.gravity = (0, 0, -9.81); sc.frame_start = 1; sc.frame_end = frames
    me = bpy.data.meshes.new("cialo"); me.from_pydata(b3(bodyP).tolist(), [], [list(map(int, f)) for f in bodyF]); bo = bpy.data.objects.new("cialo", me); sc.collection.objects.link(bo)
    co = bo.modifiers.new("c", "COLLISION"); bo.collision.thickness_outer = .004; bo.collision.thickness_inner = .02; bo.collision.cloth_friction = 6; bo.collision.damping = .4
    obs = []
    for g in gs:
        me = bpy.data.meshes.new(g["name"]); me.from_pydata(b3(g["V"]).tolist(), [tuple(map(int, s)) for s in g["S"]], g["T"].tolist()); me.update(); o = bpy.data.objects.new(g["name"], me); sc.collection.objects.link(o)
        o.shape_key_add(name="Basis"); rk = o.shape_key_add(name="kroj"); rk.data.foreach_set("co", (g["R"] * FT).ravel()); rk.value = 0
        vg = o.vertex_groups.new(name="pin"); [vg.add([int(i)], w, "REPLACE") for i, w in g["pin"]]
        c = o.modifiers.new("cloth", "CLOTH"); s = c.settings; s.quality = 10; s.mass = .12; s.tension_stiffness = s.compression_stiffness = 18; s.shear_stiffness = 6; s.bending_model = "ANGULAR"; s.bending_stiffness = g.get("bend", .18)
        s.tension_damping = s.compression_damping = 6; s.shear_damping = 5; s.bending_damping = .6; s.air_damping = 1.2; s.use_sewing_springs = True; s.sewing_force_max = g.get("sew", 6); s.vertex_group_mass = "pin"; s.pin_stiffness = 20; s.rest_shape_key = rk
        cs = c.collision_settings; cs.collision_quality = 4; cs.distance_min = .004; cs.use_self_collision = True; cs.self_distance_min = .003; c.point_cache.frame_start = 1; c.point_cache.frame_end = frames; obs.append(o)
    import time; t = time.time()
    for f in range(1, frames + 1):
        sc.frame_set(f)
        if f % 20 == 0: log("klatka", f, "%.0f s" % (time.time() - t))
    dg = bpy.context.evaluated_depsgraph_get(); out = []
    for o in obs:
        e = o.evaluated_get(dg).to_mesh(); q = np.zeros(len(e.vertices) * 3); e.vertices.foreach_get("co", q); q = q.reshape(-1, 3) / FT; out.append(np.c_[q[:, 0], q[:, 2], -q[:, 1]])
    return out

GIRTH = [(.955, .94), (1.0, 1.0), (1.075, 1.085)] # szerokość kroju dla sylwetki: koszulka, spodenki (ten sam podział na trójkąty, więc sylwetki można mieszać)
def dress(path, k, frames=90):
    """ubiera sylwetkę k (0 smukła, 1 atletyczna, 2 masywna); wynik: (koszulka, spodenki) z ułożonymi punktami w polu O"""
    P, W, T, fb = body(path, k); arm = W[:, [i for b, i in BI.items() if b[:2] in ("el", "tw", "hd", "fL", "fR")]].sum(1); up = W[:, [BI["shL"], BI["shR"]]].sum(1)
    torso = trimesh.Trimesh(P, T[((arm + up)[T] < .62).all(1)], process=False); full = trimesh.Trimesh(P, T, process=False); a, b = GIRTH[k]
    sc = lambda pats, w: {q: (np.c_[p[:, 0] * w, p[:, 1]], t, ids) for q, (p, t, ids) in pats.items()}
    J = build("koszulka", sc(jersey(torso), a), lambda m, p, q: place_jersey(m, np.c_[p[:, 0] / a, p[:, 1]], q, full=full), torso, ["sideR", "sideL", "shoR", "shoL"])
    S = build("spodenki", sc(shorts(), b), lambda m, p, q: place_shorts(m, np.c_[p[:, 0] / b, p[:, 1]], q), torso, ["outR", "outL", "insR", "insL"])
    J["pin"] = [(int(i), 1.0) for i in np.where(J["R"][:, 1] < 3.525)[0]]; S["pin"] = [(int(i), 1.0) for i in np.where(S["R"][:, 1] > 3.675)[0]]; S["bend"], J["bend"] = .5, .22
    J["O"], S["O"] = simulate([J, S], P, fb, frames=frames, log=lambda *a: None)
    for q in (J, S): e = np.array(q["S"]); mid = (q["O"][e[:, 0]] + q["O"][e[:, 1]]) / 2; q["O"][e[:, 0]] = mid; q["O"][e[:, 1]] = mid # szwy
    J["w"], S["w"] = a, b; return J, S
if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]; k = int(sys.argv[3]); r = dress(src, k); pickle.dump(r, open(out % k, "wb")); print(TYPES[k][0], len(r[0]["V"]), len(r[1]["V"]))
