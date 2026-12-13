"""Textures for the SMKI gate objects S00 to S07 (system python3, Pillow, numpy). Writes only smki_* files into
galeri/blender/tex/. Ambient occlusion is painted into the base colour: contact shadows along every seam, recess and
label holder that the geometry scripts model, because a per-object Cycles bake would not fit the 700 KB budget.

The figure printed in every WINDOW is a 16:9 crop of qa/review/hall_before_far.png (the SMKI Atrium), treated as the
medium of each object (lit screen, photo print, enamel plate, painted panel, offset print, map).
Run: python3 galeri/blender/smki/tex_smki.py [common s00 s01 ...]
"""
import math, os, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'tex')
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
ATRIUM = os.path.join(ROOT, 'qa', 'review', 'hall_before_far.png')
INTER = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
GEORGIA = '/System/Library/Fonts/Supplemental/Georgia.ttf'
DIN = '/System/Library/Fonts/Supplemental/DIN Alternate Bold.ttf'
COURIER = '/System/Library/Fonts/Supplemental/Courier New Bold.ttf'
INK, PAPER, HEAT = (22, 22, 22), (241, 238, 229), (226, 84, 52)
MANILA = (226, 205, 152)
SS = 2


def font(px, weight=400, path=INTER):
    f = ImageFont.truetype(path, max(4, int(round(px))))
    if path == INTER:
        f.set_variation_by_axes([32 if px > 60 else 14, weight])
    return f


class Sheet:
    """Canvas in millimetres. y grows downward (print convention); UV v = 1 - y / h."""

    def __init__(self, w_mm, h_mm, px_w, bg):
        self.w, self.h = w_mm, h_mm
        self.k = px_w * SS / w_mm
        self.img = Image.new('RGB', (int(round(px_w * SS)), int(round(h_mm * self.k))), bg)
        self.d = ImageDraw.Draw(self.img, 'RGBA')

    def p(self, x, y):
        return (x * self.k, y * self.k)

    def line(self, pts, fill, w_mm):
        self.d.line([self.p(*q) for q in pts], fill=fill, width=max(1, int(round(w_mm * self.k))), joint='curve')

    def rect(self, x0, y0, x1, y1, fill=None, outline=None, w_mm=0.3, r=0):
        box = [*self.p(x0, y0), *self.p(x1, y1)]
        wd = max(1, int(round(w_mm * self.k)))
        if r:
            self.d.rounded_rectangle(box, radius=r * self.k, fill=fill, outline=outline, width=wd)
        else:
            self.d.rectangle(box, fill=fill, outline=outline, width=wd)

    def ellipse(self, cx, cy, rx, ry, fill=None, outline=None, w_mm=0.3):
        self.d.ellipse([*self.p(cx - rx, cy - ry), *self.p(cx + rx, cy + ry)], fill=fill, outline=outline,
                       width=max(1, int(round(w_mm * self.k))))

    def text(self, x, y, s, cap_mm, fill, weight=400, anchor='ls', path=INTER, tracking=0.0):
        capr = {INTER: 0.727, GEORGIA: 0.69, DIN: 0.70, COURIER: 0.6}.get(path, 0.7)
        f = font(cap_mm / capr * self.k, weight, path)
        if not tracking:
            self.d.text(self.p(x, y), s, font=f, fill=fill, anchor=anchor)
            return f.getlength(s) / self.k
        total = sum(f.getlength(c) for c in s) + tracking * self.k * (len(s) - 1)
        cx = x * self.k - (total if anchor[0] == 'r' else total / 2 if anchor[0] == 'm' else 0)
        for c in s:
            self.d.text((cx, y * self.k), c, font=f, fill=fill, anchor='l' + anchor[1])
            cx += f.getlength(c) + tracking * self.k
        return total / self.k

    def width(self, s, cap_mm, weight=400, path=INTER):
        capr = {INTER: 0.727, GEORGIA: 0.69, DIN: 0.70, COURIER: 0.6}.get(path, 0.7)
        return font(cap_mm / capr * self.k, weight, path).getlength(s) / self.k

    def vtext(self, x, y, s, cap_mm, fill, weight=400, path=INTER, tracking=0.0):
        """Text rotated 90 degrees counter-clockwise, centred on (x, y)."""
        capr = 0.727 if path == INTER else 0.7
        f = font(cap_mm / capr * self.k, weight, path)
        wpx = int(f.getlength(s) + tracking * self.k * len(s)) + 8
        hpx = int(cap_mm / capr * self.k * 1.4)
        tmp = Image.new('L', (wpx, hpx), 0)
        dd = ImageDraw.Draw(tmp)
        cx = 4
        for c in s:
            dd.text((cx, hpx * 0.72), c, font=f, fill=255, anchor='ls')
            cx += f.getlength(c) + tracking * self.k
        tmp = tmp.rotate(90, expand=True)
        col = Image.new('RGBA', tmp.size, fill[:3] + (255,))
        col.putalpha(tmp.point(lambda v: v * (fill[3] if len(fill) > 3 else 255) // 255))
        px, py = self.p(x, y)
        self.img.paste(col, (int(px - tmp.width / 2), int(py - tmp.height / 2)), col)

    def shadow(self, x0, y0, x1, y1, blur_mm=2.0, strength=90, r=0):
        """Painted occlusion: a soft dark halo around a rectangle (contact shadow of a part on this surface)."""
        m = Image.new('L', self.img.size, 0)
        dd = ImageDraw.Draw(m)
        box = [*self.p(x0, y0), *self.p(x1, y1)]
        if r:
            dd.rounded_rectangle(box, radius=r * self.k, fill=strength)
        else:
            dd.rectangle(box, fill=strength)
        m = m.filter(ImageFilter.GaussianBlur(blur_mm * self.k))
        dark = Image.new('RGB', self.img.size, (0, 0, 0))
        self.img = Image.composite(dark, self.img, m)
        self.d = ImageDraw.Draw(self.img, 'RGBA')

    def inner_shadow(self, x0, y0, x1, y1, blur_mm=3.0, strength=110):
        """Occlusion inside a recess: darken along the inner edges of the rectangle."""
        m = Image.new('L', self.img.size, strength)
        dd = ImageDraw.Draw(m)
        dd.rectangle([*self.p(x0, y0), *self.p(x1, y1)], fill=0)
        m = m.filter(ImageFilter.GaussianBlur(blur_mm * self.k))
        clip = Image.new('L', self.img.size, 0)
        ImageDraw.Draw(clip).rectangle([*self.p(x0, y0), *self.p(x1, y1)], fill=255)
        m = Image.fromarray((np.asarray(m).astype(np.float32) * np.asarray(clip) / 255).astype(np.uint8))
        self.img = Image.composite(Image.new('RGB', self.img.size, (0, 0, 0)), self.img, m)
        self.d = ImageDraw.Draw(self.img, 'RGBA')

    def paste(self, im, x0, y0, x1, y1):
        box = [int(round(v)) for v in (*self.p(x0, y0), *self.p(x1, y1))]
        self.img.paste(im.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS), box[:2])

    def save(self, name, px_w, quality=86):
        im = self.img.resize((px_w, int(round(self.img.height * px_w / self.img.width))), Image.LANCZOS)
        path = os.path.join(OUT, name)
        if name.endswith('.jpg'):
            im.save(path, quality=quality, subsampling=0 if quality >= 90 else 2, optimize=True)
        else:
            im.save(path, optimize=True)
        print('wrote', name, im.size, os.path.getsize(path) // 1024, 'KB')
        return im


def fibers(s, n, seed, tone=(120, 110, 95), alpha=10):
    rnd = random.Random(seed)
    for _ in range(n):
        x, y = rnd.uniform(0, s.w), rnd.uniform(0, s.h)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(0.6, 3.0)
        s.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], tone + (alpha,), 0.05)


# Periodic noise and tileable materials --------------------------------------------------------------

def pnoise(n, sigma, seed, m=None):
    """Tileable gaussian-filtered noise (FFT, so it wraps), normalised to mean 0, std 1."""
    m = m or n
    rnd = np.random.default_rng(seed)
    f = np.fft.fft2(rnd.normal(0, 1, (m, n)))
    ky = np.fft.fftfreq(m)[:, None]
    kx = np.fft.fftfreq(n)[None, :]
    sx, sy = (sigma if isinstance(sigma, tuple) else (sigma, sigma))
    g = np.exp(-2 * (math.pi ** 2) * ((kx * sx) ** 2 + (ky * sy) ** 2))
    r = np.real(np.fft.ifft2(f * g))
    return (r - r.mean()) / (r.std() + 1e-9)


def normal_from_height(h, k):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    nx, ny, nz = -gx * k, gy * k, np.ones_like(h)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    return Image.fromarray(((np.dstack([nx / ln, ny / ln, nz / ln]) * 0.5 + 0.5) * 255).astype(np.uint8))


