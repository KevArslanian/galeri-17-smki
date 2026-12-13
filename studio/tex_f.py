"""Room F print atlas: the F02 evidence index card (ISO A7, 105 x 74 mm) and a plain orange patch that the
F02 closing line samples, so card and line share one material and one draw call.
All facts are verbatim from data/lesson/8.json (case P-17, fictional). Run: python3 studio/tex_f.py
Atlas layout (mm, origin top left): card face 0..105 x 0..74, paper gutter 74..75, orange patch 75..78.75.
"""
from PIL import Image, ImageChops, ImageDraw
from textures_card import Sheet, fibers, font, INK, PAPER, HEAT, RED_INK

CW, CH, AH = 105.0, 74.0, 78.75
PATCH_V = (75.0 + AH) / 2          # centre of the orange patch, for the line UVs


def ux(h):
    return 8.0 + 3.0 * h            # 3 mm per hour, 0 h at 8 mm from the left edge


def hatch(s, x0, y0, x1, y1, color, alpha, step_mm=0.9, w_mm=0.12):
    m = Image.new('L', s.img.size, 0)
    d = ImageDraw.Draw(m)
    (X0, Y0), (X1, Y1) = s.p(x0, y0), s.p(x1, y1)
    x = X0 - (Y1 - Y0)
    while x < X1:
        d.line([(x, Y1), (x + (Y1 - Y0), Y0)], fill=int(255 * alpha), width=max(1, int(w_mm * s.k)))
        x += step_mm * s.k
    clip = Image.new('L', s.img.size, 0)
    ImageDraw.Draw(clip).rectangle([X0, Y0, X1, Y1], fill=255)
    s.img.paste(Image.new('RGB', s.img.size, color), (0, 0), ImageChops.multiply(m, clip))


def wrap(text, cap, weight, width_mm, k):
    f = font(cap / 0.727 * k, weight)
    lines, cur = [], ''
    for w in text.split():
        nxt = (cur + ' ' + w).strip()
        if f.getlength(nxt) / k > width_mm and cur:
            lines.append(cur)
            cur = w
        else:
            cur = nxt
    return lines + [cur]


def index_card():
    s = Sheet(CW, AH, 2048, PAPER)
    fibers(s, 2400, 23)
    grey = INK + (150,)
    # Header and the red rule of an index card.
    s.text(6.0, 8.6, 'INDEKS BUKTI · KASUS P-17', 2.0, INK, 700, tracking=0.1)
    s.text(99.0, 8.6, 'LATIHAN FIKTIF', 1.4, RED_INK, 650, anchor='rs', tracking=0.14)
    s.rect(0.0, 10.9, CW, 11.12, RED_INK)

    # Section 1: the time line, 3 mm per hour, events from lesson 8 paragraph 1.
    s.text(6.0, 15.6, 'GARIS WAKTU', 1.25, grey, 650, tracking=0.14)
    hatch(s, ux(24), 24.5, ux(28), 27.5, HEAT, 0.55)
    s.d.rectangle([*s.p(ux(24), 24.5), *s.p(ux(28), 27.5)], outline=HEAT, width=max(1, int(0.12 * s.k)))
    s.rect(6.0, 25.6, 99.0, 26.4, HEAT)
    for h in range(31):
        ln = 1.4 if h % 6 == 0 else 0.8
        s.rect(ux(h) - 0.06, 25.6 - ln, ux(h) + 0.06, 25.6, INK + (200,))
    s.rect(ux(0) - 0.15, 25.6, ux(0) + 0.15, 29.6, INK)
    s.rect(ux(2) - 0.15, 23.2, ux(2) + 0.15, 26.4, INK)
    s.rect(ux(28) - 0.15, 25.6, ux(28) + 0.15, 29.6, INK)
    s.rect(ux(24) - 0.18, 17.2, ux(24) + 0.18, 29.0, HEAT)
    s.text(ux(2) + 0.6, 19.6, 'Persetujuan atasan', 1.7, INK, 500)
    s.text(ux(2) + 0.6, 22.6, '3 Mei pukul 10.00', 1.7, INK, 700)
    s.text(ux(24) - 0.6, 19.6, 'Batas 24 jam', 1.7, HEAT, 650, anchor='rs')
    s.text(ux(24) - 0.6, 22.6, '4 Mei pukul 08.00', 1.7, INK, 700, anchor='rs')
    s.text(ux(26), 22.6, '4 jam', 1.9, HEAT, 750, anchor='ms')
    s.text(ux(0) + 0.6, 31.0, '3 Mei pukul 08.00', 1.7, INK, 700)
    s.text(ux(0) + 0.6, 34.0, 'Pegawai berhenti · data SDM', 1.7, INK, 500)
    s.text(ux(28) - 0.6, 31.0, '4 Mei pukul 12.00', 1.7, INK, 700, anchor='rs')
    s.text(ux(28) - 0.6, 34.0, 'Log sistem: akun nonaktif', 1.7, INK, 500, anchor='rs')
    # Elapsed time from leaving to the log entry.
    dim = INK + (150,)
    s.rect(ux(0), 37.54, ux(28), 37.66, dim)
    for h in (0, 28):
        s.rect(ux(h) - 0.06, 36.7, ux(h) + 0.06, 38.5, dim)
    s.rect(ux(14) - 5.0, 36.4, ux(14) + 5.0, 38.8, PAPER)
    s.text(ux(14), 38.2, '28 jam', 1.5, INK, 650, anchor='ms')
    s.rect(6.0, 40.73, 99.0, 40.87, INK + (70,))

    # Section 2: the finding in the four elements of the lecture slide (lesson 8 paragraph 3).
    s.text(6.0, 45.0, 'RUMUSAN TEMUAN', 1.25, grey, 650, tracking=0.14)
    rows = [('Kriteria', 'Akun dinonaktifkan paling lambat 24 jam setelah pegawai berhenti.'),
            ('Kondisi', 'Log mencatat penonaktifan setelah 28 jam.'),
            ('Bukti', 'Data SDM dan log akun.'),
            ('Kesenjangan', 'Terlambat 4 jam dari batas.')]
    v = 49.6
    for label, text in rows:
        s.text(6.0, v, label, 1.6, INK, 650)
        for line in wrap(text, 1.6, 450, 99.0 - 25.0, s.k):
            s.text(25.0, v, line, 1.6, INK, 450)
            v += 3.5
        v += 0.7
    s.text(6.0, 71.4, 'Kasus ini hanya memuat satu akun, sehingga rumusan tersebut berlaku untuk akun P-17 saja.',
           1.15, INK + (190,), 450)

    s.rect(0.0, 75.0, CW, AH, HEAT)
    return s.save('f_index.jpg', 2048, quality=88)


if __name__ == '__main__':
    index_card()
