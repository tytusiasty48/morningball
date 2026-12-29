"""Sylwetka z otwartej bazy MakeHuman (CC0): wczytanie siatki, wag i kombinacja celów (mięśnie, waga, wzrost)."""
import numpy as np, json, os
D = "/home/claude/makehumancommunity/makehuman/makehuman/data/"
def obj():
    V, VT, F, G, g = [], [], [], [], None
    for l in open(D + "3dobjs/base.obj"):
        s = l.split()
        if not s: continue
        if s[0] == "v": V.append([float(x) for x in s[1:4]])
        elif s[0] == "vt": VT.append([float(x) for x in s[1:3]])
        elif s[0] == "g": g = s[1]
        elif s[0] == "f":
            q = [p.split("/") for p in s[1:]]; F.append(([int(p[0]) - 1 for p in q], [int(p[1]) - 1 for p in q])); G.append(g)
    return np.array(V), np.array(VT), F, G
def target(rel):
    p = D + "targets/" + rel + ".target"; I, X = [], []
    for l in open(p):
        s = l.split()
        if len(s) == 4 and s[0][0] != "#": I.append(int(s[0])); X.append([float(x) for x in s[1:]])
    return np.array(I, int), np.array(X)
def tri(v): # 0..1 → (min, avg, max)
    return max(0, 1 - 2 * v), 1 - abs(2 * v - 1), max(0, 2 * v - 1)
def body(V, muscle=0.85, weight=0.5, height=0.6, prop=0.8, race=(1/3, 1/3, 1/3), extra=()):
    P = V.copy()
    def add(rel, w):
        if w > 1e-4:
            i, x = target(rel)
            if len(i): P[i] += x * w
    for r, w in zip(("african", "asian", "caucasian"), race): add("macrodetails/%s-male-young" % r, w)
    M = dict(zip(("minmuscle", "averagemuscle", "maxmuscle"), tri(muscle))); W = dict(zip(("minweight", "averageweight", "maxweight"), tri(weight)))
    h = tri(height); pr = tri(prop)
    for m, a in M.items():
        for w, b in W.items():
            add("macrodetails/universal-male-young-%s-%s" % (m, w), a * b)
            if h[0]: add("macrodetails/height/male-young-%s-%s-minheight" % (m, w), a * b * h[0])
            if h[2]: add("macrodetails/height/male-young-%s-%s-maxheight" % (m, w), a * b * h[2])
            if pr[2]: add("macrodetails/proportions/male-young-%s-%s-idealproportions" % (m, w), a * b * pr[2])
            if pr[0]: add("macrodetails/proportions/male-young-%s-%s-uncommonproportions" % (m, w), a * b * pr[0])
    for rel, w in extra: add(rel, w)
    return P
def weights(n):
    w = json.load(open(D + "rigs/default_weights.mhw"))["weights"]; return {b: (np.array([i for i, _ in L], int), np.array([x for _, x in L])) for b, L in w.items() if L}