def save(im, name, quality=84):
    path = os.path.join(OUT, name)
    if name.endswith('.jpg'):
        im.convert('RGB').save(path, quality=quality, optimize=True)
    else:
        im.save(path, optimize=True)
    print('wrote', name, im.size, os.path.getsize(path) // 1024, 'KB')


def walnut(name='smki_walnut', n=512, seed=3, base=(70, 43, 27), dark=(38, 22, 13), light=(112, 74, 46)):
    """Tileable quarter-sawn walnut, grain along u. One tile covers 400 mm (set in the material mapping)."""
    y = np.arange(n)[:, None] / n
    warp = pnoise(n, (60, 9), seed) * 0.025 + pnoise(n, (140, 30), seed + 1) * 0.05
    rings = np.sin(2 * math.pi * (y * 23 + warp * 6)) * 0.5 + 0.5
    rings = rings ** 2.2
    fine = pnoise(n, (40, 0.8), seed + 2)
    figure = pnoise(n, (90, 18), seed + 3)
    t = np.clip(0.42 + 0.30 * rings - 0.10 * fine + 0.16 * figure, 0, 1)
    pores = (pnoise(n, (6, 0.6), seed + 4) > 2.1).astype(np.float32) * 0.35
    t = np.clip(t - pores, 0, 1)
    base_, dark_, light_ = (np.array(c, np.float32) for c in (base, dark, light))
    col = np.where(t[..., None] < 0.5, dark_ + (base_ - dark_) * (t[..., None] / 0.5),
                   base_ + (light_ - base_) * ((t[..., None] - 0.5) / 0.5))
    save(Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)), name + '.jpg', 82)
    h = 0.6 * rings + 0.4 * fine * 0.3 - pores * 2.2
    save(normal_from_height(h, 1.4).resize((256, 256), Image.LANCZOS), name + '_n.jpg', 86)


def brushed(name='smki_brushed_n', n=256, seed=21):
    h = pnoise(n, (80, 0.5), seed) * 0.8 + pnoise(n, (200, 1.5), seed + 1) * 0.4
    save(normal_from_height(h, 0.9), name + '.jpg', 86)


def paper_n(name='smki_paper_n', n=256, seed=11):
    h = pnoise(n, 0.9, seed) * 0.5 + pnoise(n, 2.4, seed + 1) * 0.7 + pnoise(n, 6, seed + 2) * 0.4
    save(normal_from_height(h, 0.9), name + '.jpg', 86)


def felt(name='smki_felt', n=256, seed=31, col=(34, 33, 31)):
    v = pnoise(n, 0.7, seed) * 0.08 + pnoise(n, 4, seed + 1) * 0.05
    a = np.clip(np.array(col, np.float32)[None, None] * (1 + v[..., None]), 0, 255)
    save(Image.fromarray(a.astype(np.uint8)), name + '.jpg', 82)


def kraft(name='smki_kraft', n=512, seed=41, col=(176, 140, 96)):
    v = pnoise(n, 0.8, seed) * 0.05 + pnoise(n, (60, 2), seed + 1) * 0.05 + pnoise(n, 12, seed + 2) * 0.05
    a = np.clip(np.array(col, np.float32)[None, None] * (1 + v[..., None]), 0, 255)
    save(Image.fromarray(a.astype(np.uint8)), name + '.jpg', 82)


def common():
    walnut()
    brushed()
    paper_n()


# Atrium figure --------------------------------------------------------------------------------------

def atrium(w=1024):
    im = Image.open(ATRIUM).convert('RGB')
    W, H = im.size
    h = int(W * 9 / 16)
    y0 = (H - h) // 2 - 10
    return im.crop((0, y0, W, y0 + h)).resize((w, int(w * 9 / 16)), Image.LANCZOS)


def as_print(im, warm=(246, 240, 226), contrast=0.92, sat=0.82):
    """Offset print on paper: lower contrast and saturation, paper white instead of pure white."""
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    a = np.asarray(im).astype(np.float32) / 255
    a = a * (np.array(warm, np.float32) / 255)[None, None] * 0.97 + 0.012
    return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))


def caption_box(im, text, light=True):
    """Small asymmetric label in the bottom-left corner of a WINDOW image (proves UV orientation)."""
    s = im.copy()
    d = ImageDraw.Draw(s, 'RGBA')
    f = font(s.width * 0.022, 600)
    tw = f.getlength(text)
    pad = s.width * 0.012
    x0, y1 = s.width * 0.025, s.height * 0.955
    d.rectangle([x0, y1 - s.width * 0.034, x0 + tw + 2 * pad, y1], fill=(20, 20, 20, 170) if light else (245, 240, 230, 200))
    d.text((x0 + pad, y1 - pad * 0.9), text, font=f, fill=(245, 242, 235) if light else INK, anchor='ls')
    return s


# S02 risk matrix --------------------------------------------------------------------------------------

RISK = {  # level by score L x I
    'g': ((74, 140, 84), 'Rendah'), 'y': ((226, 190, 62), 'Sedang'), 'o': ((226, 124, 46), 'Tinggi'), 'r': ((190, 52, 40), 'Sangat tinggi')}


def level(score):
    return 'g' if score <= 4 else 'y' if score <= 9 else 'o' if score <= 14 else 'r'


def s02():
    # Board face, 1020 x 660 mm, grid opening x 110..910, y 70..520 (5 x 5 cells of 160 x 90 mm).
    W, H = 1020.0, 660.0
    gx0, gy0, cw, ch = 110.0, 70.0, 160.0, 90.0
    s = Sheet(W, H, 1024, (30, 31, 33))
    rnd = np.random.default_rng(5)
    a = np.asarray(s.img).astype(np.float32)
    a *= (1 + pnoise(a.shape[1], 3, 7, a.shape[0])[..., None] * 0.035)
    s.img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); s.d = ImageDraw.Draw(s.img, 'RGBA')
    # brass inlay line around the field
    s.rect(18, 18, W - 18, H - 18, outline=(176, 140, 84), w_mm=2.2)
    s.rect(26, 26, W - 26, H - 26, outline=(176, 140, 84, 120), w_mm=0.8)
    s.text(gx0, 52, 'Matriks Penilaian Risiko', 17, (236, 232, 222), 650)
    s.text(gx0 + 5 * cw, 52, 'Klausul 6.1.2', 11, (190, 170, 130), 500, anchor='rs')
    # axes
    for i in range(5):
        s.text(gx0 + cw * (i + 0.5), gy0 + 5 * ch + 34, str(i + 1), 16, (236, 232, 222), 600, anchor='ms')
        s.text(gx0 - 26, gy0 + ch * (4 - i + 0.5) + 8, str(i + 1), 16, (236, 232, 222), 600, anchor='ms')
    s.text(gx0 + 2.5 * cw, gy0 + 5 * ch + 70, 'Dampak', 15, (236, 232, 222), 600, anchor='ms', tracking=1.2)
    s.vtext(40, gy0 + 2.5 * ch, 'Kemungkinan', 15, (236, 232, 222, 255), 600, tracking=1.2)
    # arrows along the axes
    s.line([(gx0, gy0 + 5 * ch + 48), (gx0 + 5 * cw - 6, gy0 + 5 * ch + 48)], (190, 170, 130, 200), 1.2)
    s.d.polygon([s.p(gx0 + 5 * cw, gy0 + 5 * ch + 48), s.p(gx0 + 5 * cw - 12, gy0 + 5 * ch + 43), s.p(gx0 + 5 * cw - 12, gy0 + 5 * ch + 53)], fill=(190, 170, 130, 220))
    s.line([(62, gy0 + 5 * ch), (62, gy0 + 6)], (190, 170, 130, 200), 1.2)
    s.d.polygon([s.p(62, gy0), s.p(57, gy0 + 12), s.p(67, gy0 + 12)], fill=(190, 170, 130, 220))
    # legend
    lx = gx0 + 5 * cw + 26
    s.text(lx, gy0 + 14, 'Tingkat', 11, (236, 232, 222), 600)
    for i, k in enumerate('gyor'):
        y = gy0 + 40 + i * 44
        s.rect(lx, y, lx + 22, y + 22, fill=RISK[k][0], r=2)
        s.text(lx, y + 38, RISK[k][1], 9.5, (220, 216, 206), 500)
    s.text(W - 40, H - 40, 'Skor sama dengan kemungkinan kali dampak', 8, (190, 178, 150), 500, anchor='rs')
    # grid opening is dark (lattice is geometry); occlusion halo around the opening and plaques
    s.shadow(gx0 - 6, gy0 - 6, gx0 + 5 * cw + 6, gy0 + 5 * ch + 6, 6, 150)
    s.rect(gx0 - 4, gy0 - 4, gx0 + 5 * cw + 4, gy0 + 5 * ch + 4, fill=(58, 46, 30))
    for i in range(5):
        for j in range(5):
            s.inner_shadow(gx0 + i * cw + 7, gy0 + j * ch + 7, gx0 + (i + 1) * cw - 7, gy0 + (j + 1) * ch - 7, 1.5, 120)
    s.save('smki_s02_board.jpg', 1024, 84)

    # Tile atlas: 5 x 5 tiles of 200 x 100 px (tile face 154 x 84 mm), row 0 = likelihood 5 (top).
    T = Sheet(770.0, 450.0, 1024, (0, 0, 0))
    T.rect(0, 420, 385, 450, fill=(122, 98, 62))
    T.rect(385, 420, 770, 450, fill=(196, 158, 96))
    tw, th = 154.0, 84.0
    for r in range(5):
        L = 5 - r
        for c in range(5):
            I = c + 1
            sc = L * I
            col, word = RISK[level(sc)]
            x0, y0 = c * tw, r * th
            # enamel face with a darker bevel edge (painted occlusion at the tile rim)
            T.rect(x0, y0, x0 + tw, y0 + th, fill=tuple(int(v * 0.62) for v in col))
            T.rect(x0 + 3, y0 + 3, x0 + tw - 3, y0 + th - 3, fill=tuple(int(v * 0.86) for v in col))
            T.rect(x0 + 6, y0 + 6, x0 + tw - 6, y0 + th - 6, fill=col)
            ink = (255, 252, 245) if level(sc) in 'gr' else (40, 30, 20)
            T.text(x0 + 14, y0 + 52, str(sc), 30, ink, 760, path=DIN)
            T.text(x0 + tw - 12, y0 + 30, word, 8.5, ink + (230,), 650, anchor='rs')
            T.text(x0 + tw - 12, y0 + th - 14, f'{L} x {I}', 8, ink + (200,), 500, anchor='rs')
            T.ellipse(x0 + tw / 2, y0 + 8, 3, 3, fill=tuple(int(v * 0.5) for v in col))
    T.save('smki_s02_tiles.jpg', 1024, 84)

    # WINDOW: enamel photo plate of the Atrium.
    im = atrium(1024)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    im = caption_box(im, 'Atrium SMKI')
    save(im, 'smki_s02_window.jpg', 82)


