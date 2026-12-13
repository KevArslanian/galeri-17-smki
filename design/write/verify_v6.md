# Verifier v6 log: w6.json (desk 4 additions, questions for desks 4 to 8)

## Duplicates with w7 (coordinator task): w6 copies deleted

- w6-011 (Bank Soal no. 75): same stem and key (second party audit) as w7 bank-75. Deleted from w6. One difference for the coordinator: w6 offered "Audit efektivitas kontrol" as the fourth option where w7 and banksoal78.json offer "Internal audit"; w7 keeps the bank wording.
- w6-048 (Bank Soal no. 77): same stem, options and key (major nonconformity) as w7 bank-77. Deleted from w6. w6 had it as `latihan`, w7 as `dosen`.
- I did not edit w7.json.

## Slide 39 and slide 40 conflict (access approval: Auditor A on the schedule, Auditor C on the task table)

- No question in w6 uses either assignment as a key. w6-029 (ketua tim) and w6-031 (Auditor B, admin rights) rely on rows where slides 39 and 40 agree.
- The reading paragraph "Setiap auditor harus memiliki tanggung jawab yang jelas..." states the mismatch correctly (audit10 slide 39 "Pemeriksaan persetujuan akses ... Auditor A"; slide 40 "Auditor C Dokumentasi dan persetujuan akses"). Left unchanged.

## Changes

- w6-004: stem quoted "Rencana audit akses sistem akademik pada 15 Januari", which translates directly to the key "Audit plan" (audit9 slide 8). Rewrote the stem as a description (one document that sets the auditor, the audited unit and the scope for the 15 Januari check). Adjusted `e` to name the slide example. Key unchanged.
- w6-010 `e`: "Pembatasan akses karena alasan keamanan adalah keputusan sah auditee dan tidak dengan sendirinya menjadi ketidaksesuaian" is not on audit10 slide 13, which only says "auditor dapat merencanakan pemeriksaan melalui administrator server, dokumentasi konfigurasi, log aktivitas". Replaced it with what the slides do say:
  - slide 13 lists "Apakah terdapat pembatasan akses terhadap sistem atau data?" among the feasibility checks;
  - slide 15 records "Keterbatasan akses ke server produksi" as a hambatan potensial.
  - src changed from "slide 13" to "slide 13, 15". Key unchanged.
- w6-023: `e` linked shared admin accounts to A.5.16, but the cited annexa hlm. 2 only says "The full life cycle of identities shall be managed". Added src annex5 slide 27 ("Meminimalisasikan shared user ID. Jika ada. maka perlu persetujuan dan dokumentasi") and named it in `e`. Key unchanged.
- w6-031: distractor "Auditor C, dengan narasumber staf pengelola dokumentasi akun" mixed slide 39 ("Pengelola dokumentasi") with slide 40 ("Staf pengelola akun"). Changed to slide 40 wording "staf pengelola akun", because the stem cites the task table. Key (Auditor B) unchanged.
- w6-035: options carried Indonesian glosses, and the key gloss "ketertelusuran" echoed the stem "dapat ditelusuri" (audit11 slide 22). Dropped the glosses from all four options. Key unchanged.
- w6-052: (1) `e` listed "dokumen kebijakan, pernyataan administrator" as evidence "yang mendukung kondisi itu". The policy is the source of the criterion, and the administrator's claim that MFA is in place contradicts the 7/3 result (audit11 slide 27: evidence = "Dokumen, hasil wawancara, observasi, atau hasil pengujian yang mendukung kondisi"). Changed evidence to the results of checking the ten admin accounts. (2) Slide 23 does not label the four elements, so the key rests on the analogy with slide 28 ("Condition: Auditor menemukan 3 dari 10 akun ... masih aktif"). Reworded the stem to "Bila contoh MFA ... disusun dengan empat unsur temuan", added slide 28 to src and `e`, changed `kind` from `dosen` to `latihan`. Key unchanged.
- w6-062 `e`: "Auditor juga tidak merancang solusi teknis bagi auditee" is not on audit11 slides 31 or 33. Added src studiaudit bagian 1 ("Auditor tidak bertanggung jawab merancang atau menentukan solusi teknis bagi auditee").
- w6-069: "belum ada verifikasi TI" could be read as an account revocation check, which would make A.5.18 defensible. The interview says the TI confirmation is "untuk perangkat yang menjadi tanggung jawab pegawai" (buktiaudit, Kelompok 2). Stem now says "verifikasi TI atas perangkat itu juga belum ditandatangani". Key (A.5.11) unchanged.
- w6-070 `e`: claimed escorting vendors "adalah bagian dari" A.7.2. Neither annexa hlm. 4 nor annex68 hlm. 15 says so (only "Secure areas shall be protected by appropriate entry controls and access points"). Softened to say what recording and escorting achieve. Key unchanged.
- w6-073 `e`: "klausul kerahasiaan pada kontrak memenuhi hal itu" overstated the evidence. A.6.2 asks for "the personnel's and the organization's responsibilities" (annexa hlm. 4), and HR-04 shows only the employee's confidentiality duty in five sampled contracts. `e` now states what the clause contains and that the packet marks no gap. Key "Sesuai, A.6.2" unchanged (no option offers "perlu verifikasi", and Tidak sesuai would need an unmet criterion).
- w6-079: the stem said "petunjuk paket" and src cited buktiaudit, but the guidance "tuliskan kriteria yang berlaku, kondisi yang ditemukan, dan bukti objektif" is in the worksheet template (kertaskerja, "Panduan menulis NC"). buktiaudit has no such guidance. Changed the stem to "panduan pada kertas kerja", reworded `e` to match, and replaced src buktiaudit with kertaskerja. Key unchanged.
- w6-081: stem said "slide dosen". audit9 slides 28 to 33 give a different six-step on-site flow. Changed to "slide Pertemuan 11" so the eight-step order (audit11 slides 2 to 3) is unambiguous. Key unchanged.

