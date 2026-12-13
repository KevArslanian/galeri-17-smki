# Brief for writers: readings and practice questions

The student uses this website to study SMKI (ISO/IEC 27001:2022) for a Moodle final exam on 17 December 2026. Two things are missing: readings that cover every Annex A control and every clause, and practice questions after every reading section. You write one part of that as a fragment file. Correctness comes first, then plain clear Indonesian.

Project root: `/Users/macbookpro/Documents/Codex/2026-12-12/new-chat/smki-anatomy-v2` (paths below are relative to it).

## What you may touch

Write only your own fragment file `design/write/<your id>.json`. Do not edit `data/`, `js/`, `world/`, `qa/` or any other writer's file. Do not use Moodle, email or web tools. Never write student names, NIM numbers, group members, or Google Drive or Sheets links.

## Sources (all already extracted)

| File | What it is |
|---|---|
| `data/annex.json` | the 93 controls: `code`, English `title`, official `text`, PDF `page`, Indonesian `title_id` (use these names) |
| `design/sources/annex5_slides.json` | lecturer slides for A.5.1 to A.5.37, verbatim: control, purpose, Indonesian bullets, examples, `discrepancy` |
| `design/sources/annex68_materi.json` | lecturer deck for A.6.1 to A.8.34, verbatim, with `pages` and `discrepancy` |
| `design/sources/klausul6_10.json` | ISO text of clauses 6.1.1 to 10.2 with page, plus lecturer slide text per page; `tugas` = the 20 assignment questions |
| `design/sources/tugas_items.json` | every item of the six graded assignments, verbatim, with no answers |
| `design/sources/banksoal78.json`, `simulasi50.json` | 128 existing practice questions with keys and explanations |
| `design/sources/coverage.md` | topics of the lecturer decks that the readings do not cover yet |
| `../work/notes/NN.txt` | text of every course file, one line per page or slide: `<n> <text>` (01 week 1, 02 week 2, 04 Annex A pdf, 05 Annex 6-8, 07 SOA, 08 to 11 audit decks, 16 ISO 27001 text) |
| `data/lesson/0.json` to `8.json` | the current readings; read 3.json and 4.json first, they are the style to match |
| `js/data/sources.js` | the source keys you cite: `week1`, `week2`, `iso27001`, `annexa`, `annex5` (unit slide), `annex68`, `soa`, `studisoa`, `templatesoa`, `audit8`, `audit9`, `audit10`, `latihanplan`, `audit11`, `studiaudit`, `buktiaudit`, `kertaskerja`, `silabus` |

Page numbers in citations are the page or slide numbers in those files (the `<n>` in notes files, `slides` in annex5_slides.json, `pages` in annex68_materi.json, `page` in annex.json, `iso_page` in klausul6_10.json).

## Fragment format

```json
{
  "desk": 3,
  "insert": [
    { "after": "Tema Fisik dan tema Teknologi", "desk": 3, "bagian": [
      { "h": "A.5.15 sampai A.5.18 · Akses dan identitas", "kind": "dosen", "part": 0,
        "p": ["**A.5.18 Hak akses** (*access rights*). ...", "..."],
        "sumber": [{ "k": "annexa", "at": "hlm. 2" }, { "k": "annex5", "at": "slide 29 sampai 30" }] }
    ]}
  ],
  "quiz": [
    { "id": "w1-018", "desk": 3, "bagian": "A.5.15 sampai A.5.18 · Akses dan identitas", "type": "situasi",
      "q": "...", "o": ["A.5.18 Hak akses", "...", "...", "..."], "a": 0,
      "e": "...", "src": [{ "k": "annex5", "at": "slide 30" }], "kind": "latihan", "asal": "baru" }
  ]
}
```