# S04 bracket clock -----------------------------------------------------------------------------------------

BRASS = (188, 150, 88)


def scroll(s, cx, cy, r, sx, sy, col, w):
    """Engraved acanthus-like spandrel: a few spirals and leaves in one corner (sx, sy give the quadrant)."""
    for k, (rr, a0, a1, ox, oy) in enumerate(((r, 0, 300, 0, 0), (r * 0.62, 40, 330, r * 0.9, r * 0.25), (r * 0.5, 80, 340, r * 0.2, r * 0.95),
                                               (r * 0.34, 0, 320, r * 1.55, r * 0.75), (r * 0.3, 0, 320, r * 0.7, r * 1.5))):
        pts = []
        for i in range(60):
            a = math.radians(a0 + (a1 - a0) * i / 59)
            q = rr * (1 - 0.55 * i / 59)
            pts.append((cx + sx * (ox + q * math.cos(a)), cy + sy * (oy + q * math.sin(a))))
        s.line(pts, col, w)
    for i in range(7):
        a = math.radians(10 + i * 12)
        L = r * (2.6 - i * 0.12)
        s.line([(cx + sx * r * 0.3, cy + sy * r * 0.3), (cx + sx * L * math.cos(a), cy + sy * L * math.sin(a))], col, w * 0.7)


def s04():
    # Front plate 540 x 420 mm, brushed brass with engraving; the dial is a separate disc of 340 mm at (270, 190).
    W, H = 580.0, 440.0
    DX, DY = 290.0, 200.0
    s = Sheet(W, H, 1024, BRASS)
    a = np.asarray(s.img).astype(np.float32)
    a *= (1 + pnoise(a.shape[1], (90, 0.6), 4, a.shape[0])[..., None] * 0.025)
    s.img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); s.d = ImageDraw.Draw(s.img, 'RGBA')
    ink = (70, 50, 24, 230)
    s.rect(10, 10, W - 10, H - 10, outline=ink, w_mm=1.0)
    s.rect(16, 16, W - 16, H - 16, outline=(70, 50, 24, 140), w_mm=0.5)
    for sx, sy, cx, cy in ((1, 1, 40, 40), (-1, 1, W - 40, 40), (1, -1, 40, H - 40), (-1, -1, W - 40, H - 40)):
        scroll(s, cx + sx * 6, cy + sy * 6, 26, sx, sy, ink, 1.3)
    s.shadow(DX - 182, DY - 182, DX + 182, DY + 182, 4, 120, r=182)
    s.ellipse(DX, DY, 182, 182, outline=ink, w_mm=1.2)
    s.text(DX, 412, 'Rencana Audit', 13, (60, 42, 20), 700, anchor='ms', path=GEORGIA)
    s.text(DX, 428, 'Satu hari audit lapangan', 6.5, (70, 50, 24), 500, anchor='ms', path=GEORGIA)
    s.text(36, 412, 'Ruang S04', 6, (70, 50, 24, 200), 500, path=GEORGIA)
    s.text(W - 36, 412, 'Galeri SMKI', 6, (70, 50, 24, 200), 500, anchor='rs', path=GEORGIA)
    s.save('smki_s04_plate.jpg', 1024, 84)

    # Dial: silvered chapter ring, roman numerals, minute track, matted centre.
    D = 340.0
    d = Sheet(D, D, 1024, (40, 40, 40))
    c = D / 2
    d.ellipse(c, c, c, c, fill=(212, 210, 204))
    d.ellipse(c, c, c - 58, c - 58, fill=(196, 194, 188))
    rnd = random.Random(2)
    for _ in range(9000):
        rr = rnd.uniform(0, c - 60); aa = rnd.uniform(0, 2 * math.pi)
        x, y = c + rr * math.cos(aa), c + rr * math.sin(aa)
        d.line([(x, y), (x + 0.6, y + 0.3)], (150, 148, 142, 60), 0.2)
    ink = (28, 26, 24)
    for i in range(60):
        a = math.radians(i * 6)
        r0, r1 = (c - 14, c - 4) if i % 5 == 0 else (c - 10, c - 4)
        d.line([(c + r0 * math.sin(a), c - r0 * math.cos(a)), (c + r1 * math.sin(a), c - r1 * math.cos(a))], ink, 1.2 if i % 5 == 0 else 0.5)
    d.ellipse(c, c, c - 4, c - 4, outline=ink, w_mm=0.6)
    d.ellipse(c, c, c - 14, c - 14, outline=ink, w_mm=0.4)
    d.ellipse(c, c, c - 56, c - 56, outline=ink, w_mm=0.6)
    roman = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    for h in range(12):
        a = math.radians(h * 30)
        r = c - 36
        x, y = c + r * math.sin(a), c - r * math.cos(a)
        tmp = Image.new('L', (int(80 * d.k), int(40 * d.k)), 0)
        f = font(17 / 0.69 * d.k, path=GEORGIA)
        ImageDraw.Draw(tmp).text((tmp.width / 2, tmp.height / 2), roman[h], font=f, fill=255, anchor='mm')
        tmp = tmp.rotate(-h * 30, resample=Image.BICUBIC, expand=True)
        px, py = d.p(x, y)
        d.img.paste(Image.new('RGB', tmp.size, ink), (int(px - tmp.width / 2), int(py - tmp.height / 2)), tmp)
    d.d = ImageDraw.Draw(d.img, 'RGBA')
    d.text(c, c - 62, 'Jam Audit', 8, ink, 600, anchor='ms', path=GEORGIA)
    d.text(c, c + 82, 'Mulai 08.00', 6.5, ink, 500, anchor='ms', path=GEORGIA)
    d.text(c, c + 96, 'Selesai 15.30', 6.5, ink, 500, anchor='ms', path=GEORGIA)
    d.save('smki_s04_dial.jpg', 1024, 80)

    # WINDOW: the Atrium painted on the back panel inside the case.
    im = atrium(1024)
    im = im.resize((512, 288), Image.LANCZOS).filter(ImageFilter.MedianFilter(5)).resize((1024, 576), Image.BICUBIC)
    im = im.filter(ImageFilter.EDGE_ENHANCE)
    im = ImageEnhance.Color(im).enhance(0.9)
    a = np.asarray(im).astype(np.float32)
    canvas = pnoise(1024, 0.6, 8, 576) * 0.035 + pnoise(1024, (3, 0.4), 9, 576) * 0.02
    a = a * (1 + canvas[..., None]) * np.array([1.03, 0.99, 0.9])[None, None]
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    save(caption_box(im, 'Atrium SMKI'), 'smki_s04_window.jpg', 78)


