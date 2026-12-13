import { LIKELIHOOD, IMPACT, CATEGORIES, TREATMENTS, score, category } from './logic/risk.js';
import { THEMES, byTheme, search } from './logic/annex.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Each lab owns one chapter's interaction. ctx: { stage|null, get(), set(patch), done(step), isDone(step), data, announce(msg), refresh() }
// get()/set() read and write this chapter's current attempt; "Ulangi" clears it.

// Case labels keep the reader aware where an example comes from.
export const CASES = {
  slide: 'Contoh slide dosen',
  udn: 'Kasus UDN · slide Audit Planning',
  ucd: 'Kasus UCD · lampiran Simulasi Audit',
  fintech: 'Kasus FintechPintar · lampiran Latihan SoA',
  latihan: 'Latihan buatan buku ini',
};
export const caseTag = (k) => `<span class="case case-${k}">${CASES[k]}</span>`;

const tag = (kind) => `<span class="kind kind-${kind}">${{ dosen: 'Penjelasan dosen', latihan: 'Latihan buatan buku ini', penalaran: 'Penalaran buku ini' }[kind]}</span>`;

/* 1. Arsip informasi ------------------------------------------------------------------------- */
const CIA_CASES = [
  {
    id: 'skenario-1',
    text: 'Seorang staf meminjam akun dosen milik rekannya, lalu membuka daftar nilai dan transkrip mahasiswa yang bukan haknya untuk dilihat.',
    main: ['C'],
    why: 'Data mahasiswa diakses oleh pihak yang tidak berhak, sehingga kerahasiaan terganggu. Contoh dosen untuk kerahasiaan berbunyi: data mahasiswa dapat diakses oleh pihak yang tidak berhak.',
    also: 'Integritas belum tentu terganggu karena tidak ada data yang diubah. Bila staf itu juga mengubah nilai, I ikut terganggu. Di hlm. 19 dosen meminta kejadian serupa, memberi kata sandi laptop kepada rekan kerja, dikelompokkan ke C, I, atau A; slide itu tidak memuat jawabannya.',
    ref: 'week 2.pdf hlm. 20',
  },
  {
    id: 'skenario-2',
    text: 'Nilai beberapa mahasiswa di SIAKAD berubah tanpa persetujuan dosen pengampu, dan tidak ada catatan siapa yang mengubahnya.',
    main: ['I'],
    why: 'Data tidak lagi akurat karena diubah tanpa hak, sehingga integritas terganggu. Dosen menyebut dampaknya berupa turunnya kepercayaan mahasiswa dan kerusakan reputasi institusi.',
    also: 'Perubahan hanya mungkin terjadi bila seseorang masuk tanpa hak, jadi kerahasiaan kemungkinan ikut terganggu. Tidak adanya catatan juga menyulitkan pembuktian.',
    ref: 'week 2.pdf hlm. 20',
  },
  {
    id: 'skenario-3',
    text: 'Pada masa pengisian KRS, data akademik tidak dapat dibuka dan nilai semester lalu belum diperbarui.',
    main: ['A'],
    why: 'Data tidak tersedia ketika diperlukan dan belum diperbarui. Dalam contoh dosen, data mahasiswa yang tidak diperbarui dan tidak tersedia dimasukkan ke ketersediaan, bukan integritas.',
    also: 'Bila data yang belum diperbarui ternyata salah dan tetap dipakai untuk keputusan, integritas ikut dipertanyakan. Fokus contoh dosen tetap pada ketersediaan.',
    ref: 'week 2.pdf hlm. 20',
  },
];
const PDCA = { q: 'Klausul 9 (evaluasi kinerja) masuk tahap PDCA yang mana?', options: ['Plan', 'Do', 'Check', 'Act'], answer: 'Check',
  why: 'Dalam struktur HLS, klausul 4 sampai 7 masuk Plan, klausul 8 masuk Do, klausul 9 masuk Check, dan klausul 10 masuk Act.' };

function aset(root, ctx) {
  const st = () => ({ idx: 0, picks: {}, checked: {}, pdca: null, ...ctx.get() });
  function syncStage() {
    const s = st(); const c = CIA_CASES[s.idx]; const picked = s.picks[c.id] || [];
    ctx.motion({ picked, s: ['C', 'I', 'A'].indexOf(picked[picked.length - 1]), open: !!s.checked[c.id] });
  }
  function toggle(k) {
    const s = st(); const c = CIA_CASES[s.idx];
    if (s.checked[c.id]) return;
    const cur = new Set(s.picks[c.id] || []); cur.has(k) ? cur.delete(k) : cur.add(k);
    ctx.set({ picks: { ...s.picks, [c.id]: [...cur] } }); draw();
  }
  function draw() {
    const s = st(); const c = CIA_CASES[s.idx]; const picked = s.picks[c.id] || []; const checked = s.checked[c.id];
    const right = checked && c.main.every((m) => picked.includes(m));
    root.innerHTML = `
      <div class="lab-head"><p class="lab-count">Kejadian ${s.idx + 1} dari ${CIA_CASES.length}</p>
        <div class="seg" role="group" aria-label="Pilih kejadian">${CIA_CASES.map((x, i) => `<button type="button" class="seg-btn" aria-pressed="${i === s.idx}" data-case="${i}">${i + 1}${ctx.isDone(x.id) ? ' ✓' : ''}</button>`).join('')}</div></div>
      <p class="situation">${esc(c.text)} ${caseTag('latihan')}</p>
      <p class="hint">Tebak dulu sebelum memeriksa. Tekan tombol C, I, atau A di bawah ini. Boleh lebih dari satu.</p>
      <div class="keys" role="group" aria-label="Aspek yang terganggu">
        ${['C', 'I', 'A'].map((k) => `<button type="button" class="key key-${k}" data-key="${k}" aria-pressed="${picked.includes(k)}" ${checked ? 'disabled' : ''}><b>${k}</b><span>${{ C: 'Kerahasiaan', I: 'Integritas', A: 'Ketersediaan' }[k]}</span></button>`).join('')}
      </div>
      <div class="actions"><button type="button" class="btn btn-primary" data-act="check" ${!picked.length || checked ? 'disabled' : ''}>Periksa dan buka arsip</button></div>
      <div class="result" aria-live="polite">${checked ? `
        <p class="verdict ${right ? 'ok' : 'warn'}">${right ? 'Pilihan utamamu tepat.' : `Aspek utama menurut contoh dosen adalah ${c.main.join(', ')}.`}</p>
        <p><b>Sebab-akibat.</b> ${esc(c.why)}</p>
        <p><b>Dampak lain yang mungkin.</b> ${esc(c.also)} ${tag('penalaran')}</p>
        <p class="ref-inline">Rujukan: ${esc(c.ref)}</p>
        ${s.idx < CIA_CASES.length - 1 ? '<button type="button" class="btn" data-act="next">Kejadian berikutnya</button>' : ''}` : ''}
      </div>
      <section class="mini">
        <h3>Kaitkan dengan siklus dan struktur standar</h3>
        <p>Rekam akademik adalah aset informasi yang punya pemilik. Inventaris aset beserta pemiliknya diminta oleh kontrol A.5.9, dan pemilik itulah yang memutuskan siapa boleh membaca, mengubah, dan memakai data. Informasi melewati siklus dibuat, disimpan, diproses, dikirim, disalin, lalu dihapus, dan pada setiap tahap dapat hilang atau rusak (Week 1 hlm. 37). Organisasi menentukan konteks, pihak berkepentingan, dan ruang lingkup SMKI pada klausul 4, sedangkan manajemen puncak menunjukkan komitmen, menetapkan kebijakan, dan membagi peran pada klausul 5 (Week 1 hlm. 47 sampai 59).</p>
        <p class="q">${esc(PDCA.q)}</p>
        <div class="seg" role="group" aria-label="Tahap PDCA">${PDCA.options.map((o) => `<button type="button" class="seg-btn" data-pdca="${o}" aria-pressed="${s.pdca === o}">${o}</button>`).join('')}</div>
        ${s.pdca ? `<p class="verdict ${s.pdca === PDCA.answer ? 'ok' : 'warn'}" aria-live="polite">${s.pdca === PDCA.answer ? 'Tepat.' : `Belum tepat. Jawabannya ${PDCA.answer}.`} ${esc(PDCA.why)} <span class="ref-inline">Week 1 hlm. 45.</span></p>` : ''}
      </section>`;
    syncStage();
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const s = st();
    if (b.dataset.case) { ctx.set({ idx: Number(b.dataset.case) }); draw(); }
    else if (b.dataset.key) toggle(b.dataset.key);
    else if (b.dataset.act === 'check') {
      const c = CIA_CASES[s.idx]; ctx.set({ checked: { ...s.checked, [c.id]: true } }); ctx.done(c.id); draw();
      root.querySelector('.result')?.focus?.();
    } else if (b.dataset.act === 'next') { ctx.set({ idx: Math.min(s.idx + 1, CIA_CASES.length - 1) }); draw(); }
    else if (b.dataset.pdca) { ctx.set({ pdca: b.dataset.pdca }); if (b.dataset.pdca === PDCA.answer) ctx.done('pdca'); draw(); }
  });
  draw();
  return {
    sync: syncStage,
    onPick({ name }) {
      const m = name?.match(/^M01_Key_([CIA])$/);
      if (m) toggle(m[1]);
      if (name === 'M01_Door') ctx.announce('Pintu arsip terbuka setelah kamu memeriksa pilihan.');
    },
  };
}

