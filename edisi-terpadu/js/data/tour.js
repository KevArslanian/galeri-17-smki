// Guided 3D tour. It opens at room 05 (MOTION.md), shows each choice for about 7.8 s, never answers a quiz and never
// marks progress. Captions describe the object in focus and name the source.
export const TOUR_ORDER = [5, 1, 2, 3, 4, 6, 7];
export const INTRO_MS = 2600;
export const FOCUS_MS = 7800;

export const TOUR = {
  1: [
    { sel: { picked: ['C'], s: 0, open: true }, title: 'C · Kerahasiaan', text: 'Kerahasiaan menyangkut siapa yang boleh membaca. Contoh dosen: data mahasiswa dapat diakses pihak yang tidak berhak.', src: 'week 2.pdf hlm. 20' },
    { sel: { picked: ['I'], s: 1, open: true }, title: 'I · Integritas', text: 'Integritas menyangkut kebenaran isi. Bila data diubah tanpa hak, kepercayaan mahasiswa turun dan reputasi institusi rusak.', src: 'week 2.pdf hlm. 20' },
    { sel: { picked: ['A'], s: 2, open: true }, title: 'A · Ketersediaan', text: 'Ketersediaan menyangkut data yang dapat dipakai saat diperlukan. Contoh dosen memasukkan data yang tidak diperbarui atau tidak tersedia ke aspek ini.', src: 'week 2.pdf hlm. 20' },
  ],
  2: [
    { sel: { a: 0, b: 1 }, title: '1 × 10 = 10 · Rendah', text: 'Baris kemungkinan dibaca dari bawah, kolom dampak dari kiri. Skor 1 sampai 50 masuk Rendah.', src: 'week 2.pdf hlm. 10' },
    { sel: { a: 1, b: 2 }, title: '2 × 50 = 100 · Sedang', text: 'Skor di atas 50 sampai 200 masuk Sedang, dengan tindakan korektif jangka menengah.', src: 'week 2.pdf hlm. 10 sampai 11' },
    { sel: { a: 3, b: 2 }, title: '8 × 50 = 400 · Tinggi', text: 'Skor di atas 200 sampai 500 masuk Tinggi. Jarum pindah ke sektor ketiga.', src: 'week 2.pdf hlm. 10 sampai 11' },
    { sel: { a: 4, b: 4 }, title: '10 × 200 = 2.000 · Sangat tinggi', text: 'Skor di atas 500 sampai 2.000 masuk Sangat tinggi. Setiap kategori punya sektor jarum yang sama panjang.', src: 'week 2.pdf hlm. 10' },
  ],
  3: [
    { sel: { s: 0 }, title: 'Laci A.5 · Organisasi · 37 kontrol', text: 'Kontrol organisasi mencakup kebijakan, aset, akses, pemasok, insiden, dan kepatuhan.', src: 'Annex ISO-IEC 27001-2022.pdf hlm. 1 sampai 3' },
    { sel: { s: 1 }, title: 'Laci A.6 · Orang · 8 kontrol', text: 'Kontrol orang mencakup penyaringan, perjanjian kerja, pelatihan, kerja jarak jauh, dan pelaporan kejadian.', src: 'Annex ISO-IEC 27001-2022.pdf hlm. 4' },
    { sel: { s: 2 }, title: 'Laci A.7 · Fisik · 14 kontrol', text: 'Kontrol fisik mencakup perimeter, akses masuk, pemantauan, meja bersih, media, dan pemusnahan perangkat.', src: 'Annex ISO-IEC 27001-2022.pdf hlm. 4 sampai 5' },
    { sel: { s: 3, soa: true }, title: 'Laci A.8 · Teknologi · 34 kontrol', text: 'Kontrol teknologi mencakup perangkat, autentikasi, malware, backup, log, jaringan, kriptografi, dan pengembangan. Papan SoA maju untuk mencatat keputusan.', src: 'Annex ISO-IEC 27001-2022.pdf hlm. 5 sampai 8' },
  ],
  4: [
    { sel: { s: 0 }, title: 'Lembar 1 · Tujuan', text: 'Tujuan audit menjelaskan hasil yang ingin dicapai melalui pemeriksaan pada kasus UDN.', src: '10_Audit Planning slide 9, 28' },
    { sel: { s: 1 }, title: 'Lembar 2 · Ruang lingkup', text: 'Ruang lingkup membatasi unit, sistem, proses, pengguna, periode, lokasi, dan batasan pemeriksaan.', src: '10_Audit Planning slide 29 sampai 31' },
    { sel: { s: 2 }, title: 'Lembar 3 · Kriteria', text: 'Kriteria adalah acuan pembanding bukti, misalnya kebijakan, SOP, dan ISO/IEC 27001.', src: '10_Audit Planning slide 32 sampai 33' },
  ],
  5: [
    { sel: { s: 0, seen: new Set(['record']) }, title: 'Bukti 1 · Data pegawai keluar dari SDM', text: 'Berkas SDM menunjukkan tanggal efektif berhenti, titik awal untuk menghitung batas penonaktifan.', src: '11_Onsite Audit slide 21' },
    { sel: { s: 1, seen: new Set(['badge']), badgeMissing: true }, title: 'Bukti 2 · Formulir pencabutan akses', text: 'Formulir menunjukkan permintaan dan persetujuan. Persetujuan belum membuktikan pelaksanaan di sistem.', src: '11_Onsite Audit slide 21' },
    { sel: { s: 2, seen: new Set(['display']) }, title: 'Bukti 3 · Log sistem', text: 'Log atau status akun menunjukkan kondisi aktual. Ketiga sumber dibandingkan dalam triangulasi.', src: '11_Onsite Audit slide 20 sampai 21' },
  ],
  6: [
    { sel: { s: 0, seen: new Set([0]) }, title: '01 · Kriteria', text: 'Persyaratan atau standar yang seharusnya dipenuhi organisasi.', src: '11_Onsite Audit slide 27' },
    { sel: { s: 1, seen: new Set([0, 1]) }, title: '02 · Kondisi', text: 'Fakta yang ditemukan auditor berdasarkan pemeriksaan.', src: '11_Onsite Audit slide 27' },
    { sel: { s: 2, seen: new Set([0, 1, 2]) }, title: '03 · Bukti', text: 'Dokumen, hasil wawancara, observasi, atau pengujian yang mendukung kondisi.', src: '11_Onsite Audit slide 27' },
    { sel: { s: 3, seen: new Set([0, 1, 2, 3]) }, title: '04 · Kesenjangan', text: 'Perbedaan antara kriteria dan kondisi aktual. Lembar laporan naik satu langkah untuk setiap unsur.', src: '11_Onsite Audit slide 27' },
  ],
  7: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ sel: { s: n - 1 }, zone: n, title: `Gedung 0${n}`, text: '', src: 'Studi Kasus Simulasi Audit.docx bagian 4' })),
};
