// Checks data/lesson/<n>.json against the schema and the extracted course text.
// Usage: node qa/lesson-check.mjs [0 1 2 ...]   (default: every file present)
// Fails on: bad schema, unknown source key, cited page beyond the file's page count, a number of two or more
// digits in a 'dosen' paragraph that is absent from every cited page, slop vocabulary, any phrase of five words
// repeated more than three times across the whole lesson set.
import fs from 'node:fs';
import path from 'node:path';
import { loadFragments, mergeLesson, supplementPages } from './fragments.mjs';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const DIR = path.join(ROOT, 'data/lesson');
const TEXT = JSON.parse(fs.readFileSync(path.join(ROOT, '../work/text.json'), 'utf8'));
const src = fs.readFileSync(path.join(ROOT, 'js/data/sources.js'), 'utf8');
const SOURCES = {};
for (const m of src.matchAll(/^\s*(\w+): \{ file: '([^']+)'/gm)) SOURCES[m[1]] = m[2];

const clean = (s) => s.replace(/&amp;/g, '&').toLowerCase();
const byFile = {};
const SUPP = supplementPages();
for (const [k, pages] of Object.entries(TEXT)) {
  const name = clean(path.basename(k)), extra = SUPP[name] || {};
  byFile[name] = pages.map((t, i) => (t.trim().length < 30 && extra[i + 1] ? extra[i + 1] : t));
}
const pagesOf = (key) => byFile[clean(SOURCES[key] || '')];

// --with design/write/x.json checks the lessons as they will be after that fragment is merged.
const argv = process.argv.slice(2), withFiles = [];
for (let i = 0; i < argv.length; i++) if (argv[i] === '--with') withFiles.push(argv.splice(i--, 2)[1]);
const frags = withFiles.length ? loadFragments(withFiles) : [];
const ids = argv.length ? argv : fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)) : [];
const SLOP = ['krusial', 'holistik', 'ekosistem', 'lanskap', 'memberdayakan', 'game-changer', 'sangat ', 'benar-benar', 'mari kita', 'di era ', '—'];
let fails = 0;
const fail = (id, msg) => { fails++; console.log(`FAIL ${id}: ${msg}`); };
const allText = [];

function pagesFrom(at) {
  const out = [];
  const body = at.replace(/^[^\d]*/, '');
  for (const part of body.split(/,/)) {
    const range = part.match(/(\d+)\s*(?:sampai|-|–)\s*(\d+)/);
    if (range) for (let i = +range[1]; i <= +range[2]; i++) out.push(i);
    else for (const n of part.match(/\d+/g) || []) out.push(+n);
  }
  return out;
}
const digits = (s) => (s.match(/\d[\d.,]*\d|\d/g) || []).map((x) => x.replace(/[.,]/g, ''));

for (const id of ids) {
  let L;
  try { L = JSON.parse(fs.readFileSync(path.join(DIR, `${id}.json`), 'utf8')); } catch (e) { fail(id, `invalid JSON ${e.message}`); continue; }
  try { L = mergeLesson(L, frags, +id).lesson; } catch (e) { fail(id, e.message); continue; }
  if (String(L.id) !== String(id)) fail(id, 'id does not match file name');
  for (const k of ['title', 'inti']) if (typeof L[k] !== 'string' || !L[k]) fail(id, `missing ${k}`);
  if (!Array.isArray(L.bagian) || L.bagian.length < 3) fail(id, 'needs at least 3 bagian');
  if (!Array.isArray(L.istilah) || L.istilah.length < 4) fail(id, 'needs at least 4 istilah');
  const words = (s) => s.split(/\s+/).filter(Boolean).length;
  let total = words(L.inti || '');
  for (const [i, b] of (L.bagian || []).entries()) {
    const tag = `bagian ${i + 1}`;
    if (!b.h || !Array.isArray(b.p) || !b.p.length) { fail(id, `${tag}: needs h and p[]`); continue; }
    if (!['dosen', 'penalaran'].includes(b.kind)) fail(id, `${tag}: kind must be dosen or penalaran`);
    if (!(b.part === null || Number.isInteger(b.part))) fail(id, `${tag}: part must be an integer or null`);
    const text = [b.h, ...b.p, ...(b.poin || []), b.contoh || ''].join(' ');
    total += words(text);
    allText.push(text);
    const cited = new Set();
    if (b.kind === 'dosen' && !(b.sumber || []).length) fail(id, `${tag}: a dosen section needs sumber`);
    for (const s of b.sumber || []) {
      const pages = pagesOf(s.k);
      if (!pages) { fail(id, `${tag}: unknown source key ${s.k}`); continue; }
      for (const n of pagesFrom(s.at || '')) {
        if (n < 1 || n > pages.length) fail(id, `${tag}: ${s.k} has ${pages.length} pages, cited ${n}`);
        else cited.add(clean(pages[n - 1]).replace(/[.,]/g, ''));
      }
    }
    if (b.kind === 'dosen' && cited.size) {
      const haystack = [...cited].join(' ');
      const have = new Set(digits(haystack));
      for (const n of digits(text)) if (n.length >= 2 && !have.has(n) && !haystack.includes(n)) fail(id, `${tag}: number ${n} is not on the cited pages`);
    }
  }
  for (const t of L.istilah || []) { if (!t.t || !t.d) fail(id, 'istilah needs t and d'); allText.push(`${t.t} ${t.d}`); total += words(`${t.t} ${t.d}`); }
  const blob = JSON.stringify(L).toLowerCase();
  for (const w of SLOP) if (blob.includes(w)) fail(id, `slop word "${w.trim()}"`);
  if (/bukan [^.]{3,60}(tetapi|melainkan|tapi)/i.test(blob)) fail(id, 'contrast framing "bukan X tetapi Y"');
  console.log(`${id}: ${(L.bagian || []).length} bagian, ${(L.istilah || []).length} istilah, about ${total} words`);
}

const grams = new Map();
for (const t of allText) {
  const w = t.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  for (let i = 0; i + 5 <= w.length; i++) { const g = w.slice(i, i + 5).join(' '); grams.set(g, (grams.get(g) || 0) + 1); }
}
for (const [g, n] of grams) if (n > 3) fail('all', `phrase repeated ${n} times: "${g}"`);
console.log(fails ? `${fails} failure(s)` : 'LESSON OK');
process.exit(fails ? 1 : 0);
