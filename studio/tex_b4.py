"""Room B4 textures (system python3, Pillow). Writes only b4_* files into studio/tex/.

b4_dial.png      desk clock dial, 90 x 90 mm, numerals and minute track
b4_strip.png     day-path strip, 08.00 to 15.30 at 60 mm per hour, orange route line
b4_ruler_color.jpg / b4_ruler_mr.png  300 x 36 mm steel ruler, 0 to 24 hours at 10 mm per hour, hole zone left blank
b4_core.jpg      cardboard tube with its spiral-wound seam (u around, v along)
b4_paper_n.jpg   tileable paper-fibre normal map (used with a texture transform)
b4_plan.jpg      A3 plan (420 x 297 mm): UDN case, methods, sampling, sample, schedule
b4_sheet_tujuan.jpg / _lingkup / _kriteria   A4 sheets of B42 (TOUR[4] steps 1 to 3)
b4_folder_program.jpg / _prosedur / _rencana  sample sheets inside the B45 folders (lesson section 2)
Every printed sentence is quoted verbatim from data/lesson/4.json, js/data/tour.js TOUR[4] or the slides
10_Audit Planning (../work/text.json). Nothing from the desk-4 lab answers (sorting sentences, session table,
the SIA row of slide 10) is printed.
Run: python3 studio/tex_b4.py
"""
import math, os, random
import numpy as np
from PIL import Image, ImageFilter
from textures_card import Sheet, fibers, font, INK, PAPER, HEAT, STEEL, OUT

GREY = (150, 146, 136)
SOFT = INK + (170,)
BAND = (229, 225, 214)
RULE = (196, 191, 178)


def dial():
    D = 90.0
    s = Sheet(D, D, 1536, PAPER)
    fibers(s, 2400, 51, alpha=8)
    c = D / 2
    for i in range(60):
        a = math.radians(i * 6)
        major = i % 5 == 0
        r0, r1 = (36.2, 42.2) if major else (40.0, 42.2)
        w = 0.55 if major else 0.2
        p0 = (c + r0 * math.sin(a), c - r0 * math.cos(a))
        p1 = (c + r1 * math.sin(a), c - r1 * math.cos(a))
        s.line([p0, p1], INK + (255,), w)
    s.d.ellipse([*s.p(c - 43.4, c - 43.4), *s.p(c + 43.4, c + 43.4)], outline=INK + (200,), width=max(1, int(0.18 * s.k)))
    for h in range(1, 13):
        a = math.radians(h * 30)
        r = 29.6
        s.text(c + r * math.sin(a), c - r * math.cos(a) + 2.55, str(h), 3.5, INK, 560, anchor='ms')
    s.save('b4_dial.png', 1536)


def strip():
    W, H = 466.0, 44.0
    s = Sheet(W, H, 2048, PAPER)
    fibers(s, 4200, 52, alpha=8)
    x0 = 8.0
    s.rect(0, 0, W, 0.5, INK)
    s.rect(0, H - 0.5, W, H, INK)
    s.rect(x0 - 3, 4, x0 + 450 + 3, 26, (226, 222, 211))
    s.rect(x0 - 3, 4, x0 + 450 + 3, 4.25, INK + (180,))
    s.rect(x0 - 3, 25.75, x0 + 450 + 3, 26, INK + (180,))
    s.rect(x0 - 3, 29.0, x0 + 450 + 3, 30.3, HEAT)
    for i in range(16):
        x = x0 + i * 30.0
        major = i % 2 == 0
        s.rect(x - 0.15, 32.0, x + 0.15, 32.0 + (6.0 if major else 3.4), INK)
        if major:
            s.text(x, 43.0, f'{8 + i // 2:02d}.00', 2.4, INK, 600, anchor='ms')
    s.rect(x0 + 450 - 0.15, 32.0, x0 + 450 + 0.15, 38.0, INK)
    s.save('b4_strip.png', 2048)


def core():
    n = 1024
    img = Image.new('RGB', (n, n), (186, 166, 132))
    a = np.asarray(img).astype(np.float32)
    rnd = np.random.default_rng(7)
    a *= (1 + rnd.normal(0, 0.018, (n, n, 1)))
    streak = rnd.normal(0, 1, (1, n, 1)).repeat(n, 0)
    a *= 1 + 0.012 * streak
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    px = img.load()
    for k in range(3):                       # spiral-wound ply seam, wraps around u
        for y in range(n):
            for w in range(-3, 4):
                x = int(y * 0.32 + k * n / 3 + w) % n
                shade = 0.72 if abs(w) <= 1 else 0.88
                r, g, b = px[x, y]
                px[x, y] = (int(r * shade), int(g * shade), int(b * shade))
    img.save(os.path.join(OUT, 'b4_core.jpg'), quality=88)
    print('wrote b4_core.jpg')


