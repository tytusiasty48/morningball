"""Tekstury parkietu tablicy trenera (⏱️ Ostatnie 2 minuty), generowane proceduralnie — własne, bez cudzych grafik.
Uruchamiane ręcznie (potrzebny numpy i Pillow): python3 src/textures.py  →  src/wood.jpg, src/parquet.jpg.
Obraz pokrywa cały viewBox tablicy: x od -60 do 1000, y od -64 do 544 (1/10 stopy; boisko 0–940 × 0–500)."""
import os
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
S = 1.2                       # pikseli na jednostkę
VX, VY, VW, VH = -60, -64, 1060, 608
W, H = int(VW * S), int(VH * S)
OX, OY = -VX * S, -VY * S     # punkt (0,0) boiska w pikselach


def _grain(rng, axis):
    shp = (H, max(2, W // 12)) if axis == 0 else (max(2, H // 12), W)
    g = rng.normal(0, 1, shp).astype(np.float32)
    gi = Image.fromarray(((g - g.min()) / (g.max() - g.min()) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    return np.asarray(gi.filter(ImageFilter.GaussianBlur(0.5)), np.float32) / 255 - 0.5


def _finish(img, rng):
    """Drobny szum, dwa odbicia świateł hali i lekka winieta."""
    img *= (1 + rng.normal(0, 1, (H, W)).astype(np.float32)[..., None] * 0.012)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    blob = lambda cx, cy, rx, ry, a: a * np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2))
    gl = blob(W * 0.30, H * 0.40, W * 0.24, H * 0.32, 0.16) + blob(W * 0.71, H * 0.56, W * 0.21, H * 0.30, 0.13)
    img = img * (1 - gl[..., None]) + 255 * gl[..., None]
    img *= (1 - 0.10 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2))[..., None]
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))


def maple(seed=22, base=(228, 195, 143)):
    """Jasny klon: deski wzdłuż boiska, przesunięte łączenia, słoje (base: kolor drewna, np. szare dla Dallas)."""
    rng = np.random.default_rng(seed)
    img = np.zeros((H, W, 3), np.float32)
    base = np.array(base, np.float32)
    y, sh = 0.0, 5.5 * S
    while y < H:
        y1 = min(H, int(round(y + sh)))
        x = -rng.uniform(0, 300 * S)
        while x < W:
            L = rng.uniform(140, 360) * S
            tone, warm = 1 + rng.normal(0, 0.028), rng.normal(0, 0.015)
            x0, x1 = int(max(0, x)), int(min(W, x + L))
            img[int(y):y1, x0:x1] = base * tone * np.array([1 + warm, 1, 1 - warm * 1.5])
            if 0 < x1 < W:
                img[int(y):y1, max(0, x1 - 1):x1] *= 0.9
            x += L
        img[max(0, y1 - 1):y1, :] *= 0.95
        y += sh
    img *= (1 + _grain(rng, 0)[..., None] * 0.09)
    return _finish(img, rng)


def parquet(seed=6):
    """Mozaika (jak w Bostonie): kwadraty 5 × 5 stóp z pięciu deszczułek, na przemian poziomo i pionowo."""
    rng = np.random.default_rng(seed)
    img = np.zeros((H, W, 3), np.float32)
    base = np.array([214, 160, 98], np.float32)
    sq, ns = 50 * S, 5
    sw = sq / ns
    gh, gv = _grain(rng, 0), _grain(rng, 1)
    for i in range(int(np.floor(-OX / sq)) - 1, int(W / sq) + 2):
        for j in range(int(np.floor(-OY / sq)) - 1, int(H / sq) + 2):
            x0, y0, horiz = OX + i * sq, OY + j * sq, (i + j) % 2 == 0
            for s in range(ns):
                tone, warm = 1 + rng.normal(0, 0.05), rng.normal(0, 0.025)
                c = base * tone * np.array([1 + warm, 1, 1 - warm * 1.6])
                xa, xb, ya, yb = (x0, x0 + sq, y0 + s * sw, y0 + (s + 1) * sw) if horiz else (x0 + s * sw, x0 + (s + 1) * sw, y0, y0 + sq)
                xa, xb, ya, yb = [int(round(v)) for v in (xa, xb, ya, yb)]
                xa, ya, xb, yb = max(0, xa), max(0, ya), min(W, xb), min(H, yb)
                if xa >= xb or ya >= yb:
                    continue
                img[ya:yb, xa:xb] = c * (1 + (gh if horiz else gv)[ya:yb, xa:xb][..., None] * 0.16)
                if horiz:
                    img[max(0, yb - 1):yb, xa:xb] *= 0.88
                else:
                    img[ya:yb, max(0, xb - 1):xb] *= 0.88
            xi, yi = int(round(x0)), int(round(y0))
            if 0 <= xi < W:
                img[max(0, yi):min(H, int(round(y0 + sq))), xi:xi + 1] *= 0.8
            if 0 <= yi < H:
                img[yi:yi + 1, max(0, xi):min(W, int(round(x0 + sq)))] *= 0.8
    return _finish(img, rng)


