"""Room B5 textures (system python3, Pillow). Writes only b5_* files into studio/tex/.

The layout constants above main() are plain Python so studio/rooms/b5.py can import them inside Blender
(camera targets, key and cell positions) without Pillow. Every printed string comes from data/ucd.json paket 1,
js/data/tour.js or the 11_Onsite Audit slides; generic marks ("DITERIMA AUDITOR", "Format kosong, fiktif") are
labelled as such.

b5_hr.jpg       2048 x 2048  AC-03 sheet top (210 x 150 mm at 9.75 px/mm), folder board cells, label, tab
b5_policy.jpg   2048 x 2048  AC-01 sheet top (210 x 160 mm at 7.31 px/mm), blank form, tray card, divider cells
b5_strips.jpg   2048 x 2048  three strips as six half rows (220 x 35 mm at 9.31 px/mm), boundary label
b5_screen.jpg   2048 x 1280  AC-02 User Account List as shown on the terminal (286 x 179 mm)
b5_misc.jpg     2048 x 1024  key legends (290 x 108 mm), touch pad
b5_glare.png    256 x 512    soft reflection band with alpha
b5_fibre_n.jpg  512 x 512    tileable paper and board fibre normal map
b5_weave_n.png  128 x 128    tileable textile weave normal map for the strap
Run: python3 studio/tex_b5.py
"""
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'tex')

# Atlas cells: (x, y, w, h) in pixels, y down. -------------------------------------------------------
SIZE = {'hr': (2048, 2048), 'pol': (2048, 2048), 'str': (2048, 2048), 'misc': (2048, 1024), 'screen': (2048, 1280)}
CELLS = {
    'hr': {'ac03_top': (0, 0, 2048, 1463), 'ac03_low': (0, 1472, 256, 256), 'cover_out': (264, 1472, 384, 512),
           'cover_in': (656, 1472, 384, 512), 'label': (1048, 1472, 550, 230), 'tab': (1048, 1712, 420, 140),
           'edge': (1606, 1472, 64, 64), 'white': (1678, 1472, 32, 32), 'dark': (1718, 1472, 32, 32)},
    'pol': {'ac01_top': (0, 0, 1536, 1170), 'form': (0, 1180, 609, 862), 'card': (620, 1180, 800, 440),
            'lid': (1430, 1180, 300, 410), 'ac01_low': (1740, 1180, 256, 256), 'lidlabel': (620, 1630, 800, 80),
            'pocket': (1430, 1600, 32, 32), 'lidedge': (1470, 1600, 32, 32)},
    'str': {**{f's{k}_{h}': (0, 326 * (2 * k + h), 2048, 326) for k in range(3) for h in range(2)},
            'blabel': (0, 1960, 1117, 80), 'swhite': (1130, 1960, 64, 64)},
    'misc': {'keys': (0, 0, 2048, 763), 'touch': (0, 772, 256, 160), 'deck': (264, 772, 32, 32)},
    'screen': {'screen': (0, 0, 2048, 1280)},
}


def uv_rect(atlas, cell):
    """(u0, v0, u1, v1) in glTF/Blender UV space (v up) for an atlas cell."""
    x, y, w, h = CELLS[atlas][cell]
    W, H = SIZE[atlas]
    return x / W, 1 - (y + h) / H, (x + w) / W, 1 - y / H


# Documents (mm from the top-left corner of the printed face) -----------------------------------------
A4 = (210.0, 297.0)
AC03_TOP = 150.0          # height of the high-density band on the AC-03 sheet
AC03_COLS = [16.0, 48.0, 92.0, 156.0, 194.0]
AC03_HEAD = ['Employee ID', 'Unit', 'Tanggal efektif berhenti', 'Status']
AC03_ROWS = [['EMP-014', 'Fakultas A', '21 September 2026', 'Selesai'],
             ['EMP-022', 'Biro Akademik', '14 September 2026', 'Selesai'],
             ['EMP-031', 'Biro Keuangan', '26 Agustus 2026', 'Selesai']]
AC03_TABLE_TOP, AC03_HEAD_H, AC03_ROW_H = 60.0, 11.0, 13.0


def ac03_row_centre(k):
    return AC03_TABLE_TOP + AC03_HEAD_H + AC03_ROW_H * (k + 0.5)


