# Verify log v4: design/write/w4.json (A.8.1 to A.8.34)

Checked every question against `data/annex.json`, `design/sources/annex68_materi.json` (cross-read with `../work/notes/05.txt`), `design/sources/annex5_slides.json` for the A.5 distractors, `design/sources/tugas_items.json` (Latihan Annex 6-8), `../work/notes/10.txt` and `../work/notes/15.txt`. Edits made with exact string replacement; JSON layout untouched.

## Changes

- Section "A.8.1 sampai A.8.8", lead paragraph: said every slide has *Control* and *Purpose* plus Indonesian bullets. False for 8.9 to 8.12, 8.16, 8.23 (control sentence unlabelled, English "Organization need to:" bullets), 8.14 (2) and 8.20 (English "Consideration:" bullets on pages 47 and 57) and 8.21, 8.22 (no bullets). Evidence: annex68_materi.json notes.unlabelled_control "printed without a 'Control' label"; pages 58 and 59 carry only Control and Purpose. Changed to "kalimat kontrol dan *Purpose* berbahasa Inggris, lalu pada sebagian besar slide diikuti butir penjelasan berbahasa Indonesia".
- Section "A.8.1 sampai A.8.8", A.8.3 paragraph: "A.5.15 menetapkan aturan aksesnya, sedangkan A.8.3 menerapkan aturan itu" half-quotes 5.15. Evidence: annex.json 5.15 (annexa p2) "shall be established and implemented". Changed to "A.5.15 menetapkan dan menerapkan aturan pengendalian akses secara umum, sedangkan A.8.3 membatasi akses ke informasi dan operasi tertentu di dalam sistem sesuai aturan itu".
- Section "A.8.9 sampai A.8.19", A.8.9 paragraph: example "router ... password bawaan pabrik" is not on the 8.9 slide, and the lecturer assigns default credentials to 5.17. Evidence: annex5_slides.json 5.17 slide 28 "Pergantian informasi otentikasi default dari perangkat"; annex68 p41 lists templates, review, change log only. Replaced with an 8.9-only example (two lab servers configured differently with no standard template and no record of who changed them).
- Section "A.8.25 sampai A.8.34", A.8.27 paragraph: "Kontrol ini berlaku pada tahap desain" narrows the control. Evidence: annex.json 8.27 (p7) "applied to any information system development activities"; annex68 p66 purpose "securely designed, implemented and operated". Changed to "Kontrol ini mengatur prinsip rancangan dan rekayasa sistem, sedangkan A.8.28 mengatur cara kode ditulis".
- Section "A.8.25 sampai A.8.34", A.8.28 paragraph: "Dosen membagi prosesnya menurut waktu ... Setelahnya" claims a third time phase the slide does not label. Evidence: annex68 p67 labels only "Perencanaan dan sebelum pengkodean" and "Selama coding"; last bullet "Pengelolaan update, vulnerability, ..." has no time label. Changed to "Slide dosen merinci beberapa proses yang perlu diperhatikan" and "Butir terakhir meminta organisasi mengelola".
- w4-003: distractor "A.5.15 Pengendalian akses" was defensible, because the stem asks which control "belum diterapkan dengan benar" and 5.15 requires rules to be "established and implemented" (annex.json 5.15, annexa p2); `e` also half-quoted 5.15 as only setting rules. Replaced the distractor with "A.8.11 Penyamaran data (data masking)" and rewrote the second sentence of `e` to rule out 8.2 and 8.11. Key A.8.3 unchanged.
- w4-009 (cnc): both 5.15 options ("Tidak sesuai" and "Sesuai") had the same problem, and an A.5 control is outside the themes 6 to 8 that Latihan Annex 6-8 asks for (tugas_items.json format "grup 6 People, 7 Physical, 8 Technological"). Replaced both with A.8.5 Autentikasi yang aman (authentication versus authorization confusion) and rewrote the second sentence of `e`. Key "Tidak sesuai, A.8.3" unchanged.
- w4-019: distractor "A.5.37 Prosedur operasional terdokumentasi" was defensible for servers set up ad hoc. Evidence: annex5_slides.json 5.37 slide 53 lists "Instalasi dan konfigurasi sistem" among documented operating procedures. Replaced with "A.8.8 Manajemen kerentanan teknis" (also exercises the 8.8 versus 8.9 pair). Key A.8.9 unchanged.
- w4-020: distractor "A.5.33 Perlindungan rekaman atau arsip" was defensible for data kept past its retention period. Evidence: annex5_slides.json 5.33 slide 47, softcopy handling "Identifikasi masa retensi - Mekanisme pemusnahan arsip". Replaced with "A.8.12 Pencegahan kebocoran data (data leakage prevention)". Key A.8.10 unchanged.
- w4-023: distractor "A.5.33 Perlindungan rekaman atau arsip" fails the same test as w4-020: the stem says the policy omits "masa retensinya", and the 5.33 slide 47 lists "Identifikasi masa retensi" and "Backup" for softcopy records. Replaced with "A.8.10 Penghapusan informasi". Key A.8.13 unchanged.
- w4-024 `e`: said "A.8.13 sudah terpenuhi" (overclaim from one restore) and did not rule out A.5.30, the most tempting distractor. Evidence: annex.json 5.30 (p3) "ICT readiness shall be planned, implemented, maintained and tested". Rewrote second sentence to say backup ran, 5.30 concerns ICT readiness planning, and the missing redundant components and provider are A.8.14.
- w4-037 `e`: did not rule out A.8.20, the real temptation. Evidence: annex68 p57 item i) "restricting and filtering systems connection to the network (e.g. using firewalls)". Added a clause that A.8.20 covers securing and managing networks in general. Key unchanged.
- w4-047: distractor "A.8.32 Manajemen perubahan" was defensible for a feature released without testing or independent approval. Evidence: annex68 p74 lists "Perencanaan dan pengujian perubahan" and "Proses persetujuan perubahan" under 8.32. Replaced with "A.8.33 Informasi untuk pengujian" and updated `e`. Key A.8.29 unchanged.
- w4-050: distractor "A.8.19 Instalasi perangkat lunak pada sistem operasional" was defensible for an OS update installed on a live server, and `e` only restated its title. Evidence: annex.json 8.19 (p7) "Procedures and measures shall be implemented to securely manage software installation on operational systems". The key A.8.32 stays because annex68 p75 puts OS changes and "Proses update patches" under 8.32. Replaced the distractor with "A.8.13 Pencadangan informasi (information backup)" (students equate *rollback* with backup) and rewrote `e`, which now also answers the 8.8 temptation: annex68 p40 "Pengelolaan patch melalui identifikasi impact" overlaps "tanpa penilaian dampak", but request and rollback belong to the change procedure.