# S05 evidence light table --------------------------------------------------------------------------------

def s05():
    A = Sheet(400.0, 400.0, 1024, (236, 233, 224))
    # tent markers: three yellow faces 60 x 45 mm
    for i in range(3):
        x0 = i * 60.0
        A.rect(x0, 0, x0 + 60, 45, fill=(236, 190, 40))
        A.rect(x0 + 1.5, 1.5, x0 + 58.5, 43.5, outline=(40, 32, 10), w_mm=0.8)
        A.text(x0 + 30, 33, str(i + 1), 24, (20, 18, 12), 800, anchor='ms')
        A.text(x0 + 30, 41, 'BUKTI', 4.2, (20, 18, 12), 700, anchor='ms', tracking=0.6)
        A.shadow(x0, 43, x0 + 60, 45, 0.8, 70)
    # forensic L scale 200 x 30 mm: centimetre ticks, black and white blocks
    A.rect(0, 50, 200, 80, fill=(246, 246, 242))
    for k in range(20):
        A.rect(k * 10, 50, k * 10 + 10, 55, fill=(20, 20, 20) if k % 2 == 0 else (246, 246, 242))
        A.rect(k * 10, 55, k * 10 + 0.4, 62 if k % 5 else 66, fill=(20, 20, 20))
        for m in range(1, 10):
            A.rect(k * 10 + m, 55, k * 10 + m + 0.25, 58.5, fill=(40, 40, 40))
        if k % 5 == 0:
            A.text(k * 10 + 1.2, 72, str(k), 4.2, (20, 20, 20), 600)
    A.text(198, 78, 'Skala sentimeter', 3.2, (20, 20, 20), 600, anchor='rs')
    # manila evidence tag 110 x 55 mm
    A.rect(0, 90, 110, 145, fill=(222, 196, 140))
    fibers(A, 900, 5, (150, 120, 70), 30)
    A.ellipse(10, 117.5, 4.5, 4.5, fill=(190, 160, 100), outline=(120, 90, 50), w_mm=0.8)
    A.ellipse(10, 117.5, 2.2, 2.2, fill=(40, 34, 26))
    A.text(20, 101, 'BUKTI 05', 6.5, (30, 24, 16), 800)
    for j, line in enumerate(('Foto Atrium SMKI, lantai 1', 'Diambil 12 Desember 2026', 'Pemeriksa: tim audit internal', 'Status: diverifikasi')):
        A.text(20, 112 + j * 8.2, line, 3.6, (40, 32, 20), 500)
        A.rect(20, 113.5 + j * 8.2, 104, 113.7 + j * 8.2, fill=(120, 96, 60, 120))
    # engraved brass name plate 200 x 40 mm
    A.rect(200, 0, 400, 40, fill=(186, 150, 90))
    A.rect(203, 3, 397, 37, outline=(90, 66, 30), w_mm=0.6)
    A.text(300, 18, 'Meja Verifikasi Bukti', 8.5, (66, 46, 18), 700, anchor='ms', path=GEORGIA)
    A.text(300, 31, 'Klausul 9.2 Audit Internal', 5, (66, 46, 18), 500, anchor='ms', path=GEORGIA)
    # plain print paper (the border around the photo)
    A.rect(300, 300, 400, 400, fill=(244, 243, 238))
    A.save('smki_s05_atlas.jpg', 1024, 84)
    # WINDOW: glossy evidence photograph of the Atrium with a date imprint
    im = atrium(1024)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    d = ImageDraw.Draw(im)
    f = font(26, 600, DIN)
    d.text((1000, 40), '12 12 2026  09.42', font=f, fill=(255, 150, 40), anchor='rs')
    save(caption_box(im, 'Atrium SMKI'), 'smki_s05_window.jpg', 80)


# S06 office printer ----------------------------------------------------------------------------------------

