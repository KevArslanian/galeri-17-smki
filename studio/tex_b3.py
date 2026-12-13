"""Room B3 textures (system python3, Pillow) and the atlas layout shared with studio/rooms/b3.py.

b3_folio.jpg  93 folio cells (side label 136 x 38 mm + spine label 96 x 8 mm) and four pressboard swatches
b3_print.jpg  SoA sheet (Template SoA sheet 1), four rail index cards, B35 status card, base plate
b3_docs.jpg   B33 control sheets A.8.17 (under, revealed by LiftFolio) and A.8.5 (top page), B36 practice folio
              pages and cover, swatches
Run: python3 studio/tex_b3.py

Every printed string is quoted from data/annex.json or ../work/text.json; check_sources() fails the run if a
quoted string is not found in its source. Only generic labels are added (Kutipan sumber, Penalaran, Folio
latihan, Sumber: ...). Blender imports this module for the layout only, so Pillow is loaded inside main().
"""
import json, os, re, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'tex')
AT = 2048

# Folio atlas: 6 x 16 cells of 341 x 128 px; cells 0..92 are folios in annex.json order, 93..95 hold swatches.
COLS, CW, CH = 6, 341, 128
LABEL_MM = (136.0, 38.0)     # side label (both faces)
SPINE_MM = (96.0, 8.0)       # spine label, stored horizontally, text runs along the 96 mm
THEMES = ['Organisasi', 'Orang', 'Fisik', 'Teknologi']
THEME_EN = ['Organizational', 'People', 'Physical', 'Technological']
PRESS = ['#56636F', '#2F6152', '#A3865A', '#3C3F42']


