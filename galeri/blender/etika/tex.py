"""Textures for the Etika gate objects (system python3, Pillow + numpy). Writes only etika_* files into
galeri/blender/tex/. Run: python3 galeri/blender/etika/tex.py [e01 e02 ... bench common]

All printed text is Indonesian. Fonts: Inter (SIL OFL) from ~/Library/Fonts, Georgia and Menlo from macOS.
"""
import math, os, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'tex')
os.makedirs(OUT, exist_ok=True)
INTER = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
SERIF = '/System/Library/Fonts/Supplemental/Georgia.ttf'
SERIF_B = '/System/Library/Fonts/Supplemental/Georgia Bold.ttf'
SERIF_I = '/System/Library/Fonts/Supplemental/Georgia Italic.ttf'
MONO = '/System/Library/Fonts/Menlo.ttc'


def font(px, weight=400, path=None):
    px = max(4, int(round(px)))
    if path:
        return ImageFont.truetype(path, px)
    f = ImageFont.truetype(INTER, px)
    f.set_variation_by_axes([32 if px > 60 else 14, weight])
    return f


def save(img, name, quality=86):
    path = os.path.join(OUT, name)
    if name.endswith('.jpg'):
        img.convert('RGB').save(path, quality=quality, subsampling=0 if quality > 90 else 2, optimize=True)
    else:
        img.save(path, optimize=True)
    print('wrote', name, img.size, os.path.getsize(path) // 1024, 'KB')


# Noise and maps -------------------------------------------------------------------------------------

def pnoise(h, w, sy, sx, seed):
    """Periodic (tileable) gaussian-filtered noise, zero mean, unit std. sy, sx: correlation lengths in px."""
    rnd = np.random.default_rng(seed)
    z = rnd.normal(0, 1, (h, w))
    fy = np.fft.fftfreq(h)[:, None]
    fx = np.fft.fftfreq(w)[None, :]
    filt = np.exp(-((fy * sy * math.pi) ** 2 + (fx * sx * math.pi) ** 2))
    r = np.real(np.fft.ifft2(np.fft.fft2(z) * filt))
    return (r - r.mean()) / (r.std() + 1e-9)


def normal_from_height(h, k=2.0):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    nx, ny, nz = -gx * k, gy * k, np.ones_like(h)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    out = np.dstack([nx / ln, ny / ln, nz / ln]) * 0.5 + 0.5
    return Image.fromarray((out * 255).astype(np.uint8))


def lerp_rgb(a, b, t):
    a, b = np.array(a, np.float32), np.array(b, np.float32)
    return a + (b - a) * t[..., None]


def wood(name, light, dark, n=512, seed=1, rings=9.0, warp=1.6, pores=0.35, k=2.4, quality=84):
    """Tileable plank texture, grain along U (image x). Writes <name>.jpg and <name>_n.jpg."""
    y = np.arange(n)[:, None] / n
    w1 = pnoise(n, n, 60, 400, seed)
    w2 = pnoise(n, n, 14, 120, seed + 1)
    ph = y * rings + warp * 0.18 * w1 + 0.05 * w2
    ring = 0.5 + 0.5 * np.sin(2 * math.pi * ph)
    ring = ring ** 2.2
    streak = pnoise(n, n, 1.2, 60, seed + 2)
    pore = pnoise(n, n, 0.7, 6, seed + 3)
    blot = pnoise(n, n, 90, 160, seed + 4)
    t = np.clip(0.55 * ring + 0.12 * streak + pores * 0.10 * pore + 0.10 * blot + 0.2, 0, 1)
    rgb = lerp_rgb(light, dark, t)
    save(Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)), name + '.jpg', quality)
    h = -(0.6 * ring + 0.25 * streak + 0.5 * np.clip(pore, -3, -0.8))
    save(normal_from_height(h, k), name + '_n.jpg', 74)


def brushed(name, n=256, seed=5, k=1.2):
    """Tileable brushed-metal normal map, streaks along U."""
    h = pnoise(n, n, 0.6, 80, seed) * 0.6 + pnoise(n, n, 3, 200, seed + 1) * 0.4
    save(normal_from_height(h, k), name, 82)


def paper_normal(name, n=256, seed=11, k=0.9):
    h = pnoise(n, n, 1.0, 1.0, seed) * 0.5 + pnoise(n, n, 2.5, 2.5, seed + 1) * 0.6 + pnoise(n, n, 0.6, 9, seed + 2) * 0.4
    save(normal_from_height(h, k), name, 80)


def cloth_normal(name, n=256, k=2.2):
    """Book cloth: a fine woven grid."""
    y, x = np.mgrid[0:n, 0:n]
    h = 0.5 * np.sin(2 * math.pi * x / 4.0) * np.sin(2 * math.pi * y / 4.0) + 0.3 * pnoise(n, n, 1, 1, 9)
    save(normal_from_height(h, k), name, 80)


class Canvas:
    """Drawing surface in millimetres with supersampling."""

    def __init__(self, w_mm, h_mm, px_w, bg, ss=2):
        self.k = px_w * ss / w_mm
        self.px_w, self.ss = px_w, ss
        self.img = Image.new('RGB', (int(round(px_w * ss)), int(round(h_mm * self.k))), bg)
        self.d = ImageDraw.Draw(self.img, 'RGBA')
        self.w, self.h = w_mm, h_mm

    def p(self, x, y):
        return (x * self.k, y * self.k)

    def rect(self, x0, y0, x1, y1, fill=None, outline=None, w=0.3, r=0):
        box = [*self.p(x0, y0), *self.p(x1, y1)]
        if r:
            self.d.rounded_rectangle(box, radius=r * self.k, fill=fill, outline=outline,
                                     width=max(1, int(round(w * self.k))) if outline else 0)
        else:
            self.d.rectangle(box, fill=fill, outline=outline, width=max(1, int(round(w * self.k))) if outline else 0)

    def line(self, pts, fill, w=0.3):
        self.d.line([self.p(*q) for q in pts], fill=fill, width=max(1, int(round(w * self.k))), joint='curve')

    def ellipse(self, x0, y0, x1, y1, fill=None, outline=None, w=0.3):
        self.d.ellipse([*self.p(x0, y0), *self.p(x1, y1)], fill=fill, outline=outline,
                       width=max(1, int(round(w * self.k))) if outline else 0)

    def text(self, x, y, s, size_mm, fill, weight=400, anchor='ls', path=None, tracking=0.0):
        f = font(size_mm * self.k, weight, path)
        if not tracking:
            self.d.text(self.p(x, y), s, font=f, fill=fill, anchor=anchor)
            return f.getlength(s) / self.k
        total = sum(f.getlength(c) for c in s) + tracking * self.k * (len(s) - 1)
        cx = x * self.k - (total if anchor[0] == 'r' else total / 2 if anchor[0] == 'm' else 0)
        for c in s:
            self.d.text((cx, y * self.k), c, font=f, fill=fill, anchor='l' + anchor[1])
            cx += f.getlength(c) + tracking * self.k
        return total / self.k

    def width(self, s, size_mm, weight=400, path=None):
        return font(size_mm * self.k, weight, path).getlength(s) / self.k

    def wrap(self, x, y, s, size_mm, maxw, lead, fill, weight=400, path=None):
        words, line, yy = s.split(), '', y
        for wd in words:
            t = (line + ' ' + wd).strip()
            if self.width(t, size_mm, weight, path) > maxw and line:
                self.text(x, yy, line, size_mm, fill, weight, path=path)
                yy += lead
                line = wd
            else:
                line = t
        if line:
            self.text(x, yy, line, size_mm, fill, weight, path=path)
            yy += lead
        return yy

    def out(self, px_w=None, px_h=None):
        w = px_w or self.px_w
        h = px_h or int(round(self.img.height * w / self.img.width))
        return self.img.resize((w, h), Image.LANCZOS)


def vignette(img, strength=0.35, power=2.0):
    a = np.asarray(img).astype(np.float32)
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2) / math.sqrt(2)
    a *= (1 - strength * d ** power)[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def edge_ao(img, px=18, strength=0.25):
    """Darken towards the image border (painted contact shadow for printed panels)."""
    a = np.asarray(img).astype(np.float32)
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    d = np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)).astype(np.float32)
    f = 1 - strength * np.clip(1 - d / px, 0, 1) ** 2
    return Image.fromarray(np.clip(a * f[..., None], 0, 255).astype(np.uint8))


