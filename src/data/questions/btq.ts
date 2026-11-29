import type { ExamQuestion } from '../questions';

export const BTQ_QUESTIONS: ExamQuestion[] = [
  {
    id: 'btq-1',
    number: 1,
    question:
      'Dalam ilmu tajwid, hukum bacaan Mad dibagi menjadi dua bagian besar yaitu Mad Thabi\'i (Mad Asli) dan Mad Far\'i (Mad Cabang). Apabila huruf mad (Alif setelah fathah, Wau sukun setelah dhammah, atau Ya sukun setelah kasrah) tidak bertemu huruf hamzah, sukun, maupun tasydid seperti pada lafaz "قَالَ" dan "يَقُوْلُ", hukum bacaannya adalah ....',
    options: [
      "Mad Thabi'i dengan panjang bacaan dua harakat",
      'Mad Wajib Muttasil dengan panjang bacaan lima harakat',
      'Mad Lazim Mutsaqqal Kilmi dengan panjang enam harakat',
      "Mad 'Arid Lissukun dengan panjang bacaan enam harakat"
    ],
    correctIndex: 0,
    explanation:
      "قَالَ dan يَقُوْلُ mengandung Mad Thabi'i (Mad Asli) dengan panjang bacaan 2 harakat (1 alif)."
  },
  {
    id: 'btq-2',
    number: 2,
    question:
      'Perhatikan lafaz-lafaz Al-Qur\'an berikut: "جَاءَ" (jaa\'a), "السَّمَاءُ" (as-samaa\'u), dan "الشِّتَاءِ" (asy-syitaa\'i). Pada ketiga lafaz tersebut terdapat Mad Thabi\'i yang bertemu dengan huruf Hamzah (ء) dalam satu kata bersambung, sehingga wajib dibaca panjang empat sampai lima harakat. Hukum bacaan ini disebut ....',
    options: [
      'Mad Wajib Muttasil',
      'Mad Jaiz Munfasil',
      'Mad Badal asli',
      'Mad Silah Qasirah'
    ],
    correctIndex: 0,
    explanation:
      "Mad Thabi'i bertemu Hamzah dalam satu kata (جَاءَ، السَّمَاءُ، الشِّتَاءِ) adalah Mad Wajib Muttasil (4–5 harakat)."
  },
  {
    id: 'btq-3',
    number: 3,
    question:
      'Sedangkan apabila Mad Thabi\'i bertemu dengan huruf Hamzah (أ atau إ) yang terpisah di lain kata seperti pada lafaz "إِنَّا أَنْزَلْنٰهُ" dan "كَلَّا إِنَّهَا", hukum bacaannya dinamakan ....',
    options: [
      'Mad Jaiz Munfasil (mad bertemu hamzah di lain kata)',
      'Mad Wajib Muttasil (mad bertemu hamzah dalam satu kata)',
      'Mad Lazim Mukhaffaf Kilmi (mad bertemu sukun asli)',
      'Mad Tamkin (pertemuan dua huruf ya dalam satu kata)'
    ],
    correctIndex: 0,
    explanation:
      "Mad Thabi'i bertemu Hamzah di lain kata (إِنَّا أَنْزَلْنٰهُ) adalah Mad Jaiz Munfasil."
  },
  {
    id: 'btq-4',
    number: 4,
    question:
      'Pada Surah Al-Fatihah ayat ketujuh terdapat lafaz "وَلَا الضَّالِّيْنَ" (waladh-dhaalliin) dan pada Surah Al-Haqqah terdapat lafaz "الْحَاقَّةُ" (al-haaqqah). Kedua lafaz tersebut mengandung Mad Thabi\'i yang bertemu huruf bertanda tasydid (ـّ) dalam satu kata dan wajib dibaca panjang enam harakat, yang disebut ....',
    options: [
      'Mad Lazim Mutsaqqal Kilmi',
      'Mad Lazim Mukhaffaf Kilmi',
      'Mad Lazim Mukhaffaf Harfi',
      'Mad Silah Tawilah'
    ],
    correctIndex: 0,
    explanation:
      "Mad Thabi'i bertemu huruf bertasydid dalam satu kata (الضَّالِّيْنَ، الْحَاقَّةُ) adalah Mad Lazim Mutsaqqal Kilmi (6 harakat)."
  },
  {
    id: 'btq-5',
    number: 5,
    question:
      'Hukum bacaan Mad Lazim Mukhaffaf Kilmi terjadi apabila Mad Thabi\'i bertemu huruf bertanda sukun asli tanpa tasydid dalam satu kata dengan panjang bacaan enam harakat. Di dalam seluruh mushaf Al-Qur\'an, hukum bacaan ini hanya terdapat pada satu kata saja (Surah Yunus ayat 51 dan 91), yaitu pada lafaz ....',
    options: [
      'آلْآنَ (aal-aana)',
      'الۤمّۤ (Alif Laam Miim)',
      'طٰهٰ (Thaa Haa)',
      'حُيِّيْتُمْ (huyyiitum)'
    ],
    correctIndex: 0,
    explanation:
      "Mad Lazim Mukhaffaf Kilmi hanya ada pada satu kata dalam Al-Qur'an, yaitu آلْآنَ (aal-aana) pada QS Yunus ayat 51 dan 91."
  },
  {
    id: 'btq-6',
    number: 6,
    question:
      'Pada awal beberapa surah dalam Al-Qur\'an terdapat huruf-huruf pembuka surah (fawatihus suwar) dari kelompok "نَقَصَ عَسَلُكُمْ" seperti huruf Lam pada lafaz "الۤمّۤ" dan Sin pada "طٰسۤمّۤ" yang dieja tiga huruf serta diidghamkan sehingga dibaca panjang enam harakat. Hukum bacaan tersebut adalah ....',
    options: [
      "Mad Lazim Mutsaqqal Harfi (Harfi Musyba')",
      'Mad Lazim Mukhaffaf Harfi dua harakat',
      "Mad 'Iwad pada akhir kalimat waqaf",
      'Mad Layyin pada huruf wau sukun'
    ],
    correctIndex: 0,
    explanation:
      "Huruf fawatihus suwar kelompok نَقَصَ عَسَلُكُمْ yang dieja 3 huruf dan diidghamkan (seperti Lam pada الۤمّۤ dan Sin pada طٰسۤمّۤ) disebut Mad Lazim Mutsaqqal Harfi (panjang 6 harakat)."
  },
  {
    id: 'btq-7',
    number: 7,
    question:
      'Sedangkan huruf-huruf pembuka surah (fawatihus suwar) yang tergabung dalam kalimat "حَيٌّ طَهُرَ" (ح، ي، ط، هـ، ر) seperti pada lafaz "طٰهٰ" (Thaa Haa) dan huruf Ya pada "يٰسۤ" dieja dua huruf dan dibaca panjang dua harakat karena merupakan hukum bacaan ....',
    options: [
      "Mad Lazim Mukhaffaf Harfi (Mad Thabi'i Harfi)",
      'Mad Lazim Mutsaqqal Kilmi',
      'Mad Wajib Muttasil',
      'Mad Farqi istifham'
    ],
    correctIndex: 0,
    explanation:
      'Huruf pembuka surah ح، ي، ط، هـ، ر (حَيٌّ طَهُرَ) yang dieja 2 huruf seperti طٰهٰ disebut Mad Lazim Mukhaffaf Harfi / Thabi\'i Harfi dengan panjang 2 harakat.'
  },
  {
    id: 'btq-8',
    number: 8,
    question:
      'Ketika pembaca Al-Qur\'an berhenti (waqaf) pada akhir ayat yang berbunyi "إِلٰهِ النَّاسِ" atau "رَبِّ الْعَالَمِيْنَ", terjadi pertemuan antara Mad Thabi\'i dengan huruf hidup yang disukunkan karena waqaf sehingga boleh dibaca panjang 2, 4, atau 6 harakat. Hukum bacaan tersebut disebut ....',
    options: ["Mad 'Arid Lissukun", 'Mad Layyin', 'Mad Badal', "Mad 'Iwad"],
    correctIndex: 0,
    explanation:
      "Mad Thabi'i diikuti huruf hidup yang disukunkan karena waqaf (النَّاسِ، الْعَالَمِيْنَ) adalah Mad 'Arid Lissukun (2, 4, atau 6 harakat)."
  },
  {
    id: 'btq-9',
    number: 9,
    question:
      'Perhatikan lafaz-lafaz berikut ketika dibaca berhenti (waqaf): "مِنْ خَوْفٍ" (min khauf), "قُرَيْشٍ" (quraisy), dan "الصَّيْفِ" (ash-shaif). Pada ketiga kata tersebut terdapat huruf Wau sukun (وْ) atau Ya sukun (يْ) yang didahului harakat fathah lalu diikuti huruf hidup yang diwaqafkan. Hukum bacaan ini dinamakan ....',
    options: [
      'Mad Layyin (Mad Lin)',
      "Mad Thabi'i (Mad Asli)",
      'Mad Silah Qasirah',
      'Mad Tamkin'
    ],
    correctIndex: 0,
    explanation:
      'Wau sukun atau Ya sukun didahului fathah lalu diikuti huruf hidup yang diwaqafkan (خَوْفٍ، قُرَيْشٍ، الصَّيْفِ) adalah Mad Layyin (2, 4, atau 6 harakat).'
  },
  {
    id: 'btq-10',
    number: 10,
    question:
      'Pada kata "اٰمَنُوْا" (aamanuu), "اُوْتُوْا" (uutuu), dan "إِيْمَانًا" (iimaanan), terdapat huruf Hamzah yang bertemu dengan huruf mad dalam satu kata (asalnya dua huruf hamzah berurutan lalu hamzah kedua diganti huruf mad) dan dibaca panjang dua harakat. Hukum bacaan tersebut disebut ....',
    options: ['Mad Badal', "Mad 'Iwad", 'Mad Farqi', 'Mad Silah'],
    correctIndex: 0,
    explanation:
      'Hamzah yang diikuti huruf mad sebagai pengganti hamzah sukun kedua (اٰمَنُوْا، اُوْتُوْا، إِيْمَانًا) adalah Mad Badal dengan panjang 2 harakat.'
  },
  {
    id: 'btq-11',
    number: 11,
    question:
      'Ketika berhenti (waqaf) pada akhir ayat yang berharakat fathatain (ـً) selain huruf ta\' marbuthah seperti pada lafaz "عَلِيْمًا حَكِيْمًا" (dibaca hakiimaa) dan "اَفْوَاجًا" (dibaca afwaajaa), harakat tanwin fathah diganti menjadi bacaan fathah panjang dua harakat yang disebut ....',
    options: ["Mad 'Iwad", 'Mad Badal', 'Mad Layyin', 'Mad Tamkin'],
    correctIndex: 0,
    explanation:
      "Harakat fathatain di akhir kata yang dibaca waqaf selain ta' marbuthah (حَكِيْمًا -> حَكِيْمَا) adalah Mad 'Iwad dengan panjang 2 harakat."
  },
  {
    id: 'btq-12',
    number: 12,
    question:
      'Perhatikan lafaz "لَهٗ مَا" (lahuu maa) dan "إِنَّهٗ كَانَ" (innahuu kaana). Pada lafaz tersebut terdapat huruf Ha\' dhamir (ـهٗ kata ganti orang ketiga laki-laki) yang diapit oleh dua huruf berharakat hidup dan tidak bertemu dengan huruf hamzah sehingga dibaca panjang dua harakat. Hukum bacaan ini disebut ....',
    options: [
      'Mad Silah Qasirah',
      'Mad Silah Tawilah',
      'Mad Wajib Muttasil',
      'Mad Jaiz Munfasil'
    ],
    correctIndex: 0,
    explanation:
      "Ha' dhamir yang diapit dua huruf hidup dan tidak bertemu hamzah (لَهٗ مَا، إِنَّهٗ كَانَ) dibaca Mad Silah Qasirah sepanjang 2 harakat."
  },
  {
    id: 'btq-13',
    number: 13,
    question:
      'Apabila huruf Ha\' dhamir (ـهٗ / ـهٖ) diapit oleh dua huruf berharakat hidup dan bertemu dengan huruf Hamzah (أ atau إ) pada kata berikutnya seperti pada lafaz "بِهٖ أَحَدٌ" dan "مَالَهٗ أَخْلَدَهٗ", maka panjang bacaannya menjadi empat sampai lima harakat dan disebut ....',
    options: [
      'Mad Silah Tawilah',
      'Mad Silah Qasirah',
      "Mad 'Arid Lissukun",
      'Mad Lazim Harfi'
    ],
    correctIndex: 0,
    explanation:
      "Ha' dhamir diapit dua huruf hidup dan bertemu huruf hamzah pada kata berikutnya (بِهٖ أَحَدٌ) adalah Mad Silah Tawilah (4–5 harakat)."
  },
  {
    id: 'btq-14',
    number: 14,
    question:
      'Pada lafaz "حُيِّيْتُمْ" (huyyiitum) dan "النَّبِيِّيْنَ" (an-nabiyyiina) terjadi pertemuan dua huruf Ya dalam satu kata, di mana huruf Ya pertama berharakat kasrah dan bertasydid (يِّ) sedangkan huruf Ya kedua bertanda sukun (يْ). Hukum bacaan yang menekan huruf Ya bertasydid lalu memanjangkannya dua harakat disebut ....',
    options: ['Mad Tamkin', 'Mad Farqi', 'Mad Layyin', "Mad 'Iwad"],
    correctIndex: 0,
    explanation:
      'Pertemuan dua huruf Ya dengan Ya pertama kasrah bertasydid dan Ya kedua sukun (حُيِّيْتُمْ، النَّبِيِّيْنَ) adalah Mad Tamkin (2 harakat).'
  },
  {
    id: 'btq-15',
    number: 15,
    question:
      'Hukum bacaan Mad Farqi terjadi apabila hamzah tanya (istifham) bertemu huruf bertasydid alif-lam untuk membedakan kalimat tanya dan kalimat berita, seperti lafaz "قُلْ آلذَّكَرَيْنِ" (6 harakat). Dalam seluruh mushaf Al-Qur\'an, bacaan Mad Farqi terdapat pada ....',
    options: [
      "empat tempat di dalam Al-Qur'an",
      "dua puluh tempat di dalam Al-Qur'an",
      'satu tempat saja pada Surah Yunus',
      'seluruh awal surah Makkiyah'
    ],
    correctIndex: 0,
    explanation:
      "Hukum bacaan Mad Farqi hanya terdapat pada 4 tempat di dalam Al-Qur'an, yaitu pada QS Al-An'am ayat 143 dan 144, QS Yunus ayat 59, serta QS An-Naml ayat 59."
  },
  {
    id: 'btq-16',
    number: 16,
    question:
      'Pada kajian ayat pilihan BTQ kelas enam, siswa mempelajari Surah Al-Qadr dan Surah Al-\'Alaq. Surah Al-Qadr merupakan surah ke-97 dalam Al-Qur\'an yang terdiri atas lima ayat dan tergolong surah Makkiyah. Arti dari nama Surah "Al-Qadr" adalah ....',
    options: [
      'Kemuliaan (malam Lailatul Qadar)',
      'Segumpal darah yang melekat',
      'Waktu subuh yang terang benderang',
      'Hari pembalasan amal manusia'
    ],
    correctIndex: 0,
    explanation:
      'Surah Al-Qadr adalah surah ke-97 (5 ayat, Makkiyah) yang berarti Kemuliaan.'
  },
  {
    id: 'btq-17',
    number: 17,
    question:
      'Surah Al-Qadr menerangkan keagungan malam Lailatul Qadar sebagai malam diturunkannya Al-Qur\'an. Berdasarkan ayat ketiga Surah Al-Qadr, kemuliaan beribadah pada malam Lailatul Qadar nilainya ....',
    options: [
      'lebih baik daripada seribu bulan',
      'sama dengan beribadah satu tahun',
      'lebih baik daripada seratus hari',
      'setara dengan sepuluh bulan penuh'
    ],
    correctIndex: 0,
    explanation:
      'Ayat ke-3 Surah Al-Qadr ("Lailatul-qadri khairum min alfi syahr") menegaskan bahwa malam kemuliaan itu lebih baik daripada seribu bulan.'
  },
  {
    id: 'btq-18',
    number: 18,
    question:
      'Perhatikan bunyi ayat pertama Surah Al-Qadr berikut: "إِنَّا أَنْزَلْنٰهُ فِيْ لَيْلَةِ الْقَدْرِ". Pada potongan lafaz "إِنَّا أَنْزَلْنٰهُ" terdapat hukum bacaan mad karena huruf mad bertemu huruf hamzah pada kata berikutnya, yaitu hukum bacaan ....',
    options: [
      'Mad Jaiz Munfasil',
      'Mad Wajib Muttasil',
      'Mad Lazim Mutsaqqal Kilmi',
      'Mad Silah Tawilah'
    ],
    correctIndex: 0,
    explanation:
      "Pada إِنَّا أَنْزَلْنٰهُ terdapat Mad Jaiz Munfasil (Mad Thabi'i pada إِنَّا bertemu Hamzah pada kata berikutnya أَنْزَلْنٰهُ)."
  },
  {
    id: 'btq-19',
    number: 19,
    question:
      'Perhatikan ayat keempat Surah Al-Qadr berikut: "تَنَزَّلُ الْمَلٰئِكَةُ وَالرُّوْحُ فِيْهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ". Di dalam ayat keempat tersebut terdapat kata "الْمَلٰئِكَةُ" (al-malaa\'ikatu) yang mengandung hukum bacaan ....',
    options: [
      'Mad Wajib Muttasil (mad bertemu hamzah dalam satu kata)',
      'Mad Jaiz Munfasil (mad bertemu hamzah di lain kata)',
      'Mad Badal (hamzah bertemu huruf mad dua harakat)',
      'Mad Layyin (wau sukun didahului harakat fathah)'
    ],
    correctIndex: 0,
    explanation:
      'Pada kata الْمَلٰئِكَةُ terdapat Mad Wajib Muttasil karena huruf mad bertemu huruf hamzah dalam satu kata yang sama.'
  },
  {
    id: 'btq-20',
    number: 20,
    question:
      'Dalam ayat keempat Surah Al-Qadr disebutkan lafaz "وَالرُّوْحُ" (war-ruuhu) yang turun ke bumi bersama para malaikat pada malam Lailatul Qadar dengan izin Allah Swt. untuk mengatur segala urusan. Makhluk mulia yang dimaksud dengan istilah "Ar-Ruh" pada ayat tersebut adalah ....',
    options: [
      'Malaikat Jibril a.s. pemimpin para malaikat',
      'Malaikat Mikail a.s. pembagi rezeki dan hujan',
      'Malaikat Israfil a.s. peniup sangkakala kiamat',
      'Malaikat Ridwan a.s. penjaga pintu surga'
    ],
    correctIndex: 0,
    explanation:
      'Menurut tafsir para ulama, istilah "Ar-Ruh" pada ayat ke-4 Surah Al-Qadr merujuk kepada Malaikat Jibril a.s.'
  },
  {
    id: 'btq-21',
    number: 21,
    question:
      'Perhatikan ayat kelima yang menjadi penutup Surah Al-Qadr berikut: "سَلٰمٌ هِيَ حَتّٰى مَطْلَعِ الْفَجْرِ". Terjemahan yang paling tepat untuk ayat kelima Surah Al-Qadr tersebut adalah ....',
    options: [
      'Sejahteralah (malam itu) sampai terbit fajar',
      'Malam kemuliaan itu lebih baik dari seribu bulan',
      'Sesungguhnya Kami menurunkannya pada malam kemuliaan',
      'Dan tahukah kamu apakah malam kemuliaan itu?'
    ],
    correctIndex: 0,
    explanation:
      'Arti ayat ke-5 Surah Al-Qadr ("Salaamun hiya hattaa mathla\'il-fajr") adalah "Sejahteralah (malam itu) sampai terbit fajar."'
  },
  {
    id: 'btq-22',
    number: 22,
    question:
      'Surah Al-\'Alaq merupakan surah ke-96 dalam Al-Qur\'an yang terdiri atas sembilan belas ayat dan tergolong surah Makkiyah. Secara bahasa Arab, nama Surah "Al-\'Alaq" memiliki arti ....',
    options: [
      'segumpal darah',
      'waktu duha pagi',
      'guncangan dahsyat',
      'negeri yang aman'
    ],
    correctIndex: 0,
    explanation:
      "Surah Al-'Alaq adalah surah ke-96 (19 ayat) yang artinya segumpal darah."
  },
  {
    id: 'btq-23',
    number: 23,
    question:
      'Lima ayat pertama dari Surah Al-\'Alaq (ayat 1 sampai ayat 5) memiliki kedudukan sangat istimewa dalam sejarah Islam karena merupakan ....',
    options: [
      'wahyu pertama kali turun kepada Nabi Muhammad saw. di Gua Hira',
      "wahyu terakhir yang turun ketika Nabi melaksanakan Haji Wada'",
      'ayat yang memerintahkan umat Islam melaksanakan ibadah puasa',
      "ayat yang menjelaskan tentang kisah perjalanan Isra' dan Mi'raj"
    ],
    correctIndex: 0,
    explanation:
      "Surah Al-'Alaq ayat 1–5 merupakan wahyu pertama yang diturunkan Allah Swt. melalui Malaikat Jibril kepada Nabi Muhammad saw. di Gua Hira."
  },
  {
    id: 'btq-24',
    number: 24,
    question:
      'Kata pertama yang turun dalam wahyu pertama Surah Al-\'Alaq ayat 1 adalah "اِقْرَأْ" (Iqra\') yang artinya "Bacalah!". Perintah pertama kali dalam Al-Qur\'an ini mengajarkan kepada seluruh umat Islam tentang pentingnya ....',
    options: [
      'membaca, menuntut ilmu pengetahuan, dan belajar sepanjang hayat',
      'mengumpulkan harta benda sebanyak-banyaknya untuk kemewahan',
      'menyombongkan kepandaian di hadapan orang yang belum bisa membaca',
      'meninggalkan urusan dunia dan hanya berdiam diri di dalam gua'
    ],
    correctIndex: 0,
    explanation:
      'Perintah pertama "Iqra\'" (Bacalah!) menekankan pentingnya budaya membaca, belajar, dan menuntut ilmu pengetahuan.'
  },
  {
    id: 'btq-25',
    number: 25,
    question:
      'Perhatikan bunyi ayat keempat Surah Al-\'Alaq berikut: "الَّذِيْ عَلَّمَ بِالْقَلَمِ" (Alladzii \'allama bil-qalam). Ayat keempat tersebut menjelaskan bahwa Allah Swt. mengajarkan ilmu pengetahuan kepada manusia dengan perantaraan ....',
    options: [
      'kalam atau pena (alat tulis-menulis)',
      'pedang dan tombak untuk berperang',
      'harta emas dan perak yang berlimpah',
      'kendaraan cepat melintasi gurun pasir'
    ],
    correctIndex: 0,
    explanation:
      '"Alladzii \'allama bil-qalam" berarti Yang mengajar (manusia) dengan perantaraan kalam atau pena.'
  },
  {
    id: 'btq-26',
    number: 26,
    question:
      'Lanjutan bunyi ayat kelima Surah Al-\'Alaq setelah ayat keempat "الَّذِيْ عَلَّمَ بِالْقَلَمِ" adalah ....',
    options: [
      'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
      'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
      'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
      'كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغٰى'
    ],
    correctIndex: 0,
    explanation:
      "Ayat ke-5 Surah Al-'Alaq berbunyi عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ (Dia mengajarkan manusia apa yang tidak diketahuinya)."
  },
  {
    id: 'btq-27',
    number: 27,
    question:
      'Di antara lima ayat pertama Surah Al-\'Alaq, ayat yang di dalamnya TIDAK terdapat satu pun hukum bacaan mad (bacaan panjang) adalah ayat ketiga, yang berbunyi ....',
    options: [
      'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
      'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ',
      'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
      'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ'
    ],
    correctIndex: 0,
    explanation:
      'Pada ayat ke-3 اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ seluruh huruf mad tidak ada, sehingga tidak terdapat hukum bacaan mad sama sekali.'
  },
  {
    id: 'btq-28',
    number: 28,
    question:
      'Dalam bagian kedua Surah Al-\'Alaq (ayat 6 sampai ayat 19), Allah Swt. mengecam perilaku manusia yang melampaui batas apabila melihat dirinya serba cukup, sebagaimana tokoh penentang dakwah bernama Abu Jahal yang menghalangi Nabi Muhammad saw. melaksanakan ....',
    options: [
      "ibadah salat di sisi Ka'bah Masjidil Haram",
      'perdagangan barang ke negeri Syam',
      'perjalanan hijrah menuju Kota Madinah',
      'penyembelihan hewan kurban di Mina'
    ],
    correctIndex: 0,
    explanation:
      "Abu Jahal melarang dan menghalangi Nabi Muhammad saw. yang sedang melaksanakan salat di sisi Ka'bah."
  },
  {
    id: 'btq-29',
    number: 29,
    question:
      'Perhatikan ayat terakhir (ayat ke-19) sebagai penutup Surah Al-\'Alaq berikut: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ". Perintah Allah Swt. kepada orang-orang beriman di akhir Surah Al-\'Alaq tersebut adalah jangan menaati orang yang melarang beribadah, melainkan hendaklah ....',
    options: [
      'bersujud dan mendekatkan diri kepada Allah Swt.',
      'membalas perbuatan jahat dengan kekerasan fisik',
      'meninggalkan salat agar tidak diganggu orang lain',
      'menyerah dan mengikuti kemauan kaum penentang'
    ],
    correctIndex: 0,
    explanation:
      'Akhir ayat ke-19 ("wasjud waqtarib") memerintahkan orang beriman untuk bersujud dan mendekatkan diri kepada Allah Swt.'
  },
  {
    id: 'btq-30',
    number: 30,
    question:
      'Dalam hukum bacaan tajwid pada lafaz "لَيَطْغٰى" (Surah Al-\'Alaq ayat 6) dan "يَتَوَلّٰى" (Surah Al-\'Alaq ayat 13), terdapat tanda fathah berdiri di atas huruf terakhir yang dibaca panjang dua harakat sehingga termasuk hukum bacaan ....',
    options: [
      "Mad Thabi'i (Mad Asli)",
      'Mad Wajib Muttasil',
      'Mad Lazim Mutsaqqal Kilmi',
      "Mad 'Arid Lissukun"
    ],
    correctIndex: 0,
    explanation:
      "Tanda fathah berdiri pada akhir lafaz لَيَطْغٰى dan يَتَوَلّٰى dibaca panjang 2 harakat sebagai hukum Mad Thabi'i."
  }
];
