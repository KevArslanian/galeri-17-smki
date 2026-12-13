"""Room B7 textures and the shared site data (system python3, Pillow + numpy).

Run:  python3 studio/tex_b7.py        writes studio/tex/b7_*.jpg / .png
Import (Blender): the data and relief() need numpy only; Pillow is loaded inside the drawing functions.

Everything here is fictional. The building interiors print grey bars. Readable text (rack documents, interview
transcript, workpaper page and tabs) is taken verbatim from data/ucd.json (packet 1), SMKI_V2.plan.json
(workpaper names) and the course workpaper template in ../work/text.json.
Sheet frame: millimetres, centred, X right, Y up (image top = +Y). Sheet 600 x 400 mm.
"""
import json, math, os, re
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')
ROOT = os.path.dirname(HERE)
SHEET_W, SHEET_H = 600.0, 400.0
CREASES = (-150.0, 0.0, 150.0)
ROAD_W = 13.0
DISC_R, DISC_GAP = 10.0, 6.0

# Building footprints: id, centre x, centre y, width, depth (mm). Centres sit on the printed zone sites of
# campus_map.jpg (top row nudged back so the printed disc stays readable in front of the building).
SITES = [
    ('Z01', -210.0, 108.0, 58.0, 40.0),
    ('Z02', -65.0, 118.0, 62.0, 36.0),
    ('Z03', 60.0, 128.0, 48.0, 40.0),
    ('Z04', 212.0, 110.0, 44.0, 38.0),
    ('Z05', -215.0, -120.0, 56.0, 36.0),
    ('Z06', -65.0, -140.0, 46.0, 40.0),
    ('Z07', 65.0, -125.0, 58.0, 38.0),
    ('Z08', 215.0, -130.0, 40.0, 40.0),
]
# Roads, same lines as campus_map.jpg (1200 x 800 frame converted to the centred frame).
ROADS = [
    [(-300, 50), (-100, 40), (100, 70), (300, 50)],
    [(-300, -80), (-50, -70), (300, -100)],
    [(-140, 200), (-130, -200)],
    [(130, 200), (120, -200)],
]


def disc(i):
    _, cx, cy, w, d = SITES[i]
    return (cx, cy - d / 2 - DISC_GAP - DISC_R)


def route():
    d = [disc(i) for i in range(8)]
    return d[:4] + [(262.0, d[3][1]), (262.0, d[7][1])] + [d[7], d[6], d[5], d[4]]


# Relief ---------------------------------------------------------------------------------------------
RELIEF_MAX = 5.0   # mm
HILLS = [(-228, -12, 38, 20, 1.0), (-80, -14, 34, 22, 0.8), (78, -12, 36, 20, 0.9), (222, -10, 34, 22, 0.75),
         (-120, 168, 28, 9, 0.5), (24, 172, 24, 8, 0.45), (150, 174, 26, 8, 0.4), (-262, 172, 22, 9, 0.4)]


def _seg_dist(x, y, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1)
    return np.hypot(x - (ax + t * dx), y - (ay + t * dy))


def _poly_dist(x, y, pts):
    d = None
    for a, b in zip(pts[:-1], pts[1:]):
        s = _seg_dist(x, y, a, b)
        d = s if d is None else np.minimum(d, s)
    return d


def _smooth(d, a, b):
    t = np.clip((d - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def plot_dist(x, y):
    """Distance to the nearest building plot or printed disc (mm, 0 inside)."""
    out = None
    for i, (_, cx, cy, w, d) in enumerate(SITES):
        qx, qy = np.abs(x - cx) - (w / 2 + 3), np.abs(y - cy) - (d / 2 + 3)
        s = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0))
        dx, dy = disc(i)
        s = np.minimum(s, np.maximum(np.hypot(x - dx, y - dy) - DISC_R - 2, 0))
        out = s if out is None else np.minimum(out, s)
    return out


def road_dist(x, y):
    d = None
    for r in ROADS:
        s = _poly_dist(x, y, r)
        d = s if d is None else np.minimum(d, s)
    return np.maximum(d - ROAD_W / 2, 0)


def relief(x, y):
    """Terrain height of the printed sheet in mm (>= 0). Flat on building plots, roads, folds and the border."""
    x = np.asarray(x, float)
    y = np.asarray(y, float)
    h = np.zeros_like(x)
    for cx, cy, sx, sy, a in HILLS:
        h = h + a * np.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))
    h = h + 0.10 * (np.sin(x / 41.0 + 1.0) * np.cos(y / 33.0) + 1.0) * 0.5
    h = h / 1.1
    m = _smooth(plot_dist(x, y), 2, 16) * _smooth(road_dist(x, y), 1, 12)
    edge = np.minimum(np.minimum(x + SHEET_W / 2, SHEET_W / 2 - x), np.minimum(y + SHEET_H / 2, SHEET_H / 2 - y))
    m = m * _smooth(edge, 6, 24)
    for c in CREASES:
        m = m * _smooth(np.abs(x - c), 5, 20)
    return RELIEF_MAX * h * m


# Atlas ------------------------------------------------------------------------------------------------
AT = 2048
CELLS = {}


def _place(name, x, y, w, h):
    CELLS[name] = (x, y, w, h)


for _n, _r in {
    'wall_plaster': (0, 0, 512, 512), 'wall_grey': (512, 0, 512, 512), 'wall_dark': (0, 512, 512, 512),
    'wall_ribs': (512, 512, 512, 512),
    'strip_zones': (1024, 256, 1024, 128), 'strip_nums': (1024, 384, 1024, 128),
    'roof': (1024, 512, 512, 512),
    'steel': (1536, 512, 256, 256), 'ink': (1792, 512, 128, 128), 'heat': (1920, 512, 128, 128),
    'glass': (1792, 640, 128, 128), 'tree': (1920, 640, 128, 128), 'board': (1536, 768, 256, 256),
    'cloth': (1792, 768, 256, 128), 'paper': (1792, 896, 256, 128),
}.items():
    _place(_n, *_r)

WALL_MM = 64.0   # a 512 px wall cell spans 64 mm

