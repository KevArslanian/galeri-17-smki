"""Card P-17 print and surface textures, rasterised with Pillow (system python3).

All content is fictional ("Latihan fiktif P-17"). The card must not show the later reveal
(4 Mei 12.00, 28 jam, 4 jam). Font: Inter (SIL OFL 1.1), from the local font folder.
Run: python3 studio/textures_card.py
"""
import math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')
FONT = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
INK, PAPER, HEAT, RED_INK, STEEL = (16, 17, 17), (241, 239, 232), (255, 86, 56), (152, 45, 30), (139, 148, 150)
CARD_W, CARD_H = 85.60, 53.98
SS = 2  # supersampling


def font(size_px, weight=400, opsz=None):
    f = ImageFont.truetype(FONT, max(4, int(round(size_px))))
    f.set_variation_by_axes([opsz or (32 if size_px > 60 else 14), weight])
    return f


class Sheet:
    def __init__(self, w_mm, h_mm, px_w, bg):
        self.k = px_w * SS / w_mm
        self.img = Image.new('RGB', (int(round(px_w * SS)), int(round(h_mm * self.k))), bg)
        self.d = ImageDraw.Draw(self.img, 'RGBA')

    def p(self, x, y):
        return (x * self.k, y * self.k)

    def line(self, pts, fill, w_mm):
        self.d.line([self.p(*q) for q in pts], fill=fill, width=max(1, int(round(w_mm * self.k))), joint='curve')

    def rect(self, x0, y0, x1, y1, fill):
        self.d.rectangle([*self.p(x0, y0), *self.p(x1, y1)], fill=fill)

    def text(self, x, y, s, cap_mm, fill, weight=400, anchor='ls', tracking=0.0):
        # cap_mm is the cap height; Inter cap height is about 0.727 em.
        f = font(cap_mm / 0.727 * self.k, weight)
        if not tracking:
            self.d.text(self.p(x, y), s, font=f, fill=fill, anchor=anchor)
            return
        total = sum(f.getlength(c) for c in s) + tracking * self.k * (len(s) - 1)
        cx = x * self.k - (total if anchor[0] == 'r' else 0)
        for c in s:
            self.d.text((cx, y * self.k), c, font=f, fill=fill, anchor='l' + anchor[1])
            cx += f.getlength(c) + tracking * self.k

    def save(self, name, px_w, quality=92):
        im = self.img.resize((px_w, int(round(self.img.height * px_w / self.img.width))), Image.LANCZOS)
        path = os.path.join(OUT, name)
        im.save(path, quality=quality, subsampling=0) if name.endswith('.jpg') else im.save(path)
        print('wrote', path, im.size)
        return im


def fibers(sheet, n, seed, tone=(120, 110, 95), alpha=10):
    rnd = random.Random(seed)
    W, H = sheet.img.width / sheet.k, sheet.img.height / sheet.k
    for _ in range(n):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(0.4, 2.2)
        sheet.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], tone + (alpha,), 0.03)


def guilloche(sheet, cx, cy, r0, r1, rings, lobes, color, w_mm, clip=None):
    for i in range(rings):
        t = i / max(1, rings - 1)
        R, amp, ph = r0 + (r1 - r0) * t, 0.9 + 1.6 * math.sin(t * math.pi), t * 2.4
        pts = []
        for s in range(1441):
            th = s / 1440 * 2 * math.pi
            r = R + amp * math.sin(lobes * th + ph) + 0.45 * amp * math.sin((lobes * 2 + 1) * th - ph)
            pts.append((cx + r * math.cos(th), cy + r * math.sin(th) * 0.92))
        sheet.line(pts, color, w_mm)


def guilloche_band(sheet, x0, x1, y, h, color, w_mm, waves=7):
    for i in range(waves):
        ph = i / waves * math.pi
        pts = [(x, y + h / 2 * math.sin((x - x0) / 2.6 + ph) * math.cos((x - x0) / 11.0 - ph)) for x in np.linspace(x0, x1, 900)]
        sheet.line(pts, color, w_mm)


ITF = {'0': 'nnwwn', '1': 'wnnnw', '2': 'nwnnw', '3': 'wwnnn', '4': 'nnwnw', '5': 'wnwnn', '6': 'nwwnn', '7': 'nnnww', '8': 'wnnwn', '9': 'nwnwn'}


