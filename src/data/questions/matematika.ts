import type { ExamQuestion } from '../questions';

export const MATEMATIKA_QUESTIONS: ExamQuestion[] = [
  {
    id: 'matematika-1',
    number: 1,
    question:
      'Ibu membuat 5 loyang kue bolu untuk acara arisan keluarga di rumah. Apabila setiap loyang kue membutuhkan $3/4$ kg tepung terigu, maka jumlah seluruh tepung terigu yang dibutuhkan ibu adalah ....',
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
      'Hasil paling sederhana dari operasi hitung perkalian pecahan dengan bilangan asli $3/8 \\times 12$ menggunakan cara penyederhanaan silang adalah ....',
    options: ['$4\\ 1/2$', '$3\\ 1/2$', '$4\\ 1/4$', '$5\\ 1/2$'],
    correctIndex: 0,
    explanation:
      '$3/8 \\times 12$: sederhanakan 8 dan 12 (sama-sama dibagi FPB 4) menjadi $3/2 \\times 3 = 9/2 = 4\\ 1/2$.'
  },
  {
    id: 'matematika-3',
    number: 3,
    question:
      'Ayah menyiapkan 4 kantong gula pasir untuk keperluan membuat sirup. Apabila setiap kantong berisi $2/5$ kg gula pasir, maka jumlah berat seluruh gula pasir yang disiapkan Ayah dalam bentuk pecahan campuran adalah ....',
    options: [
      '$1\\ 3/5$ kg',
      '$1\\ 2/5$ kg',
      '$2\\ 3/5$ kg',
      '$1\\ 4/5$ kg'
    ],
    correctIndex: 0,
    explanation:
      '$4 \\times 2/5 = (4 \\times 2)/5 = 8/5 = 1\\ 3/5$ kg gula pasir.'
  },
  {
    id: 'matematika-4',
    number: 4,
    question:
      'Dalam pelajaran Matematika Bab 1, siswa belajar aturan pembagian pecahan dengan bilangan asli (mengubah operasi bagi menjadi perkalian dengan bilangan kebalikannya). Hasil dari pembagian pecahan $3/4 \\div 5$ adalah ....',
    options: ['$3/20$', '$15/4$', '$4/15$', '$3/9$'],
    correctIndex: 0,
    explanation: '$3/4 \\div 5 = 3/4 \\times 1/5 = 3/20$.'
  },
  {
    id: 'matematika-5',
    number: 5,
    question:
      'Ibu memiliki pita sepanjang $6/7$ meter yang akan dipotong menjadi 3 bagian sama panjang untuk menghias kado ulang tahun adik. Panjang masing-masing potongan pita tersebut adalah ....',
    options: [
      '$2/7$ meter',
      '$3/7$ meter',
      '$2/21$ meter',
      '$18/7$ meter'
    ],
    correctIndex: 0,
    explanation:
      '$6/7 \\div 3 = 6/7 \\times 1/3 = 6/21 = 2/7$ meter (atau langsung membagi pembilang 6 dengan 3: $(6 \\div 3)/7 = 2/7$ meter).'
  },
  {
    id: 'matematika-6',
    number: 6,
    question:
      'Siti membuat 6 liter jus mangga segar di dapur. Jus mangga tersebut akan dituangkan ke dalam gelas-gelas kecil berukuran $3/4$ liter hingga habis. Banyak gelas kecil yang dibutuhkan Siti adalah ....',
    options: [
      '8 buah gelas',
      '6 buah gelas',
      '9 buah gelas',
      '12 buah gelas'
    ],
    correctIndex: 0,
    explanation: '$6 \\div 3/4 = 6 \\times 4/3 = 24/3 = 8$ buah gelas.'
  },
  {
    id: 'matematika-7',
    number: 7,
    question:
      'Hasil dari operasi hitung pembagian bilangan asli dengan pecahan biasa $10 \\div 2/5$ adalah ....',
    options: ['25', '4', '20', '15'],
    correctIndex: 0,
    explanation: '$10 \\div 2/5 = 10 \\times 5/2 = 50/2 = 25$.'
  },
  {
    id: 'matematika-8',
    number: 8,
    question:
      'Pada bilangan desimal satu angka di belakang koma "3,4", angka 3 menempati nilai tempat satuan, sedangkan angka 4 menempati nilai tempat ....',
    options: [
      'persepuluhan yang bernilai $4/10$',
      'perseratusan yang bernilai $4/100$',
      'puluhan yang bernilai 40',
      'perseribuan yang bernilai $4/1.000$'
    ],
    correctIndex: 0,
    explanation:
      'Pada bilangan 3,4: angka 3 menempati satuan dan angka 4 (satu angka di belakang koma) menempati persepuluhan ($4/10$).'
  },
  {
    id: 'matematika-9',
    number: 9,
    question:
      'Pecahan biasa $3/5$ apabila diubah ke dalam bentuk bilangan desimal satu angka di belakang koma dengan cara menjadikan penyebutnya persepuluhan adalah ....',
    options: ['0,6', '0,3', '0,5', '0,8'],
    correctIndex: 0,
    explanation: '$3/5 = (3 \\times 2)/(5 \\times 2) = 6/10 = 0,6$.'
  },
  {
    id: 'matematika-10',
    number: 10,
    question:
      'Raka berlari mengelilingi lapangan sejauh 2,5 kilometer pada hari Minggu pagi. Bentuk pecahan campuran paling sederhana dari bilangan desimal 2,5 adalah ....',
    options: [
      '$2\\ 1/2$ km',
      '$2\\ 1/5$ km',
      '$2\\ 2/5$ km',
      '$2\\ 3/4$ km'
    ],
    correctIndex: 0,
    explanation:
      '$2,5 = 25/10$, lalu pembilang dan penyebut disederhanakan dibagi 5 menjadi $5/2 = 2\\ 1/2$ km.'
  },
  {
    id: 'matematika-11',
    number: 11,
    question:
      'Perhatikan pasangan bilangan desimal berikut: "4,7 ... 4,2". Simbol tanda perbandingan yang paling tepat untuk mengisi titik-titik di antara kedua bilangan desimal tersebut adalah ....',
    options: [
      '> (lebih besar dari)',
      '< (kurang dari)',
      '= (sama dengan)',
      '≤ (kurang dari atau sama dengan)'
    ],
    correctIndex: 0,
    explanation:
      'Angka satuan sama-sama 4, sedangkan angka persepuluhan $7 > 2$ sehingga $4,7 > 4,2$.'
  },
  {
    id: 'matematika-12',
    number: 12,
    question:
      'Diketahui empat bilangan desimal hasil pengukuran panjang tali sebagai berikut: 1,8 m ; 0,9 m ; 2,4 m ; dan 1,2 m. Apabila keempat bilangan desimal tersebut diurutkan mulai dari ukuran PALING PENDEK hingga yang paling panjang, urutan yang benar adalah ....',
    options: [
      '0,9 m ; 1,2 m ; 1,8 m ; 2,4 m',
      '2,4 m ; 1,8 m ; 1,2 m ; 0,9 m',
      '0,9 m ; 1,8 m ; 1,2 m ; 2,4 m',
      '1,2 m ; 0,9 m ; 1,8 m ; 2,4 m'
    ],
    correctIndex: 0,
    explanation:
      'Urutan bilangan desimal dari terkecil (paling pendek) ke terbesar (paling panjang) adalah 0,9 m ; 1,2 m ; 1,8 m ; 2,4 m.'
  },
  {
    id: 'matematika-13',
    number: 13,
    question:
      'Bandingkan bilangan desimal dan pecahan biasa berikut: $0,5$ ... $1/4$. Dengan menyamakan keduanya menjadi bentuk bilangan desimal, pernyataan perbandingan yang benar adalah ....',
    options: [
      '$0,5 > 1/4$ (karena $0,50 > 0,25$)',
      '$0,5 < 1/4$ (karena $0,50 < 0,25$)',
      '$0,5 = 1/4$ (karena nilainya sama)',
      '$1/4 > 0,5$ (karena penyebut 4 lebih besar)'
    ],
    correctIndex: 0,
    explanation:
      '$1/4 = 25/100 = 0,25$, sedangkan $0,5 = 0,50$, sehingga $0,5 > 1/4$.'
  },
  {
    id: 'matematika-14',
    number: 14,
    question:
      'Ibu membeli $4/5$ kg gula pasir dan 0,6 kg tepung terigu di toko kelontong. Jumlah berat seluruh belanjaan ibu jika dinyatakan dalam bentuk bilangan desimal adalah ....',
    options: ['1,4 kg', '1,0 kg', '1,2 kg', '1,6 kg'],
    correctIndex: 0,
    explanation: '$4/5 = 8/10 = 0,8$; maka $0,8 + 0,6 = 1,4$ kg.'
  },
  {
    id: 'matematika-15',
    number: 15,
    question:
      'Dalam Bab 2 Buku Matematika Kelas VI tentang Rasio, rasio digunakan untuk membandingkan dua besaran atau lebih dalam bentuk paling sederhana. Untuk membuat minuman sirup manis, ibu mencampurkan 1 gelas sirup dengan 4 gelas air putih. Rasio banyak air putih terhadap sirup adalah ....',
    options: ['$4 : 1$', '$1 : 4$', '$1 : 5$', '$4 : 5$'],
    correctIndex: 0,
    explanation:
      'Urutan penulisan rasio harus mengikuti kalimat yang ditanyakan: air putih ditulis lebih dahulu lalu sirup, sehingga rasio air putih terhadap sirup = $4 : 1$.'
  },
  {
    id: 'matematika-16',
    number: 16,
    question:
      'Di dalam kotak mainan Budi terdapat 12 butir kelereng merah dan 18 butir kelereng biru. Bentuk rasio paling sederhana dari banyak kelereng merah terhadap kelereng biru adalah ....',
    options: ['$2 : 3$', '$3 : 2$', '$4 : 6$', '$6 : 9$'],
    correctIndex: 0,
    explanation:
      'Rasio $12 : 18$ disederhanakan dengan membagi kedua bilangan oleh FPB dari 12 dan 18 (yaitu 6), sehingga menjadi $2 : 3$.'
  },
  {
    id: 'matematika-17',
    number: 17,
    question:
      'Diketahui rasio senilai $2 : 3 = 8 : n$. Agar kedua rasio tersebut memiliki nilai yang sama (kesamaan rasio), maka bilangan pengganti huruf $n$ yang tepat adalah ....',
    options: ['12', '9', '10', '15'],
    correctIndex: 0,
    explanation:
      'Suku pertama $2$ menjadi $8$ karena dikali 4 ($8 \\div 2 = 4$), maka suku kedua juga dikali 4: $n = 3 \\times 4 = 12$.'
  },
  {
    id: 'matematika-18',
    number: 18,
    question:
      'Harga 5 buah buku tulis di koperasi sekolah adalah Rp20.000,00. Menggunakan konsep rasio satuan (harga per 1 buku), uang yang harus dibayar Rani apabila ia membeli 8 buah buku tulis yang sama adalah ....',
    options: ['Rp32.000,00', 'Rp28.000,00', 'Rp36.000,00', 'Rp40.000,00'],
    correctIndex: 0,
    explanation:
      'Rasio satuan: harga 1 buku = $\\text{Rp}20.000 \\div 5 = \\text{Rp}4.000$. Harga 8 buku = $8 \\times \\text{Rp}4.000 = \\text{Rp}32.000,00$.'
  },
  {
    id: 'matematika-19',
    number: 19,
    question:
      'Sebuah sepeda motor memerlukan 3 liter bensin untuk menempuh jarak sejauh 120 km. Rasio satuan jarak tempuh sepeda motor tersebut untuk setiap 1 liter bensin adalah ....',
    options: [
      '40 km per 1 liter bensin',
      '30 km per 1 liter bensin',
      '45 km per 1 liter bensin',
      '60 km per 1 liter bensin'
    ],
    correctIndex: 0,
    explanation:
      'Rasio satuan membandingkan dua besaran berbeda jenis (jarak dan volume bensin): $120\\text{ km} \\div 3\\text{ liter} = 40\\text{ km}$ per 1 liter bensin.'
  },
  {
    id: 'matematika-20',
    number: 20,
    question:
      'Di dalam sebuah keranjang buah terdapat 6 buah apel merah dan 9 buah jeruk manis. Perbandingan bagian terhadap keseluruhan yaitu rasio banyak buah apel terhadap SELURUH buah di dalam keranjang adalah ....',
    options: ['$2 : 5$', '$2 : 3$', '$3 : 5$', '$3 : 2$'],
    correctIndex: 0,
    explanation:
      'Total seluruh buah = $6 + 9 = 15$ buah. Rasio apel terhadap seluruh buah = $6 : 15$, disederhanakan dibagi 3 menjadi $2 : 5$.'
  },
  {
    id: 'matematika-21',
    number: 21,
    question:
      'Perbandingan banyak siswa laki-laki dan siswa perempuan di kelas enam adalah $2 : 3$. Jika jumlah seluruh siswa di kelas enam tersebut adalah 25 orang, maka banyak siswa laki-laki adalah ....',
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
      'Perbandingan usia kakak dan usia adik saat ini adalah $5 : 3$. Apabila selisih usia kakak dan adik adalah 6 tahun, maka usia kakak yang sebenarnya adalah ....',
    options: ['15 tahun', '9 tahun', '12 tahun', '18 tahun'],
    correctIndex: 0,
    explanation:
      'Selisih angka rasio = $5 - 3 = 2$. Usia kakak = $(5/2) \\times 6 = 15$ tahun.'
  },
  {
    id: 'matematika-23',
    number: 23,
    question:
      'Sebelum membandingkan dua besaran bertipe sama ke dalam bentuk rasio, satuannya wajib disamakan terlebih dahulu. Rasio lama waktu belajar Rina selama 45 menit terhadap lama waktu berolahraga selama $1,5$ jam dalam bentuk paling sederhana adalah ....',
    options: ['$1 : 2$', '$3 : 1$', '$2 : 3$', '$1 : 3$'],
    correctIndex: 0,
    explanation:
      'Ubah satuan ke menit ($1,5\\text{ jam} = 1,5 \\times 60 = 90\\text{ menit}$). Rasio $45 : 90$ dibagi 45 menjadi $1 : 2$.'
  },
  {
    id: 'matematika-24',
    number: 24,
    question:
      'Bentuk rasio paling sederhana dari durasi waktu 30 detik dibandingkan dengan 2 menit setelah satuannya disamakan ke detik adalah ....',
    options: ['$1 : 4$', '$15 : 1$', '$1 : 2$', '$3 : 2$'],
    correctIndex: 0,
    explanation:
      '$2\\text{ menit} = 2 \\times 60 = 120\\text{ detik}$. Rasio $30 : 120$ dibagi 30 menjadi $1 : 4$.'
  },
  {
    id: 'matematika-25',
    number: 25,
    question:
      'Pak Ahmad memelihara ayam dan bebek di peternakan dengan rasio $7 : 4$. Jika banyak ayam Pak Ahmad ada 35 ekor, maka banyak bebek yang dipelihara Pak Ahmad adalah ....',
    options: [
      '20 ekor bebek',
      '25 ekor bebek',
      '16 ekor bebek',
      '28 ekor bebek'
    ],
    correctIndex: 0,
    explanation: 'Banyak bebek = $(4/7) \\times 35 = 4 \\times 5 = 20$ ekor bebek.'
  },
  {
    id: 'matematika-26',
    number: 26,
    question:
      'Dalam satu kelas terdapat 16 siswa yang gemar olahraga sepak bola dan 24 siswa yang gemar olahraga bulu tangkis (masing-masing hanya memilih satu kegemaran). Rasio banyak siswa yang gemar bulu tangkis terhadap seluruh siswa di kelas tersebut adalah ....',
    options: ['$3 : 5$', '$2 : 3$', '$3 : 2$', '$2 : 5$'],
    correctIndex: 0,
    explanation:
      'Total seluruh siswa = $16 + 24 = 40$ siswa. Rasio bulu tangkis terhadap seluruh siswa = $24 : 40$ (dibagi 8) $= 3 : 5$.'
  },
  {
    id: 'matematika-27',
    number: 27,
    question:
      'Sebuah mesin fotokopi mampu mencetak sebanyak 180 lembar kertas dalam waktu 3 menit. Dengan kecepatan yang sama, banyak lembar kertas yang dapat dicetak oleh mesin tersebut dalam waktu 5 menit adalah ....',
    options: [
      '300 lembar kertas',
      '240 lembar kertas',
      '360 lembar kertas',
      '270 lembar kertas'
    ],
    correctIndex: 0,
    explanation:
      'Rasio satuan = $180 \\div 3 = 60\\text{ lembar/menit}$. Dalam 5 menit = $5 \\times 60 = 300$ lembar kertas.'
  },
  {
    id: 'matematika-28',
    number: 28,
    question:
      'Hasil dari operasi hitung campuran pecahan dan desimal $2 \\times 3/4 + 0,5$ adalah ....',
    options: ['2,0', '1,5', '2,5', '1,75'],
    correctIndex: 0,
    explanation:
      'Hitung perkalian dahulu: $2 \\times 3/4 = 6/4 = 1,5$, lalu jumlahkan $1,5 + 0,5 = 2,0$.'
  },
  {
    id: 'matematika-29',
    number: 29,
    question:
      'Jumlah uang tabungan Edo dan Budi adalah Rp60.000,00. Jika rasio uang tabungan Edo terhadap Budi adalah $1 : 2$, maka besar uang tabungan Budi adalah ....',
    options: ['Rp40.000,00', 'Rp20.000,00', 'Rp30.000,00', 'Rp45.000,00'],
    correctIndex: 0,
    explanation:
      'Jumlah angka rasio = $1 + 2 = 3$. Besar uang tabungan Budi = $(2/3) \\times \\text{Rp}60.000 = \\text{Rp}40.000,00$.'
  },
  {
    id: 'matematika-30',
    number: 30,
    question:
      'Perbandingan lama waktu tidur siang Dayu selama 1 jam terhadap lama waktu tidur malamnya selama 8 jam dinyatakan dalam bentuk rasio paling sederhana yaitu ....',
    options: ['$1 : 8$', '$8 : 1$', '$60 : 8$', '$1 : 60$'],
    correctIndex: 0,
    explanation:
      'Kedua satuan sudah sama (jam), sehingga rasio lama tidur siang terhadap tidur malam adalah $1 : 8$.'
  }
];
