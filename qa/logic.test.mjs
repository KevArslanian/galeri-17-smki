import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LIKELIHOOD, IMPACT, matrix, category, score } from '../js/logic/risk.js';
import * as P from '../js/logic/progress.js';
import { search, normalizeCode, byTheme } from '../js/logic/annex.js';
import { CHAPTERS } from '../js/data/chapters.js';
import { TOUR, TOUR_ORDER } from '../js/data/tour.js';

const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const annex = json('../data/annex.json');
const ucd = json('../data/ucd.json');

function memStore() { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; }

test('risk matrix: all 25 cells match the lecturer example (week 2.pdf p. 10)', () => {
  const expected = [
    [1, 10, 50, 100, 200], [2, 20, 100, 200, 400], [4, 40, 200, 400, 800], [8, 80, 400, 800, 1600], [10, 100, 500, 1000, 2000],
  ];
  const m = matrix();
  assert.equal(m.length * m[0].length, 25);
  m.forEach((row, i) => row.forEach((cell, j) => {
    assert.equal(cell.score, expected[i][j]);
    const v = cell.score;
    const want = v <= 50 ? 'rendah' : v <= 200 ? 'sedang' : v <= 500 ? 'tinggi' : 'sangat-tinggi';
    assert.equal(cell.category, want, `cell ${i},${j} = ${v}`);
  }));
});

test('risk: 4 x 50 = 200 is Sedang, 4 x 100 = 400 is Tinggi; boundaries are inclusive', () => {
  assert.equal(category(score(4, 50)).key, 'sedang');
  assert.equal(category(score(4, 100)).key, 'tinggi');
  assert.equal(category(50).key, 'rendah');
  assert.equal(category(51).key, 'sedang');
  assert.equal(category(500).key, 'tinggi');
  assert.equal(category(501).key, 'sangat-tinggi');
  assert.throws(() => category(0));
  assert.deepEqual(LIKELIHOOD.map((x) => x.v), [1, 2, 4, 8, 10]);
  assert.deepEqual(IMPACT.map((x) => x.v), [1, 10, 50, 100, 200]);
});

test('annex: 93 unique codes, 37/8/14/34, every control has text, page and Indonesian name', () => {
  assert.equal(annex.length, 93);
  assert.equal(new Set(annex.map((c) => c.code)).size, 93);
  assert.deepEqual(['5', '6', '7', '8'].map((t) => byTheme(annex, t).length), [37, 8, 14, 34]);
  for (const c of annex) {
    assert.ok(c.title.length > 3 && c.text.length > 20 && c.page >= 1 && c.page <= 8, c.code);
    assert.ok(c.title_id.length > 3, `title_id ${c.code}`);
  }
});

test('annex search: by code in several spellings and by English or Indonesian term', () => {
  assert.equal(normalizeCode('A.8.5'), '8.5');
  assert.equal(normalizeCode('a 5 15'), '5.15');
  assert.deepEqual(search(annex, 'A.8.13').map((c) => c.code), ['8.13']);
  assert.ok(search(annex, 'backup').some((c) => c.code === '8.13'));
  assert.ok(search(annex, 'authentication').some((c) => c.code === '8.5'));
  assert.equal(search(annex, '').length, 0);
});

test('annex search: every example shown in the UI placeholders returns the expected controls', () => {
  const has = (q, codes) => { const got = search(annex, q).map((c) => c.code); codes.forEach((c) => assert.ok(got.includes(c), `${q} -> ${c} (got ${got.join(', ')})`)); };
  has('pemasok', ['5.19', '5.20', '5.22']);
  has('autentikasi', ['5.17', '8.5']);
  has('MFA', ['8.5']);
  has('mfa', ['8.5']);
  has('backup', ['8.13']);
  has('cloud', ['5.23']);
  has('supplier', ['5.19']);
  has('akses', ['5.15', '5.18']);
  assert.deepEqual(search(annex, '8.5').map((c) => c.code), ['8.5']);
  assert.deepEqual(search(annex, 'A.8.13').map((c) => c.code), ['8.13']);
});

