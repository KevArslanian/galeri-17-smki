# Verifier v1 log: w1.json (A.5.1 to A.5.18) and w3.json (A.6, A.7)

## Duplicate pairs (coordinator task): all six agree, w3 copies deleted

No disagreement found. For each pair the C/NC verdict (where the bank item has one) and the control match.

- Latihan Annex 6-8 no. 2: w3-009 key "Tidak sesuai, A.6.3"; bank-67 (w7) key "Tidak sesuai, A.6.3 (kesadaran dan pelatihan)". Agree. Deleted w3-009.
- no. 9: w3-010 key "Sesuai, A.6.2"; bank-68 key "Sesuai, A.6.2 (dan A.6.6)". Agree on verdict and primary control. Deleted w3-010.
- no. 16: w3-035 key "Sesuai, A.7.7"; bank-66 key "Sesuai, A.7.7 dan A.8.1". Agree on verdict and primary control. Deleted w3-035.
- no. 19: w3-036 key "Tidak sesuai, A.7.5"; bank-58 key "A.7.5 Perlindungan terhadap ancaman fisik dan lingkungan". Agree. Deleted w3-036.
- no. 21: w3-037 key "Tidak sesuai, A.7.4"; bank-62 key "A.7.4 Pemantauan keamanan fisik". Agree. Deleted w3-037.
- no. 3: w3-032 key "Tidak sesuai, A.7.7"; sim-44 (w8) key "A.7.7 Meja bersih dan layar bersih". Agree. Deleted w3-032.

Notes for the coordinator (I did not edit w7 or w8):
- bank-68 and bank-66 name a second control (A.6.6, A.8.1) that w3 never offered. I treated this as agreement, since verdict and primary control match. Overrule if you read it as a disagreement.
- bank-58, bank-62 and sim-44 are `situasi` items, so the Sesuai/Tidak sesuai judgement for latihan no. 3, 19 and 21 is no longer practised anywhere in w3. Remaining w3 cnc items: latihan no. 6, 12, 13, 15, 24, 25, 29.
- bank-58 `e` says A.7.8 "juga relevan". A.7.8 is not among its options, so the key stays single-answer, but the w7 verifier may want to look at that sentence.
- sim-46 cites latihan no. 12 but describes a different situation (screening done before hiring, a positive case); w3-011 (screening only for directors) is kept.
- Before deleting I grepped `design/`, `data/`, `qa/`, `js/` for the six ids: they appear only in w3.json.

## Changes

w3.json, coordinator format task:
- A.6.1, A.6.7, A.7.7 paragraphs: bold lead repeated the English name, as in "**A.6.1 Penyaringan atau pemeriksaan latar belakang (screening)** (*Screening*)". Removed the parenthesised English inside the bold. A.6.6 keeps "(NDA)": the body of A.6.2 and A.6.6 uses "NDA" as a bare abbreviation, so the bold is where it is introduced, and dropping it would not remove the English anyway, because the title_id itself reads "Perjanjian kerahasiaan atau nondisclosure agreement".

w3.json, content:
- A.6.1 paragraph and w3-001 `e`: "mengulanginya secara berkala" for the official "on an ongoing basis" (data/annex.json 6.1, annexa hlm. 4). Changed to "secara berkelanjutan".
- A.6.4 paragraph: said the difference from A.6.3 is timing, "pelatihan mencegah pelanggaran, sedangkan proses disipliner mengatur akibat sesudah pelanggaran terjadi". The purpose on annex68 hlm. 7 includes "to deter and appropriately deal with" violators, so the disciplinary process also prevents. Reworded: training gives knowledge, the disciplinary process sets consequences, and per its purpose the communicated consequences also deter (*deter*).
- w3-003 `e`: "A.6.4 baru berperan setelah ada pelanggaran", same problem (annex68 hlm. 7, "to deter"). Changed to "A.6.4 mengatur proses disipliner terhadap personel yang melanggar kebijakan, sedangkan poster dan kelas ini tidak menindak siapa pun."
- w3-018 `q` and `e`: stem said "tiga lapis batas" and "Penetapan garis batas ini", echoing the key's title_id "Batas keamanan fisik" (data/annex.json 7.1); "dinding beton ruang server tanpa jendela" also pulled toward A.7.3, "Physical security for offices, rooms and facilities shall be designed and implemented" (annexa hlm. 4). Stem rewritten as "tiga lapis pelindung yang mengelilingi area berisi server: pagar luar halaman, dinding gedung, lalu dinding ruang server. Penetapan ketiga lapis itu menerapkan kontrol ...". Added one `e` sentence ruling out A.7.3 (one room versus the layers around the whole area). Key unchanged (A.7.1).
- w3-006 `e` (reported by the w2 verifier via the coordinator): said A.5.20 is "bukan perjanjian kerahasiaan yang diteken tiap konsultan", which reads against annex5 slide 32 (A.5.20), listing "NDA organisasi pemasok atau setiap personil". Reworded to the rule in the w2 reading: an agreement each consultant signs falls under A.6.6, whose official text names confidentiality agreements "signed by personnel and other relevant interested parties" (annexa hlm. 4); security requirements written into the supplier contract, including its confidentiality clause, fall under A.5.20 (annexa hlm. 2). The new text makes no claim about the slide. src annexa "hlm. 4" changed to "hlm. 2, 4". Key unchanged (A.6.6).
- w3-009, w3-010, w3-032, w3-035, w3-036, w3-037: deleted as duplicates (see top).