def grain_overlay(img, amount=6, seed=3):
    a = np.asarray(img).astype(np.float32)
    rnd = np.random.default_rng(seed)
    a += rnd.normal(0, amount, a.shape[:2])[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


INK = (24, 22, 20)
PAPER = (244, 238, 224)
BRASS = (176, 141, 87)


# Common ----------------------------------------------------------------------------------------------

def common():
    wood('etika_walnut', (128, 84, 54), (58, 34, 22), seed=1, rings=7.0)
    wood('etika_oak', (186, 132, 84), (112, 68, 38), seed=21, rings=11.0, warp=1.2)
    wood('etika_bench_wood', (176, 98, 52), (92, 46, 22), seed=31, rings=8.0, pores=0.6, k=3.2)
    brushed('etika_brushed_n.jpg')
    paper_normal('etika_paper_n.jpg')
    cloth_normal('etika_cloth_n.jpg')


# E01 mirror ------------------------------------------------------------------------------------------

def e01():
    """Soft baked reflection of the room behind the camera (the door wall), 16:9, and the brass plaque."""
    W, H = 1024, 576
    img = Image.new('RGB', (W, H), (34, 24, 20))
    d = ImageDraw.Draw(img, 'RGBA')
    # ceiling light, top centre
    d.ellipse([W * 0.30, -H * 0.42, W * 0.70, H * 0.16], fill=(255, 226, 170))
    d.rectangle([0, 0, W, H * 0.09], fill=(70, 46, 34, 180))
    # side bookcases converging towards the door
    for s in (-1, 1):
        x0 = W / 2 + s * W * 0.5
        x1 = W / 2 + s * W * 0.27
        d.polygon([(x0, -20), (x1, H * 0.12), (x1, H * 0.88), (x0, H + 20)], fill=(92, 60, 40))
        for k in range(7):
            t = k / 6
            ya, yb = -20 + (H + 40) * t, H * 0.12 + H * 0.76 * t
            d.line([(x0, ya), (x1, yb)], fill=(58, 36, 24), width=5)
        for k in range(10):
            t = k / 9
            xx = x0 + (x1 - x0) * t
            d.line([(xx, -20 + 30 * t), (xx, H + 20 - 30 * t)], fill=(120, 80, 54, 120), width=3)
    # door wall: double red door with a light behind
    d.rectangle([W * 0.27, H * 0.12, W * 0.73, H * 0.88], fill=(44, 26, 22))
    d.rectangle([W * 0.40, H * 0.30, W * 0.60, H * 0.88], fill=(120, 28, 24))
    d.rectangle([W * 0.495, H * 0.30, W * 0.505, H * 0.88], fill=(40, 16, 12))
    d.rectangle([W * 0.395, H * 0.27, W * 0.605, H * 0.30], fill=(190, 150, 96))
    # floor
    d.polygon([(0, H), (W * 0.27, H * 0.88), (W * 0.73, H * 0.88), (W, H)], fill=(58, 62, 60))
    img = img.filter(ImageFilter.GaussianBlur(14))
    # silvering: cool tint, soft diagonal sheen, darker rim
    a = np.asarray(img).astype(np.float32)
    a = a * np.array([0.92, 0.97, 1.0]) + np.array([10, 13, 16])
    y, x = np.mgrid[0:H, 0:W]
    sheen = np.exp(-(((x - y * 1.3 - W * 0.12) / (W * 0.06)) ** 2)) * 38 + np.exp(-(((x - y * 1.3 - W * 0.30) / (W * 0.025)) ** 2)) * 22
    a += sheen[..., None]
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    img = vignette(img, 0.32, 3.0)
    save(img, 'etika_e01_window.jpg', 88)
    # brass plaque 160 x 24 mm, plus back label 120 x 60 mm, on one 512 x 256 atlas
    c = Canvas(160, 80, 512, (184, 148, 92))
    c.rect(1.2, 1.2, 158.8, 22.8, outline=(96, 70, 40), w=0.6)
    c.text(80, 15.8, 'Pengantar Etika', 8.0, (60, 40, 20), path=SERIF, anchor='ms')
    c.rect(20, 28, 140, 78, fill=(214, 196, 160))
    c.rect(22, 30, 138, 76, outline=(90, 70, 50), w=0.4)
    c.text(80, 42, 'Galeri XVII', 6.0, (60, 40, 24), path=SERIF_B, anchor='ms')
    c.text(80, 52, 'Ruang Etika Profesi', 4.6, (60, 40, 24), path=SERIF, anchor='ms')
    c.text(80, 62, 'Cermin meja, rangka kenari', 4.0, (80, 60, 40), path=SERIF_I, anchor='ms')
    c.text(80, 70, 'Bab 1', 4.0, (80, 60, 40), path=SERIF, anchor='ms')
    save(grain_overlay(c.out(512, 256), 5), 'etika_e01_atlas.jpg', 88)


def rects_txt(name, rects, size):
    """Print UV rectangles (u0, v0, u1, v1) of pixel boxes (x0, y0, x1, y1) in an atlas of `size` px."""
    W, H = size
    for k, (x0, y0, x1, y1) in rects.items():
        print(f'  {name}.{k} = ({x0 / W:.5f}, {1 - y1 / H:.5f}, {x1 / W:.5f}, {1 - y0 / H:.5f})')


def heights_to_normal(h, k):
    return normal_from_height(h, k)


# E02 workstation -----------------------------------------------------------------------------------

E02_RECTS = {'keys': (0, 0, 1024, 326), 'card': (0, 336, 256, 744), 'reader': (266, 336, 422, 636),
             'strap': (432, 336, 1024, 368), 'chin': (432, 380, 1024, 440), 'mouse': (432, 450, 560, 650)}


def keyboard(px_w, px_h):
    """440 x 140 mm keyboard top, 6 rows. Returns (rgb image, height map)."""
    c = Canvas(440, 140, px_w, (30, 31, 34), ss=2)
    hm = Image.new('L', c.img.size, 0)
    hd = ImageDraw.Draw(hm)
    rows = [
        [('Esc', 1)] + [(f'F{i}', 1) for i in range(1, 13)] + [('Del', 1)],
        [('`', 1)] + [(str(i % 10), 1) for i in range(1, 11)] + [('-', 1), ('=', 1), ('Hapus', 2)],
        [('Tab', 1.5)] + [(ch, 1) for ch in 'QWERTYUIOP'] + [('[', 1), (']', 1), ('\\', 1.5)],
        [('Caps', 1.75)] + [(ch, 1) for ch in 'ASDFGHJKL'] + [(';', 1), ("'", 1), ('Enter', 2.25)],
        [('Shift', 2.25)] + [(ch, 1) for ch in 'ZXCVBNM'] + [(',', 1), ('.', 1), ('/', 1), ('Shift', 2.75)],
        [('Ctrl', 1.25), ('Fn', 1.25), ('Alt', 1.25), ('', 6.25), ('Alt', 1.25), ('Ctrl', 1.25), ('<', 1), ('v', 1), ('>', 1)],
    ]
    pitch, x0, y0 = 18.6, 10.0, 12.0
    for r, row in enumerate(rows):
        x = x0
        y = y0 + r * (pitch + (2 if r == 0 else 0))
        hgt = pitch * (0.8 if r == 0 else 1)
        for lab, wu in row:
            w = wu * pitch
            k0 = (x + 0.9, y + 0.9, x + w - 0.9, y + hgt - 0.9)
            c.rect(*k0, fill=(46, 48, 52), r=1.6)
            c.rect(k0[0] + 1.4, k0[1] + 1.0, k0[2] - 1.4, k0[3] - 2.4, fill=(56, 58, 63), r=1.8)
            hd.rounded_rectangle([*c.p(k0[0], k0[1]), *c.p(k0[2], k0[3])], radius=2 * c.k, fill=170)
            hd.rounded_rectangle([*c.p(k0[0] + 1.4, k0[1] + 1.0), *c.p(k0[2] - 1.4, k0[3] - 2.4)], radius=2 * c.k, fill=230)
            if lab:
                c.text(k0[0] + 2.6, k0[1] + 6.2, lab, 3.3 if len(lab) < 3 else 2.6, (214, 216, 220), 500)
            x += w
    c.rect(400, 4, 404, 6, fill=(80, 200, 120))
    hm = hm.filter(ImageFilter.GaussianBlur(1.2 * c.ss))
    return c.out(px_w, px_h), hm.resize((px_w, px_h), Image.LANCZOS)


def e02():
    W = 1024
    atl = Image.new('RGB', (W, W), (40, 40, 44))
    hmap = Image.new('L', (W, W), 0)
    r = E02_RECTS
    kb, kh = keyboard(r['keys'][2] - r['keys'][0], r['keys'][3] - r['keys'][1])
    atl.paste(kb, r['keys'][:2])
    hmap.paste(kh, r['keys'][:2])
    # employee card, 54 x 86 mm portrait
    c = Canvas(54, 86, 256, (246, 244, 238), ss=3)
    c.rect(0, 0, 54, 20, fill=(150, 30, 28))
    c.text(27, 9.2, 'KARTU PEGAWAI', 3.3, (255, 240, 220), 700, anchor='ms', tracking=0.25)
    c.text(27, 15.5, 'Divisi Teknologi Informasi', 2.5, (255, 228, 210), 500, anchor='ms')
    c.rect(14, 24, 40, 56, fill=(208, 200, 188), r=1.5)
    c.ellipse(21.5, 28, 32.5, 40, fill=(122, 92, 72))
    c.d.chord([*c.p(16, 41), *c.p(38, 62)], 180, 360, fill=(70, 58, 52))
    c.text(27, 63.5, 'Dina Lestari', 4.0, INK, 700, anchor='ms')
    c.text(27, 68.5, 'Analis Sistem', 2.7, (90, 86, 80), 500, anchor='ms')
    c.text(27, 73.2, 'Nomor pegawai 2026 0417', 2.3, (90, 86, 80), 400, anchor='ms')
    for i in range(46):
        if (i * 7919) % 5 < 3:
            c.rect(6 + i * 0.92, 76.5, 6 + i * 0.92 + 0.55, 82.5, fill=INK)
    atl.paste(edge_ao(c.out(256, 408), 10, 0.18), r['card'][:2])
    # reader face, 78 x 150 mm
    c = Canvas(78, 150, 156, (36, 38, 42), ss=4)
    c.rect(4, 4, 74, 146, outline=(70, 72, 78), w=0.8, r=6)
    for k in range(4):
        rr = 8 + k * 6
        c.d.arc([*c.p(39 - rr, 62 - rr), *c.p(39 + rr, 62 + rr)], 300, 60, fill=(230, 232, 236), width=int(1.6 * c.k))
    c.ellipse(36, 59, 42, 65, fill=(230, 232, 236))
    c.text(39, 98, 'Tempelkan', 7.0, (230, 232, 236), 600, anchor='ms')
    c.text(39, 108, 'kartu di sini', 6.0, (200, 204, 210), 400, anchor='ms')
    c.rect(18, 124, 60, 127, fill=(90, 92, 98), r=1.5)
    atl.paste(c.out(156, 300), r['reader'][:2])
    # lanyard strap print
    c = Canvas(296, 16, 592, (28, 56, 112), ss=3)
    x = 4
    while x < 296:
        x += c.text(x, 11.2, 'RUANG ETIKA PROFESI', 6.0, (236, 240, 248), 700, tracking=0.6) + 14
    atl.paste(c.out(592, 32), r['strap'][:2])
    # monitor chin and back label
    c = Canvas(296, 30, 592, (22, 22, 24), ss=3)
    c.text(148, 19, 'galeri', 9.0, (150, 152, 158), 600, anchor='ms', tracking=1.2)
    atl.paste(c.out(592, 60), r['chin'][:2])
    # mouse top
    c = Canvas(64, 100, 128, (34, 35, 38), ss=3)
    c.rect(31.6, 4, 32.4, 40, fill=(18, 18, 20))
    c.rect(29, 14, 35, 28, fill=(70, 72, 76), r=2.5)
    atl.paste(c.out(128, 200), r['mouse'][:2])
    save(atl, 'etika_e02_atlas.jpg', 88)
    save(normal_from_height(np.asarray(hmap.resize((512, 512), Image.LANCZOS)).astype(np.float32) / 255 * 4, 3.0),
         'etika_e02_atlas_n.jpg', 86)
    rects_txt('E02', r, (W, W))
    # lock screen, 16:9
    LW, LH = 1280, 720
    y, x = np.mgrid[0:LH, 0:LW].astype(np.float32)
    t = (x / LW * 0.6 + y / LH * 0.6)
    a = np.dstack([18 + 120 * t ** 1.6, 40 + 60 * t, 62 + 10 * t])
    glow = np.exp(-(((x - LW * 0.72) / (LW * 0.28)) ** 2 + ((y - LH * 0.30) / (LH * 0.34)) ** 2))
    a += glow[..., None] * np.array([120, 70, 20])
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))
    c = Canvas(1280, 720, 1280, (0, 0, 0), ss=1)
    c.img = img.convert('RGB')
    c.d = ImageDraw.Draw(c.img, 'RGBA')
    c.text(70, 92, 'Ruang Kerja Bersama', 30, (236, 238, 242), 500)
    c.text(640, 300, '08.30', 190, (250, 250, 252), 300, anchor='ms')
    c.text(640, 366, 'Senin, 14 Desember', 38, (236, 238, 242), 400, anchor='ms')
    c.ellipse(590, 420, 690, 520, fill=(244, 238, 228))
    c.text(640, 486, 'DL', 40, (150, 30, 28), 700, anchor='ms')
    c.text(640, 568, 'Selamat datang, Dina', 36, (250, 250, 252), 600, anchor='ms')
    c.rect(452, 600, 828, 652, fill=(255, 255, 255, 46), r=26)
    c.ellipse(476, 612, 504, 640, fill=(80, 200, 120))
    c.line([(483, 626), (489, 632), (498, 619)], (255, 255, 255), 4)
    c.text(520, 635, 'Kartu pegawai dikenali', 26, (250, 250, 252), 500)
    save(vignette(c.img, 0.25, 2.5).resize((1024, 576), Image.LANCZOS), 'etika_e02_window.jpg', 90)


