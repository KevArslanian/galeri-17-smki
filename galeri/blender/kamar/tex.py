"""Source pictures for the Etika study bedroom (system python3 with Pillow and numpy, not Blender's Python).

python3 galeri/blender/kamar/tex.py

Writes into galeri/blender/kamar/tex/:
  detail_<name>_mod.png / _nrm.png  seamless detail tiles the bake projects onto the parts (grey modulation, mean 0.5)
  floor_albedo.png                  the whole floor, planks laid out with the same period as floor_nrm
  floor_nrm.png, floor_rough.png    one 9.6 x 9.6 unit floor tile (repeats on the second UV set)
  wall_nrm.png                      one 6 x 6 unit plaster tile (repeats on the second UV set)
  books.png, print.png              spines, covers, poster, calendar, clock face, notes and labels
  night.png                         sky with moon and stars (top) and lit facades for the near buildings (bottom)
  glow.png                          laptop and phone screens, the AC lamp and the paper lantern
  rug.png                           woven rug pattern
All visible text is Indonesian, written out in full.
"""
import json, math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')
os.makedirs(OUT, exist_ok=True)
FONTS = '/System/Library/Fonts'
SUP = FONTS + '/Supplemental'
INTER = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
F = {'serif': SUP + '/Georgia.ttf', 'serif_b': SUP + '/Georgia Bold.ttf', 'serif_i': SUP + '/Georgia Italic.ttf',
     'futura': SUP + '/Futura.ttc', 'din': SUP + '/DIN Condensed Bold.ttf', 'dina': SUP + '/DIN Alternate Bold.ttf',
     'rock': SUP + '/Rockwell.ttc', 'mono': FONTS + '/Menlo.ttc', 'hand': FONTS + '/Noteworthy.ttc',
     'hand2': SUP + '/Bradley Hand Bold.ttf', 'marker': FONTS + '/MarkerFelt.ttc', 'avenir': FONTS + '/Avenir Next.ttc'}
R = random.Random(1717)


def font(key, px, weight=None, index=0):
    px = max(5, int(round(px)))
    if key == 'inter':
        f = ImageFont.truetype(INTER, px)
        f.set_variation_by_axes([min(32, max(14, px)), weight or 500])
        return f
    return ImageFont.truetype(F[key], px, index=index)


def save(img, name):
    img.save(os.path.join(OUT, name), optimize=True)
    print('wrote', name, img.size)