def cell(i):
    return (i % COLS) * CW, (i // COLS) * CH


def folio_label_px(i):
    x, y = cell(i)
    return x + 2, y + 2, CW - 4, 94


def folio_spine_px(i):
    x, y = cell(i)
    return x + 2, y + 99, CW - 4, 27


def swatch_px(t, kind):
    """Pressboard swatch ('plain') or edge stripe ('edge') for theme t, inside cells 93..95."""
    x0 = cell(93)[0] + t * 255
    y0 = cell(93)[1]
    return (x0 + 6, y0 + 6, 243, 52) if kind == 'plain' else (x0 + 6, y0 + 70, 243, 52)


# Print atlas (b3_print.jpg)
SOA_MM = (297.0, 210.0)
P_SOA = (0, 0, 2048, 1448)
CARD_MM = [(120.0, 44.0), (60.0, 44.0), (100.0, 44.0), (120.0, 44.0)]
P_CARDS = [(0, 1452, 600, 220), (604, 1452, 300, 220), (908, 1452, 500, 220), (1412, 1452, 600, 220)]
STATUS_MM = (64.0, 180.0)
P_STATUS = (0, 1676, 576, 205)          # stored rotated: image x runs along the card's 180 mm (top of card = left)
PLATE_MM = (300.0, 18.0)
P_PLATE = (580, 1676, 1200, 72)
P_PAPER = (1784, 1676, 120, 120)

# Docs atlas (b3_docs.jpg)
SHEET_MM = (210.0, 297.0)
D_SHEET = (0, 0, 840, 1188)             # A.8.17, 4 px per mm
D_TOP = (0, 1192, 605, 856)             # A.8.5, 2.9 px per mm (lies face down while LiftFolio is held)
CLAMP_MM = 12.0                         # the spring bar covers the left 12 mm of both sheets
A5_MM = (148.0, 210.0)
D_LEFT = (844, 0, 829, 1176)
D_RIGHT = (844, 1180, 474, 672)
COVER_MM = (154.0, 216.0)
D_COVER = (1322, 1180, 385, 540)
D_PAPER = (1711, 1180, 128, 128)
D_KRAFT = (1711, 1312, 128, 128)
D_CLOTH = (1711, 1444, 128, 128)

# SoA table geometry on the sheet (mm from the top-left corner); shared with the plate in b3.py.
SOA_COLS = [10.0, 34.0, 70.0, 108.0, 146.0, 238.0, 287.0]
SOA_TOP, SOA_HEAD = 26.0, 18.0
SOA_EMPTY, SOA_NEMPTY = 22.0, 3


def uv(rect, inset=1.0):
    """(u0, v0, u1, v1) in UV space (v up) for a pixel rect (x, y, w, h), inset by `inset` px."""
    x, y, w, h = rect
    return (x + inset) / AT, 1 - (y + h - inset) / AT, (x + w - inset) / AT, 1 - (y + inset) / AT


def clean(s):
    return ''.join(c for c in s if unicodedata.category(c)[0] != 'C').strip()


def annex():
    with open(os.path.join(ROOT, 'data', 'annex.json')) as fh:
        a = json.load(fh)
    for x in a:
        for k in ('title', 'title_id', 'text', 'code'):
            x[k] = clean(x[k])
    return a


# Quoted text -------------------------------------------------------------------------------------------

SRC_TEMPLATE = 'Lampiran Tugas/Latihan SoA/Template SoA.xlsx'
SRC_CASE = 'Lampiran Tugas/Latihan SoA/Studi Kasus Perancangan Statement of Applicability.pdf'
SRC_ANNEX68 = '04 Pertemuan 4-6/Annex 6-8/Materi - Annex 6-8.pdf'

SOA_TITLE = 'Statement of Applicability (SoA) untuk "FintechPintar"'
SOA_HEADERS = ['No. Kontrol', 'Tema Kontrol', 'Nama Kontrol (ISO 27001:2022)', 'Status (Applicable / Not Applicable)',
               'Justifikasi Kelayakan (Rationale)', 'Status Implementasi Saat Ini']
SOA_ROW = ['A.8.5', 'Technological Controls', 'Secure authentication', 'Applicable']
SOA_JUST = [
    '1. Terjadi gap keamanan di mana beberapa akun administratif (root account) AWS belum menggunakan Multi-Factor Authentication (MFA).',
    '2. Ditemukan insiden pengembang mengunggah API Keys ke repositori publik, yang menunjukkan kelemahan manajemen identitas dan kredensial akses.',
    '3. FintechPintar memproses data sensitif nasabah dan transaksi finansial, sehingga mekanisme autentikasi yang kuat menjadi syarat wajib untuk mencegah akses tanpa hak (unauthorized access).',
]
SOA_IMPL = 'Sebagian Diterapkan (MFA sudah aktif pada beberapa layanan internal seperti email, tetapi belum diwajibkan di tingkat AWS root dan repositori GitHub)'
STATUS = ['Belum Diterapkan', 'Sebagian Diterapkan', 'Sudah Diterapkan Penuh']
STATUS_HEAD = 'Status Implementasi Saat Ini'

CASE_TITLE = 'Studi Kasus Perancangan Statement of Applicability (SoA) untuk "FintechPintar"'
CASE = [
    ('h', '1. Latar Belakang Perusahaan (FintechPintar)'),
    ('p', 'FintechPintar adalah perusahaan startup teknologi finansial (peer-to-peer lending) yang sedang berkembang pesat di Jakarta.'),
    ('p', '... memproses data pribadi sensitif (KTP, NPWP, slip gaji, rekam jejak keuangan) serta transaksi finansial bernilai tinggi ...'),
    ('h', '2. Profil Aset dan Infrastruktur Teknologi'),
    ('b', 'Arsitektur Sistem: Menggunakan pendekatan cloud-native dengan menumpang pada infrastruktur AWS (Amazon Web Services) di region Jakarta.'),
    ('b', '35 orang karyawan bekerja dengan model hybrid (kantor dan remote dari rumah).'),
    ('b', 'Tim pengembang (developers) sebanyak 12 orang menggunakan laptop pribadi maupun inventaris kantor.'),
    ('b', 'Tim Customer Service (CS) sebanyak 8 orang melayani aduan nasabah melalui kanal chat dan telepon.'),
    ('h', '3. Daftar Skenario Risiko & Kondisi Riil'),
    ('k', '1. Kasus Kendali Akses & Perangkat Bergerak (Remote Working):'),
    ('c', 'Kondisi: Karyawan sering bekerja dari kafe menggunakan jaringan Wi-Fi publik, dan beberapa staf pemasaran membawa perangkat tablet pribadi yang berisi data kontak prospek nasabah tanpa perlindungan enkripsi disk penuh.'),
    ('k', '2. Kasus Keamanan Cloud & Manajemen Aset:'),
    ('c', 'Kondisi: Sebagian besar server dan basis data berada di AWS. Beberapa akun administratif (root accounts) tidak menggunakan autentikasi multifaktor (MFA), dan kunci akses (API Keys) pernah tidak sengaja terunggah ke repositori publik di GitHub oleh pengembang junior.'),
    ('k', '3. Kasus Keamanan Fisik:'),
    ('c', 'Kondisi: Kantor pusat FintechPintar menyewa satu lantai di gedung perkantoran bersama (coworking space). Area server utama dikunci, tetapi pintu masuk ruang kerja terbuka bebas untuk umum pada jam operasional, dan staf kebersihan (cleaning service) memiliki akses tanpa pengawasan ke meja kerja di luar jam kantor.'),
    ('k', '4. Kasus Manajemen Insiden & Kepatuhan Hukum:'),
    ('c', 'Kondisi: Tahun lalu, perusahaan pernah mengalami kebocoran data ringan akibat serangan phishing yang menargetkan staf CS, namun manajemen tidak melaporkannya kepada otoritas karena menganggap dampaknya kecil. Perusahaan juga belum memiliki prosedur formal untuk menangani permintaan penghapusan data sesuai UU Pelindungan Data Pribadi (UU PDP).'),
    ('k', '5. Kasus Keamanan Hubungan dengan Pemasok (Supplier):'),
    ('c', 'Kondisi: FintechPintar mengintegrasikan API dari 4 vendor pihak ketiga yang berbeda. Tidak ada perjanjian tingkat layanan (SLA) atau klausul audit keamanan siber yang mengikat dalam kontrak kerja sama dengan para vendor tersebut.'),
]
PURPOSE_85 = 'To ensure a user or an entity is securely authenticated, when access to systems, applications and services is granted.'
NOTE_85 = 'Apabila disyaratkan oleh kebijakan pengendalian akses, akses ke sistem dan aplikasi harus dikendalikan dengan prosedur logon yang aman.'
PURPOSE_817 = 'To enable the correlation and analysis of security-related events and other recorded data, and to support investigations into information security incidents.'
NOTE_817 = 'Waktu (clock) dari seluruh sistem informasi yang relevan dalam sebuah organisasi atau domain keamanan informasi harus disinkronisasikan dengan sebuah sumber referensi waktu.'


def _norm(s):
    return re.sub(r'\s+', ' ', s.replace('&amp;', '&')).strip().lower()


def check_sources():
    with open(os.path.join(ROOT, '..', 'work', 'text.json')) as fh:
        T = json.load(fh)
    hay = {k: _norm(' '.join(map(str, v))) for k, v in T.items()}
    need = [(SRC_TEMPLATE, s) for s in [SOA_TITLE] + SOA_HEADERS + SOA_ROW + SOA_JUST + [SOA_IMPL]]
    need += [(SRC_CASE, s) for s in [CASE_TITLE] + STATUS]
    need += [(SRC_CASE, t.strip('. ')) for k, t in CASE for t in t.split('...') if t.strip(' .')]
    # The slide sets the Purpose sentence in a column beside a diagram label, so the extracted text interleaves
    # them; check its four printed lines in order instead of the joined sentence.
    need += [(SRC_ANNEX68, NOTE_85)] + [(SRC_ANNEX68, f) for f in (
        'To ensure a user or an entity is', 'securely authenticated, when access to systems,', 'applications and services is granted.')]
    need += [(SRC_ANNEX68, NOTE_817)] + [(SRC_ANNEX68, f) for f in (
        'To enable the correlation and', 'analysis of security-related events and other',
        'recorded data, and to support investigations', 'into information security incidents.')]
    assert ' '.join(f for f in ('To enable the correlation and', 'analysis of security-related events and other',
                                'recorded data, and to support investigations', 'into information security incidents.')) == PURPOSE_817
    missing = [(f.split('/')[-1], s) for f, s in need if _norm(s) not in hay[f]]
    for f, s in missing:
        print('NOT IN SOURCE', f, '|', s)
    assert not missing, 'printed text must be quoted from the sources'
    print('sources ok:', len(need), 'strings')


# Drawing ----------------------------------------------------------------------------------------------

def main():
    import random
    from PIL import Image, ImageFilter
    import sys
    sys.path.insert(0, HERE)
    from textures_card import Sheet, font

    INK, PAPER, GREY, DARK = (28, 28, 30), (243, 241, 234), (85, 88, 90), (58, 61, 64)
    HEADBG = (227, 224, 214)

    def rgb(h):
        h = h.lstrip('#')
        return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

    def fnt(sheet, cap, weight):
        return font(cap / 0.727 * sheet.k, weight)

    def width(sheet, s, cap, weight):
        return fnt(sheet, cap, weight).getlength(s) / sheet.k

    def wrap(sheet, s, cap, weight, w):
        out, line = [], ''
        for word in s.split(' '):
            t = (line + ' ' + word).strip()
            if width(sheet, t, cap, weight) <= w or not line:
                line = t
            else:
                out.append(line)
                line = word
        if line:
            out.append(line)
        return out

    def para(sheet, x, y, s, cap, weight, w, fill, lead=1.32, indent=0.0):
        """Wrapped paragraph; y is the first baseline. Returns the baseline after the last line.
        lead is the line pitch in ems (em = cap / 0.727 for Inter)."""
        lines = wrap(sheet, s, cap, weight, w - indent)
        for j, ln in enumerate(lines):
            sheet.text(x + (indent if j else 0), y, ln, cap, fill, weight)
            y += cap / 0.727 * lead
        return y

    def grain(sheet, n, seed, tone, alpha, length=(0.3, 1.6)):
        import math
        rnd = random.Random(seed)
        W, H = sheet.img.width / sheet.k, sheet.img.height / sheet.k
        for _ in range(n):
            x, y = rnd.uniform(0, W), rnd.uniform(0, H)
            a, L = rnd.uniform(0, math.pi), rnd.uniform(*length)
            sheet.line([(x, y), (x + L * math.cos(a), y + L * math.sin(a))], tone + (alpha,), 0.04)

    def out(sheet, w, h):
        return sheet.img.resize((w, h), Image.LANCZOS)

    A = annex()
    themes = [THEMES.index(x['theme']) for x in A]

    # Folio atlas ---------------------------------------------------------------------------------------
    atlas = Image.new('RGB', (AT, AT), (200, 196, 186))
    fit = []
    for i, x in enumerate(A):
        t = themes[i]
        code = 'A.' + x['code']
        lab = Sheet(LABEL_MM[0], LABEL_MM[1], (CW - 4) * 2, PAPER)
        grain(lab, 160, i, (120, 110, 95), 14)
        lab.rect(0, 0, 2.2, LABEL_MM[1], rgb(PRESS[t]))
        lab.text(5.0, 11.6, code, 8.0, INK, 760)
        lab.text(LABEL_MM[0] - 4.0, 6.4, THEMES[t], 2.6, GREY, 520, anchor='rs')
        for cap_id, cap_en in ((3.8, 3.2), (3.5, 3.0), (3.2, 2.8), (2.9, 2.6), (2.6, 2.4)):
            l1 = wrap(lab, x['title_id'], cap_id, 600, LABEL_MM[0] - 9)
            l2 = wrap(lab, x['title'], cap_en, 430, LABEL_MM[0] - 9)
            b_id = [11.6 + 3.2 + cap_id + k * cap_id * 1.45 for k in range(len(l1))]
            b_en = [b_id[-1] + cap_id * 0.45 + 1.0 + cap_en + k * cap_en * 1.45 for k in range(len(l2))]
            if len(l1) <= 2 and len(l2) <= 2 and b_en[-1] <= LABEL_MM[1] - 1.8:
                break
        else:
            raise AssertionError('label text does not fit: ' + code)
        for ln, yy in zip(l1, b_id):
            lab.text(5.0, yy, ln, cap_id, INK, 600)
        for ln, yy in zip(l2, b_en):
            lab.text(5.0, yy, ln, cap_en, GREY, 430)
        fit.append(cap_id)
        lx, ly, lw, lh = folio_label_px(i)
        atlas.paste(out(lab, lw, lh), (lx, ly))
        sp = Sheet(SPINE_MM[0], SPINE_MM[1], (CW - 4) * 3, PAPER)
        grain(sp, 60, 500 + i, (120, 110, 95), 14)
        sp.rect(0, 0, 0.6, SPINE_MM[1], rgb(PRESS[t]))
        sp.rect(SPINE_MM[0] - 0.6, 0, SPINE_MM[0], SPINE_MM[1], rgb(PRESS[t]))
        sp.text(4.0, SPINE_MM[1] / 2 + 2.6, code, 5.2, INK, 760)
        sp.rect(4.0 + width(sp, code, 5.2, 760) + 3.0, SPINE_MM[1] / 2 - 0.15, SPINE_MM[0] - 4.0, SPINE_MM[1] / 2 + 0.15, INK + (90,))
        sx, sy, sw, sh = folio_spine_px(i)
        atlas.paste(out(sp, sw, sh), (sx, sy))
    for t in range(4):
        col = rgb(PRESS[t])
        x0, y0, w0, h0 = swatch_px(t, 'plain')
        pb = Sheet(60, 60 * h0 / w0, w0 * 2, col)
        grain(pb, 700, 900 + t, tuple(max(0, c - 22) for c in col), 60, (0.2, 1.0))
        grain(pb, 300, 950 + t, tuple(min(255, c + 18) for c in col), 40, (0.2, 0.8))
        atlas.paste(out(pb, w0, h0), (x0, y0))
        x0, y0, w0, h0 = swatch_px(t, 'edge')
        ed = Sheet(8, 8 * h0 / w0, w0 * 2, PAPER)
        ed.rect(0, 0, 1.2, 99, col)
        ed.rect(6.8, 0, 8, 99, col)
        for k in range(1, 14):
            xx = 1.2 + k * 0.4
            ed.rect(xx, 0, xx + 0.05, 99, (210, 206, 196))
        atlas.paste(out(ed, w0, h0), (x0, y0))
    print('folio title_id cap sizes used:', {c: fit.count(c) for c in sorted(set(fit))})
    atlas.save(os.path.join(OUT, 'b3_folio.jpg'), quality=90, subsampling=0)
    print('wrote b3_folio.jpg')

    # Print atlas ---------------------------------------------------------------------------------------
    pr = Image.new('RGB', (AT, AT), PAPER)
    s = Sheet(SOA_MM[0], SOA_MM[1], P_SOA[2], PAPER)
    grain(s, 5000, 31, (120, 110, 95), 9)
    s.text(10, 18.5, SOA_TITLE, 4.0, INK, 700)
    C = SOA_COLS
    top, head = SOA_TOP, SOA_HEAD
    s.rect(C[0], top, C[-1], top + head, HEADBG)
    for j, h in enumerate(SOA_HEADERS):
        yy = top + 4.6
        for ln in wrap(s, h, 2.6, 700, C[j + 1] - C[j] - 4):
            s.text(C[j] + 2, yy, ln, 2.6, INK, 700)
            yy += 4.1
    row_top = top + head
    cap, lead = 2.5, 4.05
    cells = [[SOA_ROW[0]], [SOA_ROW[1]], [SOA_ROW[2]], [SOA_ROW[3]], SOA_JUST, [SOA_IMPL]]
    bottoms = []
    for j, items in enumerate(cells):
        yy = row_top + 5.0
        for it in items:
            lines = wrap(s, it, cap, 430 if j != 0 else 650, C[j + 1] - C[j] - 4)
            for k, ln in enumerate(lines):
                ind = 3.2 if (j == 4 and k) else 0.0
                s.text(C[j] + 2 + ind, yy, ln, cap, INK, 430 if j != 0 else 650)
                yy += lead
            yy += 1.2
        bottoms.append(yy)
    row_h = max(bottoms) - row_top + 1.0
    ex_bottom = row_top + row_h
    y_end = ex_bottom + SOA_NEMPTY * SOA_EMPTY
    for yy in [top, top + head] + [ex_bottom + k * SOA_EMPTY for k in range(SOA_NEMPTY + 1)]:
        s.rect(C[0], yy - (0.25 if yy == top + head else 0.12), C[-1], yy + (0.25 if yy == top + head else 0.12), INK)
    for xx in C:
        s.rect(xx - 0.12, top, xx + 0.12, y_end, INK)
    s.text(10, 204, 'Sumber: Template SoA.xlsx, sheet 1 (baris contoh)', 2.0, GREY, 450)
    pr.paste(out(s, P_SOA[2], P_SOA[3]), P_SOA[:2])
    print('SoA example row bottom', round(ex_bottom, 1), 'mm, table bottom', round(y_end, 1), 'mm')
    with open(os.path.join(OUT, 'b3_soa_layout.json'), 'w') as fh:
        json.dump({'example_bottom_mm': ex_bottom, 'table_bottom_mm': y_end}, fh)
    # rail index cards
    a_counts = [themes.count(t) for t in range(4)]
    for t in range(4):
        w, h = CARD_MM[t]
        c = Sheet(w, h, P_CARDS[t][2] * 2, PAPER)
        grain(c, 400, 70 + t, (120, 110, 95), 12)
        c.rect(0, 0, 3.0, h, rgb(PRESS[t]))
        nums = [x['code'] for x in A if THEMES.index(x['theme']) == t]
        rng = f'{nums[0]} sampai {nums[-1]}'
        if w >= 90:
            c.text(7, 27.5, f'A.{5 + t}', 15.0, INK, 780)
            x2 = 7 + width(c, f'A.{5 + t}', 15.0, 780) + 6
            c.text(x2, 11.5, THEME_EN[t], 4.2, INK, 700)
            c.text(x2, 18.6, THEMES[t], 4.2, INK, 430)
            c.text(x2, 29.0, f'{a_counts[t]} kontrol', 4.6, INK, 760)
            c.text(x2, 36.4, rng, 3.6, GREY, 520)
        else:
            c.text(6, 15.5, f'A.{5 + t}', 11.5, INK, 780)
            c.text(6, 23.0, f'{THEME_EN[t]} · {THEMES[t]}', 3.2, INK, 600)
            c.text(6, 30.0, f'{a_counts[t]} kontrol', 4.2, INK, 760)
            c.text(6, 37.0, rng, 3.2, GREY, 520)
        pr.paste(out(c, P_CARDS[t][2], P_CARDS[t][3]), P_CARDS[t][:2])
    # B35 status card (portrait), stored rotated so its top is at the image left
    w, h = STATUS_MM
    c = Sheet(w, h, P_STATUS[3] * 3, PAPER)
    grain(c, 500, 80, (120, 110, 95), 12)
    c.text(4, 9.5, 'Status Implementasi', 3.4, INK, 700)
    c.text(4, 15.2, 'Saat Ini', 3.4, INK, 700)
    c.rect(4, 19.0, w - 4, 19.35, INK)
    park, step = 60.0, 25.0
    dash = 1.2
    for k in range(int((w - 24) / (2 * dash))):
        xx = 20 + k * 2 * dash
        c.rect(xx, park - 6, xx + dash, park - 5.8, GREY)
        c.rect(xx, park + 5.8, xx + dash, park + 6, GREY)
    c.rect(20, park - 6, 20.2, park + 6, GREY)
    c.rect(w - 4.2, park - 6, w - 4, park + 6, GREY)
    for k, lab in enumerate(STATUS):
        yy = park + step * (k + 1)
        c.rect(14.5, yy - 0.2, 20.0, yy + 0.2, INK)
        lines = [lab] if width(c, lab, 3.2, 600) <= w - 25 else wrap(c, lab, 3.2, 600, w - 25)
        if len(lines) == 1:
            c.text(22, yy + 1.6, lines[0], 3.2, INK, 600)
        else:
            c.text(22, yy - 0.9, lines[0], 3.2, INK, 600)
            c.text(22, yy + 4.3, lines[1], 3.2, INK, 600)
    card = out(c, P_STATUS[3], P_STATUS[2]).rotate(90, expand=True)
    pr.paste(card, P_STATUS[:2])
    # base plate
    w, h = PLATE_MM
    c = Sheet(w, h, P_PLATE[2] * 2, (217, 214, 204))
    c.text(w / 2, 11.4, 'ISO/IEC 27001:2022 · Annex A · Tabel A.1 · 93 kontrol dalam 4 tema', 4.5, INK, 650, anchor='ms')
    pr.paste(out(c, P_PLATE[2], P_PLATE[3]), P_PLATE[:2])
    pr.save(os.path.join(OUT, 'b3_print.jpg'), quality=90, subsampling=0)
    print('wrote b3_print.jpg')

    # Docs atlas ----------------------------------------------------------------------------------------
    dc = Image.new('RGB', (AT, AT), PAPER)
    def control_sheet(code, purpose, note, slide_page, rect):
        x = next(c for c in A if c['code'] == code)
        w, h = SHEET_MM
        s = Sheet(w, h, rect[2] * 2, PAPER)
        grain(s, 4000, 41, (120, 110, 95), 10)
        L = CLAMP_MM + 14
        s.text(L, 24, 'Annex A · Tema Teknologi (Technological)', 3.4, DARK, 600)
        s.text(L, 48, 'A.' + x['code'], 14.0, INK, 780)
        s.text(L, 61, x['title'], 6.0, INK, 700)
        s.text(L, 71, x['title_id'], 4.6, INK, 450)
        s.rect(L, 77, w - 14, 77.4, INK)
        s.text(L, 87, 'Control', 3.4, DARK, 700)
        y = para(s, L, 94.5, x['text'], 3.6, 450, w - 14 - L, INK)
        s.text(L, y + 4.5, 'Purpose', 3.4, DARK, 700)
        y = para(s, L, y + 12, purpose, 3.6, 450, w - 14 - L, INK)
        s.rect(L, y + 2, w - 14, y + 2.25, INK + (120,))
        y = para(s, L, y + 10, '– ' + note, 3.4, 430, w - 14 - L, INK, indent=3.2)
        s.text(L, 286, f'Sumber: Annex ISO-IEC 27001-2022.pdf hlm. {x["page"]} · Materi - Annex 6-8.pdf hlm. {slide_page}', 2.6, GREY, 450)
        dc.paste(out(s, rect[2], rect[3]), rect[:2])
        print('control sheet', code, 'text ends at', round(y, 1), 'mm')

    control_sheet('8.17', PURPOSE_817, NOTE_817, 52, D_SHEET)
    control_sheet('8.5', PURPOSE_85, NOTE_85, 37, D_TOP)
    # B36 left page
    w, h = A5_MM
    s = Sheet(w, h, D_LEFT[2] * 2, PAPER)
    grain(s, 3000, 51, (120, 110, 95), 10)
    m, cap, ld = 7.5, 2.4, 1.24
    s.text(m, 11, 'Kutipan sumber', 2.6, DARK, 700)
    s.rect(m, 13.2, w - m, 13.45, INK)
    y = para(s, m, 20.5, CASE_TITLE, 3.0, 700, w - 2 * m, INK, ld)
    for kind, txt in CASE:
        if kind == 'h':
            y = para(s, m, y + 2.2, txt, 2.6, 700, w - 2 * m, INK, ld)
        elif kind == 'k':
            y = para(s, m, y + 0.8, txt, cap, 650, w - 2 * m, INK, ld)
        elif kind == 'b':
            s.text(m + 1, y, '•', cap, INK, 600)
            y = para(s, m + 4, y, txt, cap, 430, w - 2 * m - 4, INK, ld)
        elif kind == 'c':
            y = para(s, m + 4, y, txt, cap, 430, w - 2 * m - 4, INK, ld)
        else:
            y = para(s, m, y, txt, cap, 430, w - 2 * m, INK, ld)
    s.text(m, 205, 'Sumber: Studi Kasus Perancangan Statement of Applicability.pdf hlm. 1 sampai 2', 2.0, GREY, 450)
    print('case page text ends at', round(y, 1), 'mm of', h)
    assert y < 201, 'case text overflows the A5 page'
    dc.paste(out(s, D_LEFT[2], D_LEFT[3]), D_LEFT[:2])
    # B36 right page: blank reasoning form
    s = Sheet(w, h, D_RIGHT[2] * 3, PAPER)
    grain(s, 1500, 61, (120, 110, 95), 10)
    s.text(9, 11, 'Penalaran', 2.8, DARK, 700)
    s.rect(9, 13.2, w - 9, 13.45, INK)
    y = 22
    for j, (hd, n) in enumerate(zip([SOA_HEADERS[0], SOA_HEADERS[2], SOA_HEADERS[3], SOA_HEADERS[4], SOA_HEADERS[5]], (1, 1, 1, 6, 2))):
        s.text(9, y, hd, 3.0, INK, 700)
        y += 4
        for k in range(n):
            y += 7.5
            s.rect(9, y, w - 9, y + 0.18, GREY)
        y += 9
    dc.paste(out(s, D_RIGHT[2], D_RIGHT[3]), D_RIGHT[:2])
    # B36 cover (kraft with a label)
    w, h = COVER_MM
    kraft = rgb('#8C7A5E')
    s = Sheet(w, h, D_COVER[2] * 2, kraft)
    grain(s, 9000, 71, tuple(c - 26 for c in kraft), 70, (0.3, 1.4))
    grain(s, 4000, 72, tuple(c + 20 for c in kraft), 50, (0.3, 1.2))
    lx, ly = (w - 90) / 2 + 6, 40
    s.rect(lx, ly, lx + 90, ly + 40, PAPER)
    s.text(lx + 6, ly + 15, 'Folio latihan', 6.0, INK, 700)
    s.text(lx + 6, ly + 25, 'Studi Kasus SoA · FintechPintar', 3.4, DARK, 520)
    dc.paste(out(s, D_COVER[2], D_COVER[3]), D_COVER[:2])
    # swatches
    for rect, col, n, seed in ((D_PAPER, PAPER, 300, 81), (D_KRAFT, kraft, 1400, 82), (D_CLOTH, rgb('#4A3F33'), 0, 83)):
        s = Sheet(20, 20, rect[2] * 2, col)
        if n:
            grain(s, n, seed, tuple(max(0, c - 24) for c in col), 60, (0.2, 1.0))
        else:
            for k in range(0, 100):
                s.rect(0, k * 0.2, 20, k * 0.2 + 0.05, (60, 52, 42))
                s.rect(k * 0.2, 0, k * 0.2 + 0.05, 20, (64, 55, 44))
        dc.paste(out(s, rect[2], rect[3]), rect[:2])
    dc.save(os.path.join(OUT, 'b3_docs.jpg'), quality=90, subsampling=0)
    print('wrote b3_docs.jpg')


if __name__ == '__main__':
    check_sources()
    main()