# E03 tri-fold board ----------------------------------------------------------------------------------

NAVY, GOLD = (24, 38, 66), (214, 176, 102)


def e03():
    # centre panel (WINDOW), 720 x 405 mm
    c = Canvas(720, 405, 2048, (250, 248, 242), ss=1)
    c.rect(0, 0, 720, 62, fill=NAVY)
    c.rect(0, 62, 720, 65, fill=GOLD)
    c.text(36, 42, 'Kode Etik Organisasi', 26, (252, 250, 244), 700, path=SERIF_B)
    c.text(684, 42, 'Pedoman perilaku bagi seluruh pegawai dan mitra kerja', 9.5, (230, 222, 200), 400, anchor='rs')
    items = [
        ('Integritas', 'Kami bekerja jujur, menolak suap dan hadiah yang memengaruhi keputusan, serta melaporkan konflik kepentingan sejak awal.'),
        ('Kerahasiaan Data', 'Data pelanggan hanya dipakai untuk tujuan yang sudah disetujui dan dijaga sesuai Undang-Undang Pelindungan Data Pribadi.'),
        ('Tanggung Jawab Profesional', 'Kami mengerjakan tugas sesuai kompetensi, menyampaikan risiko apa adanya, dan mengakui kesalahan secara terbuka.'),
        ('Hormat kepada Sesama', 'Tidak ada perundungan, diskriminasi, atau pelecehan, baik di kantor, di lapangan, maupun di ruang daring.'),
        ('Penggunaan Aset', 'Perangkat, akun, dan jaringan kantor dipakai untuk pekerjaan dan tidak dipinjamkan kepada pihak lain.'),
        ('Pelaporan Pelanggaran', 'Setiap pegawai berhak melapor melalui saluran yang dilindungi tanpa takut menerima pembalasan.'),
    ]
    cw, x0, y0 = 204, 36, 108
    for i, (h, body) in enumerate(items):
        col, row = i % 3, i // 3
        x, y = x0 + col * (cw + 18), y0 + row * 136
        c.rect(x, y - 22, x + 26, y + 4, fill=NAVY, r=4)
        c.text(x + 13, y - 3, str(i + 1), 17, GOLD, 700, anchor='ms', path=SERIF_B)
        c.text(x + 36, y - 3, h, 11.5 if len(h) < 20 else 10.5, NAVY, 700)
        c.rect(x, y + 12, x + cw, y + 13, fill=(214, 206, 188))
        c.wrap(x, y + 34, body, 10.2, cw, 17, (54, 52, 48), 400)
    c.rect(0, 372, 720, 405, fill=(236, 230, 216))
    c.text(36, 393, 'Berlaku untuk seluruh unit kerja sejak 1 Januari 2026', 9, (92, 84, 70), 500)
    c.text(684, 393, 'Disahkan oleh Dewan Pengurus', 9, (92, 84, 70), 500, anchor='rs')
    img = grain_overlay(edge_ao(c.out(1792, 1008), 26, 0.18), 2)
    save(img, 'etika_e03_window.jpg', 80)
    # wings: fronts and the cover split across the two backs, one 1024 atlas of 2 x 2 cells (455 x 512 px each)
    atl = Image.new('RGB', (1024, 1024), (240, 238, 232))

    def wing_front(title, lines, kind):
        c = Canvas(360, 405, 455, (250, 248, 242), ss=3)
        c.rect(0, 0, 360, 62, fill=NAVY)
        c.rect(0, 62, 360, 65, fill=GOLD)
        c.text(24, 42, title, 22, (252, 250, 244), 700, path=SERIF_B)
        y = 106
        for i, (h, body) in enumerate(lines):
            if kind == 'steps':
                c.ellipse(24, y - 26, 58, y + 8, fill=NAVY)
                c.text(41, y - 1, str(i + 1), 18, GOLD, 700, anchor='ms', path=SERIF_B)
            else:
                c.rect(24, y - 24, 58, y + 6, fill=GOLD, r=6)
            c.text(72, y - 4, h, 15, NAVY, 700)
            c.wrap(72, y + 18, body, 11.5 if kind != 'steps' else 10.5, 264, 16, (60, 58, 54), 400)
            y += 58 if kind == 'steps' else 100
        return edge_ao(c.out(455, 512), 14, 0.2)
    left = wing_front('Nilai Dasar', [('Jujur', 'Mengatakan keadaan sebenarnya, termasuk kabar buruk.'),
                                      ('Adil', 'Memperlakukan pengguna dan rekan kerja tanpa pilih kasih.'),
                                      ('Peduli', 'Memikirkan dampak keputusan bagi orang yang tidak hadir di rapat.')], 'values')
    right = wing_front('Saat Ragu', [('Kenali masalahnya', 'Siapa yang dirugikan?'),
                                     ('Kumpulkan fakta', 'Pisahkan data dari dugaan.'),
                                     ('Timbang pilihan', 'Bandingkan dari beberapa sudut.'),
                                     ('Uji keputusan', 'Siapkah dijelaskan di depan umum?'),
                                     ('Laksanakan', 'Catat dan tinjau hasilnya.')], 'steps')
    atl.paste(left, (0, 0))
    atl.paste(right, (512, 0))
    # cover 720 x 405 split into two halves
    c = Canvas(720, 405, 910, NAVY, ss=2)
    for k in range(9):
        c.rect(0, 30 + k * 40, 720, 30.6 + k * 40, fill=(34, 50, 82))
    c.rect(20, 20, 700, 385, outline=GOLD, w=1.6)
    c.rect(28, 28, 692, 377, outline=(150, 124, 76), w=0.6)
    c.ellipse(336, 96, 384, 144, outline=GOLD, w=2.2)
    c.line([(360, 104), (360, 136)], GOLD, 2.2)
    c.line([(346, 120), (374, 120)], GOLD, 2.2)
    c.text(360, 212, 'Kode Etik', 52, (250, 244, 228), 700, anchor='ms', path=SERIF_B)
    c.text(360, 268, 'Organisasi', 40, GOLD, 400, anchor='ms', path=SERIF)
    c.text(360, 326, 'Bacalah sebelum memulai pekerjaan', 13, (200, 206, 220), 400, anchor='ms', path=SERIF_I)
    cov = c.out(910, 512)
    atl.paste(cov.crop((0, 0, 455, 512)), (0, 512))
    atl.paste(cov.crop((455, 0, 910, 512)), (512, 512))
    save(grain_overlay(atl, 2), 'etika_e03_atlas.jpg', 80)


