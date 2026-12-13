"""Room B1 textures and the shared print layout (system python3, Pillow + numpy).

Run:  python3 studio/tex_b1.py      writes studio/tex/b1_docs.jpg, b1_atlas.jpg, b1_atlas_mr.png, b1_overlay.png
Import (Blender): only the cell tables and layout constants are used; Pillow is loaded inside the drawing functions.

Printed words come from the course files: shelf labels and the life-cycle line from Week 1 hlm. 4 and 37, PDCA
stages, clauses and context tabs from Week 1 hlm. 45 and 48, station titles and "pihak yang tidak berhak" from
js/data/tour.js. Student names, NIM and grades are invented practice data and every sheet says so.
"""
import math, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')
AT = 2048

INK = (16, 17, 17)
PAPER = (241, 239, 232)
HEAT = (255, 86, 56)
RED_INK = (152, 45, 30)
GREY = (120, 117, 110)

# Practice data shared by every sheet (fictional).
STUDENTS = [('24.001', 'Ayu Lestari', 85), ('24.002', 'Bima Saputra', 72), ('24.003', 'Citra Wulandari', 78),
            ('24.004', 'Dimas Pratama', 90), ('24.005', 'Eka Rahmawati', 68), ('24.006', 'Fajar Hidayat', 81)]
REVISED = [85, 72, 87, 90, 68, 81]          # row 3 differs: 78 in the reference, 87 on the revision film
FICTION = 'Data latihan, nama fiktif'

SHELF_TEXT = ['Printed or written on paper', 'Stored electronically', 'Transmitted by post or using electronic means',
              'Shown on corporate audio/videos/images/microfilm', 'Verbal - spoken in conversations']
LIFE_TEXT = 'Information can be: Created · Stored · Processed · Transmitted · Copied · Deleted'
STAGES = [('PLAN', ['4 Context of organization', '5 Leadership', '6 Planning', '7 Support']),
          ('DO', ['8 Operation']), ('CHECK', ['9 Performance Evaluation']), ('ACT', ['10 Improvement'])]
TABS = [['4.1 Understanding organization', 'and its context'],
        ['4.2 Understanding the needs and', 'expectations of interested parties'],
        ['4.3 Determining the scope'], ['4.4 ISMS']]

# Copy behind the privacy glass (B12): A5 landscape, copy-local mm, x right, z up, centre (0, 0).
COPY_W, COPY_H = 210.0, 148.0
COPY_ROW0, COPY_PITCH = 26.0, 12.0          # first body baseline, row pitch
COPY_COLS = {'No': -95.0, 'NIM': -80.0, 'Nama': -36.0, 'Nilai': 62.0}
COPY_S = (-42.0, -40.0, 98.0, 33.0)         # names and grades: covered by the swing filter at the end of RotateFilter
COPY_PIVOT = (108.0, -40.0)                 # filter pivot, 10 mm right of the covered area

# Reference sheet and revision film (B13): A5 portrait, sheet-local mm, x right, y toward the sheet top.
REF_W, REF_H = 148.0, 210.0
REF_ROW0, REF_PITCH = 55.0, 9.0
REF_COLS = {'No': -64.0, 'NIM': -54.0, 'Nama': -30.0, 'Nilai': 22.0, 'Revisi': 44.0}
REF_MARKS = [(64.0, 97.0), (-64.0, -95.0)]
REF_ROW3_Y = REF_ROW0 - 2 * REF_PITCH + 1.7  # centre of row 3 (baseline + half cap)

# Request sheet (B14/B15): A6 landscape, x along the rail (leading edge at +74), y across.
REQ_W, REQ_H = 148.0, 105.0

# Wheel (B16): square art over [-175, 175] mm.
WHEEL_R = 175.0
SEG_R0, SEG_R1, SEG_GAP = 48.0, 170.0, 3.0
HUB_R = 45.0

DOC_CELLS = {
    'copy': (0, 0, 1024, 722), 'ref': (1056, 0, 912, 1294), 'req': (0, 740, 640, 454),
    'req_q1': (660, 740, 326, 231), 'req_q2': (660, 990, 326, 231), 'record': (0, 1210, 462, 653),
    'paper': (520, 1240, 64, 64),
}
OVERLAY = (912, 1294)

CELLS = {}


def _place(name, x, y, w, h):
    CELLS[name] = (x, y, w, h)