- Use the exact headings given in your task (they are fixed in `design/write/outline.json`; other writers tag questions with them).
- `after` is an existing heading of that desk's lesson. Several writers may insert after the same heading; the merge keeps their order.
- `part` is the tour step of the section: desk 3 uses 0 for A.5, 1 for A.6, 2 for A.7, 3 for A.8; new sections on other desks use `null`.
- `kind` of a section: `dosen` when it states what the course files say (needs `sumber`), `penalaran` for the book's own reasoning.
- Formatting in text: `**bold**` and `*italic*` only. Put English terms in italic.

## Reading rules

- Plain, standard (baku) Indonesian that a student would say aloud. Full sentences, active voice, neutral third person like the existing lessons.
- Never write: krusial, holistik, ekosistem, lanskap, memberdayakan, sangat, benar-benar, "mari kita", "di era", em dashes, "bukan X tetapi Y", rhetorical questions, metaphors for abstract things, recap or summary sentences at the end of a section.
- Numbers: use only numbers that appear on the pages you cite (the checker fails on any number of two or more digits missing from the cited pages, and control codes count). Never invent figures.
- Examples set on a campus (SIA, Moodle, kartu mahasiswa, laboratorium, UPT TI) are welcome; keep them short, fictional and plausible, and never present them as facts from the course files.
- The checker fails when any five-word phrase appears more than three times across all lessons. Do not write entries from a template; vary sentence openings and structure on purpose.
- Where a lecturer slide disagrees with the official text (`discrepancy` fields), follow the official text and say so in one short sentence.

Control entries (desk 3 writers): one paragraph per control, in code order, starting with `**A.x.y <title_id>** (*<English title>*).` and then about 50 to 110 words:
1. What the control asks, paraphrased from the official text.
2. What the lecturer's slide adds (examples, frequencies, steps, roles), and cite that slide or page in the section's `sumber`.
3. Where it helps, a short campus example or the control it is easily confused with and the difference.

You may open a section with one short lead paragraph that has no control code.

## Question rules

- Every question has: unique `id` with your prefix, `desk`, `bagian` (exact heading, or `null` for a whole-desk question), `type`, `q`, `o`, `a` (0-based key), `e`, `src`, `kind`, `asal`.
- Types:
  - `pg`: multiple choice, 4 options.
  - `bs`: true or false, `o` exactly `["Benar","Salah"]`.
  - `situasi`: a situation, then pick the Annex control. Options are `A.x.y <title_id>`.
  - `cnc`: an audit situation, then "Sesuai" or "Tidak sesuai" plus the control, as in Latihan Annex 6-8.
  - `soa`: a SoA row decision, such as Applicable or Not Applicable plus implementation status.
  - `temuan`: evidence, then a finding.
  - `rencana`: tujuan, ruang lingkup or kriteria audit.
- The key must follow from the cited source. `e` gives one to three sentences: why the key is right (name the clause or control) and why the most tempting wrong option is wrong.
- Wrong options must be plausible. Draw them from controls or clauses that students confuse. Keep options of similar length.
- Never use "semua benar", "a dan b" or "tidak ada jawaban". Never let the longest option always be the key.
- `kind`:
  - `dosen`: the key is stated directly in a lecturer file or the ISO text (definitions, facts, clause contents).
  - `latihan`: the material is applied to a made-up situation.
  - `penalaran`: avoid.
- `asal`:
  - `"baru"` for a question you wrote.
  - `"tugas Annex 5 no. 7"` (and the like) when you built it from an assignment item. The assignments have no official answers, so derive the key from the control text, mark the question `latihan`, and skip any item where two controls fit equally well.
  - `"Bank Soal no. N"` or `"Simulasi no. N"` when you import an existing question.
- Write questions that a student who studied the reading can answer, and that look like an exam question, not like trivia about slide numbers.

## Checks you must pass before you finish

```
node qa/lesson-check.mjs --with design/write/<id>.json      # must end with LESSON OK
node qa/quiz-check.mjs design/write/<id>.json               # must end with QUIZ OK (fix warnings where they are real)
```

When done, report in a few lines:
- number of sections, paragraphs and questions, plus the question count per type;
- any source discrepancy you noted in the text;
- anything you skipped and why.
