"""Room B2 textures and the shared matrix data (system python3, Pillow + numpy).

Run:  python3 studio/tex_b2.py      writes studio/tex/b2_atlas.jpg, b2_atlas_mr.png, b2_sheet.jpg, b2_cards.jpg
Import (Blender): the data, the atlas layout and uv helpers need no third-party module; Pillow is loaded inside the
drawing functions only.

Printed words come from week 2.pdf (hlm. 4, 9, 10, 11, 12, 14, 16, 23), Week 1.pdf hlm. 45, js/logic/risk.js and the
asset names of SMKI_V2.plan.json ("RISIKO AWAL", "RISIKO SISA"). The exception note of hlm. 11 and the PDCA stage of each
clause are deliberately not printed (quiz material of desks 2 and 1).
Every canvas is drawn in its natural orientation: millimetres, x to the right, y up, as seen from the front/above.
"""
import math, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')

# Matrix data -----------------------------------------------------------------------------------------------
LIK = [(1, 'Very rare'), (2, 'Rare'), (4, 'Moderate'), (8, 'Often'), (10, 'Very often')]
IMP = [(1, 'Insignificant'), (10, 'Minor'), (50, 'Medium'), (100, 'Large'), (200, 'Very large')]
CATS = [('LOW', 50, '#F1EFE8'), ('MEDIUM', 200, '#F5A890'), ('HIGH', 500, '#FF5638'), ('VERY HIGH', 2000, '#982D1E')]
STATUS = [('Very high', 'within 2 days'), ('High', 'within 3 - 14 days'), ('Moderate', 'above 14 days'), ('Low', 'can be accepted')]
RANGES = ['1-50', '>50 - 200', '>200 - 500', '>500 - 2000']
LAYER_MM = 2.0
SIDE_SPAN = 72.0          # mm of cell height covered by the side strip


def score(r, c):
    return LIK[r][0] * IMP[c][0]


def cat_index(s):
    return next(i for i, (_, mx, _) in enumerate(CATS) if s <= mx)


def height(s):
    """Static cell height in mm: 6 + 18 log10(score), rounded to whole 2 mm layers."""
    return LAYER_MM * round((6 + 18 * math.log10(s)) / LAYER_MM)


BAND_TOP = [height(50), height(200), height(500), SIDE_SPAN]   # 36, 48, 54: category of each layer by its height

# Atlas layout (pixels, origin top-left) --------------------------------------------------------------------
AT = 2048
CELLS = {}
for _r in range(5):
    for _c in range(5):
        CELLS[f'top_r{_r}c{_c}'] = (_c * 200, (4 - _r) * 200, 200, 200)
