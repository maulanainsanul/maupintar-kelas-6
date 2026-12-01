import type { ExamQuestion } from '../questions';

export const BTQ_QUESTIONS: ExamQuestion[] = [
  {
    id: 'btq-1',
    number: 1,
    question:
      'Dalam ilmu tajwid, hukum bacaan Mad dibagi menjadi dua bagian besar yaitu Mad Thabi\'i (Mad Asli) dan Mad Far\'i (Mad Cabang). Apabila huruf mad (Alif setelah fathah, Wau sukun setelah dhammah, atau Ya sukun setelah kasrah) tidak bertemu hamzah, sukun, maupun tasydid seperti pada lafaz "قَالَ" dan "يَقُوْلُ", hukum bacaannya adalah ....',
    options: [
      "Mad Thabi'i dengan panjang bacaan dua harakat",
      'Mad Wajib Muttasil dengan panjang lima harakat',
      'Mad Lazim Mutsaqqal Kilmi enam harakat',
      "Mad 'Arid Lissukun dengan panjang enam harakat"
    ],
    correctIndex: 0,
    explanation:
      "قَالَ dan يَقُوْلُ mengandung Mad Thabi'i (Mad Asli) dengan panjang bacaan 2 harakat (1 alif)."
  },
  {
    id: 'btq-2',
    number: 2,
    question:
      'Perhatikan lafaz-lafaz Al-Qur\'an berikut: "جَاءَ" (jaa\'a), "السَّمَاءُ" (as-samaa\'u), dan "الشِّتَاءِ" (asy-syitaa\'i). Pada ketiga lafaz tersebut terdapat Mad Thabi\'i yang bertemu dengan huruf Hamzah (ء) dalam satu kata bersambung sehingga dibaca panjang empat sampai lima harakat. Hukum bacaan ini disebut ....',
    options: [
      'Mad Jaiz Munfasil',
      'Mad Wajib Muttasil',
      'Mad Badal asli',
      'Mad Silah Qasirah'
    ],
    correctIndex: 1,
    explanation:
      "Mad Thabi'i bertemu Hamzah dalam satu kata (جَاءَ، السَّمَاءُ، الشِّتَاءِ) adalah Mad Wajib Muttasil (4–5 harakat)."
  },
  {
    id: 'btq-3',
    number: 3,
    question:
      'Perhatikan tabel perbandingan dua hukum Mad Far\'i yang bertemu huruf Hamzah berikut:\n\n| Nama Hukum Mad | Posisi Hamzah | Contoh Lafaz Al-Qur\'an |\n| :--- | :--- | :--- |\n| Mad Wajib Muttasil | Dalam satu kata bersambung | جَاءَ ، السَّمَاءُ |\n| ... | Terpisah di lain kata | إِنَّا أَنْزَلْنٰهُ ، كَلَّا إِنَّهَا |\n\nNama hukum bacaan mad pada baris kedua tabel yang terjadi apabila Mad Thabi\'i bertemu huruf Hamzah di lain kata adalah ....',
    options: [
      'Mad Wajib Muttasil (mad bertemu hamzah satu kata)',
      'Mad Lazim Mukhaffaf Kilmi (mad bertemu sukun)',
      'Mad Jaiz Munfasil (mad bertemu hamzah lain kata)',
      'Mad Tamkin (pertemuan dua ya dalam satu kata)'
    ],
    correctIndex: 2,
    explanation:
      "Mad Thabi'i bertemu Hamzah di lain kata (إِنَّا أَنْزَلْنٰهُ) adalah Mad Jaiz Munfasil."
  },
  {
    id: 'btq-4',
    number: 4,
    question:
      'Pada Surah Al-Fatihah ayat ketujuh terdapat lafaz "وَلَا الضَّالِّيْنَ" (waladh-dhaalliin) dan pada Surah Al-Haqqah terdapat lafaz "الْحَاقَّةُ" (al-haaqqah). Kedua lafaz tersebut mengandung Mad Thabi\'i yang bertemu huruf bertanda tasydid (ـّ) dalam satu kata dan wajib dibaca panjang enam harakat, yang disebut ....',
    options: [
      'Mad Lazim Mukhaffaf Kilmi',
      'Mad Lazim Mukhaffaf Harfi',
      'Mad Silah Tawilah',
      'Mad Lazim Mutsaqqal Kilmi'
    ],
    correctIndex: 3,
    explanation:
      "Mad Thabi'i bertemu huruf bertasydid dalam satu kata (الضَّالِّيْنَ، الْحَاقَّةُ) adalah Mad Lazim Mutsaqqal Kilmi (6 harakat)."
  },
  {
    id: 'btq-5',
    number: 5,
    question:
      'Hukum bacaan Mad Lazim Mukhaffaf Kilmi terjadi apabila Mad Thabi\'i bertemu huruf bertanda sukun asli tanpa tasydid dalam satu kata dengan panjang enam harakat. Di dalam seluruh mushaf Al-Qur\'an, hukum bacaan ini hanya terdapat pada satu kata saja (Surah Yunus ayat 51 dan 91), yaitu pada lafaz ....',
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
      'Perhatikan tabel kelompok huruf pembuka surah (Fawatihus Suwar) berikut:\n\n| Kelompok Huruf | Cara Bacaan | Panjang | Contoh |\n| :--- | :--- | :--- | :--- |\n| حَيٌّ طَهُرَ | Dieja 2 huruf | 2 harakat | طٰهٰ ، يٰسۤ |\n| نَقَصَ عَسَلُكُمْ | Dieja 3 huruf diidghamkan | 6 harakat | Lam pada الۤمّۤ |\n\nHukum bacaan huruf pembuka surah kelompok نَقَصَ عَسَلُكُمْ yang dieja tiga huruf dan diidghamkan seperti huruf Lam pada "الۤمّۤ" disebut ....',
    options: [
      'Mad Lazim Mukhaffaf Harfi dua harakat',
      "Mad Lazim Mutsaqqal Harfi enam harakat",
      "Mad 'Iwad pada akhir kalimat waqaf",
      'Mad Layyin pada huruf wau sukun'
    ],
    correctIndex: 1,
    explanation:
      "Huruf fawatihus suwar kelompok نَقَصَ عَسَلُكُمْ yang dieja 3 huruf dan diidghamkan (seperti Lam pada الۤمّۤ) disebut Mad Lazim Mutsaqqal Harfi (6 harakat)."
  },
  {
    id: 'btq-7',
    number: 7,
    question:
      'Sedangkan huruf-huruf pembuka surah (fawatihus suwar) yang tergabung dalam kalimat "حَيٌّ طَهُرَ" (ح، ي، ط، هـ، ر) seperti pada lafaz "طٰهٰ" (Thaa Haa) dan huruf Ya pada "يٰسۤ" dieja dua huruf dan dibaca panjang dua harakat karena merupakan hukum bacaan ....',
    options: [
      'Mad Lazim Mutsaqqal Kilmi',
      'Mad Wajib Muttasil',
      "Mad Lazim Mukhaffaf Harfi",
      'Mad Farqi istifham'
    ],
    correctIndex: 2,
    explanation:
      'Huruf pembuka surah ح، ي، ط، هـ، ر (حَيٌّ طَهُرَ) yang dieja 2 huruf seperti طٰهٰ disebut Mad Lazim Mukhaffaf Harfi / Thabi\'i Harfi (2 harakat).'
  },
  {
    id: 'btq-8',
    number: 8,
    question:
      'Ketika pembaca Al-Qur\'an berhenti (waqaf) pada akhir ayat yang berbunyi "إِلٰهِ النَّاسِ" atau "رَبِّ الْعَالَمِيْنَ", terjadi pertemuan Mad Thabi\'i dengan huruf hidup yang disukunkan karena waqaf sehingga boleh dibaca panjang 2, 4, atau 6 harakat. Hukum bacaan tersebut disebut ....',
    options: [
      'Mad Layyin',
      'Mad Badal',
      "Mad 'Iwad",
      "Mad 'Arid"
    ],
    correctIndex: 3,
    explanation:
      "Mad Thabi'i diikuti huruf hidup yang disukunkan karena waqaf (النَّاسِ، الْعَالَمِيْنَ) adalah Mad 'Arid Lissukun (2, 4, atau 6 harakat)."
  },
  {
    id: 'btq-9',
    number: 9,
    question:
      'Perhatikan lafaz-lafaz Surah Quraisy berikut ketika dibaca berhenti (waqaf): "مِنْ خَوْفٍ" (min khauf), "قُرَيْشٍ" (quraisy), dan "الصَّيْفِ" (ash-shaif). Terdapat huruf Wau sukun (وْ) atau Ya sukun (يْ) didahului fathah diikuti huruf hidup diwaqafkan. Hukum bacaan ini dinamakan ....',
    options: [
      'Mad Layyin (Mad Lin)',
      "Mad Thabi'i (Mad Asli)",
      'Mad Silah (Qasirah)',
      'Mad Tamkin (Ya ganda)'
    ],
    correctIndex: 0,
    explanation:
      'Wau sukun atau Ya sukun didahului fathah lalu diikuti huruf hidup yang diwaqafkan (خَوْفٍ، قُرَيْشٍ، الصَّيْفِ) adalah Mad Layyin (2, 4, atau 6 harakat).'
  },
  {
    id: 'btq-10',
    number: 10,
    question:
      'Pada kata "اٰمَنُوْا" (aamanuu), "اُوْتُوْا" (uutuu), dan "إِيْمَانًا" (iimaanan), terdapat huruf Hamzah bertemu dengan huruf mad dalam satu kata (asalnya dua hamzah berurutan lalu hamzah kedua diganti huruf mad) dan dibaca panjang dua harakat. Hukum bacaan tersebut disebut ....',
    options: [
      "Mad 'Iwad",
      'Mad Badal',
      'Mad Farqi',
      'Mad Silah'
    ],
    correctIndex: 1,
    explanation:
      'Hamzah diikuti huruf mad sebagai pengganti hamzah sukun kedua (اٰمَنُوْا، اُوْتُوْا، إِيْمَانًا) adalah Mad Badal dengan panjang 2 harakat.'
  },
  {
    id: 'btq-11',
    number: 11,
    question:
      'Ketika berhenti (waqaf) pada akhir ayat berharakat fathatain (ـً) selain ta\' marbuthah seperti pada lafaz "عَلِيْمًا حَكِيْمًا" (dibaca hakiimaa) dan "اَفْوَاجًا" (dibaca afwaajaa), harakat tanwin fathah diganti menjadi bacaan fathah panjang dua harakat yang disebut ....',
    options: [
      'Mad Badal',
      'Mad Layyin',
      "Mad 'Iwad",
      'Mad Tamkin'
    ],
    correctIndex: 2,
    explanation:
      "Harakat fathatain di akhir kata yang dibaca waqaf selain ta' marbuthah (حَكِيْمًا -> حَكِيْمَا) adalah Mad 'Iwad dengan panjang 2 harakat."
  },
  {
    id: 'btq-12',
    number: 12,
    question:
      'Perhatikan tabel perbandingan Mad Silah berikut:\n\n| Nama Hukum | Syarat Ha\' Dhamir | Panjang | Contoh |\n| :--- | :--- | :--- | :--- |\n| Mad Silah ... | Diapit 2 huruf hidup, TIDAK bertemu hamzah | 2 harakat | لَهٗ مَا ، إِنَّهٗ كَانَ |\n| Mad Silah Tawilah | Diapit 2 huruf hidup, BERTEMU hamzah | 4–5 harakat | بِهٖ أَحَدٌ |\n\nNama hukum mad pada baris pertama tabel untuk lafaz "لَهٗ مَا" dan "إِنَّهٗ كَانَ" adalah ....',
    options: [
      'Mad Silah Tawilah',
      'Mad Wajib Muttasil',
      'Mad Jaiz Munfasil',
      'Mad Silah Qasirah'
    ],
    correctIndex: 3,
    explanation:
      "Ha' dhamir diapit dua huruf hidup dan tidak bertemu hamzah (لَهٗ مَا، إِنَّهٗ كَانَ) dibaca Mad Silah Qasirah sepanjang 2 harakat."
  },
  {
    id: 'btq-13',
    number: 13,
    question:
      'Berdasarkan tabel pada nomor sebelumnya, apabila huruf Ha\' dhamir (ـهٗ / ـهٖ) diapit dua huruf berharakat hidup dan BERTEMU huruf Hamzah (أ atau إ) pada kata berikutnya seperti lafaz "بِهٖ أَحَدٌ" dan "مَالَهٗ أَخْلَدَهٗ", maka hukum bacaannya disebut ....',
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
      'Pada lafaz "حُيِّيْتُمْ" (huyyiitum) dan "النَّبِيِّيْنَ" (an-nabiyyiina) terjadi pertemuan dua huruf Ya dalam satu kata, yaitu huruf Ya pertama kasrah bertasydid (يِّ) dan huruf Ya kedua sukun (يْ). Hukum bacaan menekan Ya bertasydid lalu memanjangkannya dua harakat disebut ....',
    options: [
      'Mad Farqi',
      'Mad Tamkin',
      'Mad Layyin',
      "Mad 'Iwad"
    ],
    correctIndex: 1,
    explanation:
      'Pertemuan dua huruf Ya dengan Ya pertama kasrah bertasydid dan Ya kedua sukun (حُيِّيْتُمْ، النَّبِيِّيْنَ) adalah Mad Tamkin (2 harakat).'
  },
  {
    id: 'btq-15',
    number: 15,
    question:
      'Hukum bacaan Mad Farqi terjadi apabila hamzah tanya (istifham) bertemu huruf bertasydid alif-lam untuk membedakan kalimat tanya dan kalimat berita, seperti lafaz "قُلْ آلذَّكَرَيْنِ" (6 harakat). Dalam seluruh mushaf Al-Qur\'an, bacaan Mad Farqi terdapat pada ....',
    options: [
      "dua puluh tempat di dalam Al-Qur'an",
      'satu tempat saja pada Surah Yunus',
      "empat tempat di dalam Al-Qur'an",
      'seluruh awal surah-surah Makkiyah'
    ],
    correctIndex: 2,
    explanation:
      "Hukum bacaan Mad Farqi hanya terdapat pada 4 tempat di dalam Al-Qur'an (QS Al-An'am 143–144, Yunus 59, dan An-Naml 59)."
  },
  {
    id: 'btq-16',
    number: 16,
    question:
      'Pada kajian ayat pilihan BTQ kelas enam, siswa mempelajari Surah Al-Qadr dan Surah Al-\'Alaq. Surah Al-Qadr merupakan surah ke-97 dalam Al-Qur\'an yang terdiri atas lima ayat dan tergolong surah Makkiyah. Arti dari nama Surah "Al-Qadr" adalah ....',
    options: [
      'Segumpal darah yang melekat',
      'Waktu subuh yang terang benderang',
      'Hari pembalasan amal manusia',
      'Kemuliaan (malam Lailatul Qadar)'
    ],
    correctIndex: 3,
    explanation:
      'Surah Al-Qadr adalah surah ke-97 (5 ayat, Makkiyah) yang berarti Kemuliaan.'
  },
  {
    id: 'btq-17',
    number: 17,
    question:
      'Surah Al-Qadr menerangkan keagungan malam Lailatul Qadar sebagai malam diturunkannya Al-Qur\'an. Berdasarkan ayat ketiga Surah Al-Qadr ("لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ اَلْفِ شَهْرٍ"), nilai beribadah pada malam Lailatul Qadar adalah ....',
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
      'Perhatikan tabel analisis tajwid pada dua ayat dalam Surah Al-Qadr berikut:\n\n| Ayat | Potongan Lafaz | Hukum Bacaan Mad |\n| :--- | :--- | :--- |\n| Ayat 1 | إِنَّا أَنْزَلْنٰهُ | ... |\n| Ayat 4 | الْمَلٰئِكَةُ | Mad Wajib Muttasil |\n\nHukum bacaan mad yang tepat pada lafaz "إِنَّا أَنْزَلْنٰهُ" (mad bertemu hamzah di lain kata) adalah ....',
    options: [
      'Mad Wajib Muttasil',
      'Mad Jaiz Munfasil',
      'Mad Lazim Mutsaqqal Kilmi',
      'Mad Silah Tawilah'
    ],
    correctIndex: 1,
    explanation:
      "Pada إِنَّا أَنْزَلْنٰهُ terdapat Mad Jaiz Munfasil (Mad Thabi'i pada إِنَّا bertemu Hamzah pada kata berikutnya أَنْزَلْنٰهُ)."
  },
  {
    id: 'btq-19',
    number: 19,
    question:
      'Perhatikan ayat keempat Surah Al-Qadr berikut: "تَنَزَّلُ الْمَلٰئِكَةُ وَالرُّوْحُ فِيْهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ". Di dalam ayat keempat tersebut terdapat kata "الْمَلٰئِكَةُ" (al-malaa\'ikatu) yang mengandung hukum bacaan ....',
    options: [
      'Mad Jaiz Munfasil (mad bertemu hamzah lain kata)',
      'Mad Badal (hamzah bertemu mad dua harakat)',
      'Mad Wajib Muttasil (mad bertemu hamzah satu kata)',
      'Mad Layyin (wau sukun didahului fathah)'
    ],
    correctIndex: 2,
    explanation:
      'Pada kata الْمَلٰئِكَةُ terdapat Mad Wajib Muttasil karena huruf mad bertemu huruf hamzah dalam satu kata yang sama.'
  },
  {
    id: 'btq-20',
    number: 20,
    question:
      'Dalam ayat keempat Surah Al-Qadr disebutkan lafaz "وَالرُّوْحُ" (war-ruuhu) yang turun ke bumi bersama para malaikat pada malam Lailatul Qadar dengan izin Allah Swt. Makhluk mulia yang dimaksud dengan istilah "Ar-Ruh" pada ayat tersebut adalah ....',
    options: [
      'Malaikat Mikail a.s. pembagi rezeki hujan',
      'Malaikat Israfil a.s. peniup sangkakala',
      'Malaikat Ridwan a.s. penjaga pintu surga',
      'Malaikat Jibril a.s. pemimpin malaikat'
    ],
    correctIndex: 3,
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
      'Malam kemuliaan lebih baik dari seribu bulan',
      'Sesungguhnya Kami menurunkannya di malam mulia',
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
      'waktu duha pagi',
      'segumpal darah',
      'guncangan dahsyat',
      'negeri yang aman'
    ],
    correctIndex: 1,
    explanation:
      "Surah Al-'Alaq adalah surah ke-96 (19 ayat) yang artinya segumpal darah."
  },
  {
    id: 'btq-23',
    number: 23,
    question:
      'Lima ayat pertama dari Surah Al-\'Alaq (ayat 1 sampai ayat 5) memiliki kedudukan sangat istimewa dalam sejarah turunnya Al-Qur\'an karena merupakan ....',
    options: [
      "wahyu terakhir saat Nabi melaksanakan Haji Wada'",
      'ayat perintah umat Islam berpuasa di bulan Ramadan',
      'wahyu pertama turun kepada Nabi Muhammad di Gua Hira',
      "ayat yang menceritakan perjalanan Isra' dan Mi'raj"
    ],
    correctIndex: 2,
    explanation:
      "Surah Al-'Alaq ayat 1–5 merupakan wahyu pertama yang diturunkan Allah Swt. melalui Malaikat Jibril kepada Nabi Muhammad saw. di Gua Hira."
  },
  {
    id: 'btq-24',
    number: 24,
    question:
      'Kata pertama yang turun dalam wahyu pertama Surah Al-\'Alaq ayat 1 adalah "اِقْرَأْ" (Iqra\') yang artinya "Bacalah!". Perintah pertama kali dalam Al-Qur\'an ini mengajarkan seluruh umat Islam tentang pentingnya ....',
    options: [
      'mengumpulkan harta kekayaan sebanyak-banyaknya',
      'menyombongkan kepandaian di hadapan teman kelas',
      'meninggalkan dunia dan berdiam diri dalam gua',
      'membaca, menuntut ilmu, dan belajar sepanjang hayat'
    ],
    correctIndex: 3,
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
      'kendaraan cepat melintasi padang pasir'
    ],
    correctIndex: 0,
    explanation:
      '"Alladzii \'allama bil-qalam" berarti Yang mengajar (manusia) dengan perantaraan kalam atau pena.'
  },
  {
    id: 'btq-26',
    number: 26,
    question:
      'Lanjutan bunyi ayat kelima Surah Al-\'Alaq setelah ayat keempat "الَّذِيْ عَلَّمَ بِالْقَلَمِ" yang berarti "Dia mengajarkan manusia apa yang tidak diketahuinya" adalah ....',
    options: [
      'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
      'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
      'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
      'كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغٰى'
    ],
    correctIndex: 1,
    explanation:
      "Ayat ke-5 Surah Al-'Alaq berbunyi عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ (Dia mengajarkan manusia apa yang tidak diketahuinya)."
  },
  {
    id: 'btq-27',
    number: 27,
    question:
      'Di antara lima ayat pertama Surah Al-\'Alaq, ayat yang di dalamnya TIDAK terdapat satu pun hukum bacaan mad (bacaan panjang) adalah ayat ketiga, yang berbunyi ....',
    options: [
      'اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ',
      'خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ',
      'اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
      'عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ'
    ],
    correctIndex: 2,
    explanation:
      'Pada ayat ke-3 اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ tidak terdapat satu pun huruf mad, sehingga dibaca pendek seluruhnya tanpa hukum mad.'
  },
  {
    id: 'btq-28',
    number: 28,
    question:
      'Dalam bagian kedua Surah Al-\'Alaq (ayat 6–19), Allah Swt. mengecam sikap melampaui batas seperti Abu Jahal yang melarang dan menghalangi Nabi Muhammad saw. ketika beliau sedang melaksanakan ....',
    options: [
      'perdagangan barang ke negeri Syam',
      'perjalanan hijrah menuju Kota Madinah',
      'penyembelihan hewan kurban di Mina',
      "ibadah salat di sisi Ka'bah Masjidil Haram"
    ],
    correctIndex: 3,
    explanation:
      "Abu Jahal melarang dan menghalangi Nabi Muhammad saw. yang sedang melaksanakan salat di sisi Ka'bah."
  },
  {
    id: 'btq-29',
    number: 29,
    question:
      'Perhatikan ayat terakhir (ayat ke-19) sebagai penutup Surah Al-\'Alaq berikut: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ". Perintah Allah Swt. di akhir Surah Al-\'Alaq tersebut adalah jangan menaati orang yang melarang beribadah, melainkan hendaklah ....',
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
      'Mad Wajib Muttasil',
      "Mad Thabi'i (Mad Asli)",
      'Mad Lazim Mutsaqqal Kilmi',
      "Mad 'Arid Lissukun"
    ],
    correctIndex: 1,
    explanation:
      "Tanda fathah berdiri pada akhir lafaz لَيَطْغٰى dan يَتَوَلّٰى dibaca panjang 2 harakat sebagai hukum Mad Thabi'i."
  }
];
