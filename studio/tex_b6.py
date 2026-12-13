"""Room B6 textures and atlas layout (system python3, Pillow + numpy).

Run:  python3 studio/tex_b6.py      writes studio/tex/b6_kit.jpg, b6_kit_mr.png, b6_print_a.jpg, b6_print_b.jpg
Import (Blender): only the layout tables and uv_rect() are used; Pillow is loaded inside the drawing code.

Three 2048 px atlases, one material each:
  kit      machine, tray, rail, comparator frame: colour swatches plus printed labels (lever caps, legend plate,
           name plate, rail station plates, tray liner, apron scale); b6_kit_mr.png carries roughness (G) and metal (B).
  print_a  report sheet, note sheet and its fold margin, the two period prints.
  print_b  classification card, closing-meeting tent card, the ten account cards, the sampling card.
Every printed string is checked against the course text (../work/text.json, js/data/tour.js, js/data/chapters.js)
before anything is written; citations and bare numbers are the only exceptions.
Cell frame: millimetres from the top-left corner of the printed face, image top = the far (or upper) edge.
"""
import json, math, os, random, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'tex')
AT = 2048

# Atlas cells: name -> (atlas, x, y, w, h) in pixels ------------------------------------------------------
CELLS = {}
SWATCH = ['enamel', 'brass', 'steel', 'alu', 'rubber', 'phenolic', 'ribbon_k', 'ribbon_r',
          'heat', 'felt', 'board', 'ivory', 'paper', 'ink', 'plastic', 'green']
