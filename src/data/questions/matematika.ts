import type { ExamQuestion } from '../questions';

export const MATEMATIKA_QUESTIONS: ExamQuestion[] = [
  {
    id: 'matematika-1',
    number: 1,
    question:
      'Ibu membuat 5 loyang kue bolu kukus untuk acara pertemuan warga di Sidoarjo. Apabila setiap loyang kue membutuhkan $3/4$ kg tepung terigu, maka jumlah seluruh tepung terigu yang dibutuhkan Ibu adalah ....',
    options: [
      '$3\\ 3/4$ kg tepung terigu',
      '$4\\ 1/4$ kg tepung terigu',
      '$2\\ 3/4$ kg tepung terigu',
      '$3\\ 1/2$ kg tepung terigu'
    ],
    correctIndex: 0,
    explanation: '$5 \\times 3/4 = 15/4 = 3\\ 3/4$ kg tepung terigu.'
  },
  {
    id: 'matematika-2',
    number: 2,
    question:
      'Perhatikan operasi hitung perkalian pecahan dengan bilangan asli berikut: $3/8 \\times 12$. Dengan menerapkan cara penyederhanaan silang antara penyebut dan bilangan asli terlebih dahulu, hasil paling sederhana dari operasi tersebut adalah ....',
    options: [
      '$3\\ 1/2$ pecahan campuran',
      '$4\\ 1/2$ pecahan campuran',
      '$4\\ 1/4$ pecahan campuran',
      '$5\\ 1/2$ pecahan campuran'
    ],
    correctIndex: 1,
    explanation:
      '$3/8 \\times 12$: sederhanakan 8 dan 12 (dibagi FPB 4) menjadi $3/2 \\times 3 = 9/2 = 4\\ 1/2$.'
  },
  {
    id: 'matematika-3',
    number: 3,
    question:
      'Perhatikan tabel kebutuhan bahan untuk membuat satu teko sirup segar sesuai resep Ibu:\n\n| Bahan Minuman | Takaran 1 Teko | Kebutuhan 4 Teko |\n| :--- | :--- | :--- |\n| Gula pasir | $2/5$ kg | ... kg |\n| Air mineral | $1\\ 1/2$ liter | $6$ liter |\n\nApabila Ibu ingin membuat 4 teko sirup segar, maka total berat gula pasir yang dibutuhkan Ibu adalah ....',
    options: [
      '$1\\ 2/5$ kg gula pasir',
      '$2\\ 3/5$ kg gula pasir',
      '$1\\ 3/5$ kg gula pasir',
      '$1\\ 4/5$ kg gula pasir'
    ],
    correctIndex: 2,
    explanation:
      '$4 \\times 2/5 = (4 \\times 2)/5 = 8/5 = 1\\ 3/5$ kg gula pasir.'
  },
  {
    id: 'matematika-4',
    number: 4,
    question:
      'Dalam Bab 1 Buku Matematika Kelas VI Kemendikbud, siswa mempelajari aturan pembagian pecahan dengan bilangan asli melalui perkalian bilangan kebalikannya. Hasil paling tepat dari operasi pembagian $3/4 \\div 5$ adalah ....',
    options: [
      '$15/4$',
      '$4/15$',
      '$3/9$',
      '$3/20$'
    ],
    correctIndex: 3,
    explanation: '$3/4 \\div 5 = 3/4 \\times 1/5 = 3/20$.'
  },
  {
    id: 'matematika-5',
    number: 5,
    question:
      'Ibu memiliki pita hias sepanjang $6/7$ meter di dalam kotak jahitnya. Pita tersebut akan dipotong sama panjang untuk mengikat 3 buah kotak kado ulang tahun adik. Panjang setiap potongan pita hias tersebut adalah ....',
    options: [
      '$2/7$ meter per kado',
      '$3/7$ meter per kado',
      '$2/21$ meter per kado',
      '$18/7$ meter per kado'
    ],
    correctIndex: 0,
    explanation:
      '$6/7 \\div 3 = 6/7 \\times 1/3 = 6/21 = 2/7$ meter per kado.'
  },
  {
    id: 'matematika-6',
    number: 6,
    question:
      'Siti membuat 6 liter jus mangga manis di dapur untuk disajikan kepada teman-teman kelompok belajarnya. Seluruh jus mangga tersebut dituangkan ke dalam gelas-gelas kecil berkapasitas $3/4$ liter hingga habis tak bersisa. Banyak gelas kecil yang dibutuhkan Siti adalah ....',
    options: [
      '6 buah gelas kecil',
      '8 buah gelas kecil',
      '9 buah gelas kecil',
      '12 buah gelas kecil'
    ],
    correctIndex: 1,
    explanation: '$6 \\div 3/4 = 6 \\times 4/3 = 24/3 = 8$ buah gelas kecil.'
  },
  {
    id: 'matematika-7',
    number: 7,
    question:
      'Pak Rudi memiliki papan kayu sepanjang 10 meter yang akan dipotong-potong menjadi beberapa bagian kecil berukuran sama panjang, yaitu $2/5$ meter untuk membuat bingkai karya makrame siswa kelas VI. Banyak potongan kayu yang dihasilkan Pak Rudi adalah ....',
    options: [
      '15 potongan kayu sama',
      '20 potongan kayu sama',
      '25 potongan kayu sama',
      '40 potongan kayu sama'
    ],
    correctIndex: 2,
    explanation: '$10 \\div 2/5 = 10 \\times 5/2 = 50/2 = 25$ potongan kayu.'
  },
  {
    id: 'matematika-8',
    number: 8,
    question:
      'Pada pengukuran volume air hujan tercatat bilangan desimal satu angka di belakang koma, yaitu $3,4$ liter. Angka 3 pada bilangan tersebut menempati nilai tempat satuan, sedangkan angka 4 menempati nilai tempat ....',
    options: [
      'puluhan yang bernilai 40',
      'perseratusan yang bernilai $4/100$',
      'perseribuan yang bernilai $4/1.000$',
      'persepuluhan yang bernilai $4/10$'
    ],
    correctIndex: 3,
    explanation:
      'Pada bilangan $3,4$: angka 3 menempati satuan dan angka 4 (satu angka di belakang koma) menempati persepuluhan ($4/10$).'
  },
  {
    id: 'matematika-9',
    number: 9,
    question:
      'Seorang penjahit di Sidoarjo memerlukan kain katun sepanjang $3/5$ meter untuk membuat saku baju seragam. Bentuk bilangan desimal satu angka di belakang koma dari ukuran panjang kain tersebut adalah ....',
    options: [
      '$0,6$ meter kain katun',
      '$0,3$ meter kain katun',
      '$0,5$ meter kain katun',
      '$0,8$ meter kain katun'
    ],
    correctIndex: 0,
    explanation: '$3/5 = (3 \\times 2)/(5 \\times 2) = 6/10 = 0,6$ meter.'
  },
  {
    id: 'matematika-10',
    number: 10,
    question:
      'Raka mengikuti kegiatan lari sehat mengelilingi Alun-Alun Sidoarjo sejauh $2,5$ kilometer pada Minggu pagi. Bentuk pecahan campuran paling sederhana dari jarak tempuh Raka tersebut adalah ....',
    options: [
      '$2\\ 1/5$ km jauhnya',
      '$2\\ 1/2$ km jauhnya',
      '$2\\ 2/5$ km jauhnya',
      '$2\\ 3/4$ km jauhnya'
    ],
    correctIndex: 1,
    explanation:
      '$2,5 = 25/10$, pembilang dan penyebut disederhanakan dibagi 5 menjadi $5/2 = 2\\ 1/2$ km.'
  },
  {
    id: 'matematika-11',
    number: 11,
    question:
      'Perhatikan hasil catatan lompat jauh dua siswa kelas VI berikut: Raka melompat sejauh $4,7$ meter dan Doni melompat sejauh $4,2$ meter. Simbol tanda perbandingan yang tepat untuk melengkapi pernyataan "$4,7$ ... $4,2$" adalah ....',
    options: [
      '< (kurang dari)',
      '= (sama dengan)',
      '> (lebih besar dari)',
      '≤ (kurang atau sama)'
    ],
    correctIndex: 2,
    explanation:
      'Angka satuan sama-sama 4, sedangkan angka persepuluhan $7 > 2$ sehingga $4,7 > 4,2$.'
  },
  {
    id: 'matematika-12',
    number: 12,
    question:
      'Perhatikan tabel hasil pengukuran panjang empat utas tali pramuka milik regu kelas VI berikut:\n\n| Nama Tali | Panjang Tali (m) |\n| :--- | :--- |\n| Tali P | $1,8$ m |\n| Tali Q | $0,9$ m |\n| Tali R | $2,4$ m |\n| Tali S | $1,2$ m |\n\nApabila keempat tali tersebut diurutkan mulai dari ukuran PALING PENDEK hingga paling panjang, urutan ukuran yang benar adalah ....',
    options: [
      '$2,4$ m ; $1,8$ m ; $1,2$ m ; $0,9$ m',
      '$0,9$ m ; $1,8$ m ; $1,2$ m ; $2,4$ m',
      '$1,2$ m ; $0,9$ m ; $1,8$ m ; $2,4$ m',
      '$0,9$ m ; $1,2$ m ; $1,8$ m ; $2,4$ m'
    ],
    correctIndex: 3,
    explanation:
      'Urutan bilangan desimal dari terkecil (paling pendek) ke terbesar (paling panjang) adalah $0,9$ m ; $1,2$ m ; $1,8$ m ; $2,4$ m.'
  },
  {
    id: 'matematika-13',
    number: 13,
    question:
      'Lani memiliki botol minum berisi $0,5$ liter air, sedangkan botol minum Dayu berisi $1/4$ liter air. Pernyataan perbandingan volume air minum keduanya yang benar setelah diubah ke bentuk desimal adalah ....',
    options: [
      '$0,5 > 1/4$ karena $0,50 > 0,25$',
      '$0,5 < 1/4$ karena $0,50 < 0,25$',
      '$0,5 = 1/4$ karena nilainya sama',
      '$1/4 > 0,5$ karena penyebutnya besar'
    ],
    correctIndex: 0,
    explanation:
      '$1/4 = 25/100 = 0,25$, sedangkan $0,5 = 0,50$, sehingga $0,5 > 1/4$.'
  },
  {
    id: 'matematika-14',
    number: 14,
    question:
      'Ibu membeli $4/5$ kg gula pasir dan $0,6$ kg tepung terigu di pasar tradisional untuk membuat jajanan pasar. Jumlah berat seluruh belanjaan Ibu jika dinyatakan dalam bentuk bilangan desimal adalah ....',
    options: [
      '$1,0$ kg belanjaan',
      '$1,4$ kg belanjaan',
      '$1,2$ kg belanjaan',
      '$1,6$ kg belanjaan'
    ],
    correctIndex: 1,
    explanation: '$4/5 = 8/10 = 0,8$; maka $0,8 + 0,6 = 1,4$ kg.'
  },
  {
    id: 'matematika-15',
    number: 15,
    question:
      'Dalam Bab 2 Buku Matematika Kelas VI tentang Rasio, Ibu mencampurkan 1 gelas sirup manis dengan 4 gelas air putih ke dalam teko besar agar rasanya pas. Penulisan rasio banyak air putih terhadap sirup adalah ....',
    options: [
      '$1 : 4$',
      '$1 : 5$',
      '$4 : 1$',
      '$4 : 5$'
    ],
    correctIndex: 2,
    explanation:
      'Urutan penulisan rasio mengikuti pertanyaan: air putih ditulis lebih dahulu lalu sirup, sehingga rasio air putih terhadap sirup = $4 : 1$.'
  },
  {
    id: 'matematika-16',
    number: 16,
    question:
      'Di dalam kotak mainan Budi terdapat 12 butir kelereng merah dan 18 butir kelereng biru yang digunakan bermain bersama adiknya. Bentuk rasio paling sederhana dari banyak kelereng merah terhadap kelereng biru adalah ....',
    options: [
      '$3 : 2$',
      '$4 : 6$',
      '$6 : 9$',
      '$2 : 3$'
    ],
    correctIndex: 3,
    explanation:
      'Rasio $12 : 18$ disederhanakan dengan membagi kedua bilangan oleh FPB dari 12 dan 18 (yaitu 6), sehingga menjadi $2 : 3$.'
  },
  {
    id: 'matematika-17',
    number: 17,
    question:
      'Perhatikan tabel kesamaan rasio pembuatan adonan kue di kelas tata boga berikut:\n\n| Jumlah Tepung (gelas) | Jumlah Gula (gelas) |\n| :--- | :--- |\n| 2 | 3 |\n| 4 | 6 |\n| 8 | $n$ |\n\nAgar takaran rasa adonan kue tetap sama (rasio senilai), nilai pengganti $n$ yang tepat pada tabel adalah ....',
    options: [
      '12 gelas gula',
      '9 gelas gula',
      '10 gelas gula',
      '15 gelas gula'
    ],
    correctIndex: 0,
    explanation:
      'Rasio dasar $2 : 3$. Dari 2 menjadi 8 dikali 4 ($8 \\div 2 = 4$), maka suku kedua juga dikali 4: $n = 3 \\times 4 = 12$ gelas gula.'
  },
  {
    id: 'matematika-18',
    number: 18,
    question:
      'Perhatikan tabel daftar paket buku tulis di Koperasi Sekolah SD Maju berikut:\n\n| Paket Buku | Banyak Buku | Total Harga |\n| :--- | :--- | :--- |\n| Paket Hemat | 5 buku | Rp20.000,00 |\n| Paket Lengkap | 8 buku | ... |\n\nMenggunakan konsep rasio satuan (harga per 1 buku), uang yang harus dibayar Rani untuk membeli Paket Lengkap sebanyak 8 buku tulis adalah ....',
    options: [
      'Rp28.000,00',
      'Rp32.000,00',
      'Rp36.000,00',
      'Rp40.000,00'
    ],
    correctIndex: 1,
    explanation:
      'Harga 1 buku = $\\text{Rp}20.000 \\div 5 = \\text{Rp}4.000$. Harga 8 buku = $8 \\times \\text{Rp}4.000 = \\text{Rp}32.000,00$.'
  },
  {
    id: 'matematika-19',
    number: 19,
    question:
      'Ayah mengendarai sepeda motor dari Sidoarjo menuju Malang dan membutuhkan 3 liter bensin untuk menempuh jarak sejauh 120 km. Rasio satuan jarak tempuh sepeda motor Ayah untuk setiap 1 liter bensin adalah ....',
    options: [
      '30 km per 1 liter bensin',
      '45 km per 1 liter bensin',
      '40 km per 1 liter bensin',
      '60 km per 1 liter bensin'
    ],
    correctIndex: 2,
    explanation:
      '$120\\text{ km} \\div 3\\text{ liter} = 40\\text{ km}$ per 1 liter bensin.'
  },
  {
    id: 'matematika-20',
    number: 20,
    question:
      'Di atas meja makan terdapat sebuah keranjang berisi 6 buah apel merah segar dan 9 buah jeruk manis. Perbandingan bagian terhadap keseluruhan yaitu rasio banyak buah apel terhadap SELURUH buah di dalam keranjang adalah ....',
    options: [
      '$2 : 3$',
      '$3 : 5$',
      '$3 : 2$',
      '$2 : 5$'
    ],
    correctIndex: 3,
    explanation:
      'Total seluruh buah = $6 + 9 = 15$ buah. Rasio apel terhadap seluruh buah = $6 : 15$ (dibagi FPB 3) $= 2 : 5$.'
  },
  {
    id: 'matematika-21',
    number: 21,
    question:
      'Di ruang kelas VI terdapat 25 orang siswa yang terdiri atas siswa laki-laki dan siswa perempuan. Apabila perbandingan banyak siswa laki-laki terhadap siswa perempuan adalah $2 : 3$, maka banyak siswa laki-laki di kelas tersebut adalah ....',
    options: [
      '10 orang siswa laki-laki',
      '15 orang siswa laki-laki',
      '12 orang siswa laki-laki',
      '8 orang siswa laki-laki'
    ],
    correctIndex: 0,
    explanation:
      'Jumlah angka rasio = $2 + 3 = 5$. Banyak siswa laki-laki = $(2/5) \\times 25 = 10$ orang.'
  },
  {
    id: 'matematika-22',
    number: 22,
    question:
      'Perbandingan usia kakak dan usia adik saat ini dinyatakan dalam rasio $5 : 3$. Apabila selisih usia kakak dan usia adik adalah 6 tahun, maka usia kakak yang sebenarnya sekarang adalah ....',
    options: [
      '9 tahun sekarang',
      '15 tahun sekarang',
      '12 tahun sekarang',
      '18 tahun sekarang'
    ],
    correctIndex: 1,
    explanation:
      'Selisih angka rasio = $5 - 3 = 2$. Usia kakak = $(5/2) \\times 6 = 15$ tahun.'
  },
  {
    id: 'matematika-23',
    number: 23,
    question:
      'Rina belajar Matematika di rumah selama 45 menit, sedangkan waktu berolahraga sorenya selama $1,5$ jam. Setelah kedua satuan disamakan ke dalam menit, rasio paling sederhana dari waktu belajar terhadap waktu olahraga Rina adalah ....',
    options: [
      '$3 : 1$',
      '$2 : 3$',
      '$1 : 2$',
      '$1 : 3$'
    ],
    correctIndex: 2,
    explanation:
      '$1,5\\text{ jam} = 1,5 \\times 60 = 90\\text{ menit}$. Rasio $45 : 90$ disederhanakan dibagi 45 menjadi $1 : 2$.'
  },
  {
    id: 'matematika-24',
    number: 24,
    question:
      'Pada latihan lomba lari cepat dan pemanasan, Andi melakukan lari sprint selama 30 detik lalu istirahat peregangan selama 2 menit. Rasio paling sederhana durasi lari terhadap durasi istirahat Andi setelah satuan disamakan ke detik adalah ....',
    options: [
      '$15 : 1$',
      '$1 : 2$',
      '$3 : 2$',
      '$1 : 4$'
    ],
    correctIndex: 3,
    explanation:
      '$2\\text{ menit} = 2 \\times 60 = 120\\text{ detik}$. Rasio $30 : 120$ disederhanakan dibagi 30 menjadi $1 : 4$.'
  },
  {
    id: 'matematika-25',
    number: 25,
    question:
      'Pak Ahmad memelihara ternak ayam kampung dan bebek petelur di daerah Buduran Sidoarjo dengan rasio $7 : 4$. Jika banyak ayam di kandang ada 35 ekor, maka banyak bebek yang dipelihara Pak Ahmad adalah ....',
    options: [
      '20 ekor bebek petelur',
      '25 ekor bebek petelur',
      '16 ekor bebek petelur',
      '28 ekor bebek petelur'
    ],
    correctIndex: 0,
    explanation: 'Banyak bebek = $(4/7) \\times 35 = 4 \\times 5 = 20$ ekor bebek.'
  },
  {
    id: 'matematika-26',
    number: 26,
    question:
      'Perhatikan tabel data survei kegemaran olahraga seluruh siswa kelas VI SDN Pintar (setiap siswa hanya memilih satu olahraga) berikut:\n\n| Jenis Olahraga | Banyak Siswa |\n| :--- | :--- |\n| Sepak Bola | 16 siswa |\n| Bulu Tangkis | 24 siswa |\n\nBerdasarkan tabel tersebut, rasio paling sederhana dari banyak siswa yang gemar bulu tangkis terhadap SELURUH siswa di kelas adalah ....',
    options: [
      '$2 : 3$',
      '$3 : 5$',
      '$3 : 2$',
      '$2 : 5$'
    ],
    correctIndex: 1,
    explanation:
      'Total seluruh siswa = $16 + 24 = 40$ siswa. Rasio bulu tangkis terhadap seluruh siswa = $24 : 40$ (dibagi FPB 8) $= 3 : 5$.'
  },
  {
    id: 'matematika-27',
    number: 27,
    question:
      'Sebuah mesin fotokopi di tempat usaha dekat sekolah mampu mencetak sebanyak 180 lembar kertas soal latihan dalam waktu 3 menit. Dengan kecepatan konstan yang sama, banyak lembar kertas yang dapat dicetak dalam waktu 5 menit adalah ....',
    options: [
      '240 lembar kertas soal',
      '360 lembar kertas soal',
      '300 lembar kertas soal',
      '270 lembar kertas soal'
    ],
    correctIndex: 2,
    explanation:
      'Rasio satuan = $180 \\div 3 = 60\\text{ lembar/menit}$. Dalam 5 menit = $5 \\times 60 = 300$ lembar.'
  },
  {
    id: 'matematika-28',
    number: 28,
    question:
      'Dalam soal tantangan operasi hitung campuran pecahan dan desimal di kelas VI, siswa diminta menghitung $2 \\times 3/4 + 0,5$. Dengan mendahulukan operasi perkalian lalu menyamakan ke bentuk desimal, hasil akhirnya adalah ....',
    options: [
      '$1,5$',
      '$2,5$',
      '$1,75$',
      '$2,0$'
    ],
    correctIndex: 3,
    explanation:
      'Hitung perkalian dahulu: $2 \\times 3/4 = 6/4 = 1,5$, lalu jumlahkan $1,5 + 0,5 = 2,0$.'
  },
  {
    id: 'matematika-29',
    number: 29,
    question:
      'Jumlah seluruh uang tabungan Edo dan Budi di celengan masing-masing adalah Rp60.000,00. Apabila rasio uang tabungan Edo terhadap tabungan Budi adalah $1 : 2$, maka besar uang tabungan Budi adalah ....',
    options: [
      'Rp40.000,00',
      'Rp20.000,00',
      'Rp30.000,00',
      'Rp45.000,00'
    ],
    correctIndex: 0,
    explanation:
      'Jumlah angka rasio = $1 + 2 = 3$. Besar uang tabungan Budi = $(2/3) \\times \\text{Rp}60.000 = \\text{Rp}40.000,00$.'
  },
  {
    id: 'matematika-30',
    number: 30,
    question:
      'Dayu terbiasa tidur siang selama 1 jam sepulang sekolah dan tidur malam selama 8 jam agar tubuhnya selalu bugar. Rasio lama waktu tidur siang Dayu terhadap lama waktu tidur malamnya dinyatakan dalam bentuk paling sederhana yaitu ....',
    options: [
      '$8 : 1$',
      '$1 : 8$',
      '$60 : 8$',
      '$1 : 60$'
    ],
    correctIndex: 1,
    explanation:
      'Kedua satuan sudah sama (jam), sehingga rasio lama tidur siang terhadap tidur malam adalah $1 : 8$.'
  }
];