## cnc items from Latihan Annex 6-8 (all keyed "Tidak sesuai"), checked one by one

- w4-009 (no. 23): role misconfiguration lets students see other students' data; access not restricted as required by 8.3. NC confirmed (distractor fixed, see above).
- w4-010 (no. 4): MFA mandated by the organisation, HR system still password only; 8.5 requires authentication per the access control policy. NC confirmed.
- w4-011 (no. 7): same MFA gap, internet-facing; NC under 8.5 confirmed. Near-duplicate of no. 4 in the assignment itself; kept both because the distractors differ (5.17 versus 8.20).
- w4-012 (no. 10): twenty computers unpatched over six months, IT aware and inactive; 8.8 requires "appropriate measures shall be taken". NC confirmed.
- w4-030 (no. 14): nightly backup but no restore test evidence for a year; 8.13 requires "regularly tested". NC confirmed.
- w4-013 (no. 26): CPU over 95% with no capacity monitoring or planning; 8.6 requires use "monitored and adjusted". NC confirmed.
- w4-014 (no. 28): admin DB rights never reviewed; annex68 p34 "Peninjauan penggunaan hak akses khusus secara berkala". NC confirmed. 5.18 (also "reviewed") is not among the options, and the assignment limits answers to themes 6 to 8.
- w4-015 (no. 30): antivirus inactive for months on ten computers, IT aware and inactive; 8.7 protection not operating. NC confirmed.
- The two non-assignment cnc items (w4-031 Sesuai A.8.17, w4-053 Sesuai A.8.31) were also checked; the evidence in each stem meets the control text.

## Confusable pairs checked

8.2 / 5.18 / 8.18 (w4-002, w4-014, w4-028), 8.5 / 5.17 (w4-005, w4-010, w4-011, w4-016), 8.13 / 8.14 (w4-023, w4-024, w4-030), 8.15 / 8.16 (w4-025, w4-026), 8.8 / 8.9 (no question pitted them before; w4-019 now does), 8.25 to 8.29 (w4-043 to w4-047), 8.31 / 8.32 / 8.33 (w4-049 to w4-051, w4-053). Apart from the changes above, each key is the only option the control text and slide support.

## Left unchanged, with doubts

- w4-036: distractor A.5.22 (monitoring supplier SLAs, slide 34). The stem mirrors the 8.21 text ("mekanisme keamanan dan tingkat layanan"), so 8.21 is the better key.
- w4-007: distractor A.6.3. Only one of the three weaknesses is awareness; all three map to the 8.7 slide.
- A.8.33 paragraph and w4-051 follow the lecturer slide ("Tidak menggunakan data pribadi") in treating a full copy of real data as a violation, while the official purpose speaks of protecting operational information used for testing. Stem also says the data was never deleted, so the key holds either way.

## Checks after editing

`node qa/lesson-check.mjs --with design/write/w4.json` ends with LESSON OK (also OK with all eight fragments merged). `node qa/quiz-check.mjs design/write/w4.json` ends with QUIZ OK, 0 warning(s).

Questions checked: 56; questions changed: 9 (w4-003, w4-009, w4-019, w4-020, w4-023, w4-024, w4-037, w4-047, w4-050); keys changed: 0. Paragraphs checked: 35; paragraphs changed: 5.