for _i, _n in enumerate(SWATCH):
    CELLS[_n] = ('kit', (_i % 4) * 128, (_i // 4) * 128, 128, 128)
CELLS['board_lt'] = ('kit', 1720, 0, 128, 128)

# Printed faces: name -> (atlas, x, y, width mm, height mm, px per mm)
FACES = {
    'cap0': ('kit', 512, 0, 56, 28, 7), 'cap1': ('kit', 904, 0, 56, 28, 7), 'cap2': ('kit', 1296, 0, 56, 28, 7),
    'cap3': ('kit', 512, 196, 56, 28, 7), 'nameplate': ('kit', 904, 196, 110, 14, 7),
    'legend': ('kit', 0, 512, 280, 22, 7),
    'st0': ('kit', 0, 666, 98, 26, 6.9), 'st1': ('kit', 676, 666, 98, 26, 6.9), 'st2': ('kit', 1352, 666, 98, 26, 6.9),
    'st3': ('kit', 0, 845, 98, 26, 6.9), 'st4': ('kit', 676, 845, 98, 26, 6.9),
    'apron': ('kit', 1536, 1060, 210, 22, 2.4),
    'liner': ('kit', 0, 1232, 384, 204, 4),
    'report': ('pa', 0, 0, 148, 140, 8),
    'print0': ('pa', 1184, 0, 120, 85, 7), 'print1': ('pa', 1184, 595, 120, 85, 7),
    'note': ('pa', 0, 1120, 120, 85, 8), 'flap_top': ('pa', 960, 1190, 36, 85, 8), 'flap_in': ('pa', 1248, 1190, 36, 85, 8),
    'comparator': ('pb', 0, 0, 210, 140, 7), 'tent': ('pb', 0, 980, 180, 85, 7), 'guide': ('pb', 0, 1575, 110, 70, 6.7),
}
for _k in range(10):
    FACES['card%d' % _k] = ('pb', 1470 + 210 * (_k % 2), 336 * (_k // 2), 30, 48, 7)
for _n, (_a, _x, _y, _w, _h, _k) in FACES.items():
    CELLS[_n] = (_a, _x, _y, int(round(_w * _k)), int(round(_h * _k)))
CELLS['paper_a'] = ('pa', 1536, 1190, 128, 128)
CELLS['ink_a'] = ('pa', 1664, 1190, 128, 128)
CELLS['paper_b'] = ('pb', 1260, 1000, 128, 128)
CELLS['ink_b'] = ('pb', 1388, 1000, 64, 64)

for _a1, (_at1, _x1, _y1, _w1, _h1) in CELLS.items():
    assert _x1 + _w1 <= AT and _y1 + _h1 <= AT, _a1
    for _a2, (_at2, _x2, _y2, _w2, _h2) in CELLS.items():
        if _a1 < _a2 and _at1 == _at2 and _x1 < _x2 + _w2 and _x2 < _x1 + _w1 and _y1 < _y2 + _h2 and _y2 < _y1 + _h1:
            raise AssertionError(f'atlas cells overlap: {_a1} {_a2}')


def uv_rect(name):
    """(u0, v0, u1, v1) in glTF/Blender UV space (v up). Half a pixel inset so filtering never reads a neighbour."""
    _, x, y, w, h = CELLS[name]
    return (x + 0.5) / AT, 1 - (y + h - 0.5) / AT, (x + w - 0.5) / AT, 1 - (y + 0.5) / AT


def atlas_of(name):
    return CELLS[name][0]


# Shared layout numbers (mm), also used by studio/rooms/b6.py -------------------------------------------------
REPORT_HEAD, REPORT_PITCH = 30.0, 24.0           # report header height and row pitch = one feed step
LEVER_X = (-99.0, -33.0, 33.0, 99.0)
CARD_PITCH, CARD_Y, CARD_TRAVEL = 35.0, 38.0, 76.0   # tray-local: card row centre and slide distance
MARKED = (1, 5, 8)                                # B61_Sample index of the three accounts without MFA
CMP_COLS = (6.0, 66.0, 156.0, 204.0)              # classification card: Conformity | Nonconformity | OFI edges
CMP_SPLIT = 111.0                                 # Major | Minor split inside Nonconformity

# Printed text (course text verbatim) ------------------------------------------------------------------------
ELEMENTS = [  # label, English, TOUR[6] definition, report content (11_Onsite Audit slide 23 to 24)
    ('Kriteria', 'Criteria', 'Persyaratan atau standar yang seharusnya dipenuhi organisasi.',
     'Setiap akun administrator harus menggunakan Multi-Factor Authentication (MFA).'),
    ('Kondisi', 'Condition', 'Fakta yang ditemukan auditor berdasarkan pemeriksaan.',
     'Dari 10 akun administrator yang diperiksa, 7 akun telah menggunakan MFA. Tiga akun lainnya belum menggunakan MFA.'),
    ('Bukti', 'Evidence', 'Dokumen, hasil wawancara, observasi, atau pengujian yang mendukung kondisi.',
     'Dokumen kebijakan menyatakan MFA wajib digunakan. Administrator menyatakan bahwa MFA telah diterapkan.'),
    ('Kesenjangan', 'Gap', 'Perbedaan antara kriteria dan kondisi aktual.',
     'Terdapat bukti objektif bahwa implementasi MFA belum sepenuhnya sesuai dengan kebijakan organisasi.'),
]
MFA_CRIT = ELEMENTS[0][3]
MFA_FOUND = ELEMENTS[1][3]
MFA_EVAL = ELEMENTS[3][3]
MFA_CHECK = 'Auditor perlu memeriksa apakah ada pengecualian yang disahkan dan apakah pengecualian tersebut memenuhi kriteria yang berlaku.'
CAUTION = ('Auditor tidak boleh langsung menyimpulkan bahwa organisasi gagal menerapkan seluruh pengendalian MFA hanya '
           'berdasarkan tiga akun tersebut tanpa mempertimbangkan ruang lingkup, kriteria, dan hasil sampling.')
SAMPLING = [('Random sampling', 'Memilih sampel secara acak'),
            ('Judgmental sampling', 'Memilih sampel berdasarkan pertimbangan auditor'),
            ('Risk-based sampling', 'Memilih sampel berdasarkan risiko'),
            ('Stratified sampling', 'Membagi populasi ke beberapa kelompok')]
STATIONS = [('Hasil audit', '', 'Menyampaikan kesesuaian dan ketidaksesuaian.'),
            ('Koreksi', 'Correction', 'Memperbaiki kondisi ketidaksesuaian yang ditemukan.'),
            ('Analisis akar penyebab', 'Root cause analysis', 'Mengidentifikasi penyebab utama terjadinya ketidaksesuaian.'),
            ('Tindakan korektif', 'Corrective action', 'Melakukan tindakan untuk menghilangkan penyebab ketidaksesuaian agar tidak terulang.'),
            ('Verifikasi', 'Verification of corrective action', 'Auditor memeriksa apakah tindakan korektif telah dilaksanakan dan efektif.')]
CONCLUSION = [('Kebijakan keamanan informasi', 'Sesuai'), ('Pengelolaan hak akses', 'Terdapat ketidaksesuaian'),
              ('Penggunaan MFA', 'Terdapat ketidaksesuaian'), ('Backup database', 'Sesuai, tetapi pengujian restore belum memadai'),
              ('Pengelolaan insiden', 'Sesuai'), ('Pengamanan ruang server', 'Sesuai')]
AGENDA = [('Pembukaan', 'Menyampaikan tujuan pertemuan.'),
          ('Ringkasan audit', 'Menjelaskan ruang lingkup dan kegiatan yang telah dilakukan.'),
          ('Hasil audit', 'Menyampaikan kesesuaian dan ketidaksesuaian.'),
          ('Klarifikasi', 'Memberikan kesempatan kepada auditee untuk memberikan tanggapan.'),
          ('Kesimpulan', 'Menyampaikan kesimpulan akhir audit.'),
          ('Tindak lanjut', 'Menjelaskan kebutuhan tindakan korektif dan batas waktu.'),
          ('Penutupan', 'Menyampaikan apresiasi dan menutup kegiatan audit.')]
CLOSING_NOTES = ['Auditor tidak boleh mengubah temuan hanya karena auditee tidak setuju.',
                 'Apabila terdapat perbedaan pendapat, auditor harus memeriksa kembali bukti dan kriteria.',
                 'Jika ditemukan kesalahan faktual, temuan harus diperbaiki.',
                 'Temuan yang belum dapat diselesaikan saat closing meeting perlu didokumentasikan.']

# Colours (sRGB) -----------------------------------------------------------------------------------------------
INK = (28, 28, 30)
GREY = (107, 106, 102)
PAPER = (243, 241, 234)
LINER = (238, 235, 226)
IVORY = (233, 228, 214)
BRASS = (176, 141, 87)
ENAMEL = (30, 35, 34)
HEAT = (255, 86, 56)
RED_INK = (152, 45, 30)
GREEN = (20, 95, 80)
SWATCH_SPEC = {  # rgb, roughness, metal
    'enamel': (ENAMEL, 0.36, 0.0), 'brass': (BRASS, 0.35, 1.0), 'steel': ((139, 148, 150), 0.30, 1.0),
    'alu': ((169, 174, 175), 0.40, 1.0), 'rubber': ((23, 24, 26), 0.72, 0.0), 'phenolic': ((18, 19, 20), 0.40, 0.0),
    'ribbon_k': ((21, 21, 21), 0.95, 0.0), 'ribbon_r': ((142, 42, 30), 0.95, 0.0), 'heat': (HEAT, 0.50, 0.0),
    'felt': ((22, 21, 20), 0.95, 0.0), 'board': ((43, 46, 45), 0.85, 0.0), 'board_lt': ((62, 66, 64), 0.8, 0.0), 'ivory': (IVORY, 0.45, 0.0),
    'paper': (PAPER, 0.88, 0.0), 'ink': (INK, 0.55, 0.0), 'plastic': ((22, 21, 20), 0.60, 0.0), 'green': (GREEN, 0.5, 0.0),
}
INTER = os.path.expanduser('~/Library/Fonts/Inter-VariableFont_opsz,wght.ttf')
MENLO = '/System/Library/Fonts/Menlo.ttc'

PRINTED = []


# Source check -------------------------------------------------------------------------------------------------
def _norm(s):
    s = s.replace('&amp;', '&').replace('×', 'x').replace('’', "'")
    return re.sub(r'\s+', ' ', s).strip().lower()


def check_sources():
    text = json.load(open(os.path.join(ROOT, '..', 'work', 'text.json'), encoding='utf8'))
    blob = ' '.join(' '.join(p) for p in text.values())
    for f in ('js/data/tour.js', 'js/data/chapters.js'):
        blob += ' ' + open(os.path.join(ROOT, f), encoding='utf8').read()
    blob = _norm(blob)
    bad = []
    for s in sorted(set(PRINTED)):
        t = _norm(s).rstrip(':')
        if not t or re.fullmatch(r'[\d\s.,:·/=n-]+', t) or t == 'n = 10':
            continue
        if re.match(r'(11_onsite audit|10_audit planning|9_tahapan audit) slide', t):
            continue
        if t not in blob:
            bad.append(s)
    if bad:
        raise SystemExit('printed text not found in the course sources:\n  ' + '\n  '.join(bad))
    print(f'source check: {len(set(PRINTED))} strings, all found')


# Drawing ------------------------------------------------------------------------------------------------------
class Face:
    """One printed face, drawn at 2x and reduced. Coordinates in mm from the top-left corner."""

    def __init__(self, name, bg):
        from PIL import Image, ImageDraw
        self.name = name
        _, _, _, self.wmm, self.hmm, ppmm = FACES[name]
        _, _, _, self.W, self.H = CELLS[name]
        self.k = self.W * 2 / self.wmm
        self.img = Image.new('RGB', (self.W * 2, self.H * 2), bg)
        self.d = ImageDraw.Draw(self.img, 'RGBA')
        self.rnd = random.Random(hash(name) & 0xffff)

    def p(self, x, y):
        return (x * self.k, y * self.k)

    def font(self, cap, weight=400, mono=False):
        from PIL import ImageFont
        if mono:
            return ImageFont.truetype(MENLO, max(4, int(round(cap / 0.729 * self.k))), index=1 if weight >= 600 else 0)
        f = ImageFont.truetype(INTER, max(4, int(round(cap / 0.727 * self.k))))
        f.set_variation_by_axes([32 if cap * self.k > 60 else 14, weight])
        return f

    def width(self, s, cap, weight=400, mono=False):
        return self.font(cap, weight, mono).getlength(s) / self.k

    def rect(self, x0, y0, x1, y1, fill):
        self.d.rectangle([*self.p(x0, y0), *self.p(x1, y1)], fill=fill)

    def frame(self, x0, y0, x1, y1, fill, w):
        self.d.rectangle([*self.p(x0, y0), *self.p(x1, y1)], outline=fill, width=max(1, int(round(w * self.k))))

    def hline(self, x0, x1, y, fill, w=0.2):
        self.rect(x0, y - w / 2, x1, y + w / 2, fill)

    def vline(self, x, y0, y1, fill, w=0.2):
        self.rect(x - w / 2, y0, x + w / 2, y1, fill)

    def dashed(self, pts, fill, w, on, off):
        for (x0, y0), (x1, y1) in zip(pts[:-1], pts[1:]):
            L = math.hypot(x1 - x0, y1 - y0)
            t = 0.0
            while t < L:
                t1 = min(L, t + on)
                a, b = t / L, t1 / L
                self.d.line([self.p(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a), self.p(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b)],
                            fill=fill, width=max(1, int(round(w * self.k))))
                t += on + off

    def text(self, x, y, s, cap, fill, weight=400, anchor='ls', mono=False, record=True, tracking=0.0):
        if record:
            PRINTED.append(s)
        f = self.font(cap, weight, mono)
        if not tracking:
            self.d.text(self.p(x, y), s, font=f, fill=fill, anchor=anchor)
            return
        total = sum(f.getlength(c) for c in s) / self.k + tracking * (len(s) - 1)
        cx = x - {'l': 0, 'm': total / 2, 'r': total}[anchor[0]]
        for c in s:
            self.d.text(self.p(cx, y), c, font=f, fill=fill, anchor='l' + anchor[1])
            cx += f.getlength(c) / self.k + tracking

    def wrap(self, s, cap, width, weight=400, mono=False):
        f = self.font(cap, weight, mono)
        lines, cur = [], ''
        for w in s.split(' '):
            t = (cur + ' ' + w).strip()
            if f.getlength(t) / self.k <= width or not cur:
                cur = t
            else:
                lines.append(cur)
                cur = w
        return lines + [cur]

    def para(self, x, y, s, cap, width, lead, fill, weight=400, mono=False, typed=False):
        """Baseline of the first line at y; returns the baseline after the last line."""
        PRINTED.append(s)
        for ln in self.wrap(s, cap, width, weight, mono):
            if typed:
                self.typed(x, y, ln, cap, fill)
            else:
                self.text(x, y, ln, cap, fill, weight, mono=mono, record=False)
            y += lead
        return y

    def typed(self, x, y, s, cap, fill):
        """Ribbon type: every glyph on its own baseline (+-0.08 mm) with 80 to 100 percent ink."""
        f = self.font(cap, 400, True)
        for c in s:
            a = int(255 * self.rnd.uniform(0.8, 1.0))
            self.d.text(self.p(x, y + self.rnd.uniform(-0.08, 0.08)), c, font=f, fill=fill + (a,), anchor='ls')
            x += f.getlength(c) / self.k

    def fibers(self, n, alpha=9, tone=(120, 110, 95)):
        for _ in range(n):
            x, y = self.rnd.uniform(0, self.wmm), self.rnd.uniform(0, self.hmm)
            a, L = self.rnd.uniform(0, math.pi), self.rnd.uniform(0.4, 2.0)
            self.d.line([self.p(x, y), self.p(x + L * math.cos(a), y + L * math.sin(a))], fill=tone + (alpha,), width=1)

    def out(self):
        from PIL import Image
        return self.img.resize((self.W, self.H), Image.LANCZOS)


def brushed(img, amp, seed, along_x=True):
    import numpy as np
    from PIL import Image
    a = np.asarray(img).astype(np.float32)
    rnd = np.random.default_rng(seed)
    h, w = a.shape[:2]
    if along_x:
        s = rnd.normal(0, 1, (h, 1)).repeat(w, 1) + rnd.normal(0, 0.35, (h, w))
    else:
        s = rnd.normal(0, 1, (1, w)).repeat(h, 0) + rnd.normal(0, 0.35, (h, w))
    a += s[..., None] * amp
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


# Faces --------------------------------------------------------------------------------------------------------
def draw_cap(i):
    f = Face('cap%d' % i, IVORY)
    label, en, _, _ = ELEMENTS[i]
    f.text(4.0, 11.0, '%02d' % (i + 1), 6.0, INK, 700)
    f.text(4.0, 22.5, label, 3.6, INK, 650)
    f.text(52.0, 22.5, en, 2.2, GREY, 500, anchor='rs')
    f.hline(4.0, 52.0, 25.0, HEAT + (230,), 0.5)
    return f


def draw_legend():
    f = Face('legend', BRASS)
    for i, x in enumerate(LEVER_X):
        x0 = 140 + x - 29
        f.para(x0, 6.4, ELEMENTS[i][2], 3.0, 58, 4.5, (18, 14, 8), 620)
    for x in (4.0, 276.0):
        for y in (4.0, 18.0):
            f.d.ellipse([*f.p(x - 1.5, y - 1.5), *f.p(x + 1.5, y + 1.5)], fill=(120, 94, 52))
    return f


def draw_nameplate():
    f = Face('nameplate', BRASS)
    f.frame(1.2, 1.2, 108.8, 12.8, (90, 70, 40), 0.35)
    f.text(55.0, 9.1, 'MESIN LAPORAN TEMUAN', 4.2, (38, 30, 20), 700, anchor='ms', tracking=0.7)
    return f


def draw_station(i):
    f = Face('st%d' % i, ENAMEL)
    label, en, defin = STATIONS[i]
    f.text(3.0, 11.2, str(i), 7.0, HEAT, 700)
    cap = 5.5
    while f.width(label, cap, 650) > 98 - 14 - 3 and cap > 4.0:
        cap -= 0.1
    f.text(13.0, 10.6, label, min(cap, 4.9), IVORY, 650)
    y = 15.4
    if en:
        f.text(13.0, y, en, 2.3, (190, 186, 172), 500)
        y += 3.6
    else:
        y += 0.6
    f.para(13.0, y, defin, 2.0, 82, 3.0, (215, 210, 196), 420)
    f.hline(0, 98, 25.6, HEAT + (160,), 0.4)
    return f


def draw_apron():
    f = Face('apron', (139, 148, 150))
    for m in range(0, 141):
        x = 35.0 + m
        ln = 6.0 if m % 10 == 0 else (4.0 if m % 5 == 0 else 2.4)
        f.vline(x, 0.0, ln, INK, 0.28)
        if m % 10 == 0:
            f.text(x, 12.0, str(m), 2.4, INK, 600, anchor='ms', record=False)
    return f


def draw_liner():
    f = Face('liner', LINER)
    f.fibers(2500)
    W, H = 384.0, 204.0
    pts = [(4, 4), (W - 4, 4), (W - 4, H - 4), (4, H - 4), (4, 4)]
    f.dashed(pts, RED_INK + (235,), 0.7, 6, 3)
    for cx, cy in ((10, 10), (W - 10, 10), (10, H - 10), (W - 10, H - 10)):
        f.hline(cx - 3, cx + 3, cy, GREY, 0.25)
        f.vline(cx, cy - 3, cy + 3, GREY, 0.25)
    f.text(12.0, 20.0, 'n = 10', 9.0, INK, 700)
    f.text(64.0, 19.6, 'Dari 10 akun administrator yang diperiksa, 7 akun telah menggunakan MFA.', 5.0, INK, 560)
    f.text(W - 12, 27.0, '11_Onsite Audit slide 23 sampai 24', 2.2, GREY, 500, anchor='rs')
    cy_img = H / 2 - CARD_Y
    for i in range(10):
        cx = W / 2 - 157.5 + CARD_PITCH * i
        f.frame(cx - 15.6, cy_img - 24.6, cx + 15.6, cy_img + 24.6, (150, 146, 136, 200), 0.25)
        if i in MARKED:
            ty = cy_img + CARD_TRAVEL
            x0, x1, y0, y1 = cx - 16, cx + 16, ty - 25, ty + 25
            f.dashed([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], HEAT + (255,), 0.45, 1.2, 1.4)
    f.rect(12.0, 168.2, 16.0, 172.2, HEAT)
    f.text(19.5, 172.2, 'Tiga akun lainnya belum menggunakan MFA.', 5.0, INK, 620)
    f.para(12.0, 181.6, CAUTION, 4.6, W - 24, 7.0, RED_INK, 560)
    return f


def draw_report():
    f = Face('report', PAPER)
    f.fibers(1800)
    L, R = 9.0, 140.0
    f.text(L, 10.0, 'Temuan audit', 4.2, INK, 680)
    f.text(R, 10.0, 'Contoh evaluasi bukti', 2.4, GREY, 520, anchor='rs')
    f.text(L, 16.0, '11_Onsite Audit slide 23 sampai 24, 27', 1.9, GREY, 480)
    f.hline(L, R, 19.6, INK, 0.25)
    f.text(L, 25.4, 'Unsur', 2.0, GREY, 560)
    f.text(47.0, 25.4, 'Hasil pemeriksaan', 2.0, GREY, 560)
    f.hline(L, R, 28.6, INK, 0.35)
    f.vline(44.5, 21.0, REPORT_HEAD + 4 * REPORT_PITCH, (150, 146, 136), 0.15)
    for i, (label, en, defin, content) in enumerate(ELEMENTS):
        y0 = REPORT_HEAD + i * REPORT_PITCH
        f.text(L, y0 + 5.6, '%02d' % (i + 1), 3.0, HEAT, 700)
        f.text(L + 6.4, y0 + 5.6, label, 3.0, INK, 650)
        f.para(L, y0 + 9.9, defin, 1.75, 33.0, 2.7, GREY, 450)
        f.para(47.0, y0 + 5.8, content, 2.8, R - 47.0, 4.3, INK, mono=True, typed=True)
        f.hline(L, R, y0 + REPORT_PITCH - 0.4, (170, 166, 156), 0.15)
    return f


def draw_note():
    f = Face('note', PAPER)
    f.fibers(900)
    f.text(6.0, 8.0, 'Contoh evaluasi bukti', 3.0, INK, 650)
    f.text(6.0, 11.8, '11_Onsite Audit slide 23 sampai 24', 1.6, GREY, 480)
    f.hline(6.0, 80.0, 13.6, INK, 0.25)
    y = 18.8
    for label, body in (('Kriteria audit:', MFA_CRIT), ('Auditor menemukan:', MFA_FOUND), ('Evaluasi auditor:', MFA_EVAL)):
        f.text(6.0, y, label, 2.0, GREY, 600)
        y = f.para(6.0, y + 4.1, body, 2.2, 75.0, 3.7, INK, 430) + 2.6
    f.frame(86.0, 6.0, 116.0, 79.0, (150, 146, 136), 0.25)
    f.text(89.0, 11.0, 'Klasifikasi', 2.0, GREY, 600)
    for yy in range(4, 84, 2):
        f.d.ellipse([*f.p(119.3 - 0.3, yy - 0.3), *f.p(119.3 + 0.3, yy + 0.3)], fill=(180, 176, 166))
    return f


def draw_flap_top():
    f = Face('flap_top', PAPER)
    f.fibers(260)
    for yy in range(4, 84, 2):
        f.d.ellipse([*f.p(0.7 - 0.3, yy - 0.3), *f.p(0.7 + 0.3, yy + 0.3)], fill=(180, 176, 166))
    return f


def draw_flap_in():
    """Seen after the fold: the image left edge lands on the note sheet at x = 84 mm."""
    f = Face('flap_in', PAPER)
    f.fibers(260)
    f.rect(3.0, 6.0, 33.0, 7.0, HEAT)
    f.para(3.0, 12.4, MFA_CHECK, 2.2, 30.5, 3.65, INK, 450)
    for yy in range(4, 84, 2):
        f.d.ellipse([*f.p(35.3 - 0.3, yy - 0.3), *f.p(35.3 + 0.3, yy + 0.3)], fill=(180, 176, 166))
    return f


def draw_comparator():
    f = Face('comparator', (241, 239, 232))
    f.fibers(1600, alpha=6)
    c0, c1, c2, c3 = CMP_COLS
    f.text(6.0, 8.0, 'Klasifikasi temuan audit', 3.4, INK, 680)
    f.text(204.0, 8.0, '11_Onsite Audit slide 25, 26, 30', 1.8, GREY, 480, anchor='rs')
    f.hline(6.0, 204.0, 11.5, INK, 0.3)
    for x in (c1, c2):
        f.vline(x, 11.5, 134.0, INK, 0.25)
    f.vline(CMP_SPLIT, 72.0, 134.0, (150, 146, 136), 0.2)
    f.hline(6.0, 204.0, 72.0, INK, 0.25)
    f.hline(6.0, 204.0, 134.0, INK, 0.3)
    for x in ((c0 + c1) / 2, (c1 + c2) / 2, (c2 + c3) / 2):
        f.d.polygon([f.p(x - 2.2, 11.6), f.p(x + 2.2, 11.6), f.p(x, 14.0)], fill=INK)
    top = [('Conformity', GREEN, ['Sesuai dengan kriteria audit (conformity).', 'Memenuhi persyaratan.', 'Pengendalian berjalan sesuai ketentuan.'], c0, c1),
           ('Nonconformity', RED_INK, ['Tidak sesuai dengan kriteria audit (nonconformity).', 'Tidak memenuhi persyaratan.',
                                       'Pengendalian tidak berjalan sesuai ketentuan.'], c1, c2),
           ('Opportunity for improvement', INK, ['Menunjukkan peluang perbaikan (opportunity for improvement), jika kategori tersebut '
                                                 'digunakan dalam prosedur audit organisasi.'], c2, c3)]
    for head, col, lines, x0, x1 in top:
        y = f.para(x0 + 3.0, 20.0, head, 3.0, x1 - x0 - 5.0, 4.4, col, 680)
        y += 1.4
        for ln in lines:
            y = f.para(x0 + 3.0, y, ln, 2.3, x1 - x0 - 5.5, 3.65, INK, 430) + 1.6
    f.text(c0 + 3.0, 78.5, 'Klasifikasi', 2.6, INK, 650)
    f.text(c0 + 3.0, 88.0, 'Penjelasan', 2.0, GREY, 560)
    f.text(c0 + 3.0, 111.0, 'Contoh', 2.0, GREY, 560)
    bottom = [('Major Nonconformity', 'Ketidaksesuaian yang signifikan atau sistemik terhadap persyaratan audit.',
               'Tidak terdapat proses pengelolaan akses pengguna sama sekali.', c1, CMP_SPLIT),
              ('Minor Nonconformity', 'Ketidaksesuaian yang terbatas dan tidak menunjukkan kegagalan sistemik.',
               'Beberapa formulir persetujuan akses tidak lengkap.', CMP_SPLIT, c2),
              ('Opportunity for Improvement (opsional)', 'Saran peningkatan efektivitas pengendalian tanpa menyatakan adanya ketidaksesuaian.',
               'Mengembangkan dashboard monitoring akses.', c2, c3)]
    for head, expl, ex, x0, x1 in bottom:
        f.para(x0 + 2.6, 78.5, head, 2.4, x1 - x0 - 4.6, 3.4, RED_INK if 'Non' in head else INK, 680)
        f.para(x0 + 2.6, 88.0, expl, 2.15, x1 - x0 - 4.6, 3.35, INK, 430)
        f.para(x0 + 2.6, 111.0, ex, 2.15, x1 - x0 - 4.6, 3.35, (60, 58, 55), 430)
    return f


def draw_tent():
    f = Face('tent', PAPER)
    f.fibers(1100)
    f.text(6.0, 9.0, 'Agenda closing meeting', 3.2, INK, 680)
    f.hline(6.0, 92.0, 12.0, INK, 0.3)
    y = 17.0
    for label, body in AGENDA:
        f.para(6.0, y, label, 2.2, 25.0, 3.4, INK, 620)
        y2 = f.para(32.0, y, body, 2.2, 60.0, 3.4, INK, 420)
        y = max(y2, y + 3.4 * len(f.wrap(label, 2.2, 25.0, 620))) + 1.3
        f.hline(6.0, 92.0, y - 3.4 + 0.9, (200, 196, 186), 0.12)
    f.vline(95.5, 6.0, 79.0, (150, 146, 136), 0.2)
    f.text(99.0, 9.0, 'Hal yang perlu diperhatikan', 3.2, INK, 680)
    f.hline(99.0, 174.0, 12.0, INK, 0.3)
    y = 17.0
    for ln in CLOSING_NOTES:
        f.rect(99.0, y - 1.7, 100.6, y - 0.1, HEAT)
        y = f.para(102.6, y, ln, 2.2, 71.0, 3.4, INK, 420) + 1.6
    f.text(174.0, 80.0, '11_Onsite Audit slide 35, 37', 1.7, GREY, 480, anchor='rs')
    return f


def draw_print0():
    f = Face('print0', PAPER)
    f.fibers(700)
    f.text(6.0, 8.6, 'Contoh kesimpulan audit', 3.0, INK, 680)
    f.text(114.0, 8.6, '11_Onsite Audit slide 32 sampai 33', 1.7, GREY, 480, anchor='rs')
    f.hline(6.0, 114.0, 11.4, INK, 0.3)
    f.text(6.0, 16.0, 'Area yang diaudit', 2.0, GREY, 600)
    f.text(60.0, 16.0, 'Hasil', 2.0, GREY, 600)
    f.hline(6.0, 114.0, 17.6, (150, 146, 136), 0.15)
    y = 22.2
    for area, res in CONCLUSION:
        f.text(6.0, y, area, 2.3, INK, 520)
        y2 = f.para(60.0, y, res, 2.3, 54.0, 3.5, RED_INK if 'ketidaksesuaian' in res else INK, 600 if 'ketidaksesuaian' in res else 430)
        y = y2 + 1.4
        f.hline(6.0, 114.0, y - 3.5 + 0.6, (205, 201, 191), 0.12)
    f.hline(6.0, 114.0, 69.0, INK, 0.25)
    f.para(6.0, 74.6, 'Kesimpulan tidak boleh sekadar menghitung jumlah temuan.', 2.5, 108.0, 3.8, INK, 640)
    return f


def draw_print1():
    f = Face('print1', PAPER)
    f.fibers(700)
    f.text(6.0, 9.2, 'Verification of corrective action', 3.4, INK, 680)
    f.text(114.0, 14.4, '9_Tahapan Audit slide 39', 1.7, GREY, 480, anchor='rs')
    f.hline(6.0, 114.0, 16.2, INK, 0.3)
    f.para(6.0, 21.6, 'Auditor memeriksa apakah tindakan korektif telah dilaksanakan dan efektif.', 2.6, 108.0, 3.9, INK, 450)
    f.text(97.0, 34.4, 'Hasil', 2.0, GREY, 600)
    for k in range(3):
        y = 38.0 + k * 13.0
        f.frame(6.0, y, 114.0, y + 11.0, (165, 161, 151), 0.18)
        f.dashed([(9.0, y + 7.6), (90.0, y + 7.6)], (180, 176, 166, 255), 0.15, 0.8, 0.8)
        f.frame(99.0, y + 3.0, 104.0, y + 8.0, INK, 0.3)
    return f


def draw_card(i):
    f = Face('card%d' % i, PAPER)
    f.fibers(80)
    bad = i in MARKED
    f.text(15.0, 6.4, 'Akun administrator', 1.75, GREY, 560, anchor='ms')
    f.text(15.0, 25.0, '%02d' % (i + 1), 11.0, INK, 700, anchor='ms', record=False)
    f.text(15.0, 33.0, 'Belum' if bad else 'Telah', 2.1, INK, 640, anchor='ms', record=False)
    f.text(15.0, 36.6, 'menggunakan MFA', 2.1, INK, 480, anchor='ms', record=False)
    PRINTED.append('Belum menggunakan MFA' if bad else 'Telah menggunakan MFA')
    f.rect(3.0, 41.5, 27.0, 44.5, HEAT if bad else GREEN)
    return f


def draw_guide():
    f = Face('guide', (247, 246, 241))
    f.frame(1.5, 1.5, 108.5, 68.5, GREEN, 0.5)
    f.text(6.0, 9.6, 'Teknik sampling', 3.4, INK, 680)
    f.text(104.0, 9.6, '10_Audit Planning slide 37', 1.7, GREY, 480, anchor='rs')
    f.hline(6.0, 104.0, 12.4, INK, 0.3)
    y = 18.6
    for tech, expl in SAMPLING:
        f.text(6.0, y, tech, 2.6, INK, 650)
        y2 = f.para(47.0, y, expl, 2.6, 58.0, 3.9, INK, 430)
        y = max(y + 3.9, y2) + 5.0
        f.hline(6.0, 104.0, y - 4.6, (210, 206, 196), 0.15)
    return f


# Atlas assembly ------------------------------------------------------------------------------------------------
def build():
    import numpy as np
    from PIL import Image, ImageDraw
    os.makedirs(OUT, exist_ok=True)
    faces = [draw_cap(i) for i in range(4)] + [draw_legend(), draw_nameplate(), draw_apron(), draw_liner(), draw_report(),
             draw_note(), draw_flap_top(), draw_flap_in(), draw_comparator(), draw_tent(), draw_print0(), draw_print1(), draw_guide()]
    faces += [draw_station(i) for i in range(5)] + [draw_card(i) for i in range(10)]
    check_sources()
    imgs = {a: Image.new('RGB', (AT, AT), PAPER) for a in ('kit', 'pa', 'pb')}
    mr = np.zeros((AT, AT, 3), np.uint8)
    mr[..., 1] = 200
    for name, (rgb, rough, metal) in SWATCH_SPEC.items():
        _, x, y, w, h = CELLS[name]
        sw = Image.new('RGB', (w, h), rgb)
        if metal:
            sw = brushed(sw, 5.0, len(name))
        elif name in ('board', 'felt', 'rubber', 'enamel'):
            sw = brushed(sw, 2.0, len(name))
        imgs['kit'].paste(sw, (x, y))
        mr[y:y + h, x:x + w, 1] = int(rough * 255)
        mr[y:y + h, x:x + w, 2] = int(metal * 255)
    for f in faces:
        atlas, x, y, w, h = CELLS[f.name]
        im = f.out()
        if f.name in ('legend', 'nameplate', 'apron'):
            im = brushed(im, 2.0, 3)
        imgs[atlas].paste(im, (x, y))
        if atlas == 'kit':
            a = np.asarray(im).astype(np.float32)
            if f.name in ('legend', 'nameplate', 'apron'):
                base = np.array(BRASS if f.name != 'apron' else (139, 148, 150), np.float32)
                ink = np.clip((np.abs(a - base).sum(-1) - 60) / 120, 0, 1)
                mr[y:y + h, x:x + w, 1] = (255 * (0.35 + 0.25 * ink)).astype(np.uint8)
                mr[y:y + h, x:x + w, 2] = (255 * (1 - ink)).astype(np.uint8)
            else:
                mr[y:y + h, x:x + w, 1] = int((0.45 if f.name.startswith(('cap', 'st')) else 0.9) * 255)
                mr[y:y + h, x:x + w, 2] = 0
    for a, name in (('kit', 'b6_kit.jpg'), ('pa', 'b6_print_a.jpg'), ('pb', 'b6_print_b.jpg')):
        imgs[a].save(os.path.join(OUT, name), quality=86, subsampling=0 if a != 'kit' else 2)
        print('wrote', name)
    Image.fromarray(mr).resize((1024, 1024), Image.BILINEAR).save(os.path.join(OUT, 'b6_kit_mr.png'))
    print('wrote b6_kit_mr.png')


if __name__ == '__main__':
    build()