AC01_TOP = 160.0
AC01_CLAUSES = [['1) Akun dibuat berdasarkan permintaan resmi.'],
                ['2) Hak akses mengikuti kebutuhan pekerjaan.'],
                ['3) Akun pegawai berhenti dinonaktifkan maksimal 1×24 jam setelah', 'tanggal efektif berhenti.'],
                ['4) Hak akses ditinjau setiap enam bulan.'],
                ['5) Akun administrator harus disetujui Kepala TI dan pemilik sistem.']]
AC01_CAP, AC01_LINE, AC01_GAP, AC01_FIRST = 3.3, 6.6, 2.8, 67.0


def ac01_baselines():
    """[(clause, line, text, baseline_y)]"""
    out, y = [], AC01_FIRST
    for c, lines in enumerate(AC01_CLAUSES):
        for i, t in enumerate(lines):
            out.append((c, i, t, y))
            y += AC01_LINE
        y += AC01_GAP
    return out


def ac01_clause_centre(c):
    ys = [b for cc, _, _, b in ac01_baselines() if cc == c]
    return (min(ys) + max(ys)) / 2 - AC01_CAP / 2


CARD = (200.0, 110.0)
FORM_FIELDS = ['Employee ID', 'User ID', 'Unit', 'Tanggal efektif berhenti']
FORM_BOXES = ['Permintaan', 'Persetujuan', 'Pelaksanaan']

# Terminal screen (mm from the top-left of the 286 x 179 mm display) ----------------------------------
SCREEN = (286.0, 179.0)
SCR_HEAD = ['User ID', 'Unit', 'Jenis akun', 'Status daftar', 'Catatan']
SCR_ROWS = [['Dosen-014', 'Fakultas A', 'Dosen', 'Active', 'Ditandai untuk pemeriksaan'],
            ['Staf-022', 'Biro Akademik', 'Staf', 'Active', 'Ditandai untuk pemeriksaan'],
            ['Staf-031', 'Biro Keuangan', 'Staf', 'Active', 'Ditandai untuk pemeriksaan'],
            ['Admin-001', 'Unit TI', 'Administrator', 'Active', 'Persetujuan tercatat'],
            ['Admin-002', 'Unit TI', 'Administrator', 'Active', 'Persetujuan tercatat']]
SCR_COLS = [10.0, 52.0, 100.0, 146.0, 192.0, 276.0]
SCR_TABLE_TOP, SCR_HEAD_H, SCR_ROW_H = 46.0, 12.0, 17.0


def scr_row_centre(k):
    return SCR_TABLE_TOP + SCR_HEAD_H + SCR_ROW_H * (k + 0.5)


# Keyboard (mm; kx from the left edge, ky from the back edge of the 290 x 108 mm key field) -----------
KEY_FIELD = (290.0, 108.0)
KEY_GAP = 2.4


def keys():
    """List of (kx0, ky0, w, h, label)."""
    pitch = KEY_FIELD[0] / 15.0
    out = []
    fn = ['Esc'] + [f'F{i}' for i in range(1, 13)] + ['Del']
    fp = KEY_FIELD[0] / len(fn)
    for i, lab in enumerate(fn):
        out.append((i * fp + KEY_GAP / 2, 1.0, fp - KEY_GAP, 10.0, lab))
    rows = [
        [('`', 1)] + [(c, 1) for c in '1234567890-='] + [('Backspace', 2)],
        [('Tab', 1.5)] + [(c, 1) for c in 'QWERTYUIOP[]'] + [('\\', 1.5)],
        [('Caps', 1.75)] + [(c, 1) for c in "ASDFGHJKL;'"] + [('Enter', 2.25)],
        [('Shift', 2.25)] + [(c, 1) for c in 'ZXCVBNM,./'] + [('Shift', 2.75)],
        [('Ctrl', 1.25), ('Fn', 1), ('Alt', 1.25), ('', 6.25), ('Alt', 1.25), ('Ctrl', 1), ('←', 1), ('↑↓', 1), ('→', 1)],
    ]
    for r, row in enumerate(rows):
        ky0 = 13.0 + r * 19.0
        x = 0.0
        for lab, u in row:
            w = u * pitch
            if lab == '↑↓':
                out.append((x + KEY_GAP / 2, ky0, w - KEY_GAP, 7.9, '↑'))
                out.append((x + KEY_GAP / 2, ky0 + 8.7, w - KEY_GAP, 7.9, '↓'))
            else:
                out.append((x + KEY_GAP / 2, ky0, w - KEY_GAP, 16.6, lab))
            x += w
    return out