for _n, _r in {
    'wheel': (0, 0, 1024, 1024),
    'tab0': (1024, 0, 512, 150), 'tab1': (1024, 150, 512, 150), 'tab2': (1024, 300, 512, 150), 'tab3': (1024, 450, 512, 150),
    'plate_C': (1536, 0, 512, 76), 'plate_I': (1536, 76, 512, 76), 'plate_A': (1536, 152, 512, 76),
    'role': (1536, 228, 512, 64), 'antrean': (1536, 292, 256, 64), 'baki': (1792, 292, 256, 64),
    'folder_tab': (1536, 356, 256, 64), 'stored_card': (1792, 356, 256, 48),
    'dial': (1536, 420, 320, 320), 'hood_front': (1024, 600, 512, 290),
    'shelf0': (0, 1024, 1024, 56), 'shelf1': (0, 1080, 1024, 56), 'shelf2': (0, 1136, 1024, 56),
    'shelf3': (0, 1192, 1024, 56), 'shelf4': (0, 1248, 1024, 56),
    'life': (0, 1304, 1280, 64),
    'nas_front': (1024, 900, 256, 340), 'switch_front': (1280, 900, 512, 68), 'phone_top': (1280, 968, 256, 256),
    'tablet_screen': (1536, 968, 256, 180), 'film_lab': (1792, 740, 256, 256), 'cassette': (1792, 996, 256, 128),
    'envelope': (1856, 420, 192, 270), 'angle': (1280, 1224, 64, 480), 'tray_side': (1344, 1224, 192, 96),
    'speaker_top': (1536, 1148, 256, 256), 'recorder': (1792, 1124, 128, 256), 'laptop_lid': (1344, 1720, 320, 220),
    'hdd': (1664, 1404, 128, 192),
}.items():
    _place(_n, *_r)
for _i in range(8):
    _place(f'box{_i}', _i * 128, 1376, 128, 320)

SWATCHES = {   # name: (rgb, roughness, metallic)
    'paint_rack': ((183, 186, 180), 0.55, 0.0), 'paint_dark': ((42, 44, 45), 0.45, 0.3), 'lino': ((30, 28, 26), 0.7, 0.0),
    'steel': ((139, 148, 150), 0.35, 1.0), 'alu': ((201, 205, 207), 0.3, 1.0), 'rubber': ((21, 21, 21), 0.85, 0.0),
    'plastic': ((27, 28, 29), 0.4, 0.0), 'kraft': ((194, 185, 165), 0.88, 0.0), 'grey_board': ((124, 133, 135), 0.9, 0.0),
    'pressboard': ((94, 107, 120), 0.82, 0.0), 'paper': (PAPER, 0.85, 0.0), 'white': ((241, 239, 232), 0.5, 0.0),
    'orange': (HEAT, 0.5, 0.0), 'enamel': ((233, 229, 218), 0.4, 0.0), 'enamel_side': ((207, 203, 192), 0.45, 0.0),
    'black_steel': ((46, 43, 40), 0.45, 0.8), 'plinth': ((30, 31, 32), 0.5, 0.0), 'board': ((58, 61, 62), 0.6, 0.0),
    'anod': ((185, 189, 191), 0.35, 0.8), 'led_green': ((40, 200, 110), 0.3, 0.0), 'red': (RED_INK, 0.5, 0.0),
    'film_can': ((150, 156, 158), 0.38, 1.0), 'clear_edge': ((205, 222, 226), 0.2, 0.0), 'ink': (INK, 0.5, 0.0),
    'cable_blue': ((54, 98, 150), 0.5, 0.0), 'cable_grey': ((150, 150, 146), 0.5, 0.0), 'brass': ((176, 150, 96), 0.35, 1.0),
    'kraft_dark': ((165, 140, 104), 0.85, 0.0), 'felt': ((24, 23, 22), 0.95, 0.0), 'glass_dark': ((14, 16, 18), 0.08, 0.0),
}
for _i, _n in enumerate(SWATCHES):
    _place(_n, 1664 + (_i % 6) * 64, 1600 + (_i // 6) * 64, 64, 64)

for _a, (_x1, _y1, _w1, _h1) in CELLS.items():
    assert _x1 + _w1 <= AT and _y1 + _h1 <= AT, _a
    for _b, (_x2, _y2, _w2, _h2) in CELLS.items():
        if _a < _b and _x1 < _x2 + _w2 and _x2 < _x1 + _w1 and _y1 < _y2 + _h2 and _y2 < _y1 + _h1:
            raise AssertionError(f'atlas cells overlap: {_a} {_b}')


def uv_rect(name, docs=False):
    """(u0, v0, u1, v1) in Blender UV space (v up) for an atlas or docs cell."""
    x, y, w, h = (DOC_CELLS if docs else CELLS)[name]
    return x / AT, 1 - (y + h) / AT, (x + w) / AT, 1 - y / AT


# Drawing ---------------------------------------------------------------------------------------------------

FONT = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
_CAP = {}


def font(cap_px, weight=500):
    """Inter sized by its cap height in pixels."""
    from PIL import ImageFont
    key = weight
    if key not in _CAP:
        f = ImageFont.truetype(FONT, 1000)
        f.set_variation_by_axes([32, weight])
        b = f.getbbox('H')
        _CAP[key] = (b[3] - b[1]) / 1000
    px = max(4, int(round(cap_px / _CAP[key])))
    f = ImageFont.truetype(FONT, px)
    f.set_variation_by_axes([32 if px > 60 else 14, weight])
    return f


def text(d, xy_px, s, cap_px, fill, weight=500, anchor='ls'):
    d.text(xy_px, s, font=font(cap_px, weight), fill=fill, anchor=anchor)


def width_px(s, cap_px, weight=500):
    b = font(cap_px, weight).getbbox(s)
    return b[2] - b[0]


def fit_cap(s, cap_px, max_w, weight=500):
    while width_px(s, cap_px, weight) > max_w and cap_px > 4:
        cap_px *= 0.97
    return cap_px


def fibers(img, box, n, seed, alpha=7, tone=(120, 110, 95)):
    import numpy as np
    from PIL import ImageDraw
    rnd = np.random.default_rng(seed)
    d = ImageDraw.Draw(img, 'RGBA')
    x0, y0, w, h = box
    for _ in range(n):
        x, y = x0 + rnd.uniform(0, w), y0 + rnd.uniform(0, h)
        a, L = rnd.uniform(0, math.pi), rnd.uniform(1.5, 6)
        d.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], fill=tone + (alpha,), width=1)


