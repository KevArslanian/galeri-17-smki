// Practice questions after each reading section, per desk, and a timed mixed exam.
// Questions live in book.quiz[desk]; each names its section by heading, so reordering sections keeps them attached.
import { SOURCES } from './data/sources.js';

const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (t) => e(t).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TYPE = { pg: 'Pilihan ganda', bs: 'Benar atau salah', situasi: 'Situasi ke kontrol', cnc: 'Sesuai atau tidak sesuai', soa: 'Baris SoA', temuan: 'Bukti ke temuan', rencana: 'Rencana audit' };
const KIND = { dosen: 'Kunci dari berkas dosen', latihan: 'Latihan buatan buku ini', penalaran: 'Penalaran buku ini' };
export const EXAM = { n: 50, minutes: 120 };

export function createDrill({ book, lessons, panel, getState, save, tone = () => {}, onClose = () => {} }) {
  const all = Object.values(book.quiz || {}).flat();
  const byId = new Map(all.map((q) => [q.id, q]));
  const sectionOf = (q) => (q.bagian == null ? -1 : (lessons[q.desk]?.bagian || []).findIndex((b) => b.h === q.bagian));
  const forSection = (desk, j) => (book.quiz?.[desk] || []).filter((q) => sectionOf(q) === j);
  const forDesk = (desk) => book.quiz?.[desk] || [];
  const right = (q) => getState().drill?.[q.id] === 1;
  let run = null, clock = 0;

  function start(title, list, mode = 'latihan', back = null) {
    clearInterval(clock);
    if (!list.length) return;
    // Option order is fixed per run so going back to a question shows the same layout; true/false keeps its order.
    run = { title, mode, back, i: 0, done: false, items: list.map((q) => ({ id: q.id, order: q.type === 'bs' ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)), pick: null })) };
    if (mode === 'ujian') { run.end = Date.now() + EXAM.minutes * 60000; clock = setInterval(tick, 1000); }
    draw();
  }
  function tick() {
    if (!run || run.mode !== 'ujian' || run.done) return clearInterval(clock);
    const left = run.end - Date.now(), el = document.querySelector('#drill-time');
    if (left <= 0) return finish();
    if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`;
  }
  const chips = (q) => `<p class="drill-src"><span class="${q.kind}">${KIND[q.kind] || q.kind}</span>${(q.src || []).map((s) => `<span>${e(SOURCES[s.k]?.file || s.k)} · ${e(s.at)}</span>`).join('')}${q.asal && q.asal !== 'baru' ? `<span>${e(q.asal)}</span>` : ''}</p>`;

  function draw() {
    if (!run) return;
    if (run.done) return result();
    const it = run.items[run.i], q = byId.get(it.id), exam = run.mode === 'ujian', answered = it.pick !== null;
    const opts = it.order.map((o) => {
      const cls = !exam && answered ? (o === q.a ? ' class="key"' : o === it.pick ? ' class="miss"' : '') : '';
      return `<button data-pick="${o}" aria-pressed="${it.pick === o}"${cls}${!exam && answered ? ' disabled' : ''}>${md(q.o[o])}</button>`;
    }).join('');
    const nav = exam ? `<nav class="drill-grid" aria-label="Nomor soal">${run.items.map((x, n) => `<button data-at="${n}" class="${n === run.i ? 'now' : ''}${x.pick !== null ? ' set' : ''}" aria-label="Soal ${n + 1}${x.pick !== null ? ', terjawab' : ''}">${n + 1}</button>`).join('')}</nav>` : '';
    const verdict = !exam && answered ? `<div class="drill-why"><b>${it.pick === q.a ? 'Tepat.' : 'Belum tepat.'}</b> ${it.pick === q.a ? '' : `Jawaban yang benar: ${md(q.o[q.a])}. `}${md(q.e)}${chips(q)}</div>` : '';
    const last = run.i === run.items.length - 1;
    const next = exam ? `<div class="drill-act"><button data-at="${run.i - 1}" ${run.i ? '' : 'disabled'}>← Sebelumnya</button>${last ? '' : `<button data-at="${run.i + 1}">Berikutnya →</button>`}<button class="go" data-finish>Selesai dan nilai</button></div>`
      : answered ? `<div class="drill-act"><button class="go" data-next>${last ? 'Lihat hasil' : 'Soal berikutnya'}</button></div>` : '';
    panel(run.title, `<div class="drill"><p class="drill-meta"><span>Soal ${run.i + 1} dari ${run.items.length}</span><span>${TYPE[q.type] || ''}</span>${exam ? `<span id="drill-time" aria-live="off"></span>` : ''}</p>
      <p class="drill-q">${md(q.q)}</p><div class="drill-opts" role="group" aria-label="Pilihan jawaban">${opts}</div><div role="status">${verdict}</div>${next}${nav}</div>`);
    if (exam) tick();
    // The explanation sits below the options; on a phone it would otherwise open off screen.
    if (answered && !exam) document.querySelector('#sheet .drill-why')?.scrollIntoView({ block: 'nearest' });
    document.querySelector(answered && !exam ? '#sheet [data-next]' : exam && answered ? `#sheet [data-pick="${it.pick}"]` : '#sheet .drill-opts button')?.focus({ preventScroll: true });
  }

  function finish() {
    clearInterval(clock);
    run.done = true;
    const st = getState(), mark = { ...st.drill };
    for (const it of run.items) if (it.pick !== null || run.mode === 'ujian') mark[it.id] = it.pick === byId.get(it.id).a ? 1 : 0;
    const score = run.items.filter((it) => it.pick === byId.get(it.id).a).length;
    save({ ...st, drill: mark, ...(run.mode === 'ujian' ? { exam: { at: Date.now(), score, n: run.items.length } } : {}) });
    result();
  }
  function result() {
    const score = run.items.filter((it) => it.pick === byId.get(it.id).a).length, n = run.items.length;
    const wrong = run.items.filter((it) => it.pick !== byId.get(it.id).a);
    const byDesk = {};
    for (const it of run.items) { const q = byId.get(it.id), d = (byDesk[q.desk] ??= [0, 0]); d[1]++; if (it.pick === q.a) d[0]++; }
    const desks = run.mode === 'ujian' ? `<p class="drill-desks">${Object.entries(byDesk).map(([d, [a, b]]) => `<span>Meja ${d}: ${a} / ${b}</span>`).join('')}</p>` : '';
    panel(run.title, `<div class="drill"><p class="drill-score"><b>${score}</b> dari ${n} benar${run.mode === 'ujian' ? `, nilai ${Math.round((score / n) * 100)}` : ''}.</p>${desks}
      ${wrong.length ? `<h3>Yang perlu dipelajari lagi</h3><ol class="drill-review">${wrong.map((it) => { const q = byId.get(it.id); return `<li><p>${md(q.q)}</p><p>${it.pick === null ? 'Tidak dijawab.' : `Jawaban Anda: ${md(q.o[it.pick])}.`} Jawaban yang benar: <b>${md(q.o[q.a])}</b>.</p><p class="drill-e">${md(q.e)}</p>${chips(q)}</li>`; }).join('')}</ol>` : '<p>Semua jawaban tepat.</p>'}
      <div class="drill-act">${wrong.length ? '<button class="go" data-redo="wrong">Ulangi yang salah</button>' : ''}<button data-redo="all">Ulangi semua</button>${run.back !== null ? '<button data-close>Kembali ke bacaan</button>' : ''}</div></div>`);
    tone(score === n ? 705 : 420);
  }

  // Returns true when the click belonged to the practice panel.
  function click(d) {
    if (d.drill !== undefined) { const [desk, j] = d.drill.split('.').map(Number); const list = j >= 0 ? forSection(desk, j) : forDesk(desk); start(j >= 0 ? lessons[desk].bagian[j].h : `Bank soal meja ${desk}`, j >= 0 ? list : shuffle(list).slice(0, +d.n || list.length), 'latihan', j); return true; }
    if ('exam' in d) { const pool = all.filter((q) => q.desk >= 1 && q.desk <= 7 && q.kind !== 'penalaran'); start('Simulasi UAS', shuffle(pool).slice(0, EXAM.n), 'ujian'); return true; }
    if (!run) return false;
    if (d.pick !== undefined) {
      const it = run.items[run.i];
      if (run.mode === 'latihan' && it.pick !== null) return true;
      it.pick = +d.pick;
      if (run.mode === 'latihan') { const q = byId.get(it.id); save({ ...getState(), drill: { ...getState().drill, [q.id]: it.pick === q.a ? 1 : 0 } }); tone(it.pick === q.a ? 640 : 300, .14); }
      draw(); return true;
    }
    if (d.next !== undefined) { if (run.i < run.items.length - 1) { run.i++; draw(); } else finish(); return true; }
    if (d.at !== undefined) { run.i = Math.max(0, Math.min(run.items.length - 1, +d.at)); draw(); return true; }
    if (d.finish !== undefined) { const open = run.items.filter((x) => x.pick === null).length; if (!open || confirm(`${open} soal belum dijawab. Selesaikan dan nilai sekarang?`)) finish(); return true; }
    if (d.redo !== undefined) { const ids = (d.redo === 'wrong' ? run.items.filter((it) => it.pick !== byId.get(it.id).a) : run.items).map((it) => byId.get(it.id)); start(run.title, d.redo === 'wrong' ? ids : shuffle(ids), run.mode, run.back); return true; }
    if (d.close !== undefined) { run = null; onClose(); return true; }
    return false;
  }

  // Section button in the reader: count, and how many the student last answered right.
  function sectionButton(desk, j) {
    const list = forSection(desk, j);
    if (!list.length) return '';
    const ok = list.filter(right).length;
    return `<button class="drill-open" data-drill="${desk}.${j}">Latihan bagian ini <span>${list.length} soal${ok ? ` · ${ok} benar` : ''}</span></button>`;
  }
  function deskSummary(desk) { const list = forDesk(desk); return { n: list.length, ok: list.filter(right).length }; }
  return { click, sectionButton, deskSummary, forDesk, total: all.length, stop: () => { clearInterval(clock); }, get running() { return run && run.mode === 'ujian' && !run.done; }, resume: () => { if (run) { if (run.mode === 'ujian' && !run.done) clock = setInterval(tick, 1000); draw(); } } };
}