def paper_normal():
    n = 512
    rnd = np.random.default_rng(11)
    h = np.zeros((n, n), np.float32)
    for sigma, amp in ((0.9, 0.5), (2.2, 0.7), (5.0, 0.5)):
        z = Image.fromarray((rnd.random((n, n)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))
        z = np.asarray(z).astype(np.float32) / 255
        h += amp * (z - z.mean()) / (z.std() + 1e-6)
    fib = Image.new('L', (n, n), 0)
    from PIL import ImageDraw
    d = ImageDraw.Draw(fib)
    r = random.Random(3)
    for _ in range(900):
        x, y, ang, ln = r.uniform(0, n), r.uniform(0, n), r.uniform(0, math.pi), r.uniform(6, 26)
        for ox in (-n, 0, n):
            for oy in (-n, 0, n):
                d.line([(x + ox, y + oy), (x + ox + ln * math.cos(ang), y + oy + ln * math.sin(ang))], fill=90, width=1)
    f = np.asarray(fib.filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    h += 1.4 * f
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    k = 1.1
    nx, ny, nz = -gx * k, gy * k, np.ones_like(h)          # +Y up (glTF/OpenGL convention)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    out = np.dstack([nx / ln, ny / ln, nz / ln]) * 0.5 + 0.5
    Image.fromarray((out * 255).astype(np.uint8)).save(os.path.join(OUT, 'b4_paper_n.jpg'), quality=92, subsampling=0)
    print('wrote b4_paper_n.jpg')


def ruler():
    """Steel ruler print: ink engraving on brushed steel. The scale starts 26 mm in so the hanging hole stays clear.
    Base colour plus glTF metallicRoughness (G roughness, B metallic); ink is rough and not metallic."""
    L, Wd = 300.0, 36.0
    s = Sheet(L, Wd, 2048, STEEL)
    m = Sheet(L, Wd, 2048, (0, 90, 255))
    x0 = 26.0
    for h in range(0, 25):
        x = x0 + h * 10.0
        ln = 11.0 if h % 6 == 0 else (8.0 if h % 3 == 0 else 5.0)
        for t, c in ((s, INK), (m, (0, 170, 0))):
            t.rect(x - 0.15, 0.0, x + 0.15, ln, c)
        if h % 6 == 0:
            for t, c in ((s, INK), (m, (0, 170, 0))):
                t.text(x, 21.5, str(h), 4.6, c, 600, anchor='ms')
    for t, c in ((s, INK), (m, (0, 170, 0))):
        t.text(L - 6.0, 32.0, 'JAM', 3.0, c, 650, anchor='rs', tracking=0.4)
    # brushed streaks along the length: slight roughness variation in the metal
    rnd = np.random.default_rng(7)
    arr = np.asarray(m.img.resize((1024, int(round(m.img.height * 1024 / m.img.width))), Image.LANCZOS)).astype(np.float32)
    streak = rnd.normal(0, 1, (arr.shape[0], 1)) * 9 + rnd.normal(0, 3, arr.shape[:2])
    metal = arr[..., 2] > 128
    arr[..., 1] = np.where(metal, np.clip(arr[..., 1] + streak, 40, 150), arr[..., 1])
    s.save('b4_ruler_color.jpg', 2048)
    Image.fromarray(arr.astype(np.uint8)).save(os.path.join(OUT, 'b4_ruler_mr.png'))
    print('wrote b4_ruler_mr.png')


# Printed documents -------------------------------------------------------------------------------

SLIDE4 = ['Universitas Digital Nusantara (UDN) menggunakan Sistem Informasi Akademik (SIA) untuk mengelola data mahasiswa, dosen, nilai, jadwal kuliah, dan administrasi akademik.',
          'SIA dikelola oleh UPT Teknologi Informasi dengan dukungan tiga administrator. Saat ini terdapat sekitar 1.500 akun pengguna yang terdiri dari mahasiswa, dosen, staf, dan administrator.']
SLIDE5 = ('Pihak manajemen meminta audit internal karena terdapat beberapa kondisi:',
          ['Seorang pegawai yang sudah mengundurkan diri diduga masih memiliki akun aktif.',
           'Belum diketahui apakah seluruh akun administrator telah ditinjau secara berkala.',
           'Organisasi memiliki SOP pengelolaan akun, tetapi belum diketahui apakah pelaksanaannya konsisten.',
           'Catatan backup tersedia, tetapi belum diketahui apakah proses pemulihan data pernah diuji.',
           'Audit sebelumnya pernah mencatat masalah penonaktifan akun pegawai.'],
          'Auditor diberi waktu satu hari untuk melakukan pemeriksaan awal di UPT TIK.')
METHODS = [['Interview', 'Mengajukan pertanyaan kepada pihak terkait', 'Mewawancarai administrator mengenai prosedur penonaktifan akun'],
           ['Observation', 'Mengamati aktivitas atau proses secara langsung', 'Mengamati proses pemberian hak akses'],
           ['Document/record review', 'Memeriksa dokumen dan rekaman', 'Memeriksa formulir persetujuan akses dan daftar akun']]
SAMPLING = [['Random sampling', 'Memilih sampel secara acak'], ['Judgmental sampling', 'Memilih sampel berdasarkan pertimbangan auditor'],
            ['Risk-based sampling', 'Memilih sampel berdasarkan risiko'], ['Stratified sampling', 'Membagi populasi ke beberapa kelompok']]
SAMPLE = [('10', 'akun mahasiswa.'), ('10', 'akun dosen.'), ('5', 'akun staf.'), ('5', 'akun administrator.')]

SHEETS = {
    'tujuan': dict(title='Lembar 1 · Tujuan', src='10_Audit Planning slide 9',
                   lead='Tujuan audit menjelaskan hasil yang ingin dicapai melalui pemeriksaan pada kasus UDN.',
                   head='Contoh tujuan audit:',
                   items=['Menilai kesesuaian pengelolaan akun pengguna dengan kebijakan keamanan informasi.',
                          'Mengevaluasi pelaksanaan pencadangan dan pemulihan data.',
                          'Menilai penerapan pengendalian akses terhadap data akademik.',
                          'Mengevaluasi pengelolaan insiden keamanan informasi.'],
                   tail='Tujuan audit harus spesifik dan dapat diperiksa.',
                   # slide 10 without its first row: that row is the answer pair of the desk quiz
                   cols=(66, 112), thead=['Kurang tepat', 'Lebih tepat'], tsrc='10_Audit Planning slide 10',
                   rows=[['Memeriksa backup.', 'Menilai kesesuaian pelaksanaan pencadangan data akademik dengan prosedur yang ditetapkan.'],
                         ['Memastikan data aman.', 'Mengevaluasi penerapan kontrol untuk melindungi kerahasiaan dan integritas data akademik.']]),
    'lingkup': dict(title='Lembar 2 · Ruang lingkup', src='10_Audit Planning slide 29 sampai 31',
                    lead='Ruang lingkup membatasi unit, sistem, proses, pengguna, periode, lokasi, dan batasan pemeriksaan.',
                    first='Ruang lingkup audit menjelaskan batasan pemeriksaan.',
                    head='Ruang lingkup biasanya mencakup:',
                    items=['Unit organisasi yang diperiksa.', 'Sistem informasi yang diperiksa.', 'Proses yang diperiksa.',
                           'Lokasi pelaksanaan.', 'Periode yang diperiksa.', 'Jenis data atau aset informasi yang terkait.'],
                    thead_title='Contoh ruang lingkup audit SIA:', cols=(42, 136), thead=['Elemen', 'Ruang lingkup'],
                    rows=[['Organisasi', 'Universitas Digital Nusantara'], ['Unit', 'UPT Teknologi Informasi'],
                          ['Sistem', 'Sistem Informasi Akademik'], ['Proses', 'Pengelolaan akun dan hak akses'],
                          ['Pengguna', 'Mahasiswa, dosen, staf, administrator'], ['Periode', 'Januari–Oktober 2026'],
                          ['Lokasi', 'Pusat data dan kantor UPT TIK'], ['Batasan', 'Tidak melakukan pengujian penetrasi terhadap server produksi']],
                    note='Penting bagi auditor untuk menetapkan batasan pemeriksaan. Misalnya, auditor tidak boleh melakukan pengujian yang berpotensi mengganggu layanan produksi tanpa izin dan pengendalian yang memadai'),
    'kriteria': dict(title='Lembar 3 · Kriteria', src='10_Audit Planning slide 32 sampai 33',
                     lead='Kriteria adalah acuan pembanding bukti, misalnya kebijakan, SOP, dan ISO/IEC 27001.',
                     first='Kriteria audit merupakan acuan yang digunakan auditor untuk membandingkan bukti yang diperoleh.',
                     head='Sumber kriteria dapat berupa:',
                     items=['ISO/IEC 27001:2022.', 'Kebijakan keamanan informasi organisasi.', 'SOP dan prosedur internal.',
                            'Persyaratan hukum dan regulasi yang relevan.', 'Kontrak atau persyaratan lain yang disepakati.'],
                     thead_title='Contoh untuk audit pengelolaan akses:', cols=(40, 78, 60), thead=['Area', 'Kriteria audit', 'Contoh sumber'],
                     rows=[['Pemberian akses', 'Akses diberikan berdasarkan kebutuhan pekerjaan dan persetujuan', 'Kebijakan akses organisasi'],
                           ['Pengelolaan akun', 'Akun memiliki pemilik dan identitas yang jelas', 'SOP pengelolaan akun'],
                           ['Penonaktifan akun', 'Akun dinonaktifkan ketika tidak lagi diperlukan', 'SOP pengelolaan akun'],
                           ['Peninjauan akses', 'Hak akses ditinjau secara berkala', 'Kebijakan kontrol akses'],
                           ['Hak istimewa', 'Akses administrator dibatasi dan dikendalikan', 'ISO/IEC 27001 Annex A dan prosedur internal']]),
}

# Lesson section 2 only; the slide 8 table of 9_Tahapan Audit holds the sorting-game examples and stays off the desk.
FOLDERS = {
    'program': ('Program audit', 'Audit programme',
                'Audit programme adalah seluruh kegiatan audit dalam satu siklus audit: mengatur prioritas, cakupan, jadwal, dan sumber daya, dengan memperhatikan status proses, perubahan besar, serta ketidaksesuaian yang pernah ditemukan sebelumnya.',
                'Audit programme menjawab apa yang diaudit dan kapan.'),
    'prosedur': ('Prosedur audit', 'Audit procedure',
                 'Audit procedure adalah urutan langkah yang dipakai auditor untuk melaksanakan audit, mencakup peran dan tanggung jawab, kebutuhan kompetensi, metode, serta format pencatatan hasil.',
                 'Audit procedure menjawab bagaimana audit dilakukan.'),
    'rencana': ('Rencana audit', 'Audit plan',
                'Audit plan hanya mengatur satu kegiatan audit tertentu: siapa mengaudit apa, kapan, dan di mana.',
                'Audit plan menjawab siapa mengaudit apa, kapan, dan di mana.'),
}
FOLDER_SRC = '9_Tahapan Audit slide 2, 8'


def lines_of(s, text, cap, weight, width):
    """Greedy wrap at spaces only, so every printed line stays a verbatim piece of the source sentence."""
    f = font(cap / 0.727 * s.k, weight)
    out, cur = [], ''
    for w in text.split(' '):
        t = f'{cur} {w}' if cur else w
        if cur and f.getlength(t) / s.k > width:
            out.append(cur)
            cur = w
        else:
            cur = t
    return out + [cur]


def para(s, x, y, text, cap, width, weight=430, lead=1.55, fill=INK):
    """Wrapped text, first baseline at y. Returns the baseline one line below the last line."""
    for ln in lines_of(s, text, cap, weight, width):
        s.text(x, y, ln, cap, fill, weight)
        y += cap * lead
    return y


def bullets(s, x, y, items, cap, width, weight=430, lead=1.55, gap=0.5):
    for it in items:
        q = cap * 0.34
        s.rect(x + 0.6, y - cap * 0.5 - q / 2, x + 0.6 + q, y - cap * 0.5 + q / 2, INK)
        y = para(s, x + cap * 1.45, y, it, cap, width - cap * 1.45, weight, lead) + cap * gap
    return y


def grid(s, x, y, cols, head, rows, cap, lead=1.45, pad=None, first_weight=640):
    """Ruled table: header on a tinted band, rows separated by hairlines. Returns the y below the table."""
    pad = pad or cap * 0.75
    hc = cap * 0.9
    hh = hc + 2 * pad
    s.rect(x, y, x + sum(cols), y + hh, BAND)
    cx = x
    for w, t in zip(cols, head):
        s.text(cx + 1.6, y + pad + hc, t, hc, INK, 680)
        cx += w
    y += hh
    for row in rows:
        cells = [lines_of(s, t, cap, first_weight if i == 0 else 430, w - 3.4) for i, (w, t) in enumerate(zip(cols, row))]
        n = max(len(c) for c in cells)
        rh = 2 * pad + cap + (n - 1) * cap * lead
        cx = x
        for i, (w, c) in enumerate(zip(cols, cells)):
            for j, ln in enumerate(c):
                s.text(cx + 1.6, y + pad + cap + j * cap * lead, ln, cap, INK, first_weight if i == 0 else 430)
            cx += w
        y += rh
        s.rect(x, y - 0.12, x + sum(cols), y + 0.12, RULE)
    return y


def save_print(s, name, px_w):
    """Printed pages: 4:2:0 chroma and quality 80 keep the room under its 3.5 MB budget; the text lives in luma."""
    im = s.img.resize((px_w, int(round(s.img.height * px_w / s.img.width))), Image.LANCZOS)
    im.save(os.path.join(OUT, name), quality=80, subsampling=2, optimize=True)
    print('wrote', name, im.size, os.path.getsize(os.path.join(OUT, name)) // 1024, 'KB')


def heading(s, x, y, text, cap=4.0, weight=700):
    s.text(x, y, text, cap, INK, weight)
    return y + cap * 2.0


def plan():
    """A3 landscape, image top = back of the desk. The weight lands at about x 349-395, y 27-74 mm and the core lies
    across x > 404 mm, so the text stays left of x 388 and the right column starts below y 90."""
    W, H = 420.0, 297.0
    s = Sheet(W, H, 2048, PAPER)
    s.text(22, 30, 'Rencana Audit', 9.0, INK, 720)
    s.text(22, 42, 'Audit Keamanan Informasi SIA Universitas Digital Nusantara', 3.8, SOFT, 480)
    s.rect(22, 48.4, 330, 49.6, HEAT)
    cap = 3.6
    # column 1: the case
    x, w = 22.0, 105.0
    y = heading(s, x, 64, 'Studi kasus')
    for t in SLIDE4:
        y = para(s, x, y, t, cap, w) + cap * 0.6
    y = para(s, x, y, SLIDE5[0], cap, w, 620) + cap * 0.2
    y = bullets(s, x, y, SLIDE5[1], cap, w, gap=0.25) + cap * 0.4
    y1 = para(s, x, y, SLIDE5[2], cap, w, 620)
    # column 2: methods and sampling techniques, wide so the shot for lesson 6.1 stays short
    x, w = 136.0, 146.0
    y = heading(s, x, 64, '4. Menentukan metode audit')
    y = para(s, x, y, 'Auditor perlu menentukan bagaimana setiap pemeriksaan akan dilakukan.', cap, w) + 0.6
    y = grid(s, x, y, (44, 46, 56), ['Metode', 'Penjelasan', 'Contoh audit SIA'], METHODS, 3.4) + 5.5
    y = para(s, x, y, 'Ketiga metode tersebut dapat digunakan secara bersamaan.', cap, w, 620) + 4.0
    y = heading(s, x, y, '5. Menentukan teknik sampling')
    y2 = grid(s, x, y - 3.0, (50, 96), ['Teknik', 'Penjelasan'], SAMPLING, 3.4)
    # column 3: the sample and the schedule, below the weight
    x, w = 291.0, 97.0
    y = heading(s, x, 96, 'Contoh penerapan:')
    y = para(s, x, y, 'Dari 1.500 akun SIA, auditor memilih:', cap, w) + 3.0
    for n, t in SAMPLE:
        s.text(x + 15, y + 2.2, n, 7.2, INK, 720, anchor='rs')
        s.text(x + 19, y + 2.2, t, cap, INK, 470)
        y += 10.5
    s.rect(x, y - 4.6, x + w, y - 4.3, INK)
    y = para(s, x, y + 1.4, 'Jumlah sampel adalah 30 akun.', 3.6, w, 700) + 1.0
    y = para(s, x, y, 'Selain itu, auditor secara khusus memeriksa seluruh akun milik 12 pegawai yang sudah tidak bekerja, karena kelompok ini memiliki risiko yang lebih tinggi.', cap, w) + 6.0
    y = heading(s, x, y, '6. Menentukan jadwal audit')
    y = para(s, x, y, 'Auditor menyusun jadwal agar setiap area pemeriksaan memiliki waktu yang cukup.', cap, w) + cap * 0.6
    y3 = para(s, x, y, 'Misalnya sesi pembukaan pukul 08.00 sampai 08.30, dilanjutkan pemeriksaan pengelolaan akun dan hak akses administrator, sampai rapat penutupan pada sore hari.', cap, w)
    s.text(388, 286, '10_Audit Planning slide 4 sampai 5, 34 sampai 39', 2.6, SOFT, 500, anchor='rs')
    print(f'plan columns end at y {y1:.0f}, {y2:.0f}, {y3:.0f} mm (page 297)')
    save_print(s, 'b4_plan.jpg', 2048)


def sheet(key):
    """A4 portrait, image top = far edge of the sheet (up when the runtime tilts it toward the reader)."""
    d = SHEETS[key]
    W, H = 210.0, 297.0
    s = Sheet(W, H, 1448, PAPER)
    x, w = 16.0, 178.0
    s.text(W - x, 12.5, d['src'], 2.7, SOFT, 500, anchor='rs')
    s.text(x, 26, d['title'], 7.6, INK, 720)
    s.rect(x, 30.4, W - x, 31.6, HEAT)
    y = para(s, x, 42, d['lead'], 4.6, w, 560, 1.45) + 3.0
    cap = 4.0
    ya = y
    if 'first' in d:
        y = para(s, x, y, d['first'], cap, w) + 1.5
    y = para(s, x, y, d['head'], cap, w, 680) + 0.6
    if len(d['items']) == 6:   # short scope items: two columns of three
        y = max(bullets(s, x, y, d['items'][:3], cap, w / 2, gap=0.3), bullets(s, x + w / 2, y, d['items'][3:], cap, w / 2, gap=0.3))
    else:
        y = bullets(s, x, y, d['items'], cap, w, gap=0.3)
    if 'tail' in d:
        y = para(s, x, y + 1.0, d['tail'], cap, w, 680)
    yb = y + 4.0
    y = yb + 6.0
    if 'thead_title' in d:
        y = para(s, x, y, d['thead_title'], cap, w, 680) + 0.2
    y = grid(s, x, y - cap, d['cols'], d['thead'], d['rows'], 3.9)
    if 'tsrc' in d:
        s.text(W - x, y + 4.5, d['tsrc'], 2.7, SOFT, 500, anchor='rs')
        y += 7.0
    y = para(s, x, y + 7.0, d['note'], 3.5, w, 430, 1.5) if 'note' in d else y
    print(f'sheet {key}: block A y {ya - 4.3:.0f}-{yb:.0f}, block B y {yb + 2:.0f}-{y:.0f} mm (page 297)')
    save_print(s, f'b4_sheet_{key}.jpg', 1448)


def folder_sheet(key):
    title, term, body, point = FOLDERS[key]
    W, H = 205.0, 290.0
    s = Sheet(W, H, 1024, PAPER)
    x, w = 16.0, 173.0
    s.text(x, 28, title, 10.0, INK, 720)
    s.text(x, 41, term, 5.2, SOFT, 520)
    s.rect(x, 47.0, W - x, 48.4, HEAT)
    y = para(s, x, 64, body, 6.4, w, 440, 1.5) + 5.0
    lines = lines_of(s, point, 6.8, 680, w - 12)
    bh = len(lines) * 6.8 * 1.5 + 9.0
    s.rect(x, y - 2.0, W - x, y - 2.0 + bh, BAND)
    s.rect(x, y - 2.0, x + 1.6, y - 2.0 + bh, HEAT)
    yy = y + 8.8
    for ln in lines:
        s.text(x + 7, yy, ln, 6.8, INK, 680)
        yy += 6.8 * 1.5
    s.text(x, y - 2.0 + bh + 10.0, FOLDER_SRC, 3.6, SOFT, 500)
    print(f'folder {key}: text ends at y {y - 2.0 + bh + 10.0:.0f} mm (page 290)')
    save_print(s, f'b4_folder_{key}.jpg', 1024)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    dial(); strip(); core(); paper_normal(); ruler()
    plan()
    for k in SHEETS:
        sheet(k)
    for k in FOLDERS:
        folder_sheet(k)