def hexc(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


# Seamless noise: white noise filtered in the frequency domain is periodic by construction --------------------

def fnoise(n, m, fx, fy, seed, power=1.0):
    """Periodic noise (rows n, cols m). fx, fy: centre frequency in cycles per tile across and along."""
    rs = np.random.RandomState(seed)
    w = rs.randn(n, m)
    ky = np.fft.fftfreq(n)[:, None] * n
    kx = np.fft.fftfreq(m)[None, :] * m
    r = np.sqrt((kx / max(fx, 1e-3)) ** 2 + (ky / max(fy, 1e-3)) ** 2)
    filt = np.exp(-r ** 2) * (r > 0)
    if power != 1.0:
        filt = filt ** power
    a = np.real(np.fft.ifft2(np.fft.fft2(w) * filt))
    a -= a.mean()
    return a / (a.std() + 1e-9)


def normal_png(h, k, name):
    """Tangent-space normal (OpenGL: +Y up the picture) from a periodic height field. Row 0 is the top of the image."""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, 1, 0) - np.roll(h, -1, 0)) * 0.5   # rows run downward, +Y runs up
    n = np.stack([-k * gx, -k * gy, np.ones_like(h)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    save(Image.fromarray(np.clip(n * 127.5 + 128, 0, 255).astype(np.uint8)), name)


def mod_png(v, name):
    """Grey modulation stored around 0.5 (the bake multiplies the part colour by 2x this value)."""
    save(Image.fromarray(np.clip(v * 255, 0, 255).astype(np.uint8), 'L'), name)


def detail_tiles():
    """Each tile covers the number of scene units given in SCALE (kept in tex/scale.json for the build)."""
    S = {}
    n = 512
    # wood: long grain along the picture's vertical axis, pores and a few darker growth lines
    g1 = fnoise(n, n, 22, 1.5, 1)
    g2 = fnoise(n, n, 70, 4, 2)
    warp = fnoise(n, n, 3, 2, 3)
    x = np.arange(n)[None, :] / n
    rings = np.sin(2 * np.pi * (x * 9 + warp * 0.35 + g1 * 0.05))
    pores = np.clip(fnoise(n, n, 160, 12, 4), 1.2, 4) - 1.2
    v = 0.5 + 0.07 * g1 + 0.03 * g2 + 0.06 * rings ** 3 - 0.05 * pores
    mod_png(v, 'detail_wood_mod.png')
    normal_png(0.6 * g2 + 0.5 * rings - 2.0 * pores, 0.9, 'detail_wood_nrm.png')
    S['wood'] = 2.4
    # plaster: soft mottling plus roller stipple
    m1 = fnoise(n, n, 3, 3, 5)
    m2 = fnoise(n, n, 40, 40, 6)
    mod_png(0.5 + 0.03 * m1 + 0.02 * m2, 'detail_plaster_mod.png')
    normal_png(0.3 * m2, 0.6, 'detail_plaster_nrm.png')
    S['plaster'] = 4.0
    # woven cotton: a fine plain weave with slubs
    yy, xx = np.mgrid[0:n, 0:n] / n
    th = 48
    wa = np.sin(2 * np.pi * xx * th) * np.sign(np.sin(2 * np.pi * yy * th / 2) + 1e-9)
    wb = np.sin(2 * np.pi * yy * th) * np.sign(np.sin(2 * np.pi * xx * th / 2) + 1e-9)
    weave = np.maximum(wa, wb)
    slub = fnoise(n, n, 60, 4, 7)
    mod_png(0.5 + 0.05 * weave + 0.04 * slub + 0.02 * fnoise(n, n, 4, 4, 8), 'detail_weave_mod.png')
    normal_png(weave + 0.4 * slub, 1.2, 'detail_weave_nrm.png')
    S['weave'] = 1.2
    # knitted blanket: rows of V stitches
    cols, rows = 24, 36
    u = (xx * cols) % 1.0
    w = (yy * rows) % 1.0
    vst = np.abs((u - 0.5) * 2)
    stitch = np.clip(1 - np.abs(w - (0.25 + 0.5 * vst)) * 3.2, 0, 1) * (1 - 0.6 * np.abs(u - 0.5) * 2 * 0)
    stitch = stitch ** 0.7 - 0.3 * (np.abs(u - 0.5) > 0.47)
    fuzz = fnoise(n, n, 90, 90, 9)
    mod_png(0.5 + 0.08 * stitch + 0.03 * fuzz + 0.03 * fnoise(n, n, 3, 3, 10), 'detail_knit_mod.png')
    normal_png(1.6 * stitch + 0.25 * fuzz, 1.4, 'detail_knit_nrm.png')
    S['knit'] = 2.0
    # cork: granules
    c1 = fnoise(n, n, 60, 60, 11)
    c2 = fnoise(n, n, 140, 140, 12)
    mod_png(0.5 + 0.12 * np.tanh(c1 * 1.5) + 0.06 * c2, 'detail_cork_mod.png')
    normal_png(0.8 * c1 + 0.5 * c2, 1.0, 'detail_cork_nrm.png')
    S['cork'] = 1.6
    # cardboard: faint flutes and fibre
    flutes = np.sin(2 * np.pi * yy * 40)
    fib = fnoise(n, n, 50, 50, 13)
    mod_png(0.5 + 0.015 * flutes + 0.05 * fib + 0.03 * fnoise(n, n, 3, 3, 14), 'detail_card_mod.png')
    normal_png(0.35 * flutes + 0.2 * fib, 0.6, 'detail_card_nrm.png')
    S['card'] = 3.0
    # ripstop nylon for the backpack
    grid = np.maximum(np.cos(2 * np.pi * xx * 16) ** 40, np.cos(2 * np.pi * yy * 16) ** 40)
    nyl = fnoise(n, n, 120, 120, 15)
    mod_png(0.5 + 0.04 * grid + 0.02 * nyl, 'detail_nylon_mod.png')
    normal_png(0.8 * grid + 0.15 * nyl, 1.0, 'detail_nylon_nrm.png')
    S['nylon'] = 1.6
    # terracotta and soil
    t1 = fnoise(n, n, 6, 6, 16)
    t2 = fnoise(n, n, 100, 100, 17)
    mod_png(0.5 + 0.05 * t1 + 0.04 * t2, 'detail_clay_mod.png')
    normal_png(0.5 * t2 + 0.2 * t1, 0.8, 'detail_clay_nrm.png')
    S['clay'] = 1.5
    # snake plant leaf: wavy cross bands along the leaf (leaf length runs up the picture)
    band = np.sin(2 * np.pi * (yy * 7 + 0.15 * fnoise(n, n, 3, 6, 18)))
    mod_png(0.5 + 0.12 * band ** 3 + 0.03 * fnoise(n, n, 30, 6, 19), 'detail_leaf_mod.png')
    normal_png(0.3 * fnoise(n, n, 40, 3, 20), 0.6, 'detail_leaf_nrm.png')
    S['leaf'] = 1.4
    # plush fur for the teddy and the beanbag's suede
    f1 = fnoise(n, n, 120, 120, 21)
    f2 = fnoise(n, n, 18, 18, 22)
    mod_png(0.5 + 0.06 * f1 + 0.05 * f2, 'detail_fur_mod.png')
    normal_png(1.0 * f1 + 0.4 * f2, 1.1, 'detail_fur_nrm.png')
    S['fur'] = 0.8
    # brushed metal
    b1 = fnoise(n, n, 200, 1, 23)
    mod_png(0.5 + 0.03 * b1, 'detail_brushed_mod.png')
    normal_png(0.2 * b1, 0.5, 'detail_brushed_nrm.png')
    S['brushed'] = 1.0
    # painted or moulded plastic: faint orange peel
    p1 = fnoise(n, n, 60, 60, 24)
    mod_png(0.5 + 0.012 * p1 + 0.01 * fnoise(n, n, 3, 3, 25), 'detail_paint_mod.png')
    normal_png(0.2 * p1, 0.35, 'detail_paint_nrm.png')
    S['paint'] = 1.5
    # paper
    pp = fnoise(n, n, 150, 150, 26)
    mod_png(0.5 + 0.02 * pp, 'detail_paper_mod.png')
    normal_png(0.3 * pp, 0.5, 'detail_paper_nrm.png')
    S['paper'] = 1.0
    json.dump(S, open(os.path.join(OUT, 'scale.json'), 'w'), indent=1)


# Floor ----------------------------------------------------------------------------------------------------

FLOOR_TILE = 9.6      # units covered by the tiled normal and roughness maps; the plank layout repeats with it
PLANK_W = 1.2


def plank_layout():
    """Rows of planks along x. Each row inside one tile is cut once at a fixed spot, so the layout repeats every
    9.6 units both ways and the tiled normal map lines up with the whole-floor colour map."""
    rr = random.Random(5)
    cuts = [rr.uniform(0.15, 0.85) * FLOOR_TILE for _ in range(int(FLOOR_TILE / PLANK_W))]
    return cuts


def floor():
    cuts = plank_layout()
    rows = len(cuts)
    # tile maps (1024 px for 9.6 units)
    n = 1024
    yy, xx = np.mgrid[0:n, 0:n] / n * FLOOR_TILE     # x along the planks (picture u), z across (picture v, top = 0)
    row = np.floor(yy / PLANK_W).astype(int) % rows
    ry = yy - np.floor(yy / PLANK_W) * PLANK_W
    cut = np.array(cuts)[row]
    dx = np.minimum(np.abs(xx - cut), np.minimum(xx, FLOOR_TILE - xx))   # distance to the plank end joint
    seam_y = np.minimum(ry, PLANK_W - ry)
    edge = np.minimum(seam_y, dx)
    groove = np.clip(1 - edge / 0.03, 0, 1) ** 1.5           # 0.03 unit eased edge and gap
    grain = fnoise(n, n, 6, 90, 31) * 0.5 + fnoise(n, n, 20, 260, 32) * 0.3
    pid = row * 2 + (xx > cut)
    h = -1.6 * groove + 0.12 * grain
    normal_png(h, 2.2, 'floor_nrm.png')
    rough = 0.5 + 0.06 * fnoise(n, n, 4, 30, 33) + 0.25 * groove + 0.05 * (pid % 3 == 0)
    save(Image.fromarray(np.clip(rough * 255, 0, 255).astype(np.uint8), 'L'), 'floor_rough.png')
    # whole-floor colour, 2048 x 2048 over x in [-12, 12] and z in [-3.3, 16] (picture top = z -3.3)
    m = 2048
    X0, X1, Z0, Z1 = -12.0, 12.0, -3.3, 16.0
    zz, xs = np.mgrid[0:m, 0:m].astype(np.float64)
    wx = X0 + (xs + 0.5) / m * (X1 - X0)
    wz = Z0 + (zz + 0.5) / m * (Z1 - Z0)
    # the same mapping the tile uses: tile u = x, tile v = z (both measured from the floor's corner)
    tx = np.mod(wx - X0, FLOOR_TILE)
    tz = np.mod(wz - Z0, FLOOR_TILE)
    grow = np.floor((wz - Z0) / PLANK_W).astype(int)
    row = grow % rows
    ry = tz - np.floor(tz / PLANK_W) * PLANK_W
    cut = np.array(cuts)[row]
    seg = np.floor((wx - X0) / FLOOR_TILE).astype(int) * 2 + (tx > cut)
    dx = np.minimum(np.abs(tx - cut), np.minimum(tx, FLOOR_TILE - tx))
    edge = np.minimum(np.minimum(ry, PLANK_W - ry), dx)
    gap = np.clip(1 - edge / 0.025, 0, 1)
    rs = np.random.RandomState(7)
    tone = rs.uniform(-1, 1, (64, 64))
    t = tone[grow % 64, seg % 64]
    base = np.array(hexc('#6e4a30'), float) / 255
    warm = np.array(hexc('#7a5434'), float) / 255
    dark = np.array(hexc('#5e3c25'), float) / 255
    col = base[None, None] + (warm - base)[None, None] * np.clip(t, 0, 1)[..., None] + (dark - base)[None, None] * np.clip(-t, 0, 1)[..., None]
    # long grain streaks, offset per plank so neighbours differ
    off = rs.uniform(0, 1, (64, 64))[grow % 64, seg % 64]
    gA = fnoise(m // 2, m // 2, 4, 120, 41)
    gB = fnoise(m // 2, m // 2, 14, 300, 42)
    gi = ((zz / 2).astype(int) + (off * 997).astype(int)) % (m // 2)
    gj = ((xs / 2).astype(int) + (off * 613).astype(int)) % (m // 2)
    streak = gA[gi, gj] * 0.06 + gB[gi, gj] * 0.035
    knots = np.clip(fnoise(m // 2, m // 2, 40, 40, 43)[gi, gj] - 2.6, 0, 2) * 0.12
    col = col * (1 + streak - knots)[..., None]
    col = col * (1 - 0.55 * gap)[..., None]
    # foot traffic: a slightly lighter, worn path between the door and the desk
    wear = np.exp(-(((wx + 4) / 7) ** 2 + ((wz - 8) / 5) ** 2))
    col = col * (1 + 0.06 * wear)[..., None]
    save(Image.fromarray(np.clip(col * 255, 0, 255).astype(np.uint8)), 'floor_albedo.png')


def wall():
    n = 1024
    a = fnoise(n, n, 50, 50, 51) * 0.6 + fnoise(n, n, 140, 140, 52) * 0.4 + fnoise(n, n, 8, 8, 53) * 0.3
    normal_png(a, 0.9, 'wall_nrm.png')


# Printed atlases -------------------------------------------------------------------------------------------

TITLES = ['Etika Profesi', 'Basis Data', 'Jaringan Komputer', 'Sistem Operasi', 'Struktur Data', 'Algoritma Pemrograman',
          'Kalkulus Dasar', 'Statistika', 'Kecerdasan Buatan', 'Rekayasa Perangkat Lunak', 'Keamanan Informasi',
          'Matematika Diskrit', 'Desain Antarmuka', 'Interaksi Manusia dan Komputer', 'Pemrograman Web', 'Sistem Informasi',
          'Manajemen Proyek', 'Hukum Siber', 'Privasi Data', 'Analisis Sistem', 'Komunikasi Data', 'Arsitektur Komputer',
          'Logika Informatika', 'Metodologi Penelitian', 'Kewirausahaan', 'Bahasa Indonesia', 'Pancasila',
          'Kewarganegaraan', 'Sejarah Indonesia', 'Fisika Dasar', 'Kamus Inggris Indonesia', 'Kumpulan Cerpen',
          'Puisi Pilihan', 'Atlas Dunia', 'Resep Masakan Nusantara', 'Komik Petualangan', 'Ensiklopedia Hewan',
          'Grafika Komputer', 'Aljabar Linear', 'Teori Bahasa dan Automata', 'Pemrograman Berorientasi Objek',
          'Penambangan Data', 'Komputasi Awan', 'Etika Bisnis', 'Filsafat Ilmu', 'Novel Remaja', 'Kumpulan Soal Ujian',
          'Catatan Kuliah', 'Peta Indonesia', 'Seni Rupa', 'Musik Tradisional', 'Teknik Presentasi']
BOOK_COLS = ['#a34a3c', '#3f5f8a', '#d9a63a', '#4f6e4a', '#7a4f7a', '#c9c1b0', '#2f4a3c', '#8a3a2e', '#28364d',
             '#b8863b', '#5d6b75', '#e0c9a0', '#6b3d2a', '#3c6e6a', '#9c5b3e', '#1f2a33']
SPINE_W, SPINE_H = 248, 36      # one spine slot in books.png (along the spine x across it)
BOOK_SLOTS = (4, 24)            # columns x rows of spine slots; the strip below holds swatches


def light(c):
    r, g, b = hexc(c)
    return 0.299 * r + 0.587 * g + 0.114 * b > 150


def books():
    W = H = 1024
    img = Image.new('RGB', (W, H), '#202020')
    d = ImageDraw.Draw(img)
    meta = []
    styles = ['serif', 'inter', 'futura', 'din', 'rock', 'serif_b', 'avenir']
    k = 0
    for cx in range(BOOK_SLOTS[0]):
        for ry in range(BOOK_SLOTS[1]):
            x0, y0 = cx * (SPINE_W + 8), ry * (SPINE_H + 2)
            col = BOOK_COLS[k % len(BOOK_COLS)] if k >= len(BOOK_COLS) else BOOK_COLS[k]
            col = BOOK_COLS[(k * 7) % len(BOOK_COLS)]
            title = TITLES[(k * 5) % len(TITLES)]
            st = styles[(k * 3) % len(styles)]
            fg = '#2b231c' if light(col) else ('#e8c77a' if k % 3 == 0 else '#f1ead8')
            spine = Image.new('RGB', (SPINE_W, SPINE_H), col)
            sd = ImageDraw.Draw(spine)
            # cloth texture and worn edges
            arr = np.asarray(spine).astype(float)
            arr *= (1 + 0.05 * np.random.RandomState(k).randn(SPINE_H, SPINE_W))[..., None]
            arr[:2] *= 0.82
            arr[-2:] *= 0.82
            spine = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
            sd = ImageDraw.Draw(spine)
            band = k % 4
            if band == 0:
                for xb in (10, 16, SPINE_W - 18, SPINE_W - 12):
                    sd.line([(xb, 4), (xb, SPINE_H - 5)], fill=fg, width=2)
            elif band == 1:
                sd.rectangle([8, 5, 30, SPINE_H - 6], fill=fg)
                sd.rectangle([SPINE_W - 26, 5, SPINE_W - 10, SPINE_H - 6], outline=fg, width=2)
            elif band == 2:
                sd.rectangle([0, 0, 22, SPINE_H], fill='#f1ead8' if not light(col) else '#2b231c')
            size = 20 if len(title) < 16 else 16 if len(title) < 24 else 13
            fnt = font(st, size, weight=700) if st == 'inter' else font(st, size, index=1 if st in ('futura', 'avenir') else 0)
            tw = d.textlength(title, font=fnt)
            while tw > SPINE_W - 70 and size > 9:
                size -= 1
                fnt = font(st, size, weight=700) if st == 'inter' else font(st, size, index=1 if st in ('futura', 'avenir') else 0)
                tw = d.textlength(title, font=fnt)
            sd.text((SPINE_W / 2 + 6, SPINE_H / 2), title, fill=fg, font=fnt, anchor='mm')
            # small volume number or publisher dot at the foot of the spine
            if k % 5 == 1:
                sd.ellipse([SPINE_W - 30, SPINE_H / 2 - 6, SPINE_W - 18, SPINE_H / 2 + 6], outline=fg, width=2)
            img.paste(spine, (x0, y0))
            meta.append({'x': x0, 'y': y0, 'w': SPINE_W, 'h': SPINE_H, 'col': col, 'title': title})
            k += 1
    # swatches: cover cloth per colour and a page block texture
    sy = BOOK_SLOTS[1] * (SPINE_H + 2) + 4
    sw = []
    for i, c in enumerate(BOOK_COLS):
        x0 = 4 + i * 62
        d.rectangle([x0, sy, x0 + 56, sy + 26], fill=c)
        sw.append({'x': x0, 'y': sy, 'w': 56, 'h': 26, 'col': c})
    py = sy + 32
    pages = Image.new('RGB', (1016, H - py - 2), '#efe6d0')
    pa = np.asarray(pages).astype(float)
    lines = 0.92 + 0.08 * np.sin(np.arange(pa.shape[0])[:, None] * 2.3) ** 2
    pa *= lines[..., None] if lines.ndim == 2 else lines
    pa *= (1 + 0.03 * np.random.RandomState(3).randn(*pa.shape[:2]))[..., None]
    img.paste(Image.fromarray(np.clip(pa, 0, 255).astype(np.uint8)), (4, py))
    save(img, 'books.png')
    json.dump({'spines': meta, 'swatch': sw, 'pages': {'x': 4, 'y': py, 'w': 1016, 'h': H - py - 2}, 'size': [W, H]},
              open(os.path.join(OUT, 'books.json'), 'w'))


def grain_img(img, amt=6, seed=3):
    a = np.asarray(img).astype(float)
    a += np.random.RandomState(seed).randn(*a.shape[:2])[..., None] * amt
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def poster(w, h):
    s = 4
    im = Image.new('RGB', (w * s, h * s), '#f4efe4')
    d = ImageDraw.Draw(im)
    W, H = w * s, h * s
    m = 14 * s
    sky = Image.new('RGB', (W - 2 * m, H - 2 * m))
    sa = np.zeros((H - 2 * m, W - 2 * m, 3))
    t = np.linspace(0, 1, H - 2 * m)[:, None]
    sa[:] = (np.array(hexc('#22394a')) * (1 - t) + np.array(hexc('#c0703f')) * t * 0.9 + np.array(hexc('#22394a')) * t * 0.1)[:, None, :] if False else 0
    top, mid = np.array(hexc('#1d3242')), np.array(hexc('#b8643a'))
    sa[:] = (top * (1 - t ** 1.6) + mid * t ** 1.6)[:, None, :] * np.ones((1, W - 2 * m, 1))
    sky = Image.fromarray(sa.astype(np.uint8))
    sd = ImageDraw.Draw(sky)
    sw, sh = sky.size
    cx, cy, r = sw / 2, sh * 0.44, sw * 0.27
    sd.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#e8b354')
    for i in range(6):
        y = cy + r * 0.15 + i * r * 0.17
        sd.rectangle([cx - r - 2, y, cx + r + 2, y + 3 + i * 2.2 * s / 2], fill=tuple(int(v) for v in (top * 0.3 + mid * 0.7)))
    # three mountain ridges, darker toward the front
    rr = random.Random(9)
    for layer, (col, base) in enumerate([('#6b3a2c', 0.52), ('#7a3b2a', 0.62), ('#3b2620', 0.74)]):
        pts = [(0, sh)]
        x = 0
        y = sh * base
        while x < sw:
            pts.append((x, y))
            x += rr.uniform(20, 60) * s / 2
            y = sh * base + rr.uniform(-0.12, 0.06) * sh * (1 if layer < 2 else 0.6)
        pts += [(sw, sh * base), (sw, sh)]
        sd.polygon(pts, fill=col)
    im.paste(sky, (m, m))
    d.text((W / 2, H - m * 0.55), 'Senja di Pegunungan Menoreh', fill='#3b2a22', font=font('serif_i', 11 * s), anchor='mm')
    im = im.resize((w, h), Image.LANCZOS)
    return grain_img(im, 4, 9)


def calendar(w, h):
    s = 3
    W, H = w * s, h * s
    im = Image.new('RGB', (W, H), '#fbf8f1')
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, H * 0.3], fill='#b04a3a')
    # picture area: a rice terrace in simple bands
    for i in range(7):
        y0 = H * 0.02 + i * H * 0.04
        d.rectangle([W * 0.04, y0, W * 0.96, y0 + H * 0.04], fill=['#5f8a4a', '#6e9a52', '#7fa95c', '#5a7f44', '#88b062', '#6a9150', '#4f733e'][i])
    d.text((W / 2, H * 0.355), 'Desember 2026', fill='#2b231c', font=font('inter', 15 * s / 2, 700), anchor='mm')
    # Desember 2026 begins on a Tuesday; weeks start on Monday, so day 1 is in the second column.
    gx0, gy0, cw, chh = W * 0.06, H * 0.42, W * 0.88 / 7, H * 0.53 / 6
    fn = font('inter', 11 * s / 2, 600)
    for day in range(1, 32):
        idx = day + 0
        r, c = divmod(idx, 7)
        x, y = gx0 + c * cw, gy0 + r * chh
        d.rectangle([x, y, x + cw, y + chh], outline='#d7cfc0', width=1)
        d.text((x + cw / 2, y + chh / 2), str(day), fill='#b04a3a' if c == 6 else '#2b231c', font=fn, anchor='mm')
        if day == 17:
            d.ellipse([x + 2, y + 1, x + cw - 2, y + chh - 1], outline='#b04a3a', width=3)
        if day < 13:
            d.line([(x + 3, y + chh - 3), (x + cw - 3, y + 3)], fill='#7a6b5a', width=2)
    d.text((W * 0.5, H * 0.985), 'ujian akhir tanggal 17', fill='#b04a3a', font=font('hand2', 10 * s / 2), anchor='mb')
    return grain_img(im.resize((w, h), Image.LANCZOS), 3, 4)


def clock_face(n):
    s = 3
    N = n * s
    im = Image.new('RGB', (N, N), '#f4efe4')
    d = ImageDraw.Draw(im)
    c = N / 2
    for i in range(60):
        a = i / 60 * 2 * math.pi
        r0 = c * (0.86 if i % 5 else 0.78)
        r1 = c * 0.93
        d.line([(c + math.sin(a) * r0, c - math.cos(a) * r0), (c + math.sin(a) * r1, c - math.cos(a) * r1)],
               fill='#2b2b2b', width=(5 if i % 5 == 0 else 2) * s // 2)
    fn = font('futura', 24 * s / 2, index=0)
    for h in range(1, 13):
        a = h / 12 * 2 * math.pi
        r = c * 0.64
        d.text((c + math.sin(a) * r, c - math.cos(a) * r), str(h), fill='#2b2b2b', font=fn, anchor='mm')
    d.text((c, c + c * 0.32), 'Yogyakarta', fill='#8a7f70', font=font('serif_i', 10 * s / 2), anchor='mm')
    return im.resize((n, n), Image.LANCZOS)


def note(n, col, lines, fkey='hand', seed=0):
    s = 3
    N = n * s
    im = Image.new('RGB', (N, N), col)
    d = ImageDraw.Draw(im)
    a = np.asarray(im).astype(float)
    a *= (1 - 0.12 * np.linspace(0, 1, N)[None, :, None] ** 2)
    im = Image.fromarray(a.astype(np.uint8))
    d = ImageDraw.Draw(im)
    fn = font(fkey, N * 0.13)
    y = N * 0.2
    for ln in lines:
        d.text((N * 0.1, y), ln, fill='#2a2a5a', font=fn)
        y += N * 0.19
    return grain_img(im.resize((n, n), Image.LANCZOS), 4, seed)


def schedule(w, h):
    s = 3
    W, H = w * s, h * s
    im = Image.new('RGB', (W, H), '#fbf8f1')
    d = ImageDraw.Draw(im)
    d.text((W / 2, H * 0.07), 'Jadwal Kuliah', fill='#2b231c', font=font('inter', W * 0.085, 700), anchor='mm')
    rows = [('Senin', 'Etika Profesi'), ('Selasa', 'Basis Data'), ('Rabu', 'Jaringan Komputer'), ('Kamis', 'Statistika'),
            ('Jumat', 'Pemrograman Web')]
    fn = font('inter', W * 0.055, 500)
    for i, (a, b) in enumerate(rows):
        y = H * 0.17 + i * H * 0.16
        d.rectangle([W * 0.06, y, W * 0.94, y + H * 0.13], outline='#c9c1b0', width=2)
        d.rectangle([W * 0.06, y, W * 0.32, y + H * 0.13], fill=['#f4d35e', '#9ed3c6', '#f29e8e', '#c9d6a3', '#b7c4e8'][i])
        d.text((W * 0.19, y + H * 0.065), a, fill='#2b231c', font=fn, anchor='mm')
        d.text((W * 0.36, y + H * 0.065), b, fill='#2b231c', font=fn, anchor='lm')
    return grain_img(im.resize((w, h), Image.LANCZOS), 3, 5)


def photo(w, h):
    im = Image.new('RGB', (w, h), '#f6f3ec')
    pic = Image.new('RGB', (w - 12, int(h * 0.74)))
    pa = np.zeros((pic.size[1], pic.size[0], 3))
    t = np.linspace(0, 1, pic.size[1])[:, None]
    pa[:] = ((np.array(hexc('#f0b26a')) * (1 - t) + np.array(hexc('#d9675a')) * t)[:, None, :])
    pic = Image.fromarray(pa.astype(np.uint8))
    pd = ImageDraw.Draw(pic)
    pw, ph = pic.size
    pd.rectangle([0, ph * 0.62, pw, ph], fill='#3d6f8a')
    pd.ellipse([pw * 0.4, ph * 0.38, pw * 0.62, ph * 0.6], fill='#fbe3a0')
    pd.rectangle([0, ph * 0.62, pw, ph * 0.64], fill='#f3c98a')
    pd.polygon([(0, ph), (0, ph * 0.8), (pw * 0.3, ph * 0.86), (pw * 0.5, ph)], fill='#e9d3a6')
    im.paste(pic, (6, 6))
    d = ImageDraw.Draw(im)
    d.text((w / 2, h * 0.88), 'Pantai Parangtritis', fill='#3a3a6a', font=font('hand2', h * 0.09), anchor='mm')
    return im


def labels():
    """Small labels: dispenser taps, galon band, box sticker, trophy plaque."""
    out = {}
    # dispenser front panel
    s = 3
    W, H = 160 * s, 150 * s
    im = Image.new('RGB', (W, H), '#c9c6bf')
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([8 * s, 8 * s, W - 8 * s, H - 8 * s], radius=10 * s, fill='#d8d5ce', outline='#a9a59c', width=2 * s)
    for x, col, word in ((W * 0.28, '#c0392b', 'Panas'), (W * 0.72, '#2e6db4', 'Dingin')):
        d.ellipse([x - 9 * s, H * 0.3 - 9 * s, x + 9 * s, H * 0.3 + 9 * s], fill=col)
        d.text((x, H * 0.52), word, fill='#3a3a3a', font=font('inter', 17 * s, 700), anchor='mm')
    d.rounded_rectangle([W * 0.2, H * 0.72, W * 0.8, H * 0.84], radius=4 * s, fill='#8f8b82')
    out['panel'] = im.resize((160, 150), Image.LANCZOS)
    # galon band (wraps once around the bottle)
    W, H = 512, 96
    im = Image.new('RGB', (W, H), '#1f63a8')
    d = ImageDraw.Draw(im)
    for rep in (0, 1):
        x = W * (0.25 + rep * 0.5)
        d.text((x, H * 0.42), 'Air Minum', fill='#ffffff', font=font('inter', 34, 800), anchor='mm')
        d.text((x, H * 0.8), 'isi ulang 19 liter', fill='#cfe3f5', font=font('inter', 16, 500), anchor='mm')
    d.rectangle([0, 0, W, 5], fill='#f2c230')
    d.rectangle([0, H - 5, W, H], fill='#f2c230')
    out['galon'] = im
    # cardboard box sticker
    W, H = 220 * s, 150 * s
    im = Image.new('RGB', (W, H), '#f3ead6')
    d = ImageDraw.Draw(im)
    d.rectangle([6 * s, 6 * s, W - 6 * s, H - 6 * s], outline='#b03a2e', width=4 * s)
    for x in (W * 0.2, W * 0.32):
        d.polygon([(x, H * 0.22), (x - 18 * s, H * 0.42), (x - 7 * s, H * 0.42), (x - 7 * s, H * 0.62), (x + 7 * s, H * 0.62),
                   (x + 7 * s, H * 0.42), (x + 18 * s, H * 0.42)], fill='#b03a2e')
    d.text((W * 0.66, H * 0.34), 'Bagian Atas', fill='#b03a2e', font=font('inter', 19 * s, 800), anchor='mm')
    d.text((W * 0.66, H * 0.56), 'Mudah Pecah', fill='#2b231c', font=font('inter', 17 * s, 700), anchor='mm')
    d.text((W * 0.5, H * 0.8), 'Kiriman untuk Kos Melati, Kamar 4', fill='#2b231c', font=font('hand2', 11 * s), anchor='mm')
    out['box'] = im.resize((220, 150), Image.LANCZOS)
    # trophy plaque
    W, H = 160 * s, 48 * s
    im = Image.new('RGB', (W, H), '#c9953f')
    d = ImageDraw.Draw(im)
    d.rectangle([3 * s, 3 * s, W - 3 * s, H - 3 * s], outline='#7a5a22', width=s)
    d.text((W / 2, H * 0.36), 'Juara Pertama', fill='#3a2a10', font=font('serif_b', 13 * s), anchor='mm')
    d.text((W / 2, H * 0.72), 'Lomba Pemrograman', fill='#3a2a10', font=font('serif', 10 * s), anchor='mm')
    out['plaque'] = im.resize((160, 48), Image.LANCZOS)
    return out


def print_atlas():
    W = H = 1024
    img = Image.new('RGB', (W, H), '#808080')
    rects = {}

    def put(name, im, x, y):
        img.paste(im, (x, y))
        rects[name] = [x, y, im.size[0], im.size[1]]
    put('poster', poster(300, 412), 0, 0)
    put('calendar', calendar(180, 240), 304, 0)
    put('clock', clock_face(256), 488, 0)
    put('schedule', schedule(180, 230), 748, 0)
    notes = [('#f4d35e', ['Kumpulkan', 'tugas etika', 'hari Jumat']), ('#9ed3c6', ['Belajar', 'kasus privasi', 'data']),
             ('#f29e8e', ['Beli galon', 'dan sabun']), ('#f4d35e', ['Rapat', 'kelompok', 'pukul 19.00'])]
    for i, (c, lines) in enumerate(notes):
        put('note%d' % i, note(128, c, lines, 'hand' if i % 2 == 0 else 'marker', i), 304 + i * 132, 260)
    put('photo', photo(120, 150), 0, 416)
    lab = labels()
    put('panel', lab['panel'], 124, 416)
    put('galon', lab['galon'], 288, 416)
    put('box', lab['box'], 288, 516)
    put('plaque', lab['plaque'], 512, 516)
    # plain swatches the decals and small parts reuse
    sw = {'white': '#f4efe4', 'black': '#1a1a1a', 'red': '#b04a3a', 'gold': '#c9953f'}
    x = 512
    for k, c in sw.items():
        put('sw_' + k, Image.new('RGB', (40, 40), c), x, 620)
        x += 44
    save(img, 'print.png')
    json.dump({'rects': rects, 'size': [W, H]}, open(os.path.join(OUT, 'print.json'), 'w'))


def night():
    """Top 768 rows: the sky seen through the window (16 x 12 units). Bottom 256 rows: lit facades."""
    W = 1024
    H1 = 768
    y = np.linspace(0, 1, H1)[:, None, None]
    top, mid, low = np.array(hexc('#070d22')), np.array(hexc('#16234a')), np.array(hexc('#3a3d5c'))
    sky = np.where(y < 0.6, top * (1 - y / 0.6) + mid * (y / 0.6), mid * (1 - (y - 0.6) / 0.4) + low * ((y - 0.6) / 0.4))
    sky = sky * np.ones((1, W, 1))
    # a faint orange city glow along the horizon
    glow = np.exp(-((1 - y) / 0.18) ** 2) * np.array([60, 32, 10])
    sky = sky + glow
    rs = np.random.RandomState(3)
    img = Image.fromarray(np.clip(sky, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    for _ in range(420):
        sx, sy = rs.uniform(0, W), rs.uniform(0, H1 * 0.72) ** 1.0
        b = rs.uniform(0.25, 1.0) ** 2
        r = 0.6 + 1.4 * b
        c = tuple(int(v) for v in (np.array([255, 250, 235]) * (0.35 + 0.65 * b)))
        d.ellipse([sx - r, sy - r, sx + r, sy + r], fill=c)
    # moon upper right of the window (window spans the middle half of the picture)
    mx, my, mr = W * 0.66, H1 * 0.30, 34
    halo = Image.new('L', (W, H1), 0)
    hd = ImageDraw.Draw(halo)
    hd.ellipse([mx - mr * 3.2, my - mr * 3.2, mx + mr * 3.2, my + mr * 3.2], fill=70)
    halo = halo.filter(ImageFilter.GaussianBlur(28))
    hl = np.asarray(halo).astype(float)[..., None] / 255
    arr = np.asarray(img).astype(float)
    arr = arr + hl * np.array([150, 160, 190])
    yy, xx = np.mgrid[0:H1, 0:W]
    dd = np.sqrt((xx - mx) ** 2 + (yy - my) ** 2)
    disc = np.clip(mr + 0.5 - dd, 0, 1)
    crat = 1 - 0.18 * np.clip(fnoise(H1, W, 40, 40, 61), 0, 3) / 3 - 0.10 * (fnoise(H1, W, 8, 8, 62) > 0.6)
    limb = 0.85 + 0.15 * np.sqrt(np.clip(1 - (dd / mr) ** 2, 0, 1))
    moon = np.array([246, 238, 214])[None, None] * (crat * limb)[..., None]
    arr = arr * (1 - disc[..., None]) + moon * disc[..., None]
    # distant skyline with tiny lights along the bottom of the sky picture
    sk = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(sk)
    x = 0
    rr = random.Random(4)
    while x < W:
        bw = rr.uniform(14, 40)
        bh = rr.uniform(30, 120)
        d.rectangle([x, H1 - bh, x + bw, H1], fill='#151a30')
        for _ in range(int(bw * bh / 160)):
            if rr.random() < 0.55:
                lx, ly = rr.uniform(x + 2, x + bw - 4), rr.uniform(H1 - bh + 4, H1 - 4)
                d.rectangle([lx, ly, lx + 2, ly + 2], fill=rr.choice(['#ffd68a', '#ffe7b8', '#f6b26b', '#cfe3ff']))
        x += bw + rr.uniform(0, 6)
    full = Image.new('RGB', (W, 1024), '#0d1226')
    full.paste(sk, (0, 0))
    # facades for the near buildings: dark walls, rows of windows, some lit
    fac = Image.new('RGB', (W, 256), '#0c1022')
    fd = ImageDraw.Draw(fac)
    for col in range(0, W, 16):
        for row in range(0, 256, 20):
            if rr.random() < 0.42:
                c = rr.choice(['#ffd27a', '#ffe2a8', '#f2a65a', '#bcd4ff', '#ffefc8'])
                fd.rectangle([col + 4, row + 5, col + 11, row + 14], fill=c)
            else:
                fd.rectangle([col + 4, row + 5, col + 11, row + 14], fill='#151b33')
    full.paste(fac, (0, 768))
    save(full, 'night.png')


CODE = [('k', 'fungsi'), ('f', ' hitungNilaiAkhir'), ('p', '(tugas, ujian, kehadiran) {'),
        ('c', '  // bobot sesuai kontrak kuliah'), ('k', '  tetap'), ('p', ' bobotTugas = '), ('n', '0.3'), ('p', ';'),
        ('k', '  tetap'), ('p', ' bobotUjian = '), ('n', '0.6'), ('p', ';'), ('k', '  kembalikan'),
        ('p', ' tugas * bobotTugas + ujian * bobotUjian;'), ('p', '}'), ('c', '// cek: data mahasiswa wajib dijaga'),
        ('k', 'jika'), ('p', ' (izinPengguna) {'), ('f', '  simpanData'), ('p', '(profil);'), ('p', '}')]


def glow():
    W = H = 512
    img = Image.new('RGB', (W, H), '#000000')
    rects = {}
    # laptop screen 1.9 x 1.25
    s = 3
    sw, sh = 320, 210
    scr = Image.new('RGB', (sw * s, sh * s), '#18202e')
    d = ImageDraw.Draw(scr)
    d.rectangle([0, 0, sw * s, 16 * s], fill='#2b3550')
    for i, c in enumerate(['#e06c5a', '#e0b25c', '#7fbf7f']):
        d.ellipse([(8 + i * 12) * s, 5 * s, (14 + i * 12) * s, 11 * s], fill=c)
    d.text((sw * s / 2, 8 * s), 'nilai akhir', fill='#c9d2e3', font=font('inter', 8 * s, 600), anchor='mm')
    d.rectangle([0, 16 * s, 46 * s, sh * s], fill='#141a26')
    files = ['tugas', 'nilai akhir', 'privasi', 'catatan']
    for i, f_ in enumerate(files):
        d.text((5 * s, (24 + i * 11) * s), f_, fill='#8fa0bc' if i != 1 else '#e8eefb', font=font('inter', 6.5 * s, 500))
    colors = {'k': '#c792ea', 'f': '#82aaff', 'p': '#d6deeb', 'c': '#637777', 'n': '#f78c6c'}
    fm = font('mono', 7.2 * s)
    x, y, ln = 64 * s, 22 * s, 1
    d.text((50 * s, y), str(ln), fill='#4b5876', font=fm)
    for kind, txt in CODE:
        d.text((x, y), txt, fill=colors[kind], font=fm)
        x += d.textlength(txt, font=fm)
        if txt.endswith(('{', ';', '}')) or kind == 'c' or txt.endswith('akhir'):
            ln += 1
            x, y = 64 * s, y + 10.5 * s
            if y < (sh - 20) * s:
                d.text((50 * s, y), str(ln), fill='#4b5876', font=fm)
    d.rectangle([0, (sh - 12) * s, sw * s, sh * s], fill='#2b3550')
    d.text((6 * s, (sh - 6) * s), 'Tersimpan', fill='#c9d2e3', font=font('inter', 6 * s, 500), anchor='lm')
    scr = scr.resize((sw, sh), Image.LANCZOS)
    img.paste(scr, (0, 0))
    rects['laptop'] = [0, 0, sw, sh]
    # phone 0.44 x 0.9
    pw, ph = 110, 225
    ph_ = Image.new('RGB', (pw * s, ph * s))
    pa = np.zeros((ph * s, pw * s, 3))
    t = np.linspace(0, 1, ph * s)[:, None]
    pa[:] = (np.array(hexc('#22304a')) * (1 - t) + np.array(hexc('#5a3e66')) * t)[:, None, :]
    ph_ = Image.fromarray(pa.astype(np.uint8))
    d = ImageDraw.Draw(ph_)
    d.text((pw * s / 2, 52 * s), '21.47', fill='#f1ead8', font=font('inter', 30 * s, 300), anchor='mm')
    d.text((pw * s / 2, 76 * s), 'Minggu, 13 Desember', fill='#d9d2c5', font=font('inter', 8 * s, 500), anchor='mm')
    d.rounded_rectangle([10 * s, 100 * s, (pw - 10) * s, 128 * s], radius=6 * s, fill='#3a4660')
    d.text((16 * s, 109 * s), 'Grup Kelas', fill='#f1ead8', font=font('inter', 7 * s, 700), anchor='lm')
    d.text((16 * s, 120 * s), 'Besok kuis bab tiga', fill='#d9d2c5', font=font('inter', 6.5 * s, 400), anchor='lm')
    ph_ = ph_.resize((pw, ph), Image.LANCZOS)
    img.paste(ph_, (330, 0))
    rects['phone'] = [330, 0, pw, ph]
    # emissive swatches
    for name, col, xy in (('led', '#5dff8a', (450, 0)), ('warm', '#fff1d6', (450, 40)), ('screen_off', '#0a0c10', (450, 80))):
        img.paste(Image.new('RGB', (32, 32), col), xy)
        rects[name] = [xy[0], xy[1], 32, 32]
    # paper lantern: warm centre, ribs darker
    lw, lh = 256, 256
    la = np.zeros((lh, lw, 3))
    v = np.linspace(-1, 1, lh)[:, None]
    u = np.linspace(0, 1, lw)[None, :]
    bright = 0.75 + 0.25 * np.cos(v * np.pi / 2)
    rib = 1 - 0.35 * (np.abs(np.sin(v * np.pi * 9)) < 0.08)
    seam = 1 - 0.25 * (np.abs(np.sin(u * np.pi * 8)) < 0.04)
    la[:] = (np.array(hexc('#fff0cf')) * (bright * rib * seam)[..., None])
    img.paste(Image.fromarray(np.clip(la, 0, 255).astype(np.uint8)), (0, 240))
    rects['lantern'] = [0, 240, lw, lh]
    save(img, 'glow.png')
    json.dump({'rects': rects, 'size': [W, H]}, open(os.path.join(OUT, 'glow.json'), 'w'))


def rug():
    """9 x 6 units: a woven kilim with the code's colours, border #8a5a3a and field #c9a46b."""
    W, H = 1024, 683
    s = 2
    im = Image.new('RGB', (W * s, H * s), '#8a5a3a')
    d = ImageDraw.Draw(im)
    b = int(0.4 / 9 * W * s)
    d.rectangle([b, b, W * s - b, H * s - b], fill='#c9a46b')
    # inner border stripes
    for k, c in enumerate(['#6b4029', '#e2c48c', '#a3472f']):
        o = b + int((k + 1) * 0.06 / 9 * W * s)
        d.rectangle([o, o, W * s - o, H * s - o], outline=c, width=int(0.035 / 9 * W * s) + 2)
    # central row of stepped diamonds
    cy = H * s / 2
    for i in range(5):
        cx = W * s * (0.2 + i * 0.15)
        for r, c in ((0.11, '#8a5a3a'), (0.08, '#e2c48c'), (0.05, '#a3472f'), (0.02, '#2f4a3c')):
            rr = r * H * s
            d.polygon([(cx, cy - rr), (cx + rr * 0.8, cy), (cx, cy + rr), (cx - rr * 0.8, cy)], fill=c)
    # small zigzags near the long sides
    for y0 in (H * s * 0.22, H * s * 0.78):
        pts = []
        for i in range(60):
            x = W * s * (0.12 + i * 0.0128)
            pts.append((x, y0 + (12 if i % 2 else -12) * s / 2))
        d.line(pts, fill='#6b4029', width=5 * s // 2)
    a = np.asarray(im.resize((W, H), Image.LANCZOS)).astype(float)
    a *= (1 + 0.05 * fnoise(H, W, 30, 300, 71))[..., None]
    a *= (1 + 0.04 * fnoise(H, W, 3, 3, 72))[..., None]
    save(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), 'rug.png')


if __name__ == '__main__':
    detail_tiles()
    floor()
    wall()
    books()
    print_atlas()
    night()
    glow()
    rug()