TOUCH = (110.0, 68.0)

# Strips (mm; sx from the left end, sy from the back edge of a 440 x 35 mm strip) ---------------------
STRIP = (440.0, 35.0)
STRIP_HEAD, STRIP_CELL, STRIP_VALUES = 92.0, 116.0, 92.0
STRIP_NAMES = ['Identitas', 'Waktu', 'Status']
STRIP_DATA = [  # per strip: (tag top, values top, tag bottom, values bottom, small extra per record)
    ('AC-03 Employee ID', ['EMP-014', 'EMP-022', 'EMP-031'], 'AC-02 User ID', ['Dosen-014', 'Staf-022', 'Staf-031'],
     ['Fakultas A', 'Biro Akademik', 'Biro Keuangan']),
    ('AC-03 Tanggal efektif berhenti', ['21 September 2026', '14 September 2026', '26 Agustus 2026'],
     'AC-02 Versi/tanggal', ['1 Oktober 2026'] * 3, None),
    ('AC-03 Status', ['Selesai'] * 3, 'AC-02 Status daftar', ['Active'] * 3, None),
]
BOUNDARY_LABEL = 'Ditandai untuk pemeriksaan · AC-02'
BLABEL = (120.0, 8.6)


# Drawing --------------------------------------------------------------------------------------------------