def grain(img, box, amp, seed, cells=60):
    import numpy as np
    from PIL import Image
    x0, y0, w, h = box
    rnd = np.random.default_rng(seed)
    a = rnd.random((max(2, cells), max(2, int(cells * w / max(h, 1))))).astype(np.float32)
    n = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
    sub = np.asarray(img.crop((x0, y0, x0 + w, y0 + h)), np.float32)
    sub = sub + (n[..., None] - 0.5) * amp * 2
    img.paste(Image.fromarray(np.clip(sub, 0, 255).astype(np.uint8)), (x0, y0))


def cross(d, cx, cy, r, w, fill):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=fill, width=w)
    d.line([(cx - r * 1.45, cy), (cx + r * 1.45, cy)], fill=fill, width=w)
    d.line([(cx, cy - r * 1.45), (cx, cy + r * 1.45)], fill=fill, width=w)


# Documents -------------------------------------------------------------------------------------------------

def draw_copy(d, ox, oy, k):
    """B12 copy, k px per mm, copy-local (x, z) -> px."""
    P = lambda x, z: (ox + (x + COPY_W / 2) * k, oy + (COPY_H / 2 - z) * k)
    text(d, P(-95, 60), 'Daftar nilai · Salinan', 6 * k, INK, 640)
    text(d, P(-95, 52), FICTION, 3.6 * k, GREY, 480)
    d.line([P(-95, 46), P(95, 46)], fill=INK, width=max(1, int(0.35 * k)))
    for name, x in COPY_COLS.items():
        text(d, P(x, 39), name, 3.4 * k, INK, 680)
    d.line([P(-95, 34), P(95, 34)], fill=INK, width=max(1, int(0.3 * k)))
    for i, (nim, nama, nilai) in enumerate(STUDENTS):
        z = COPY_ROW0 - i * COPY_PITCH
        text(d, P(COPY_COLS['No'], z), str(i + 1), 3.4 * k, INK)
        text(d, P(COPY_COLS['NIM'], z), nim, 3.4 * k, INK)
        text(d, P(COPY_COLS['Nama'], z), nama, 3.4 * k, INK)
        text(d, P(COPY_COLS['Nilai'], z), str(nilai), 3.4 * k, INK)
        d.line([P(-95, z - 4), P(95, z - 4)], fill=(190, 186, 176), width=1)
    d.line([P(-95, -38), P(95, -38)], fill=INK, width=max(1, int(0.3 * k)))
    text(d, P(-95, -60), 'Halaman 1 dari 1', 2.6 * k, GREY)


def draw_ref(d, ox, oy, k, overlay=False):
    """B13 reference (overlay=False) or the revision film print (overlay=True)."""
    P = lambda x, y: (ox + (x + REF_W / 2) * k, oy + (REF_H / 2 - y) * k)
    col = RED_INK + ((255,) if overlay else ())
    if not overlay:
        text(d, P(-64, 92), 'Daftar nilai · Acuan', 5 * k, INK, 640)
        text(d, P(-64, 85), FICTION, 3.2 * k, GREY, 480)
        for name, x in REF_COLS.items():
            text(d, P(x, 66), name, 3.4 * k, INK, 680)
        d.line([P(-66, 62), P(66, 62)], fill=INK, width=max(1, int(0.3 * k)))
        for i, (nim, nama, nilai) in enumerate(STUDENTS):
            y = REF_ROW0 - i * REF_PITCH
            for key, val in (('No', str(i + 1)), ('NIM', nim), ('Nama', nama), ('Nilai', str(nilai))):
                text(d, P(REF_COLS[key], y), val, 3.4 * k, INK)
            d.line([P(-66, y - 3.2), P(66, y - 3.2)], fill=(196, 192, 182), width=1)
        d.line([P(40.5, 64), P(40.5, REF_ROW0 - 5 * REF_PITCH - 3.2)], fill=(196, 192, 182), width=1)
    else:
        text(d, P(28, 73), 'Lapisan revisi', 3.2 * k, col, 640)
        for i, v in enumerate(REVISED):
            text(d, P(REF_COLS['Revisi'] + 2, REF_ROW0 - i * REF_PITCH), str(v), 3.4 * k, col, 620)
    for mx, my in REF_MARKS:
        cross(d, *P(mx, my), 5 * k, max(2, int(0.35 * k)), col if overlay else INK)


