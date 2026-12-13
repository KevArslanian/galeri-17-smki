# Verify log v3: design/write/w2.json (A.5.19 to A.5.37)

Sources checked: `data/annex.json` (official text), `design/sources/annex5_slides.json` slides 31 to 53 (plus slide images `../work/ocr/A32.jpg` and `A52.jpg`), `design/sources/annex68_materi.json` (6.6 hlm. 9, 6.8, 8.13 to 8.16), `design/sources/tugas_items.json` (Pertanyaan Annex 5), `design/sources/banksoal78.json` no. 61, 70, 72.

## Changes

- Reading A.5.20 (p[2]): the last sentence ("juga diatur tersendiri oleh A.6.6") left the NDA case undecided. Evidence: slide 32 lists "NDA organisasi pemasok atau setiap personil" under A.5.20; official A.5.20 (annexa hlm. 2) never names an NDA; official A.6.6 (annexa hlm. 4) names NDAs "signed by personnel and other relevant interested parties"; Bank Soal no. 72 keys an outside consultant signing an NDA to 6.6. Changed: the paragraph now states that official A.5.20 does not name the NDA while A.6.6 does, so a person asked to sign an NDA is A.6.6, and security requirements written into the supplier contract (including a clause like Pasal 14) are A.5.20. Paragraph is now 152 words, above the ~110 guideline, kept because the rule is needed.
- Reading A.5.22 (p[4]): "kontrol baru setelah insiden" misquoted the slide. Evidence: slide 35 "perubahan kontrol karena tindak lanjut insiden". Changed to "perubahan kontrol sebagai tindak lanjut insiden".
- Reading A.5.36 (p[6]): "Slide untuk kontrol ini hanya berbahasa Indonesia" is wrong. Evidence: slide 52 image, title "A.5.36 COMPLIANCE WITH POLICIES, RULES AND STANDARDS FOR INFORMATION SECURITY" is English; only the Control and Purpose sentences are missing. Changed to "tidak memuat kalimat *Control* dan *Purpose* berbahasa Inggris".
- Reading A.5.37 (p[7]): same claim "juga hanya berbahasa Indonesia". Evidence: annex5_slides.json 5.37 note "The slide prints no English control or purpose sentence". Changed to "yang juga tidak mencantumkan kedua kalimat itu".
- w2-007: distractor A.8.16 also fit and `e` misstated it ("hanya mengatur pemantauan"). Evidence: annexa hlm. 6, 8.16 "appropriate actions taken to evaluate potential information security incidents". Replaced the option with "A.6.8 Pelaporan peristiwa keamanan informasi" (annexa hlm. 4, "mechanism for personnel to report"), rewrote `e`, added src annexa hlm. 4. Key unchanged (A.5.25).
- w2-010: `e` ignored that the A.5.26 slide also lists evidence collection. Evidence: slide 40 "Mengumpulkan bukti sesaat terjadinya insiden"; slide 42 purpose "for the purposes of disciplinary and legal actions", "Status dari alat (on/off)". Rewrote `e` to say why A.5.28 still wins, added src annex5 slide 40. Key unchanged.
- w2-011: stem restated the A.5.29 control ("tidak pernah direncanakan bagaimana keamanan informasi dijaga selama kondisi darurat" vs annexa hlm. 3 "plan how to maintain information security ... during disruption"). Changed the clause to "karena kampus tidak pernah menyiapkan aturan untuk keadaan seperti itu". Key unchanged.
- w2-012: stem contained the A.5.30 title words ("rencana kesiapan TIK"). Changed to "rencana pemulihannya". Key unchanged; RTO, resources and continuity strategy still point to A.5.30 (slide 44).
- w2-016: distractor A.5.33 also fit and `e` understated it ("dari kehilangan atau pemalsuan"). Evidence: annexa hlm. 3, 5.33 "protected from loss, destruction, falsification, unauthorized access and unauthorized release"; posting to a public group is an unauthorized release. Replaced the option with "A.5.32 Hak kekayaan intelektual", rewrote `e` (contrast with A.5.31), added src annex5 slide 50 (PII list: "BIRTHDATE", "POSTAL ADDRESS"). Key unchanged (A.5.34).

## Checked and left unchanged (with reason)

- NDA consistency: w2-002 (contract clause, no 6.6 option), w2-021 (6.6 as distractor, `e` correct) and w2-033 (Pasal 14 survives termination, slide 32 item 2) agree with the new reading rule.
- w2-020 and w2-030: stems nearly name the key ("cloud", "intellectual property"), but they are the assignment items no. 8 and no. 22 verbatim. Left so the link to the assignment stays.
- Assignment keys checked against the control text: no. 8, 9, 11, 14, 15, 16, 17, 20, 21, 22, 23, 30 all have one clearly best control among the options. The writer correctly skipped no. 10 (5.18 vs supplier controls), no. 13 (5.24 vs 5.26) and no. 26 to 28.
- w2-008 (5.26 vs 5.24, 5.29), w2-009 (5.27), w2-006 (5.24): one clearly best option each.
- w2-017: `e` describes A.5.36 as a manager's review only; slide 52 also has Manajemen Puncak reviewing. The point of `e` (A.5.36 is not independent) still holds.
- w2-034: slide 36 item 3 literally reads "between the CSC and CSC" (typo); the option reads it as customer and provider, which matches item 4.
- Numbers: priority table (slide 39), BCP flow and BIA (slide 43), RTO (slide 44), 27701 (slide 49), hardcopy and softcopy handling (slide 47), audit examples (slide 51) all match.

## For the coordinator (not my file)

- NDA rule across fragments (grep for NDA, nondisclosure, kerahasiaan, 6.6 in w1 to w8 and data/quiz): no question keys an NDA case to A.5.20. w3-006 and w7 bank-72 key a consultant NDA to A.6.6; w8 sim-48 (and data/quiz/3.json test-48) keys a vendor contract without security requirements to A.5.20 with A.6.6 as distractor; w7 bank-68 keys an employment contract clause to "A.6.2 (dan A.6.6)". All agree with the w2 reading.
- Exam risk: the rule follows the official text, while slide 32 lists "NDA organisasi pemasok atau setiap personil" under A.5.20. A lecturer question about a vendor's staff signing an NDA with both A.5.20 and A.6.6 as options could be keyed A.5.20 by the lecturer. This is a judgement call, not a settled fact.
- `node qa/quiz-check.mjs design/write/w*.json` fails once outside w2: "w7.json bank-77: same question as w6-048" (plus a warning on w7 bank-58).
- w3-006 explanation says A.5.20 is "bukan perjanjian kerahasiaan yang diteken tiap konsultan". The key (6.6) agrees with the official text and with this reading, but the absolute wording contradicts slide 32, which lists "NDA organisasi pemasok atau setiap personil" under A.5.20. Softening it to "teks resmi A.5.20 tidak menyebut NDA" would align the two fragments.

## Checks after editing

- `node qa/lesson-check.mjs --with design/write/w2.json`: LESSON OK
- `node qa/quiz-check.mjs design/write/w2.json`: QUIZ OK, 0 warning(s)
- `node qa/lesson-check.mjs` with all eight fragments merged: LESSON OK

## Totals

Questions checked: 40, changed: 5 (w2-007, w2-010, w2-011, w2-012, w2-016; no key changed).
Paragraphs checked: 22, changed: 4 (A.5.20, A.5.22, A.5.36, A.5.37).