CELLS.update({
    'dial': (1000, 0, 832, 832),          # 130 mm square around the dial centre
    'side': (1832, 0, 96, 640),           # cell sides, v = 0..72 mm
    'plateL': (0, 1000, 1380, 348),       # likelihood plate 58 x 230 mm, stored rotated 90 deg clockwise
    'plateI': (0, 1348, 2028, 168),       # impact plate 338 x 28 mm
    'ruleA': (0, 1516, 1560, 260),        # 300 x 50 mm
    'ruleB': (0, 1776, 1560, 260),
})
SOLIDS = {   # name: (hex, roughness, metallic)
    'ano': ('#1F1D1B', 0.45, 0.7), 'ano_sl': ('#2A2826', 0.42, 0.7), 'steel': ('#8B9496', 0.30, 1.0),
    'steel_gr': ('#A3ABAD', 0.25, 1.0), 'alu_blast': ('#8B9496', 0.50, 1.0), 'alu_pol': ('#B9BFC0', 0.22, 1.0),
    'heat': ('#FF5638', 0.40, 0.0), 'ink': ('#101111', 0.50, 0.0), 'rubber': ('#151514', 0.90, 0.0),
    'needle': ('#2A2826', 0.40, 0.6), 'pc_edge': ('#D8D5CC', 0.32, 0.0), 'paper': ('#F1EFE8', 0.85, 0.0),
    'gridline': ('#3A3734', 0.50, 0.3), 'steel_dk': ('#5E6467', 0.35, 1.0), 'plate': ('#1F1D1B', 0.45, 0.6),
    'knurl': ('#3A3836', 0.50, 0.8),
}
for _i, _n in enumerate(SOLIDS):
    CELLS[_n] = (1928 + 60 * (_i % 2), 60 * (_i // 2), 60, 60)
CARD_CELLS = {6: (0, 0, 1366, 910)}
for _n, _xy in zip((4, 5, 7, 8, 9, 10), ((1366, 0), (1366, 455), (0, 910), (683, 910), (1366, 910), (0, 1365))):
    CARD_CELLS[_n] = (*_xy, 682, 455)
CARD_CELLS['back'] = (683, 1365, 682, 455)
CARD_CELLS['edge'] = (1366, 1365, 64, 64)
SHEET_PX = (2048, 1448)


def _check(cells, w, h):
    for a, (x1, y1, w1, h1) in cells.items():
        assert x1 + w1 <= w and y1 + h1 <= h, a
        for b, (x2, y2, w2, h2) in cells.items():
            if str(a) < str(b) and x1 < x2 + w2 and x2 < x1 + w1 and y1 < y2 + h2 and y2 < y1 + h1:
                raise AssertionError(f'cells overlap: {a} {b}')


_check(CELLS, AT, AT)
_check(CARD_CELLS, AT, AT)


def uv_rect(name, cells=None, size=AT):
    """(u0, v0, u1, v1) in Blender UV space (v up) for a cell."""
    x, y, w, h = (cells or CELLS)[name]
    return x / size, 1 - (y + h) / size, (x + w) / size, 1 - y / size


def uv_in(name, s, t, cells=None, size=AT, rot=False, inset=0.0):
    """UV of the natural-orientation point (s, t) in 0..1 inside a cell. rot: the cell holds the canvas rotated
    90 deg clockwise (plateL)."""
    u0, v0, u1, v1 = uv_rect(name, cells, size)
    if rot:
        s, t = t, 1 - s
    s = min(max(s, inset), 1 - inset)
    t = min(max(t, inset), 1 - inset)
    return u0 + (u1 - u0) * s, v0 + (v1 - v0) * t


# Drawing ---------------------------------------------------------------------------------------------------
INK = (16, 17, 17)
PAPER = (241, 239, 232)
PRINT_LIGHT = (233, 230, 221)
SS = 2   # canvases are drawn at twice the size and filtered down
FONT_SANS = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
FONT_MONO = '/System/Library/Fonts/SFNSMono.ttf'
_fonts = {}


def hexrgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def font(px, weight=500, mono=False):
    from PIL import ImageFont
    key = (int(px), weight, mono)
    if key not in _fonts:
        f = ImageFont.truetype(FONT_MONO if mono else FONT_SANS, max(4, int(px)))
        if mono:
            f.set_variation_by_axes([max(294, weight), max(294, weight)])
        else:
            f.set_variation_by_axes([32 if px > 60 else 14, weight])
        _fonts[key] = f
    return _fonts[key]


class Canvas:
    """A print area in millimetres (x right, y up) drawn at ppm pixels per millimetre (times SS)."""

    def __init__(self, w_mm, h_mm, ppm, x0=0.0, y0=0.0, bg=PAPER, px=None):
        from PIL import Image, ImageDraw
        self.w, self.h, self.ppm, self.x0, self.y0 = w_mm, h_mm, ppm, x0, y0
        W, H = px if px else (round(w_mm * ppm), round(h_mm * ppm))
        self.out = (W, H)
        self.k = W * SS / w_mm
        self.kv = H * SS / h_mm
        self.im = Image.new('RGB', (W * SS, H * SS), bg)
        self.d = ImageDraw.Draw(self.im, 'RGBA')

    def P(self, x, y):
        return ((x - self.x0) * self.k, (self.h - (y - self.y0)) * self.kv)

    def L(self, mm):
        return mm * self.k

    def rect(self, x0, y0, x1, y1, fill=None, outline=None, width=0.3):
        a, b = self.P(x0, y1), self.P(x1, y0)
        self.d.rectangle([a, b], fill=fill, outline=outline, width=max(1, round(self.L(width))) if outline else 0)

    def line(self, pts, fill=INK, width=0.3):
        self.d.line([self.P(*p) for p in pts], fill=fill, width=max(1, round(self.L(width))))

    def poly(self, pts, fill):
        self.d.polygon([self.P(*p) for p in pts], fill=fill)

    def circle(self, x, y, r, fill=None, outline=None, width=0.3):
        cx, cy = self.P(x, y)
        R = self.L(r)
        self.d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=fill, outline=outline, width=max(1, round(self.L(width))) if outline else 0)

    def text(self, x, y, s, cap, weight=500, fill=INK, anchor='ls', mono=False, track=0.0):
        """Text with its anchor at (x, y) mm; cap = cap height in mm; track = extra letter spacing in mm."""
        f = font(self.L(cap) / (0.70 if mono else 0.727), weight, mono)
        if not track:
            self.d.text(self.P(x, y), s, font=f, fill=fill, anchor=anchor)
            return self.width(s, cap, weight, mono)
        w = self.width(s, cap, weight, mono, track)
        sx = x - (w / 2 if anchor[0] == 'm' else w if anchor[0] == 'r' else 0)
        for ch in s:
            self.d.text(self.P(sx, y), ch, font=f, fill=fill, anchor='l' + anchor[1])
            sx += f.getlength(ch) / self.k + track
        return w

    def width(self, s, cap, weight=500, mono=False, track=0.0):
        f = font(self.L(cap) / (0.70 if mono else 0.727), weight, mono)
        return f.getlength(s) / self.k + track * max(0, len(s) - 1)

    def text_rot(self, x, y, s, cap, angle_deg, weight=500, fill=INK, mono=False, track=0.0):
        """Text centred at (x, y), rotated counter-clockwise by angle_deg (as seen)."""
        from PIL import Image
        f = font(self.L(cap) / (0.70 if mono else 0.727), weight, mono)
        w = int(self.width(s, cap, weight, mono, track) * self.k) + 8
        h = int(self.L(cap) * 2.2) + 8
        tmp = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        from PIL import ImageDraw
        dd = ImageDraw.Draw(tmp)
        sx = 4
        for ch in s if track else [s]:
            dd.text((sx, h / 2), ch, font=f, fill=fill, anchor='lm')
            sx += f.getlength(ch) + track * self.k
        tmp = tmp.rotate(angle_deg, resample=Image.BICUBIC, expand=True)
        cx, cy = self.P(x, y)
        self.im.paste(tmp, (int(cx - tmp.width / 2), int(cy - tmp.height / 2)), tmp)

    def arc_text(self, cx, cy, r, ang_deg, s, cap, weight=600, fill=INK, track=0.0, mono=False):
        """Text centred on the arc of radius r (mm) at angle ang_deg (0 = up, positive = towards the left), letters
        upright away from the centre, reading left to right."""
        f = font(self.L(cap) / (0.70 if mono else 0.727), weight, mono)
        widths = [f.getlength(ch) / self.k + track for ch in s]
        total = sum(widths) - track
        a = math.radians(ang_deg) + total / 2 / r
        for ch, wch in zip(s, widths):
            mid = a - (wch - track) / 2 / r
            x, y = cx - r * math.sin(mid), cy + r * math.cos(mid)
            self.text_rot(x, y, ch, cap, math.degrees(mid), weight, fill, mono)
            a -= wch / r

    def result(self):
        from PIL import Image
        return self.im.resize(self.out, Image.LANCZOS)


def _noise(w, h, cells, seed):
    import numpy as np
    from PIL import Image
    rnd = np.random.default_rng(seed)
    a = rnd.random((cells + 1, max(2, int(cells * w / h) + 1))).astype(np.float32)
    im = Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(im, np.float32) / 255


def _grain(im, amount, seed, cells=60):
    """Low-frequency tone variation plus fine grain, so flat prints do not look synthetic."""
    import numpy as np
    from PIL import Image
    a = np.asarray(im, np.float32)
    n = _noise(im.width, im.height, cells, seed)[..., None] - 0.5
    g = np.random.default_rng(seed + 7).normal(0, 1, a.shape[:2])[..., None]
    a = a * (1 + amount * n) + amount * 18 * g
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def _fibers(im, n, seed, alpha=10, tone=(120, 110, 95)):
    import numpy as np
    from PIL import ImageDraw
    rnd = np.random.default_rng(seed)
    d = ImageDraw.Draw(im, 'RGBA')
    for _ in range(n):
        x, y = rnd.uniform(0, im.width), rnd.uniform(0, im.height)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(2, 9)
        d.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], fill=tone + (alpha,), width=1)


