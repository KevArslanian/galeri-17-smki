// Checks practice questions. Usage: node qa/quiz-check.mjs [design/write/x.json ...]
// With fragment files it checks their quiz against the lessons as merged with them; without, it checks data/quiz/*.json.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadFragments, mergeLesson, outline } from './fragments.mjs';
const OUTLINE = outline();

const TEXT = JSON.parse(fs.readFileSync(path.join(ROOT, '../work/text.json'), 'utf8'));
const src = fs.readFileSync(path.join(ROOT, 'js/data/sources.js'), 'utf8');
const SOURCES = {};
for (const m of src.matchAll(/^\s*(\w+): \{ file: '([^']+)'/gm)) SOURCES[m[1]] = m[2];
const clean = (s) => s.replace(/&amp;/g, '&').toLowerCase();
const count = {};
for (const [k, pages] of Object.entries(TEXT)) count[clean(path.basename(k))] = pages.length;

const TYPES = ['pg', 'bs', 'situasi', 'cnc', 'soa', 'temuan', 'rencana'];
const KINDS = ['dosen', 'latihan', 'penalaran'];
const SLOP = ['krusial', 'holistik', 'ekosistem', 'lanskap', 'memberdayakan', 'game-changer', 'sangat ', 'benar-benar', 'mari kita', '—'];
const GIVEAWAY = /semua (jawaban|pilihan|opsi|benar)|tidak ada (jawaban|yang benar)|\b[abcd] dan [abcd]\b|di atas benar/i;

const files = process.argv.slice(2);
const frags = files.length ? loadFragments(files) : [];
const items = files.length ? frags.flatMap((f) => (f.quiz || []).map((q) => ({ ...q, _f: path.basename(f.file) })))
  : fs.readdirSync(path.join(ROOT, 'data/quiz')).filter((f) => f.endsWith('.json')).flatMap((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data/quiz', f), 'utf8')).map((q) => ({ ...q, _f: f })));
const lessons = {};
for (let d = 0; d <= 8; d++) lessons[d] = mergeLesson(JSON.parse(fs.readFileSync(path.join(ROOT, `data/lesson/${d}.json`), 'utf8')), frags, d).lesson;

let fails = 0, warns = 0;
const fail = (q, m) => { fails++; console.log(`FAIL ${q._f} ${q.id ?? '?'}: ${m}`); };
const warn = (q, m) => { warns++; console.log(`warn ${q._f} ${q.id ?? '?'}: ${m}`); };
const ids = new Set(), stems = new Map(), per = {};
for (const q of items) {
  if (typeof q.id !== 'string' || !q.id) fail(q, 'needs string id');
  else if (ids.has(q.id)) fail(q, 'duplicate id'); else ids.add(q.id);
  if (!Number.isInteger(q.desk) || q.desk < 0 || q.desk > 8) { fail(q, 'desk must be 0 to 8'); continue; }
  if (q.bagian !== null && !lessons[q.desk].bagian.some((b) => b.h === q.bagian) && !(files.length && (OUTLINE[q.desk] || []).includes(q.bagian))) fail(q, `bagian "${q.bagian}" is not a heading of lesson ${q.desk}`);
  if (!TYPES.includes(q.type)) fail(q, `type must be one of ${TYPES}`);
  if (!KINDS.includes(q.kind)) fail(q, `kind must be one of ${KINDS}`);
  if (typeof q.q !== 'string' || q.q.length < 15) fail(q, 'q too short');
  if (!Array.isArray(q.o) || q.o.length < 2 || q.o.length > 4 || q.o.some((x) => typeof x !== 'string' || !x.trim())) fail(q, 'o needs 2 to 4 non-empty strings');
  else {
    if (new Set(q.o.map((x) => x.trim().toLowerCase())).size !== q.o.length) fail(q, 'options repeat');
    if (q.type === 'bs' && JSON.stringify(q.o) !== '["Benar","Salah"]') fail(q, 'bs options must be ["Benar","Salah"]');
    if (q.o.some((x) => GIVEAWAY.test(x))) fail(q, 'option of the "semua benar / a dan b" kind');
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) fail(q, 'a out of range');
    else if (q.type !== 'bs') {
      const len = q.o.map((x) => x.length), rest = len.filter((_, i) => i !== q.a);
      if (len[q.a] > 1.4 * Math.max(...rest) && len[q.a] - Math.max(...rest) > 25) warn(q, 'key is by far the longest option');
    }
  }
  if (typeof q.e !== 'string' || q.e.length < 40) fail(q, 'e (explanation) too short');
  if (!Array.isArray(q.src) || !q.src.length) fail(q, 'src needs at least one {k, at}');
  for (const s of q.src || []) {
    const n = count[clean(SOURCES[s.k] || '')];
    if (!n) { fail(q, `unknown source ${s.k}`); continue; }
    for (const p of String(s.at || '').replace(/^[^\d]*/, '').match(/\d+/g) || []) if (+p < 1 || +p > n) fail(q, `${s.k} has ${n} pages, cited ${p}`);
  }
  if (typeof q.asal !== 'string' || !q.asal) fail(q, 'asal missing');
  const blob = JSON.stringify([q.q, q.o, q.e]).toLowerCase();
  for (const w of SLOP) if (blob.includes(w)) fail(q, `slop word "${w.trim()}"`);
  const stem = String(q.q).toLowerCase().replace(/\W+/g, ' ').trim();
  if (stems.has(stem)) fail(q, `same question as ${stems.get(stem)}`); else stems.set(stem, q.id);
  const key = `${q.desk}|${q.bagian}`; per[key] = (per[key] || 0) + 1;
}
const byDesk = {};
for (const q of items) byDesk[q.desk] = (byDesk[q.desk] || 0) + 1;
console.log('per desk', JSON.stringify(byDesk), 'total', items.length);
if (!files.length) for (let d = 0; d <= 8; d++) for (const b of lessons[d].bagian) if ((per[`${d}|${b.h}`] || 0) < 2) { warns++; console.log(`warn lesson ${d} "${b.h}": ${per[`${d}|${b.h}`] || 0} questions`); }
console.log(fails ? `${fails} failure(s), ${warns} warning(s)` : `QUIZ OK, ${warns} warning(s)`);
process.exit(fails ? 1 : 0);