def main():
    import random
    import numpy as np
    from PIL import Image, ImageDraw, ImageFilter
    from textures_card import Sheet, fibers, font

    INK = (28, 28, 30)
    PAPER = (243, 241, 234)
    GREY = (92, 90, 85)
    STAMP = (43, 74, 155)
    HEAT = (255, 86, 56)
    BOARD = (94, 107, 120)
    os.makedirs(OUT, exist_ok=True)

    def atlas(name, bg):
        return Image.new('RGB', SIZE[name], bg)

    def put(img, name, cell, sheet_or_img):
        x, y, w, h = CELLS[name][cell]
        im = sheet_or_img.img if hasattr(sheet_or_img, 'img') else sheet_or_img
        img.paste(im.resize((w, h), Image.LANCZOS), (x, y))

    def flat(img, name, cell, rgb, noise=0.0, seed=1):
        x, y, w, h = CELLS[name][cell]
        a = np.ones((h, w, 3), np.float32) * np.array(rgb, np.float32)
        if noise:
            a *= 1 + np.random.default_rng(seed).normal(0, noise, (h, w, 1))
        img.paste(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), (x, y))

    def width(cap, s, weight=400):
        return font(cap / 0.727 * 10, weight).getlength(s) / 10

    def board_cell(w_mm, h_mm, px, base, seed, rim=True, creases=(), strap=None):
        s = Sheet(w_mm, h_mm, px, base)
        rnd = np.random.default_rng(seed)
        a = np.asarray(s.img).astype(np.float32)
        a *= 1 + rnd.normal(0, 0.025, a.shape[:2] + (1,))
        blot = Image.fromarray((rnd.random((24, 18)) * 255).astype(np.uint8)).resize(s.img.size, Image.BICUBIC)
        a *= 0.97 + 0.06 * (np.asarray(blot)[..., None] / 255.0)
        s.img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        s.d = ImageDraw.Draw(s.img, 'RGBA')
        fibers(s, 1800, seed, tone=(210, 220, 230), alpha=10)
        if rim:   # worn, lighter edge 1 to 2 mm wide
            for i, al in ((0.0, 40), (0.6, 26), (1.2, 14)):
                s.d.rectangle([*s.p(i, i), *s.p(w_mm - i, h_mm - i)], outline=(255, 255, 255, al), width=max(1, int(0.6 * s.k)))
        for cx in creases:
            s.rect(cx - 0.35, 0, cx + 0.35, h_mm, (40, 48, 56, 90))
            s.rect(cx + 0.35, 0, cx + 0.8, h_mm, (255, 255, 255, 25))
        if strap is not None:   # light pressure mark under the strap
            s.rect(strap - 4.5, 0, strap + 4.5, h_mm, (20, 26, 32, 22))
        return s

    # b5_hr.jpg ----------------------------------------------------------------------------------------
    hr = atlas('hr', PAPER)
    s = Sheet(A4[0], AC03_TOP, 2048, PAPER)
    fibers(s, 5200, 51, alpha=7)
    s.line([(6.0, 13.0), (13.0, 6.0)], (120, 124, 128), 0.55)          # staple crown and its shadow
    s.line([(6.4, 13.6), (13.6, 6.4)], (60, 60, 60, 90), 0.3)
    s.text(16, 14, 'Universitas Cendekia Digital (UCD), fiktif', 2.6, INK, 600)
    s.text(194, 14, 'Unit SDM', 2.6, INK, 600, anchor='rs')
    s.rect(16, 16.6, 194, 16.85, INK)
    s.text(16, 29, 'AC-03 HR Termination Summary', 5.6, INK, 700)
    for i, (k, v) in enumerate((('Pemilik dokumen:', 'Unit SDM'), ('Versi/tanggal:', '1.0 / 1 Oktober 2026'), ('Status:', 'Salinan simulasi'))):
        s.text(16, 38 + 5 * i, k, 2.5, GREY, 500)
        s.text(50, 38 + 5 * i, v, 2.5, INK, 560)
    x0, x1 = AC03_COLS[0], AC03_COLS[-1]
    top = AC03_TABLE_TOP
    s.rect(x0, top, x1, top + AC03_HEAD_H, (232, 229, 220))
    for c, lab in enumerate(AC03_HEAD):
        s.text(AC03_COLS[c] + 2, top + 7.3, lab, 2.7, INK, 650)
        assert width(2.7, lab, 650) < AC03_COLS[c + 1] - AC03_COLS[c] - 3, lab
    for k, row in enumerate(AC03_ROWS):
        yb = ac03_row_centre(k) + 1.8
        for c, val in enumerate(row):
            s.text(AC03_COLS[c] + 2, yb, val, 3.6, INK, 520)
            assert width(3.6, val, 520) < AC03_COLS[c + 1] - AC03_COLS[c] - 3, val
    yend = top + AC03_HEAD_H + 3 * AC03_ROW_H
    for y in [top, yend]:
        s.rect(x0, y - 0.17, x1, y + 0.17, INK)
    s.rect(x0, top + AC03_HEAD_H - 0.12, x1, top + AC03_HEAD_H + 0.12, INK)
    for k in range(1, 3):
        y = top + AC03_HEAD_H + AC03_ROW_H * k
        s.rect(x0, y - 0.08, x1, y + 0.08, (120, 118, 112))
    for c in AC03_COLS:
        s.rect(c - 0.08, top, c + 0.08, yend, (120, 118, 112))
    # Generic blue initial beside EMP-014: a looped stroke with no letters.
    pts = [(197.0 + 9.0 * t + 1.2 * math.sin(t * 19), ac03_row_centre(0) + 2.0 - 4.2 * t + 1.8 * math.sin(t * 13 + 0.6)) for t in np.linspace(0, 1, 160)]
    s.line(pts, STAMP + (215,), 0.32)
    # Receipt stamp, top right, uneven ink.
    st = Image.new('L', s.img.size, 0)
    sd = ImageDraw.Draw(st)
    k = s.k
    bx0, by0, bx1, by1 = 147 * k, 21.5 * k, 193 * k, 41 * k
    sd.rectangle([bx0, by0, bx1, by1], outline=255, width=int(0.55 * k))
    sd.rectangle([bx0 + 1.2 * k, by0 + 1.2 * k, bx1 - 1.2 * k, by1 - 1.2 * k], outline=255, width=int(0.25 * k))
    f = font(4.0 / 0.727 * k, 760)
    sd.text(((bx0 + bx1) / 2, by0 + 8.6 * k), 'DITERIMA', font=f, fill=255, anchor='ms')
    sd.text(((bx0 + bx1) / 2, by0 + 15.6 * k), 'AUDITOR', font=f, fill=255, anchor='ms')
    st = st.rotate(4, resample=Image.BICUBIC, center=((bx0 + bx1) / 2, (by0 + by1) / 2))
    dens = np.asarray(st).astype(np.float32) / 255
    rnd = np.random.default_rng(5)
    mott = np.asarray(Image.fromarray((rnd.random((60, 90)) * 255).astype(np.uint8)).resize(s.img.size, Image.BICUBIC)).astype(np.float32) / 255
    dens *= 0.70 + 0.20 * mott
    dens *= rnd.random(dens.shape) > 0.06
    a = np.asarray(s.img).astype(np.float32)
    a = a * (1 - dens[..., None]) + np.array(STAMP, np.float32) * dens[..., None]
    s.img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    put(hr, 'hr', 'ac03_top', s)
    low = Sheet(60, 60, 256, PAPER)
    fibers(low, 500, 52, alpha=7)
    put(hr, 'hr', 'ac03_low', low)
    put(hr, 'hr', 'cover_out', board_cell(240, 320, 384, BOARD, 7, creases=(4.0, 8.0), strap=233.0))
    put(hr, 'hr', 'cover_in', board_cell(240, 320, 384, (102, 115, 127), 9, rim=False))
    lab = Sheet(110, 46, 550, (245, 244, 239))
    s2 = lab
    s2.d.rectangle([*s2.p(1.2, 1.2), *s2.p(108.8, 44.8)], outline=INK + (200,), width=max(1, int(0.3 * s2.k)))
    s2.text(7, 17, 'Unit SDM', 6.0, INK, 720)
    s2.text(7, 28.5, 'AC-03 HR Termination Summary', 3.4, INK, 560)
    s2.text(7, 38.5, 'Salinan simulasi', 2.6, GREY, 520)
    put(hr, 'hr', 'label', s2)
    tab = Sheet(42, 14, 420, (233, 223, 196))
    tab.text(3, 4.0, 'Unit SDM · AC-03', 2.3, INK, 650)
    tab.text(3, 7.9, '1 Oktober 2026', 2.3, INK, 560)
    tab.rect(0, 9.0, 42, 14, (222, 211, 182))   # part hidden under the cover
    put(hr, 'hr', 'tab', tab)
    flat(hr, 'hr', 'edge', (138, 148, 156), 0.03)
    flat(hr, 'hr', 'white', (246, 246, 242))
    flat(hr, 'hr', 'dark', (30, 30, 30))
    hr.save(os.path.join(OUT, 'b5_hr.jpg'), quality=88, subsampling=0)
    print('wrote b5_hr.jpg')

    # b5_policy.jpg ------------------------------------------------------------------------------------
    pol = atlas('pol', PAPER)
    s = Sheet(A4[0], AC01_TOP, 1536, PAPER)
    fibers(s, 5000, 61, alpha=7)
    s.text(16, 14, 'Universitas Cendekia Digital (UCD), fiktif', 2.6, INK, 600)
    s.text(194, 14, 'Kepala Unit TI', 2.6, INK, 600, anchor='rs')
    s.rect(16, 16.6, 194, 16.85, INK)
    s.text(16, 30, 'AC-01 Access Control Policy', 5.6, INK, 700)
    for i, (k, v) in enumerate((('Pemilik dokumen:', 'Kepala Unit TI'), ('Versi/tanggal:', '1.0 / 1 Oktober 2026'), ('Status:', 'Salinan simulasi'))):
        s.text(16, 39.5 + 5 * i, k, 2.5, GREY, 500)
        s.text(50, 39.5 + 5 * i, v, 2.5, INK, 560)
    s.rect(16, 55.0, 194, 55.2, (150, 148, 140))
    for c, i, t, yb in ac01_baselines():
        x = 16 if i == 0 else 21.5
        s.text(x, yb, t, AC01_CAP, INK, 500)
        assert width(AC01_CAP, t, 500) < 194 - x, t
    put(pol, 'pol', 'ac01_top', s)
    low = Sheet(60, 60, 256, PAPER)
    fibers(low, 500, 62, alpha=7)
    put(pol, 'pol', 'ac01_low', low)
    # Blank revocation form: labels only, every field empty.
    fm = Sheet(*A4, 609, PAPER)
    fibers(fm, 2500, 63, alpha=7)
    fm.text(16, 14, 'Universitas Cendekia Digital (UCD), fiktif', 2.8, INK, 600)
    fm.text(194, 14, 'Format kosong, fiktif', 2.8, GREY, 600, anchor='rs')
    fm.rect(16, 17, 194, 17.3, INK)
    fm.text(16, 34, 'Formulir pencabutan akses', 7.0, INK, 700)
    for i, lab in enumerate(FORM_FIELDS):
        y = 52 + 17 * i
        fm.text(16, y, lab, 3.4, GREY, 560)
        fm.d.rectangle([*fm.p(80, y - 7), *fm.p(194, y + 3)], outline=INK + (210,), width=max(1, int(0.3 * fm.k)))
    for i, lab in enumerate(FORM_BOXES):
        x = 16 + 60 * i
        fm.text(x, 196, lab, 3.6, INK, 650)
        fm.d.rectangle([*fm.p(x, 200), *fm.p(x + 56, 262)], outline=INK + (210,), width=max(1, int(0.3 * fm.k)))
    put(pol, 'pol', 'form', fm)
    cd = Sheet(*CARD, 800, (247, 246, 242))
    cd.rect(0, 8, CARD[0], 42, HEAT)
    cd.text(CARD[0] / 2, 30.5, 'MENUNGGU KONFIRMASI', 9.0, (255, 255, 255), 760, anchor='ms')
    assert width(9.0, 'MENUNGGU KONFIRMASI', 760) < CARD[0] - 12
    cd.text(12, 61, 'Bukti 2 · Formulir pencabutan akses', 5.0, INK, 620)
    cd.text(12, 78, 'Catat bukti yang diberikan, tidak tersedia, atau', 3.4, GREY, 520)
    cd.text(12, 85, 'menunggu konfirmasi.', 3.4, GREY, 520)
    cd.d.rectangle([*cd.p(0.6, 0.6), *cd.p(CARD[0] - 0.6, CARD[1] - 0.6)], outline=(200, 197, 190), width=max(1, int(0.3 * cd.k)))
    put(pol, 'pol', 'card', cd)
    put(pol, 'pol', 'lid', board_cell(256, 345, 300, (111, 106, 96), 11, rim=True))
    ll = Sheet(100, 10, 800, (245, 244, 239))
    ll.text(3, 6.9, 'Bukti 2 · Formulir pencabutan akses', 3.6, INK, 620)
    put(pol, 'pol', 'lidlabel', ll)
    flat(pol, 'pol', 'pocket', (30, 30, 31))
    flat(pol, 'pol', 'lidedge', (95, 90, 81))
    pol.save(os.path.join(OUT, 'b5_policy.jpg'), quality=88, subsampling=0)
    print('wrote b5_policy.jpg')

    # b5_strips.jpg ------------------------------------------------------------------------------------
    sp = atlas('str', (246, 245, 240))
    for k in range(3):
        s = Sheet(*STRIP, 4096, (246, 245, 240))
        s.rect(0, 0, STRIP_HEAD, STRIP[1], (226, 223, 214))
        s.text(6, 15.5, STRIP_NAMES[k], 5.0, INK, 700)
        s.text(6, 26.0, 'AC-03 · AC-02', 2.2, GREY, 560)
        tag_t, val_t, tag_b, val_b, extra = STRIP_DATA[k]
        for r in range(3):
            cl = STRIP_HEAD + STRIP_CELL * r
            s.rect(cl - 0.15, 0, cl + 0.15, STRIP[1], INK + (170,))
            s.rect(cl + 2, 17.4, cl + STRIP_VALUES - 2, 17.6, (180, 177, 170))
            s.text(cl + 3, 5.4, tag_t, 1.8, GREY, 560)
            s.text(cl + 3, 14.2, val_t[r], 4.6, INK, 620)
            assert width(4.6, val_t[r], 620) < STRIP_VALUES - 6, val_t[r]
            if extra:
                s.text(cl + 4 + width(4.6, val_t[r], 620), 14.2, extra[r], 2.0, GREY, 520)
            s.text(cl + 3, 22.9, tag_b, 1.8, GREY, 560)
            s.text(cl + 3, 31.6, val_b[r], 4.6, INK, 620)
            bx = cl + STRIP_VALUES
            s.rect(bx - 0.1, 2, bx + 0.1, STRIP[1] - 2, (180, 177, 170))
            s.text(bx + 2.5, 6.0, 'Bukti 2', 1.8, GREY, 600)
            for y0, y1, x in ((8.5, 31.5, bx + 2.0), (8.5, 31.5, bx + 20.0)):
                for yy in np.arange(y0, y1, 1.6):
                    s.rect(x - 0.17, yy, x + 0.17, min(yy + 0.9, y1), INK + (150,))
            for y in (8.5, 31.5):
                for xx in np.arange(bx + 2.0, bx + 20.0, 1.6):
                    s.rect(xx, y - 0.17, min(xx + 0.9, bx + 20.0), y + 0.17, INK + (150,))
        s.rect(STRIP[0] - 0.3, 0, STRIP[0], STRIP[1], INK + (120,))
        for h in range(2):
            half = s.img.crop((h * s.img.width // 2, 0, (h + 1) * s.img.width // 2, s.img.height))
            put(sp, 'str', f's{k}_{h}', half)
    bl = Sheet(*BLABEL, 1117, (217, 220, 221))
    bl.text(BLABEL[0] / 2, 5.9, BOUNDARY_LABEL, 3.2, INK, 620, anchor='ms')
    put(sp, 'str', 'blabel', bl)
    flat(sp, 'str', 'swhite', (246, 245, 240))
    sp.save(os.path.join(OUT, 'b5_strips.jpg'), quality=88, subsampling=0)
    print('wrote b5_strips.jpg')

    # b5_screen.jpg ------------------------------------------------------------------------------------
    bg = (232, 229, 220)
    s = Sheet(*SCREEN, 2048, bg)
    s.rect(0, 0, SCREEN[0], 11, (42, 45, 49))
    s.text(8, 7.4, 'SIAKAD · Salinan simulasi', 3.0, bg, 600)
    s.text(10, 26.5, 'AC-02 User Account List', 6.5, INK, 700)
    sub = 'Universitas Cendekia Digital (UCD), fiktif  ·  Pemilik dokumen: Administrator SIAKAD  ·  Versi/tanggal: 1.0 / 1 Oktober 2026'
    s.text(10, 36.5, sub, 2.7, GREY, 520)
    assert width(2.7, sub, 520) < SCREEN[0] - 20
    t0, x0, x1 = SCR_TABLE_TOP, SCR_COLS[0], SCR_COLS[-1]
    s.rect(x0, t0, x1, t0 + SCR_HEAD_H, (214, 210, 200))
    for c, lab in enumerate(SCR_HEAD):
        s.text(SCR_COLS[c] + 2.5, t0 + 8.0, lab, 3.0, INK, 650)
    for k, row in enumerate(SCR_ROWS):
        yc = scr_row_centre(k)
        if k % 2:
            s.rect(x0, yc - SCR_ROW_H / 2, x1, yc + SCR_ROW_H / 2, (224, 221, 211))
        for c, val in enumerate(row):
            assert width(4.0, val, 520) < SCR_COLS[c + 1] - SCR_COLS[c] - 4, val
            if c == 3:
                w = width(4.0, val, 560)
                s.d.rounded_rectangle([*s.p(SCR_COLS[c] + 1.0, yc - 4.6), *s.p(SCR_COLS[c] + 5.0 + w, yc + 4.6)], radius=2.0 * s.k,
                                      outline=INK + (170,), width=max(1, int(0.3 * s.k)))
                s.text(SCR_COLS[c] + 3.0, yc + 2.0, val, 4.0, INK, 560)
            else:
                s.text(SCR_COLS[c] + 2.5, yc + 2.0, val, 4.0, INK, 520)
    for y in (t0, t0 + SCR_HEAD_H, t0 + SCR_HEAD_H + 5 * SCR_ROW_H):
        s.rect(x0, y - 0.12, x1, y + 0.12, INK + (200,))
    scr = atlas('screen', bg)
    put(scr, 'screen', 'screen', s)
    scr.save(os.path.join(OUT, 'b5_screen.jpg'), quality=90, subsampling=0)
    print('wrote b5_screen.jpg')

    # b5_misc.jpg --------------------------------------------------------------------------------------
    deck = (37, 40, 44)
    ms = atlas('misc', deck)
    kf = Sheet(*KEY_FIELD, 2048, deck)
    for kx, ky, w, h, lab in keys():
        kf.d.rounded_rectangle([*kf.p(kx, ky), *kf.p(kx + w, ky + h)], radius=1.2 * kf.k, fill=(48, 51, 56))
        kf.d.rounded_rectangle([*kf.p(kx + 0.9, ky + 0.9), *kf.p(kx + w - 0.9, ky + h - 0.9)], radius=1.0 * kf.k, fill=(52, 55, 60))
        if lab:
            cap = 2.6 if len(lab) == 1 else 1.9
            kf.text(kx + w / 2, ky + h / 2 + cap / 2, lab, cap, (216, 214, 207), 560, anchor='ms')
    put(ms, 'misc', 'keys', kf)
    tp = Sheet(*TOUCH, 256, (50, 53, 58))
    tp.d.rounded_rectangle([*tp.p(0.4, 0.4), *tp.p(TOUCH[0] - 0.4, TOUCH[1] - 0.4)], radius=4 * tp.k, outline=(66, 70, 75), width=max(1, int(0.5 * tp.k)))
    put(ms, 'misc', 'touch', tp)
    flat(ms, 'misc', 'deck', deck)
    ms.save(os.path.join(OUT, 'b5_misc.jpg'), quality=88, subsampling=0)
    print('wrote b5_misc.jpg')

    # b5_glare.png: a soft diagonal band, brightest a little above the middle -------------------------
    W, H = 256, 512
    u = np.linspace(0, 1, W)[None, :]
    v = np.linspace(0, 1, H)[:, None]
    band = np.exp(-((v - 0.45 + 0.18 * (u - 0.5)) / 0.2) ** 2)
    alpha = 0.55 * band * (0.55 + 0.45 * (1 - u)) * np.minimum(1, np.minimum(u, 1 - u) * 6)
    rgba = np.dstack([np.full((H, W), 255.0)] * 3 + [alpha * 255])
    Image.fromarray(rgba.astype(np.uint8), 'RGBA').save(os.path.join(OUT, 'b5_glare.png'))
    print('wrote b5_glare.png')

    # Normal maps ----------------------------------------------------------------------------------------
    def to_normal(h, k):
        gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
        gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
        nx, ny, nz = -gx * k, gy * k, np.ones_like(h)
        ln = np.sqrt(nx * nx + ny * ny + nz * nz)
        return np.dstack([nx / ln, ny / ln, nz / ln]) * 0.5 + 0.5

    n = 512
    rnd = np.random.default_rng(13)
    h = np.zeros((n, n), np.float32)
    for sigma, amp in ((1.0, 0.45), (2.4, 0.6), (5.5, 0.45)):
        z = Image.fromarray((rnd.random((n, n)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))
        z = np.asarray(z).astype(np.float32) / 255
        h += amp * (z - z.mean()) / (z.std() + 1e-6)
    fib = Image.new('L', (n, n), 0)
    d = ImageDraw.Draw(fib)
    r = random.Random(4)
    for _ in range(800):
        x, y, ang, ln = r.uniform(0, n), r.uniform(0, n), r.uniform(0, math.pi), r.uniform(6, 24)
        for ox in (-n, 0, n):
            for oy in (-n, 0, n):
                d.line([(x + ox, y + oy), (x + ox + ln * math.cos(ang), y + oy + ln * math.sin(ang))], fill=90, width=1)
    h += 1.3 * np.asarray(fib.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    Image.fromarray((to_normal(h, 1.0) * 255).astype(np.uint8)).save(os.path.join(OUT, 'b5_fibre_n.jpg'), quality=85)
    print('wrote b5_fibre_n.jpg')
    n = 128
    yy, xx = np.mgrid[0:n, 0:n].astype(np.float32)
    warp = np.sin(xx / n * 2 * math.pi * 16) * (np.sin(yy / n * 2 * math.pi * 8) > 0)
    weft = np.sin(yy / n * 2 * math.pi * 16) * (np.sin(xx / n * 2 * math.pi * 8) <= 0)
    Image.fromarray((to_normal((warp + weft) * 1.2, 1.0) * 255).astype(np.uint8)).save(os.path.join(OUT, 'b5_weave_n.png'))
    print('wrote b5_weave_n.png')


if __name__ == '__main__':
    import sys
    sys.path.insert(0, HERE)
    main()
