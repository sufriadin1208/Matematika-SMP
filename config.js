/* Pengaturan layanan kode akses (Google Apps Script).
   Setelah menerapkan skrip, tempel alamat aplikasi web (berakhiran /exec) di antara tanda kutip. */
window.OSNK_API = '';

/* Pengaturan halaman "Cara membeli". Isi sesuai data Anda lalu simpan. */
window.OSNK_BELI = {
  wa: '6285241824266',                      // nomor WhatsApp tanpa tanda + dan tanpa 0 di depan, contoh: '6281234567890'
  hargaBab: 10000,                 // harga satu bab dalam rupiah, contoh: 25000. Isi 0 bila belum ditentukan
  paket: [                     // paket hemat; hapus atau tambah baris sesuai kebutuhan
    // { nama: 'Paket Aljabar (Bab 2-7)', harga: 120000 },
    { nama: 'Paket Lengkap, semua bab berbayar (Bab 2-24)', harga: 200000 }
  ],
  bayar: [                     // cara pembayaran yang ditampilkan, satu baris per cara
    'Bank BRI 341201050518532 a.n. SUFRIADIN',
    'Bank BNI 0852418246 a.n. SUFRIADIN',
    // 'DANA / OVO / GoPay 0812-3456-7890 a.n. NAMA ANDA'
  ],
  qris: ''                     // alamat gambar QRIS, contoh: 'qris.png' (unggah gambarnya ke repo). Kosongkan bila tidak ada
};

/* Penghitung pengunjung: daftar gratis di goatcounter.com, lalu isi nama situs Anda di sini (contoh: 'matematika-sufriadin'). Kosongkan bila belum. */
window.GC_KODE = 'matematika-sufriadin';