def draw_request(d, ox, oy, k, small=False):
    P = lambda x, y: (ox + (x + REQ_W / 2) * k, oy + (REQ_H / 2 - y) * k)
    text(d, P(-66, 30), 'Daftar nilai terbaru', 8 * k, INK, 680)
    text(d, P(-66, 20), FICTION, 3.5 * k, GREY, 480)
    d.line([P(-66, 15), P(66, 15)], fill=INK, width=max(1, int(0.3 * k)))
    for i, (nim, nama, nilai) in enumerate(STUDENTS):
        y = 8 - i * 7.2
        text(d, P(-66, y), nim, 2.6 * k, INK)
        text(d, P(-40, y), nama, 2.6 * k, INK)
        text(d, P(40, y), str(nilai), 2.6 * k, INK)
    if small:
        d.rectangle([P(36, 46), P(66, 38)], outline=GREY, width=1)


def draw_record(d, ox, oy, k):
    P = lambda x, y: (ox + (x + 105) * k, oy + (148.5 - y) * k)
    text(d, P(-90, 128), 'Rekam akademik', 9 * k, INK, 700)
    text(d, P(-90, 116), 'Daftar nilai · ' + FICTION, 5.5 * k, GREY, 520)
    d.line([P(-90, 108), P(90, 108)], fill=INK, width=2)
    for name, x in (('No', -90), ('NIM', -78), ('Nama', -40), ('Nilai', 62)):
        text(d, P(x, 98), name, 4.2 * k, INK, 680)
    for i, (nim, nama, nilai) in enumerate(STUDENTS):
        y = 86 - i * 11
        for x, s in ((-90, str(i + 1)), (-78, nim), (-40, nama), (62, str(nilai))):
            text(d, P(x, y), s, 4 * k, INK)
        d.line([P(-90, y - 4), P(90, y - 4)], fill=(196, 192, 182), width=1)


def make_docs():
    from PIL import Image, ImageDraw
    img = Image.new('RGB', (AT, AT), PAPER)
    for name, (x, y, w, h) in DOC_CELLS.items():
        grain(img, (x, y, w, h), 3.0, sum(map(ord, name)), 40)
        fibers(img, (x, y, w, h), int(w * h / 900), sum(map(ord, name)) * 7)
    d = ImageDraw.Draw(img, 'RGBA')
    x, y, w, h = DOC_CELLS['copy']; draw_copy(d, x, y, w / COPY_W)
    x, y, w, h = DOC_CELLS['ref']; draw_ref(d, x, y, w / REF_W)
    x, y, w, h = DOC_CELLS['req']; draw_request(d, x, y, w / REQ_W)
    for nm in ('req_q1', 'req_q2'):
        x, y, w, h = DOC_CELLS[nm]; draw_request(d, x, y, w / REQ_W, True)
    x, y, w, h = DOC_CELLS['record']; draw_record(d, x, y, w / 210.0)
    img.save(os.path.join(OUT, 'b1_docs.jpg'), quality=88, optimize=True)


def make_overlay():
    from PIL import Image, ImageDraw
    w, h = OVERLAY
    img = Image.new('RGBA', (w, h), (214, 226, 232, 16))
    d = ImageDraw.Draw(img, 'RGBA')
    draw_ref(d, 0, 0, w / REF_W, overlay=True)
    d.rectangle([0, 0, w - 1, h - 1], outline=(150, 175, 190, 150), width=3)
    img.save(os.path.join(OUT, 'b1_overlay.png'), optimize=True)


# Atlas -----------------------------------------------------------------------------------------------------