# E04 certificate scroll -----------------------------------------------------------------------------

PARCH = (240, 229, 203)
SEPIA = (92, 58, 30)
WINE = (128, 26, 26)


def parchment(w, h, seed=4):
    rnd = np.random.default_rng(seed)
    a = np.ones((h, w, 3), np.float32) * np.array(PARCH, np.float32)
    m = pnoise(h, w, h / 6, w / 6, seed) * 0.6 + pnoise(h, w, 14, 14, seed + 1) * 0.4
    a *= (1 + 0.035 * m)[..., None]
    a += rnd.normal(0, 2.0, (h, w))[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def e04():
    SW, SH = 780.0, 540.0
    PX = 2600
    c = Canvas(SW, SH, PX, PARCH, ss=1)
    c.img = parchment(PX, int(round(SH * c.k)))
    c.d = ImageDraw.Draw(c.img, 'RGBA')
    c.rect(16, 16, SW - 16, SH - 16, outline=SEPIA, w=1.6)
    c.rect(22, 22, SW - 22, SH - 22, outline=SEPIA, w=0.5)
    for cx, cy in ((22, 22), (SW - 22, 22), (22, SH - 22), (SW - 22, SH - 22)):
        c.ellipse(cx - 9, cy - 9, cx + 9, cy + 9, fill=PARCH, outline=SEPIA, w=0.8)
        c.ellipse(cx - 4, cy - 4, cx + 4, cy + 4, fill=WINE)
    # guilloche band along top and bottom margins
    for yb in (36,):
        pts = [(x, yb + 3.2 * math.sin(x / 7.0)) for x in np.arange(40, SW - 40, 0.8)]
        c.line(pts, (150, 112, 70), 0.35)
        pts = [(x, yb - 3.2 * math.sin(x / 7.0)) for x in np.arange(40, SW - 40, 0.8)]
        c.line(pts, (150, 112, 70), 0.35)
    c.text(SW / 2, 70, 'Sertifikat Hak Cipta', 28, SEPIA, path=SERIF_B, anchor='ms')
    c.text(SW / 2, 85, 'Surat Pencatatan Ciptaan', 8.5, (120, 86, 52), path=SERIF_I, anchor='ms')
    # central 640 x 360 area (WINDOW): x 70..710, y 90..450
    X0, Y0 = 70.0, 90.0
    c.text(SW / 2, Y0 + 30, 'Dengan ini dinyatakan bahwa ciptaan berikut telah dicatat dalam daftar umum ciptaan.', 10.5,
           (70, 48, 30), path=SERIF, anchor='ms')
    c.rect(X0 + 40, Y0 + 40, X0 + 600, Y0 + 40.6, fill=(170, 136, 96))
    rows = [('Nomor pencatatan', '000417 2026'),
            ('Judul ciptaan', 'Aplikasi Jadwal Kuliah Bersama'),
            ('Jenis ciptaan', 'Program komputer'),
            ('Pencipta', 'Tim Proyek Etika Profesi'),
            ('Pemegang hak cipta', 'Tim Proyek Etika Profesi'),
            ('Pertama kali diumumkan', '2 Maret 2026, Yogyakarta'),
            ('Masa pelindungan', '50 tahun sejak pertama kali diumumkan')]
    y = Y0 + 78
    for k, v in rows:
        c.text(X0 + 70, y, k, 11, (110, 80, 50), path=SERIF)
        c.text(X0 + 262, y, ':', 11, (110, 80, 50), path=SERIF)
        c.text(X0 + 280, y, v, 12, (50, 32, 18), path=SERIF_B)
        y += 31
    c.rect(X0 + 40, Y0 + 300, X0 + 600, Y0 + 300.6, fill=(170, 136, 96))
    c.text(SW / 2, Y0 + 330, 'Pencatatan ini bukan pengesahan atas isi ciptaan dan tidak mengurangi hak pihak lain.', 9.5,
           (100, 72, 46), path=SERIF_I, anchor='ms')
    # bottom margin: stamp and signature
    c.ellipse(120, 456, 184, 520, outline=(150, 40, 40, 170), w=1.4)
    c.ellipse(127, 463, 177, 513, outline=(150, 40, 40, 150), w=0.6)
    c.text(152, 492, 'Tercatat', 7.5, (150, 40, 40, 190), path=SERIF_B, anchor='ms')
    c.line([(560, 500), (580, 486), (600, 503), (622, 482), (640, 499), (668, 490)], (40, 40, 80), 1.0)
    c.rect(540, 506, 700, 506.4, fill=SEPIA)
    c.text(620, 516, 'Pejabat Pencatat', 8, (100, 72, 46), path=SERIF, anchor='ms')
    c.text(SW / 2, 506, 'Contoh untuk keperluan pembelajaran', 7, (130, 100, 70), path=SERIF_I, anchor='ms')
    full = c.img
    save(edge_ao(full.resize((1024, 709), Image.LANCZOS), 8, 0.15), 'etika_e04_sheet.jpg', 82)
    k = full.width / SW
    win = full.crop((int(X0 * k), int(Y0 * k), int((X0 + 640) * k), int((Y0 + 360) * k))).resize((1280, 720), Image.LANCZOS)
    save(win, 'etika_e04_window.jpg', 82)
    # wax seal emblem (colour + normal), 256 px over a 48 mm disc
    n = 256
    hmap = Image.new('L', (n, n), 0)
    hd = ImageDraw.Draw(hmap)
    hd.ellipse([6, 6, n - 6, n - 6], fill=120)
    hd.ellipse([22, 22, n - 22, n - 22], outline=200, width=8)
    for i in range(24):
        a = i / 24 * 2 * math.pi
        x, y = n / 2 + 104 * math.cos(a), n / 2 + 104 * math.sin(a)
        hd.ellipse([x - 4, y - 4, x + 4, y + 4], fill=190)
    f = ImageFont.truetype(SERIF_B, 96)
    hd.text((n / 2, n / 2 + 4), 'HC', font=f, fill=230, anchor='mm')
    rng = np.random.default_rng(3)
    h = np.asarray(hmap.filter(ImageFilter.GaussianBlur(2.2))).astype(np.float32) / 255
    h += pnoise(n, n, 6, 6, 7) * 0.03
    col = np.dstack([110 + 60 * h, 14 + 18 * h, 14 + 14 * h])
    save(Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)), 'etika_e04_seal.jpg', 86)
    save(normal_from_height(h * 6, 2.0), 'etika_e04_seal_n.jpg', 84)


# E05 server rack ------------------------------------------------------------------------------------

E05_ROWS = [('server_a', 167), ('server_b', 167), ('ups', 167), ('switch', 84), ('patch', 84), ('console', 84)]