/* 2. Panel penilaian risiko -------------------------------------------------------------------- */
function risiko(root, ctx) {
  const st = () => ({ l: 2, i: 2, treat: '', owner: '', evaluate: '', residual: '', ...ctx.get() });
  function syncStage() {
    const s = st();
    ctx.motion({ a: s.l, b: s.i });
  }
  function setVal(patch) {
    ctx.set(patch); const s = st(); const v = score(LIKELIHOOD[s.l].v, IMPACT[s.i].v);
    if (LIKELIHOOD[s.l].v === 4 && IMPACT[s.i].v === 50) ctx.done('uji-200');
    if (LIKELIHOOD[s.l].v === 4 && IMPACT[s.i].v === 100) ctx.done('uji-400');
    ctx.announce(`${LIKELIHOOD[s.l].v} kali ${IMPACT[s.i].v} sama dengan ${v}, kategori ${category(v).label}.`);
    draw();
  }
  function draw() {
    const s = st(); const L = LIKELIHOOD[s.l], I = IMPACT[s.i]; const v = score(L.v, I.v); const cat = category(v);
    root.innerHTML = `
      <div class="dial-row">
        <fieldset class="dial"><legend>Kemungkinan <span class="en">likelihood</span></legend>
          <div class="seg">${LIKELIHOOD.map((x, k) => `<button type="button" class="seg-btn num" data-l="${k}" aria-pressed="${k === s.l}" aria-label="${x.v}, ${x.en}">${x.v}</button>`).join('')}</div>
          <p class="dial-name">${L.en} · ${L.id}</p></fieldset>
        <fieldset class="dial"><legend>Dampak <span class="en">impact</span></legend>
          <div class="seg">${IMPACT.map((x, k) => `<button type="button" class="seg-btn num" data-i="${k}" aria-pressed="${k === s.i}" aria-label="${x.v}, ${x.en}">${x.v}</button>`).join('')}</div>
          <p class="dial-name">${I.en} · ${I.id}</p></fieldset>
      </div>
      <div class="score cat-${cat.key}" aria-live="polite">
        <p class="calc"><span class="num">${L.v} × ${I.v} = ${v}</span></p>
        <p class="cat-label">${cat.label} <span class="en">${cat.en}</span></p>
        <p>${esc(cat.response)}</p>
      </div>
      <ul class="checks">
        <li class="${ctx.isDone('uji-200') ? 'done' : ''}">Uji 1: atur 4 × 50. Hasilnya 200, masih <b>Sedang</b> karena batas Sedang adalah lebih dari 50 sampai 200.</li>
        <li class="${ctx.isDone('uji-400') ? 'done' : ''}">Uji 2: atur 4 × 100. Hasilnya 400, masuk <b>Tinggi</b> (lebih dari 200 sampai 500).</li>
      </ul>
      <p class="note">${caseTag('slide')} Skala dan batas kategori diambil dari contoh di slide dosen (week 2.pdf hlm. 10 sampai 11). Baris kemungkinan 1, 2, 4, 8, 10 dibaca dari bawah; kolom dampak 1, 10, 50, 100, 200 dibaca dari kiri. Sentuh sel matriks pada model untuk memilih kedua kenop sekaligus. Organisasi lain dapat memakai kriteria berbeda.</p>
      <section class="mini">
        <h3>Rencana penanganan risiko</h3>
        <p>Klausul 6.1.3 meminta organisasi memilih cara penanganan, menentukan kontrol, membandingkannya dengan Annex A, lalu menuangkannya dalam SoA (week 2.pdf hlm. 13).</p>
        <fieldset class="choices"><legend>Pilih cara penanganan</legend>
          ${TREATMENTS.map((t) => `<label class="choice"><input type="radio" name="treat" value="${t.key}" ${s.treat === t.key ? 'checked' : ''}><span><b>${t.label}</b> <span class="en">${t.en}</span><br>${esc(t.desc)}</span></label>`).join('')}
        </fieldset>
        <label class="field">Siapa pemilik risiko dan penanggung jawab tindakan?<input type="text" name="owner" value="${esc(s.owner)}" placeholder="Contoh: Kepala Biro Akademik sebagai pemilik risiko SIAKAD"></label>
        <label class="field">Bagaimana efektivitasnya dievaluasi? (klausul 9.1)<input type="text" name="evaluate" value="${esc(s.evaluate)}" placeholder="Contoh: hitung ulang skor tiap triwulan dan periksa log akses"></label>
        <label class="field">Risiko sisa setelah kontrol dan siapa yang menyetujuinya<input type="text" name="residual" value="${esc(s.residual)}" placeholder="Contoh: perkiraan 4 × 10 = 40 (Rendah), diterima oleh pemilik risiko"></label>
        <p class="note">Klausul 6.1.3 f meminta persetujuan pemilik risiko atas rencana penanganan dan penerimaan risiko sisa (ISO-IEC 27001-2022_2.pdf hlm. 5). ${tag('dosen')}</p>
        <p class="hint">${cat.key === 'rendah' ? 'Skor rendah umumnya dapat diterima dengan kontrol yang ada.' : 'Bila skor di atas Rendah harus diterima karena belum dapat ditangani tepat waktu, penerimaan itu wajib disetujui pimpinan dengan rencana perbaikan baru (week 2.pdf hlm. 11).'}</p>
        ${ctx.isDone('penanganan') ? '<p class="verdict ok">Rencana penanganan tersimpan di perangkat ini.</p>' : ''}
      </section>
      <section class="mini">
        <h3>Klausul 6 sampai 10 dalam satu alur</h3>
        <ol class="flow">
          <li><b>6 Perencanaan.</b> Menilai dan menangani risiko, menetapkan sasaran SMART.</li>
          <li><b>7 Dukungan.</b> Sumber daya, kompetensi, kepedulian, komunikasi, informasi terdokumentasi.</li>
          <li><b>8 Operasi.</b> Menjalankan penilaian risiko secara berkala atau saat ada perubahan besar.</li>
          <li><b>9 Evaluasi kinerja.</b> Pemantauan dan pengukuran, audit internal, tinjauan manajemen.</li>
          <li><b>10 Peningkatan.</b> Peningkatan berkelanjutan, ketidaksesuaian, dan tindakan korektif.</li>
        </ol>
        <p class="ref-inline">week 2.pdf hlm. 3 sampai 23 dan 37 sampai 58.</p>
      </section>`;
    syncStage();
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) setVal({ l: Number(b.dataset.l) });
    if (b.dataset.i) setVal({ i: Number(b.dataset.i) });
  });
  root.addEventListener('change', (e) => {
    if (e.target.name === 'treat') ctx.set({ treat: e.target.value });
    if (['owner', 'evaluate', 'residual'].includes(e.target.name)) ctx.set({ [e.target.name]: e.target.value.trim() });
    const s = st();
    if (s.treat && s.owner && s.evaluate && s.residual && !ctx.isDone('penanganan')) { ctx.done('penanganan'); draw(); }
  });
  draw();
  return {
    sync: syncStage,
    onPick({ type, name, row, col }) {
      const s = st();
      if (type === 'cell') setVal({ l: row, i: col });
      if (name === 'M02_Dial_1') setVal({ l: (s.l + 1) % LIKELIHOOD.length });
      if (name === 'M02_Dial_2') setVal({ i: (s.i + 1) % IMPACT.length });
    },
  };
}