def make_atlas():
    import numpy as np
    from PIL import Image, ImageDraw
    img = Image.new('RGB', (AT, AT), PAPER)
    mr = np.zeros((AT, AT, 3), np.uint8)
    mr[..., 1] = int(0.85 * 255)
    d = ImageDraw.Draw(img, 'RGBA')

    def setmr(name, rough, metal=0.0):
        x, y, w, h = CELLS[name]
        mr[y:y + h, x:x + w, 1] = int(rough * 255)
        mr[y:y + h, x:x + w, 2] = int(metal * 255)

    def fill(name, rgb, rough, metal=0.0):
        x, y, w, h = CELLS[name]
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=rgb)
        setmr(name, rough, metal)

    for name, (rgb, r, m) in SWATCHES.items():
        fill(name, rgb, r, m)
    for name in ('paint_rack', 'paint_dark', 'lino', 'kraft', 'grey_board', 'pressboard', 'plinth', 'board', 'black_steel'):
        grain(img, CELLS[name], 4, len(name) * 7, 12)
    d = ImageDraw.Draw(img, 'RGBA')
    for name in ('steel', 'alu', 'anod', 'film_can'):   # brushed lines along u
        x, y, w, h = CELLS[name]
        for j in range(0, h, 2):
            d.line([(x, y + j), (x + w, y + j)], fill=(255, 255, 255, 10 + (j * 37) % 14), width=1)

    # Shelf labels: paper inserts in clear holders, text cap 26 mm on a 900 x 46 mm insert.
    for i, s in enumerate(SHELF_TEXT):
        x, y, w, h = CELLS[f'shelf{i}']
        k = w / 900.0
        fill(f'shelf{i}', PAPER, 0.6)
        d.rectangle([x, y, x + w - 1, y + h - 1], outline=(150, 160, 162), width=2)
        cap = fit_cap(s, 26 * k, w - 24 * k, 560)
        text(d, (x + 12 * k, y + h / 2), s, cap, INK, 560, 'lm')

    # Life-cycle strip on the tray front, 660 x 34 mm, and the small storage card.
    x, y, w, h = CELLS['life']
    k = w / 660.0
    fill('life', PAPER, 0.6)
    d.rectangle([x, y, x + w - 1, y + h - 1], outline=(150, 160, 162), width=2)
    text(d, (x + w / 2, y + h / 2), LIFE_TEXT, fit_cap(LIFE_TEXT, 11 * k, w - 20 * k, 560), INK, 560, 'mm')
    x, y, w, h = CELLS['stored_card']
    fill('stored_card', PAPER, 0.6)
    k = w / 170.0
    text(d, (x + w / 2, y + h / 2), 'Stored: Hardcopy · Drawer', fit_cap('Stored: Hardcopy · Drawer', 8 * k, w - 10 * k, 560), INK, 560, 'mm')

    # Station plates: brushed steel, engraved dark text, cap 14 mm on 230 x 34 mm.
    for key, s in (('C', 'C · Kerahasiaan'), ('I', 'I · Integritas'), ('A', 'A · Ketersediaan')):
        name = 'plate_' + key
        x, y, w, h = CELLS[name]
        k = w / 230.0
        fill(name, (176, 182, 184), 0.32, 1.0)
        for j in range(0, h, 2):
            d.line([(x, y + j), (x + w, y + j)], fill=(255, 255, 255, 12 + (j * 29) % 12), width=1)
        d.rectangle([x + 2, y + 2, x + w - 3, y + h - 3], outline=(120, 126, 128), width=2)
        text(d, (x + 14 * k, y + h / 2), s, 14 * k, (28, 30, 31), 640, 'lm')
        mx0 = x + 14 * k + width_px(s, 14 * k, 640)
        mr[y + 6:y + h - 6, x + int(10 * k):int(mx0 + 6), 2] = 90   # engraved letters: less metallic
    # Role sticker on the smoked pane: white on black, 84 x 10.5 mm, cap 5 mm.
    x, y, w, h = CELLS['role']
    k = w / 84.0
    fill('role', (18, 19, 20), 0.5)
    text(d, (x + w / 2, y + h / 2), 'pihak yang tidak berhak', 5 * k, (240, 238, 230), 600, 'mm')

    # Small plates and labels.
    for name, s, mm_w, cap in (('antrean', 'ANTREAN', 60.0, 6.0), ('baki', 'BAKI KELUAR', 80.0, 6.0), ('folder_tab', 'Rekam akademik', 70.0, 6.0)):
        x, y, w, h = CELLS[name]
        k = w / mm_w
        fill(name, PAPER, 0.6)
        d.rectangle([x, y, x + w - 1, y + h - 1], outline=(150, 160, 162), width=2)
        text(d, (x + w / 2, y + h / 2), s, fit_cap(s, cap * k, w - 8 * k, 640), INK, 640, 'mm')

    # Reader dial, 54 mm: twelve ticks, the service-time mark at three o'clock.
    x, y, w, h = CELLS['dial']
    fill('dial', PAPER, 0.5)
    cx, cy, R = x + w / 2, y + h / 2, w / 2
    d.ellipse([cx - R + 2, cy - R + 2, cx + R - 2, cy + R - 2], outline=(60, 60, 58), width=4)
    d.pieslice([cx - R * 0.86, cy - R * 0.86, cx + R * 0.86, cy + R * 0.86], -8, 8, fill=RED_INK)
    d.ellipse([cx - R * 0.7, cy - R * 0.7, cx + R * 0.7, cy + R * 0.7], fill=PAPER)
    for i in range(12):
        a = math.radians(90 - i * 30)
        r0 = R * (0.7 if i % 3 == 0 else 0.78)
        d.line([(cx + r0 * math.cos(a), cy - r0 * math.sin(a)), (cx + R * 0.88 * math.cos(a), cy - R * 0.88 * math.sin(a))], fill=INK, width=5 if i % 3 == 0 else 3)
    d.ellipse([cx - 14, cy - 14, cx + 14, cy + 14], fill=(40, 40, 40))
    # Hood front: dark paint, "WAKTU LAYANAN" right of the dial (124 x 70 mm face).
    x, y, w, h = CELLS['hood_front']
    k = w / 124.0
    fill('hood_front', SWATCHES['paint_dark'][0], 0.45, 0.3)
    grain(img, CELLS['hood_front'], 3, 77, 12)
    d = ImageDraw.Draw(img, 'RGBA')
    P = lambda u, v: (x + (u + 62) * k, y + (35 - v) * k)
    text(d, P(2, 6), 'WAKTU', 5 * k, (236, 232, 222), 640)
    text(d, P(2, -4), 'LAYANAN', 5 * k, (236, 232, 222), 640)
    d.line([P(2, -9), P(54, -9)], fill=RED_INK, width=int(1.2 * k))
    d.ellipse([P(44, 26), P(48, 22)], fill=(70, 72, 72))          # status lamp, off
    text(d, P(2, 24), 'PEMBACA ARSIP', 2.8 * k, (170, 168, 160), 560)

    # PDCA wheel art.
    draw_wheel(d, img, setmr)
    d = ImageDraw.Draw(img, 'RGBA')
    for i, lines in enumerate(TABS):
        name = f'tab{i}'
        x, y, w, h = CELLS[name]
        k = w / 130.0
        fill(name, (244, 242, 236), 0.5)
        d.rounded_rectangle([x + 1, y + 1, x + w - 2, y + h - 2], radius=int(3 * k), outline=(160, 156, 148), width=2)
        cap = 5.5 * k
        for j, s in enumerate(lines):
            cap = min(cap, fit_cap(s, 5.5 * k, 118 * k, 560))
        y0 = y + h / 2 - (len(lines) - 1) * cap * 0.85
        for j, s in enumerate(lines):
            text(d, (x + 5 * k, y0 + j * cap * 1.7), s, cap, INK, 560 if j or len(lines) == 1 else 620, 'lm')

    # Archive boxes: kraft front with a white spine label.
    for i in range(8):
        name = f'box{i}'
        x, y, w, h = CELLS[name]
        k = w / 100.0
        fill(name, SWATCHES['kraft'][0], 0.88)
        grain(img, CELLS[name], 5, 300 + i, 10)
        d = ImageDraw.Draw(img, 'RGBA')
        d.rectangle([x + 14 * k, y + 22 * k, x + 86 * k, y + 120 * k], fill=(240, 237, 228))
        text(d, (x + 50 * k, y + 50 * k), 'ARSIP', 11 * k, INK, 680, 'mm')
        text(d, (x + 50 * k, y + 90 * k), f'{i + 1:02d}', 22 * k, INK, 700, 'mm')
        d.ellipse([x + 38 * k, y + 196 * k, x + 62 * k, y + 214 * k], fill=(90, 80, 66))   # finger hole
    # NAS front, switch, phone, tablet, film label, cassette, envelope, laptop lid, recorder, HDD.
    x, y, w, h = CELLS['nas_front']; fill('nas_front', (27, 28, 29), 0.4)
    for j in range(2):
        bx = x + 18 + j * 112
        d.rectangle([bx, y + 40, bx + 102, y + 290], fill=(36, 37, 39), outline=(60, 62, 64), width=2)
        for t in range(14):
            d.line([(bx + 14, y + 70 + t * 14), (bx + 88, y + 70 + t * 14)], fill=(18, 18, 19), width=4)
        d.ellipse([bx + 45, y + 300, bx + 57, y + 312], fill=(40, 200, 110))
    x, y, w, h = CELLS['switch_front']; fill('switch_front', (27, 28, 29), 0.4)
    for j in range(8):
        px0 = x + 150 + j * 42
        d.rectangle([px0, y + 18, px0 + 32, y + 46], fill=(8, 8, 9), outline=(70, 72, 74), width=2)
        d.rectangle([px0 + 4, y + 10, px0 + 10, y + 14], fill=(40, 200, 110) if j < 3 else (70, 72, 74))
    x, y, w, h = CELLS['phone_top']; fill('phone_top', (34, 35, 36), 0.45)
    for r in range(4):
        for c in range(3):
            kx, ky = x + 120 + c * 38, y + 80 + r * 36
            d.rounded_rectangle([kx, ky, kx + 30, ky + 26], radius=5, fill=(70, 72, 74))
    d.rectangle([x + 20, y + 30, x + 100, y + 70], fill=(60, 74, 70))
    x, y, w, h = CELLS['tablet_screen']; fill('tablet_screen', (12, 14, 16), 0.1)
    for j in range(40):
        d.line([(x + j * 9, y), (x + j * 9 - 60, y + h)], fill=(255, 255, 255, 3), width=6)
    x, y, w, h = CELLS['film_lab']; fill('film_lab', SWATCHES['film_can'][0], 0.38, 1.0)
    d.ellipse([x + 8, y + 8, x + w - 8, y + h - 8], outline=(110, 116, 118), width=6)
    d.rectangle([x + 70, y + 100, x + 186, y + 156], fill=(236, 232, 222))
    text(d, (x + 128, y + 128), 'FILM', 22, INK, 680, 'mm')
    setmr('film_lab', 0.38, 1.0)
    x, y, w, h = CELLS['cassette']; fill('cassette', (30, 31, 32), 0.45)
    d.rectangle([x + 20, y + 20, x + 236, y + 70], fill=(236, 232, 222))
    d.rectangle([x + 70, y + 80, x + 186, y + 116], fill=(14, 14, 15))
    x, y, w, h = CELLS['envelope']; fill('envelope', SWATCHES['kraft_dark'][0], 0.85)
    grain(img, CELLS['envelope'], 5, 91, 10)
    d = ImageDraw.Draw(img, 'RGBA')
    for j in range(3):
        d.line([(x + 60, y + 150 + j * 18), (x + 160, y + 150 + j * 18)], fill=(90, 74, 50, 140), width=4)
    d.rectangle([x + 140, y + 20, x + 176, y + 60], outline=(120, 90, 60), width=3)
    x, y, w, h = CELLS['laptop_lid']; fill('laptop_lid', (90, 94, 96), 0.35, 0.8)
    x, y, w, h = CELLS['recorder']; fill('recorder', (40, 41, 42), 0.45)
    d.rectangle([x + 24, y + 30, x + 104, y + 90], fill=(70, 84, 80))
    for r in range(3):
        d.ellipse([x + 30 + r * 26, y + 130, x + 50 + r * 26, y + 150], fill=(80, 82, 84))
    d.ellipse([x + 56, y + 180, x + 72, y + 196], fill=(200, 40, 30))
    for j in range(5):
        d.line([(x + 30, y + 220 + j * 6), (x + 98, y + 220 + j * 6)], fill=(20, 20, 20), width=2)
    x, y, w, h = CELLS['speaker_top']; fill('speaker_top', (30, 31, 32), 0.45)
    cx, cy = x + w / 2, y + h / 2
    for r in range(12, 120, 10):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(20, 20, 21), width=2)
    d.ellipse([cx - 22, cy - 22, cx + 22, cy + 22], fill=(60, 62, 64))
    d.ellipse([cx - 6, cy - 90, cx + 6, cy - 78], fill=(40, 200, 110))
    x, y, w, h = CELLS['hdd']; fill('hdd', (34, 36, 38), 0.4)
    d.ellipse([x + 58, y + 160, x + 70, y + 172], fill=(40, 150, 220))
    # Slotted angle face: light grey paint, keyhole slots 8 x 25 mm every 50 mm on a 40 x 300 mm face.
    x, y, w, h = CELLS['angle']
    fill('angle', SWATCHES['paint_rack'][0], 0.55)
    grain(img, CELLS['angle'], 3, 21, 8)
    d = ImageDraw.Draw(img, 'RGBA')
    k = w / 40.0
    for j in range(6):
        sy = y + (25 + j * 50) * k
        d.rounded_rectangle([x + 16 * k, sy - 12.5 * k, x + 24 * k, sy + 12.5 * k], radius=int(4 * k), fill=(26, 26, 26))
        d.ellipse([x + 14.5 * k, sy - 15 * k, x + 25.5 * k, sy - 4 * k], fill=(26, 26, 26))
    # Tray side: the middle slide member with its bearing balls.
    x, y, w, h = CELLS['tray_side']
    fill('tray_side', SWATCHES['steel'][0], 0.35, 1.0)
    for j in range(10):
        d.ellipse([x + 8 + j * 18, y + 38, x + 20 + j * 18, y + 50], fill=(70, 74, 76))

    Image.fromarray(mr).resize((512, 512), Image.NEAREST).save(os.path.join(OUT, 'b1_atlas_mr.png'), optimize=True)
    img.save(os.path.join(OUT, 'b1_atlas.jpg'), quality=88, optimize=True)