# Cells ------------------------------------------------------------------------------------------------------

def cell_top(r, c):
    s = score(r, c)
    k = cat_index(s)
    bg = hexrgb(CATS[k][2])
    fg = PAPER if k == 3 else INK
    cv = Canvas(40, 40, 5, -20, -20, bg)
    cv.rect(-17.6, -17.6, 17.6, 17.6, outline=fg + (90,), width=0.25)
    cv.text(0, 11.2, f'{LIK[r][0]} × {IMP[c][0]}', 3.0, 500, fg, 'ms', mono=True)
    cap = 11.0 if s < 1000 else 9.0
    cv.text(0, -cap / 2 + 1.2, str(s), cap, 600, fg, 'ms', mono=True)
    cv.text(0, -14.6, CATS[k][0], 2.9, 650, fg, 'ms', track=0.45)
    return _grain(cv.result(), 0.03, 11 + r * 5 + c)


def side_strip():
    import numpy as np
    from PIL import Image
    w, h = CELLS['side'][2], CELLS['side'][3]
    ppm = h / SIDE_SPAN
    img = np.zeros((h, w, 3), np.float32)
    rnd = np.random.default_rng(5)
    for j in range(h):
        z = (h - 0.5 - j) / ppm
        k = next(i for i, t in enumerate(BAND_TOP) if z < t)
        base = np.array(hexrgb(CATS[k][2]), np.float32)
        layer = int(z // LAYER_MM)
        tone = 1 + 0.035 * math.sin(layer * 2.7) - 0.02 * (k == 0)
        img[j] = base * tone * 0.94
    # glue line at every layer: thin dark seam with a slight irregular wander along u
    wander = _noise(w, 64, 8, 9)
    for layer in range(1, int(SIDE_SPAN // LAYER_MM)):
        zc = layer * LAYER_MM
        for i in range(w):
            jj = (SIDE_SPAN - zc) * ppm + (wander[layer % 64, i] - 0.5) * 1.2
            for dj in (-1, 0, 1):
                j = int(jj) + dj
                if 0 <= j < h:
                    wgt = max(0.0, 1 - abs(j + 0.5 - jj) / 1.1)
                    img[j, i] *= 1 - 0.38 * wgt
    img += rnd.normal(0, 2.2, img.shape)
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))


# Dial -------------------------------------------------------------------------------------------------------

def dial():
    cv = Canvas(130, 130, CELLS['dial'][2] / 130, -65, -65, PAPER)
    R0, R1 = 43.0, 62.0

    def wedge(a0, a1, r0, r1, fill):
        pts = []
        for i in range(25):
            a = math.radians(a0 + (a1 - a0) * i / 24)
            pts.append((-r1 * math.sin(a), r1 * math.cos(a)))
        for i in range(25):
            a = math.radians(a1 + (a0 - a1) * i / 24)
            pts.append((-r0 * math.sin(a), r0 * math.cos(a)))
        cv.poly(pts, fill)
    bounds = [80, 40, 0, -40, -80]
    for k in range(4):
        wedge(bounds[k], bounds[k + 1], R0, R1, hexrgb(CATS[k][2]))
    for r in (R0, R1):
        pts = [(-r * math.sin(math.radians(a)), r * math.cos(math.radians(a))) for a in [80 - 160 * i / 80 for i in range(81)]]
        cv.line(pts, INK, 0.3)
    for a in bounds:
        t = math.radians(a)
        ends = (38.5 if a in (40, 0, -40) else R0, R1 + 0.0)
        cv.line([(-ends[0] * math.sin(t), ends[0] * math.cos(t)), (-ends[1] * math.sin(t), ends[1] * math.cos(t))], INK, 0.5)
    for k in range(4):
        mid = 60 - 40 * k
        fg = PAPER if k == 3 else INK
        cv.arc_text(0, 0, 55.6, mid, CATS[k][0], 3.5, 650, fg, track=0.35)
        cv.arc_text(0, 0, 47.6, mid, RANGES[k], 2.6, 560, fg, mono=True)
        t = math.radians(mid)
        cv.line([(-R0 * math.sin(t), R0 * math.cos(t)), (-(R0 - 2.4) * math.sin(t), (R0 - 2.4) * math.cos(t))], INK, 0.45)
    for a, v in zip((40, 0, -40), ('50', '200', '500')):
        t = math.radians(a)
        cv.text_rot(-35.0 * math.sin(t), 35.0 * math.cos(t), v, 2.6, a, 600, INK, mono=True)
    cv.circle(0, 0, 6.5, outline=INK, width=0.3)
    cv.circle(0, 0, 63.6, outline=(16, 17, 17, 140), width=0.25)
    # front half: status legend from hlm. 11
    cv.text(0, -15.5, 'Example of risk status', 2.5, 600, INK, 'ms', track=0.1)
    cv.line([(-36, -17.6), (36, -17.6)], INK, 0.2)
    order = [3, 2, 1, 0]
    for i, k in enumerate(order):
        y = -24.5 - 7.4 * i
        name, due = STATUS[i]
        cv.rect(-40, y - 0.6, -34, y + 3.4, fill=hexrgb(CATS[k][2]), outline=INK, width=0.2)
        cv.text(-31.5, y, name, 2.9, 650, INK, 'ls')
        cv.text(-31.5 + cv.width(name, 2.9, 650) + 1.6, y, '· ' + due, 2.9, 450, INK, 'ls')
    cv.text(0, -57.5, 'week 2.pdf hlm. 10 sampai 11', 1.7, 450, (16, 17, 17, 170), 'ms')
    im = cv.result()
    _fibers(im, 2500, 21)
    return _grain(im, 0.02, 22)


# Plates -----------------------------------------------------------------------------------------------------

def plate_lik():
    """Likelihood plate in natural orientation: 58 wide (x) by 230 long (y), rail side at +x."""
    cv = Canvas(58, 230, CELLS['plateL'][3] / 58, -29, -115, (31, 29, 27), px=(CELLS['plateL'][3], CELLS['plateL'][2]))
    fg = PRINT_LIGHT
    cv.text_rot(-23.2, 0, 'LIKELIHOOD', 4.6, 90, 650, fg, track=1.2)
    for r, (v, name) in enumerate(LIK):
        y = -92 + 46 * r
        cv.text(21.5, y - 4.0, str(v), 8.0, 600, fg, 'rs', mono=True)
        cv.text(21.5, y + 6.2, name, 3.6, 560, fg, 'rs')
        cv.line([(23.5, y), (29.5, y)], fg, 0.5)
    for y in (-110, 110):
        for x in (-22,):
            cv.circle(x + 8, y, 1.6, fill=(70, 68, 64), outline=(12, 12, 12), width=0.2)
    im = _grain(cv.result(), 0.05, 31)
    return im.rotate(-90, expand=True)


def plate_imp():
    cv = Canvas(338, 28, CELLS['plateI'][2] / 338, -169, -14, (31, 29, 27), px=(CELLS['plateI'][2], CELLS['plateI'][3]))
    fg = PRINT_LIGHT
    cv.text(-164, -3.0, 'IMPACT', 4.6, 650, fg, 'ls', track=1.2)
    for c, (v, name) in enumerate(IMP):
        x = -46 + 46 * c
        cv.text(x, -1.2, str(v), 8.0, 600, fg, 'ms', mono=True)
        cv.text(x, -9.4, name, 3.4, 560, fg, 'ms')
        cv.line([(x, 8.8), (x, 14.2)], fg, 0.5)
    for x in (-164, 164):
        cv.circle(x, 9.5, 1.6, fill=(70, 68, 64), outline=(12, 12, 12), width=0.2)
    return _grain(cv.result(), 0.05, 32)


SX = 120.0   # half width of the rule scales; keeps the 2000 label clear of the link pivots at x = 138


def scale_band(cv, y_strip, y_vals, towards):
    """Four equal ordinal sectors with boundary ticks. y_strip = (y0, y1) of the colour strip; towards = +1 when
    the values sit above the strip."""
    y0, y1 = y_strip
    w = SX / 2
    for k in range(4):
        x0 = -SX + w * k
        cv.rect(x0, y0, x0 + w, y1, fill=hexrgb(CATS[k][2]))
        cv.text(x0 + w / 2, (y0 + y1) / 2 - 1.45, CATS[k][0], 2.9, 650, PAPER if k == 3 else INK, 'ms', track=0.4)
    cv.rect(-SX, y0, SX, y1, outline=INK, width=0.25)
    for i, v in enumerate(('1', '50', '200', '500', '2000')):
        x = -SX + w * i
        ya, yb = (y0 - 1.5, y1 + 2.4) if towards > 0 else (y0 - 2.4, y1 + 1.5)
        cv.line([(x, ya), (x, yb)], INK, 0.45)
        cv.text(x, y_vals, v, 2.8, 600, INK, 'ms', mono=True)


def rule_a():
    cv = Canvas(300, 50, CELLS['ruleA'][2] / 300, -150, -25, (233, 231, 224))
    cv.rect(-146, 22.6, 146, 23.8, fill=(255, 86, 56))
    scale_band(cv, (15.0, 20.8), 8.6, -1)
    cv.text(-SX, -15.0, 'RISIKO AWAL', 6.0, 680, INK, 'ls', track=0.6)
    cv.text(SX, -15.0, 'week 2.pdf hlm. 10', 2.2, 450, (16, 17, 17, 190), 'rs')
    for x in (-138, 138):
        cv.circle(x, 0, 5.2, outline=(16, 17, 17, 60), width=0.2)
    return _grain(cv.result(), 0.02, 41)


def rule_b():
    cv = Canvas(300, 50, CELLS['ruleB'][2] / 300, -150, -25, (233, 231, 224))
    scale_band(cv, (-20.8, -15.0), -11.6, 1)
    cv.text(-SX, 16.8, 'RISIKO SISA', 4.5, 680, INK, 'ls', track=0.5)
    cv.text(-SX + cv.width('RISIKO SISA', 4.5, 680, track=0.5) + 3, 16.8, '· Residual risk', 4.5, 450, INK, 'ls')
    cv.text(SX, 16.8, 'week 2.pdf hlm. 12 dan 14', 2.2, 450, (16, 17, 17, 190), 'rs')
    names = [('Risk Avoidance', '(Avoid)'), ('Reducing Risk', '(Reduction)'), ('Transferring Risk', '(Transfer)'), ('Accepting Risk', '(Acceptance)')]
    bw = SX / 2
    for i, (a, b) in enumerate(names):
        x0 = -SX + bw * i + 0.8
        cv.rect(x0, -5.4, x0 + bw - 1.6, 12.4, outline=INK, width=0.3)
        cv.text(x0 + (bw - 1.6) / 2, 5.0, a, 3.4, 620, INK, 'ms')
        cv.text(x0 + (bw - 1.6) / 2, -2.6, b, 3.4, 450, INK, 'ms')
    for x in (-138, 138):
        cv.circle(x, 0, 5.2, outline=(16, 17, 17, 60), width=0.2)
    return _grain(cv.result(), 0.02, 42)


# Sheet (A4 landscape, natural orientation) -----------------------------------------------------------------

def sheet():
    cv = Canvas(297, 210, SHEET_PX[0] / 297, -148.5, -105, PAPER, px=SHEET_PX)
    # left half: risk analysis (hlm. 9) and the threat table excerpt (hlm. 16)
    x0 = -138
    cv.text(x0, 89, 'Risk Analysis', 5.0, 680, INK)
    items = ['Risk identification', 'Identification of asset', 'Identification of threats', 'Identification of existing controls',
             'Identification of vulnerabilities', 'Identification and assessment of consequences',
             'Assessment of the likelihood of occurring an incident', 'Establishing level of the calculated risk']
    for i, s in enumerate(items):
        y = 77 - 7.4 * i
        cv.circle(x0 + 1.3, y + 1.7, 0.85, fill=INK)
        cv.text(x0 + 5.0, y, s, 3.6, 450, INK)
    ty = 12
    cv.text(x0, ty, 'Information security risk', 4.2, 650, INK)
    cols = [x0, x0 + 31, x0 + 66, x0 + 130]
    cv.rect(cols[0], ty - 13.5, cols[3], ty - 4.5, fill=(226, 223, 214))
    for j, h in enumerate(('Security Area', 'Threat', 'Vulnerability')):
        cv.text(cols[j] + 1.8, ty - 10.6, h, 3.2, 650, INK)
    rows = [('Software', 'Abuse of rights', ['No "logout" when leaving', 'the workstation']),
            ('Site', ['Loss of power', 'supply'], 'Unstable power grid')]
    y = ty - 13.5
    for a, b, c in rows:
        y1 = y - 14.5
        for j, cell in enumerate((a, b, c)):
            lines = cell if isinstance(cell, list) else [cell]
            for li, s in enumerate(lines):
                cv.text(cols[j] + 1.8, y - 5.8 - 5.0 * li, s, 3.3, 450, INK)
        cv.line([(cols[0], y1), (cols[3], y1)], INK, 0.2)
        y = y1
    for x in cols:
        cv.line([(x, ty - 4.5), (x, y)], INK, 0.2)
    cv.line([(cols[0], ty - 4.5), (cols[3], ty - 4.5)], INK, 0.3)
    cv.text(x0, y - 7, 'Contoh slide, dua dari sembilan baris.', 2.4, 450, (16, 17, 17, 170))
    # right half: the flat 5 x 5 projection (hlm. 10), rows from the bottom like the topography
    X0 = 8.0
    cv.text(X0, 89, 'Example of risk evaluation', 5.0, 680, INK)
    lab_w, cw, rh = 32.0, 20.0, 12.4
    tx = X0 + lab_w
    top = 70.0
    cv.text(tx + cw * 2.5, top + 7.0, 'IMPACT', 3.0, 650, INK, 'ms', track=0.8)
    for c, (v, name) in enumerate(IMP):
        cx = tx + cw * (c + 0.5)
        cv.text(cx, top + 1.6, name, 2.6, 560, INK, 'ms')
        cv.text(cx, top - 2.8, f'({v})', 2.6, 450, INK, 'ms', mono=True)
    cv.text_rot(X0 + 2.0, top - 5 - rh * 2.5, 'LIKELIHOOD', 2.8, 90, 650, INK, track=0.8)
    grid_top = top - 5.0
    for i in range(5):
        r = 4 - i
        y1 = grid_top - rh * i
        v, name = LIK[r]
        cv.text(tx - 1.6, y1 - rh / 2 - 1.3, f'{name} ({v})', 2.7, 520, INK, 'rs')
        for c in range(5):
            s = score(r, c)
            k = cat_index(s)
            x = tx + cw * c
            cv.rect(x, y1 - rh, x + cw, y1, fill=hexrgb(CATS[k][2]))
            cv.text(x + cw / 2, y1 - rh / 2 - 1.8, str(s), 3.6, 600, PAPER if k == 3 else INK, 'ms', mono=True)
    gb = grid_top - rh * 5
    for i in range(6):
        cv.line([(tx + cw * i, grid_top), (tx + cw * i, gb)], INK, 0.25)
        cv.line([(tx, grid_top - rh * i), (tx + cw * 5, grid_top - rh * i)], INK, 0.25)
    cv.text(X0, gb - 9.0, 'Risk Score Criteria: LOW (1-50); MEDIUM (>50 - 200);', 3.2, 500, INK)
    cv.text(X0, gb - 14.6, 'HIGH (>200 - 500); VERY HIGH (>500 - 2000).', 3.2, 500, INK)
    lx = X0
    for k in range(4):
        cv.rect(lx, gb - 25.0, lx + 5.5, gb - 20.6, fill=hexrgb(CATS[k][2]), outline=INK, width=0.2)
        lx += 7.2 + cv.text(lx + 7.2, gb - 24.8, CATS[k][0], 2.9, 620, INK) + 6
    # footer
    cv.line([(-138, -91), (138, -91)], (16, 17, 17, 90), 0.2)
    cv.text(-138, -96.5, 'Ilustrasi meja 2. Isi dari week 2.pdf hlm. 9, 10, dan 16.', 2.4, 450, (16, 17, 17, 200))
    cv.text(138, -96.5, 'Baris kemungkinan disusun dari bawah; slide menaruh Very rare di atas.', 2.4, 450, (16, 17, 17, 200), 'rs')
    im = cv.result()
    _fibers(im, 26000, 51, 9)
    return _grain(im, 0.025, 52, 30)


# Clause cards ----------------------------------------------------------------------------------------------
CLAUSES = {
    4: ('Context of organization', ['4.1  Understanding organization and its context', '4.2  Understanding the needs and expectations of',
                                    '       interested parties', '4.3  Determining the scope', '4.4  ISMS']),
    5: ('Leadership', ['5.1  Leadership and Commitment', '5.2  Policy', '5.3  Organizational Roles, responsibilities and',
                       '       authorities']),
    6: ('Planning', []),
    7: ('Support', ['7.1  Resources', '7.2  Competence', '7.3  Awareness', '7.4  Communication', '7.5  Documented information']),
    8: ('Operation', ['8.1  Operational planning and control', '8.2  Information security risk assessment',
                      '8.3  Information security risk treatment']),
    9: ('Performance Evaluation', ['9.1  Monitoring, measurement, analysis and evaluation', '9.2  Internal audit',
                                   '9.3  Management review']),
    10: ('Improvement', ['10.1  Continual improvement', '10.2  Nonconformity and corrective action']),
}
CARD_BG = (228, 230, 226)
THUMB_X, THUMB_R = 66.0, 9.0


def card_head(cv, n):
    cv.rect(-84, 101, -68, 117, fill=INK)
    cv.text(-76, 105.2, str(n), 9.0 if n < 10 else 7.4, 650, PAPER, 'ms', mono=True)
    cv.text(-63, 105.2, CLAUSES[n][0], 6.0, 650, INK)
    cv.line([(-84, 97.5), (84, 97.5)], (16, 17, 17, 120), 0.25)


def card(n):
    x, y, w, h = CARD_CELLS[n]
    cv = Canvas(180, 120, w / 180, -90, 0, CARD_BG, px=(w, h))
    card_head(cv, n)
    if n != 6:
        for i, s in enumerate(CLAUSES[n][1]):
            cv.text(-84, 82 - 8.6 * i, s, 3.4, 480, INK)
        cv.text(84, 5.0, 'Week 1.pdf hlm. 45', 2.2, 450, (16, 17, 17, 170), 'rs')
    else:
        heat = (255, 86, 56)
        # left column: 6.1
        cv.rect(-84, 32, -83, 88, fill=heat)
        cv.text(-80, 82, '6.1', 4.0, 680, INK, mono=True)
        cv.text(-65, 82, 'Actions to address risk', 4.0, 620, INK)
        cv.text(-65, 76.4, 'and opportunities', 4.0, 620, INK)
        subs = [('6.1.1', ['General']), ('6.1.2', ['Information security', 'risk assessment']), ('6.1.3', ['Information security', 'risk treatment'])]
        y = 66.5
        for num, lines in subs:
            cv.text(-80, y, num, 3.4, 600, INK, mono=True)
            for li, s in enumerate(lines):
                cv.text(-59, y - 5.2 * li, s, 3.6, 480, INK)
            y -= 5.2 * len(lines) + 4.4
        # right column: 6.2 with SMART (week 2 hlm. 23) and 6.3
        cv.rect(4, 32, 5, 88, fill=heat)
        cv.text(8, 82, '6.2', 4.0, 680, INK, mono=True)
        cv.text(23, 82, 'ISMS objectives and', 4.0, 620, INK)
        cv.text(23, 76.4, 'planning to achieve them', 4.0, 620, INK)
        for i, (L, word) in enumerate((('S', 'Specific'), ('M', 'Measurable'), ('A', 'Assignable'), ('R', 'Realistic'), ('T', 'Time'))):
            yy = 66.0 - 7.0 * i
            cv.rect(23, yy - 1.4, 28.6, yy + 4.2, outline=INK, width=0.3)
            cv.text(25.8, yy, L, 3.4, 700, INK, 'ms', mono=True)
            cv.text(31.5, yy, word, 3.6, 480, INK)
        cv.text(8, 22, '6.3', 4.0, 680, INK, mono=True)
        cv.text(23, 22, 'Planning of changes', 4.0, 620, INK)
        cv.text(84, 5.0, 'Week 1.pdf hlm. 45 · week 2.pdf hlm. 4 dan 23', 2.2, 450, (16, 17, 17, 170), 'rs')
    im = cv.result()
    return _grain(im, 0.03, 60 + n)


def card_back():
    x, y, w, h = CARD_CELLS['back']
    cv = Canvas(180, 120, w / 180, -90, 0, (222, 225, 221), px=(w, h))
    return _grain(cv.result(), 0.05, 77, 40)


# Write ------------------------------------------------------------------------------------------------------

def make_atlas():
    from PIL import Image
    import numpy as np
    at = Image.new('RGB', (AT, AT), (40, 38, 36))
    for r in range(5):
        for c in range(5):
            x, y, w, h = CELLS[f'top_r{r}c{c}']
            at.paste(cell_top(r, c), (x, y))
    at.paste(dial(), CELLS['dial'][:2])
    at.paste(side_strip(), CELLS['side'][:2])
    at.paste(plate_lik(), CELLS['plateL'][:2])
    at.paste(plate_imp(), CELLS['plateI'][:2])
    at.paste(rule_a(), CELLS['ruleA'][:2])
    at.paste(rule_b(), CELLS['ruleB'][:2])
    for n, (hx, rough, metal) in SOLIDS.items():
        x, y, w, h = CELLS[n]
        at.paste(_grain(Image.new('RGB', (w, h), hexrgb(hx)), 0.04, hash(n) % 1000, 4), (x, y))
    at.save(os.path.join(OUT, 'b2_atlas.jpg'), quality=90, subsampling=0, optimize=True)
    # metallic-roughness (glTF: G = roughness, B = metallic), half resolution
    mr = np.zeros((AT // 2, AT // 2, 3), np.uint8)
    mr[..., 0] = 255

    def fill(name, rough, metal):
        x, y, w, h = [v // 2 for v in CELLS[name]]
        mr[y:y + h, x:x + w, 1] = int(rough * 255)
        mr[y:y + h, x:x + w, 2] = int(metal * 255)
    fill('dial', 0.8, 0.0)
    fill('side', 0.85, 0.0)
    for r in range(5):
        for c in range(5):
            fill(f'top_r{r}c{c}', 0.85, 0.0)
    for n in ('plateL', 'plateI'):
        fill(n, 0.45, 0.6)
    for n in ('ruleA', 'ruleB'):
        fill(n, 0.32, 0.0)
    for n, (hx, rough, metal) in SOLIDS.items():
        fill(n, rough, metal)
    Image.fromarray(mr).save(os.path.join(OUT, 'b2_atlas_mr.png'), optimize=True)


def make_sheet():
    sheet().save(os.path.join(OUT, 'b2_sheet.jpg'), quality=88, subsampling=0, optimize=True)


def make_cards():
    from PIL import Image
    at = Image.new('RGB', (AT, AT), CARD_BG)
    for n in (4, 5, 6, 7, 8, 9, 10):
        at.paste(card(n), CARD_CELLS[n][:2])
    at.paste(card_back(), CARD_CELLS['back'][:2])
    x, y, w, h = CARD_CELLS['edge']
    at.paste(Image.new('RGB', (w, h), (201, 208, 203)), (x, y))
    at.save(os.path.join(OUT, 'b2_cards.jpg'), quality=88, subsampling=0, optimize=True)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    make_atlas()
    make_sheet()
    make_cards()
    print('heights', {s: height(s) for s in sorted({score(r, c) for r in range(5) for c in range(5)})})
    print('bands', BAND_TOP)
    print('wrote b2_atlas.jpg b2_atlas_mr.png b2_sheet.jpg b2_cards.jpg')