## Checked and left unchanged

- Reading, section "Persiapan sebelum audit dan kajian dokumen" (10 paragraphs and 5 `poin`): every claim matches the sources.
  - audit10: slide 2 (definition, ISO 19011), slide 6 (pre-audit aims), slides 7 to 8 (five reasons, data leak priorities), slides 9 to 10 (objective rewrites), slides 11 to 12 (parties), slide 13 (feasibility, production server example), slides 14 to 15 (outputs, UDN table), slides 16 to 18 (document review), slides 19 to 22 (four steps, six-month review example), slides 23 to 25 (UDN table, three priorities, "indikasi awal").
  - audit8: slide 10 (independence), slide 12 (party types).
  - audit9: slide 20 (ISMS documents), slide 22 (A.8.13 SoA example).
- Reading, section "Daftar periksa audit dan pembagian tugas auditor" (3 paragraphs and 6 `poin`): matches audit10 slides 26 to 27 (eight questions), slide 40 (task table) and slides 41 to 42 (checklist elements and six rows). The claim that objectives, scope, criteria, methods, sampling and schedule are covered earlier holds: data/lesson/4.json has those sections.
- Temuan and rencana questions built from the UDN plan and the UCD packets, each with exactly one option supported by the case evidence:
  - UDN: w6-007, 008, 009, 013, 015, 018, 021, 023, 024, 028, 031.
  - UCD: w6-033 (BC-02 30/29/1, retry not shown), 037 (HR-02 sample 100 of 300), 043 (AC-04 last review 1 Feb, August not recorded), 046 (EMP-031/Staf-031), 053 (FW-003 and FW-005 owner empty), 054 (LM-01 weekly review), 057 (EP-02 46/4), 074 (PS-03 three empty escort cells), 075 (BC-03 11 Nov 2025 against six months), 077 (ND-04 summary only), 080 (PATCH-C-104, no deadline in EP-01).
  - P–17 (desk 8, from data/lesson/8.json): w6-084, 085, 086. Times check: 3 Mei 08.00 to 4 Mei 12.00 is 28 jam, 4 jam past the 24-jam limit, 2 jam if counted from the 10.00 approval.
- Audit types, ISO 19011 roles and plan structure, checked against the audit8 to audit11 slides:
  - w6-004, 005, 006 (audit9 slides 2, 6, 8).
  - w6-029, 030 (audit10 slides 26, 40).
  - w6-063 (audit11 slides 4, 34).
  - w6-081 to 083 (audit11 slides 2 to 3).
  - The audit-type item was w6-011, now deleted as a duplicate.
- Situasi and cnc keys: w6-051 (A.5.18), 069 (A.5.11), 070 (A.7.2), 071 (A.8.8), 072 (A.6.3), 073 (A.6.2). Control texts are on annexa hlm. 1, 2, 4, 6. In each item no other offered control fits as well as the key.
- w6-024 (unsure, kept): slide 37 defines judgmental sampling as "berdasarkan pertimbangan auditor", which overlaps with any risk choice. The slide's examples separate the two, though: "Memeriksa akun pegawai yang sudah tidak bekerja" is listed as risk-based, and slide 38 repeats it "karena kelompok ini memiliki risiko yang lebih tinggi". The key (risk-based) follows the slide.
- w6-084 (unsure, kept): the stem sentence "log mencatat penonaktifan setelah 28 jam" names the log, so "Bukti" is tempting. data/lesson/8.json uses the same sentence as "Kondisi" and lists "Bukti: data SDM dan log akun", so the key matches the reading.

## Checks after editing

- `node qa/lesson-check.mjs --with design/write/w6.json`: LESSON OK.
- `node qa/quiz-check.mjs design/write/w6.json`: QUIZ OK, 0 warnings. Total 84 questions per desk: desk 4 30, desk 5 16, desk 6 17, desk 7 18, desk 8 3.
- `node qa/quiz-check.mjs design/write/w*.json`: QUIZ OK, 0 warnings, 471 questions. verify_v3.md had logged a failure there, "w7.json bank-77: same question as w6-048". Deleting w6-048 cleared it.
- Grep for w6-011 and w6-048 in `design/`, `data/`, `qa/` and `js/`: the ids appear only in the verify logs (v2, v3, v6).

## Totals

- Checked: 86 questions and 13 reading paragraphs (plus 11 `poin` items).
- Changed: 14 questions.
  - 2 deleted as duplicates: w6-011, w6-048.
  - 12 edited: w6-004, 010, 023, 031, 035, 052, 062, 069, 070, 073, 079, 081.
  - No answer key changed.
- Changed: 0 paragraphs.
- w6 now has 84 questions.