def barcode_itf(sheet, x, y, h, digits, narrow_mm, fill):
    """Interleaved 2 of 5: a real, scannable numeric symbology."""
    if len(digits) % 2:
        digits = '0' + digits
    seq = 'nnnn'
    for a, b in zip(digits[::2], digits[1::2]):
        for p, q in zip(ITF[a], ITF[b]):
            seq += p + q
    seq += 'wnn'
    cx = x
    for i, c in enumerate(seq):
        w = narrow_mm * (2.6 if c == 'w' else 1)
        if i % 2 == 0:
            sheet.rect(cx, y, cx + w, y + h, fill)
        cx += w
    return cx


def card_front():
    s = Sheet(CARD_W, CARD_H, 2048, PAPER)
    fibers(s, 2600, 17)
    guilloche(s, 66, 31, 7, 27, 34, 11, RED_INK + (34,), 0.06)
    guilloche_band(s, 0, CARD_W, 50.2, 2.6, RED_INK + (40,), 0.05)
    # Header, partly under the clip jaw until the card drops.
    s.text(4.5, 5.2, 'ORGANISASI FIKTIF', 1.35, INK, 600, tracking=0.16)
    s.text(81.1, 5.2, 'KARTU AKSES', 1.35, INK, 600, anchor='rs', tracking=0.16)
    s.rect(4.5, 7.1, 81.1, 7.22, INK)
    # Chip seat outline (the module itself is geometry).
    s.d.rounded_rectangle([*s.p(7.7, 8.7), *s.p(19.8, 20.3)], radius=1.2 * s.k, outline=INK + (60,), width=max(1, int(0.08 * s.k)))
    # Large ID, right aligned to the margin.
    s.text(81.4, 24.4, 'P-17', 15.2, INK, 820, anchor='rs', tracking=-0.35)
    s.text(23.0, 12.0, 'ID', 1.2, INK + (170,), 500)
    s.text(23.0, 15.3, '0017-2025', 2.1, INK, 520, tracking=0.08)
    # The time-marker line: starts at the chip, bleeds off the right edge.
    s.rect(4.5, 29.75, CARD_W + 1, 30.25, HEAT)
    s.rect(4.5, 28.6, 4.75, 31.4, HEAT)
    # Fields.
    def field(x, y, label, value, cap=2.15, w=560):
        s.text(x, y, label, 1.05, INK + (150,), 600, tracking=0.12)
        s.text(x, y + 3.6, value, cap, INK, w)
    field(17.0, 35.6, 'NAMA', 'Pegawai P-17')
    field(17.0, 42.6, 'UNIT', 'Biro Administrasi')
    field(52.0, 35.6, 'PERAN', 'Staf Arsip')
    field(52.0, 42.6, 'BERLAKU S/D', '31.12.2027', 2.5, 600)
    # Foil seat (the foil is its own mesh, H04_Foil).
    s.rect(4.5, 34.6, 13.5, 43.6, (226, 223, 214))
    end = barcode_itf(s, 52.0, 47.0, 3.6, '00172025', 0.19, INK)
    s.text(4.5, 49.9, 'LATIHAN FIKTIF P-17', 1.3, RED_INK, 650, tracking=0.14)
    micro = ('SMKI · LATIHAN FIKTIF · BUKAN DATA PEGAWAI · ') * 6
    s.text(4.5, 52.75, micro, 0.42, INK + (110,), 500)
    return s.save('card_front.jpg', 2048)


def card_back():
    s = Sheet(CARD_W, CARD_H, 2048, PAPER)
    fibers(s, 2600, 71)
    guilloche(s, 20, 34, 6, 20, 26, 9, RED_INK + (26,), 0.06)
    s.rect(0, 5.54, CARD_W, 17.42, (24, 24, 23))  # magnetic stripe band (ISO 7811 position)
    # The orange line continues from the front's right edge, which is the back's left edge.
    s.rect(-1, 29.75, 30.0, 30.25, HEAT)
    s.rect(29.75, 28.6, 30.0, 31.4, HEAT)
    s.rect(34.0, 21.0, 81.1, 26.4, (233, 230, 221))
    for i in range(9):
        s.rect(34.0 + i * 5.3, 21.0, 34.0 + i * 5.3 + 2.6, 26.4, (226, 222, 212))
    s.text(34.0, 28.4, 'TANDA TANGAN PEMEGANG', 0.95, INK + (150,), 600, tracking=0.12)
    lines = ['Kartu ini milik organisasi fiktif dan dipakai untuk latihan SMKI.',
             'Kembalikan kartu saat hubungan kerja berakhir.',
             'Menyerahkan kartu tidak sama dengan menonaktifkan akun.']
    for i, t in enumerate(lines):
        s.text(34.0, 34.0 + i * 3.1, t, 1.15, INK, 450)
    barcode_itf(s, 34.0, 44.4, 3.2, '00172025', 0.17, INK)
    s.text(4.5, 49.9, 'LATIHAN FIKTIF P-17', 1.3, RED_INK, 650, tracking=0.14)
    s.text(81.1, 49.9, 'P-17', 2.0, INK, 800, anchor='rs')
    return s.save('card_back.jpg', 2048)