def seg_quadrant(i):
    """(a0, a1) in degrees, counter-clockwise from +x: PLAN upper-left, DO upper-right, CHECK lower-right, ACT lower-left."""
    return [(90, 180), (0, 90), (270, 360), (180, 270)][i]


def in_segment(x, z, i):
    r = math.hypot(x, z)
    if r < SEG_R0 or r > SEG_R1:
        return False
    sx = [-1, 1, 1, -1][i]
    sz = [1, 1, -1, -1][i]
    return x * sx > SEG_GAP / 2 and z * sz > SEG_GAP / 2


def draw_wheel(d, img, setmr):
    from PIL import ImageDraw
    x, y, w, h = CELLS['wheel']
    k = w / (2 * WHEEL_R)
    P = lambda u, v: (x + (u + WHEEL_R) * k, y + (WHEEL_R - v) * k)
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=(46, 43, 40))
    setmr('wheel', 0.42, 0.0)
    # Base disc and segments.
    d.ellipse([*P(-WHEEL_R, WHEEL_R), *P(WHEEL_R, -WHEEL_R)], fill=(46, 43, 40))
    import numpy as np
    from PIL import Image
    yy, xx = np.mgrid[0:h, 0:w]
    u = (xx + 0.5) / k - WHEEL_R
    v = WHEEL_R - (yy + 0.5) / k
    r = np.hypot(u, v)
    seg = (r >= SEG_R0) & (r <= SEG_R1) & (np.abs(u) > SEG_GAP / 2) & (np.abs(v) > SEG_GAP / 2)
    base = np.asarray(img.crop((x, y, x + w, y + h))).copy()
    base[seg] = (233, 229, 218)
    base[(r <= HUB_R)] = (40, 38, 36)
    img.paste(Image.fromarray(base), (x, y))
    d = ImageDraw.Draw(img, 'RGBA')
    # Inner rim line on each segment, 4 mm in from the edge.
    for rr in (SEG_R0 + 4, SEG_R1 - 4):
        d.ellipse([*P(-rr, rr), *P(rr, -rr)], outline=(170, 165, 152), width=2)
    d.rectangle([*P(-SEG_GAP / 2 - 2, WHEEL_R), *P(SEG_GAP / 2 + 2, -WHEEL_R)], fill=(46, 43, 40))
    d.rectangle([*P(-WHEEL_R, SEG_GAP / 2 + 2), *P(WHEEL_R, -SEG_GAP / 2 - 2)], fill=(46, 43, 40))
    d.ellipse([*P(-HUB_R, HUB_R), *P(HUB_R, -HUB_R)], fill=(40, 38, 36))
    # Stage names and clauses.
    txt = [((-100, 112), (-134, [88, 76, 64, 52])), ((50, 112), (40, [88])), ((60, -40), (50, [-62])), ((-110, -40), (-130, [-62]))]
    for i, (stage, clauses) in enumerate(STAGES):
        (sx, sy), (cx0, ys) = txt[i]
        text(d, P(sx, sy), stage, 16 * k, INK, 760)
        for s, yv in zip(clauses, ys):
            text(d, P(cx0, yv), s, 6 * k, INK, 560)
    # Sequence arrows near the outer rim, clockwise; the Act -> Plan feedback arrow in the accent colour.
    for i, ang in enumerate((90, 0, 270, 180)):
        col = HEAT if ang == 180 else (110, 106, 98)
        rr = SEG_R1 - 13
        a0, a1 = math.radians(ang + 14), math.radians(ang - 14)
        pts = [P(rr * math.cos(a0 + (a1 - a0) * t / 16), rr * math.sin(a0 + (a1 - a0) * t / 16)) for t in range(17)]
        d.line(pts, fill=col, width=int(2.2 * k))
        tip = P(rr * math.cos(a1), rr * math.sin(a1))
        tang = (math.sin(a1), -math.cos(a1))          # clockwise direction at a1 (wheel space)
        nrm = (math.cos(a1), math.sin(a1))
        back = lambda s, o: P(rr * math.cos(a1) - tang[0] * s + nrm[0] * o, rr * math.sin(a1) - tang[1] * s + nrm[1] * o)
        d.polygon([tip, back(9, 4.5), back(9, -4.5)], fill=col)
    text(d, P(0, 6), 'PDCA', 12 * k, (236, 232, 222), 720, 'mm')
    d.arc([*P(-30, 30), *P(30, -30)], 200, 520, fill=(150, 146, 138), width=int(1.5 * k))


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    make_docs()
    make_overlay()
    make_atlas()
    print('textures written to', OUT)