def e05():
    W = 1024
    atl = Image.new('RGB', (W, W), (30, 31, 34))
    emi = Image.new('RGB', (W, W), (0, 0, 0))
    ad, ed = ImageDraw.Draw(atl, 'RGBA'), ImageDraw.Draw(emi)
    rects = {}
    y = 0
    k = W / 540.0                                    # px per mm on the 540 mm wide fronts
    rnd = random.Random(5)

    def R(x0, y0, x1, y1, fill, d=ad):
        d.rectangle([x0 * k, y + y0 * k, x1 * k, y + y1 * k], fill=fill)

    def led(x, yy, col, on=True, r=1.4):
        ad.ellipse([(x - r) * k, y + (yy - r) * k, (x + r) * k, y + (yy + r) * k], fill=col if on else (40, 40, 40))
        if on:
            ed.ellipse([(x - r) * k, y + (yy - r) * k, (x + r) * k, y + (yy + r) * k], fill=col)

    def label(x, yy, s, size=3.2, col=(200, 204, 210)):
        f = font(size * k, 600)
        ad.text((x * k, y + yy * k), s, font=f, fill=col, anchor='ls')
    for name, h in E05_ROWS:
        hm = h / k
        R(0, 0, 540, hm, (44, 46, 50))
        R(0, 0, 540, 0.8, (70, 72, 78))
        R(0, hm - 0.8, 540, hm, (18, 18, 20))
        R(0, 0, 20, hm, (60, 62, 66))
        R(520, 0, 540, hm, (60, 62, 66))
        if name.startswith('server'):
            bays = 8 if name == 'server_a' else 12
            bw = 300 / bays
            for i in range(bays):
                x0 = 30 + i * bw
                R(x0 + 0.8, 6, x0 + bw - 0.8, hm - 6, (26, 27, 30))
                R(x0 + 2, 8, x0 + bw - 2, hm - 22, (58, 60, 64))
                for j in range(int((hm - 34) / 3)):
                    R(x0 + 3, 10 + j * 3, x0 + bw - 3, 11 + j * 3, (36, 37, 40))
                R(x0 + 2, hm - 18, x0 + bw - 2, hm - 9, (150, 30, 28) if name == 'server_a' else (40, 90, 160))
                led(x0 + 4, hm - 13.5, (60, 255, 120), rnd.random() > 0.1)
                led(x0 + 8, hm - 13.5, (255, 180, 40), rnd.random() > 0.7)
            for i in range(9):
                R(345 + i * 15, 10, 352 + i * 15, hm - 10, (22, 22, 24))
            led(505, 12, (80, 170, 255), True, 2.2)
            led(505, 22, (60, 255, 120), True, 1.6)
            label(470, hm - 8, 'SRV-0' + ('1' if name == 'server_a' else '2'), 3.0)
        elif name == 'ups':
            R(30, 8, 200, hm - 8, (24, 25, 28))
            ad.rectangle([40 * k, y + 14 * k, 150 * k, y + 40 * k], fill=(20, 40, 30))
            ed.rectangle([40 * k, y + 14 * k, 150 * k, y + 40 * k], fill=(20, 60, 40))
            f = font(9 * k, 600, MONO)
            ad.text((46 * k, y + 34 * k), '230 V  78 %', font=f, fill=(90, 255, 160))
            ed.text((46 * k, y + 34 * k), '230 V  78 %', font=f, fill=(90, 255, 160))
            label(40, hm - 16, 'CATU DAYA CADANGAN', 3.6)
            for i in range(18):
                R(220 + i * 16, 10, 228 + i * 16, hm - 10, (22, 22, 24))
            led(170, 20, (60, 255, 120), True, 2.4)
        elif name == 'switch':
            for i in range(24):
                col, row = i // 2, i % 2
                x0, y0 = 60 + col * 30, 6 + row * 17
                R(x0, y0, x0 + 13, y0 + 11, (12, 12, 13))
                R(x0 + 1.5, y0 + 1.5, x0 + 11.5, y0 + 9.5, (30, 30, 32))
                led(x0 + 16, y0 + 3, (60, 255, 120), rnd.random() > 0.25, 1.0)
            for i in range(4):
                R(440 + i * 18, 10, 452 + i * 18, 34, (12, 12, 13))
            label(30, 30, 'JARINGAN', 2.6)
        elif name == 'patch':
            for i in range(24):
                x0 = 40 + i * 19
                R(x0, 14, x0 + 13, 30, (14, 14, 15))
                ad.text(((x0 + 6.5) * k, y + 11 * k), str(i + 1), font=font(2.4 * k, 600), fill=(210, 210, 214), anchor='ms')
                c = [(40, 110, 200), (230, 190, 40), (200, 60, 50), (60, 160, 90)][i % 4]
                R(x0 + 3, 30, x0 + 10, 38, c)
        elif name == 'console':
            R(30, 8, 510, hm - 8, (34, 35, 38))
            R(250, 12, 290, hm - 12, (20, 20, 22))
            label(36, hm - 14, 'KONSOL', 3.2)
            led(480, hm / 2, (80, 170, 255), True, 1.6)
        rects[name] = (0, y, W, y + h)
        y += h
    # console keyboard (500 x 170 mm) and the perforated steel tile
    kbh = W - y
    kb, _ = keyboard(768, kbh)
    atl.paste(kb, (0, y))
    rects['keys'] = (0, y, 768, W)
    tile = Image.new('RGB', (256, kbh), (40, 42, 46))
    td = ImageDraw.Draw(tile)
    for j in range(0, kbh, 8):
        for i in range(0, 256, 8):
            ox = 4 if (j // 8) % 2 else 0
            td.ellipse([i + ox + 1.5, j + 1.5, i + ox + 6, j + 6], fill=(6, 6, 7))
    atl.paste(tile, (768, y))
    t2 = Image.new('RGB', (64, 64), (52, 54, 58))
    t2d = ImageDraw.Draw(t2)
    for j in range(0, 64, 8):
        for i in range(-8, 72, 8):
            ox = 4 if (j // 8) % 2 else 0
            t2d.ellipse([i + ox + 1.2, j + 1.2, i + ox + 6.2, j + 6.2], fill=(4, 4, 5))
    save(t2.resize((128, 128), Image.LANCZOS), 'etika_perf.jpg', 88)
    rects['perf'] = (768, y, 1024, W)
    save(atl, 'etika_e05_atlas.jpg', 86)
    save(emi.resize((512, 512), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6)), 'etika_e05_emit.jpg', 80)
    rects_txt('E05', rects, (W, W))
    # console screen: access log and the ethics banner
    c = Canvas(1280, 720, 1280, (10, 14, 18), ss=1)
    c.rect(0, 0, 1280, 64, fill=(22, 30, 40))
    c.text(40, 44, 'Konsol Ruang Server', 28, (220, 230, 240), 600)
    c.text(1240, 44, 'Senin, 14 Desember  08.31', 22, (150, 170, 190), 400, anchor='rs')
    c.rect(40, 96, 1240, 168, fill=(70, 22, 20))
    c.rect(40, 96, 48, 168, fill=(230, 80, 60))
    c.text(72, 128, 'Akses hanya untuk petugas yang berwenang.', 26, (255, 230, 220), 600)
    c.text(72, 156, 'Setiap perintah dicatat dan dapat diperiksa oleh tim audit.', 20, (240, 200, 190), 400)
    c.text(40, 214, 'Log akses terakhir', 22, (150, 200, 255), 600)
    rows = [('08.29', 'pintu rak dibuka', 'kunci fisik dilepas', 'tercatat'),
            ('08.27', 'masuk konsol', 'akun petugas jaga', 'berhasil'),
            ('07.58', 'pembaruan keamanan', 'SRV-01, SRV-02', 'selesai'),
            ('07.40', 'percobaan masuk', 'akun tidak dikenal', 'ditolak'),
            ('06.15', 'cadangan data harian', 'penyimpanan', 'selesai')]
    yy = 256
    for t, a, b, s in rows:
        c.rect(40, yy - 26, 1240, yy + 14, fill=(16, 22, 28))
        c.text(56, yy, t, 22, (120, 140, 160), 400, path=MONO)
        c.text(190, yy, a, 22, (220, 230, 240), 400, path=MONO)
        c.text(560, yy, b, 22, (170, 185, 200), 400, path=MONO)
        col = (110, 230, 140) if s in ('berhasil', 'selesai', 'tercatat') else (255, 120, 100)
        c.text(1220, yy, s, 22, col, 600, path=MONO, anchor='rs')
        yy += 50
    c.text(40, 560, 'petugas@konsol:~$ periksa-izin --pengguna petugas_jaga', 22, (110, 230, 140), 400, path=MONO)
    c.text(40, 596, 'Izin: baca log, mulai ulang layanan. Tidak termasuk: salin data pelanggan.', 22, (200, 210, 220), 400, path=MONO)
    c.text(40, 632, 'petugas@konsol:~$ _', 22, (110, 230, 140), 400, path=MONO)
    img = c.img
    a = np.asarray(img).astype(np.float32)
    a[::3] *= 0.93
    save(vignette(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), 0.2, 2.5), 'etika_e05_window.jpg', 86)