w1.json:
- w1-003: stem ended "untuk masalah penggabungan peran ini", which nearly names the key A.5.3 Pemisahan tugas; without that phrase the distractors A.8.2 (programmer "memegang akun administrator basis data produksi"; A.8.2 "allocation and use of privileged access rights shall be restricted", annexa hlm. 5), A.8.32 ("dapat menyetujui sendiri perubahan"; A.8.32 change management, annexa hlm. 7) and A.5.18 were defensible. Dropped the phrase ("untuk kondisi ini"), replaced the three distractors with A.8.4 Akses ke kode sumber (ruled out: annex5 slide 9 gives the programmer "Akses ke source code"), A.5.2 and A.5.4, rewrote `e` to rule out A.5.2 and A.8.4, src annexa "hlm. 1, 2, 5, 7" changed to "hlm. 1, 5". Key unchanged (A.5.3). Kept rather than deleted because it is the only `situasi` item for A.5.3.
- w1-017: distractor A.8.12 DLP fits a teacher exporting grades to a personal flash drive almost as well as the key A.5.10 (A.8.12: measures "applied to ... devices that process, store or transmit sensitive information", annexa hlm. 6). Replaced with "A.8.3 Pembatasan akses terhadap informasi", which the stem shows is already met ("hanya dapat dibuka dosen pengampu"). Rewrote `e` to explain A.8.3; src annexa "hlm. 1, 2, 6" changed to "hlm. 1, 2, 5, 6".
- w1-023 (tugas Annex 5 no. 7): distractor A.5.10 was defensible, because the lecturer's A.5.10 handling slide covers transfer (annex5 slide 19, "Aset yang digunakan untuk: Penyimpanan; Pengolahan; Transfer"), and `e` only argued against A.5.13. Replaced A.5.10 with "A.5.12 Klasifikasi informasi" (the document is already rahasia); `e` now also rules out A.5.12 and adds one sentence on A.8.12 (technical leak prevention versus the missing sending procedure); src annexa "hlm. 1, 2, 6" changed to "hlm. 2, 6".
- w1-024 (tugas Annex 5 no. 29): the added clause "aturan tentang penggunaan informasi yang diperbolehkan" nearly repeats the key's title_id "Penggunaan informasi dan aset terkait yang dapat diterima" (data/annex.json 5.10). Changed to "aturan tentang hal yang boleh dan tidak boleh dilakukan dengan informasi itu". Key unchanged.

## Checked and left unchanged

- All w1 and w3 reading claims about slide content match the sources:
  - A.5: the three policy levels and examples (A.5.1, slides 6 to 7), the SoD matrix (A.5.3, slide 9), the four methods (A.5.4, slide 10), the four parties and kapan/siapa/bagaimana (A.5.5, slide 11), the 3 layers and the a) to f) activities (A.5.7, slides 13 to 14).
  - A.5 continued: the asset table columns and owner duties (A.5.9, slides 16 to 17), considerations b, c and f (A.5.10, slide 20), the label table (A.5.13, slide 23), the email rules and agreement items (A.5.14, slides 24 to 25), the six registration steps (A.5.16, slide 27), the review "misalnya 1 bulan sekali" plus mutasi/promosi/demosi (A.5.18, slide 30).
  - A.6 and A.7: the A.6.3 table frequencies (hlm. 6), the "2 tahun" example (A.6.5, hlm. 8), the NDA contents (hlm. 9), the six monitoring steps (A.7.4, hlm. 17), the five utility rules (A.7.11, hlm. 26), the three maintenance conditions (A.7.13, hlm. 28), and the photos and images on A.7.3, A.7.12 and A.7.13 (deck notes `not_transcribed`).
  - Discrepancy sentences for A.5.6, A.5.7 and A.7.10 follow the official text as BRIEF requires.
- w1-010 (tugas no. 2): A.5.35 is a distractor for "kebijakan tidak pernah ditinjau". A.5.1's text says "reviewed at planned intervals", while A.5.35 is an independent review of the overall approach. Kept, single answer.
- w1-030: A.5.14 is a distractor for sending a reset password through a WhatsApp group. The stem also has the missing identity check, which only A.5.17 covers (slide 28). Kept.
- Remaining cnc keys from Latihan Annex 6-8 (no. 6, 12, 13, 15, 24, 25, 29): each derives from the control text. No second option among the offered ones fits, and none conflicts with a bank or simulasi item.
- Style, not changed: in w1-032, w1-034, w3-016 and w3-039 the key is the longest option. quiz-check passes, and the pool is mixed across fragments.

## Checks after editing

- `node qa/lesson-check.mjs --with design/write/w1.json`: LESSON OK. `node qa/quiz-check.mjs design/write/w1.json`: QUIZ OK, 0 warnings, 34 questions.
- `node qa/lesson-check.mjs --with design/write/w3.json`: LESSON OK. `node qa/quiz-check.mjs design/write/w3.json`: QUIZ OK, 0 warnings, 35 questions.

## Totals

- Checked: 75 questions (w1 34, w3 41) and 44 paragraphs (w1 20, w3 24).
- Changed: 14 questions (8 edited: w1-003, w1-017, w1-023, w1-024, w3-001, w3-003, w3-006, w3-018; 6 deleted as duplicates). 4 paragraphs, all in w3:
  - A.6.1: content and format.
  - A.6.4: content.
  - A.6.7 and A.7.7: format only.
- w1 now has 34 questions, w3 has 35.
