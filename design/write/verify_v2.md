# Verify log v2: design/write/w7.json (Bank Soal 78 + 14 new, desks 0 and 1) and design/write/w8.json (Simulasi 42 + 34 new, desks 2 and 3)

Sources checked: `data/annex.json`, `design/sources/annex5_slides.json`, `design/sources/annex68_materi.json`, `design/sources/klausul6_10.json`, `../work/notes/01.txt` (week1), `02.txt` (week2), `06.txt` (Latihan Annex 6-8), `07.txt` (soa), `08.txt` (audit8), `09.txt` (audit9), `11.txt` (audit11), `12.txt` (Pertanyaan Annex 5), `14.txt` (studisoa), `15.txt` (templatesoa), `16.txt` (iso27001). Slides with diagrams or layout that the text layer scrambles were rendered from the original PDFs and checked visually: week1 hlm. 37 and 45, week2 hlm. 10, 11 and 20. Every imported question was compared with its original in `banksoal78.json` or `simulasi50.json` (key, options, stem). Edits were scripted with exact-match assertions; JSON layout unchanged (indent 1, no ASCII escaping). No answer key was changed.

## Changes, w7.json

- bank-01 `e`: "Disruption adalah penyimpangan layanan dari yang direncanakan" misstates the definition. Evidence: week1 hlm. 15 "unplanned, negative deviation from the expected delivery of products and services". Changed to "penyimpangan negatif yang tidak terencana dari layanan yang diharapkan".
- bank-03 `e` (penalaran): "penerimaan itu dilakukan pemilik risiko, bukan manajemen puncak" goes beyond ISO and conflicts with the lecturer's exception rule. Evidence: week2 hlm. 11 "acceptance of the risk must be stated and approved by the leadership". Removed that clause; the 6.1.3 f sentence stays.
- bank-53 `src` (penalaran): annex5 slide 27 is the A.5.16 slide and says nothing about 27002 attributes. Changed to annexa hlm. 1, which names ISO/IEC 27002:2022 ("directly derived from and aligned with those listed in ISO/IEC 27002:2022"). `e` already says the content is outside the lecturer's slides.
- bank-56: distractor A.8.16 was defensible and `e` contradicted the slide ("8.16 ... bukan kapasitas"). Evidence: annex68 hlm. 51 item 8 "Monitored use of the resources (e.g. CPU, hard disks, memory, bandwidth)". The stem also gave the key away ("merencanakan kapasitas" against "Manajemen kapasitas"). Replaced the option with "A.8.9 Manajemen konfigurasi", reworded the stem to "tidak pernah meninjau tren pemakaian sumber daya server atau membuat proyeksi kebutuhannya" (annex68 hlm. 38 "Penyusunan proyeksi penggunaan kapasitas sumber daya"), and rewrote `e`. Key A.8.6 unchanged.
- bank-58: quiz-check warning, key by far the longest option. Replaced distractor "A.7.12 Keamanan pengabelan" (water can damage cables, so a weak overlap) with "A.7.14 Pembuangan atau penggunaan kembali peralatan secara aman". A.7.8 was avoided because it is defensible (annex68 hlm. 22 "jauh dari ... cairan"). Key A.7.5 unchanged; warning gone.
- bank-60 `e`: "seperti password, token, dan key" is not in the cited source. Evidence: annexa hlm. 2, 5.17 "including advising personnel on appropriate handling of authentication information". Changed to "termasuk arahan kepada personel tentang cara menanganinya". Key unchanged.
- bank-65: distractor A.8.7 was defensible and the stem gave the key away ("tidak ada penyaringan" against "Penyaringan web"). Evidence: annex68 hlm. 39 (A.8.7) "Aturan terkait pengaturan akses ke internet termasuk kontrol untuk mencegah akses ke situs yang kurang aman". Replaced the option with "A.8.22 Pemisahan jaringan (network segregation)", reworded the stem to "Proxy kantor tidak memblokir domain apa pun" (annex68 hlm. 60 "Blocking the IP address or domain"), and added one sentence on A.8.22 to `e`. Key A.8.23 unchanged.
- bank-66 `src`: the unattended-equipment text for A.8.1 is on the second A.8.1 page. Evidence: annex68_materi.json 8.1 pages [32, 33], "A.8.1 USER ENDPOINT DEVICES (2) ... peralatan pengguna yang tidak diawasi telah diamankan". Changed "hlm. 32" to "hlm. 32 sampai 33".
- bank-68 `e`: "jadi C" is an unexplained abbreviation in a question whose options say "Sesuai". Changed to "jadi Sesuai".
- bank-70: the stem gave the key away ("kesiapan sistem TIK ... tidak pernah diuji" against "A.5.30 Kesiapan TIK untuk kelangsungan bisnis"); the same lecturer wording is already used by w2-027 (tugas Annex 5 no. 17). Reworded to "belum pernah diuji apakah server dan aplikasi inti dapat dipulihkan dalam target waktu pemulihan (RTO)" (annex5 slide 44 "recovery time objective (RTO)") and adjusted `e`. Key A.5.30 unchanged.
- bank-71: the stem verb gave the key away ("belum mengembalikan" against "Pengembalian aset"). Changed to "masih membawa laptop dan kartu akses kantornya". Key A.5.11 unchanged.
- bank-72: distractor A.5.20 was defensible for an outside consultant. Evidence: annex5 slide 32 (A.5.20) "NDA organisasi pemasok atau setiap personil". Replaced with "A.6.5 Tanggung jawab keamanan setelah berakhirnya atau berubahnya hubungan kerja" and changed the `e` sentence on A.5.20 to one on A.6.5. Key A.6.6 unchanged. This matches the v3 decision on the w2 A.5.20 reading.
- bank-73: two options defensible. The official A.8.15 text includes analysis. Evidence: annexa hlm. 6, 8.15 "shall be produced, stored, protected and analysed". The stem "tidak ada yang menganalisisnya" therefore fit A.8.15, and `e` misstated A.8.15 as recording and storage only. Rewrote the stem so logs are already produced, protected and reviewed monthly, and the missing part is an alert when network traffic or access to key systems departs from its usual pattern (annex68 hlm. 51 items 2 and 3). The stem avoids the word "pantau" so it does not echo the key title. Rewrote `e`. Key A.8.16 unchanged.
- bank-77: kind `dosen` is wrong because the slide's major example is about access management, not risk assessment, so the key is an application. Evidence: audit11 slide 30 "Tidak terdapat proses pengelolaan akses pengguna sama sekali". Changed kind to `latihan`. Added src audit9 slide 31, which supports the `e` claim that observation and OFI are not nonconformities ("Observation / Opportunity for Improvement: peluang perbaikan").
- w7-013 `e`: "slide ancaman umum menyebut kegagalan jaringan sebagai salah satu sumbernya" over-reads the slide, which lists security concerns, not sources of disruption. Evidence: week1 hlm. 6 "Systems / Network Failure" under "Some common security concerns". Changed to "Slide masalah keamanan yang umum juga memasukkan kegagalan sistem atau jaringan ke dalam daftarnya".