for _n, _r in {   # hand-packed below y = 1024
    **{f'tab{i}': (272 * (i % 4), 1024 + 204 * (i // 4), 272, 204) for i in range(7)},
    'sh_plain': (1152, 1024, 192, 272), 'sh_table': (1344, 1024, 192, 272), 'hr_page': (1536, 1024, 192, 272),
    'hr_incomplete': (1728, 1024, 192, 272), 'reader': (1920, 1024, 128, 192), 'tag': (1920, 1216, 128, 64),
    'cont_label': (1920, 1280, 128, 64),
    'status_panel': (1152, 1296, 192, 128), 'req': (1344, 1296, 192, 112), 'slip': (1536, 1296, 192, 112),
    'hr_divider': (0, 1440, 192, 272), 'visit_l': (192, 1440, 192, 272), 'visit_r': (384, 1440, 192, 272),
    'restore': (576, 1440, 192, 272), 'changes': (768, 1440, 192, 272),
    'loanlog': (960, 1440, 272, 192), 'term_screen': (1232, 1440, 272, 192), 'diag1': (1504, 1440, 272, 192),
    'diag2': (1776, 1440, 272, 192),
    'diag3': (0, 1712, 272, 192), **{f'spk{i}': (272 + 136 * (i % 2), 1712 + 136 * (i // 2), 136, 136) for i in range(4)},
    'chron': (656, 1712, 512, 64),
    'pages_edge': (1168, 1712, 512, 64),
}.items():
    _place(_n, *_r)
for _n1, (_x1, _y1, _w1, _h1) in CELLS.items():
    for _n2, (_x2, _y2, _w2, _h2) in CELLS.items():
        if _n1 < _n2 and _x1 < _x2 + _w2 and _x2 < _x1 + _w1 and _y1 < _y2 + _h2 and _y2 < _y1 + _h1:
            raise AssertionError(f'atlas cells overlap: {_n1} {_n2}')
        assert _x1 + _w1 <= AT and _y1 + _h1 <= AT, _n1


def uv_rect(name):
    """(u0, v0, u1, v1) in glTF/Blender UV space (v up) for an atlas cell."""
    x, y, w, h = CELLS[name]
    return x / AT, 1 - (y + h) / AT, (x + w) / AT, 1 - y / AT


# Printing -----------------------------------------------------------------------------------------------
INK = (16, 17, 17)
PAPER = (241, 239, 232)
HEAT = (255, 86, 56)
RED_INK = (152, 45, 30)
STEEL = (139, 148, 150)
GREY = (150, 146, 136)
MAP_PX_W, MAP_PX_H, MAP_BACK = 2048, 1366, 94   # printed area and the blank-paper strip below it


def _font(px, weight=600):
    from PIL import ImageFont
    f = ImageFont.truetype(os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf'), max(4, int(px)))
    f.set_variation_by_axes([32 if px > 60 else 14, weight])
    return f


def _fibers(img, n, seed, alpha=8, tone=(120, 110, 95), scale=1.0):
    from PIL import ImageDraw
    rnd = np.random.default_rng(seed)
    d = ImageDraw.Draw(img, 'RGBA')
    W, H = img.size
    for _ in range(n):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(1.5, 8) * scale
        d.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], fill=tone + (alpha,), width=1)


def _noise(w, h, cells, seed):
    """Smooth value noise in 0..1."""
    from PIL import Image
    rnd = np.random.default_rng(seed)
    a = rnd.random((cells + 1, int(cells * w / h) + 1)).astype(np.float32)
    im = Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(im, np.float32) / 255


_SS = 1   # drawing scale factor (vector layers are drawn at 2x and filtered down)


def _to_px(x, y):
    """Sheet mm to map-pixel coordinates."""
    return ((x + SHEET_W / 2) / SHEET_W * MAP_PX_W * _SS, (SHEET_H / 2 - y) / SHEET_H * MAP_PX_H * _SS)


def make_map():
    from PIL import Image, ImageDraw, ImageFilter
    W, H = MAP_PX_W, MAP_PX_H
    k = W / SHEET_W
    xs = (np.arange(W) + 0.5) / k - SHEET_W / 2
    ys = SHEET_H / 2 - (np.arange(H) + 0.5) / k
    X, Y = np.meshgrid(xs, ys)
    hgt = relief(X, Y)
    base = np.array([234, 231, 222], np.float32)
    tint = (hgt / RELIEF_MAX)[..., None]
    col = base[None, None, :] - tint * np.array([14, 15, 20], np.float32) * 1.0
    col = col + (_noise(W, H, 90, 3)[..., None] - 0.5) * 5
    img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB')
    _fibers(img, 14000, 31, 9)

    # Isolines of the same height field that shapes the mesh.
    step = 0.35
    lev = np.floor(hgt / step).astype(np.int16)
    edge = np.zeros((H, W), bool)
    edge[:, 1:] |= lev[:, 1:] != lev[:, :-1]
    edge[1:, :] |= lev[1:, :] != lev[:-1, :]
    idx = edge & (np.maximum(lev[:, :], 0) % 4 == 0)
    big = Image.fromarray((edge * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    bigi = Image.fromarray((idx * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    a = np.asarray(big, np.float32)[..., None] / 255
    ai = np.asarray(bigi, np.float32)[..., None] / 255
    arr = np.asarray(img, np.float32)
    arr = arr * (1 - 0.55 * a) + np.array([150, 142, 126], np.float32) * 0.55 * a
    arr = arr * (1 - 0.5 * ai) + np.array([92, 86, 74], np.float32) * 0.5 * ai
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), 'RGB')
    global _SS
    _SS = 2
    img = img.resize((W * 2, H * 2), Image.BICUBIC)
    k = k * 2
    d = ImageDraw.Draw(img, 'RGBA')

    def P(pts):
        return [_to_px(*p) for p in pts]

    def line(pts, fill, w_mm, joint='curve'):
        d.line(P(pts), fill=fill, width=max(1, int(round(w_mm * k))), joint=joint)

    # Roads: kerbs, asphalt-white fill, lane centre dashes and edge lines.
    for r in ROADS:
        line(r, (196, 190, 176, 255), ROAD_W + 1.2)
        line(r, (250, 249, 245, 255), ROAD_W)
    for r in ROADS:
        for off in (-ROAD_W / 2 + 1.4, ROAD_W / 2 - 1.4):
            pts = _offset(r, off)
            line(pts, (206, 201, 190, 255), 0.45)
        _dashes(d, r, k, 5.0, 4.0, 0.7, (150, 146, 136, 255))
    # Crossings where the vertical roads meet the horizontal ones.
    for vx in ROADS[2:]:
        for hz in ROADS[:2]:
            p = _cross(vx, hz)
            if p:
                for j in range(-3, 4):
                    cx = p[0] + j * 1.9
                    d.rectangle([*_to_px(cx - 0.55, p[1] + ROAD_W / 2 + 10.5), *_to_px(cx + 0.55, p[1] + ROAD_W / 2 + 6)], fill=(205, 200, 188, 255))
                    d.rectangle([*_to_px(cx - 0.55, p[1] - ROAD_W / 2 - 6), *_to_px(cx + 0.55, p[1] - ROAD_W / 2 - 10.5)], fill=(205, 200, 188, 255))
    # Plots under the buildings: outline and diagonal hatch, printed before the buildings rise.
    for _, cx, cy, w, dd in SITES:
        x0, y0, x1, y1 = cx - w / 2 - 2.5, cy - dd / 2 - 2.5, cx + w / 2 + 2.5, cy + dd / 2 + 2.5
        d.rectangle([*_to_px(x0, y1), *_to_px(x1, y0)], fill=(222, 218, 207, 255))
        t = x0 - (y1 - y0)
        while t < x1:
            _clip_line(d, k, (t, y0), (t + (y1 - y0), y1), (x0, y0, x1, y1), (160, 154, 140, 150), 0.25)
            t += 2.3
        d.rectangle([*_to_px(x0, y1), *_to_px(x1, y0)], outline=INK + (210,), width=max(1, int(0.45 * k)))
    # Route and numbered discs.
    rt = route()
    line(rt, HEAT + (255,), 2.4)
    for i in range(8):
        cx, cy = disc(i)
        d.ellipse([*_to_px(cx - DISC_R, cy + DISC_R), *_to_px(cx + DISC_R, cy - DISC_R)], fill=INK + (255,))
        d.ellipse([*_to_px(cx - DISC_R + 1.1, cy + DISC_R - 1.1), *_to_px(cx + DISC_R - 1.1, cy - DISC_R + 1.1)], outline=PAPER + (90,), width=max(1, int(0.25 * k)))
        d.text(_to_px(cx, cy + 0.2), str(i + 1), font=_font(9.2 * k / 0.727, 780), fill=PAPER + (255,), anchor='mm')
    # Registration marks at the corners.
    for sx in (-1, 1):
        for sy in (-1, 1):
            cx, cy = sx * (SHEET_W / 2 - 9), sy * (SHEET_H / 2 - 9)
            line([(cx - 4, cy), (cx + 4, cy)], INK + (200,), 0.3)
            line([(cx, cy - 4), (cx, cy + 4)], INK + (200,), 0.3)
            d.ellipse([*_to_px(cx - 2, cy + 2), *_to_px(cx + 2, cy - 2)], outline=INK + (200,), width=max(1, int(0.3 * k)))
    # Fold marks: a dark groove line with a pale rub beside it.
    rnd = np.random.default_rng(8)
    for c in CREASES:
        line([(c - 0.25, SHEET_H / 2), (c - 0.25, -SHEET_H / 2)], (92, 86, 74, 70), 0.35)
        line([(c + 0.45, SHEET_H / 2), (c + 0.45, -SHEET_H / 2)], (255, 253, 247, 60), 0.5)
        for _ in range(26):
            y0 = rnd.uniform(-SHEET_H / 2, SHEET_H / 2)
            line([(c, y0), (c, y0 + rnd.uniform(2, 14))], (250, 248, 240, 150), 0.7)
    img = img.resize((W, H), Image.LANCZOS)
    _SS = 1
    # Blank back of the paper below the printed area.
    out = Image.new('RGB', (W, H + MAP_BACK), PAPER)
    out.paste(img, (0, 0))
    back = Image.new('RGB', (W, MAP_BACK), (238, 235, 227))
    _fibers(back, 400, 5, 10)
    out.paste(back, (0, H))
    out.save(os.path.join(OUT, 'b7_map.jpg'), quality=88, subsampling=0)
    print('wrote b7_map.jpg', out.size)


def _offset(pts, off):
    out = []
    for i, p in enumerate(pts):
        a = pts[max(i - 1, 0)]
        b = pts[min(i + 1, len(pts) - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        n = math.hypot(dx, dy)
        out.append((p[0] - dy / n * off, p[1] + dx / n * off))
    return out


def _dashes(d, pts, k, on, off, w_mm, fill):
    s = 0.0
    for a, b in zip(pts[:-1], pts[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        t = (s % (on + off))
        pos = -t
        while pos < L:
            p0, p1 = max(pos, 0), min(pos + on, L)
            if p1 > p0:
                q0 = (a[0] + (b[0] - a[0]) * p0 / L, a[1] + (b[1] - a[1]) * p0 / L)
                q1 = (a[0] + (b[0] - a[0]) * p1 / L, a[1] + (b[1] - a[1]) * p1 / L)
                d.line([_to_px(*q0), _to_px(*q1)], fill=fill, width=max(1, int(w_mm * k)))
            pos += on + off
        s += L


def _cross(v, h):
    (x1, y1), (x2, y2) = v
    for a, b in zip(h[:-1], h[1:]):
        (x3, y3), (x4, y4) = a, b
        den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
        if abs(den) < 1e-9:
            continue
        t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
        u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / den
        if 0 <= t <= 1 and 0 <= u <= 1:
            return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))
    return None


def _clip_line(d, k, a, b, box, fill, w_mm):
    x0, y0, x1, y1 = box
    (ax, ay), (bx, by) = a, b
    t0, t1 = 0.0, 1.0
    for p, q in ((-(bx - ax), ax - x0), ((bx - ax), x1 - ax), (-(by - ay), ay - y0), ((by - ay), y1 - ay)):
        if abs(p) < 1e-12:
            if q < 0:
                return
            continue
        r = q / p
        if p < 0:
            t0 = max(t0, r)
        else:
            t1 = min(t1, r)
    if t0 < t1:
        d.line([_to_px(ax + t0 * (bx - ax), ay + t0 * (by - ay)), _to_px(ax + t1 * (bx - ax), ay + t1 * (by - ay))], fill=fill, width=max(1, int(w_mm * k)))


# Atlas drawing -----------------------------------------------------------------------------------------
ITF = {'0': 'nnwwn', '1': 'wnnnw', '2': 'nwnnw', '3': 'wwnnn', '4': 'nnwnw', '5': 'wnwnn', '6': 'nwwnn', '7': 'nnnww', '8': 'wnnwn', '9': 'nwnwn'}


def _itf(d, x, y, h, digits, narrow, fill):
    seq = 'nnnn'
    for a, b in zip(digits[::2], digits[1::2]):
        for p, q in zip(ITF[a], ITF[b]):
            seq += p + q
    seq += 'wnn'
    cx = x
    for i, c in enumerate(seq):
        w = narrow * (2.6 if c == 'w' else 1)
        if i % 2 == 0:
            d.rectangle([cx, y, cx + w - 0.4, y + h], fill=fill)
        cx += w


def make_atlas():
    from PIL import Image, ImageDraw, ImageFilter
    img = Image.new('RGB', (AT, AT), PAPER)
    mr = np.zeros((AT, AT, 3), np.uint8)
    mr[..., 1], mr[..., 2] = 217, 0
    hh = np.zeros((AT, AT), np.float32)
    d = ImageDraw.Draw(img, 'RGBA')

    def fill(name, rgb, rough, metal=0.0):
        x, y, w, h = CELLS[name]
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=rgb)
        mr[y:y + h, x:x + w, 1] = int(rough * 255)
        mr[y:y + h, x:x + w, 2] = int(metal * 255)

    def cell_noise(name, amp, cells, seed, tone=1.0):
        x, y, w, h = CELLS[name]
        n = _noise(w, h, cells, seed)
        sub = np.asarray(img.crop((x, y, x + w, y + h)), np.float32)
        sub = sub + (n[..., None] - 0.5) * amp * 2 * tone
        img.paste(Image.fromarray(np.clip(sub, 0, 255).astype(np.uint8)), (x, y))
        return n

    # Walls
    for name, rgb, seed in (('wall_plaster', (229, 225, 214), 11), ('wall_grey', (190, 188, 182), 12), ('wall_dark', (74, 76, 76), 13)):
        fill(name, rgb, 0.82)
        x, y, w, h = CELLS[name]
        cell_noise(name, 5, 7, seed)
        n2 = cell_noise(name, 3, 70, seed + 40)
        hh[y:y + h, x:x + w] = n2 * 0.012
    d = ImageDraw.Draw(img, 'RGBA')
    # Formwork seams and tie holes on the grey concrete.
    x, y, w, h = CELLS['wall_grey']
    for j in range(1, 4):
        d.line([(x, y + j * h / 4), (x + w, y + j * h / 4)], fill=(120, 118, 112, 70), width=1)
    for j in range(4):
        for i in range(4):
            cx, cy = x + 64 + i * 128, y + 64 + j * 128
            d.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=(96, 94, 90, 150))
            hh[cy - 3:cy + 3, cx - 3:cx + 3] -= 0.05
    # Dark concrete: wide board marks.
    x, y, w, h = CELLS['wall_dark']
    for j in range(1, 8):
        d.line([(x, y + j * h / 8), (x + w, y + j * h / 8)], fill=(40, 41, 41, 110), width=1)
    # Corrugated cladding: vertical ribs, 2.4 mm pitch.
    fill('wall_ribs', (150, 157, 159), 0.42, 0.85)
    x, y, w, h = CELLS['wall_ribs']
    px = 512 / WALL_MM * 2.4
    col = np.arange(w)
    ph = (col / px) * 2 * math.pi
    wave = np.sin(ph)
    shade = 1 + 0.16 * np.sin(ph + 0.9)
    sub = np.asarray(img.crop((x, y, x + w, y + h)), np.float32) * shade[None, :, None]
    sub += (_noise(w, h, 40, 22)[..., None] - 0.5) * 8
    img.paste(Image.fromarray(np.clip(sub, 0, 255).astype(np.uint8)), (x, y))
    hh[y:y + h, x:x + w] = (wave * 0.16)[None, :]
    d = ImageDraw.Draw(img, 'RGBA')
    # Roof membrane with chips.
    fill('roof', (52, 54, 54), 0.92)
    x, y, w, h = CELLS['roof']
    n = cell_noise('roof', 7, 9, 31)
    rnd = np.random.default_rng(4)
    for _ in range(2600):
        cx, cy = x + rnd.uniform(0, w), y + rnd.uniform(0, h)
        r = rnd.uniform(0.6, 1.8)
        t = int(rnd.uniform(70, 120))
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(t, t, t - 4, 200))
    for i in range(1, 8):
        d.line([(x + i * 64, y), (x + i * 64, y + h)], fill=(30, 31, 31, 110), width=2)
    hh[y:y + h, x:x + w] = _noise(w, h, 120, 33) * 0.08
    # Swatches
    fill('steel', (150, 157, 159), 0.3, 1.0)
    x, y, w, h = CELLS['steel']
    st = np.asarray(Image.fromarray((np.random.default_rng(5).random((h, 6)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
    sub = np.asarray(img.crop((x, y, x + w, y + h)), np.float32) + (st[..., None] - 0.5) * 12
    img.paste(Image.fromarray(np.clip(sub, 0, 255).astype(np.uint8)), (x, y))
    hh[y:y + h, x:x + w] = (st - 0.5) * 0.015
    fill('ink', (24, 25, 25), 0.42, 0.6)
    fill('heat', HEAT, 0.5, 0.0)
    fill('glass', (46, 60, 68), 0.08, 0.3)
    x, y, w, h = CELLS['glass']
    d = ImageDraw.Draw(img, 'RGBA')
    for i in range(h):
        d.line([(x, y + i), (x + w, y + i)], fill=(150, 176, 188, int(120 * (1 - i / h) ** 1.5)), width=1)
    fill('tree', (128, 134, 130), 0.95)
    fill('board', (201, 194, 178), 0.88)
    cell_noise('board', 5, 20, 41)
    d = ImageDraw.Draw(img, 'RGBA')
    x, y, w, h = CELLS['board']
    _fibers_cell(d, x, y, w, h, 900, 7)
    fill('cloth', (38, 38, 37), 0.9)
    x, y, w, h = CELLS['cloth']
    for i in range(0, w, 3):
        d.line([(x + i, y), (x + i, y + h)], fill=(58, 58, 56, 120), width=1)
    for j in range(0, h, 3):
        d.line([(x, y + j), (x + w, y + j)], fill=(24, 24, 23, 120), width=1)
    fill('paper', PAPER, 0.85)
    x, y, w, h = CELLS['paper']
    _fibers_cell(d, x, y, w, h, 500, 8)

    # Strips
    x, y, w, h = CELLS['strip_zones']
    img.paste(Image.open(os.path.join(OUT, 'label_zones.png')).convert('RGB').resize((w, h)), (x, y))
    x, y, w, h = CELLS['strip_nums']
    d.rectangle([x, y, x + w, y + h], fill=PAPER)
    for i in range(8):
        d.rectangle([x + i * 128, y, x + i * 128 + 1, y + h], fill=INK)
        d.text((x + i * 128 + 64, y + 64), f'{i + 1:02d}', font=_font(84, 780), fill=INK, anchor='mm')

    sheets(d, img)
    tab_labels(d)
    # Back-fill roughness for sheet area stays 0.85; glossy screens get lower roughness.
    for name, r in (('term_screen', 0.3), ('reader', 0.15), ('status_panel', 0.5)):
        x, y, w, h = CELLS[name]
        mr[y:y + h, x:x + w, 1] = int(r * 255)
    x, y, w, h = CELLS['pages_edge']
    hh[y:y + h, x:x + w] = (np.arange(h)[:, None] % 2) * 0.05

    img.save(os.path.join(OUT, 'b7_atlas.jpg'), quality=90, subsampling=0)
    Image.fromarray(mr, 'RGB').save(os.path.join(OUT, 'b7_atlas_mr.png'))
    # Normal map (half resolution): tangent space, +Y up in the image sense of glTF.
    gy, gx = np.gradient(hh * (AT / 64.0))      # slopes per mm
    nx, ny = -gx * 1.0, gy * 1.0
    nz = np.ones_like(nx)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    n = np.stack([nx / ln, ny / ln, nz / ln], -1)
    nm = Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8), 'RGB').resize((AT // 2, AT // 2), Image.LANCZOS)
    nm.save(os.path.join(OUT, 'b7_atlas_n.png'))
    print('wrote atlas', img.size)


def _fibers_cell(d, x, y, w, h, n, seed):
    rnd = np.random.default_rng(seed)
    for _ in range(n):
        cx, cy = x + rnd.uniform(0, w), y + rnd.uniform(0, h)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(3, 14)
        d.line([(cx, cy), (min(max(cx + L * math.cos(a), x), x + w), min(max(cy + L * math.sin(a), y), y + h))], fill=(120, 110, 95, 22), width=1)


def sheets(d, img):
    from PIL import ImageDraw
    rnd = np.random.default_rng(12)

    def sheet(name, bg=PAPER):
        x, y, w, h = CELLS[name]
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=bg)
        _fibers_cell(d, x, y, w, h, int(w * h / 90), rnd.integers(1, 99))
        return x, y, w, h

    def bars(x, y, w, n, pitch, th=3, tone=GREY, seed=1, ragged=0.35):
        r = np.random.default_rng(seed)
        for i in range(n):
            ww = w * (1 - r.random() * ragged) if i % 5 != 4 else w * r.uniform(0.2, 0.5)
            d.rectangle([x, y + i * pitch, x + ww, y + i * pitch + th], fill=tone)

    def rule(x, y, w, t=1, fill=INK):
        d.rectangle([x, y, x + w, y + t - 1], fill=fill)

    x, y, w, h = sheet('sh_plain')
    rule(x + 14, y + 30, w - 28, 2)
    bars(x + 14, y + 44, w - 28, 18, 12, 3, seed=2)
    x, y, w, h = sheet('sh_table')
    rule(x + 14, y + 30, w - 28, 2)
    for r in range(16):
        yy = y + 42 + r * 13
        d.rectangle([x + 14, yy + 9, x + w - 14, yy + 9], fill=(205, 200, 188))
        for c in range(3):
            cx = x + 14 + c * 56
            d.rectangle([cx, yy + 3, cx + 12 + (r * 7 + c * 13) % 34, yy + 5], fill=GREY)
    # HR: attendance page with tick boxes.
    x, y, w, h = sheet('hr_page')
    rule(x + 14, y + 28, w - 28, 2)
    for r in range(15):
        yy = y + 40 + r * 14
        d.rectangle([x + 14, yy + 3, x + 14 + 40 + (r * 11) % 30, yy + 5], fill=GREY)
        for c in range(3):
            bx = x + 112 + c * 20
            d.rectangle([bx, yy, bx + 10, yy + 10], outline=INK, width=1)
            d.line([(bx + 2, yy + 5), (bx + 4, yy + 8), (bx + 8, yy + 2)], fill=INK, width=2)
    x, y, w, h = sheet('hr_incomplete')
    rule(x + 14, y + 28, w - 28, 2)
    for r in range(15):
        yy = y + 40 + r * 14
        d.rectangle([x + 14, yy + 3, x + 14 + 40 + (r * 17) % 30, yy + 5], fill=GREY)
        for c in range(3):
            bx = x + 112 + c * 20
            d.rectangle([bx, yy, bx + 10, yy + 10], outline=INK, width=1)
            if (r + c) % 3 or r % 2:
                d.line([(bx + 2, yy + 5), (bx + 4, yy + 8), (bx + 8, yy + 2)], fill=INK, width=2)
            else:
                d.ellipse([bx - 3, yy - 3, bx + 13, yy + 13], outline=RED_INK, width=2)
    x, y, w, h = sheet('hr_divider', (201, 194, 178))
    rule(x + 14, y + 30, w - 60, 2)
    bars(x + 14, y + 44, w - 60, 6, 12, 3, tone=(120, 112, 98), seed=4)
    d.rectangle([x + w - 36, y, x + w - 1, y + 60], fill=(70, 72, 72))
    # Visitor book.
    for name, hl in (('visit_l', None), ('visit_r', 6)):
        x, y, w, h = sheet(name)
        rule(x + 14, y + 26, w - 28, 2)
        for r in range(16):
            yy = y + 36 + r * 14
            d.rectangle([x + 14, yy + 11, x + w - 14, yy + 11], fill=(205, 200, 188))
            for c, off in enumerate((0, 70, 120)):
                d.rectangle([x + 14 + off, yy + 4, x + 14 + off + 22 + (r * 5 + c * 9) % 30, yy + 6], fill=GREY)
            if hl is not None and r == hl:
                d.rectangle([x + 4, yy + 1, x + 9, yy + 10], fill=HEAT)
                d.rectangle([x + 14, yy - 1, x + w - 14, yy + 11], fill=(255, 86, 56, 36))
    # Recovery test sheet.
    x, y, w, h = sheet('restore')
    rule(x + 14, y + 28, w - 28, 2)
    for r in range(14):
        yy = y + 40 + r * 15
        d.rectangle([x + 14, yy, x + 24, yy + 10], outline=INK, width=1)
        d.line([(x + 16, yy + 5), (x + 18, yy + 8), (x + 22, yy + 2)], fill=(20, 95, 80), width=2)
        d.rectangle([x + 32, yy + 3, x + 32 + 50 + (r * 13) % 60, yy + 5], fill=GREY)
        d.rectangle([x + w - 40, yy + 3, x + w - 16, yy + 5], fill=(20, 95, 80, 255) if r % 4 else GREY)
    x, y, w, h = sheet('changes')
    rule(x + 14, y + 28, w - 28, 2)
    for r in range(14):
        yy = y + 40 + r * 15
        d.rectangle([x + 14, yy + 2, x + 14 + 18, yy + 8], fill=INK)
        d.rectangle([x + 44, yy + 3, x + 44 + 40 + (r * 19) % 70, yy + 5], fill=GREY)
        d.rectangle([x + w - 34, yy + 3, x + w - 16, yy + 5], fill=GREY)
        d.rectangle([x + 14, yy + 12, x + w - 14, yy + 12], fill=(205, 200, 188))
    x, y, w, h = sheet('loanlog')
    rule(x + 14, y + 24, w - 28, 2)
    for r in range(11):
        yy = y + 34 + r * 14
        d.rectangle([x + 14, yy + 11, x + w - 14, yy + 11], fill=(205, 200, 188))
        for c, off in enumerate((0, 80, 150, 214)):
            d.rectangle([x + 14 + off, yy + 4, x + 14 + off + 24 + (r * 7 + c * 11) % 26, yy + 6], fill=GREY)
    x, y, w, h = sheet('term_screen', (14, 18, 18))
    d.rectangle([x + 10, y + 10, x + w - 10, y + 12], fill=(70, 78, 78))
    for r in range(11):
        yy = y + 22 + r * 14
        d.rectangle([x + 12, yy, x + 52, yy + 4], fill=(70, 78, 78))
        d.rectangle([x + 66, yy, x + 66 + 70 + (r * 23) % 70, yy + 4], fill=(52, 60, 60))
        d.rectangle([x + w - 50, yy, x + w - 16, yy + 4], fill=(34, 120, 100) if r % 4 else HEAT)
    for i, name in enumerate(('diag1', 'diag2', 'diag3')):
        x, y, w, h = sheet(name)
        rule(x + 12, y + 20, w - 24, 2)
        nodes = [(50, 70), (136, 62), (220, 76), (60, 140), (150, 134), (226, 146)]
        pairs = [(0, 1), (1, 2), (0, 3), (1, 4), (2, 5), (3, 4), (4, 5)]
        if i == 1:
            nodes[4] = (140, 124)
        if i == 2:
            pairs += [(1, 3)]
        for a, b in pairs:
            d.line([(x + nodes[a][0], y + nodes[a][1]), (x + nodes[b][0], y + nodes[b][1])], fill=INK, width=2)
        for nx_, ny_ in nodes:
            d.rectangle([x + nx_ - 16, y + ny_ - 9, x + nx_ + 16, y + ny_ + 9], fill=PAPER, outline=INK, width=2)
            d.rectangle([x + nx_ - 9, y + ny_ - 2, x + nx_ + 9, y + ny_], fill=GREY)
        for k in range(i + 1):
            d.rectangle([x + w - 26 + k * 7, y + 8, x + w - 22 + k * 7, y + 14], fill=INK)
    x, y, w, h = sheet('status_panel', (222, 219, 210))
    for r in range(4):
        for c in range(3):
            bx, by = x + 10 + c * 60, y + 12 + r * 28
            d.rectangle([bx, by, bx + 52, by + 20], fill=PAPER, outline=INK, width=1)
            d.rectangle([bx + 5, by + 8, bx + 5 + 18 + (r * 7 + c * 5) % 22, by + 11], fill=GREY)
            if (r, c) in ((1, 1), (3, 2)):
                d.rectangle([bx + 40, by + 5, bx + 47, by + 15], fill=HEAT)
    x, y, w, h = sheet('req')
    rule(x + 10, y + 14, w - 20, 2)
    bars(x + 10, y + 26, w - 60, 4, 12, 3, seed=9)
    d.rectangle([x + w - 40, y + 24, x + w - 12, y + 40], fill=STEEL)
    d.rectangle([x + w - 40, y + 70, x + w - 12, y + 86], fill=HEAT)
    x, y, w, h = sheet('slip')
    rule(x + 10, y + 14, w - 20, 2)
    bars(x + 10, y + 26, w - 20, 3, 12, 3, seed=10)
    rule(x + 12, y + h - 26, 80, 1)
    d.rectangle([x + w - 52, y + h - 52, x + w - 16, y + h - 18], outline=RED_INK, width=3)
    d.line([(x + w - 46, y + h - 36), (x + w - 22, y + h - 36)], fill=RED_INK, width=3)
    x, y, w, h = sheet('reader', (30, 32, 32))
    d.rectangle([x + 14, y + 14, x + w - 14, y + 84], fill=(12, 16, 16))
    for r in range(4):
        d.rectangle([x + 22, y + 24 + r * 14, x + 22 + 30 + (r * 17) % 40, y + 28 + r * 14], fill=(70, 78, 78))
    d.rectangle([x + 22, y + 70, x + 40, y + 74], fill=(34, 120, 100))
    d.rectangle([x + 20, y + 104, x + w - 20, y + 110], fill=(8, 9, 9))
    d.ellipse([x + 22, y + 140, x + 32, y + 150], fill=HEAT)
    d.ellipse([x + 44, y + 140, x + 54, y + 150], fill=(34, 120, 100))
    d.ellipse([x + 66, y + 140, x + 76, y + 150], fill=(70, 78, 78))
    x, y, w, h = sheet('tag')
    _itf(d, x + 10, y + 12, 28, '00172025', 3.0, INK)
    d.rectangle([x + 10, y + 46, x + 10 + 60, y + 50], fill=GREY)
    x, y, w, h = sheet('cont_label')
    _itf(d, x + 10, y + 10, 24, '20250017', 2.8, INK)
    d.rectangle([x + 10, y + 44, x + 80, y + 48], fill=GREY)
    # Chronology roll: ticks and one marked period.
    x, y, w, h = sheet('chron')
    for i in range(0, w, 4):
        d.line([(x + i, y + h - 1), (x + i, y + h - (9 if i % 32 else 20))], fill=INK, width=1)
    d.rectangle([x + 330, y + 4, x + 392, y + 34], fill=(255, 86, 56, 60))
    d.rectangle([x + 330, y + 4, x + 332, y + 34], fill=HEAT)
    d.rectangle([x + 390, y + 4, x + 392, y + 34], fill=HEAT)
    for i in range(14):
        d.rectangle([x + 8 + i * 36, y + 14, x + 8 + i * 36 + 14 + (i * 7) % 12, y + 17], fill=GREY)
    # Fore-edge of the paper block.
    x, y, w, h = sheet('pages_edge')
    for j in range(h):
        t = 232 - (j * 37 % 17)
        d.line([(x, y + j), (x + w, y + j)], fill=(t, t - 2, t - 9), width=1)


# Readable print ------------------------------------------------------------------------------------------
# b7_print.png carries the four rack documents and the interview transcript of packet 1; b7_workpaper.png the
# workpaper page. Both are plain ink on paper (no fibres), saved as 16-colour PNG so the files stay small and the glyphs sharp.
PT = 2048
PCELLS = {**{f'doc{i}': (512 * i, 0, 512, 779) for i in range(4)},
          'trans': (0, 779, 1904, 1269), 'tray': (1904, 779, 144, 144), 'paper': (1904, 923, 144, 144)}
DOC_MM = (46.0, 70.0)            # paper in a rack slot
TRANS_MM = (210.0, 140.0)        # transcript sheet
PAGE_MM = (186.0, 267.0)         # workpaper page
PAGE_PX = (1426, 2048)
TAB_MM = (24.0, 18.0)            # visible label of a workpaper tab
SPK_MM = (14.0, 14.0)            # transcript speaker tab
COL0_MM, COL_MM = 6.0, 33.0      # transcript columns; centres match the ribbon stops at x = -80 + 33k (+2.5 mm)
RULE = (196, 191, 180)
SOFT = (88, 90, 90)
SPEAKER_INK = (INK, STEEL, (20, 95, 80), RED_INK)
TEMPLATE_E3 = ['ID bukti', 'Sumber / narasumber', 'Metode', 'Uraian bukti objektif', 'Verifikasi / catatan']
TEMPLATE_E4 = ['Finding ID', 'Area / proses', 'Kategori', 'Kriteria / persyaratan', 'Bukti objektif',
               'Pernyataan temuan (condition)', 'Konfirmasi auditee', 'Catatan auditor']
TEMPLATE_KAT = ['Conformity', 'Nonconformity', 'OFI']
TEMPLATE_NC = ("Panduan menulis NC: tuliskan kriteria yang berlaku, kondisi yang ditemukan, dan bukti objektif yang "
               "menunjukkan kesenjangan. Hindari kata-kata penilaian seperti 'buruk', 'tidak profesional', atau "
               "'seharusnya lebih baik' tanpa kriteria dan bukti.")


def uv_print(name):
    x, y, w, h = PCELLS[name]
    return x / PT, 1 - (y + h) / PT, (x + w) / PT, 1 - y / PT


def ucd():
    with open(os.path.join(ROOT, 'data', 'ucd.json'), encoding='utf-8') as fh:
        return json.load(fh)


def workpapers():
    with open(os.path.join(ROOT, 'SMKI_V2.plan.json'), encoding='utf-8') as fh:
        return json.load(fh)['workpapers']


def speakers(pk):
    out = []
    for w in pk['wawancara']:
        if w['pihak'] not in out:
            out.append(w['pihak'])
    return out


def _check_template():
    """Every workpaper string printed here must occur verbatim in the course template."""
    src = os.path.join(ROOT, '..', 'work', 'text.json')
    if not os.path.exists(src):
        print('template text not found, skipped verbatim check')
        return
    with open(src, encoding='utf-8') as fh:
        t = json.load(fh)['Lampiran Tugas/Simulasi Audit/TEMPLATE KERTAS KERJA AUDIT.docx'][0]
    for s in TEMPLATE_E3 + TEMPLATE_E4 + TEMPLATE_KAT + [TEMPLATE_NC, 'No Kelompok:', 'Anggota Kelompok:', 'KERTAS KERJA AUDIT',
                                                          'E3. Audit Evidence Log', 'E4. Audit Finding Report', 'Komponen', 'Isian',
                                                          *[f'EV-0{i}' for i in range(1, 7)]]:
        assert s in t, s


class Pen:
    """Text layout on one canvas; k = px per mm, all positions in px."""

    def __init__(self, d, k, on=True):
        self.d, self.k, self.on = d, k, on   # on=False measures without drawing

    def f(self, em_mm, w=430):
        return _font(em_mm * self.k, w)

    @staticmethod
    def wrap(text, f, width):
        lines = []
        for para in str(text).split('\n'):
            cur = ''
            for word in para.split(' '):
                t = word if not cur else cur + ' ' + word
                if not cur or f.getlength(t) <= width:
                    cur = t
                else:
                    lines.append(cur)
                    cur = word
            lines.append(cur)
        return lines

    def text(self, x, y, s, f, fill=INK, anchor='la'):
        if self.on:
            self.d.text((x, y), s, font=f, fill=fill, anchor=anchor)

    def para(self, x, y, width, s, f, lh, fill=INK, lead=None, lead_f=None):
        """Wrapped paragraph; an optional bold lead-in shares the first line. Returns the y below it."""
        if lead:
            s = lead + ' ' + s
        for i, line in enumerate(self.wrap(s, f, width)):
            if i == 0 and lead and line.startswith(lead):
                self.text(x, y, lead, lead_f, fill)
                self.text(x + lead_f.getlength(lead + ' '), y, line[len(lead) + 1:], f, fill)
            else:
                self.text(x, y, line, f, fill)
            y += lh
        return y

    def rule(self, x0, y, x1, t=1, fill=INK):
        if self.on:
            self.d.rectangle([x0, y, x1, y + t - 1], fill=fill)

    def table(self, x, y, w, rows, f, fb, lh, padx, pady, head=True, widths=None, minh=0, keyf=None, grid=RULE,
              head_bg=(226, 222, 212), frame=SOFT):
        """Auto-width table with wrapped cells. rows[0] is the header when head is set; keyf prints column 0 in
        another weight. Returns (y below the table, column widths)."""
        n = len(rows[0])
        fonts = [[fb if head and i == 0 else f for c in range(n)] for i in range(len(rows))]
        if keyf:
            for i in range(1 if head else 0, len(rows)):
                fonts[i][0] = keyf
        if widths is None:
            mins = [max(fonts[i][c].getlength(wd) for i, r in enumerate(rows) for wd in (str(r[c]).split(' ') or [''])) + 2 * padx for c in range(n)]
            prefs = [max(fonts[i][c].getlength(str(r[c])) for i, r in enumerate(rows)) + 2 * padx for c in range(n)]
            extra = w - sum(mins)
            assert extra >= 0, ('table too wide', rows[0], sum(mins), w)
            span = sum(p - m for p, m in zip(prefs, mins))
            if extra <= span:
                widths = [m + extra * (p - m) / max(span, 1e-6) for p, m in zip(prefs, mins)]
            else:
                widths = [p + (extra - span) * p / sum(prefs) for p in prefs]
        y0 = y
        self.maxlines = 0
        for i, r in enumerate(rows):
            cells = [self.wrap(str(r[c]), fonts[i][c], widths[c] - 2 * padx) if str(r[c]) else [] for c in range(n)]
            self.maxlines = max(self.maxlines, max(len(cl) for cl in cells))
            rh = max(0 if head and i == 0 else minh, max(len(cl) for cl in cells) * lh + 2 * pady)
            if self.on:
                if head and i == 0:
                    self.d.rectangle([x, y, x + w, y + rh], fill=head_bg)
                cx = x
                for c in range(n):
                    yy = y + pady
                    for line in cells[c]:
                        self.text(cx + padx, yy, line, fonts[i][c])
                        yy += lh
                    cx += widths[c]
                self.rule(x, y + rh, x + w, max(1, int(self.k * 0.12)), grid)
            y += rh
        if self.on:
            t = max(1, int(self.k * 0.18))
            self.d.rectangle([x, y0, x + w, y], outline=frame, width=t)
            cx = x
            for c in range(n - 1):
                cx += widths[c]
                self.d.rectangle([cx, y0, cx + max(1, int(self.k * 0.12)) - 1, y], fill=grid)
        return y, widths


def _numbered(s):
    """'1) a. 2) b.' -> ['1) a.', '2) b.']"""
    return [p.strip() for p in re.split(r'\s(?=\d\) )', ' ' + s) if p.strip()]


def _doc_layout(P, x, y, W, doc, pk, s):
    """One rack document; s scales the identity and body type. Returns the y below the content."""
    k = P.k
    m = 2.0 * k
    x0, x1, w = x + m, x + W - m, W - 2 * m
    yy = y + 2.0 * k
    P.text(x0, yy, f"Kelompok {pk['no']} · {pk['area']}", P.f(1.45, 520), SOFT)
    yy += 2.3 * k
    P.rule(x0, yy, x1, max(2, int(0.22 * k)))
    yy += 1.6 * k
    P.text(x0, yy, doc['kode'], P.f(3.1, 760))
    yy += 3.9 * k
    yy = P.para(x0, yy, w, doc['judul'], P.f(2.15, 700), 2.6 * k)
    yy += 0.8 * k
    e = 1.45 * min(s, 1.1)
    ident = [[a, b] for a, b in doc['identitas'].items()]
    yy, _ = P.table(x0, yy, w, ident, P.f(e, 430), None, 1.27 * e * k, 0.6 * k, 0.45 * k, head=False, keyf=P.f(e, 620),
                    frame=RULE)
    yy += 2.0 * k
    isi = doc['isi']
    e = 1.45 * s
    if isinstance(isi[0], str):
        f = P.f(e * 1.12)
        ind = f.getlength('5) ')
        for item in [q for t in isi for q in (_numbered(t) if re.match(r'\d\) ', t) else [t])]:
            num = re.match(r'(\d\)) (.*)', item)
            if num:
                P.text(x0, yy, num.group(1), P.f(e * 1.12, 650))
                yy = P.para(x0 + ind, yy, w - ind, num.group(2), f, 1.32 * e * k)
            else:
                yy = P.para(x0, yy, w, item, f, 1.32 * e * k)
            yy += 0.7 * k
    else:
        yy, _ = P.table(x0, yy, w, isi, P.f(e, 430), P.f(e, 650), 1.26 * e * k, 0.3 * k, 0.5 * k)
    return yy


def draw_doc(d, cell, doc, pk):
    """Largest type scale (identity and body) that fits both the width of every table column and the sheet."""
    x, y, W, H = PCELLS[cell]
    k = W / DOC_MM[0]
    d.rectangle([x, y, x + W - 1, y + H - 1], fill=PAPER)
    for s in (1.4, 1.35, 1.3, 1.25, 1.2, 1.15, 1.1, 1.05, 1.0, 0.95, 0.9):
        M = Pen(d, k, on=False)
        try:
            # A table cell may wrap to two lines at most, so dates and IDs stay on one line where possible.
            if _doc_layout(M, x, y, W, doc, pk, s) < y + H - 2.5 * k and getattr(M, 'maxlines', 0) <= 2:
                break
        except AssertionError:
            continue
    end = _doc_layout(Pen(d, k), x, y, W, doc, pk, s)
    assert end < y + H - 2.0 * k, ('document overflows', doc['kode'])
    return s, (end - y) / k


def draw_transcript(d, pk, root):
    x, y, W, H = PCELLS['trans']
    k = W / TRANS_MM[0]
    P = Pen(d, k)
    d.rectangle([x, y, x + W - 1, y + H - 1], fill=PAPER)
    x0, x1 = x + COL0_MM * k, x + (TRANS_MM[0] - COL0_MM) * k
    yy = y + 5.0 * k
    P.text(x0, yy, f"Ringkasan wawancara pendahuluan · Kelompok {pk['no']} · {pk['area']}", P.f(3.6, 740))
    yy += 4.8 * k
    P.text(x0, yy, 'Universitas Cendekia Digital (UCD), fiktif · ' + pk['lingkup'], P.f(2.4, 450), SOFT)
    yy += 3.8 * k
    P.rule(x0, yy, x1, max(2, int(0.25 * k)))
    top = yy + 2.4 * k
    who = speakers(pk)
    fb, f, lh = P.f(3.6, 720), P.f(3.6, 430), 4.6 * k
    turns = pk['wawancara'][:6]
    M = Pen(d, k, on=False)
    band = max(M.para(0, top + 5.6 * k, (COL_MM - 3.2) * k, t['teks'], f, lh) for t in turns) + 3.0 * k
    for c, turn in enumerate(turns):
        cx = x0 + c * COL_MM * k
        if c:
            d.rectangle([cx - 1, top, cx, band - 1.5 * k], fill=RULE)
        ink = SPEAKER_INK[who.index(turn['pihak'])]
        d.rectangle([cx + 1.6 * k, top + 0.45 * k, cx + 4.6 * k, top + 3.2 * k], fill=ink)
        P.text(cx + 5.6 * k, top, turn['pihak'], fb)
        P.para(cx + 1.6 * k, top + 5.6 * k, (COL_MM - 3.2) * k, turn['teks'], f, lh)
    half = (x0 + x1) / 2
    boxes = ((x0, half - 1.5 * k, 'Pengingat bagi auditor:', root['pengingat'].split(':', 1)[1].strip()),
             (half + 1.5 * k, x1, 'Catatan auditor:', pk['catatan_auditor']))
    fbox, fboxb, lhb = P.f(3.3, 430), P.f(3.3, 720), 4.25 * k
    bottom = max(M.para(0, band + 2.4 * k, bx1 - bx0 - 4.8 * k, body, fbox, lhb, lead=lead, lead_f=fboxb)
                 for bx0, bx1, lead, body in boxes) + 1.6 * k
    for bx0, bx1, lead, body in boxes:
        d.rectangle([bx0, band, bx1, bottom], outline=SOFT, width=max(2, int(0.2 * k)))
        P.para(bx0 + 2.4 * k, band + 2.4 * k, bx1 - bx0 - 4.8 * k, body, fbox, lhb, lead=lead, lead_f=fboxb)
    assert bottom < y + (TRANS_MM[1] - 5) * k, ('transcript overflows', (bottom - y) / k)
    assert root['pengingat'].startswith('Pengingat bagi auditor:')
    print(f'  transcript: columns end {(band - y) / k:.0f} mm, boxes end {(bottom - y) / k:.0f} of {TRANS_MM[1]:.0f} mm')


def _save_print(img, name):
    # Ink on plain paper needs few tones: a 16-colour PNG is smaller than JPEG and keeps glyph edges clean.
    from PIL import Image
    img.quantize(16, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(os.path.join(OUT, name), optimize=True)
    print('wrote', name, img.size, os.path.getsize(os.path.join(OUT, name)) // 1024, 'KB')


def make_print():
    from PIL import Image, ImageDraw
    data = ucd()
    pk = data['paket'][0]
    img = Image.new('RGB', (PT, PT), PAPER)
    d = ImageDraw.Draw(img, 'RGBA')
    for i, doc in enumerate(pk['dokumen']):
        sc, used = draw_doc(d, f'doc{i}', doc, pk)
        print(f"  {doc['kode']}: type scale {sc:.2f}, {used:.1f} of {DOC_MM[1]:.0f} mm used")
    draw_transcript(d, pk, data)
    x, y, w, h = PCELLS['tray']
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=(74, 76, 76))
    _save_print(img, 'b7_print.png')


def make_workpaper():
    from PIL import Image, ImageDraw
    _check_template()
    W, H = PAGE_PX
    k = W / PAGE_MM[0]
    img = Image.new('RGB', (W, H), PAPER)
    d = ImageDraw.Draw(img, 'RGBA')
    P = Pen(d, k)
    x0, x1 = 16 * k, (PAGE_MM[0] - 10) * k
    w = x1 - x0
    y = 12 * k
    f, fb = P.f(3.0, 430), P.f(3.0, 700)
    for label, xs, xe in (('No Kelompok:', x0, x0 + 58 * k), ('Anggota Kelompok:', x0 + 66 * k, x1)):
        P.text(xs, y, label, fb)
        P.rule(xs + fb.getlength(label + ' '), y + 3.6 * k, xe, max(1, int(0.15 * k)), SOFT)
    y += 9 * k
    P.text(x0, y, 'KERTAS KERJA AUDIT', P.f(6.4, 780))
    y += 8.6 * k
    P.rule(x0, y, x1, max(2, int(0.3 * k)))
    y += 5 * k
    P.text(x0, y, 'E3. Audit Evidence Log', P.f(4.4, 740))
    y += 6.4 * k
    rows = [TEMPLATE_E3] + [[f'EV-0{i}', '', '', '', ''] for i in range(1, 7)]
    y, _ = P.table(x0, y, w, rows, f, P.f(2.9, 700), 3.7 * k, 1.4 * k, 1.2 * k, minh=11.5 * k,
                   widths=[w * r for r in (0.13, 0.22, 0.14, 0.29, 0.22)], keyf=P.f(3.0, 600))
    y += 8 * k
    P.text(x0, y, 'E4. Audit Finding Report', P.f(4.4, 740))
    y += 6.4 * k
    rows = [['Komponen', 'Isian']] + [[s, ''] for s in TEMPLATE_E4]
    yt = y
    y, widths = P.table(x0, y, w, rows, P.f(3.3), P.f(3.1, 700), 4.0 * k, 1.4 * k, 1.2 * k, minh=9.8 * k, widths=[w * 0.38, w * 0.62],
                        keyf=P.f(3.3, 600))
    # Tick boxes of the Kategori row, as in the template (header row is one line high).
    ry = yt + (4.0 + 2.4) * k + (9.8 * k) * 2 + 1.2 * k
    f = P.f(3.3)
    bx = x0 + widths[0] + 1.4 * k
    for s in TEMPLATE_KAT:
        d.rectangle([bx, ry + 0.5 * k, bx + 3.2 * k, ry + 3.7 * k], outline=INK, width=max(2, int(0.22 * k)))
        P.text(bx + 4.2 * k, ry, s, f)
        bx += 4.2 * k + f.getlength(s) + 5 * k
    y += 6 * k
    y = P.para(x0, y, w, TEMPLATE_NC[len('Panduan menulis NC:') + 1:], P.f(3.4, 430), 4.5 * k, lead='Panduan menulis NC:',
               lead_f=P.f(3.4, 700))
    assert y < (PAGE_MM[1] - 8) * k, ('page overflows', y / k)
    print(f'  workpaper uses {y / k:.0f} of {PAGE_MM[1]:.0f} mm')
    _save_print(img, 'b7_workpaper.png')


def tab_labels(d):
    """Workpaper index tabs (code and form name) and transcript speaker tabs, drawn into the main atlas."""
    for i, wp in enumerate(workpapers()):
        x, y, w, h = CELLS[f'tab{i}']
        k = w / TAB_MM[0]
        P = Pen(d, k)
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=PAPER)
        P.text(x + 1.6 * k, y + 1.2 * k, wp['id'], P.f(5.0, 780))
        end = P.para(x + 1.6 * k, y + 7.6 * k, (TAB_MM[0] - 2.6) * k, wp['name'], P.f(2.6, 560), 3.05 * k)
        assert end < y + h - 0.4 * k, ('tab label overflows', wp['id'])
    pk = ucd()['paket'][0]
    for i, s in enumerate(speakers(pk)[:3] + ['Pengingat']):
        x, y, w, h = CELLS[f'spk{i}']
        k = w / SPK_MM[0]
        P = Pen(d, k)
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=PAPER)
        if i < 3:
            d.rectangle([x + 1.2 * k, y + 2.0 * k, x + 4.0 * k, y + 4.2 * k], fill=SPEAKER_INK[i])
        P.para(x + 1.2 * k, y + 5.4 * k, 11.4 * k, s, P.f(2.15, 680), 2.6 * k)


if __name__ == '__main__':
    make_map()
    make_atlas()
    make_print()
    make_workpaper()
