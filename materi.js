/* ============================================================
   DAFTAR MATERI. Menambah bab = menyalin satu blok di MATERI lalu mengubah isinya.
   - bagian: id bagian (k7, k8, k9, olim). Untuk olim isi juga "sub".
   - isi: teks HTML. Rumus LaTeX diapit $...$ (sebaris) atau $$...$$ (sendiri).
   - widget: "barisan", "eksponen", "stewart", atau null.
   - soal: t = teks, o = 4 pilihan, k = nomor jawaban benar (mulai 0), p = pembahasan.
   Catatan: jangan menulis "${" (tanda dolar langsung diikuti kurung kurawal) di dalam r`...`.
   ============================================================ */
const r = String.raw;

const BAGIAN = [
  { id: 'k7', nama: 'Kelas 7', ket: 'Bilangan, aljabar dasar, perbandingan' },
  { id: 'k8', nama: 'Kelas 8', ket: 'Bilangan berpangkat, Pythagoras, PLSV, fungsi, garis lurus, statistika' },
  { id: 'k9', nama: 'Kelas 9', ket: 'SPLDV, bangun ruang, transformasi geometri, peluang dan sampel' },
  { id: 'olim', nama: 'Olimpiade', ket: 'Persiapan OSN-K SMP: aljabar, teori bilangan, geometri, kombinatorik (24 bab)',
    sub: [
      { id: 'aljabar', nama: 'Aljabar (Bab 1-7)' },
      { id: 'tb', nama: 'Teori bilangan (Bab 8-12)' },
      { id: 'geo', nama: 'Geometri (Bab 13-18)' },
      { id: 'komb', nama: 'Kombinatorik (Bab 19-23)' },
      { id: 'akhir', nama: 'Persiapan akhir (Bab 24)' }
    ] },
  { id: 'tka-sd', nama: 'TKA SD', ket: 'Tes Kemampuan Akademik Matematika SD/MI: soal TKA 2026 dan paket latihan',
    sub: [
      { id: 'resmi', nama: 'Soal TKA 2026' },
      { id: 'latihan', nama: 'Paket latihan' }
    ] },
  { id: 'tka-smp', nama: 'TKA SMP', ket: 'Tes Kemampuan Akademik Matematika SMP/MTs: modul belajar, soal TKA 2026, dan paket latihan',
    sub: [
      { id: 'modul', nama: 'Modul belajar (4 bab)' },
      { id: 'resmi', nama: 'Soal TKA 2026' },
      { id: 'latihan', nama: 'Paket latihan' }
    ] }
];

const MATERI = [

/* KELAS 7: lihat berkas k7.js */

/* ---------------- KELAS 8 ---------------- */
/* KELAS 8: lihat berkas k8.js */

/* ---------------- KELAS 9 ---------------- */
/* KELAS 9: lihat berkas k9.js */
/* (Eksponen dan Barisan dipindah ke Olimpiade > Aljabar) */
/* OLIMPIADE: lihat olim-daftar.js (daftar bab) dan olim-bab01.js (bab gratis). Bab lain dimuat dengan kode akses. */

];