def report_sheet(name, W, H, box, title, lines, caption, findings, px=1024, header_note=''):
    """Printed report page. box = (x0, y0, w, h) of the WINDOW figure in page mm (y down); the box itself is left
    light grey because the WINDOW mesh covers it."""
    s = Sheet(W, H, px, (246, 245, 240))
    fibers(s, 1800, 9, (150, 140, 120), 9)
    s.text(24, 38, title, 17, INK, 760)
    s.rect(24, 46, W - 24, 47.2, fill=HEAT)
    for i, ln in enumerate(lines):
        s.text(24 + (i % 2) * (W - 48) / 2, 62 + (i // 2) * 12, ln, 6.2, (60, 58, 54), 520)
    if header_note:
        s.text(W - 24, 38, header_note, 6.5, (120, 116, 108), 600, anchor='rs')
    x0, y0, w, h = box
    s.rect(x0 - 1.2, y0 - 1.2, x0 + w + 1.2, y0 + h + 1.2, fill=(60, 60, 60))
    s.rect(x0, y0, x0 + w, y0 + h, fill=(200, 200, 196))
    s.text(x0, y0 + h + 13, caption, 6.4, (50, 48, 44), 600)
    y = y0 + h + 26
    for f in findings:
        s.text(x0, y, f, 6.0, (60, 58, 54), 500)
        y += 10
    s.text(W - 24, H - 12, 'Halaman 1 dari 4', 5, (120, 116, 108), 500, anchor='rs')
    return s


def s06():
    W, H = 640.0, 460.0
    box = (64.0, 98.0, 512.0, 288.0)
    s = report_sheet('s06', W, H, box, 'Laporan Temuan Audit',
                     ['Nomor laporan 06 tahun 2026', 'Audit internal SMKI', 'Tanggal 12 Desember 2026', 'Lokasi Atrium SMKI'],
                     'Gambar 1. Atrium SMKI, lokasi temuan nomor 1 sampai 3',
                     ['Temuan 1. Kartu akses tamu tidak dikembalikan setelah kunjungan. Kategori minor.'],
                     header_note='Rahasia, hanya untuk auditi')
    s.save('smki_s06_sheet.jpg', 1024, 84)
    im = as_print(atrium(1024))
    save(caption_box(im, 'Atrium SMKI'), 'smki_s06_window.jpg', 80)
    # printer decal atlas, 200 x 200 mm canvas
    A = Sheet(200.0, 200.0, 512, (58, 59, 61))
    for k, (msg, sub, col) in enumerate((('Mencetak', 'Laporan Temuan Audit', (40, 90, 140)), ('Selesai', 'Ambil kertas di baki', (40, 120, 80)))):
        y0 = k * 50.0
        A.rect(0, y0, 100, y0 + 50, fill=(18, 22, 26))
        A.rect(4, y0 + 4, 96, y0 + 46, fill=col)
        A.text(10, y0 + 22, msg, 9, (245, 245, 240), 700)
        A.text(10, y0 + 34, sub, 4.6, (230, 235, 235), 500)
        A.rect(10, y0 + 39, 10 + (86 if k else 50), y0 + 41, fill=(240, 240, 235))
    # vent grille 100 x 100
    A.rect(100, 0, 200, 100, fill=(196, 193, 186))
    for i in range(12):
        A.rect(106, 6 + i * 7.6, 194, 10.5 + i * 7.6, fill=(40, 40, 42))
    # front label and buttons
    A.rect(0, 100, 200, 130, fill=(214, 211, 204))
    A.text(8, 120, 'Pencetak Laporan', 9, (50, 50, 52), 700)
    A.text(192, 120, 'Ruang Audit', 6, (90, 90, 92), 500, anchor='rs')
    for i, c in enumerate(((60, 160, 90), (226, 84, 52), (220, 220, 214), (220, 220, 214))):
        A.ellipse(20 + i * 30, 160, 10, 10, fill=(30, 30, 32))
        A.ellipse(20 + i * 30, 160, 7.5, 7.5, fill=c)
    A.text(140, 158, 'Mulai', 6, (230, 230, 226), 600)
    A.text(140, 168, 'Berhenti', 6, (230, 230, 226), 600)
    A.save('smki_s06_atlas.jpg', 512, 84)


# S00 access pedestal --------------------------------------------------------------------------------------

def s00():
    A = Sheet(400.0, 400.0, 1024, (166, 128, 70))
    a = np.asarray(A.img).astype(np.float32)
    a *= (1 + pnoise(a.shape[1], (90, 0.6), 14, a.shape[0])[..., None] * 0.03)
    A.img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); A.d = ImageDraw.Draw(A.img, 'RGBA')
    ink = (66, 46, 20)
    # reader face plate 300 x 230 (y down = toward the user, the throat sits near the top edge)
    A.rect(4, 4, 296, 226, outline=ink + (220,), w_mm=0.8)
    A.rect(9, 9, 291, 221, outline=ink + (120,), w_mm=0.4)
    A.text(150, 96, 'Masukkan kartu akses', 8.5, ink, 700, anchor='ms', path=GEORGIA)
    A.text(150, 110, 'sisi bergambar menghadap ke atas', 5.2, ink, 500, anchor='ms', path=GEORGIA)
    A.line([(150, 120), (150, 140)], ink + (200,), 1.0)
    A.d.polygon([A.p(150, 116), A.p(144, 126), A.p(156, 126)], fill=ink + (220,))
    A.shadow(85, 10, 215, 52, 3, 110)
    A.text(20, 216, 'Galeri SMKI', 5, ink + (200,), 500, path=GEORGIA)
    A.text(280, 216, 'Pintu Atrium', 5, ink + (200,), 500, anchor='rs', path=GEORGIA)
    # name plate 200 x 40
    A.rect(0, 240, 200, 280, fill=(30, 26, 22))
    A.rect(3, 243, 197, 277, outline=(188, 150, 88), w_mm=0.8)
    A.text(100, 262, 'Atrium SMKI', 11, (210, 175, 110), 700, anchor='ms', path=GEORGIA)
    A.text(100, 273, 'Ruang belajar sistem manajemen keamanan informasi', 3.4, (200, 168, 106), 500, anchor='ms', path=GEORGIA)
    # keypad caps 12 x (22 x 22)
    keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '']
    for i, k in enumerate(keys):
        x0, y0 = 300 + (i % 3) * 33, (i // 3) * 30
        A.rect(x0, y0, x0 + 30, y0 + 28, fill=(40, 36, 32))
        A.rect(x0 + 2, y0 + 2, x0 + 28, y0 + 26, fill=(208, 176, 112))
        A.text(x0 + 15, y0 + 20, k, 11, (40, 30, 16), 700, anchor='ms')
    A.save('smki_s00_atlas.jpg', 1024, 84)

    # Student access card P-17, ID-1 (85.6 x 54 mm): front on top, back below.
    W, H = 85.6, 54.0
    c = Sheet(W, 2 * H + 2, 768, (244, 242, 236))
    fibers(c, 900, 17, (120, 110, 95), 8)
    c.rect(0, 0, W, 11, fill=(20, 20, 22))
    c.rect(0, 11, W, 12.2, fill=HEAT)
    c.text(4.5, 7.4, 'KARTU MAHASISWA', 3.0, (246, 244, 238), 700, tracking=0.25)
    c.text(81, 7.4, 'Galeri SMKI', 2.6, (210, 206, 196), 500, anchor='rs')
    # photo box with a neutral silhouette
    c.rect(4.5, 16, 25.5, 43, fill=(206, 210, 212), outline=(90, 90, 90), w_mm=0.25)
    c.ellipse(15, 25.5, 5.2, 6.2, fill=(150, 156, 160))
    c.d.chord([*c.p(5.5, 32), *c.p(24.5, 52)], 180, 360, fill=(150, 156, 160))
    c.rect(4.5, 43, 25.5, 44, fill=(244, 242, 236))
    c.text(15, 47, 'Foto', 2.0, (110, 110, 110), 500, anchor='ms')
    # chip seat (the module itself is geometry)
    c.rect(29.5, 16.5, 41.5, 26, fill=(214, 182, 96), r=1.2)

    def field(x, y, label, value, cap=2.3, w=600):
        c.text(x, y, label, 1.35, (110, 106, 98), 600, tracking=0.12)
        c.text(x, y + 3.4, value, cap, INK, w)
    field(29.5, 31, 'NAMA', 'Dimas Arya Pratama')
    field(29.5, 38.6, 'NOMOR INDUK', '2026 0017')
    field(58, 38.6, 'PROGRAM STUDI', 'Sistem Informasi', 2.0)
    c.text(81.4, 25.5, 'P-17', 9.5, INK, 820, anchor='rs', tracking=-0.2)
    c.text(4.5, 51.4, 'Berlaku sampai 31 Desember 2027', 1.9, (90, 86, 80), 500)
    c.rect(56, 48.5, 81.4, 51.6, fill=(30, 30, 30))
    for i in range(40):
        c.rect(56.3 + i * 0.62, 48.8, 56.3 + i * 0.62 + (0.22 if i % 3 else 0.4), 51.3, fill=(246, 244, 238))
    # back: magnetic strip, signature panel, notes
    y0 = H + 2
    c.rect(0, y0 + 5.5, W, y0 + 17.4, fill=(26, 26, 24))
    c.rect(4.5, y0 + 21, 60, y0 + 29, fill=(250, 250, 246), outline=(150, 146, 138), w_mm=0.2)
    c.text(5.2, y0 + 33, 'Tanda tangan pemegang kartu', 1.7, (90, 86, 80), 500)
    for j, ln in enumerate(('Kartu ini milik Galeri SMKI dan wajib dikembalikan', 'saat masa studi berakhir. Bila menemukan kartu ini,',
                            'serahkan ke bagian administrasi akademik.')):
        c.text(4.5, y0 + 40 + j * 3.6, ln, 1.6, (70, 66, 60), 500)
    c.save('smki_s00_card.jpg', 768, 88)

    # WINDOW: the lit display, Atrium view with a thin access banner
    im = atrium(1024)
    im = ImageEnhance.Brightness(im).enhance(1.05)
    d = ImageDraw.Draw(im, 'RGBA')
    d.rectangle([0, 0, 1024, 54], fill=(16, 18, 20, 200))
    d.ellipse([22, 13, 50, 41], fill=(60, 180, 100))
    d.line([(29, 27), (35, 34), (44, 20)], fill=(255, 255, 255), width=4)
    d.text((64, 37), 'Akses diterima, selamat datang di Atrium SMKI', font=font(24, 600), fill=(240, 240, 236), anchor='ls')
    d.text((1000, 37), 'Kartu P-17', font=font(22, 500), fill=(200, 200, 196), anchor='rs')
    save(caption_box(im, 'Atrium SMKI'), 'smki_s00_window.jpg', 80)


# S01 records cabinet --------------------------------------------------------------------------------------

S01_LABELS = ['Kartu Rencana Studi', 'Kartu Hasil Studi', 'Transkrip Nilai', 'Data Pribadi',
              'Kehadiran Kuliah', 'Beasiswa', 'Cuti Akademik', 'Skripsi',
              'Yudisium', 'Wisuda', 'Surat Keterangan', 'Alumni',
              'Angkatan 2023', 'Angkatan 2024', 'Angkatan 2025', 'Angkatan 2026']


def s01():
    A = Sheet(400.0, 400.0, 1024, (226, 205, 152))
    for i, lab in enumerate(S01_LABELS):
        x0, y0 = (i % 4) * 90.0, (i // 4) * 26.0
        A.rect(x0, y0, x0 + 90, y0 + 26, fill=(240, 234, 216))
        A.rect(x0 + 3, y0 + 3, x0 + 87, y0 + 23, outline=(150, 130, 100), w_mm=0.3)
        A.text(x0 + 45, y0 + 13.5, lab, 4.6 if len(lab) < 17 else 4.1, (30, 26, 22), 650, anchor='ms')
        A.text(x0 + 45, y0 + 20.5, f'Laci {i + 1:02d}', 2.6, (110, 100, 86), 500, anchor='ms')
    A.rect(0, 110, 160, 150, fill=(240, 234, 216))
    A.rect(3, 113, 157, 147, outline=(150, 130, 100), w_mm=0.4)
    A.text(80, 129, 'Rekam Akademik', 9, (30, 26, 22), 750, anchor='ms', path=GEORGIA)
    A.text(80, 141, 'Mahasiswa aktif, laci induk', 4.2, (90, 80, 66), 500, anchor='ms')
    A.rect(170, 110, 290, 135, fill=(246, 242, 230))
    A.text(176, 126, 'P-17  Dimas Arya Pratama', 5.6, (30, 26, 22), 650)
    # folder cover print 300 x 220 on manila
    A.rect(0, 160, 300, 380, fill=(226, 205, 152))
    fibers(A, 1600, 31, (150, 120, 70), 26)
    A.rect(20, 180, 280, 182, fill=(150, 40, 30))
    A.text(20, 206, 'REKAM AKADEMIK', 13, (60, 44, 24), 800, tracking=0.8)
    A.text(20, 224, 'Nomor induk 2026 0017', 7, (70, 54, 30), 550)
    A.text(20, 238, 'Program studi Sistem Informasi', 7, (70, 54, 30), 550)
    A.rect(200, 300, 280, 360, outline=(150, 40, 30, 200), w_mm=1.6)
    A.text(240, 326, 'ARSIP', 9, (150, 40, 30, 210), 800, anchor='ms', tracking=0.5)
    A.text(240, 344, 'Galeri SMKI', 5, (150, 40, 30, 210), 600, anchor='ms')
    A.save('smki_s01_atlas.jpg', 1024, 84)

    # inner record sheet, 600 x 440 mm, figure box 480 x 270 at (100, 150)
    W, H = 600.0, 440.0
    s = Sheet(W, H, 1024, (246, 244, 236))
    fibers(s, 1800, 12, (150, 140, 120), 9)
    s.text(20, 36, 'Rekam Akademik Mahasiswa', 15, INK, 760)
    s.text(W - 20, 36, 'Formulir 01', 6, (120, 116, 108), 600, anchor='rs')
    s.rect(20, 44, W - 20, 45.4, fill=HEAT)
    fields = [('Nama', 'Dimas Arya Pratama'), ('Nomor induk', '2026 0017'), ('Program studi', 'Sistem Informasi'),
              ('Angkatan', '2026'), ('Status', 'Aktif'), ('Dosen wali', 'Ibu Rina Wulandari'),
              ('Indeks prestasi kumulatif', '3,62'), ('Jumlah kredit', '96'), ('Ruang belajar', 'Atrium SMKI')]
    for i, (k, v) in enumerate(fields):
        x = 100 + (i % 3) * 166
        y = 64 + (i // 3) * 26
        s.text(x, y, k, 4.6, (120, 116, 108), 600)
        s.text(x, y + 11, v, 6.6, INK, 600)
        s.rect(x, y + 14, x + 156, y + 14.4, fill=(180, 176, 166))
    # photo box and stamp in the left column
    s.rect(20, 56, 86, 136, fill=(214, 216, 216), outline=(90, 90, 90), w_mm=0.5)
    s.ellipse(53, 84, 13, 16, fill=(160, 166, 170))
    s.d.chord([*s.p(28, 104), *s.p(78, 150)], 180, 360, fill=(160, 166, 170))
    s.rect(20, 136, 86, 140, fill=(246, 244, 236))
    s.text(53, 148, 'Foto', 4.4, (110, 110, 110), 500, anchor='ms')
    s.ellipse(53, 300, 28, 28, outline=(150, 40, 30, 190), w_mm=1.4)
    s.text(53, 298, 'TERVERIFIKASI', 3.4, (150, 40, 30, 200), 800, anchor='ms')
    s.text(53, 307, 'Biro Akademik', 3.0, (150, 40, 30, 200), 600, anchor='ms')
    s.text(20, 420, 'Tanda tangan', 4.2, (120, 116, 108), 500)
    s.line([(20, 410), (86, 404), (70, 412), (90, 408)], (40, 40, 80, 200), 0.6)
    box = (100.0, 150.0, 480.0, 270.0)
    s.rect(box[0] - 1.2, box[1] - 1.2, box[0] + box[2] + 1.2, box[1] + box[3] + 1.2, fill=(60, 60, 60))
    s.rect(box[0], box[1], box[0] + box[2], box[1] + box[3], fill=(200, 200, 196))
    s.text(100, 434, 'Gambar 1. Atrium SMKI, ruang belajar mahasiswa P-17', 5.2, (60, 58, 54), 600)
    s.save('smki_s01_sheet.jpg', 1024, 84)
    save(caption_box(as_print(atrium(1024)), 'Atrium SMKI'), 'smki_s01_window.jpg', 80)


# S03 lever-arch binder -------------------------------------------------------------------------------------

DIVIDERS = [('A.5', 'Organisasi', (181, 64, 47), '37 kontrol', ['A.5.1 Kebijakan keamanan informasi', 'A.5.9 Inventaris informasi dan aset terkait',
                                                                  'A.5.15 Kendali akses', 'A.5.24 Perencanaan manajemen insiden']),
            ('A.6', 'Orang', (201, 138, 43), '8 kontrol', ['A.6.1 Penyaringan', 'A.6.3 Kesadaran, pendidikan dan pelatihan', 'A.6.7 Bekerja jarak jauh']),
            ('A.7', 'Fisik', (78, 125, 82), '14 kontrol', ['A.7.1 Perimeter keamanan fisik', 'A.7.2 Entri fisik', 'A.7.4 Pemantauan keamanan fisik']),
            ('A.8', 'Teknologi', (61, 92, 140), '34 kontrol', ['A.8.1 Perangkat titik akhir pengguna', 'A.8.5 Autentikasi aman',
                                                              'A.8.13 Cadangan informasi', 'A.8.24 Penggunaan kriptografi'])]
PW3, PH3 = 560.0, 390.0
HOLES = (15.0, 70.0)


def holes(s, x, back=False):
    for dy in (-HOLES[1], HOLES[1]):
        s.ellipse(x, PH3 / 2 + dy, 4.2, 4.2, fill=(30, 28, 26))


def page_face(kind, idx=0, back=False):
    """One face of a page, 560 x 390 mm. Front faces keep the holes on the left, back faces on the right."""
    if kind == 'div':
        code, name, col, count, items = DIVIDERS[idx]
        bg = tuple(int(c * 0.35 + 255 * 0.65) for c in col)
    else:
        bg = (247, 246, 240)
    s = Sheet(PW3, PH3, 512, bg)
    fibers(s, 900, 40 + idx + (100 if back else 0), (150, 140, 120), 9)
    hx = PW3 - HOLES[0] if back else HOLES[0]
    holes(s, hx)
    x0 = 60.0 if not back else 30.0
    if kind == 'title' and not back:
        s.text(x0, 90, 'Annex A ISO/IEC 27001:2022', 22, INK, 780)
        s.rect(x0, 104, x0 + 200, 106, fill=HEAT)
        s.text(x0, 140, 'Kontrol Keamanan Informasi', 13, (50, 48, 44), 600)
        s.text(x0, 164, 'dan Pernyataan Keberlakuan (SoA)', 13, (50, 48, 44), 600)
        s.text(x0, 330, '93 kontrol dalam 4 tema', 9, (90, 86, 80), 600)
        s.text(x0, 350, 'Galeri SMKI, ruang S03', 7, (120, 116, 108), 500)
    elif kind == 'title':
        s.text(x0, 60, 'Daftar isi', 14, INK, 700)
        for j, (code, name, col, count, items) in enumerate(DIVIDERS):
            s.rect(x0, 84 + j * 40, x0 + 10, 94 + j * 40, fill=col)
            s.text(x0 + 20, 94 + j * 40, f'{code} {name}', 10, INK, 600)
            s.text(x0 + 330, 94 + j * 40, count, 8, (100, 96, 90), 500, anchor='rs')
        s.text(x0 + 20, 94 + 4 * 40, 'Pernyataan Keberlakuan (SoA)', 10, INK, 600)
    elif kind == 'div' and not back:
        s.rect(0, 0, 36, PH3, fill=col)
        holes(s, hx)
        s.text(x0, 96, code, 40, col, 800)
        s.text(x0, 140, f'Kontrol {name}', 18, INK, 700)
        s.text(x0, 164, count, 10, (90, 86, 80), 600)
        for j, it in enumerate(items):
            s.text(x0, 214 + j * 30, it, 9.5, (50, 48, 44), 520)
    elif kind == 'div':
        s.rect(PW3 - 36, 0, PW3, PH3, fill=col)
        holes(s, hx)
        s.text(x0, 60, f'{code} {name}, lanjutan', 12, INK, 700)
        for j, it in enumerate(items):
            s.text(x0, 96 + j * 26, it, 8.5, (50, 48, 44), 520)
            s.text(x0 + 470, 96 + j * 26, 'berlaku', 7.5, (60, 120, 70), 600, anchor='rs')
    return s.img


def s03():
    # atlas A: six 512 x 357 slots: title front, title back, four divider fronts
    faces = [page_face('title'), page_face('title', back=True)] + [page_face('div', i) for i in range(4)]
    A = Image.new('RGB', (1024, 1024))
    for i, im in enumerate(faces):
        A.paste(im.resize((512, 341), Image.LANCZOS), ((i % 2) * 512, (i // 2) * 341))
    A.save(os.path.join(OUT, 'smki_s03_pages.jpg'), quality=84, optimize=True)
    print('wrote smki_s03_pages.jpg', A.size, os.path.getsize(os.path.join(OUT, 'smki_s03_pages.jpg')) // 1024, 'KB')
    # atlas B: divider backs (four slots) and the tab strip and cover labels
    B = Image.new('RGB', (1024, 1024), (20, 20, 20))
    for i in range(4):
        B.paste(page_face('div', i, back=True).resize((512, 341), Image.LANCZOS), ((i % 2) * 512, (i // 2) * 341))
    t = Sheet(400.0, 120.0, 1024, (20, 20, 20))
    for i, (code, name, col, count, items) in enumerate(DIVIDERS):
        t.rect(i * 100, 0, i * 100 + 96, 30, fill=col)
        t.text(i * 100 + 48, 20, f'{code} {name}', 8.2, (255, 255, 255), 700, anchor='ms')
    t.rect(0, 40, 250, 110, fill=(238, 236, 228))
    t.rect(4, 44, 246, 106, outline=(40, 40, 40), w_mm=0.6)
    t.text(125, 72, 'Annex A dan SoA', 16, INK, 760, anchor='ms')
    t.text(125, 92, 'ISO/IEC 27001:2022, Galeri SMKI', 7, (80, 76, 70), 500, anchor='ms')
    t.rect(260, 40, 300, 120, fill=(238, 236, 228))
    t.vtext(280, 80, 'Annex A dan SoA', 5.5, (20, 20, 20, 255), 700)
    tim = t.img.resize((1024, 307), Image.LANCZOS)
    B.paste(tim, (0, 700))
    B.save(os.path.join(OUT, 'smki_s03_backs.jpg'), quality=84, optimize=True)
    print('wrote smki_s03_backs.jpg', os.path.getsize(os.path.join(OUT, 'smki_s03_backs.jpg')) // 1024, 'KB')
    # SoA page, WINDOW box 480 x 270 at (60, 64)
    s = Sheet(PW3, PH3, 1024, (247, 246, 240))
    fibers(s, 1600, 77, (150, 140, 120), 9)
    holes(s, HOLES[0])
    s.text(60, 36, 'Pernyataan Keberlakuan (SoA)', 15, INK, 760)
    s.text(540, 36, 'Lampiran 1', 6.5, (120, 116, 108), 600, anchor='rs')
    s.rect(60, 44, 540, 45.4, fill=HEAT)
    s.text(60, 56, 'Ringkasan penerapan 93 kontrol Annex A untuk ruang belajar Atrium SMKI', 5.6, (80, 76, 70), 520)
    s.rect(58.8, 62.8, 541.2, 335.2, fill=(60, 60, 60))
    s.rect(60, 64, 540, 334, fill=(200, 200, 196))
    s.text(60, 352, 'Gambar 1. Atrium SMKI, lingkup penerapan kontrol', 6, (60, 58, 54), 600)
    s.text(60, 372, 'Disetujui pimpinan pada 12 Desember 2026', 5.4, (110, 106, 98), 500)
    s.text(540, 372, 'Halaman 41', 5.4, (110, 106, 98), 500, anchor='rs')
    s.save('smki_s03_soa.jpg', 1024, 84)
    save(caption_box(as_print(atrium(1024)), 'Atrium SMKI'), 'smki_s03_window.jpg', 80)


# S07 campus map --------------------------------------------------------------------------------------------

MW, MH = 1120.0, 630.0
MAP_WIN = (280.0, 157.5, 840.0, 472.5)
GRASS, ROAD, ROAD_EDGE = (204, 219, 180), (251, 249, 243), (176, 170, 158)
BRICK, SAND, SLATE = (196, 122, 94), (224, 198, 152), (150, 160, 174)


def building(s, x0, y0, x1, y1, col, name, cap=7.0, sub=None, r=2.0):
    s.rect(x0 + 2.5, y0 + 3, x1 + 2.5, y1 + 3, fill=(0, 0, 0, 45), r=r)
    s.rect(x0, y0, x1, y1, fill=col, outline=tuple(int(c * 0.62) for c in col), w_mm=1.0, r=r)
    # roof ridge lines give the blocks a little relief
    s.line([(x0 + 6, (y0 + y1) / 2), (x1 - 6, (y0 + y1) / 2)], tuple(int(c * 0.85) for c in col) + (160,), 0.8)
    w = s.width(name, cap, 650)
    s.rect((x0 + x1) / 2 - w / 2 - 3, (y0 + y1) / 2 - cap * 0.95, (x0 + x1) / 2 + w / 2 + 3, (y0 + y1) / 2 + cap * 0.55,
           fill=(255, 253, 246, 225), r=1.2)
    s.text((x0 + x1) / 2, (y0 + y1) / 2 + cap * 0.3, name, cap, INK, 650, anchor='ms')
    if sub:
        s.text((x0 + x1) / 2, y1 - 5, sub, cap * 0.55, (40, 36, 30), 520, anchor='ms')


def road(s, pts, w=14.0):
    s.line(pts, ROAD_EDGE, w + 2.4)
    s.line(pts, ROAD, w)


def map_front(win):
    s = Sheet(MW, MH, 2048, (241, 237, 224))
    fibers(s, 4000, 71, (150, 140, 120), 8)
    s.rect(256, 142, 864, 488, fill=GRASS)
    s.rect(380, 520, 540, 606, fill=GRASS)
    road(s, [(0, 130), (MW, 130)])
    road(s, [(0, 500), (MW, 500)])
    road(s, [(245, 0), (245, MH)])
    road(s, [(875, 0), (875, MH)])
    road(s, [(560, 500), (560, MH)], 18)
    for x in range(260, 862, 24):
        s.line([(x, 494), (x + 12, 494)], (190, 184, 170), 0.6)
    building(s, 40, 168, 215, 272, BRICK, 'Gedung Rektorat', sub='Biro Akademik, lantai 2')
    building(s, 40, 296, 215, 402, SAND, 'Perpustakaan Pusat', sub='Buka 08.00 sampai 21.00')
    building(s, 40, 428, 175, 486, SLATE, 'Auditorium', r=10)
    building(s, 905, 165, 1090, 258, SLATE, 'Pusat Data', sub='Akses dengan kartu, ruang server')
    building(s, 905, 284, 1090, 382, BRICK, 'Laboratorium Komputer', cap=6.4, sub='Lab 1 sampai Lab 4')
    building(s, 905, 408, 995, 486, SAND, 'Kuliah A', cap=6.2)
    building(s, 1005, 408, 1095, 486, SAND, 'Kuliah B', cap=6.2)
    building(s, 330, 28, 520, 108, SAND, 'Asrama Mahasiswa')
    building(s, 895, 30, 995, 108, BRICK, 'Kantin', cap=6.4)
    building(s, 585, 552, 640, 590, SLATE, 'Pos', cap=5.0)
    # sports field with a running track
    s.rect(556, 22, 812, 112, fill=(150, 186, 120), outline=(110, 140, 90), w_mm=0.8, r=4)
    s.rect(572, 34, 796, 100, outline=(236, 232, 220), w_mm=2.2, r=30)
    s.rect(600, 48, 768, 86, outline=(236, 232, 220), w_mm=0.8)
    s.text(684, 72, 'Lapangan Olahraga', 6.0, (40, 60, 34), 650, anchor='ms')
    # parking with stalls
    s.rect(892, 530, 1100, 612, fill=(206, 204, 198), outline=(150, 146, 138), w_mm=0.8)
    for x in range(900, 1096, 14):
        s.line([(x, 534), (x, 556)], (245, 245, 240), 0.8)
        s.line([(x, 586), (x, 608)], (245, 245, 240), 0.8)
    s.text(996, 576, 'Parkir Timur', 6.0, (40, 40, 40), 650, anchor='ms')
    s.text(460, 568, 'Taman Baca', 6.0, (40, 60, 34), 650, anchor='ms')
    # trees
    rnd = np.random.default_rng(5)
    for _ in range(70):
        x, y = rnd.uniform(258, 862), rnd.uniform(144, 486)
        if MAP_WIN[0] - 8 < x < MAP_WIN[2] + 8 and MAP_WIN[1] - 8 < y < MAP_WIN[3] + 8:
            continue
        s.ellipse(x + 1.2, y + 1.5, 4.5, 4.5, fill=(0, 0, 0, 40))
        s.ellipse(x, y, 4.5, 4.5, fill=(120, 160, 96), outline=(90, 124, 72), w_mm=0.5)
    # main gate
    for x in (538, 582):
        s.rect(x - 4, 612, x + 4, 624, fill=(120, 112, 100))
    s.text(560, 606, 'Gerbang Utama', 6.0, INK, 700, anchor='ms')
    # title, legend, north arrow
    s.rect(18, 16, 222, 116, fill=(255, 253, 246), outline=INK, w_mm=0.8)
    s.rect(18, 16, 222, 22, fill=HEAT)
    s.text(28, 50, 'Peta Kampus UCD', 15, INK, 760)
    s.text(28, 68, 'Simulasi audit SMKI, Galeri 17', 5.6, (60, 56, 50), 560)
    s.text(28, 84, 'Lokasi ruang belajar dan fasilitas TI', 5.0, (90, 86, 78), 500)
    s.text(28, 104, 'Skala 1 : 2.000', 5.0, (90, 86, 78), 600)
    s.ellipse(1050, 66, 34, 34, fill=(255, 253, 246), outline=INK, w_mm=0.8)
    s.d.polygon([s.p(1050, 38), s.p(1060, 72), s.p(1050, 64), s.p(1040, 72)], fill=HEAT)
    s.text(1050, 98, 'U', 8, INK, 700, anchor='ms')
    s.rect(18, 530, 222, 620, fill=(255, 253, 246), outline=INK, w_mm=0.6)
    s.text(28, 546, 'Keterangan', 6.4, INK, 700)
    for i, (col, lab) in enumerate(((BRICK, 'Gedung layanan'), (SAND, 'Gedung akademik'), (SLATE, 'Fasilitas TI'), (GRASS, 'Taman dan lapangan'))):
        y = 556 + i * 12
        s.rect(28, y, 40, y + 8, fill=col, outline=(80, 80, 80), w_mm=0.3)
        s.text(46, y + 7, lab, 4.6, (50, 48, 44), 520)
    for i in range(4):
        s.rect(130 + i * 20, 604, 150 + i * 20, 609, fill=INK if i % 2 == 0 else (255, 253, 246), outline=INK, w_mm=0.3)
    s.text(130, 600, '0', 3.8, INK, 500, anchor='ms')
    s.text(210, 600, '160 m', 3.8, INK, 500, anchor='ms')
    # column letters and row numbers, one letter per fold panel
    for k in range(8):
        s.text(70 + 140 * k, 10, 'ABCDEFGH'[k], 4.6, (120, 114, 104), 700, anchor='ms')
        if k:
            s.line([(140 * k, 0), (140 * k, 4)], (150, 144, 132), 0.5)
            s.line([(140 * k, MH - 4), (140 * k, MH)], (150, 144, 132), 0.5)
    s.text(8, 160, '1', 4.6, (120, 114, 104), 700, anchor='ms')
    s.text(8, 475, '2', 4.6, (120, 114, 104), 700, anchor='ms')
    # the Atrium inset with its tab and the you-are-here pin
    x0, y0, x1, y1 = MAP_WIN
    s.rect(x0 - 2.2, y0 - 2.2, x1 + 2.2, y1 + 2.2, fill=(34, 34, 34))
    s.rect(x0, 137.5, x0 + 210, y0 - 2.2, fill=(34, 34, 34))
    s.text(x0 + 8, 151.5, 'Atrium SMKI, ruang belajar 17', 6.4, (250, 248, 240), 650)
    s.paste(win, x0, y0, x1, y1)
    s.ellipse(560, 494, 6, 6, fill=HEAT, outline=(255, 255, 255), w_mm=1.2)
    s.text(572, 512, 'Anda di sini', 5.2, (160, 50, 30), 700)
    im = s.img.resize((2048, 1152), Image.LANCZOS)
    # keep the inset pixel-identical to the WINDOW texture so the swap at the end is invisible
    im.paste(win.resize((1024, 576), Image.LANCZOS), (512, 288))
    im.save(os.path.join(OUT, 'smki_s07_map.jpg'), quality=82, optimize=True)
    print('wrote smki_s07_map.jpg', os.path.getsize(os.path.join(OUT, 'smki_s07_map.jpg')) // 1024, 'KB')


T_BACK = [('Indeks gedung', ['Auditorium, C2', 'Gedung Rektorat, A1', 'Kantin, G1']),
          ('Indeks gedung', ['Kuliah A dan B, G2', 'Laboratorium, G1', 'Lapangan, E1']),
          ('Indeks gedung', ['Perpustakaan, A2', 'Pusat Data, G1', 'Pos Satpam, E2']),
          ('Jam layanan', ['Perpustakaan 08.00 sampai 21.00', 'Biro Akademik 08.00 sampai 15.30', 'Laboratorium 07.30 sampai 18.00']),
          ('Kontak penting', ['Pos Satpam, telepon 110', 'Layanan TI, telepon 2026', 'Klinik kampus, telepon 119']),
          ('Aturan tamu', ['Tamu wajib memakai kartu tamu', 'Kartu dikembalikan di pos satpam', 'Area server hanya dengan pendamping']),
          ('Catatan auditor', ['Tanggal kunjungan 12 12 2026', 'Tim audit kelompok 1', 'Lingkup: Atrium SMKI']),
          ('Galeri 17', ['Peta ini bagian dari', 'Simulasi kampus UCD', 'Pertemuan 12'])]


def s07():
    win = caption_box(as_print(atrium(1024)), 'Atrium SMKI')
    save(win, 'smki_s07_window.jpg', 82)
    map_front(win)
    kraft()
    A = Image.new('RGB', (1024, 1024), (236, 232, 220))
    # T backs: upright for a viewer above the map while the top row lies folded on the bottom row
    t = Sheet(MW, 315.0, 1024, (238, 234, 222))
    fibers(t, 1200, 81, (150, 140, 120), 8)
    for i, (head, lines) in enumerate(T_BACK):
        x = 140 * i + 14
        t.text(x, 40, head, 8.5, INK, 700)
        t.rect(x, 48, x + 40, 49.5, fill=HEAT)
        for j, ln in enumerate(lines):
            t.text(x, 74 + j * 22, ln, 5.6 if len(ln) < 26 else 4.6, (60, 56, 50), 520)
        t.text(x, 290, f'Panel {"ABCDEFGH"[i]}1', 4.4, (140, 134, 124), 600)
    A.paste(t.img.resize((1024, 288), Image.LANCZOS), (0, 0))
    # B backs, drawn for a viewer who sees the panel turned over left to right: image column j is map panel 7 - j
    b = Sheet(MW, 315.0, 1024, (238, 234, 222))
    fibers(b, 1200, 82, (150, 140, 120), 8)
    for j in range(8):
        k = 7 - j
        x = 140 * j
        if k == 1:
            b.rect(x, 0, x + 140, 315, fill=(186, 74, 52))
            b.rect(x + 10, 12, x + 130, 303, outline=(246, 236, 220), w_mm=0.8)
            b.text(x + 70, 70, 'PETA', 15, (250, 244, 232), 800, anchor='ms', tracking=1.0)
            b.text(x + 70, 96, 'KAMPUS', 11, (250, 244, 232), 800, anchor='ms', tracking=0.8)
            b.text(x + 70, 130, 'UCD', 22, (250, 244, 232), 800, anchor='ms', tracking=1.0)
            b.ellipse(x + 70, 190, 30, 30, outline=(250, 244, 232), w_mm=1.2)
            b.d.polygon([b.p(x + 70, 166), b.p(x + 79, 198), b.p(x + 70, 190), b.p(x + 61, 198)], fill=(250, 244, 232))
            b.text(x + 70, 250, 'Simulasi audit SMKI', 5.4, (250, 244, 232), 600, anchor='ms')
            b.text(x + 70, 266, 'Galeri 17, Pertemuan 12', 4.6, (250, 244, 232), 520, anchor='ms')
            b.text(x + 70, 290, 'Skala 1 : 2.000', 4.6, (250, 244, 232), 520, anchor='ms')
        else:
            b.text(x + 14, 40, 'Catatan', 8, (120, 114, 104), 700)
            for r in range(9):
                b.line([(x + 14, 70 + r * 26), (x + 126, 70 + r * 26)], (200, 194, 180), 0.5)
    A.paste(b.img.resize((1024, 288), Image.LANCZOS), (0, 300))
    # tube label, full circumference 534 mm by 220 mm, front of the tube at the centre
    l = Sheet(534.0, 220.0, 1024, (232, 220, 192))
    fibers(l, 1500, 83, (140, 120, 90), 12)
    l.rect(0, 14, 534, 22, fill=(186, 74, 52))
    l.rect(0, 198, 534, 206, fill=(186, 74, 52))
    l.text(267, 84, 'PETA KAMPUS UCD', 22, INK, 800, anchor='ms', tracking=1.2)
    l.text(267, 112, 'Peta lipat, delapan kali dua panel', 8, (60, 54, 44), 560, anchor='ms')
    l.text(267, 134, 'Simulasi audit SMKI, Galeri 17', 8, (60, 54, 44), 560, anchor='ms')
    l.rect(207, 150, 327, 184, fill=(250, 246, 236), outline=INK, w_mm=0.5)
    rnd = np.random.default_rng(9)
    x = 213.0
    while x < 321:
        w = rnd.choice([0.6, 1.0, 1.6])
        l.rect(x, 154, x + w, 176, fill=INK)
        x += w + rnd.choice([0.7, 1.1])
    l.text(267, 182, '2026 0017 1212', 3.6, INK, 600, anchor='ms')
    l.text(100, 170, 'Arsip Kampus', 7, (90, 80, 64), 650, anchor='ms')
    l.text(434, 170, 'Jangan dilipat ulang', 6, (90, 80, 64), 560, anchor='ms')
    A.paste(l.img.resize((1024, 422), Image.LANCZOS), (0, 600))
    A.save(os.path.join(OUT, 'smki_s07_back.jpg'), quality=82, optimize=True)
    print('wrote smki_s07_back.jpg', os.path.getsize(os.path.join(OUT, 'smki_s07_back.jpg')) // 1024, 'KB')


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    which = sys.argv[1:] or ['common', 's02']
    for w in which:
        globals()[w]()