def herringbone(seed=11):
    """Szara jodełka (jak w Brooklynie): pasy po 2 stopy, deszczułki pod kątem, na przemian w dwie strony."""
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    w, s = 20 * S, 7 * S
    c = np.floor((yy - OY) / w)  # pasy wzdłuż boiska, jodełka „rośnie” w poprzek
    u = (yy - OY) - c * w
    v = (xx - OX) + np.where(c % 2 == 0, u, w - u)
    k = np.floor(v / s)
    tones = 1 + rng.normal(0, 0.06, 4096).astype(np.float32)
    idx = ((c.astype(np.int64) * 7919 + k.astype(np.int64) * 104729) % 4096)
    base = np.array([150, 138, 124], np.float32)
    img = base[None, None, :] * tones[idx][..., None]
    edge = ((v / s) - k < 0.08) | (u < 1)
    img[edge] *= 0.82
    img *= (1 + _grain(rng, 0)[..., None] * 0.06)
    return _finish(img, rng)


def vplank(seed=8):
    """Pionowe deski (jak w Memphis): szerokie deski w poprzek boiska, wyraźnie jaśniejsze i ciemniejsze na przemian,
    łączenia na trzech wysokościach, każda deska trochę przesunięta."""
    rng = np.random.default_rng(seed)
    img = np.zeros((H, W, 3), np.float32)
    base = np.array([226, 172, 112], np.float32)
    pw = 12 * S
    x, i = 0.0, 0
    while x < W:
        x1 = min(W, int(round(x + pw)))
        cuts = [0, int(OY + 165 * S), int(OY + 335 * S), H]  # dwa łączenia przez całą szerokość boiska (jak na wzorze)
        for ya, yb in zip(cuts, cuts[1:]):
            ks = sorted([ya, yb] + ([int(rng.uniform(ya + 30 * S, yb - 30 * S))] if rng.random() < 0.5 else []))
            for y0, y1 in zip(ks, ks[1:]):
                tone, warm = 1 + rng.normal(0, 0.075), rng.normal(0, 0.02)
                img[y0:y1, int(x):x1] = base * tone * np.array([1 + warm, 1, 1 - warm * 1.6])
                img[max(0, y1 - 1):y1, int(x):x1] *= 0.86
        img[:, max(0, x1 - 1):x1] *= 0.9
        x += pw
        i += 1
    img *= (1 + _grain(rng, 1)[..., None] * 0.12)
    return _finish(img, rng)


def weave(seed=14):
    """Plecionka (jak w Orlando): jasny klon w kwadratach 4,4 × 4,4 stopy, w każdym 6 deszczułek, kierunek na przemian
    (z kilkoma odwróconymi kwadratami), wyraźne cienkie, różowobrązowe szczeliny między deszczułkami."""
    rng = np.random.default_rng(seed)
    img = np.zeros((H, W, 3), np.float32)
    base = np.array([236, 206, 160], np.float32)
    seam = np.array([196, 146, 116], np.float32)
    sq, ns = 44 * S, 6
    sw = sq / ns
    gh, gv = _grain(rng, 0), _grain(rng, 1)
    for i in range(int(np.floor(-OX / sq)) - 1, int(W / sq) + 2):
        for j in range(int(np.floor(-OY / sq)) - 1, int(H / sq) + 2):
            x0, y0 = OX + i * sq, OY + j * sq
            horiz = ((i + j) % 2 == 0) != (rng.random() < 0.18)
            for k in range(ns):
                tone, warm = 1 + rng.normal(0, 0.022), rng.normal(0, 0.012)
                c = base * tone * np.array([1 + warm, 1, 1 - warm * 1.5])
                xa, xb, ya, yb = (x0, x0 + sq, y0 + k * sw, y0 + (k + 1) * sw) if horiz else (x0 + k * sw, x0 + (k + 1) * sw, y0, y0 + sq)
                xa, xb, ya, yb = [int(round(v)) for v in (xa, xb, ya, yb)]
                xa, ya, xb, yb = max(0, xa), max(0, ya), min(W, xb), min(H, yb)
                if xa >= xb or ya >= yb:
                    continue
                img[ya:yb, xa:xb] = c * (1 + (gh if horiz else gv)[ya:yb, xa:xb][..., None] * 0.08)
                if horiz:
                    img[max(0, yb - 1):yb, xa:xb] = seam
                else:
                    img[ya:yb, max(0, xb - 1):xb] = seam
            xi, yi = int(round(x0)), int(round(y0))
            if 0 <= xi < W:
                img[max(0, yi):min(H, int(round(y0 + sq))), xi:xi + 1] = seam
            if 0 <= yi < H:
                img[yi:yi + 1, max(0, xi):min(W, int(round(x0 + sq)))] = seam
    return _finish(img, rng)


if __name__ == "__main__":
    maple().save(os.path.join(HERE, "wood.jpg"), quality=78, optimize=True, progressive=True)
    parquet().save(os.path.join(HERE, "parquet.jpg"), quality=78, optimize=True, progressive=True)
    herringbone().save(os.path.join(HERE, "herringbone.jpg"), quality=72, optimize=True, progressive=True)
    maple(33, (190, 192, 196)).save(os.path.join(HERE, "graywood.jpg"), quality=74, optimize=True, progressive=True)
    vplank().save(os.path.join(HERE, "vplank.jpg"), quality=76, optimize=True, progressive=True)
    weave().save(os.path.join(HERE, "weave.jpg"), quality=78, optimize=True, progressive=True)
    for f in ("wood.jpg", "parquet.jpg", "herringbone.jpg", "graywood.jpg", "vplank.jpg", "weave.jpg"):
        print(f, os.path.getsize(os.path.join(HERE, f)))