test('UCD: eight packets, four documents each, interview answers and auditor note', () => {
  assert.equal(ucd.paket.length, 8);
  ucd.paket.forEach((p, i) => {
    assert.equal(p.no, i + 1);
    assert.equal(p.dokumen.length, 4, `docs ${p.no}`);
    assert.equal(p.wawancara.length, 6, `interview ${p.no}`);
    assert.ok(p.lingkup && p.kriteria.includes('Annex') && p.catatan_auditor, `meta ${p.no}`);
  });
});

test('progress: steps, track weights, Ulangi clears only the current attempt', () => {
  const store = memStore();
  let s = P.load(store);
  s = P.markStep(s, 2, 'uji-200');
  s = P.markStep(s, 2, 'uji-200');
  s = P.setAttempt(s, 2, { l: 2 });
  s = P.setAttempt(s, 5, { open: { record: true } });
  s = P.toggleBookmark(s, 'bab-2');
  P.save(store, s);
  s = P.load(store);
  assert.deepEqual(s.steps[2], ['uji-200']);
  const counts = Object.fromEntries(CHAPTERS.map((c) => [c.id, c.steps.length]));
  const tp = P.trackProgress(s, counts);
  assert.ok(tp.A > 0 && tp.B === 0);
  s = P.resetAttempt(s, 2);
  assert.equal(s.attempts[2], undefined);
  assert.deepEqual(s.attempts[5], { open: { record: true } });
  assert.deepEqual(s.steps[2], ['uji-200']);
  assert.deepEqual(s.bookmarks, ['bab-2']);
  store.setItem(P.STORAGE_KEY, '{broken');
  assert.deepEqual(P.load(store), P.emptyState());
});

test('tour: covers all seven rooms, starts at room 05, every focus has a caption source', () => {
  assert.deepEqual([...TOUR_ORDER].sort(), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(TOUR_ORDER[0], 5);
  for (const room of TOUR_ORDER) {
    assert.ok(TOUR[room].length >= 3, `room ${room}`);
    TOUR[room].forEach((s) => assert.ok(s.src, `src room ${room}`));
  }
  assert.equal(TOUR[7].length, 8);
});

test('chapters: every chapter has an application question with feedback for each wrong option', () => {
  for (const ch of CHAPTERS) {
    const a = ch.apply;
    assert.ok(a && a.options.length >= 2 && a.answer < a.options.length, `apply ${ch.id}`);
    a.options.forEach((_, i) => { if (i !== a.answer) assert.ok(a.miss[i], `miss ${ch.id}/${i}`); });
  }
});
const plan=json('../SMKI_V2.plan.json')
test('V2 · 30 clips, with actual transforms and timing, no duplicate identifiers',()=>{
 const seen=new Set()
 for(let key of ['H','B1','B2','B3','B4','B5','B6','B7','F']){
 const buf=readFileSync(new URL('../models/'+key+'.glb',import.meta.url)),raw=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)))
 assert.equal(buf.readUInt32LE(8),buf.length)
 for(let clip of raw.animations){
 assert.ok(!seen.has(clip.name));seen.add(clip.name)
 assert.ok(clip.channels.length)
 for(let ch of clip.channels){assert.ok(raw.nodes[ch.target.node].name);let sam=clip.samplers[ch.sampler];assert.ok(raw.accessors[sam.input].max[0]>0)}
 }
 }
 assert.deepEqual([...seen].sort(),plan.assets.filter(x=>x.engine==='GLB').map(x=>x.track).sort())
})
test('V2 · 80 exercises, 32 documents, 31 activities, 36 tour stops',()=>{
 assert.deepEqual(Object.values(json('../data/tasks.json')).map(x=>x.length),[20,30,30])
 assert.equal(new Set(ucd.paket.flatMap(z=>z.dokumen.map(d=>d.kode))).size,32)
 assert.equal(CHAPTERS.flatMap(c=>c.steps).length,31)
 assert.equal(TOUR_ORDER.length+Object.values(TOUR).flat().length,36)
})
