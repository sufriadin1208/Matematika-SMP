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
  { id: 'k8', nama: 'Kelas 8', ket: 'Pythagoras, lingkaran, bangun ruang' },
  { id: 'k9', nama: 'Kelas 9', ket: 'Eksponen, barisan dan deret, transformasi' },
  { id: 'olim', nama: 'Olimpiade', ket: 'Aljabar, teori bilangan, kombinatorik, geometri',
    sub: [
      { id: 'aljabar', nama: 'Aljabar' },
      { id: 'tb', nama: 'Teori bilangan' },
      { id: 'komb', nama: 'Kombinatorik' },
      { id: 'geo', nama: 'Geometri' }
    ] }
];

const MATERI = [

/* ---------------- KELAS 7 ---------------- */
{ id: 'bilangan-bulat', bagian: 'k7', judul: 'Operasi bilangan bulat',
  ringkas: 'Aturan tanda pada penjumlahan, pengurangan, perkalian, dan pembagian.',
  isi: r`
<p>Bilangan bulat terdiri atas bilangan negatif, nol, dan bilangan positif. Kunci utamanya adalah memperhatikan tanda.</p>
<h3>Pengurangan</h3>
<div class="rumus">$$a-(-b)=a+b,\qquad a-b=a+(-b)$$</div>
<h3>Perkalian dan pembagian</h3>
<p>Tanda yang sama menghasilkan hasil positif, tanda yang berbeda menghasilkan hasil negatif.</p>
<div class="rumus">$$(+)\times(+)=+,\quad (-)\times(-)=+,\quad (+)\times(-)=-,\quad (-)\times(+)=-$$</div>
<div class="catatan">Kerjakan perkalian dan pembagian lebih dulu daripada penjumlahan dan pengurangan, kecuali ada tanda kurung.</div>`,
  widget: null,
  soal: [
    { t: r`Hasil dari $(-8)+(-5)-(-3)$ adalah ...`, o: ['$-16$', '$-10$', '$-6$', '$0$'], k: 1,
      p: r`$-8-5+3=-10$.` },
    { t: r`Hasil dari $(-4)\times(-3)\div(-2)$ adalah ...`, o: ['$-6$', '$6$', '$-24$', '$24$'], k: 0,
      p: r`$(-4)\times(-3)=12$, lalu $12\div(-2)=-6$.` },
    { t: r`Pukul 06.00 suhu suatu kota $-3^\circ$C. Suhu naik $2^\circ$C setiap jam. Suhu pukul 10.00 adalah ...`,
      o: [r`$-1^\circ$C`, r`$3^\circ$C`, r`$5^\circ$C`, r`$8^\circ$C`], k: 2,
      p: r`Dari pukul 06.00 ke 10.00 ada $4$ jam sehingga naik $8^\circ$C. Suhunya $-3+8=5^\circ$C.` }
  ] },

/* ---------------- KELAS 8 ---------------- */
{ id: 'pythagoras', bagian: 'k8', judul: 'Teorema Pythagoras',
  ringkas: 'Hubungan sisi-sisi segitiga siku-siku dan tripel Pythagoras.',
  isi: r`
<p>Pada segitiga siku-siku dengan sisi miring (hipotenusa) $c$ dan dua sisi siku-siku $a$ dan $b$:</p>
<div class="rumus">$$a^2+b^2=c^2$$</div>
<h3>Tripel Pythagoras yang sering muncul</h3>
<div class="rumus">$$3,4,5\qquad 5,12,13\qquad 8,15,17\qquad 7,24,25$$</div>
<p>Kelipatan dari tripel ini juga tripel, misalnya $6,8,10$ dan $9,12,15$.</p>
<div class="catatan">Sebelum menghitung panjang sisi miring, cek dulu apakah angkanya sudah termasuk tripel. Cara ini sering lebih cepat.</div>`,
  widget: null,
  soal: [
    { t: r`Dua sisi siku-siku sebuah segitiga panjangnya $9$ cm dan $12$ cm. Panjang sisi miringnya adalah ...`,
      o: ['$13$ cm', '$14$ cm', '$15$ cm', '$21$ cm'], k: 2,
      p: r`$\sqrt{9^2+12^2}=\sqrt{225}=15$ cm.` },
    { t: r`Sebuah tangga $13$ m bersandar pada dinding dan kakinya berjarak $5$ m dari dinding. Tinggi ujung tangga dari tanah adalah ...`,
      o: ['$12$ m', '$8$ m', '$10$ m', '$18$ m'], k: 0,
      p: r`$\sqrt{13^2-5^2}=\sqrt{144}=12$ m.` },
    { t: r`Panjang diagonal persegi panjang berukuran $24$ cm $\times$ $7$ cm adalah ...`,
      o: ['$23$ cm', '$25$ cm', '$27$ cm', '$31$ cm'], k: 1,
      p: r`$\sqrt{24^2+7^2}=\sqrt{625}=25$ cm.` }
  ] },

/* ---------------- KELAS 9 ---------------- */
{ id: 'eksponen-logaritma', bagian: 'k9', judul: 'Eksponen dan logaritma',
  ringkas: 'Sifat eksponen dan logaritma, dengan grafik yang bisa digeser basisnya.',
  isi: r`
<p>Fungsi $y=a^x$ dan $y=\,^a\log x$ adalah cermin satu sama lain terhadap garis $y=x$.</p>
<h3>Sifat eksponen</h3>
<div class="rumus">$$a^m\cdot a^n=a^{m+n},\qquad \frac{a^m}{a^n}=a^{m-n},\qquad (a^m)^n=a^{mn}$$</div>
<h3>Sifat logaritma</h3>
<div class="rumus">$$^a\log(bc)=\,^a\log b+\,^a\log c,\qquad ^a\log\frac bc=\,^a\log b-\,^a\log c,\qquad ^a\log b^n=n\cdot\,^a\log b$$</div>
<div class="catatan">Syarat logaritma: basis $a>0$, $a\neq1$, dan numerus $b>0$.</div>`,
  widget: 'eksponen',
  soal: [
    { t: r`Nilai $x$ yang memenuhi $2^x=32$ adalah ...`, o: ['$4$', '$6$', '$5$', '$16$'], k: 2,
      p: r`$32=2^5$, sehingga $x=5$.` },
    { t: r`Nilai dari $^2\log8+\,^3\log9$ adalah ...`, o: ['$6$', '$5$', '$4$', '$7$'], k: 1,
      p: r`$^2\log8=3$ dan $^3\log9=2$. Jumlahnya $5$.` },
    { t: r`Penyelesaian persamaan $9^x=27$ adalah $x=$ ...`, o: [r`$\tfrac32$`, '$2$', '$3$', r`$\tfrac13$`], k: 0,
      p: r`$3^{2x}=3^3$ sehingga $2x=3$ dan $x=\tfrac32$.` }
  ] },

{ id: 'barisan-deret', bagian: 'k9', judul: 'Barisan dan deret',
  ringkas: 'Aritmetika, geometri, dan geometri tak hingga dengan simulasi suku dan jumlah.',
  isi: r`
<h3>Aritmetika</h3>
<div class="rumus">$$U_n=a+(n-1)b,\qquad S_n=\frac n2\left(2a+(n-1)b\right)$$</div>
<h3>Geometri</h3>
<div class="rumus">$$U_n=a\cdot r^{\,n-1},\qquad S_n=\frac{a(r^n-1)}{r-1}$$</div>
<h3>Geometri tak hingga</h3>
<p>Berlaku jika $|r|<1$:</p>
<div class="rumus">$$S_\infty=\frac{a}{1-r}$$</div>`,
  widget: 'barisan',
  soal: [
    { t: r`Suku pertama barisan aritmetika adalah $3$ dan bedanya $4$. Suku ke-$10$ adalah ...`,
      o: ['$35$', '$37$', '$39$', '$43$'], k: 2, p: r`$U_{10}=3+9\cdot4=39$.` },
    { t: r`Jumlah $5$ suku pertama deret $2+6+18+\cdots$ adalah ...`,
      o: ['$242$', '$80$', '$121$', '$182$'], k: 0, p: r`$r=3$, maka $S_5=\dfrac{2(3^5-1)}{3-1}=242$.` },
    { t: r`Jumlah deret geometri tak hingga $12+4+\tfrac43+\cdots$ adalah ...`,
      o: ['$16$', '$20$', '$24$', '$18$'], k: 3, p: r`$a=12$ dan $r=\tfrac13$, maka $S_\infty=\dfrac{12}{1-\frac13}=18$.` }
  ] },

/* ---------------- OLIMPIADE ---------------- */
{ id: 'identitas-aljabar', bagian: 'olim', sub: 'aljabar', judul: 'Identitas aljabar',
  ringkas: 'Selisih kuadrat, kuadrat jumlah, dan trik menghitung tanpa kalkulator.',
  isi: r`
<div class="rumus">$$a^2-b^2=(a-b)(a+b)$$</div>
<div class="rumus">$$(a+b)^2=a^2+2ab+b^2,\qquad a^2+b^2=(a+b)^2-2ab$$</div>
<p>Jika $x+\dfrac1x=k$, maka kuadratkan kedua ruas untuk memperoleh $x^2+\dfrac1{x^2}=k^2-2$.</p>
<div class="catatan">Pada soal olimpiade, angka yang besar hampir selalu bisa disederhanakan dengan selisih kuadrat.</div>`,
  widget: null,
  soal: [
    { t: r`Nilai dari $101^2-99^2$ adalah ...`, o: ['$200$', '$400$', '$404$', '$800$'], k: 1,
      p: r`$(101-99)(101+99)=2\cdot200=400$.` },
    { t: r`Jika $x+\dfrac1x=3$, maka $x^2+\dfrac1{x^2}=$ ...`, o: ['$5$', '$6$', '$9$', '$7$'], k: 3,
      p: r`$x^2+\dfrac1{x^2}=3^2-2=7$.` },
    { t: r`Jika $a+b=10$ dan $ab=21$, maka $a^2+b^2=$ ...`, o: ['$79$', '$58$', '$121$', '$142$'], k: 1,
      p: r`$a^2+b^2=(a+b)^2-2ab=100-42=58$.` }
  ] },

{ id: 'dasar-teori-bilangan', bagian: 'olim', sub: 'tb', judul: 'Faktor, FPB, KPK, dan sisa',
  ringkas: 'Banyak faktor, hubungan FPB dan KPK, dan pola sisa pembagian.',
  isi: r`
<h3>Banyak faktor positif</h3>
<p>Jika $n=p_1^{e_1}p_2^{e_2}\cdots$ (faktorisasi prima), maka banyak faktor positif $n$ adalah</p>
<div class="rumus">$$(e_1+1)(e_2+1)\cdots$$</div>
<h3>FPB dan KPK</h3>
<div class="rumus">$$\text{FPB}(a,b)\times\text{KPK}(a,b)=a\times b$$</div>
<h3>Pola sisa</h3>
<p>Sisa pembagian pangkat berulang dengan pola tertentu. Cari panjang polanya, lalu gunakan sisa pembagian pangkat terhadap panjang pola itu.</p>`,
  widget: null,
  soal: [
    { t: r`Banyak faktor positif dari $72$ adalah ...`, o: ['$8$', '$10$', '$12$', '$14$'], k: 2,
      p: r`$72=2^3\cdot3^2$, sehingga $(3+1)(2+1)=12$.` },
    { t: r`Hasil kali FPB dan KPK dari $12$ dan $18$ adalah ...`, o: ['$36$', '$108$', '$432$', '$216$'], k: 3,
      p: r`FPB $\times$ KPK $=12\times18=216$.` },
    { t: r`Sisa pembagian $7^{100}$ oleh $5$ adalah ...`, o: ['$1$', '$2$', '$3$', '$4$'], k: 0,
      p: r`Sisa $7^n$ oleh $5$ berulang: $2,4,3,1$ (panjang $4$). Karena $100$ habis dibagi $4$, sisanya $1$.` }
  ] },

{ id: 'dasar-kombinatorik', bagian: 'olim', sub: 'komb', judul: 'Aturan pencacahan',
  ringkas: 'Aturan perkalian, permutasi, kombinasi, dan susunan dengan unsur sama.',
  isi: r`
<h3>Aturan perkalian</h3>
<p>Jika tahap pertama punya $m$ cara dan tahap kedua punya $n$ cara, banyak cara seluruhnya $m\times n$.</p>
<h3>Permutasi dan kombinasi</h3>
<div class="rumus">$$P(n,r)=\frac{n!}{(n-r)!},\qquad \binom nr=\frac{n!}{r!\,(n-r)!}$$</div>
<h3>Susunan dengan unsur sama</h3>
<div class="rumus">$$\frac{n!}{p!\,q!\cdots}$$</div>
<div class="catatan">Tanyakan dulu: apakah urutan penting? Jika penting, pakai permutasi. Jika tidak, pakai kombinasi.</div>`,
  widget: null,
  soal: [
    { t: r`Dari angka $1,2,3,4,5$ disusun bilangan tiga angka dengan angka-angka berbeda. Banyak bilangan yang dapat dibentuk adalah ...`,
      o: ['$30$', '$60$', '$120$', '$125$'], k: 1, p: r`$5\times4\times3=60$.` },
    { t: r`Dari $7$ orang akan dipilih $3$ orang sebagai panitia tanpa membedakan jabatan. Banyak cara memilih adalah ...`,
      o: ['$21$', '$42$', '$210$', '$35$'], k: 3, p: r`$\binom73=\dfrac{7\cdot6\cdot5}{3\cdot2\cdot1}=35$.` },
    { t: r`Banyak susunan berbeda dari huruf-huruf pada kata KAKAK adalah ...`,
      o: ['$10$', '$20$', '$30$', '$60$'], k: 0, p: r`Ada $3$ huruf K dan $2$ huruf A: $\dfrac{5!}{3!\,2!}=10$.` }
  ] },

{ id: 'teorema-stewart', bagian: 'olim', sub: 'geo', judul: 'Teorema Stewart',
  ringkas: 'Panjang garis dari titik sudut ke sisi seberang, dengan segitiga yang bisa diubah.',
  isi: r`
<p>Pada segitiga $ABC$, titik $D$ terletak pada sisi $BC$. Garis $AD$ disebut <b>cevian</b>. Teorema Stewart menghubungkan panjang $AD$ dengan sisi-sisi segitiga:</p>
<div class="rumus">$$AB^2\cdot DC+AC^2\cdot BD=BC\,\left(AD^2+BD\cdot DC\right)$$</div>
<p>Dengan $BD=m$, $DC=n$, $BC=a=m+n$, $AB=c$, $AC=b$, dan $AD=d$:</p>
<div class="rumus">$$c^2n+b^2m=a\,(d^2+mn)$$</div>
<h3>Kasus garis berat</h3>
<p>Jika $D$ titik tengah $BC$ maka $m=n=\tfrac a2$ dan diperoleh</p>
<div class="rumus">$$AD^2=\frac{2b^2+2c^2-a^2}{4}$$</div>
<div class="catatan">Pada simulasi di bawah, geser titik $D$ dan bandingkan panjang $AD$ dari rumus dengan panjang yang diukur dari gambar. Keduanya selalu sama.</div>`,
  widget: 'stewart',
  soal: [
    { t: r`Pada segitiga $ABC$, $AB=4$, $AC=6$, dan $BC=5$. Titik $D$ pada $BC$ dengan $BD=2$ dan $DC=3$. Panjang $AD$ adalah ...`,
      o: ['$4$', r`$3\sqrt2$`, r`$2\sqrt6$`, r`$\sqrt{15}$`], k: 1,
      p: r`$AB^2\cdot DC+AC^2\cdot BD=16\cdot3+36\cdot2=120=5(AD^2+6)$ sehingga $AD^2=18$ dan $AD=3\sqrt2$.` },
    { t: r`Segitiga $ABC$ memiliki $AB=6$, $AC=8$, dan $BC=10$. Titik $D$ adalah titik tengah $BC$. Panjang $AD$ adalah ...`,
      o: ['$5$', '$6$', '$7$', '$8$'], k: 0,
      p: r`$AD^2=\dfrac{2\cdot64+2\cdot36-100}{4}=25$, jadi $AD=5$.` },
    { t: r`Pada segitiga $ABC$, $AB=13$, $AC=15$, dan $BC=14$. Titik $D$ pada $BC$ dengan $BD=5$. Panjang $AD$ adalah ...`,
      o: ['$10$', '$11$', '$12$', '$13$'], k: 2,
      p: r`$DC=9$. $169\cdot9+225\cdot5=2646=14(AD^2+45)$ sehingga $AD^2=144$ dan $AD=12$.` }
  ] }

];