/* 3. Lemari Annex A dan SoA -------------------------------------------------------------------- */
const FINTECH = [
  { t: 'Kerja jarak jauh', d: 'Karyawan bekerja dari kafe dengan Wi-Fi publik; tablet pribadi staf pemasaran berisi data prospek tanpa enkripsi disk penuh.' },
  { t: 'Cloud dan aset', d: 'Server di AWS; beberapa akun root tanpa MFA; API key pernah terunggah ke repositori publik GitHub.' },
  { t: 'Keamanan fisik', d: 'Kantor di coworking space; pintu ruang kerja terbuka untuk umum pada jam operasional; petugas kebersihan dapat mengakses meja tanpa pengawasan.' },
  { t: 'Insiden dan hukum', d: 'Kebocoran data ringan akibat phishing tidak dilaporkan ke otoritas; belum ada prosedur permintaan penghapusan data sesuai UU PDP.' },
  { t: 'Pemasok', d: 'API dari 4 vendor tanpa SLA atau klausul audit keamanan dalam kontrak.' },
];
const rowReady = (r = {}) => !!(r.status && r.impl && (r.just || '').trim().length >= 20 && (r.bukti || '').trim().length >= 5);
function annex(root, ctx) {
  const controls = ctx.data.annex;
  const st = () => ({ theme: null, q: '', sel: null, rows: {}, ...ctx.get() });
  function syncStage() {
    const s = st();
    ctx.motion({ s: s.theme ? Number(s.theme) - 5 : -1, soa: !!s.sel });
  }
  function openTheme(t) {
    const s = st(); const theme = s.theme === t ? null : t;
    ctx.set({ theme, q: '' }); if (theme) ctx.done(`laci-${theme}`); draw();
  }
  function list(s) {
    if (s.q.trim()) return search(controls, s.q);
    return s.theme ? byTheme(controls, s.theme) : [];
  }
  function draw() {
    const s = st(); const items = list(s); const sel = controls.find((c) => c.code === s.sel); const row = (s.sel && s.rows[s.sel]) || {};
    const saved = Object.entries(s.rows).filter(([, r]) => r.saved);
    root.innerHTML = `
      <details class="case"><summary>Kasus FintechPintar (5 kondisi) ${caseTag('fintech')}</summary>
        <ol>${FINTECH.map((f) => `<li><b>${esc(f.t)}.</b> ${esc(f.d)}</li>`).join('')}</ol>
        <p class="ref-inline">Studi Kasus Perancangan Statement of Applicability.pdf hlm. 1 sampai 2.</p></details>
      <div class="drawers" role="group" aria-label="Laci tema Annex A">
        ${Object.entries(THEMES).map(([k, t]) => `<button type="button" class="drawer" data-theme="${k}" aria-pressed="${s.theme === k}"><b>A.${k}</b><span>${t.label}</span><span class="num">${t.count} kontrol</span></button>`).join('')}
      </div>
      <label class="field search-field">Cari kode atau istilah<input type="search" name="q" value="${esc(s.q)}" placeholder="Contoh: 8.5, MFA, backup, cloud" autocomplete="off"></label>
      <p class="hint" aria-live="polite">${s.q.trim() ? `${items.length} kontrol cocok.` : s.theme ? `Laci A.${s.theme} ${THEMES[s.theme].label}: ${items.length} kontrol.` : 'Buka salah satu laci, atau cari kode dan istilah.'}</p>
      <ul class="cards">${items.map((c) => `<li><button type="button" class="card-btn" data-code="${c.code}" aria-pressed="${s.sel === c.code}"><span class="code num">A.${c.code}</span><span class="t-id">${esc(c.title_id)}</span><span class="t-en">${esc(c.title)}</span>${s.rows[c.code]?.saved ? '<span class="badge">di SoA</span>' : ''}</button></li>`).join('')}</ul>
      ${sel ? `
      <section class="soa" aria-label="Baris SoA A.${sel.code}">
        <h3><span class="num">A.${sel.code}</span> ${esc(sel.title_id)}</h3>
        <p class="en">${esc(sel.title)}</p>
        <blockquote>${esc(sel.text)} <span class="ref-inline">Annex ISO-IEC 27001-2022.pdf hlm. ${sel.page}</span></blockquote>
        <fieldset class="choices inline"><legend>Status keberlakuan</legend>
          ${['Applicable', 'Not Applicable'].map((v) => `<label class="choice"><input type="radio" name="status" value="${v}" ${row.status === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</fieldset>
        <label class="field">Justifikasi kelayakan (kaitkan dengan kondisi FintechPintar)<textarea name="just" rows="3">${esc(row.just || '')}</textarea></label>
        <fieldset class="choices inline"><legend>Status implementasi saat ini</legend>
          ${['Belum Diterapkan', 'Sebagian Diterapkan', 'Sudah Diterapkan Penuh'].map((v) => `<label class="choice"><input type="radio" name="impl" value="${v}" ${row.impl === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</fieldset>
        <label class="field">Bukti yang akan diperiksa <span class="en">kolom tambahan latihan, tidak ada di templat dosen</span><input type="text" name="bukti" value="${esc(row.bukti || '')}" placeholder="Contoh: konfigurasi MFA akun root AWS dan daftar akun GitHub"></label>
        <p class="note">Keberlakuan dan status implementasi diisi terpisah. Kontrol yang relevan tetapi belum dijalankan tetap dicatat <b>Applicable</b> dengan status <b>Belum Diterapkan</b>. ${tag('penalaran')}</p>
        ${sel.code === '8.5' ? `<p class="note">Contoh dari templat dosen untuk A.8.5: Applicable, Sebagian Diterapkan, karena MFA sudah aktif pada beberapa layanan internal tetapi belum diwajibkan pada akun root AWS dan repositori GitHub. ${tag('dosen')}</p>` : ''}
        <div class="actions"><button type="button" class="btn btn-primary" data-act="save" ${rowReady(row) ? '' : 'disabled'}>Simpan baris SoA</button></div>
        ${rowReady(row) ? '' : '<p class="hint">Isi keempat kolom: keberlakuan, justifikasi (minimal 20 huruf), implementasi, dan bukti.</p>'}
      </section>` : ''}
      ${saved.length ? `<section class="mini"><h3>SoA milikmu (${saved.length} baris, tersimpan di perangkat ini)</h3>
        <div class="table-wrap"><table><thead><tr><th>Kontrol</th><th>Status</th><th>Justifikasi</th><th>Implementasi</th><th>Bukti</th></tr></thead><tbody>
        ${saved.map(([code, r]) => `<tr><td class="num">A.${code}</td><td>${esc(r.status)}</td><td>${esc(r.just)}</td><td>${esc(r.impl)}</td><td>${esc(r.bukti)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`;
    syncStage();
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.theme) openTheme(b.dataset.theme);
    if (b.dataset.code) { ctx.set({ sel: b.dataset.code }); draw(); root.querySelector('.soa')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    if (b.dataset.act === 'save') {
      const s = st(); ctx.set({ rows: { ...s.rows, [s.sel]: { ...s.rows[s.sel], saved: true } } }); ctx.done('soa'); ctx.announce(`Baris A.${s.sel} tersimpan.`); draw();
    }
  });
  let t;
  root.addEventListener('input', (e) => {
    const s = st();
    if (e.target.name === 'q') { clearTimeout(t); t = setTimeout(() => { ctx.set({ q: e.target.value }); const pos = e.target.selectionStart; draw(); const inp = root.querySelector('input[name=q]'); inp.focus(); inp.setSelectionRange(pos, pos); }, 180); return; }
    if (['status', 'impl', 'just', 'bukti'].includes(e.target.name) && s.sel) {
      ctx.set({ rows: { ...s.rows, [s.sel]: { ...s.rows[s.sel], [e.target.name]: e.target.value, saved: false } } });
      const btn = root.querySelector('[data-act=save]');
      if (btn) btn.disabled = !rowReady(st().rows[s.sel]);
    }
  });
  draw();
  return {
    sync: syncStage,
    onPick({ name }) {
      const m = name?.match(/^M03_Drawer_([5-8])$/);
      if (m) openTheme(m[1]);
      if (name === 'M03_SoA') { if (!st().sel) ctx.announce('Pilih kartu kontrol dulu agar papan SoA terisi.'); else root.querySelector('.soa')?.scrollIntoView({ block: 'nearest' }); }
    },
    open(code) { ctx.set({ theme: code[0], sel: code, q: '' }); ctx.done(`laci-${code[0]}`); draw(); },
  };
}

/* 4. Meja perencanaan audit -------------------------------------------------------------------- */
const PLAN_SHEETS = [
  { node: 'M04_Plan_1', key: 'tujuan', title: 'Tujuan audit', q: 'Mana rumusan tujuan audit yang lebih tepat untuk kasus UDN?',
    options: ['Memeriksa keamanan SIA.', 'Mengevaluasi penerapan pengendalian akses pada SIA, khususnya pengelolaan akun dan hak akses.', 'Menemukan pegawai yang menyalahgunakan akun.'],
    answer: 1, why: 'Tujuan audit menjelaskan hasil yang ingin dicapai dan dapat diukur. Slide dosen membandingkan "Memeriksa keamanan SIA" (kurang tepat) dengan "Mengevaluasi penerapan pengendalian akses pada SIA" (lebih tepat). Mencari pelaku bukan tujuan audit.', ref: '10_Audit Planning slide 9 sampai 10, 28' },
  { node: 'M04_Plan_2', key: 'lingkup', title: 'Ruang lingkup', q: 'Batasan mana yang termasuk ruang lingkup contoh audit SIA UDN?',
    options: ['Seluruh sistem UDN tanpa batas periode.', 'UPT TI, SIA, proses pengelolaan akun dan hak akses, periode Januari sampai Oktober 2026, tanpa uji penetrasi ke server produksi.', 'Semua akun mahasiswa diuji penetrasi satu per satu.'],
    answer: 1, why: 'Ruang lingkup memuat unit, sistem, proses, pengguna, periode, lokasi, dan batasan. Contoh dosen secara tegas tidak melakukan pengujian penetrasi terhadap server produksi.', ref: '10_Audit Planning slide 29 sampai 31' },
  { node: 'M04_Plan_3', key: 'kriteria', title: 'Kriteria audit', q: 'Mana yang dapat dipakai sebagai kriteria audit pengelolaan akses?',
    options: ['Pendapat auditor bahwa akun sebaiknya dihapus.', 'SOP pengelolaan akun, kebijakan kontrol akses, serta ISO/IEC 27001 Annex A dan prosedur internal.', 'Jumlah keluhan mahasiswa di media sosial.'],
    answer: 1, why: 'Kriteria audit adalah acuan pembanding bukti, misalnya standar, kebijakan, dan SOP internal. Pendapat auditor tidak dapat menjadi kriteria.', ref: '10_Audit Planning slide 32 sampai 33' },
];
const KINDS = [
  { s: 'Program audit ISMS tahun 2027 dengan prioritas per triwulan.', a: 'programme' },
  { s: 'Prosedur audit internal ISMS: urutan kerja, metode, dokumentasi, pelaporan.', a: 'procedure' },
  { s: 'Rencana audit akses sistem akademik pada 15 Januari: auditor, auditee, jadwal rinci.', a: 'plan' },
];
const SESSIONS = [
  ['08.00 sampai 08.30', 'Opening meeting', 'Kepala UPT TIK dan tim', 'Semua'],
  ['08.30 sampai 10.00', 'Pemeriksaan pengelolaan akun', 'Administrator SIA', 'Auditor A'],
  ['10.00 sampai 11.00', 'Pemeriksaan persetujuan akses', 'Staf pengelola akun', 'Auditor A'],
  ['11.00 sampai 12.00', 'Pemeriksaan hak akses administrator', 'Administrator server', 'Auditor B'],
  ['13.00 sampai 14.00', 'Pemeriksaan dokumen dan rekaman', 'Pengelola dokumentasi', 'Auditor C'],
  ['14.00 sampai 15.00', 'Klarifikasi dan verifikasi informasi', 'Pihak terkait', 'Semua'],
  ['15.00 sampai 15.30', 'Persiapan dan closing meeting', 'Kepala UPT TIK', 'Semua'],
];
const PLAN_FIELDS = [
  ['metode', 'Metode', 'Contoh: wawancara administrator, pemeriksaan daftar akun, observasi proses penonaktifan'],
  ['sampel', 'Sampel', 'Contoh: 10 akun mahasiswa, 10 dosen, 5 staf, 5 administrator dari 1.500 akun'],
  ['peran', 'Pembagian peran', 'Contoh: Auditor A akun, Auditor B hak administrator, Auditor C dokumen'],
  ['dokumen', 'Dokumen yang diminta', 'Contoh: SOP pengelolaan akun, daftar akun aktif, data pegawai keluar'],
  ['pertanyaan', 'Pertanyaan berbasis risiko', 'Contoh: Bagaimana TI menerima informasi pegawai yang berhenti?'],
];
function rencana(root, ctx) {
  const st = () => ({ sheet: 0, chosen: false, ans: {}, kinds: {}, session: null, plan: {}, ...ctx.get() });
  function syncStage() {
    const s = st();
    ctx.motion({ s: s.chosen ? s.sheet : -1, session: s.session });
  }
  function draw() {
    const s = st(); const p = PLAN_SHEETS[s.sheet]; const a = s.ans[p.key];
    root.innerHTML = `
      <p class="situation">UDN memakai SIA untuk sekitar 1.500 akun yang dikelola UPT TI dengan tiga administrator. Pegawai yang mengundurkan diri diduga masih punya akun aktif, peninjauan akun administrator belum jelas, dan audit sebelumnya pernah mencatat masalah penonaktifan akun. Auditor diberi waktu satu hari. ${caseTag('udn')} <span class="ref-inline">10_Audit Planning slide 4 sampai 5.</span></p>
      <div class="seg" role="group" aria-label="Lembar rencana">${PLAN_SHEETS.map((x, i) => `<button type="button" class="seg-btn" data-sheet="${i}" aria-pressed="${i === s.sheet}">${x.title}${ctx.isDone(x.key) ? ' ✓' : ''}</button>`).join('')}</div>
      <fieldset class="choices"><legend>${esc(p.q)}</legend>
        ${p.options.map((o, k) => `<label class="choice ${a != null ? (k === p.answer ? 'is-right' : k === a ? 'is-wrong' : '') : ''}"><input type="radio" name="opt" value="${k}" ${a === k ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}
      </fieldset>
      ${a != null ? `<p class="verdict ${a === p.answer ? 'ok' : 'warn'}" aria-live="polite">${a === p.answer ? 'Tepat.' : 'Belum tepat.'} ${esc(p.why)} <span class="ref-inline">${esc(p.ref)}</span></p>` : ''}
      <section class="mini">
        <h3>Program, prosedur, atau rencana?</h3>
        ${KINDS.map((k, i) => `<div class="sort-row"><p>${esc(k.s)}</p><div class="seg">${['programme', 'procedure', 'plan'].map((v) => `<button type="button" class="seg-btn" data-kind="${i}" data-v="${v}" aria-pressed="${s.kinds[i] === v}">${{ programme: 'Program', procedure: 'Prosedur', plan: 'Rencana' }[v]}</button>`).join('')}</div>
          ${s.kinds[i] ? `<p class="verdict ${s.kinds[i] === k.a ? 'ok' : 'warn'}">${s.kinds[i] === k.a ? 'Tepat.' : `Belum tepat, ini ${{ programme: 'program audit', procedure: 'prosedur audit', plan: 'rencana audit' }[k.a]}.`}</p>` : ''}</div>`).join('')}
        <p class="ref-inline">9_Tahapan Audit slide 8.</p>
      </section>
      <section class="mini">
        <h3>Jadwal satu hari</h3>
        <p class="hint">Pilih sesi untuk menandai jam di meja. Contoh jadwal ini dari slide dosen.</p>
        <div class="table-wrap"><table class="sessions"><thead><tr><th>Waktu</th><th>Aktivitas</th><th>Pihak terkait</th><th>Auditor</th></tr></thead><tbody>
          ${SESSIONS.map((r, i) => `<tr class="${s.session === i ? 'is-sel' : ''}"><td class="num"><button type="button" class="link" data-session="${i}" aria-pressed="${s.session === i}">${r[0]}</button></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}
        </tbody></table></div>
        <p class="ref-inline">10_Audit Planning slide 39 sampai 40.</p>
      </section>
      <section class="mini">
        <h3>Lengkapi rencana auditmu</h3>
        <p class="hint">Isian tersimpan di perangkat ini dan dapat diubah kapan saja sebelum masuk simulasi. ${caseTag('latihan')}</p>
        ${s.ans.tujuan === PLAN_SHEETS[0].answer && (!s.plan.metode || !s.plan.sampel) ? `<p class="flag-line"><span class="flag flag-gap">Kesenjangan</span> Tujuan sudah dirumuskan, tetapi ${!s.plan.metode && !s.plan.sampel ? 'metode dan sampel' : !s.plan.metode ? 'metode' : 'sampel'} belum ditentukan. Tanpa itu tujuan belum dapat diuji dalam satu hari.</p>` : ''}
        ${PLAN_FIELDS.map(([k, label, ph]) => `<label class="field">${label}<textarea name="plan-${k}" rows="2" placeholder="${esc(ph)}">${esc(s.plan[k] || '')}</textarea></label>`).join('')}
        ${ctx.isDone('rencana') ? '<p class="verdict ok">Semua bagian rencana sudah terisi.</p>' : ''}
      </section>`;
    syncStage();
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const s = st();
    if (b.dataset.sheet) { ctx.set({ sheet: Number(b.dataset.sheet), chosen: true }); draw(); }
    if (b.dataset.kind) { const kinds = { ...s.kinds, [b.dataset.kind]: b.dataset.v }; ctx.set({ kinds }); if (KINDS.every((k, i) => kinds[i] === k.a)) ctx.done('jenis'); draw(); }
    if (b.dataset.session) { ctx.set({ session: Number(b.dataset.session), chosen: false }); ctx.announce(`Jam menunjuk sesi ${SESSIONS[b.dataset.session][0]}: ${SESSIONS[b.dataset.session][1]}.`); draw(); }
  });
  root.addEventListener('change', (e) => {
    if (e.target.name === 'opt') {
      const s = st(); const p = PLAN_SHEETS[s.sheet]; const v = Number(e.target.value);
      ctx.set({ ans: { ...s.ans, [p.key]: v }, chosen: true }); if (v === p.answer) ctx.done(p.key); draw();
    }
    if (e.target.name?.startsWith('plan-')) {
      const s = st(); const plan = { ...s.plan, [e.target.name.slice(5)]: e.target.value.trim() };
      const before = !!root.querySelector('.flag-gap'); ctx.set({ plan }); if (PLAN_FIELDS.every(([k]) => plan[k])) ctx.done('rencana');
      const s2 = st(); const after = s2.ans.tujuan === PLAN_SHEETS[0].answer && (!s2.plan.metode || !s2.plan.sampel);
      if (before !== after || ctx.isDone('rencana')) draw();
    }
  });
  draw();
  return {
    sync: syncStage,
    onPick({ name }) {
      const i = PLAN_SHEETS.findIndex((p) => p.node === name);
      if (i >= 0) { ctx.set({ sheet: i, chosen: true }); draw(); }
      if (name === 'M04_Clock') root.querySelector('.sessions')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    },
  };
}

/* 5. Meja verifikasi bukti --------------------------------------------------------------------- */
function bukti(root, ctx) {
  const pkt = ctx.data.ucd.paket[0];
  const doc = (k) => pkt.dokumen.find((d) => d.kode === k);
  const hr = doc('AC-03'), list = doc('AC-02'), policy = doc('AC-01');
  const people = [['EMP-014', 'Dosen-014'], ['EMP-022', 'Staf-022'], ['EMP-031', 'Staf-031']].map(([emp, user]) => {
    const h = hr.isi.find((r) => Array.isArray(r) && r[0] === emp); const u = list.isi.find((r) => Array.isArray(r) && r[0] === user);
    return { emp, user, unit: h[1], unitAkun: u[1], tgl: h[2], statusHr: h[3], statusAkun: u[3] };
  });
  const ASPECTS = [
    { k: 'id', label: 'Identitas', show: (p) => `${p.emp} (${p.unit}) dan ${p.user} (${p.unitAkun})`, reason: 'Nomor dan unit sama, tetapi paket awal tidak menyatakan bahwa kedua ID itu orang yang sama. Pemetaan ID perlu dikonfirmasi ke SDM dan administrator.', key: 'belum' },
    { k: 'waktu', label: 'Waktu', show: (p) => `Berhenti efektif ${p.tgl}; daftar akun bertanggal 1 Oktober 2026`, reason: 'Kebijakan AC-01 butir 3 mewajibkan penonaktifan maksimal 1×24 jam setelah tanggal efektif berhenti. Selisihnya lebih dari 1×24 jam, sehingga bertentangan bila identitasnya terkonfirmasi.', key: 'tentang' },
    { k: 'status', label: 'Status', show: (p) => `SDM: ${p.statusHr}; daftar akun: ${p.statusAkun}`, reason: 'Proses SDM tercatat selesai, sedangkan akun masih Active pada daftar. Status akun terkini dan waktu pencabutan tetap perlu dibuktikan dengan log atau tiket.', key: 'tentang' },
  ];
  const OPTS = { konsisten: 'Konsisten', tentang: 'Bertentangan', belum: 'Belum terbukti' };
  const st = () => ({ open: {}, focus: -1, marks: {}, confirm: {}, ...ctx.get() });
  function syncStage() {
    const s = st();
    ctx.motion({ s: s.focus ?? -1, seen: new Set(Object.keys(s.open)), badgeMissing: true });
  }
  const table = (d) => `<div class="table-wrap"><table><tbody>${d.isi.filter(Array.isArray).map((r, i) => `<tr>${r.map((c) => i === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function draw() {
    const s = st(); const all = s.open.record && s.open.badge && s.open.display;
    root.innerHTML = `
      <p class="situation">Kebijakan akses UCD (fiktif) berbunyi: "${esc(policy.isi.find((x) => typeof x === 'string' && x.includes('1×24')) || '')}" Periksa tiga sumber bukti seperti contoh triangulasi di slide dosen. ${caseTag('ucd')} <span class="ref-inline">11_Onsite Audit slide 20 sampai 21; paket Kelompok 1 UCD.</span></p>
      <p class="hint">Tebak dulu: sumber mana yang membuktikan akun benar-benar nonaktif? Lalu buka berkas, kartu, atau layar.</p>
      <div class="evidence">
        <button type="button" class="ev-btn" data-ev="record" aria-pressed="${!!s.open.record}"><b>Bukti 1</b><span>Data pegawai keluar dari SDM</span></button>
        <button type="button" class="ev-btn" data-ev="badge" aria-pressed="${!!s.open.badge}"><b>Bukti 2</b><span>Formulir pencabutan akses</span></button>
        <button type="button" class="ev-btn" data-ev="display" aria-pressed="${!!s.open.display}"><b>Bukti 3</b><span>Status akun di sistem</span></button>
      </div>
      ${s.open.record ? `<section class="doc"><h3>${hr.kode} ${esc(hr.judul)}</h3><p class="meta">${esc(hr.identitas['Pemilik dokumen'])} · ${esc(hr.identitas['Versi/tanggal'])}</p>${table(hr)}</section>` : ''}
      ${s.open.badge ? `<section class="doc doc-warn"><h3>Formulir pencabutan akses</h3><p><span class="flag flag-warn">Perlu verifikasi</span> Dokumen ini tidak ada dalam paket awal. Catatan dosen pada paket: "${esc(pkt.catatan)}" Catat sebagai bukti yang belum tersedia dan mintalah, jangan simpulkan pencabutan tidak pernah dilakukan.</p></section>` : ''}
      ${s.open.display ? `<section class="doc"><h3>${list.kode} ${esc(list.judul)}</h3><p class="meta">${esc(list.identitas['Pemilik dokumen'])} · ${esc(list.identitas['Versi/tanggal'])}</p>${table(list)}</section>` : ''}
      ${all ? `<section class="mini"><h3>Rekonsiliasi tiga sumber</h3>
        <div class="table-wrap"><table><thead><tr><th>ID SDM dan ID akun</th><th>Waktu efektif berhenti</th><th>Persetujuan pencabutan</th><th>Status aktual</th><th>Sumber</th></tr></thead><tbody>
        ${people.map((p) => `<tr><td class="num">${p.emp} · ${p.user}</td><td>${esc(p.tgl)}</td><td><span class="flag flag-warn">Belum tersedia</span></td><td>${esc(p.statusAkun)} per 1 Oktober 2026</td><td>AC-03, AC-02</td></tr>`).join('')}
        </tbody></table></div>
        <p class="note">Persetujuan pencabutan berbeda dari pelaksanaannya. Formulir yang disetujui hanya membuktikan permintaan; status di sistem atau log yang membuktikan akun benar-benar nonaktif. ${tag('penalaran')}</p></section>
      <section class="mini compare"><h3>Bandingkan identitas, waktu, dan status</h3>
        <p class="hint">Pilih penilaianmu untuk setiap sel, lalu tandai baris yang perlu dikonfirmasi ke auditee.</p>
        ${people.map((p, r) => `<div class="cmp-person"><h4>${p.emp} · ${p.user}</h4>
          ${ASPECTS.map((a) => { const v = s.marks[`${r}-${a.k}`]; return `<div class="cmp-row"><p><b>${a.label}.</b> ${esc(a.show(p))}</p>
            <div class="seg">${Object.entries(OPTS).map(([k, l]) => `<button type="button" class="seg-btn" data-mark="${r}-${a.k}" data-v="${k}" aria-pressed="${v === k}">${l}</button>`).join('')}</div>
            ${v ? `<p class="why">${v === a.key ? 'Sama dengan penalaran buku ini.' : `Penalaran buku ini: ${OPTS[a.key]}.`} ${esc(a.reason)}</p>` : ''}</div>`; }).join('')}
          <label class="check"><input type="checkbox" data-confirm="${r}" ${s.confirm[r] ? 'checked' : ''}> Perlu dikonfirmasi ke auditee</label></div>`).join('')}
        <p class="note">Tidak ada kunci dosen untuk latihan ini. Penilaian di atas adalah ${tag('penalaran')} berdasarkan dokumen paket awal. Wawancara awal juga mencatat bahwa jawaban IT Manager belum membuktikan status akun terkini atau waktu pencabutan akses.</p>
      </section>` : ''}`;
    syncStage();
  }
  function open(k) { const s = st(); ctx.set({ open: { ...s.open, [k]: true }, focus: ['record', 'badge', 'display'].indexOf(k) }); ctx.done(k); draw(); }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ev) open(b.dataset.ev);
    if (b.dataset.mark) {
      const s = st(); const marks = { ...s.marks, [b.dataset.mark]: b.dataset.v }; ctx.set({ marks });
      if (Object.keys(marks).length >= people.length * ASPECTS.length) ctx.done('banding'); draw();
    }
  });
  root.addEventListener('change', (e) => { if (e.target.dataset.confirm) { const s = st(); ctx.set({ confirm: { ...s.confirm, [e.target.dataset.confirm]: e.target.checked } }); } });
  draw();
  return { sync: syncStage, onPick({ name }) { const k = { M05_Record: 'record', M05_Badge: 'badge', M05_Display: 'display' }[name]; if (k) open(k); } };
}

/* 6. Mesin laporan temuan ---------------------------------------------------------------------- */
const ELEMENTS = [
  { key: 'kriteria', label: 'Kriteria', en: 'Criteria', node: 'M06_Step_1', right: 'Prosedur organisasi mewajibkan penonaktifan akun paling lambat 1 × 24 jam setelah pegawai keluar.' },
  { key: 'kondisi', label: 'Kondisi', en: 'Condition', node: 'M06_Step_2', right: 'Auditor menemukan 3 dari 10 akun pegawai yang telah keluar masih aktif.' },
  { key: 'bukti', label: 'Bukti', en: 'Evidence', node: 'M06_Step_3', right: 'Data HR, daftar pegawai keluar, daftar akun sistem, dan hasil pemeriksaan status akun.' },
  { key: 'kesenjangan', label: 'Kesenjangan', en: 'Gap', node: 'M06_Step_4', right: 'Terdapat akun pegawai keluar yang belum dinonaktifkan sesuai prosedur.' },
];
const CLASSIFY = [
  { s: 'Semua akun pegawai keluar pada sampel dinonaktifkan sesuai prosedur.', a: 'conformity', why: 'Pengendalian berjalan sesuai ketentuan (slide 26).' },
  { s: 'Akun pegawai yang sudah keluar masih aktif melewati batas prosedur.', a: 'nc', why: 'Ada kriteria yang tidak dipenuhi dan didukung bukti objektif (slide 26).' },
  { s: 'Mengembangkan dashboard pemantauan akses.', a: 'ofi', why: 'Saran peningkatan efektivitas tanpa menyatakan ketidaksesuaian (slide 30).' },
  { s: 'Auditee menyatakan backup selalu dilakukan dan dapat dipulihkan, tetapi belum ada hasil uji pemulihan.', a: 'kurang', why: 'Pernyataan adalah informasi awal. Backup log membuktikan aktivitas backup, belum membuktikan pemulihan (slide 16).' },
];
const CLS = { conformity: 'Kesesuaian', nc: 'Ketidaksesuaian', ofi: 'Peluang perbaikan', kurang: 'Bukti belum cukup' };
const FOLLOW = [
  { k: 'correction', label: 'Koreksi', d: 'Segera melakukan pengujian pemulihan backup yang belum dilaksanakan.' },
  { k: 'root', label: 'Analisis akar penyebab', d: 'Pengujian tidak dilakukan karena belum ada penanggung jawab yang ditetapkan.' },
  { k: 'corrective', label: 'Tindakan korektif', d: 'Menetapkan penanggung jawab, menyusun pengingat jadwal, memperbaiki prosedur dan monitoring.' },
  { k: 'verify', label: 'Verifikasi efektivitas', d: 'Memeriksa bukti pengujian berikutnya dan memastikan masalah tidak berulang.' },
];
function temuan(root, ctx) {
  const st = () => ({ filled: {}, cls: {}, order: [], ...ctx.get() });
  const options = (el) => {
    const pool = ELEMENTS.map((x) => x.right);
    const i = ELEMENTS.indexOf(el);
    return [pool[i], pool[(i + 1) % 4], pool[(i + 2) % 4]].sort();
  };
  function syncStage() {
    const s = st();
    const seen = new Set(ELEMENTS.map((x, i) => (s.filled[x.key] === x.right ? i : -1)).filter((i) => i >= 0));
    ctx.motion({ seen, s: s.last ?? -1 });
  }
  function draw() {
    const s = st(); const n = ELEMENTS.filter((x) => s.filled[x.key] === x.right).length;
    root.innerHTML = `
      <p class="hint">${caseTag('slide')} Isi keempat unsur temuan dari contoh slide 28. Setiap unsur yang benar menekan tombolnya dan lembar laporan naik satu langkah. Memilih ulang unsur yang sudah benar tidak menambah kemajuan.</p>
      ${ELEMENTS.map((el, i) => `<fieldset class="choices element"><legend><span class="num">${String(i + 1).padStart(2, '0')}</span> ${el.label} <span class="en">${el.en}</span></legend>
        ${options(el).map((o) => `<label class="choice ${s.filled[el.key] ? (o === el.right ? 'is-right' : o === s.filled[el.key] ? 'is-wrong' : '') : ''}"><input type="radio" name="el-${el.key}" value="${esc(o)}" ${s.filled[el.key] === o ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}
      </fieldset>`).join('')}
      <p class="progress-line" aria-live="polite">${n} dari 4 unsur lengkap.</p>
      ${n === 4 ? `<blockquote class="report">"Organisasi belum sepenuhnya melaksanakan prosedur penonaktifan akun pegawai yang telah mengakhiri hubungan kerja. Berdasarkan pemeriksaan terhadap 10 akun pegawai yang telah keluar, ditemukan 3 akun masih berstatus aktif. Kondisi tersebut tidak sesuai dengan prosedur pengelolaan akses yang mewajibkan penonaktifan akun maksimal 1 × 24 jam setelah pegawai keluar. Hal ini berpotensi menimbulkan akses tidak sah terhadap sistem informasi organisasi." <span class="ref-inline">Contoh redaksi dosen, 11_Onsite Audit slide 29.</span></blockquote>
        <p class="note">Batas 1 × 24 jam berasal dari prosedur organisasi dalam contoh, bukan ketentuan ISO/IEC 27001.</p>` : ''}
      <section class="mini"><h3>Klasifikasikan hasilnya</h3>
        ${CLASSIFY.map((c, i) => `<div class="sort-row"><p>${esc(c.s)}</p><div class="seg">${Object.entries(CLS).map(([k, l]) => `<button type="button" class="seg-btn" data-cls="${i}" data-v="${k}" aria-pressed="${s.cls[i] === k}">${l}</button>`).join('')}</div>
          ${s.cls[i] ? `<p class="verdict ${s.cls[i] === c.a ? 'ok' : 'warn'}">${s.cls[i] === c.a ? 'Tepat.' : `Belum tepat, ini ${CLS[c.a].toLowerCase()}.`} ${esc(c.why)}</p>` : ''}</div>`).join('')}
        <p class="ref-inline">11_Onsite Audit slide 16, 25 sampai 30; 9_Tahapan Audit slide 31.</p></section>
      <section class="mini"><h3>Urutkan tindak lanjut</h3>
        <p class="hint">Tekan langkah sesuai urutan yang benar. Auditor tidak memperbaiki sendiri; auditor memverifikasi.</p>
        <ol class="order">${s.order.map((k) => `<li>${FOLLOW.find((f) => f.k === k).label}: ${esc(FOLLOW.find((f) => f.k === k).d)}</li>`).join('')}</ol>
        <div class="seg wrap">${FOLLOW.filter((f) => !s.order.includes(f.k)).map((f) => `<button type="button" class="seg-btn" data-follow="${f.k}">${f.label}</button>`).join('')}</div>
        ${s.order.length === 4 ? `<p class="verdict ${s.order.join() === FOLLOW.map((f) => f.k).join() ? 'ok' : 'warn'}">${s.order.join() === FOLLOW.map((f) => f.k).join() ? 'Urutan tepat.' : 'Urutan belum tepat. Urutannya koreksi, analisis akar penyebab, tindakan korektif, lalu verifikasi.'} <span class="ref-inline">9_Tahapan Audit slide 37 sampai 39.</span></p><button type="button" class="btn" data-act="reorder">Susun ulang</button>` : ''}
      </section>`;
    syncStage();
  }
  root.addEventListener('change', (e) => {
    const m = e.target.name?.match(/^el-(.+)$/); if (!m) return;
    const s = st(); const el = ELEMENTS.find((x) => x.key === m[1]);
    ctx.set({ filled: { ...s.filled, [el.key]: e.target.value }, last: ELEMENTS.indexOf(el) });
    if (e.target.value === el.right) ctx.done(el.key);
    draw();
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const s = st();
    if (b.dataset.cls) { const cls = { ...s.cls, [b.dataset.cls]: b.dataset.v }; ctx.set({ cls }); if (CLASSIFY.every((c, i) => cls[i] === c.a)) ctx.done('klasifikasi'); draw(); }
    if (b.dataset.follow) { const order = [...s.order, b.dataset.follow]; ctx.set({ order }); if (order.join() === FOLLOW.map((f) => f.k).join()) ctx.done('tindak-lanjut'); draw(); }
    if (b.dataset.act === 'reorder') { ctx.set({ order: [] }); draw(); }
  });
  draw();
  return { sync: syncStage, onPick({ name }) { const el = ELEMENTS.find((x) => x.node === name); if (el) { const inp = root.querySelector(`[name="el-${el.key}"]`); inp?.closest('fieldset').scrollIntoView({ block: 'center', behavior: 'smooth' }); inp?.focus({ preventScroll: true }); } } };
}

/* 7. Simulasi kampus UCD ----------------------------------------------------------------------- */
const AREA_ID = ['Akses pengguna', 'Aset', 'SDM', 'Keamanan fisik', 'Endpoint dan malware', 'Pencatatan dan pemantauan', 'Cadangan dan kesinambungan bisnis', 'Jaringan dan perlindungan data'];
const WORKPAPER = [
  ['E1', 'Audit Plan', 'Disusun sebelum audit lapangan: tujuan, ruang lingkup, kriteria, metode, sampel, pembagian tugas, batasan.'],
  ['E2', 'Audit Checklist', 'Disusun sebelum audit lapangan: kriteria atau pertanyaan dan bukti yang diharapkan.'],
  ['E6', 'Catatan opening meeting', 'Dilaksanakan pertama saat audit lapangan dimulai, walaupun nomornya E6.'],
  ['E3', 'Audit Evidence Log', 'Diisi selama pemeriksaan: ID bukti, sumber, metode, uraian, verifikasi.'],
  ['E4', 'Audit Finding Report', 'Diisi setelah bukti dievaluasi: kategori, kriteria, bukti objektif, pernyataan temuan, konfirmasi auditee.'],
  ['E7', 'Catatan closing meeting', 'Dilaksanakan di akhir audit lapangan untuk menyampaikan temuan dan memberi kesempatan klarifikasi.'],
  ['E5', 'Audit Summary Report', 'Ringkasan proses, batasan, kesimpulan, dan tindak lanjut.'],
];
function ucd(root, ctx) {
  const data = ctx.data.ucd;
  const st = () => ({ zone: null, tab: 'dokumen', log: {}, ...ctx.get() });
  function syncStage() {
    const s = st();
    ctx.motion({ s: s.zone ? s.zone - 1 : -1 });
  }
  const docTable = (d) => {
    const rows = d.isi.filter(Array.isArray); const text = d.isi.filter((x) => typeof x === 'string');
    return `${text.map((t) => `<p>${esc(t)}</p>`).join('')}${rows.length ? `<div class="table-wrap"><table><tbody>${rows.map((r, i) => `<tr>${r.map((c) => i === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}`;
  };
  function pick(n) { ctx.set({ zone: n, tab: 'dokumen',doc:-1 }); ctx.done('pilih'); ctx.done('dokumen'); draw(); }
  function draw() {
    const s = st(); const p = s.zone ? data.paket[s.zone - 1] : null;
    root.innerHTML = `
      <p class="situation">${esc(data.organisasi)} ${caseTag('ucd')} <span class="ref-inline">Studi Kasus Simulasi Audit.docx bagian 1; seluruh data fiktif.</span></p>
      <div class="zones" role="group" aria-label="Pilih paket kelompok">${data.paket.map((x) => `<button type="button" class="zone" data-zone="${x.no}" aria-pressed="${s.zone === x.no}"><b class="num">${String(x.no).padStart(2, '0')}</b><span>${AREA_ID[x.no - 1]}</span></button>`).join('')}</div>
      <p class="note">Peta kampus pada model bersifat ilustratif. Nomor gedung hanya memilih paket kelompok.</p>
      ${p ? `<section class="packet">
        <h3>Kelompok ${p.no}: ${AREA_ID[p.no - 1]} <span class="en">${esc(p.area)}</span></h3>
        <p><b>Ruang lingkup.</b> ${esc(p.lingkup)}</p>
        <p><b>Kriteria awal.</b> ${esc(p.kriteria)}</p>
        <p class="note">${esc(data.catatan_annex)}</p>
        <div class="seg" role="tablist">${[['dokumen', 'Dokumen awal'], ['wawancara', 'Wawancara awal'], ['kertas', 'Kertas kerja E1 sampai E7']].map(([k, l]) => `<button type="button" class="seg-btn" role="tab" data-tab="${k}" aria-selected="${s.tab === k}" aria-pressed="${s.tab === k}">${l}</button>`).join('')}</div>
        ${s.tab === 'dokumen' ? `${p.dokumen.map((d) => `<details class="doc"><summary><span class="num">${d.kode}</span> ${esc(d.judul)}</summary><p class="meta">${esc(d.identitas['Pemilik dokumen'] || '')} · ${esc(d.identitas['Versi/tanggal'] || '')} · ${esc(d.identitas['Status'] || '')}</p>${docTable(d)}</details>`).join('')}
          <p class="flag-line"><span class="flag flag-warn">Perlu verifikasi</span> ${esc(p.catatan)}</p>
          <p class="note">Hubungan ke kertas kerja: kebijakan atau prosedur di paket menjadi kriteria di E1 dan E4; setiap dokumen dicatat di E3 dengan metode Document review; hal yang belum jelas menjadi pertanyaan di E2. ${tag('penalaran')}</p>` : ''}
        ${s.tab === 'wawancara' ? `<div class="interview">${p.wawancara.map((w) => `<details class="stepInterview"><summary>${esc(w.pihak)}</summary><p>${esc(w.teks)}</p></details>`).join('')}</div>
          <p><b>Catatan awal auditor.</b> ${esc(p.catatan_auditor)}</p><p class="note">${esc(data.pengingat)}</p>
          <p class="note">Hubungan ke kertas kerja: jawaban wawancara dicatat di E3 dengan metode Interview beserta narasumber dan waktunya; catatan awal auditor menjadi daftar bukti tambahan yang diminta di E2. ${tag('penalaran')}</p>` : ''}
        ${s.tab === 'kertas' ? `<p class="hint">Nomor formulir tidak sama dengan urutan waktu. Opening meeting (E6) terjadi di awal audit lapangan dan closing meeting (E7) di akhir, walaupun nomornya setelah E5. Urutan waktu di bawah adalah ${tag('penalaran')} berdasarkan tahapan audit di 9_Tahapan Audit slide 16 sampai 39.</p>
          <ol class="workpaper">${WORKPAPER.map(([c, t, d]) => `<li><span class="num">${c}</span> <b>${t}.</b> ${d}</li>`).join('')}</ol>
          <h4>E3 Audit Evidence Log (latihan)</h4>
          ${[1, 2, 3].map((i) => `<fieldset class="ev-log"><legend class="num">EV-0${i}</legend>
            <label class="field">Sumber atau narasumber<input type="text" data-log="${p.no}-${i}-sumber" value="${esc(s.log[`${p.no}-${i}-sumber`] || '')}"></label>
            <label class="field">Metode<select data-log="${p.no}-${i}-metode">${['', 'Interview', 'Document review', 'Observation', 'Sampling'].map((m) => `<option ${s.log[`${p.no}-${i}-metode`] === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
            <label class="field">Uraian bukti objektif<textarea rows="2" data-log="${p.no}-${i}-uraian">${esc(s.log[`${p.no}-${i}-uraian`] || '')}</textarea></label>
            <label class="field">Verifikasi atau catatan<input type="text" data-log="${p.no}-${i}-verif" value="${esc(s.log[`${p.no}-${i}-verif`] || '')}"></label></fieldset>`).join('')}
          <p class="note">Isi hanya dengan bukti dari paket dan jawaban wawancara. Buku ini tidak memuat kartu rahasia auditee, bukti lanjutan, atau kunci dosen.</p>` : ''}
      </section>` : '<p class="hint">Pilih salah satu dari delapan gedung untuk membuka paket kelompoknya.</p>'}`;
    syncStage();
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.zone) pick(Number(b.dataset.zone));
    if (b.dataset.tab) { ctx.set({ tab: b.dataset.tab }); if (b.dataset.tab === 'wawancara') ctx.done('wawancara'); draw(); }
  });
  root.addEventListener('change', (e) => {
    const k = e.target.dataset.log; if (!k) return;
    const s = st(); const log = { ...s.log, [k]: e.target.value }; ctx.set({ log });
    if (Object.values(log).filter((v) => v && v.trim()).length >= 4) ctx.done('kertas-kerja');
  });
  draw();
  return { sync: syncStage, onPick({ name }) { const m = name?.match(/^M07_Zone_(\d)$/); if (m) pick(Number(m[1])); } };
}

export const LABS = { 1: aset, 2: risiko, 3: annex, 4: rencana, 5: bukti, 6: temuan, 7: ucd };
export { CATEGORIES };
