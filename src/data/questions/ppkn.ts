import type { ExamQuestion } from '../questions';

export const PPKN_QUESTIONS: ExamQuestion[] = [
  {
    id: 'ppkn-1',
    number: 1,
    question:
      'Dalam Bab 1 Buku Pendidikan Pancasila Kelas VI Kemendikbud, Pancasila dipahami sebagai satu kesatuan yang bulat dan utuh di mana nilai sila pertama menjiwai keempat sila berikutnya. Apabila seseorang melanggar nilai pada satu sila Pancasila, akibatnya adalah ....',
    options: [
      'turut melemahkan pengamalan sila-sila Pancasila lainnya',
      'tidak memengaruhi nilai sila-sila Pancasila lain sama sekali',
      'hanya berdampak pada kegiatan di dalam tempat ibadah',
      'membuat sila kelima terpisah dari sila pertama hingga keempat'
    ],
    correctIndex: 0,
    explanation:
      'Sila-sila Pancasila merupakan satu kesatuan yang utuh dan saling menguatkan; melanggar satu sila melemahkan pengamalan sila lainnya.'
  },
  {
    id: 'ppkn-2',
    number: 2,
    question:
      'Bacalah peristiwa di kelas VI berikut:\n"Sebelum memulai musyawarah pemilihan ketua kelas enam di SDN Sidoarjo, seluruh siswa berdoa bersama menurut agama dan keyakinan masing-masing agar musyawarah berjalan lancar dan menghasilkan keputusan terbaik."\n\nPerilaku tersebut menunjukkan keterkaitan erat antara pengamalan Pancasila ....',
    options: [
      'sila kedua (Kemanusiaan) dengan sila ketiga (Persatuan)',
      'sila pertama (Ketuhanan YME) dengan sila keempat (Musyawarah)',
      'sila ketiga (Persatuan) dengan sila kelima (Keadilan Sosial)',
      'sila pertama (Ketuhanan YME) dengan sila kelima (Keadilan)'
    ],
    correctIndex: 1,
    explanation:
      'Berdoa menurut agama masing-masing (sila ke-1) sebelum melaksanakan musyawarah kelas (sila ke-4) menunjukkan keterkaitan kedua sila tersebut.'
  },
  {
    id: 'ppkn-3',
    number: 3,
    question:
      'Di sekolah dasar, siswa kelas VI membiasakan memakai bahasa Indonesia yang baik saat berdiskusi, mengikuti upacara bendera hari Senin dengan khidmat, serta bangga mengenakan seragam batik produk pengrajin lokal Sidoarjo. Seluruh perilaku tersebut mengamalkan Pancasila sila ke- ....',
    options: [
      'sila pertama (Ketuhanan Yang Maha Esa)',
      'sila keempat (Kerakyatan dalam Musyawarah)',
      'sila ketiga (Persatuan Indonesia)',
      'sila kedua (Kemanusiaan yang Adil dan Beradab)'
    ],
    correctIndex: 2,
    explanation:
      'Menggunakan bahasa persatuan, mengikuti upacara bendera dengan khidmat, dan mencintai produk lokal mengamalkan sila ke-3 (Persatuan Indonesia).'
  },
  {
    id: 'ppkn-4',
    number: 4,
    question:
      'Ketika ada tetangga di lingkungan RT/RW sedang sakit keras atau tertimpa musibah banjir, warga bergotong royong mengumpulkan bantuan makanan dan menjenguk tanpa membeda-bedakan suku maupun agamanya. Sikap peduli dan adil tersebut mencerminkan pengamalan ....',
    options: [
      'sila pertama dan sila keempat Pancasila',
      'sila keempat saja tanpa nilai kemanusiaan',
      'sila ketiga saja tanpa keadilan sosial',
      'sila kedua dan sila kelima Pancasila'
    ],
    correctIndex: 3,
    explanation:
      'Menolong sesama manusia tanpa membedakan suku/agama mengamalkan sila ke-2 dan bergotong royong demi kesejahteraan bersama mengamalkan sila ke-5.'
  },
  {
    id: 'ppkn-5',
    number: 5,
    question:
      'Perhatikan tabel tiga kedudukan dan fungsi utama Pancasila bagi bangsa dan negara Indonesia berikut:\n\n| No | Kedudukan Pancasila | Makna Pokok |\n| :--- | :--- | :--- |\n| 1 | ... | Landasan hukum dan penyelenggaraan pemerintahan negara |\n| 2 | Pandangan Hidup Bangsa | Pedoman sikap tingkah laku rakyat sehari-hari |\n| 3 | Ideologi Negara | Cita-cita luhur dan tujuan bersama bangsa |\n\nKedudukan Pancasila nomor 1 sebagai sumber segala peraturan perundang-undangan negara adalah fungsi Pancasila sebagai ....',
    options: [
      'Dasar Negara Republik Indonesia',
      'Pandangan Hidup Bangsa Indonesia',
      'Cita-Cita Individu Setiap Warga',
      'Budaya Lokal Daerah Tertentu'
    ],
    correctIndex: 0,
    explanation:
      'Sebagai Dasar Negara, Pancasila menjadi landasan hukum tertinggi serta dasar penyelenggaraan pemerintahan NKRI.'
  },
  {
    id: 'ppkn-6',
    number: 6,
    question:
      'Berdasarkan tabel kedudukan Pancasila pada nomor sebelumnya, fungsi Pancasila sebagai pedoman dan petunjuk arah bertingkah laku bagi seluruh rakyat Indonesia dalam menjalani kehidupan bermasyarakat sehari-hari agar tercipta kerukunan disebut ....',
    options: [
      'Sumber Hukum Pidana Internasional',
      'Pandangan Hidup Bangsa Indonesia',
      'Peraturan Tata Tertib Sekolah Dasar',
      'Lambang Perdagangan Antarnegara'
    ],
    correctIndex: 1,
    explanation:
      'Sebagai Pandangan Hidup Bangsa, nilai Pancasila menjadi pedoman sikap dan tingkah laku rakyat Indonesia dalam kehidupan sehari-hari.'
  },
  {
    id: 'ppkn-7',
    number: 7,
    question:
      'Selain sebagai Dasar Negara dan Pandangan Hidup Bangsa, Pancasila juga berkedudukan sebagai Ideologi Negara Republik Indonesia, yang artinya Pancasila merupakan ....',
    options: [
      'kumpulan cerita rakyat Nusantara Sabang-Merauke',
      'peraturan lalu lintas khusus di kota-kota besar',
      'cita-cita luhur dan tujuan bersama bangsa Indonesia',
      'daftar nama pahlawan gugur di medan perjuangan'
    ],
    correctIndex: 2,
    explanation:
      'Sebagai Ideologi Negara, Pancasila merupakan sistem nilai, gagasan, dan cita-cita luhur bersama bangsa Indonesia.'
  },
  {
    id: 'ppkn-8',
    number: 8,
    question:
      'Indonesia memiliki keberagaman suku bangsa, bahasa daerah, agama, ras, dan adat istiadat. Peran utama Pancasila dalam menghadapi berbagai perbedaan di tengah masyarakat Indonesia tersebut adalah sebagai ....',
    options: [
      'pemicu persaingan daerah untuk menonjolkan sukunya',
      'penghapus seluruh bahasa daerah dan tradisi lokal',
      'pemisah antara penduduk asli dan warga pendatang',
      'alat pemersatu bangsa dalam bingkai kebinekaan'
    ],
    correctIndex: 3,
    explanation:
      'Pancasila berperan sebagai pemersatu bangsa yang merangkul seluruh keberagaman dalam bingkai Bhinneka Tunggal Ika.'
  },
  {
    id: 'ppkn-9',
    number: 9,
    question:
      'Perhatikan tabel empat macam norma yang berlaku di masyarakat pada Bab 3 Buku Pendidikan Pancasila Kelas VI:\n\n| No | Nama Norma | Sumber Aturan | Sanksi Pelanggaran |\n| :--- | :--- | :--- | :--- |\n| 1 | ... | Wahyu Tuhan dalam kitab suci | Dosa dan balasan akhirat |\n| 2 | Norma kesusilaan | Bisikan hati nurani manusia | Rasa bersalah dan menyesal |\n| 3 | Norma kesopanan | Adat pergaulan masyarakat | Celaan atau dikucilkan |\n| 4 | Norma hukum | Peraturan resmi negara | Denda, kurungan, atau penjara |\n\nNorma nomor 1 yang bersumber dari wahyu Tuhan Yang Maha Esa dalam kitab suci adalah ....',
    options: [
      'norma agama',
      'norma hukum',
      'norma kesusilaan',
      'norma kesopanan'
    ],
    correctIndex: 0,
    explanation:
      'Norma agama bersumber dari wahyu Tuhan Yang Maha Esa di dalam kitab suci, dengan sanksi berupa dosa dan balasan di akhirat.'
  },
  {
    id: 'ppkn-10',
    number: 10,
    question:
      'Bacalah kisah singkat berikut:\n"Bima menemukan dompet berisi uang milik temannya terjatuh di lantai kelas saat jam istirahat. Meski tidak ada seorang pun yang melihat, Bima segera mengembalikannya karena suara hati nuraninya melarang mengambil barang orang lain."\n\nPerilaku jujur yang bersumber dari bisikan hati nurani manusia tersebut merupakan kepatuhan terhadap ....',
    options: [
      'norma kesopanan',
      'norma kesusilaan',
      'norma hukum tertulis',
      'peraturan lalu lintas'
    ],
    correctIndex: 1,
    explanation:
      'Norma kesusilaan bersumber dari hati nurani manusia, seperti bersikap jujur mengembalikan barang temuan meskipun tidak diawasi.'
  },
  {
    id: 'ppkn-11',
    number: 11,
    question:
      'Norma kesopanan merupakan aturan tata krama yang bersumber dari adat istiadat atau kebiasaan pergaulan masyarakat setempat. Contoh perilaku yang sesuai dengan norma kesopanan dalam kehidupan sehari-hari adalah ....',
    options: [
      'membayar pajak bumi dan bangunan tepat waktu di kantor',
      'melaksanakan ibadah salat lima waktu berjamaah di masjid',
      'membungkukkan badan dan mengucap permisi melewati orang tua',
      'memakai helm berstandar SNI saat mengendarai sepeda motor'
    ],
    correctIndex: 2,
    explanation:
      'Mengucapkan permisi dan menjaga tata krama saat melewati orang yang lebih tua merupakan kepatuhan terhadap norma kesopanan.'
  },
  {
    id: 'ppkn-12',
    number: 12,
    question:
      'Di antara keempat macam norma dalam masyarakat, norma yang bersifat paling tegas, memaksa, serta memiliki sanksi nyata langsung berupa denda uang, kurungan, atau penjara bagi pelanggarnya adalah ....',
    options: [
      'norma kesopanan yang berasal dari adat daerah',
      'norma kesusilaan yang berasal dari hati nurani',
      'norma kebiasaan bermain bersama teman sebaya',
      'norma hukum yang ditetapkan oleh negara resmi'
    ],
    correctIndex: 3,
    explanation:
      'Norma hukum ditetapkan oleh negara, bersifat memaksa dan mengikat seluruh warga, dengan sanksi tegas seperti denda atau pidana.'
  },
  {
    id: 'ppkn-13',
    number: 13,
    question:
      'Setiap anak Indonesia memiliki hak dan kewajiban yang dilindungi oleh undang-undang maupun aturan keluarga dan sekolah. Pengertian dari "hak anak" yang paling tepat adalah ....',
    options: [
      'segala sesuatu yang semestinya diterima anak sejak lahir',
      'segala sesuatu yang wajib dikerjakan penuh tanggung jawab',
      'hukuman dari guru apabila siswa lupa mengerjakan PR',
      'larangan bermain bersama teman setelah pulang belajar'
    ],
    correctIndex: 0,
    explanation:
      'Hak anak adalah segala sesuatu yang semestinya dan mutlak diterima oleh anak (termasuk hak dasar sejak lahir seperti hidup, kasih sayang, dan perlindungan).'
  },
  {
    id: 'ppkn-14',
    number: 14,
    question:
      'Perhatikan tabel contoh hak dan kewajiban anak di lingkungan sekolah berikut:\n\n| No | Pernyataan di Sekolah | Jenis (Hak / Kewajiban) |\n| :--- | :--- | :--- |\n| 1 | Datang tepat waktu sebelum bel berbunyi | Kewajiban |\n| 2 | Melaksanakan tugas piket kebersihan kelas | Kewajiban |\n| 3 | Mendapat pengajaran ilmu, fasilitas, & nilai adil | ... |\n\nPernyataan nomor 3 merupakan contoh dari ....',
    options: [
      'kewajiban siswa kepada wali kelas',
      'hak anak di lingkungan sekolah',
      'pelanggaran tata tertib sekolah dasar',
      'sanksi bagi siswa yang terlambat'
    ],
    correctIndex: 1,
    explanation:
      'Mendapat pengajaran dari guru, memakai fasilitas sekolah, dan mendapat penilaian secara adil merupakan hak siswa di sekolah.'
  },
  {
    id: 'ppkn-15',
    number: 15,
    question:
      'Sedangkan yang termasuk contoh KEWAJIBAN anak di lingkungan rumah sebagai wujud bakti dan tanggung jawab kepada orang tua serta keluarga adalah ....',
    options: [
      'mendapatkan kasih sayang, makanan sehat, dan pakaian',
      'memperoleh perlindungan keamanan dari bahaya sekitar',
      'menghormati orang tua, bantu rumah, dan jaga nama baik',
      'mendapatkan waktu istirahat dan bermain setelah belajar'
    ],
    correctIndex: 2,
    explanation:
      'Menghormati orang tua, membantu pekerjaan rumah sesuai kemampuan, dan menjaga nama baik keluarga adalah kewajiban anak di rumah.'
  },
  {
    id: 'ppkn-16',
    number: 16,
    question:
      'Sebagai bagian dari warga masyarakat yang baik di lingkungan tempat tinggalnya, anak-anak juga memiliki hak dan kewajiban. Contoh KEWAJIBAN anak di lingkungan masyarakat sekitar rumah adalah ....',
    options: [
      'menikmati udara bersih serta taman bermain lingkungan',
      'mendapatkan rasa aman dari petugas keamanan kampung',
      'menggunakan jalan raya dan jembatan umum dengan nyaman',
      'menjaga ketertiban umum, hormati tetangga, dan kebersihan'
    ],
    correctIndex: 3,
    explanation:
      'Menjaga ketertiban, menghormati tetangga, dan turut menjaga kebersihan lingkungan merupakan kewajiban anak di masyarakat.'
  },
  {
    id: 'ppkn-17',
    number: 17,
    question:
      'Prinsip utama pelaksanaan hak dan kewajiban di rumah, sekolah, maupun masyarakat adalah kita tidak boleh menuntut hak secara berlebihan sambil melalaikan kewajiban dan hak orang lain, artinya ....',
    options: [
      'hak dan kewajiban dijalankan seimbang dan bertanggung jawab',
      'hak diminta sebanyak-banyaknya walau kewajiban ditinggalkan',
      'cukup menerima hak saja tanpa peduli kewajiban sesama',
      'kewajiban hanya bagi orang dewasa sedangkan anak terima hak'
    ],
    correctIndex: 0,
    explanation:
      'Hak serta kewajiban harus dijalankan secara seimbang dan penuh tanggung jawab agar tercipta ketertiban dan keadilan bersama.'
  },
  {
    id: 'ppkn-18',
    number: 18,
    question:
      'Pada Bab 4 Buku Pendidikan Pancasila Kelas VI, musyawarah diartikan sebagai pembahasan bersama untuk mencapai keputusan yang disepakati semua pihak (mufakat). Budaya musyawarah mufakat merupakan perwujudan langsung Pancasila sila ke- ....',
    options: [
      'sila pertama (Ketuhanan Yang Maha Esa)',
      'sila keempat (Kerakyatan dalam Permusyawaratan)',
      'sila kedua (Kemanusiaan yang Adil Beradab)',
      'sila ketiga (Persatuan Bangsa Indonesia)'
    ],
    correctIndex: 1,
    explanation:
      'Musyawarah untuk mencapai mufakat merupakan perwujudan langsung nilai Pancasila sila ke-4.'
  },
  {
    id: 'ppkn-19',
    number: 19,
    question:
      'Di bawah ini yang BUKAN merupakan ciri-ciri pelaksanaan musyawarah yang demokratis dan sesuai dengan nilai-nilai Pancasila adalah ....',
    options: [
      'dilakukan bersama mengutamakan kepentingan umum',
      'setiap peserta punya hak sama menyampaikan usulan',
      'memaksakan kehendak pribadi agar disetujui rapat',
      'keputusan akhir diambil sesuai kesepakatan mufakat'
    ],
    correctIndex: 2,
    explanation:
      'Memaksakan kehendak pribadi bertentangan dengan asas musyawarah demokratis yang menghargai pendapat setiap peserta.'
  },
  {
    id: 'ppkn-20',
    number: 20,
    question:
      'Dalam forum musyawarah kelas VI menentukan tema pentas seni, muncul berbagai usulan berbeda dari siswa. Sikap paling bijaksana ketika usulan kita tidak terpilih menjadi keputusan bersama musyawarah adalah ....',
    options: [
      'marah-marah lalu keluar meninggalkan ruang kelas',
      'menolak ikut melaksanakan hasil keputusan rapat kelas',
      'mengejek teman yang usulannya terpilih dalam rapat',
      'menerima keputusan lapang dada dan melaksanakannya'
    ],
    correctIndex: 3,
    explanation:
      'Hasil keputusan musyawarah yang sudah disepakati bersama harus diterima dengan lapang dada dan dilaksanakan penuh tanggung jawab.'
  },
  {
    id: 'ppkn-21',
    number: 21,
    question:
      'Pelaksanaan musyawarah mufakat dalam menyelesaikan masalah bersama memberikan banyak manfaat bagi kehidupan bermasyarakat. Salah satu manfaat utama bermusyawarah adalah ....',
    options: [
      'masalah terpecahkan adil dan diterima semua pihak',
      'memperpanjang pertengkaran karena mempertahankan ego',
      'menguntungkan kelompok besar dan merugikan kecil',
      'melatih siswa tidak mendengar pendapat yang berbeda'
    ],
    correctIndex: 0,
    explanation:
      'Musyawarah membantu memecahkan masalah secara adil, mempererat kebersamaan, dan menghasilkan keputusan yang diterima semua pihak.'
  },
  {
    id: 'ppkn-22',
    number: 22,
    question:
      'Perhatikan tabel urutan langkah-langkah pelaksanaan musyawarah di kelas berikut:\n\n| Tahap | Kegiatan Musyawarah |\n| :--- | :--- |\n| Tahap 1 | ... |\n| Tahap 2 | Peserta menyampaikan pendapat secara bergiliran santun |\n| Tahap 3 | Mendiskusikan kelebihan dan kekurangan usul untuk mufakat |\n\nKegiatan Tahap 1 paling awal sebelum peserta rapat menyampaikan pendapat adalah ....',
    options: [
      'langsung mencatat hasil akhir tanpa mendengarkan usul',
      'menentukan topik masalah dan pemimpin musyawarah',
      'membubarkan peserta sebelum tercapai kesepakatan',
      'menghitung suara terbanyak tanpa diskusi terbuka'
    ],
    correctIndex: 1,
    explanation:
      'Musyawarah diawali dengan menetapkan topik permasalahan yang dibahas dan menentukan pemimpin atau moderator rapat.'
  },
  {
    id: 'ppkn-23',
    number: 23,
    question:
      'Berdasarkan tabel pada nomor sebelumnya, setelah seluruh peserta musyawarah menyampaikan usulan secara bergiliran dengan sopan, langkah selanjutnya sebelum mengambil keputusan mufakat adalah ....',
    options: [
      'langsung menutup rapat tanpa menyimpulkan hasil',
      'menyalahkan peserta yang memberi usulan berbeda',
      'membahas kelebihan dan kekurangan tiap usul bersama',
      'menunda keputusan selamanya tanpa jalan keluar'
    ],
    correctIndex: 2,
    explanation:
      'Setiap usulan yang masuk dibahas bersama kelebihan dan kekurangannya guna menemukan titik temu mufakat.'
  },
  {
    id: 'ppkn-24',
    number: 24,
    question:
      'Apabila dalam suatu musyawarah sudah dilakukan diskusi mendalam namun belum juga tercapai kata mufakat karena perbedaan pendapat sangat tajam dan waktu mendesak, cara pengambilan keputusan terakhir yang sah menurut demokrasi Pancasila adalah ....',
    options: [
      'keputusan sepihak dari orang yang bersuara keras',
      'pembatalan seluruh kegiatan kelas tanpa jalan keluar',
      'undian lempar koin tanpa persetujuan peserta rapat',
      'pemungutan suara terbanyak (voting) disepakati bersama'
    ],
    correctIndex: 3,
    explanation:
      'Apabila mufakat belum tercapai setelah diskusi mendalam, keputusan dapat diambil melalui pemungutan suara terbanyak (voting) atas persetujuan peserta.'
  },
  {
    id: 'ppkn-25',
    number: 25,
    question:
      'Contoh kegiatan musyawarah mufakat yang paling tepat diterapkan oleh siswa kelas enam di lingkungan sekolah dasar adalah ....',
    options: [
      'musyawarah menyusun jadwal piket dan rencana pentas seni',
      'musyawarah menentukan jawaban soal ulangan saat ujian',
      'musyawarah merencanakan cara membolos bersama teman',
      'musyawarah memilih teman yang dijauhi saat istirahat'
    ],
    correctIndex: 0,
    explanation:
      'Menyusun jadwal piket kelas dan merencanakan kegiatan kelas merupakan contoh penerapan musyawarah yang baik di sekolah.'
  },
  {
    id: 'ppkn-26',
    number: 26,
    question:
      'Di lingkungan keluarga di rumah, orang tua dan anak-anak juga membiasakan musyawarah dalam menyelesaikan persoalan keluarga. Contoh penerapan musyawarah di lingkungan rumah adalah ....',
    options: [
      'anak memaksa beli ponsel mahal dengan menangis keras',
      'berdiskusi menentukan tujuan liburan dan tugas rumah',
      'kakak menentukan acara televisi sendiri tanpa bertanya',
      'ayah melarang anggota keluarga memberi saran malam itu'
    ],
    correctIndex: 1,
    explanation:
      'Berdiskusi bersama menentukan tujuan liburan serta pembagian tugas rumah adalah contoh musyawarah harmonis di keluarga.'
  },
  {
    id: 'ppkn-27',
    number: 27,
    question:
      'Nilai-nilai luhur yang terkandung dan dilatih dalam kegiatan bermusyawarah mufakat di sekolah maupun masyarakat antara lain nilai demokrasi, kebersamaan, keadilan, tanggung jawab, kejujuran, serta sikap ....',
    options: [
      'mengutamakan keuntungan pribadi di atas kepentingan umum',
      'meremehkan usulan teman yang kurang lancar berbicara',
      'menghormati perbedaan pendapat antarpeserta rapat',
      'memutus pembicaraan teman yang sedang berpendapat'
    ],
    correctIndex: 2,
    explanation:
      'Musyawarah melatih sikap demokratis, kebersamaan, keadilan, tanggung jawab, kejujuran, dan menghargai pendapat berbeda.'
  },
  {
    id: 'ppkn-28',
    number: 28,
    question:
      'Ketika seorang teman sedang menyampaikan pendapatnya dalam forum diskusi kelas, etika dan sopan santun bermusyawarah yang wajib ditunjukkan oleh peserta rapat lain adalah ....',
    options: [
      'langsung memotong kalimatnya dengan suara keras',
      'menertawakan isi pendapat teman bersama teman bangku',
      'bermain sendiri tanpa memperhatikan jalannya diskusi',
      'mendengarkan tenang lalu angkat tangan jika menanggapi'
    ],
    correctIndex: 3,
    explanation:
      'Etika bermusyawarah saat teman berbicara adalah menyimak dengan tenang hingga selesai lalu mengangkat tangan saat hendak menanggapi.'
  },
  {
    id: 'ppkn-29',
    number: 29,
    question:
      'Warga masyarakat yang mematuhi norma hukum (seperti tertib lalu lintas dan tidak membuang sampah di sungai) sejatinya sedang melaksanakan kewajibannya sebagai warga negara sekaligus mengamalkan Pancasila, sehingga seluruh warga memperoleh hak berupa ....',
    options: [
      'lingkungan hidup bersih, aman, tertib, dan damai',
      'kebebasan melanggar rambu jalan tanpa kena tilang',
      'hak membuang limbah rumah tangga ke selokan umum',
      'kekebalan hukum bila merugikan keselamatan pengguna'
    ],
    correctIndex: 0,
    explanation:
      'Pelaksanaan kewajiban dan kepatuhan norma oleh seluruh warga akan mewujudkan hak bersama berupa lingkungan aman, bersih, tertib, dan damai.'
  },
  {
    id: 'ppkn-30',
    number: 30,
    question:
      'Tujuan utama mempelajari Pendidikan Pancasila di kelas VI SD adalah membentuk warga negara muda berkarakter Profil Pelajar Pancasila yang memahami kesatuan nilai Pancasila, patuh norma, seimbang menjalankan hak-kewajiban, serta ....',
    options: [
      'mementingkan suku daerahnya di atas persatuan bangsa',
      'mengutamakan musyawarah mufakat setiap keputusan bersama',
      'menuntut hak pribadi tanpa mau melaksanakan kewajiban',
      'menyelesaikan perbedaan pendapat dengan pertengkaran'
    ],
    correctIndex: 1,
    explanation:
      'Pelajar Pancasila senantiasa mengutamakan musyawarah mufakat dalam mengambil keputusan bersama serta menjunjung persatuan dan norma.'
  }
];
