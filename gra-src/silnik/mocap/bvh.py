"""BVH z bazy CMU (konwersja cgspeed, bez ograniczeń użycia) → kinematyka prosta (pozycje i obroty stawów w świecie).
Używane przez clips.py do przeniesienia ruchu na szkielet zawodnika (athlete.js)."""
import numpy as np


def parse(path):
    tok = open(path).read().split()
    i = 0
    joints, stack = [], []

    def joint(name, parent):
        nonlocal i
        j = {"name": name, "parent": parent, "offset": None, "channels": [], "end": False}
        joints.append(j)
        idx = len(joints) - 1
        assert tok[i] == "{"; i += 1
        while tok[i] != "}":
            t = tok[i]
            if t == "OFFSET":
                j["offset"] = np.array([float(x) for x in tok[i + 1:i + 4]]); i += 4
            elif t == "CHANNELS":
                n = int(tok[i + 1]); j["channels"] = tok[i + 2:i + 2 + n]; i += 2 + n
            elif t == "JOINT":
                nm = tok[i + 1]; i += 2; joint(nm, idx)
            elif t == "End":
                i += 2
                e = {"name": name + "_End", "parent": idx, "offset": None, "channels": [], "end": True}
                joints.append(e)
                assert tok[i] == "{"; i += 1
                assert tok[i] == "OFFSET"; e["offset"] = np.array([float(x) for x in tok[i + 1:i + 4]]); i += 4
                assert tok[i] == "}"; i += 1
            else:
                raise ValueError(t)
        i += 1
        return idx

    assert tok[0] == "HIERARCHY" and tok[1] == "ROOT"
    i = 3
    joint(tok[2], -1)
    assert tok[i] == "MOTION"
    nf = int(tok[i + 2]); ft = float(tok[i + 5]); i += 6
    nch = sum(len(j["channels"]) for j in joints)
    data = np.array([float(x) for x in tok[i:i + nf * nch]]).reshape(nf, nch)
    return joints, data, ft


def _rot(axis, a):
    c, s = np.cos(a), np.sin(a)
    n = len(a)
    R = np.zeros((n, 3, 3)); R[:, 0, 0] = R[:, 1, 1] = R[:, 2, 2] = 1
    if axis == "X":
        R[:, 1, 1] = c; R[:, 1, 2] = -s; R[:, 2, 1] = s; R[:, 2, 2] = c
    elif axis == "Y":
        R[:, 0, 0] = c; R[:, 0, 2] = s; R[:, 2, 0] = -s; R[:, 2, 2] = c
    else:
        R[:, 0, 0] = c; R[:, 0, 1] = -s; R[:, 1, 0] = s; R[:, 1, 1] = c
    return R


def fk(joints, data):
    """Zwraca (P, R): P[nazwa] = (N,3) pozycje w świecie, R[nazwa] = (N,3,3) obroty w świecie."""
    N = data.shape[0]
    col = 0
    P, R = {}, {}
    for j in joints:
        loc_R = np.tile(np.eye(3), (N, 1, 1))
        loc_T = np.tile(j["offset"], (N, 1))
        for ch in j["channels"]:
            v = data[:, col]; col += 1
            if ch.endswith("position"):
                loc_T = loc_T.copy(); loc_T[:, "XYZ".index(ch[0])] += v
            else:
                loc_R = loc_R @ _rot(ch[0], np.radians(v))
        if j["parent"] < 0:
            P[j["name"]], R[j["name"]] = loc_T, loc_R
        else:
            pn = joints[j["parent"]]["name"]
            P[j["name"]] = P[pn] + np.einsum("nij,nj->ni", R[pn], loc_T)
            R[j["name"]] = R[pn] @ loc_R
    return P, R