## Changes, w8.json

- sim-04 `e`: stated the ISO 27000 definition of availability ("dapat diakses dan digunakan saat dibutuhkan oleh entitas yang berwenang"), which neither cited page prints. Evidence: week2 hlm. 20 availability column "Students data is not available"; week1 hlm. 15 has no availability definition. Rewrote `e` from the week2 hlm. 20 wording. Key unchanged.
- sim-14 `e` (penalaran): the cited week1 hlm. 50 marks a different addition, so a student could confuse the two. Evidence: week1 hlm. 50 "Added : Relevant interested parties can have requirements related to climate change". Rewrote `e` to say the 2013 comparison is not in the course files and that the slide's "Added" note is about climate change. Key unchanged.
- sim-22: kind `dosen`, but the stem and `e` claimed 6.3 is a new 2022 clause, which no course file states. Evidence: week2 hlm. 22 and iso27001 hlm. 5 give the 6.3 text only. Removed "yang baru ditambahkan" from the stem and rewrote `e` from the 6.3 text. Key unchanged.
- sim-31 `src`: `e` refers to the risk-status slide but `src` did not cite it. Added week2 hlm. 11.
- sim-39 `e` (kind `dosen`): the 2013 figures (114 controls, 14 domains) are not in any course file. Added "yang tidak tertulis di file mata kuliah". Key unchanged.
- sim-41 `e` (penalaran): added that no course file marks which controls are new, so the list comes from ISO/IEC 27002:2022. Key unchanged.
- sim-47: the stem verb gave the key away ("melapor" against "Pelaporan peristiwa keamanan informasi"). Changed to "tidak tahu harus menghubungi siapa atau lewat saluran apa" (annexa hlm. 4, 6.8 "through appropriate channels"). Key A.6.8 unchanged.
- w8-012 `e`: overgeneralised the lecturer's exception rule. Evidence: week2 hlm. 11 "If the Risk Score above the 'Low' value must be accepted due to the inability to mitigate (treatment) within the specified time". Changed to "risiko di atas Low yang terpaksa diterima karena tidak dapat ditangani tepat waktu". Key unchanged.
- w8-025 `src`: the SoA description is on soa hlm. 2; hlm. 4 is "Points to consider when defining the SOA". Changed to hlm. 2.

## Risk matrix: every score recomputed (week2 hlm. 10 and 11, rendered)

Columns confirmed visually: Insignificant (1), Minor (10), Medium (50), Large (100), Very large (200). Rows: Very rare (1), Rare (2), Moderate (4), Often (8), Very often (10). Bands: Low 1 to 50, Medium >50 to 200, High >200 to 500, Very High >500 to 2000. On the boundary cells the slide colours agree with the printed bands: 50 is green (Low), 200 is yellow (Medium), 500 is orange (High). Time limits: Very high within 2 days, High 3 to 14 days, Moderate above 14 days, Low accepted with existing or improved controls; exception approved by leadership with a new improvement plan.