def surface_maps(seed=5, size=1024, aspect=CARD_H / CARD_W, name='card'):
    """Height-derived normal map and roughness for the laminate: fine scratches plus orange peel."""
    rng = np.random.default_rng(seed)
    W, H = size, int(round(size * aspect))
    hgt = np.zeros((H, W), np.float32)
    im = Image.new('L', (W * 2, H * 2), 0)
    d = ImageDraw.Draw(im)
    for _ in range(900):  # hairline scratches, mostly along one wiping direction
        x, y = rng.uniform(0, W * 2), rng.uniform(0, H * 2)
        a = rng.normal(0.35, 0.5)
        L = rng.uniform(8, 90)
        d.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], fill=int(rng.uniform(40, 150)), width=1)
    scratch = np.asarray(im.resize((W, H), Image.LANCZOS), np.float32) / 255
    peel = np.asarray(Image.fromarray((rng.random((H // 8 + 1, W // 8 + 1)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
    hgt = peel * 0.35 - scratch * 1.0
    gy, gx = np.gradient(hgt)
    strength = 2.2
    n = np.dstack([-gx * strength, gy * strength, np.ones_like(hgt)])  # OpenGL (+Y up) convention for glTF
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8)).save(os.path.join(OUT, f'{name}_normal.png'))
    edge = np.zeros((H, W), np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    dist = np.minimum.reduce([xx, yy, W - 1 - xx, H - 1 - yy]).astype(np.float32)
    edge = np.clip(1 - dist / (W * 0.035), 0, 1)
    rough = 0.14 + scratch * 0.30 + edge * 0.18 + peel * 0.04
    # glTF metallicRoughness: G = roughness, B = metallic (0).
    mr = np.dstack([np.zeros_like(rough), np.clip(rough, 0, 1), np.zeros_like(rough)])
    Image.fromarray((mr * 255).astype(np.uint8)).save(os.path.join(OUT, f'{name}_mr.png'))
    print('wrote', name, 'normal/mr', (W, H))


def foil():
    """Security foil: concentric diffraction rings, greyscale (runtime drives the sheen)."""
    S = 512
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32) / S - 0.5
    r, a = np.hypot(xx, yy), np.arctan2(yy, xx)
    v = 0.55 + 0.25 * np.sin(r * 180 + np.sin(a * 6) * 2.2) + 0.12 * np.sin(a * 24)
    v = np.clip(v, 0, 1)
    rgb = np.dstack([v * 0.86 + 0.1, v * 0.88 + 0.1, v * 0.9 + 0.1])
    Image.fromarray((rgb * 255).astype(np.uint8)).save(os.path.join(OUT, 'foil.jpg'), quality=90)
    print('wrote foil')


def ruler():
    """Steel ruler, 0 to 30 hours at 3 mm per hour, ink-filled engraving.
    Base colour (ink on steel) and metallicRoughness (ink is not metallic)."""
    L, Wd = 100.0, 12.0
    s = Sheet(L, Wd, 2048, STEEL)
    m = Sheet(L, Wd, 2048, (0, 90, 255))  # R unused, G roughness 0.35, B metallic 1
    x0 = 5.0
    for h in range(0, 31):
        x = x0 + h * 3.0
        ln = 4.2 if h % 6 == 0 else (2.8 if h % 3 == 0 else 1.8)
        for t in (s, m):
            t.rect(x - 0.09, 0.0, x + 0.09, ln, INK if t is s else (0, 170, 0))
        if h % 6 == 0:
            s.text(x, 7.4, str(h), 1.7, INK, 600, anchor='ms')
            m.text(x, 7.4, str(h), 1.7, (0, 170, 0), 600, anchor='ms')
    s.text(L - 3.0, 10.6, 'JAM', 1.1, INK, 650, anchor='rs', tracking=0.15)
    m.text(L - 3.0, 10.6, 'JAM', 1.1, (0, 170, 0), 650, anchor='rs', tracking=0.15)
    s.save('ruler_color.jpg', 2048)
    m.save('ruler_mr.png', 1024)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    card_front(); card_back(); surface_maps(); foil(); ruler()
