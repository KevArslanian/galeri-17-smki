// The 21 verified class files (INVENTARIS_SMKI.md, 12 Dec 2026). Links are Moodle activity pages without tokens.
const M = 'https://kuliah.uajy.ac.id/mod';
export const SOURCES = {
  silabus: { file: 'Silabus.pptx', pertemuan: 'General', unit: 'slide', url: `${M}/resource/view.php?id=334122` },
  week1: { file: 'Week 1.pdf', pertemuan: 'Pertemuan 1', unit: 'hlm.', url: `${M}/resource/view.php?id=334125` },
  week2: { file: 'week 2.pdf', pertemuan: 'Pertemuan 2', unit: 'hlm.', url: `${M}/resource/view.php?id=338646` },
  iso27001: { file: 'ISO-IEC 27001-2022_2.pdf', pertemuan: 'Pertemuan 2, lampiran tugas', unit: 'hlm.', url: `${M}/assign/view.php?id=339337` },
  annexa: { file: 'Annex ISO-IEC 27001-2022.pdf', pertemuan: 'Pertemuan 3', unit: 'hlm.', url: `${M}/resource/view.php?id=343221` },
  annex5: { file: 'Materi - Annex 5.pptx', pertemuan: 'Pertemuan 3', unit: 'slide', url: `${M}/resource/view.php?id=342826` },
  annex68: { file: 'Materi - Annex 6-8.pdf', pertemuan: 'Pertemuan 4-6', unit: 'hlm.', url: `${M}/resource/view.php?id=345014` },
  soa: { file: 'SOA.pdf', pertemuan: 'Pertemuan 7', unit: 'hlm.', url: `${M}/resource/view.php?id=353398` },
  studisoa: { file: 'Studi Kasus Perancangan Statement of Applicability.pdf', pertemuan: 'Pertemuan 7, lampiran tugas', unit: 'hlm.', url: `${M}/assign/view.php?id=353442` },
  templatesoa: { file: 'Template SoA.xlsx', pertemuan: 'Pertemuan 7, lampiran tugas', unit: 'sheet', url: `${M}/assign/view.php?id=353442` },
  audit8: { file: '8_Pengantar Audit Keamanan Informasi.pptx', pertemuan: 'Pertemuan 8', unit: 'slide', url: `${M}/resource/view.php?id=357379` },
  audit9: { file: '9_Tahapan Audit.pptx', pertemuan: 'Pertemuan 9', unit: 'slide', url: `${M}/resource/view.php?id=360678` },
  audit10: { file: '10_Audit Planning dan Persiapan Audit.pptx', pertemuan: 'Pertemuan 10', unit: 'slide', url: `${M}/resource/view.php?id=364018` },
  latihanplan: { file: 'Latihan Audit Plan.docx', pertemuan: 'Pertemuan 10, lampiran tugas', unit: 'hlm.', url: `${M}/assign/view.php?id=364019` },
  audit11: { file: '11_Onsite Audit.pptx', pertemuan: 'Pertemuan 11', unit: 'slide', url: `${M}/resource/view.php?id=367169` },
  studiaudit: { file: 'Studi Kasus Simulasi Audit.docx', pertemuan: 'Pertemuan 12, lampiran tugas', unit: 'bagian', url: `${M}/assign/view.php?id=370461` },
  buktiaudit: { file: 'Dokumen_Awal_Bukti_Audit_8_Kelompok_dengan_Wawancara.docx', pertemuan: 'Pertemuan 12, lampiran tugas', unit: 'bagian', url: `${M}/assign/view.php?id=370461` },
  kertaskerja: { file: 'TEMPLATE KERTAS KERJA AUDIT.docx', pertemuan: 'Pertemuan 12, lampiran tugas', unit: 'bagian', url: `${M}/assign/view.php?id=370461` },
};

// kind: 'dosen' = stated in the lecturer's file; 'latihan' = exercise built by this book from that file;
// 'penalaran' = this book's reasoning, not a lecturer's answer key.
export const KIND_LABEL = {
  dosen: 'Penjelasan dosen',
  latihan: 'Latihan buatan buku ini',
  penalaran: 'Penalaran buku ini',
};