- bank-39: 8 × 50 = 400, High. Correct.
- bank-40: 2 × 100 = 200, Medium (boundary; cell yellow). Correct.
- bank-41: High, 3 to 14 days. Correct.
- bank-43: Low risk accepted. Correct (hlm. 11 and 14).
- sim-34: 4 × 100 = 400, High. Correct.
- sim-35: Very High, within 2 days. Correct.
- w8-003: 8 × 10 = 80, Medium. Correct.
- w8-004: 1 × 50 = 50, Low (boundary; cell green). Correct.
- w8-005: 10 × 50 = 500, High (boundary; cell orange). Correct.
- w8-006: 4 × 200 = 800, Very High, within 2 days. Correct.
- w8-007: 1 × 100 = 100, Medium, called Moderate on hlm. 11, above 14 days. Correct.
- w8-008: 4 × 10 = 40, Low, accepted with existing controls. Correct.
- w8-009: exception rule. Correct.

## Imported questions: citations confirmed

All 78 Bank Soal and 42 Simulasi keys agree with the original files and with the course citation now attached. Apart from the changes above, each cited page states the key. Two checks needed the rendered slide:
- bank-16: week1 hlm. 45 places clause 7 Support under PLAN.
- w7-011, w7-012 and bank-09: week2 hlm. 20 columns read Integrity (trust, reputation), Availability (not updated, not available), Confidentiality (unauthorized access, use without consent).

The eight Simulasi items listed as `same_idea` in `design/sources/duplicates.json` (5, 17, 24, 25, 28, 29, 37, 43) are not in w8, which is correct.

## Duplicates (log only; no other writer's file edited)

Pairs reported by w3, bank versions kept here:
- Latihan Annex 6-8 no. 2 = bank-67
- no. 9 = bank-68
- no. 16 = bank-66
- no. 19 = bank-58
- no. 21 = bank-62
- no. 3 = sim-44

w3.json no longer contains any of these six items (v1 deleted them).

Exact duplicates found in other fragments, to settle at merge:
- w6-011 = bank-75 (both "Bank Soal no. 75").
- w6-048 = bank-77 (both "Bank Soal no. 77"; w6 already marks it `latihan`, as bank-77 now does).

Same situation in another fragment, different format; listed for the merge owner, not edited:
- w4-009 and bank-57 (Latihan 23, A.8.3)
- w4-011 and sim-50 (Latihan 7, A.8.5)
- w4-013 and bank-56 (Latihan 26, A.8.6; bank-56 now reworded)
- w4-015 and bank-69 (Latihan 30, both `cnc`, same key A.8.7)
- w2-027 and bank-70 (tugas Annex 5 no. 17; bank-70 now reworded around RTO)
- w2-021 and sim-48 (contract without security requirements, A.5.20)
- w2-020 and w2-023 against bank-61 (cloud without rules, A.5.23)

Same idea inside w7 and w8, left in place:
- bank-42 and w8-010 (reduce by installing controls)
- bank-43 and w8-011 (accept because the loss is small)
- bank-44 and w8-018 (not all 93 controls are mandatory)
- bank-47 and w8-026 (Not Applicable stays in the SoA with justification)

## Checked and left unchanged (unsure or judgement calls)

- Stems that share a word with the key title because the situation cannot be described otherwise: bank-61 "cloud", bank-63 "kabel", bank-64 "jam", sim-44 "meja" (lecturer wording, Latihan no. 3), sim-45 "mengubah".
- bank-52, bank-53, bank-76, bank-78, sim-14, sim-41 are `penalaran`, and their `e` now says the point is outside the course files. bank-53's new src (annexa hlm. 1) only names 27002; no course file lists the attributes.
- Medium (hlm. 10) versus Moderate (hlm. 11): bank-41, w8-007 and w8-008 assume the two names mean the same band. The slides do not say so explicitly, but the four-level order matches.
- bank-67 distractor "Tidak sesuai, klausul 7.2 (kompetensi)": arguable, but the situation is awareness training for all staff (A.6.3), not competence for specific roles. Left.
- bank-54 (shared admin account): A.8.2 also fits (annex68 hlm. 34 "Kontrol khusus untuk shared hak akses khusus") but is not among the options, so A.5.16 is the only defensible choice.

## Counts

Questions checked: 168 (w7: 92, w8: 76). Reading paragraphs checked: 0 (neither fragment has readings).
Questions changed: 24 (w7: 15, w8: 9). Answer keys changed: 0. Distractors replaced: 4 (bank-56, bank-58, bank-65, bank-72). Stems reworded: 7 (bank-56, bank-65, bank-70, bank-71, bank-73, sim-22, sim-47). Questions deleted: 0.
Checks after editing: `node qa/lesson-check.mjs --with` ends with LESSON OK for both fragments; `node qa/quiz-check.mjs` ends with QUIZ OK and 0 warnings for both (w7 had 1 warning before, on bank-58).