# E06 public lecture -------------------------------------------------------------------------------

def e06():
    c = Canvas(1280, 720, 1280, (246, 242, 232), ss=1)
    c.rect(0, 0, 18, 720, fill=(150, 30, 28))
    c.text(90, 150, 'Kuliah Umum Etika Profesi', 34, (150, 30, 28), 600)
    c.text(86, 270, 'Etika di Lapangan', 92, (30, 30, 34), 700, path=SERIF_B)
    c.wrap(90, 350, 'Menimbang keputusan ketika aturan perusahaan, permintaan atasan, dan kepentingan pengguna '
           'tidak sejalan.', 32, 1000, 46, (70, 66, 60), 400)
    c.rect(90, 470, 1190, 472, fill=(200, 190, 170))
    c.text(90, 530, 'Sesi bersama praktisi teknologi informasi', 30, (40, 40, 44), 600)
    c.text(90, 578, 'Kamis, 10 Desember 2026, pukul 13.00, Aula Kampus', 28, (90, 86, 80), 400)
    for i, col in enumerate(((150, 30, 28), (214, 176, 102), (30, 30, 34))):
        c.rect(1060 + i * 44, 560, 1092 + i * 44, 592, fill=col)
    img = c.img.filter(ImageFilter.GaussianBlur(0.7))
    a = np.asarray(img).astype(np.float32) * np.array([1.0, 0.98, 0.93])
    img = vignette(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), 0.28, 2.2)
    save(img, 'etika_e06_window.jpg', 85)
    c = Canvas(200, 50, 512, (184, 148, 92), ss=3)
    c.rect(2, 2, 198, 48, outline=(96, 70, 40), w=0.8)
    c.text(100, 22, 'Kuliah Umum', 11, (60, 40, 20), path=SERIF_B, anchor='ms')
    c.text(100, 38, 'Etika di Lapangan', 8, (70, 50, 28), path=SERIF_I, anchor='ms')
    save(grain_overlay(c.out(512, 128), 4), 'etika_e06_plaque.jpg', 86)
    # speaker notes on the lectern, A4
    c = Canvas(210, 297, 512, (246, 244, 238), ss=2)
    c.text(20, 34, 'Catatan pembicara', 9, INK, 700)
    yy = 52
    for line in ['Buka dengan kasus data uji yang', 'memakai data pelanggan asli.', '', '1. Legal belum tentu etis.',
                 '2. Tekanan target dan jalan pintas.', '3. Pilihan ketiga yang jujur.', '', 'Tanya hadirin: apa yang', 'akan Anda lakukan?']:
        c.text(20, yy, line, 7.5, (60, 58, 54), 400)
        yy += 13
    save(c.out(512, 724), 'etika_e06_notes.jpg', 80)


# E07 laptop ------------------------------------------------------------------------------------------

CODE_LINES = [
    ('c', '# Modul pendaftaran pengguna.'),
    ('c', '# Data pribadi hanya disimpan setelah pengguna'),
    ('c', '# memberi persetujuan yang jelas dan dapat dicabut.'),
    ('', ''),
    ('k', 'from layanan import basis_data, catat_audit'),
    ('k', 'from privasi import samarkan, Persetujuan'),
    ('', ''),
    ('d', 'def simpan_pengguna(data, persetujuan):'),
    ('s', '    """Simpan data baru tanpa melampaui izin pengguna."""'),
    ('k', '    if not persetujuan.diberikan:'),
    ('r', '        return Tanggapan(403, "Persetujuan belum diberikan")'),
    ('n', '    data = samarkan(data, kolom=["nik", "telepon"])'),
    ('n', '    catat_audit("simpan_pengguna", pelaku=data.petugas)'),
    ('r', '    return basis_data.simpan(data)'),
    ('', ''),
    ('d', 'def hapus_pengguna(id_pengguna):'),
    ('c', '    # Hak untuk dihapus: data dan cadangannya ikut dihapus.'),
    ('n', '    basis_data.hapus(id_pengguna, termasuk_cadangan=True)'),
    ('n', '    catat_audit("hapus_pengguna", id=id_pengguna)'),
    ('', ''),
    ('c', '# Pengujian: fitur tidak boleh dirilis tanpa lulus uji ini.'),
    ('d', 'def uji_tanpa_persetujuan_ditolak():'),
    ('n', '    hasil = simpan_pengguna(contoh_data(), Persetujuan(False))'),
    ('k', '    assert hasil.kode == 403'),
    ('', ''),
    ('d', 'def uji_nik_disamarkan():'),
    ('n', '    hasil = simpan_pengguna(contoh_data(), Persetujuan(True))'),
    ('k', '    assert "*" in hasil.data.nik'),
    ('', ''),
    ('c', '# Tinjauan rekan: dua orang menyetujui sebelum digabung.'),
    ('c', '# Kode etik IEEE prinsip 3: produk memenuhi standar'),
    ('c', '# profesional tertinggi yang mungkin dicapai.'),
]
CODE_COL = {'c': (120, 150, 120), 'k': (198, 120, 221), 'd': (97, 175, 239), 's': (152, 195, 121), 'r': (224, 108, 117),
            'n': (220, 223, 228), '': (220, 223, 228)}


def editor(first, W=1280, H=800):
    c = Canvas(W, H, W, (33, 37, 43), ss=1)
    c.rect(0, 0, W, 40, fill=(24, 27, 32))
    for i, col in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))):
        c.ellipse(18 + i * 24, 13, 32 + i * 24, 27, fill=col)
    c.text(W / 2, 27, 'pendaftaran.py  Proyek Jadwal Kuliah', 17, (170, 176, 186), 500, anchor='ms')
    c.rect(0, 40, 230, H - 34, fill=(27, 30, 36))
    c.text(18, 72, 'BERKAS', 13, (130, 136, 146), 600)
    tree = [('v sumber', 0), ('pendaftaran.py', 1), ('privasi.py', 1), ('layanan.py', 1), ('v uji', 0), ('uji_pendaftaran.py', 1),
            ('PANDUAN.md', 0), ('KODE_ETIK.md', 0)]
    for i, (n, ind) in enumerate(tree):
        yy = 104 + i * 30
        if n == 'pendaftaran.py':
            c.rect(0, yy - 21, 230, yy + 9, fill=(44, 49, 58))
        c.text(22 + ind * 18, yy, n, 15, (200, 205, 214) if ind else (150, 156, 166), 400)
    c.rect(230, 40, W, 76, fill=(30, 33, 39))
    c.rect(230, 40, 430, 76, fill=(33, 37, 43))
    c.text(248, 64, 'pendaftaran.py', 15, (220, 223, 228), 500)
    lead = 27.5
    for i in range(24):
        n = first + i
        if n >= len(CODE_LINES):
            break
        kind, s = CODE_LINES[n]
        yy = 106 + i * lead
        c.text(282, yy, str(n + 1), 16, (92, 99, 112), 400, anchor='rs', path=MONO)
        c.text(304, yy, s, 16, CODE_COL[kind], 400, path=MONO)
    cur = 106 + (12 - first) * lead if 0 <= 12 - first < 24 else None
    if cur:
        c.rect(230, cur - 20, W, cur + 7, fill=(255, 255, 255, 10))
    c.rect(0, H - 34, W, H, fill=(40, 90, 160))
    c.text(18, H - 11, 'Uji lulus: 2 dari 2', 14, (235, 240, 248), 500)
    c.text(W - 18, H - 11, 'Baris 13, Kolom 9    Python    UTF-8', 14, (235, 240, 248), 400, anchor='rs')
    return c.img


def e07():
    save(editor(9), 'etika_e07_window.jpg', 86)
    atl = Image.new('RGB', (1024, 640), (0, 0, 0))
    boot = Image.new('RGB', (1280, 800), (14, 16, 20))
    bd = ImageDraw.Draw(boot)
    bd.ellipse([600, 330, 680, 410], outline=(220, 224, 230), width=6)
    bd.text((640, 470), 'Menyiapkan ruang kerja', font=font(30, 500), fill=(200, 204, 210), anchor='ms')
    frames = [boot, editor(0), editor(3), editor(6)]
    for i, im in enumerate(frames):
        atl.paste(im.resize((512, 320), Image.LANCZOS), ((i % 2) * 512, (i // 2) * 320))
    save(atl, 'etika_e07_flip.jpg', 84)
    W = 1024
    a = Image.new('RGB', (W, 512), (190, 194, 198))
    kb, _ = keyboard(W, 326)
    a.paste(kb, (0, 0))
    c = Canvas(120, 48, 512, (190, 194, 198), ss=3)
    c.ellipse(46, 8, 74, 36, outline=(150, 154, 160), w=1.6)
    c.text(60, 27, 'G', 14, (150, 154, 160), 700, path=SERIF_B, anchor='ms')
    c.text(60, 46, 'galeri', 5, (150, 154, 160), 600, anchor='ms')
    a.paste(c.out(512, 186), (0, 326))
    save(a, 'etika_e07_atlas.jpg', 86)
    rects_txt('E07', {'keys': (0, 0, W, 326), 'logo': (0, 326, 512, 512)}, (W, 512))


# BENCH: open book, stacked books -----------------------------------------------------------------------

PG = (247, 241, 226)
INKB = (46, 40, 34)


def wobble(c, pts, col, w, rnd, amp=0.35):
    out = []
    for i in range(len(pts) - 1):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        n = max(2, int(math.hypot(x1 - x0, y1 - y0) / 6))
        for k in range(n):
            t = k / n
            out.append((x0 + (x1 - x0) * t + rnd.uniform(-amp, amp), y0 + (y1 - y0) * t + rnd.uniform(-amp, amp)))
    out.append(pts[-1])
    c.line(out, col, w)


def study_drawing(c, x0, y0, rnd):
    """Ink and wash sketch of the study bedroom on a page whose drawing area starts at (x0, y0), about 330 x 300 mm."""
    def P(x, y):
        return (x0 + x, y0 + y)
    wash = lambda pts, col: c.d.polygon([c.p(*P(*q)) for q in pts], fill=col)
    # back wall, floor, side walls (one-point perspective)
    wash([(40, 20), (290, 20), (290, 190), (40, 190)], (232, 222, 196, 255))
    wash([(0, 300), (40, 190), (290, 190), (330, 300)], (214, 190, 150, 255))
    wash([(0, 0), (40, 20), (40, 190), (0, 300)], (222, 214, 190, 255))
    # window with a night city and a red curtain
    wash([(150, 40), (260, 40), (260, 120), (150, 120)], (70, 92, 140, 255))
    for i in range(9):
        hx = 152 + i * 12
        hh = rnd.uniform(14, 40)
        wash([(hx, 120 - hh), (hx + 10, 120 - hh), (hx + 10, 120), (hx, 120)], (40, 52, 84, 255))
        for j in range(3):
            if rnd.random() > 0.4:
                wash([(hx + 3, 120 - hh + 5 + j * 8), (hx + 6, 120 - hh + 5 + j * 8), (hx + 6, 120 - hh + 8 + j * 8),
                      (hx + 3, 120 - hh + 8 + j * 8)], (250, 214, 120, 255))
    wash([(255, 34), (278, 34), (284, 140), (262, 140)], (170, 50, 40, 255))
    # bookshelf on the left wall
    wash([(8, 40), (34, 48), (34, 200), (8, 236)], (150, 104, 70, 255))
    for k in range(4):
        yy = 60 + k * 36
        for b in range(5):
            col = [(150, 40, 36), (40, 80, 60), (190, 150, 70), (60, 70, 120), (120, 80, 50)][(b + k) % 5]
            wash([(11 + b * 4.6, yy - 2 + k * 4 - b * 0.8 + 6), (14.5 + b * 4.6, yy - 3 + k * 4 - b * 0.8 + 6),
                  (14.5 + b * 4.6, yy + 20 + k * 4 - b * 0.8), (11 + b * 4.6, yy + 21 + k * 4 - b * 0.8)], col + (255,))
    # desk with a lamp glow, chair, bed with a blue blanket
    glow = Image.new('L', c.img.size, 0)
    ImageDraw.Draw(glow).ellipse([*c.p(*P(130, 120)), *c.p(*P(230, 190))], fill=120)
    glow = glow.filter(ImageFilter.GaussianBlur(14 * c.k))
    c.img.paste(Image.new('RGB', c.img.size, (255, 226, 150)), (0, 0), glow)
    c.d = ImageDraw.Draw(c.img, 'RGBA')
    wash([(110, 170), (250, 170), (262, 182), (98, 182)], (120, 70, 44, 255))
    wash([(98, 182), (262, 182), (262, 188), (98, 188)], (90, 52, 32, 255))
    wash([(176, 140), (206, 140), (198, 128), (184, 128)], (110, 150, 110, 255))
    wash([(120, 160), (150, 160), (150, 170), (120, 170)], (240, 238, 230, 255))
    wash([(70, 230), (330, 230), (330, 300), (40, 300)], (70, 90, 140, 255))
    wash([(80, 214), (150, 214), (150, 232), (74, 232)], (238, 236, 228, 255))
    wash([(200, 196), (230, 196), (232, 240), (198, 240)], (140, 50, 40, 255))
    lines = [[(0, 0), (40, 20), (290, 20), (330, 0)], [(40, 20), (40, 190), (0, 300)], [(290, 20), (290, 190), (330, 300)],
             [(40, 190), (290, 190)], [(150, 40), (260, 40), (260, 120), (150, 120), (150, 40)], [(205, 40), (205, 120)],
             [(150, 80), (260, 80)], [(8, 40), (34, 48), (34, 200), (8, 236)], [(110, 170), (250, 170), (262, 182), (98, 182), (110, 170)],
             [(104, 188), (104, 240)], [(256, 188), (256, 240)], [(191, 170), (191, 150), (184, 128)], [(176, 140), (206, 140), (198, 128), (184, 128), (176, 140)],
             [(200, 196), (230, 196), (232, 240), (198, 240), (200, 196)], [(200, 240), (198, 262)], [(232, 240), (234, 262)],
             [(70, 230), (330, 230)], [(40, 300), (70, 230)], [(80, 214), (150, 214), (150, 232), (74, 232), (80, 214)]]
    for pl in lines:
        wobble(c, [P(*q) for q in pl], INKB + (230,), 0.55, rnd)


def page_text(c, x0, y0, w, title, paras, rnd, size=5.2, lead=8.6):
    c.text(x0, y0, title, 9.5, INKB, path=SERIF_B)
    y = y0 + 18
    for p in paras:
        y = c.wrap(x0, y, p, size, w, lead, (70, 62, 54), path=SERIF) + 5
    return y


def book_pages():
    """The spread (WINDOW) and the 4 x 2 atlas of smaller pages for the turning leaves and the two blocks."""
    PW, PH = 395.0, 478.0
    rnd = random.Random(17)
    # spread: 790 x 478 mm
    c = Canvas(2 * PW, PH, 2600, PG, ss=1)
    c.img = parchment(2600, int(round(PH * c.k)), seed=21).point(lambda v: min(255, v + 8))
    c.d = ImageDraw.Draw(c.img, 'RGBA')
    c.text(PW / 2, 46, 'Ruang Belajar', 16, INKB, path=SERIF_B, anchor='ms')
    study_drawing(c, 32, 72, rnd)
    c.text(PW / 2, 400, 'Meja bab menunggu di ruang belajar Etika Profesi.', 7.5, (90, 80, 68), path=SERIF_I, anchor='ms')
    c.text(30, PH - 22, '14', 6, (120, 108, 92), path=SERIF)
    X = PW + 40
    c.text(X, 60, 'Etika Profesi', 22, INKB, path=SERIF_B)
    c.text(X, 80, 'Teknologi Informasi', 13, (110, 90, 64), path=SERIF_I)
    c.rect(X, 92, X + 310, 92.6, fill=(170, 150, 120))
    c.text(X, 122, 'Daftar Isi', 12, INKB, path=SERIF_B)
    chapters = [('1', 'Pengantar Etika Profesi', 3), ('2', 'Etika Pengguna dan Pekerja IT', 21), ('3', 'Etika Organisasi IT', 39),
                ('4', 'Kekayaan Intelektual', 57), ('5', 'Etika Keamanan Siber', 79), ('6', 'Etika Organisasi IT di Lapangan', 97),
                ('7', 'Etika Pengembangan Perangkat Lunak', 117)]
    y = 152
    for n, t, pg in chapters:
        c.text(X, y, f'Bab {n}', 8.2, (150, 40, 34), path=SERIF_B)
        c.text(X + 44, y, t, 8.6, INKB, path=SERIF)
        tw = c.width(t, 8.6, path=SERIF)
        xx = X + 50 + tw
        while xx < X + 292:
            c.text(xx, y, '.', 8.6, (150, 140, 120), path=SERIF)
            xx += 3.4
        c.text(X + 310, y, str(pg), 8.6, INKB, path=SERIF, anchor='rs')
        y += 30
    c.rect(X, y + 4, X + 310, y + 4.6, fill=(170, 150, 120))
    c.wrap(X, y + 30, 'Pilih satu pintu di galeri, lalu ikuti kamera ke meja bab. Setiap bab memuat kasus, latihan, '
           'dan rangkuman yang dapat dibaca ulang kapan saja.', 7.2, 310, 12, (90, 80, 68), path=SERIF_I)
    c.text(2 * PW - 30, PH - 22, '15', 6, (120, 108, 92), path=SERIF, anchor='rs')
    img = c.img
    # gutter shadow and a soft page curve towards the fold
    a = np.asarray(img).astype(np.float32)
    x = np.arange(a.shape[1]) / a.shape[1]
    g = 1 - 0.32 * np.exp(-((x - 0.5) / 0.025) ** 2) - 0.06 * np.exp(-((x - 0.5) / 0.09) ** 2)
    edge = 1 - 0.08 * (np.exp(-(x / 0.012) ** 2) + np.exp(-((1 - x) / 0.012) ** 2))
    a *= (g * edge)[None, :, None]
    spread = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    save(spread.resize((1792, 1084), Image.LANCZOS), 'etika_bench_window.jpg', 82)
    # atlas: L0 R1 L1 R2 / L2 R3 L3 R4, cells 256 x 310 px
    CW, CH = 256, 310

    def page(title, paras, num, right, extra=None):
        p = Canvas(PW, PH, 768, PG, ss=1)
        p.img = parchment(768, int(round(PH * p.k)), seed=num).point(lambda v: min(255, v + 8))
        p.d = ImageDraw.Draw(p.img, 'RGBA')
        if extra:
            extra(p)
        else:
            page_text(p, 40, 70, PW - 80, title, paras, rnd, size=9.5, lead=15)
        p.text(PW - 30 if right else 30, PH - 22, str(num), 7, (120, 108, 92), path=SERIF, anchor='rs' if right else 'ls')
        a = np.asarray(p.img).astype(np.float32)
        xx = np.arange(a.shape[1]) / a.shape[1]
        g = 1 - 0.3 * np.exp(-(((1 - xx) if not right else xx) / 0.05) ** 2)
        a *= g[None, :, None]
        return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((CW, CH), Image.LANCZOS)

    def bench_sketch(p):
        p.text(PW / 2, 60, 'Bangku di Bawah Pohon', 13, INKB, path=SERIF_B, anchor='ms')
        r2 = random.Random(5)
        wobble(p, [(60, 340), (335, 340)], INKB + (220,), 0.8, r2)
        for x in (110, 285):
            wobble(p, [(x, 340), (x, 290)], INKB + (220,), 0.8, r2)
        wobble(p, [(90, 290), (305, 290), (305, 282), (90, 282), (90, 290)], INKB + (220,), 0.8, r2)
        wobble(p, [(100, 282), (110, 220), (290, 220), (295, 282)], INKB + (220,), 0.8, r2)
        wobble(p, [(250, 340), (240, 200), (225, 120)], INKB + (220,), 1.4, r2)
        for k in range(60):
            x, y = 225 + r2.uniform(-90, 90), 110 + r2.uniform(-60, 50)
            p.ellipse(x - 4, y - 3, x + 4, y + 3, fill=r2.choice([(214, 120, 40, 160), (190, 70, 30, 160), (230, 170, 60, 160)]))
        p.wrap(50, 390, 'Setiap bab dimulai di taman ini. Buka buku di bangku untuk masuk ke ruang belajar.', 9, PW - 100, 14,
               (90, 80, 68), path=SERIF_I)

    def notes(p):
        p.text(40, 70, 'Catatan', 13, INKB, path=SERIF_B)
        for k in range(22):
            p.rect(40, 100 + k * 15, PW - 40, 100.4 + k * 15, fill=(190, 200, 214))
        r2 = random.Random(9)
        for k, s in enumerate(['Apa beda etika dan hukum?', 'Siapa yang dirugikan?', 'Tulis pilihan ketiga.']):
            p.text(48, 112 + k * 30, s, 8.5, (40, 60, 120), path=SERIF_I)

    def divider(p):
        p.rect(60, 120, PW - 60, 121, fill=(170, 150, 120))
        p.text(PW / 2, 200, 'Bagian Pertama', 12, (150, 40, 34), path=SERIF_I, anchor='ms')
        p.text(PW / 2, 250, 'Etika Profesi', 26, INKB, path=SERIF_B, anchor='ms')
        p.text(PW / 2, 280, 'dalam Pekerjaan Sehari-hari', 12, (110, 90, 64), path=SERIF_I, anchor='ms')
        p.rect(60, 330, PW - 60, 331, fill=(170, 150, 120))
    cells = [
        page('Kata Pengantar', ['Buku ini menemani tujuh ruang di Galeri XVII. Setiap ruang membahas satu bab mata kuliah Etika Profesi '
                                'Teknologi Informasi melalui benda, kasus, dan latihan singkat.',
                                'Bacalah dengan pertanyaan di kepala: apa yang benar, apa yang adil, dan siapa yang menanggung akibat '
                                'dari keputusan kita sebagai pekerja teknologi informasi.'], 8, False),
        page('', [''], 9, True, divider),
        page('Cara Memakai Buku Ini', ['1. Pilih pintu bab di galeri.', '2. Amati benda di atas podium.',
                                       '3. Ikuti kamera ke taman dan buka buku.', '4. Kerjakan latihan di meja bab.',
                                       '5. Catat pertanyaan yang belum terjawab.'], 10, False),
        page('', [''], 11, True, bench_sketch),
        page('', [''], 12, False, notes),
        page('Sebelum Masuk', ['Ruang belajar menyimpan bab yang Anda pilih. Lampu meja sudah menyala dan buku catatan '
                               'terbuka pada halaman pertama.', 'Duduklah sejenak, lalu mulai dari kasus pembuka.'], 13, True),
    ]
    sp = spread.resize((2 * CW, CH), Image.LANCZOS)
    cells += [sp.crop((0, 0, CW, CH)), sp.crop((CW, 0, 2 * CW, CH))]
    atl = Image.new('RGB', (4 * CW, 2 * CH), PG)
    for i, im in enumerate(cells):
        atl.paste(im, ((i % 4) * CW, (i // 4) * CH))
    save(atl, 'etika_bench_pages.jpg', 84)


def bench():
    book_pages()
    # cover cloth: near-white grain, the colour comes from the material factor (tinted per chapter by the gallery)
    n = 256
    g = pnoise(n, n, 1.2, 1.2, 3) * 0.5 + pnoise(n, n, 18, 18, 4) * 0.5
    a = np.clip(225 + 14 * g, 0, 255)
    save(Image.fromarray(np.dstack([a, a, a]).astype(np.uint8)), 'etika_bench_cloth.jpg', 84)
    # gold title decal (RGBA, alpha masked) for the front cover, 405 x 490 mm
    c = Canvas(405, 490, 512, (0, 0, 0), ss=2)
    c.img = Image.new('RGBA', c.img.size, (0, 0, 0, 0))
    c.d = ImageDraw.Draw(c.img, 'RGBA')
    G = (226, 186, 110, 255)
    c.rect(24, 24, 381, 466, outline=G, w=2.0)
    c.rect(32, 32, 373, 458, outline=G, w=0.8)
    c.text(202, 200, 'Etika', 46, G, path=SERIF_B, anchor='ms')
    c.text(202, 256, 'Profesi', 46, G, path=SERIF_B, anchor='ms')
    c.ellipse(186, 300, 218, 332, outline=G, w=1.6)
    c.text(202, 410, 'Galeri XVII', 14, G, path=SERIF_I, anchor='ms')
    c.out(512, 619).save(os.path.join(OUT, 'etika_bench_title.png'), optimize=True)
    print('wrote etika_bench_title.png')
    # page edges: fine stripes along U
    y = np.arange(64)[:, None]
    e = 232 + 12 * np.sin(y * 2.1) * np.ones((64, 64)) + pnoise(64, 64, 0.5, 30, 6) * 6
    save(Image.fromarray(np.dstack([e, e * 0.96, e * 0.86]).clip(0, 255).astype(np.uint8)), 'etika_bench_pageedge.jpg', 84)
    # stacked books atlas: 3 spine labels (432 x 62 mm) and 3 cloth swatches
    W = 512
    atl = Image.new('RGB', (W, W), (0, 0, 0))
    covers = [((77, 30, 19), 'Hukum Siber Indonesia'), ((32, 67, 53), 'Kode Etik Profesi'), ((155, 57, 22), 'Privasi dan Data')]
    for i, (col, title) in enumerate(covers):
        c = Canvas(432, 62, W, col, ss=2)
        for x0 in (40, 392):
            c.rect(x0 - 4, 0, x0 + 4, 62, fill=(214, 168, 86))
        c.rect(70, 14, 362, 48, fill=tuple(int(v * 0.8) for v in col))
        c.rect(70, 14, 362, 48, outline=(214, 168, 86), w=0.8)
        c.text(216, 37, title, 13, (236, 200, 128), path=SERIF_B, anchor='ms')
        atl.paste(grain_overlay(c.out(W, 74), 5, i), (0, i * 74))
        sw = Image.new('RGB', (W // 3, 290), col)
        atl.paste(grain_overlay(sw, 6, i + 3), (i * (W // 3), 222))
    save(atl, 'etika_bench_stack.jpg', 86)


if __name__ == '__main__':
    which = sys.argv[1:] or ['common', 'e01']
    for w in which:
        globals()[w]()
