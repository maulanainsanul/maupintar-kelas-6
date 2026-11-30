import type { SubjectInfo } from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    code: 'BIND',
    speechLang: 'id-ID',
    blockColor: '#3b8526',
    accentHex: '#2f6b1e',
    description: 'Modul 4 Bab: Surat & Formulir, Wawancara & Peta Pikiran, Legenda & Majas, serta Teks Eksplanasi.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Indonesia Kelas VI Semester Ganjil mengacu pada buku paket resmi Kemendikbudristek ("Anak-Anak yang Mengubah Dunia", Bab 1–4): memahami unsur intrinsik cerpen serta menulis surat resmi/pribadi dan formulir, merencanakan serta melaporkan hasil wawancara, membedakan fakta dan opini serta majas dan kalimat langsung/tidak langsung dalam kisah legenda, serta menyusun ringkasan teks eksplanasi ilmiah dan kata bermakna denotatif maupun konotatif.',
      modulBab: [
        {
          babTitle: 'Bab 1: Bangga Menjadi Anak Indonesia (Cerita, Surat, & Formulir)',
          subtitle: 'Unsur Intrinsik Cerita, Surat Resmi vs Pribadi, Formulir, dan Surel',
          ringkasanBab:
            'Bab pertama melatih siswa menelaah unsur intrinsik cerita fiksi, membedakan surat resmi dan surat pribadi, mengisi formulir dengan data akurat, serta mengirim surat elektronik (surel) secara santun.',
          materiDetail: [
            'Unsur Intrinsik Cerita Pendek meliputi: tokoh (pelaku cerita), watak/penokohan (sifat tokoh), latar (tempat, waktu, dan suasana), alur (urutan peristiwa), serta amanat (pesan moral yang ingin disampaikan penulis kepada pembaca).',
            'Surat Resmi adalah surat kedinasan yang dikeluarkan oleh lembaga atau instansi. Ciri utamanya memiliki kop (kepala) surat, nomor surat, lampiran, perihal, tanggal, alamat tujuan, salam pembuka, isi resmi dengan bahasa baku, penutup, serta tanda tangan dan stempel lembaga.',
            'Surat Pribadi ditulis oleh perorangan kepada teman atau keluarga dengan bahasa yang lebih santai dan akrab, tanpa kop surat ataupun nomor surat resmi.',
            'Formulir adalah lembar isian resmi untuk mencatat data diri secara lengkap dan jujur (nama lengkap, tempat dan tanggal lahir, alamat, serta nomor telepon) sesuai petunjuk pengisian.',
            'Surat Elektronik (Surel/E-mail) merupakan surat digital melalui internet yang tetap harus memperhatikan bagian subjek (judul pesan), salam pembuka, isi yang jelas, dan salam penutup.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Bagian Surat Resmi dan Surat Pribadi',
              isi: 'Surat undangan rapat orang tua dari Kepala SD Negeri di Sidoarjo memakai KOP SURAT dan NOMOR SURAT (Surat Resmi), sedangkan surat cerita liburan untuk sahabat memakai bahasa akrab tanpa kop surat (Surat Pribadi).'
            },
            {
              judul: 'Aturan Baku Mengisi Formulir',
              isi: 'Pada kolom "Tempat, Tanggal Lahir", tulis nama kota dan tanggal secara lengkap, misalnya: Sidoarjo, 14 Mei 2014 (hindari singkatan yang tidak resmi).'
            }
          ],
          rumusAtauAturan: [
            'Surat Resmi = Kop Surat + Nomor Surat + Perihal + Bahasa Baku | Surat Pribadi = Tanpa Kop/Nomor + Bahasa Akrab.',
            'Unsur Intrinsik = Tokoh, Watak, Latar, Alur, Amanat.'
          ]
        },
        {
          babTitle: 'Bab 2: Musisi Indonesia di Pentas Dunia (Wawancara & Peta Pikiran)',
          subtitle: 'Menyusun Peta Pikiran dan Melaksanakan Wawancara dengan ADIKSIMBA',
          ringkasanBab:
            'Bab kedua membimbing siswa menggali informasi dari teks biografi atau artikel melalui peta pikiran, serta mempersiapkan dan menulis laporan hasil wawancara yang sistematis.',
          materiDetail: [
            'Peta Pikiran (Mind Map) adalah bagan bercabang yang memetakan gagasan pokok di bagian tengah lalu menghubungkannya ke subtopik penting agar bacaan panjang lebih mudah dipahami dan diingat.',
            'Wawancara adalah kegiatan tanya jawab antara pewawancara (orang yang bertanya) dan narasumber (orang yang ahli atau mengetahui peristiwa) untuk memperoleh informasi faktual.',
            'Daftar pertanyaan wawancara disusun memakai pedoman ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, dan Bagaimana) dengan bahasa yang sopan dan tidak memotong pembicaraan narasumber.',
            'Langkah Urut Wawancara: (1) Tentukan topik dan hubungi narasumber -> (2) Susun daftar pertanyaan ADIKSIMBA -> (3) Lakukan wawancara dengan santun sambil mencatat atau merekam -> (4) Susun laporan hasil wawancara.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Pertanyaan Wawancara Santun',
              isi: '"Selamat pagi, Pak. Kapan Bapak mulai merintis usaha kerajinan batik Sidoarjo ini, dan bagaimana cara menjaga kualitas warnanya?" (Memakai kata tanya Kapan dan Bagaimana secara santun).'
            }
          ],
          rumusAtauAturan: [
            'Pedoman Pertanyaan Wawancara: ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana).'
          ]
        },
        {
          babTitle: 'Bab 3: Taman Nasional & Situs Warisan Dunia (Legenda, Fakta/Opini, & Majas)',
          subtitle: 'Ragam Cerita Rakyat, Fakta vs Opini, Majas, dan Kalimat Langsung/Tidak Langsung',
          ringkasanBab:
            'Bab ketiga mengajarkan cara membedakan ragam cerita rakyat, memisahkan pernyataan fakta dan opini, mengenali gaya bahasa (majas), serta mengubah kalimat langsung menjadi kalimat tidak langsung.',
          materiDetail: [
            'Ragam Cerita Rakyat: (1) Legenda = cerita rakyat yang diyakini pernah terjadi dan berkaitan dengan asal-usul tempat/sejarah (Malin Kundang, Sangkuriang, Danau Toba); (2) Mite/Mitos = berkaitan dengan kepercayaan dewa, roh, atau kekuatan gaib; (3) Fabel = tokohnya hewan berperilaku seperti manusia (Kancil dan Buaya); (4) Dongeng = cerita khayalan mengandung pesan budi pekerti (Timun Mas, Bawang Merah dan Bawang Putih).',
            'Fakta adalah pernyataan berupa kejadian atau data nyata yang dapat dibuktikan kebenarannya (contoh: Taman Nasional Komodo terletak di Provinsi Nusa Tenggara Timur). Opini adalah pendapat, dugaan, atau penilaian pribadi yang belum tentu disetujui semua orang (contoh: Menurut saya, pemandangan pantai itu paling indah di dunia).',
            'Majas (Gaya Bahasa): Metafora (membandingkan langsung tanpa kata penghubung, misal "raja hutan" untuk singa), Asosiasi/Simile (perbandingan memakai kata "seperti", "bagai", "laksana"), Personifikasi (benda mati seolah-olah hidup seperti manusia, misal "angin berbisik lembut"), dan Hiperbola (melebih-lebihkan kenyataan, misal "suaranya menggelegar membelah angkasa").',
            'Kalimat Langsung menirukan persis ucapan pembicara dengan tanda petik ("..."), sedangkan Kalimat Tidak Langsung melaporkan kembali ucapan orang lain tanpa tanda petik dengan mengubah kata ganti orang.'
          ],
          contohNyata: [
            {
              judul: 'Mengubah Kalimat Langsung ke Tidak Langsung',
              isi: 'Langsung: Ibu berkata, "Kamu harus belajar dengan giat sebelum ujian." -> Tidak Langsung: Ibu berkata bahwa aku harus belajar dengan giat sebelum ujian.'
            },
            {
              judul: 'Peta Nilai Moral Cerita Rakyat',
              isi: 'Malin Kundang = berbakti kepada orang tua | Bawang Putih = kejujuran dan kebaikan hati | Timun Mas = kerja keras dan pantang menyerah | Kura-Kura dan Kelinci = tidak boleh sombong dan harus menghargai orang lain.'
            }
          ],
          rumusAtauAturan: [
            'Fakta = data nyata terukur | Opini = pendapat/perasaan pribadi.',
            'Kalimat Langsung memakai tanda petik ("...") | Kalimat Tidak Langsung memakai kata penghubung "bahwa" atau "agar" tanpa tanda petik.'
          ]
        },
        {
          babTitle: 'Bab 4: Jeda untuk Iklim (Teks Eksplanasi, Konjungsi, & Makna Kata)',
          subtitle: 'Struktur Teks Eksplanasi Ilmiah, Kata Hubung, Sinonim/Antonim, & Denotatif/Konotatif',
          ringkasanBab:
            'Bab keempat membahas teks eksplanasi ilmiah yang menjelaskan proses sebab-akibat fenomena alam atau sosial secara faktual, penggunaan konjungsi yang tepat, serta pembedaan makna denotatif dan konotatif.',
          materiDetail: [
            'Teks Eksplanasi Ilmiah adalah teks nonfiksi yang menjelaskan proses terjadinya suatu peristiwa alam, sosial, atau ilmu pengetahuan secara runtut dan faktual untuk menjawab pertanyaan "mengapa" dan "bagaimana" (bukan khayalan atau opini pribadi).',
            'Struktur Teks Eksplanasi terdiri atas tiga bagian urut: (1) Pernyataan Umum / Identifikasi Fenomena (pengenalan dan definisi topik), (2) Deretan Penjelas (urutan proses sebab-akibat secara rinci), dan (3) Penutup / Simpulan / Interpretasi (intisari dan tanggapan umum).',
            'Konjungsi (Kata Hubung): Hubungan SEBAB ("karena", "sebab"), Hubungan AKIBAT ("sehingga", "maka"), Hubungan SYARAT ("jika", "apabila"), dan PENAMBAH INFORMASI ("selain itu", "juga").',
            'Sinonim adalah kata yang memiliki makna sama atau mirip (contoh: fakta = kenyataan, dampak = akibat). Antonim adalah kata yang berlawanan makna (contoh: hemat x boros, global x lokal).',
            'Makna Denotatif adalah makna kata yang sebenarnya sesuai kamus (lugas). Makna Konotatif adalah makna kiasan atau ungkapan tambahan yang mengandung nilai rasa tertentu, misalnya: bunga desa (gadis tercantik di desa), tangan besi (kepemimpinan keras dan otoriter), panjang tangan (suka mencuri), banting tulang (bekerja keras), tangan kanan (orang kepercayaan), rendah hati (tidak sombong), dan murah hati (suka memberi atau menolong).'
          ],
          contohNyata: [
            {
              judul: 'Perbandingan Makna Kata "Bunga" dan "Ringan"',
              isi: 'Denotatif: "Ibu menyiram bunga melati di halaman" (bagian tumbuhan). Konotatif: "Siti menjadi bunga desa karena budi pekertinya halus" (gadis tercantik). Catatan KBBI: ungkapan "ringan tangan" dapat bermakna suka menolong atau suka memukul tergantung konteks kalimat, sedangkan "murah hati" dan "ringan tulang" selalu bermakna positif (suka menolong/rajin bekerja).'
            },
            {
              judul: 'Cara Meringkas Teks Eksplanasi',
              isi: 'Baca judul dan paragraf pertama untuk menemukan topik utama -> tandai kata kunci sebab-akibat tiap paragraf -> susun ulang 1–2 kalimat ringkas per paragraf dengan kata sendiri.'
            }
          ],
          rumusAtauAturan: [
            'Struktur Eksplanasi: Pernyataan Umum -> Deretan Penjelas -> Penutup / Simpulan.',
            'Sebab = karena/sebab | Akibat = sehingga/maka | Syarat = jika/apabila | Tambahan = selain itu/juga.'
          ]
        }
      ],
      poinKunci: [
        'Surat Resmi memiliki kop surat, nomor surat, perihal, dan bahasa baku; Wawancara memakai pedoman ADIKSIMBA.',
        'Fakta bersifat objektif dan terukur, sedangkan Opini berupa pendapat; Kalimat langsung memakai tanda petik ("...").',
        'Majas: Metafora (perbandingan langsung), Personifikasi (benda mati bertingkah seperti manusia), Simile (seperti/bagai), Hiperbola (melebih-lebihkan).',
        'Teks Eksplanasi Ilmiah bersifat faktual (Pernyataan Umum -> Deretan Penjelas -> Simpulan); Denotatif = makna kamus, Konotatif = makna kiasan.'
      ],
      rumusAturan: [
        'Struktur Eksplanasi: Pernyataan Umum -> Deretan Penjelas -> Simpulan/Interpretasi.',
        'Konjungsi: karena/sebab (sebab), sehingga/maka (akibat), jika/apabila (syarat), selain itu (penambah informasi).'
      ],
      polaPikir: [
        'Bedakan pernyataan yang dapat dibuktikan dengan data (Fakta) dan kalimat yang berisi penilaian atau dugaan seperti "menurut saya", "sebaiknya", atau "paling" (Opini).',
        'Pada soal makna kata, uji apakah kata tersebut bermakna benda fisik sesuai KBBI (Denotatif) atau ungkapan kiasan (Konotatif).'
      ],
      sumberResmi: [
        {
          title: 'Buku Bahasa Indonesia: Anak-Anak yang Mengubah Dunia (Kelas VI)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/bahasa-indonesia-anak-anak-yang-mengubah-dunia-untuk-sdmi-kelas-vi'
        },
        {
          title: 'KBBI Daring Resmi (Cek Kata Baku & Makna Kata)',
          publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
          url: 'https://kbbi.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    code: 'BING',
    speechLang: 'en-US',
    blockColor: '#2d72b8',
    accentHex: '#1f538a',
    description: 'Modul 3 Unit: Vegetables & Preferences, Hygiene Habits, & Past Experience (My Next Words).',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Inggris Kelas VI Semester Ganjil memadukan materi modul ajar daerah Kabupaten Sidoarjo dan buku paket Kemendikbudristek "My Next Words Grade 6": mengenal kosakata sayuran sehat dan ungkapan suka/tidak suka, kebiasaan menjaga kebersihan diri (Hygiene Habits), serta menceritakan pengalaman masa lampau menggunakan Simple Past Tense (Verb 2, was/were, did/didn\'t) dan Time Order Words.',
      modulBab: [
        {
          babTitle: 'Unit 1: Vegetables & Expressing Likes / Dislikes',
          subtitle: 'Kosakata Sayuran Sehat dan Kalimat Suka/Tidak Suka',
          ringkasanBab:
            'Mempelajari nama-nama sayuran dalam bahasa Inggris, ciri fisik warna dan kandungan gizinya, serta dialog menanyakan dan menyatakan kesukaan.',
          materiDetail: [
            'Sayuran Populer: Carrot (wortel — panjang berwarna oranye cerah, kaya Vitamin A untuk kesehatan mata/eyes), Spinach (bayam), Cabbage (kubis/kol — daun berlapis bulat), Lettuce (selada), Cucumber (mentimun), Tomato (tomat), Cauliflower (kembang kol), Broccoli (brokoli).',
            'Sayuran yang Umumnya Dimasak & Ciri Fisiknya: Potato (kentang — umumnya tidak dimakan mentah, harus dimasak dulu), Eggplant / Aubergine (terong ungu panjang, lembut saat dimasak balado), Corn (jagung kuning manis, lezat dibakar/grilled), Pumpkin (labu bulat besar berkulit oranye tebal, cocok untuk sup manis atau pai).',
            'Bumbu Dapur: Onion (bawang bombay/merah — beraroma tajam yang dapat membuat mata berair saat diiris/make eyes water), Garlic (bawang putih), Chili (cabai).',
            'Pola Dialog Likes/Dislikes: "Do you like broccoli?" -> "Yes, I do." atau "No, I don\'t." | Menyatakan alasan: "I don\'t like onions because they make me cry." | Menyatakan kesamaan: kalimat positif memakai "too", kalimat negatif memakai "either" ("I don\'t like raw onions, either").'
          ],
          contohNyata: [
            {
              judul: 'Dialog Tanya Jawab Sayuran Favorit',
              isi: 'Dina: "What is your favorite vegetable?" | Edo: "My favorite vegetable is corn because it is sweet and yellow."'
            }
          ],
          rumusAtauAturan: [
            'Do you like [noun]? -> Yes, I do / No, I don\'t.',
            'Kesamaan positif memakai "too" (I like carrots, too) | Kesamaan negatif memakai "either" (I don\'t like onions, either).'
          ]
        },
        {
          babTitle: 'Unit 2: Our Hygiene Habits',
          subtitle: 'Kebiasaan Sehat Menjaga Kebersihan Tubuh Sehari-Hari',
          ringkasanBab:
            'Menggunakan kosakata alat serta rutinitas kebersihan diri dan kata kerja bantu "should" untuk memberikan saran hidup sehat.',
          materiDetail: [
            'Brush my teeth (menggosok gigi dengan toothbrush dan toothpaste): dianjurkan minimal dua kali sehari (twice a day — pagi setelah sarapan dan malam sebelum tidur).',
            'Wash my hands (mencuci tangan memakai sabun/soap dan air mengalir): wajib dilakukan terutama sebelum makan (before eating) dan setelah menggunakan toilet (after using the toilet) agar bebas kuman berbahaya (free from harmful germs).',
            'Cut my nails (memotong kuku dengan nail clipper): dilakukan secara teratur seminggu sekali (once a week) agar kuman dan kotoran tidak bersembunyi di bawah kuku.',
            'Comb my hair (menyisir rambut dengan comb di depan cermin), Wash my hair (keramas mencuci rambut menggunakan shampoo agar kulit kepala bersih), dan Take a bath / Take a shower (mandi setiap hari).'
          ],
          contohNyata: [
            {
              judul: 'Kalimat Saran Kesehatan (Modal "should")',
              isi: '"To keep our body healthy and fresh, we should take a shower every day and keep our bedroom clean."'
            }
          ],
          rumusAtauAturan: [
            'Brush teeth = twice a day | Cut nails = once a week | Wash hands = before eating & after using the toilet.',
            'Saran kebaikan memakai modal "should" + Verb 1 (sebaiknya).'
          ]
        },
        {
          babTitle: 'Unit 3: Past Activities & A Trip to the Zoo (Simple Past Tense)',
          subtitle: 'Mengacu My Next Words Grade 6: Verb 2, Was/Were, Did/Didn\'t, & Time Order',
          ringkasanBab:
            'Menceritakan kegiatan atau pengalaman masa lampau (yesterday, last night, last Sunday, two days ago) menggunakan Simple Past Tense dan urutan waktu cerita.',
          materiDetail: [
            'Irregular Verbs (Kata Kerja Tak Beraturan -> Verb 2): go -> went, see -> saw, eat -> ate, buy -> bought, feel -> felt, give -> gave (bukan gived!), make -> made, have -> had, do -> did, take -> took, come -> came, meet -> met.',
            'Regular Verbs (Kata Kerja Beraturan +ed): study -> studied, visit -> visited, walk -> walked, play -> played, look -> looked.',
            'To Be Masa Lampau (Nominal Past): gunakan "was" untuk subjek tunggal (I, He, She, It) dan "were" untuk subjek jamak atau You (You, We, They), misalnya: "Yesterday, Dimas was very happy, and all the elephants were very big."',
            'Aturan Penting Kalimat Negatif & Tanya Past Tense: gunakan "didn\'t + Verb 1" ("She didn\'t go to school") dan "Did + subjek + Verb 1?" ("Did you take pictures? Yes, I did / No, I didn\'t"). Kata kerja kembali ke Verb 1!',
            'Kata Tanya (WH-Questions): Who (siapa yang menemani), Where (tempat tujuan), When (waktu), What (kegiatan/benda), Why (alasan, misalnya "because feeding animals was forbidden" = dilarang). Time Order Words: First (pertama) -> Next / Then (kemudian) -> After that (setelah itu) -> Finally (akhirnya).'
          ],
          contohNyata: [
            {
              judul: 'Teks Recount Singkat: A Trip to the Zoo',
              isi: '"Yesterday, Edo went to the zoo. First, he bought a ticket. Next, he saw two big tigers sleeping under a tree. He didn\'t feed the animals because it was forbidden. Finally, he went home happily."'
            },
            {
              judul: 'Kalimat Positif vs Negatif Simple Past',
              isi: 'Positif (memakai Verb 2): "Last Sunday, Siti ATE ice cream and BOUGHT a souvenir." | Negatif (memakai didn\'t + Verb 1): "Rina didn\'t GO to the zoo yesterday."'
            }
          ],
          rumusAtauAturan: [
            'Positif: S + Verb 2 | Negatif: S + didn\'t + Verb 1 | Tanya: Did + S + Verb 1?',
            'Nominal: I/He/She/It + was | You/We/They + were.'
          ]
        }
      ],
      poinKunci: [
        'Carrot kaya Vitamin A untuk mata (eyes); Potato perlu dimasak dahulu; Pumpkin bulat besar kulit oranye; Eggplant/Aubergine terong ungu.',
        'Hygiene: brush teeth twice a day, wash hands before eating & after using the toilet, cut nails once a week, wash hair = keramas.',
        'Simple Past Verb 2: go-went, see-saw, eat-ate, buy-bought, feel-felt, give-gave, make-made, have-had, visit-visited; negatif = didn\'t + Verb 1.',
        'Time Order Words: First -> Next / Then -> After that -> Finally; Who (siapa), forbidden (dilarang).'
      ],
      rumusAturan: [
        'Past Positif = S + Verb 2 | Past Negatif = S + didn\'t + Verb 1 | Past Tanya = Did + S + Verb 1?',
        'Past Nominal = S + was/were + kata sifat/keterangan tempat.'
      ],
      polaPikir: [
        'Periksa penanda waktu lampau ("yesterday", "last Sunday", "last week"): gunakan Verb 2 pada kalimat positif, namun kembalikan ke Verb 1 jika sudah ada "did" atau "didn\'t".',
        'Gunakan "either" pada akhir kalimat negatif ("I don\'t like..., either") dan "too" pada kalimat positif.'
      ],
      sumberResmi: [
        {
          title: "My Next Words Grade 6 - Student's Book (Kurikulum Merdeka)",
          publisher: 'EYLC Team, Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/my-next-words-grade-6-students-book-for-elementary-school'
        },
        {
          title: "Teacher's Book - My Next Words Grade 6",
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/teachers-book-my-next-words-grade-6'
        },
        {
          title: 'Grammar Reference: Past Simple & Health Vocabulary',
          publisher: 'British Council LearnEnglish Kids',
          url: 'https://learnenglishkids.britishcouncil.org/grammar-vocabulary'
        }
      ]
    }
  },
  {
    id: 'bahasa-jawa',
    name: 'Bahasa Jawa',
    shortName: 'B. Jawa',
    code: 'BJAWA',
    speechLang: 'id-ID',
    blockColor: '#946237',
    accentHex: '#704725',
    description: 'Modul 4 Pasinaon (Tantri Basa): Teks Informasi, Tembang Pangkur, Basa Rinengga, & Unggah-Ungguh.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Basa Jawa Kelas VI adhedhasar buku Tantri Basa Jawa Timur lan modul guru Kabupaten Sidoarjo nyakup 4 pasinaon pokok: mbedakake teks informasi (pawarta lan persuasi/pariwara), paugeran sarta nggancarake tembang macapat Pangkur, basa rinengga (paribasan, bebasan, saloka, panyandra, panyendhu), lan unggah-ungguh basa ngoko sarta krama kang trep.',
      modulBab: [
        {
          babTitle: 'Pasinaon 1: Teks Informasi (Pawarta, Persuasi, & Pariwara)',
          subtitle: 'Mbedakake Kabar Fakta Kedadeyan karo Ukara Ajakan',
          ringkasanBab:
            'Teks informasi nduweni ancas menehi kawruh utawa katrangan adhedhasar kasunyatan nyata (fakta objektif, dudu crita khayalan utawa panemu pribadi penulis).',
          materiDetail: [
            'Titikan utama teks informasi: isine wujud fakta nyata, ukarane lugas, gampang dimangerteni, lan ora ngemot panemu pribadi penulis.',
            'Teks Pawarta (Berita): ngabarake kedadeyan nyata kanthi unsur 5W+1H tanpa ngajak pamaca tumindak (tuladha: pawarta udan deres lan wit ambruk ing Sidoarjo).',
            'Teks Persuasi / Slogan: nduweni ancas ngajak, ngyakinake, utawa mbujuk pamaca supaya gelem nindakake tumindak becik (biasane ana tembung ajakan "Ayo...").',
            'Media Cetak teks informasi: koran, majalah, lan buku pelajaran. Media Elektronik: radhio, televisi, lan internet.'
          ],
          contohNyata: [
            {
              judul: 'Bedane Ukara Pawarta lan Persuasi',
              isi: 'Pawarta: "Wingi sore udan deres nyebabake wit ambruk ing Sidoarjo." | Persuasi: "Ayo kabeh murid kelas enem padha sregep sinau lan njaga karesikan!"'
            }
          ],
          rumusAtauAturan: [
            'Pawarta = menehi kabar fakta kedadeyan | Persuasi = ngajak lan ngyakinake pamaca.'
          ]
        },
        {
          babTitle: 'Pasinaon 2: Tembang Macapat & Tembang Pangkur',
          subtitle: 'Guru Gatra, Guru Wilangan, Guru Lagu, lan Nggancarake Tembang',
          ringkasanBab:
            'Ing kasusastran Jawa ana 11 jinis tembang macapat (Maskumambang, Mijil, Sinom, Kinanthi, Asmaradana, Gambuh, Dhandhanggula, Durma, Pangkur, Megatruh, lan Pocung) kang kaiket dening 3 paugeran baku.',
          materiDetail: [
            'Guru Gatra: cacahing larik utawa baris ing saben sak pada (bait).',
            'Guru Wilangan: cacahing wanda (suku kata) ing saben sak gatra/larik.',
            'Guru Lagu (dhong-dhinging swara): tibaning swara vokal (a, i, u, e, o) ing pungkasan saben gatra.',
            'Tembang Pangkur nduweni watak sereng, gagah, lan tegas kanggo ngandharake pitutur utawa pepenget. Cacahing larike ana 7 gatra saben sapada.',
            'Nggancarake tembang: kagiyatan ngowahi tembang macapat dadi karangan gancaran (prosa utawa ukara padinan biasa) supaya isi lan pitutur luhure luwih gampang dimangerteni.'
          ],
          contohNyata: [
            {
              judul: 'Ngetung Gatra Kapisan Tembang Pangkur',
              isi: '"Ming-kar-ming-ku-ring-ang-ka-ra" -> cacahe 8 wanda, swara pungkasan "a" = 8a.'
            }
          ],
          rumusAtauAturan: [
            'Paugeran Tembang Pangkur (7 Gatra): 8a - 11i - 8u - 7a - 12u - 8a - 8i.'
          ]
        },
        {
          babTitle: 'Pasinaon 3: Basa Rinengga',
          subtitle: 'Paribasan, Bebasan, Saloka, Panyandra, lan Panyendhu',
          ringkasanBab:
            'Basa rinengga yaiku basa kang dipaesi utawa dipacaki supaya katon luwih endah lan ngresepake. (Cathetan: teks pawarta ing koran nganggo basa lugas saengga ora klebu basa rinengga).',
          materiDetail: [
            'Paribasan: unen-unen kang ajeg panganggone, nduweni teges wantah (apa anane, ora ngemu surasa pepindhan). Tuladha: "Becik ketitik ala ketara" (tumindak becik lan ala mesthi bakal ketara tembe mburine), "Jer basuki mawa beya" (saben gegayuhan mbutuhake ragad utawa pangurbanan), "Adigang, adigung, adiguna" (ngendelake kekuwatan, kaluhuran/pangkat, lan kepinterane dhewe).',
            'Bebasan: unen-unen kang ajeg panganggone, nduweni teges entar (kiasan) ngemu pepindhan tumrap kahanan, sipat, utawa tumindake manungsa. Tuladha: "Ngundhuh wohing pakarti" (nampa piwales saka tumindake dhewe), "Kaya banyu karo lenga" (sedulur utawa wong loro kang ora bisa rukun).',
            'Saloka: unen-unen kang ajeg panganggone, nduweni teges entar (kiasan) kang ngemu pepindhan marang kewan utawa samubarang. Tuladha: "Kebo nusu gudel" (wong tuwa njaluk wuruk marang wong enom), "Gajah alingan suket teki" (wong gedhe utawa nduweni pangkat kang nyoba ndhelikake kaluputane nanging tetep ketara).',
            'Panyandra: ukara basa rinengga kanggo ngalembana (memuji) kaendahan perangan awak utawa alam (tuladha: "Alise nanggal sepisan" tegese njlirit mlengkung tipis endah kaya rembulan tanggal siji; "Drijine mucuk eri" tegese lincip alus). Kosok baline yaiku Panyendhu kanggo nyacad utawa nyemomi perangan awak/tumindak (tuladha: irunge pesek, lambene ndomble).'
          ],
          contohNyata: [
            {
              judul: 'Bedane Paribasan, Bebasan, lan Saloka',
              isi: 'Paribasan = teges wantah (Becik ketitik ala ketara) | Bebasan = kiasan kahanan/tumindak (Ngundhuh wohing pakarti) | Saloka = kiasan kewan/barang minangka pepindhan jejer (Kebo nusu gudel, Gajah alingan suket teki).'
            }
          ],
          rumusAtauAturan: [
            'Panyandra (memuji kaendahan) x Panyendhu (nyacad) | Adigang (kekuwatan), Adigung (kaluhuran/pangkat), Adiguna (kepinteran).'
          ]
        },
        {
          babTitle: 'Pasinaon 4: Unggah-Ungguh Basa Jawa',
          subtitle: 'Tata Krama Basa Ngoko lan Basa Krama Alus/Inggil',
          ringkasanBab:
            'Ngulinakake tata krama sopan santun lan nguri-uri budaya Jawa nalika guneman karo kanca sebaya, wong tuwa, utawa Bapak Ibu Guru tanpa nyampur ragam ngoko lan krama.',
          materiDetail: [
            'Basa Ngoko: digunakake nalika guneman karo kanca sabangku utawa kanca raket kang wis kulina.',
            'Basa Krama (Krama Alus): wajib digunakake siswa nalika matur marang Bapak Ibu Guru, wong tuwa, utawa tamu kang diajeni.',
            'Aturan Baku Krama Inggil: Tembung krama inggil MUNG kena kanggo ngurmati wong liya (Bapak, Ibu, Guru), ORA kena kanggo awak dhewe ("kula"). Kanggo awak dhewe kudu nganggo tembung krama lugu/madya (upamane: nedha, nginum, tilem, kesah, matur/sanjang), aja nganggo tembung ngoko.'
          ],
          contohNyata: [
            {
              judul: 'Tabel Tembung Ngoko -> Krama Lugu/Madya (Kanggo Kula) -> Krama Inggil (Kanggo Guru/Wong Tuwa)',
              isi: 'Mangan -> nedha (kula) / dhahar (Ibu/Bapak) | Ngombe -> nginum (kula) / ngunjuk (Bapak) | Turu -> tilem (kula) / sare (Bapak) | Lunga -> kesah (kula) / tindak (Guru) | Ngomong -> matur marang wong tuwa utawa sanjang (kula) / ngendika (Ibu Guru).'
            },
            {
              judul: 'Ukara Unggah-Ungguh Kang Trep',
              isi: '"Ibu sampun DHAHAR sekul pecel, dene kula sampun NEDHA." | "Bapak nembe NGUNJUK kopi, dene kula nembe NGINUM teh."'
            }
          ],
          rumusAtauAturan: [
            'Kanggo Bapak/Ibu/Guru: dhahar, ngunjuk, sare, tindak, ngendika. Kanggo "kula": nedha, nginum, tilem, kesah, matur.'
          ]
        }
      ],
      poinKunci: [
        'Teks pawarta = fakta 5W+1H (media cetak: koran/majalah/buku); Teks persuasi = ajakan ("Ayo...").',
        'Paugeran Macapat Pangkur: 7 gatra (8a - 11i - 8u - 7a - 12u - 8a - 8i); 11 tembang macapat Jawa.',
        'Paribasan (Becik ketitik ala ketara), Bebasan (Ngundhuh wohing pakarti), Saloka (Kebo nusu gudel, Gajah alingan suket teki), Panyandra (Alise nanggal sepisan) x Panyendhu.',
        'Unggah-ungguh: Bapak/Ibu/Guru = dhahar, ngunjuk, sare, tindak, ngendika; Kula = nedha, nginum, tilem, kesah, matur.'
      ],
      rumusAturan: [
        'Pangkur: 8a - 11i - 8u - 7a - 12u - 8a - 8i.',
        'Krama Inggil mligi kanggo ngurmati wong liya, ora kena kanggo awake dhewe ("kula").'
      ],
      polaPikir: [
        'Cek jejer (subjek) ukara unggah-ungguh: yen jejere "kula", aja milih dhahar/sare/ngunjuk lan aja dicampur ngoko.',
        'Yen ana jeneng kewan utawa barang minangka pepindhan ing wiwitan unen-unen (Kebo, Gajah), iku kalebu Saloka.'
      ],
      sumberResmi: [
        {
          title: 'Buku Tantri Basa Kelas VI SD/MI (Bahasa Jawa Jawa Timur)',
          publisher: 'Dinas Pendidikan Provinsi Jawa Timur',
          url: 'https://dindik.jatimprov.go.id/'
        },
        {
          title: 'Pelestarian Bahasa Daerah & Sastra Jawa',
          publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
          url: 'https://badanbahasa.kemdikbud.go.id/'
        },
        {
          title: 'Balai Bahasa Provinsi Jawa Timur (Kamus & Kesusastraan)',
          publisher: 'Kemendikbudristek Provinsi Jawa Timur',
          url: 'https://balaibahasajatim.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'btq',
    name: "Baca Tulis Al-Qur'an (BTQ)",
    shortName: 'BTQ',
    code: 'BTQ',
    speechLang: 'id-ID',
    blockColor: '#1f8a70',
    accentHex: '#14614e',
    description: "Modul 4 Bab: Mad Thabi'i, Mad Bertemu Hamzah/Sukun/Tasydid, Mad Khusus, & Surah Al-Qadr/Al-'Alaq.",
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        "Modul BTQ Kelas VI mengupas tuntas ilmu tajwid Hukum Bacaan Mad (Mad Thabi'i dan cabang Mad Far'i lengkap dengan jumlah harakat serta contoh lafaz mushaf Al-Qur'an) serta kajian mendalam Surah Al-Qadr dan Surah Al-'Alaq.",
      modulBab: [
        {
          babTitle: "Bab 1: Mad Thabi'i & Mad Bertemu Hamzah",
          subtitle: "Mad Asli (2 Harakat), Mad Wajib Muttasil, dan Mad Jaiz Munfasil",
          ringkasanBab:
            "Hukum Mad dibagi menjadi Mad Thabi'i (Asli) dan Mad Far'i (Cabang karena bertemu hamzah, sukun, tasydid, atau waqaf).",
          materiDetail: [
            "Mad Thabi'i (Mad Asli): Alif setelah fathah, Wau sukun setelah dhammah, atau Ya sukun setelah kasrah yang tidak bertemu hamzah, sukun, maupun tasydid -> dibaca panjang 2 harakat / 1 alif (contoh: قَالَ، يَقُوْلُ، لَيَطْغٰى، يَتَوَلّٰى).",
            "Mad Wajib Muttasil: Mad Thabi'i bertemu huruf Hamzah (ء) DALAM SATU KATA bersambung -> wajib dibaca panjang 4–5 harakat (contoh: جَاءَ، السَّمَاءُ، الشِّتَاءِ، الْمَلٰئِكَةُ).",
            "Mad Jaiz Munfasil: Mad Thabi'i bertemu huruf Hamzah (أ / إ) TERPISAH DI LAIN KATA -> boleh dibaca panjang 2, 4, atau 5 harakat (contoh: إِنَّا أَنْزَلْنٰهُ، كَلَّا إِنَّهَا)."
          ],
          contohNyata: [
            {
              judul: 'Cara Mudah Membedakan Wajib vs Jaiz',
              isi: 'Lihat posisi Hamzah: jika menyatu dalam satu kata (جَاءَ / الْمَلٰئِكَةُ) = Mad Wajib Muttasil. Jika terpisah di kata berikutnya (إِنَّا أَنْزَلْنٰهُ) = Mad Jaiz Munfasil.'
            }
          ],
          rumusAtauAturan: [
            "Mad Thabi'i = 2 harakat | Mad Wajib Muttasil = 4–5 harakat (1 kata) | Mad Jaiz Munfasil = lain kata."
          ]
        },
        {
          babTitle: 'Bab 2: Mad Bertemu Sukun, Tasydid, & Fawatihus Suwar',
          subtitle: "Mad Lazim Kilmi/Harfi, Mad 'Arid Lissukun, dan Mad Layyin",
          ringkasanBab:
            'Mengenal mad berharakat panjang 6 ketukan ketika bertemu tasydid atau sukun, huruf pembuka surah (Fawatihus Suwar), serta mad saat waqaf.',
          materiDetail: [
            'Mad Lazim Mutsaqqal Kilmi (6 harakat): Mad Thabi\'i bertemu huruf bertanda TASYDID (ـّ) dalam satu kata (contoh: وَلَا الضَّالِّيْنَ، الْحَاقَّةُ).',
            'Mad Lazim Mukhaffaf Kilmi (6 harakat): Mad Thabi\'i bertemu huruf bersukun asli dalam satu kata tanpa tasydid. Di seluruh Al-Qur\'an hanya terdapat pada kata آلْآنَ (aal-aana) dalam Surah Yunus ayat 51 dan 91.',
            'Mad Lazim Mutsaqqal Harfi / Harfi Musyba\' (6 harakat): Huruf pembuka surah (Fawatihus Suwar) dari kelompok نَقَصَ عَسَلُكُمْ (ن، ق، ص، ع، س، ل، ك، م) yang dieja tiga huruf dan diidghamkan (dilebur bertasydid ke huruf sesudahnya), contohnya huruf Lam pada الۤمّۤ dan huruf Sin pada طٰسۤمّۤ. (Jika dieja 3 huruf tanpa diidghamkan seperti huruf Mim di akhir الۤمّۤ disebut Mukhaffaf Harfi 6 harakat).',
            'Mad Lazim Mukhaffaf Harfi / Mad Thabi\'i Harfi (2 harakat): Huruf pembuka surah yang tergabung dalam kalimat حَيٌّ طَهُرَ (ح، ي، ط، هـ، ر) yang dieja dua huruf dan dibaca 2 harakat, contoh: طٰهٰ (Thaa Haa) dan huruf Ya pada يٰسۤ.',
            'Mad \'Arid Lissukun (2, 4, atau 6 harakat): Mad Thabi\'i diikuti huruf hidup yang disukunkan karena berhenti (waqaf) di akhir ayat (contoh: إِلٰهِ النَّاسِ، رَبِّ الْعَالَمِيْنَ).',
            'Mad Layyin / Lin (2, 4, atau 6 harakat): Wau sukun (وْ) atau Ya sukun (يْ) didahului harakat fathah lalu diikuti huruf hidup yang diwaqafkan (contoh: مِنْ خَوْفٍ، قُرَيْشٍ، الصَّيْفِ).'
          ],
          contohNyata: [
            {
              judul: 'Pengecualian Unik dalam Mushaf',
              isi: 'Mad Lazim Mukhaffaf Kilmi hanya ada pada kata آلْآنَ (QS Yunus: 51 & 91). Huruf pembuka surah 2 harakat ingat rumus: حَيٌّ طَهُرَ (seperti طٰهٰ); huruf 6 harakat diidghamkan: نَقَصَ عَسَلُكُمْ (Mutsaqqal Harfi).'
            }
          ],
          rumusAtauAturan: [
            'ح، ي، ط، هـ، ر = 2 harakat | ن، ق، ص، ع، س، ل، ك، م = 6 harakat | Tasydid dalam kata = 6 harakat (Mutsaqqal Kilmi).'
          ]
        },
        {
          babTitle: "Bab 3: Mad Khusus (Badal, 'Iwad, Silah, Tamkin, Farqi)",
          subtitle: 'Lima Hukum Mad Khusus dalam Ilmu Tajwid',
          ringkasanBab:
            'Mengidentifikasi ciri khas huruf Hamzah, tanwin fathah saat waqaf, Ha\' dhamir, pertemuan dua Ya, dan mad pembeda kalimat tanya.',
          materiDetail: [
            'Mad Badal (2 harakat): Hamzah bertemu huruf mad dalam satu kata, asalnya dua hamzah berurutan lalu hamzah kedua diganti huruf mad (contoh: اٰمَنُوْا، اُوْتُوْا، إِيْمَانًا).',
            'Mad \'Iwad (2 harakat): Berhenti (waqaf) pada akhir ayat berharakat fathatain (ـً) selain huruf ta\' marbuthah (ة) sehingga tanwin fathah dibaca fathah panjang 2 harakat (contoh: عَلِيْمًا حَكِيْمًا dibaca hakiimaa, اَفْوَاجًا dibaca afwaajaa).',
            'Mad Silah Qasirah (2 harakat): Huruf Ha\' dhamir (ـهٗ / ـهٖ) diapit dua huruf berharakat hidup dan TIDAK bertemu hamzah (contoh: لَهٗ مَا، إِنَّهٗ كَانَ).',
            'Mad Silah Tawilah (4–5 harakat): Ha\' dhamir diapit dua huruf berharakat hidup dan BERTEMU Hamzah pada kata berikutnya (contoh: بِهٖ أَحَدٌ، مَالَهٗ أَخْلَدَهٗ).',
            'Mad Tamkin (2 harakat): Pertemuan dua huruf Ya dalam satu kata, Ya pertama kasrah bertasydid (يِّ) dan Ya kedua sukun (يْ) (contoh: حُيِّيْتُمْ، النَّبِيِّيْنَ).',
            'Mad Farqi (6 harakat): Mad Badal (hamzah tanya/istifham) bertemu tasydid alif-lam untuk membedakan kalimat tanya dan kalimat berita (contoh: قُلْ آلذَّكَرَيْنِ). Dalam buku tajwid BTQ, bacaan Mad Farqi hanya terdapat di 4 tempat dalam Al-Qur\'an (QS Al-An\'am 143–144, Yunus 59, dan An-Naml 59).'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Kunci Cepat',
              isi: 'Ha\' dhamir tanpa hamzah = Qasirah (2h) | Ha\' dhamir + hamzah = Tawilah (4–5h) | Dua Ya = Tamkin | Fathatain waqaf selain ة = \'Iwad.'
            }
          ],
          rumusAtauAturan: [
            'Mad Farqi = 6 harakat (4 tempat di Al-Qur\'an, membedakan kalimat tanya dan kalimat berita).'
          ]
        },
        {
          babTitle: "Bab 4: Kajian Surah Al-Qadr & Surah Al-'Alaq",
          subtitle: 'Kandungan Ayat, Sejarah Wahyu Pertama, dan Tajwid Surah',
          ringkasanBab:
            'Memahami makna, jumlah ayat, sejarah turunnya, serta hukum tajwid pada Surah Al-Qadr (ke-97) dan Surah Al-\'Alaq (ke-96).',
          materiDetail: [
            'Surah Al-Qadr (surah ke-97, 5 ayat, Makkiyah): artinya Kemuliaan (malam Lailatul Qadar). Kemuliaan beribadah pada Lailatul Qadar lebih baik daripada seribu bulan (ayat 3: خَيْرٌ مِّنْ اَلْفِ شَهْرٍ).',
            'Pada ayat 4 Surah Al-Qadr, lafaz وَالرُّوْحُ (Ar-Ruh) yang turun bersama malaikat adalah Malaikat Jibril a.s. Kata الْمَلٰئِكَةُ mengandung Mad Wajib Muttasil; ayat 1 إِنَّا أَنْزَلْنٰهُ mengandung Mad Jaiz Munfasil.',
            'Ayat 5 penutup Surah Al-Qadr: سَلٰمٌ هِيَ حَتّٰى مَطْلَعِ الْفَجْرِ artinya "Sejahteralah (malam itu) sampai terbit fajar".',
            'Surah Al-\'Alaq (surah ke-96, 19 ayat, Makkiyah): artinya Segumpal Darah. Ayat 1–5 adalah WAHYU PERTAMA kepada Nabi Muhammad saw. di Gua Hira dengan kata pertama اِقْرَأْ (Iqra\' = Bacalah!) — mengajarkan pentingnya membaca dan menuntut ilmu dengan perantaraan pena/kalam (ayat 4: الَّذِيْ عَلَّمَ بِالْقَلَمِ).',
            'Ayat 3 Surah Al-\'Alaq (اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ) tidak mengandung hukum bacaan mad sama sekali. Ayat 5 berbunyi عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ (Dia mengajarkan manusia apa yang tidak diketahuinya).',
            'Ayat 6–19 mengecam manusia yang melampaui batas (seperti Abu Jahal yang melarang Nabi salat di sisi Ka\'bah), dan ditutup ayat 19: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ" (perintah bersujud dan mendekatkan diri kepada Allah).'
          ],
          contohNyata: [
            {
              judul: 'Cek Tajwid Ayat Pilihan Al-\'Alaq',
              isi: 'لَيَطْغٰى (ayat 6) & يَتَوَلّٰى (ayat 13) memiliki tanda fathah berdiri di huruf akhir -> hukum bacaannya Mad Thabi\'i (2 harakat). Ayat 3 اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ -> tidak ada bacaan mad.'
            }
          ],
          rumusAtauAturan: [
            'Al-Qadr = ke-97 (5 ayat, Kemuliaan, > 1000 bulan) | Al-\'Alaq = ke-96 (19 ayat, Segumpal Darah, wahyu pertama ayat 1–5).'
          ]
        }
      ],
      poinKunci: [
        'Wajib Muttasil (hamzah 1 kata, 4–5h), Jaiz Munfasil (hamzah lain kata), Mutsaqqal Kilmi (tasydid 1 kata, 6h).',
        'Mukhaffaf Kilmi pada آلْآنَ (6h); Fawatihus Suwar: حَيٌّ طَهُرَ (2h) vs نَقَصَ عَسَلُكُمْ (6h Mutsaqqal Harfi); Mad Farqi 4 tempat (6h).',
        'Surah Al-Qadr (97, 5 ayat): Lailatul Qadar > 1000 bulan, Ar-Ruh = Malaikat Jibril a.s., ayat 5 = sejahtera sampai terbit fajar.',
        'Surah Al-\'Alaq (96, 19 ayat): Wahyu pertama (1–5) perintah membaca & belajar dengan kalam; ayat 3 tanpa mad; ayat 19 wasjud waqtarib.'
      ],
      rumusAturan: [
        'Mad Badal = 2h | Mad \'Iwad = 2h | Silah Qasirah = 2h | Silah Tawilah = 4–5h | Tamkin = 2h | Farqi = 6h.'
      ],
      polaPikir: [
        'Periksa letak huruf hamzah, sukun, atau tasydid terhadap huruf mad sebelum menentukan nama hukum mad.',
        'Ingat ciri khas ayat-ayat Surah Al-Qadr dan Al-\'Alaq agar tidak tertukar terjemahan maupun hukum tajwidnya.'
      ],
      sumberResmi: [
        {
          title: "Al-Qur'an Digital Resmi Kemenag RI (Surah Al-Qadr & Al-'Alaq)",
          publisher: "Lajnah Pentashihan Mushaf Al-Qur'an Kemenag RI",
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: "Pedoman Ilmu Tajwid & Baca Tulis Al-Qur'an",
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://bimasislam.kemenag.go.id/'
        },
        {
          title: 'Portal Perbukuan Pendidikan Agama Islam',
          publisher: 'Kemendikbudristek & Kemenag RI',
          url: 'https://buku.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'ipas',
    name: 'IPAS',
    shortName: 'IPAS',
    code: 'IPAS',
    speechLang: 'id-ID',
    blockColor: '#2e8b57',
    accentHex: '#1f633d',
    description: 'Modul 4 Bab (Kemendikbud): Sistem Gerak, Sejarah & Pahlawan, 6 Benua Dunia, & Globalisasi.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul IPAS Kelas VI Semester Ganjil disusun 100% sesuai Buku Paket IPAS Kelas VI Kurikulum Merdeka Kemendikbudristek (Bab 1–4): sistem gerak manusia (rangka, sendi, otot, saraf, dan gangguannya), sejarah perjuangan bangsa Indonesia menuju dan mempertahankan kemerdekaan (termasuk pahlawan Jawa Timur & Sidoarjo), kondisi geografis enam benua di dunia, serta kerja sama antarnegara dan warisan budaya Indonesia yang mendunia.',
      modulBab: [
        {
          babTitle: 'Bab 1: Bagaimana Tubuh Kita Bergerak?',
          subtitle: 'Rangka, Sendi, Otot, Sistem Saraf, dan Kesehatan Sistem Gerak',
          ringkasanBab:
            'Gerak tubuh manusia dihasilkan oleh kerja sama terpadu antara rangka (alat gerak pasif), sendi (penghubung antartulang), otot (alat gerak aktif), dan sistem saraf sebagai pengendali.',
          materiDetail: [
            'Rangka (Alat Gerak Pasif): tulang tidak dapat bergerak sendiri tanpa otot. Fungsi rangka: menegakkan dan memberi bentuk tubuh, tempat melekatnya otot, serta melindungi organ vital (tengkorak melindungi otak; tulang rusuk dan dada melindungi jantung dan paru-paru).',
            'Sendi (Penghubung Antartulang): (1) Sendi Engsel: gerak satu arah (siku, lutut); (2) Sendi Peluru: gerak bebas ke segala arah (pangkal bahu dan pangkal paha); (3) Sendi Putar: gerak memutar (leher/tulang tengkorak dengan tulang atlas); (4) Sendi Pelana: gerak dua arah (pangkal ibu jari); (5) Sendi Geser: gerak bergeser sedikit (pergelangan tangan/kaki dan ruas tulang belakang).',
            'Otot (Alat Gerak Aktif): mampu berkontraksi (memendek dan menegang) serta berelaksasi (memanjang dan mengendur). Tiga jenis otot: Otot Lurik (melekat pada rangka, bekerja secara sadar), Otot Polos (pada organ dalam seperti lambung dan usus, bekerja tak sadar), dan Otot Jantung (khusus pada dinding jantung, bekerja terus-menerus tak sadar).',
            'Sistem Saraf: otak dan sumsum tulang belakang mengolah rangsangan dan mengirim sinyal perintah ke otot (gerak sadar dikendalikan otak; gerak refleks berpusat di sumsum tulang belakang untuk perlindungan cepat).',
            'Gangguan Sistem Gerak & Pencegahannya: Kelainan tulang belakang akibat kebiasaan duduk salah -> Skoliosis (melengkung ke samping S), Kifosis (membungkuk ke belakang), Lordosis (melengkung ke depan). Osteoporosis (pengeroposan tulang karena kekurangan kalsium), Rakitis (tulang melunak/bengkok berbentuk O atau X akibat kurang Vitamin D), Kram (otot mengejang tiba-tiba), Tetanus (infeksi bakteri Clostridium tetani). Jaga dengan duduk tegak, olahraga teratur, berjemur pagi (Vitamin D), serta makanan berkalsium.'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Sendi dan Contoh Tubuh',
              isi: 'Siku & lutut = Sendi Engsel | Bahu & paha = Sendi Peluru | Leher = Sendi Putar | Ibu jari = Sendi Pelana.'
            },
            {
              judul: 'Membedakan Kelainan Tulang Belakang',
              isi: 'Skoliosis = S (Samping) | Kifosis = bungkuk (Kura-kura/belakang) | Lordosis = terlalu maju ke depan.'
            }
          ],
          rumusAtauAturan: [
            'Alat Gerak Pasif = Tulang/Rangka | Alat Gerak Aktif = Otot | Pengendali = Sistem Saraf (Otak & Sumsum Tulang Belakang).'
          ]
        },
        {
          babTitle: 'Bab 2: Cerita tentang Indonesia Kita',
          subtitle: 'Kedatangan Bangsa Asing, Perlawanan, Proklamasi, & Pahlawan Sidoarjo/Nasional',
          ringkasanBab:
            'Mempelajari alasan kedatangan bangsa Eropa, perubahan strategi perlawanan dari kedaerahan ke pergerakan nasional, detik-detik Proklamasi 17 Agustus 1945, serta tokoh pahlawan yang berjasa mempertahankan kemerdekaan.',
          materiDetail: [
            'Kedatangan Bangsa Asing (Portugis, Spanyol, Belanda, Inggris): didorong mencari rempah-rempah bernilai tinggi (cengkih, pala, lada) dengan semboyan 3G: Gold (kekayaan), Glory (kejayaan), dan Gospel (penyebaran agama). Belanda mendirikan VOC dan melalui Gubernur Jenderal Johannes van den Bosch menerapkan sistem Tanam Paksa (Cultuurstelsel) yang menyengsarakan rakyat.',
            'Perlawanan Daerah & Pergerakan Nasional: perlawanan kedaerahan oleh Pangeran Diponegoro (Perang Jawa), Tuanku Imam Bonjol (Perang Padri), Pattimura (Maluku), dan Cut Nyak Dien (Aceh). Sejak Budi Utomo (1908) dan Sumpah Pemuda (28 Oktober 1928), perjuangan beralih melalui organisasi persatuan nasional dan pendidikan: Ki Hajar Dewantara mendirikan Taman Siswa (1922) dengan semboyan "Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani", R.A. Kartini dengan buku "Habis Gelap Terbitlah Terang", serta komponis W.R. Supratman pencipta lagu "Indonesia Raya" dan "Ibu Kita Kartini".',
            'Proklamasi Kemerdekaan 17 Agustus 1945: didahului Peristiwa Rengasdengklok (16 Agustus 1945, golongan muda mengamankan Soekarno-Hatta agar segera memproklamasikan kemerdekaan). Naskah dirumuskan di rumah Laksamana Tadashi Maeda, diketik oleh Sayuti Melik, bendera dijahit Ibu Fatmawati, dan dibacakan Ir. Soekarno didampingi Drs. Mohammad Hatta di Jalan Pegangsaan Timur No. 56 Jakarta.',
            'Mempertahankan Kemerdekaan & Tokoh Jawa Timur/Sidoarjo: KH. Hasyim Asy\'ari mencetuskan Resolusi Jihad (22 Oktober 1945); Bung Tomo membakar semangat arek-arek Suroboyo pada Pertempuran Surabaya 10 November 1945 (Hari Pahlawan); tokoh pejuang asal Jawa Timur HR. Mohammad Mangoendiprodjo serta pahlawan nasional Ir. H. Djuanda Kartawidjaja (namanya diabadikan sebagai Bandara Internasional Juanda di Sedati, Sidoarjo).'
          ],
          contohNyata: [
            {
              judul: 'Tokoh dan Peristiwa Kunci Menuju Kemerdekaan',
              isi: '1908 = Budi Utomo | 28 Okt 1928 = Sumpah Pemuda | 16 Agu 1945 = Rengasdengklok | 17 Agu 1945 = Proklamasi (Jl. Pegangsaan Timur No. 56) | 22 Okt 1945 = Resolusi Jihad | 10 Nov 1945 = Pertempuran Surabaya.'
            }
          ],
          rumusAtauAturan: [
            '3G Bangsa Eropa: Gold (Kekayaan), Glory (Kejayaan), Gospel (Penyebaran Agama).'
          ]
        },
        {
          babTitle: 'Bab 3: Pelesir Keliling Dunia',
          subtitle: 'Karakteristik Enam Benua di Dunia dan Pemanfaatan Kondisi Geografis',
          ringkasanBab:
            'Mengenal enam benua yang membentuk permukaan daratan Bumi serta bagaimana negara-negara dunia memanfaatkan kondisi geografisnya untuk kesejahteraan rakyat.',
          materiDetail: [
            'Enam Benua di Dunia (pembagian model enam benua di Buku IPAS Kelas VI): Benua Asia, Benua Afrika, Benua Amerika (terbagi Amerika Utara & Amerika Selatan), Benua Eropa, Benua Australia (Oseania), dan Benua Antartika.',
            'Ciri Khas Benua: Asia adalah benua terluas dan berpenduduk terbanyak di dunia (Indonesia terletak di Asia Tenggara); Afrika dijuluki Benua Hitam dengan Gurun Sahara terluas dan Sungai Nil terpanjang; Amerika membentang dari kutub utara ke selatan; Eropa memiliki banyak negara maju dan beriklim subtropis/sedang; Australia benua terkecil sekaligus satu negara; Antartika tertutup salju abadi di Kutub Selatan dan tidak dihuni penduduk tetap (hanya stasiun peneliti ilmiah).',
            'Pemanfaatan Kondisi Geografis Negara: Mesir memanfaatkan kesuburan lembah Sungai Nil untuk pertanian di tengah gurun; Jepang sebagai negara kepulauan di Cincin Api Pasifik (Ring of Fire) mengembangkan teknologi bangunan tahan gempa dan perikanan laut modern; Belanda membangun tanggul, sistem polder, dan kincir angin karena sebagian daratannya berada di bawah permukaan laut.'
          ],
          contohNyata: [
            {
              judul: 'Adaptasi Geografis Negara Lain',
              isi: 'Indonesia memanfaatkan letak silang strategis di jalur perdagangan dunia serta kekayaan laut dan tanah vulkanik subur untuk pertanian tropis.'
            }
          ],
          rumusAtauAturan: [
            'Terluas = Asia | Gurun Terluas = Afrika | Terkecil = Australia | Salju Abadi Tanpa Penduduk Tetap = Antartika.'
          ]
        },
        {
          babTitle: 'Bab 4: Indonesia dan Masyarakat Dunia',
          subtitle: 'Hubungan Antarnegara, Globalisasi, Kerja Sama ASEAN/PBB, & Warisan Budaya',
          ringkasanBab:
            'Indonesia menjalin hubungan saling menguntungkan dengan negara lain dalam perdagangan, organisasi internasional, serta melestarikan budaya Nusantara yang diakui dunia.',
          materiDetail: [
            'Hubungan Antarnegara & Globalisasi: tidak ada negara yang dapat memenuhi seluruh kebutuhannya sendiri. Menjual barang ke luar negeri disebut EKSPOR (kopi, kelapa sawit, tekstil -> mendatangkan devisa), sedangkan membeli barang dari luar negeri disebut IMPOR.',
            'Kerja Sama Internasional: Indonesia menjadi salah satu dari lima negara pendiri ASEAN (bersama Malaysia, Singapura, Thailand, Filipina melalui Deklarasi Bangkok 8 Agustus 1967) serta aktif dalam misi perdamaian PBB dan kerja sama UNESCO.',
            'Warisan Budaya Indonesia yang Diakui UNESCO: Batik, Wayang Kulit, Keris, Angklung, Tari Saman, Noken Papua, Kapal Pinisi, Sistem Irigasi Subak Bali, serta situs Candi Borobudur, Prambanan, dan Taman Nasional Komodo.',
            'Dampak Positif Globalisasi & Sikap Bijak Pelajar: kemajuan teknologi memudahkan siswa mengakses sumber belajar digital, kamus bahasa asing, dan berita dunia secara cepat. Sikap bijak kita: mencintai produk dalam negeri (seperti batik Sidoarjo) serta menyaring budaya asing sesuai nilai Pancasila.'
          ],
          contohNyata: [
            {
              judul: 'Ekspor vs Impor',
              isi: 'Ekspor = Barang KELUAR dari Indonesia ke luar negeri (mendatangkan devisa). Impor = Barang MASUK dari luar negeri ke Indonesia.'
            }
          ],
          rumusAtauAturan: [
            'Ekspor = jual ke luar negeri | Impor = beli dari luar negeri | Pendiri ASEAN = Deklarasi Bangkok 8 Agustus 1967.'
          ]
        }
      ],
      poinKunci: [
        'Rangka = alat gerak pasif; Otot = alat gerak aktif (kontraksi=memendek/menegang, relaksasi=memanjang; lurik, polos, jantung); Sendi = engsel, peluru, putar, pelana, geser.',
        'Kedatangan asing (3G, Tanam Paksa Van den Bosch), Budi Utomo 1908, Sumpah Pemuda 1928, Rengasdengklok -> Proklamasi 17 Agu 1945, & 10 Nov 1945.',
        'Enam Benua: Asia (terluas), Afrika (Gurun Sahara & Sungai Nil), Amerika, Eropa, Australia (terkecil), Antartika (kutub selatan).',
        'Ekspor-Impor, ASEAN (Deklarasi Bangkok 1967), Warisan Budaya UNESCO (Batik, Angklung, Wayang, Subak, Borobudur), & sikap bijak globalisasi.'
      ],
      rumusAturan: [
        'Skoliosis = melengkung ke samping (S) | Kifosis = bungkuk | Lordosis = melengkung ke depan.',
        'Ekspor = keluar negeri | Impor = masuk dari luar negeri.'
      ],
      polaPikir: [
        'Pada soal sistem gerak, bedakan dengan teliti fungsi tulang (pasif/pelindung), sendi (arah gerak), otot (aktif/kontraksi), dan saraf (otak=sadar, sumsum tulang belakang=refleks).',
        'Pada soal sejarah kemerdekaan, urutkan peristiwa secara kronologis sebelum dan sesudah Proklamasi 17 Agustus 1945.'
      ],
      sumberResmi: [
        {
          title: 'Buku Ilmu Pengetahuan Alam dan Sosial (IPAS) Kelas VI SD',
          publisher: 'Amalia Fitri dkk., Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/ilmu-pengetahuan-alam-dan-sosial-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Buku Panduan Guru IPAS Kelas VI SD (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-ilmu-pengetahuan-alam-dan-sosial-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Warisan Budaya Takbenda Indonesia (UNESCO & Kemendikbud)',
          publisher: 'Direktorat Jenderal Kebudayaan Kemendikbudristek',
          url: 'https://warisanbudaya.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Matematika',
    code: 'MAT',
    speechLang: 'id-ID',
    blockColor: '#d97706',
    accentHex: '#a15303',
    description: 'Modul 3 Bab (Kemendikbud): Perkalian & Pembagian Pecahan, Bilangan Desimal, & Rasio.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Matematika Kelas VI Semester Ganjil mengacu pada buku paket resmi Kemendikbudristek (Bab 1 Pecahan & Desimal dan Bab 2 Rasio): membimbing siswa menguasai perkalian dan pembagian pecahan, konversi serta perbandingan bilangan desimal, dan pemecahan masalah nyata menggunakan rasio bagian terhadap bagian, bagian terhadap keseluruhan, maupun rasio satuan.',
      modulBab: [
        {
          babTitle: 'Bab 1: Perkalian & Pembagian Pecahan',
          subtitle: 'Teknik Penyederhanaan Silang dan Aturan Kebalikan Pembagian Pecahan',
          ringkasanBab:
            'Menghitung perkalian bilangan asli dengan pecahan serta pembagian pecahan dan bilangan asli menggunakan bilangan kebalikan secara tepat.',
          materiDetail: [
            'Perkalian Bilangan Asli dengan Pecahan: kalikan bilangan asli dengan pembilang, sedangkan penyebut tetap. Jika penyebut dan bilangan asli memiliki faktor persekutuan, sederhanakan (coret silang) terlebih dahulu agar hitungan lebih mudah.',
            'Mengubah Pecahan Biasa menjadi Pecahan Campuran: bagi pembilang dengan penyebut (contoh: $15/4 = 3$ sisa $3$, sehingga menjadi $3\\ 3/4$).',
            'Pembagian Pecahan dengan Bilangan Asli ($a/b \\div c$): ubah bilangan asli $c$ menjadi $c/1$, lalu kalikan dengan bilangan kebalikannya: $(a/b) \\times (1/c)$.',
            'Pembagian Bilangan Asli dengan Pecahan ($a \\div b/c$): ubah operasi bagi menjadi kali dan balik pembilang-penyebut pecahannya: $a \\times (c/b)$.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Perkalian Coret Silang ($3/8 \\times 12$)',
              isi: 'Bagi $8$ dan $12$ dengan FPB $4$ -> menjadi $3/2 \\times 3 = 9/2 = 4\\ 1/2$.'
            },
            {
              judul: 'Contoh Pembagian dengan Pecahan ($6 \\div 3/4$)',
              isi: '$6 \\div 3/4 = 6 \\times 4/3 = 24/3 = 8$ gelas.'
            }
          ],
          rumusAtauAturan: [
            'Perkalian: $a \\times (b/c) = (a \\times b) / c$.',
            'Pembagian: $(a/b) \\div c = (a/b) \\times (1/c)$ | $a \\div (b/c) = a \\times (c/b)$.'
          ]
        },
        {
          babTitle: 'Bab 2: Bilangan Desimal & Perbandingannya',
          subtitle: 'Nilai Tempat, Konversi Pecahan ke Desimal, & Mengurutkan Bilangan',
          ringkasanBab:
            'Memahami nilai tempat di belakang koma serta menyamakan bentuk pecahan dan desimal sebelum membandingkan atau melakukan operasi hitung.',
          materiDetail: [
            'Nilai Tempat pada "3,4": angka 3 menempati nilai tempat SATUAN, angka 4 di belakang koma menempati PERSEPULUHAN ($4/10$). Angka kedua di belakang koma menempati PERSERATUSAN ($/100$), dan angka ketiga PERSERIBUAN ($/1.000$).',
            'Mengubah Pecahan ke Desimal: ubah penyebutnya menjadi 10, 100, atau 1.000 (contoh: $3/5 = 6/10 = 0,6$; $4/5 = 8/10 = 0,8$; $1/4 = 25/100 = 0,25$).',
            'Mengubah Desimal ke Pecahan Campuran: $2,5 = 25/10 = 5/2 = 2\\ 1/2$.',
            'Membandingkan & Mengurutkan Desimal dan Pecahan: bandingkan angka depan koma dulu, lalu persepuluhan ($4,7 > 4,2$ karena $7 > 2$), kemudian perseratusan. Urutan $1,8; 0,9; 2,4; 1,2$ dari terkecil adalah $0,9 ; 1,2 ; 1,8 ; 2,4$. Untuk membandingkan $0,5$ dan $1/4$, samakan menjadi $0,50 > 0,25$.'
          ],
          contohNyata: [
            {
              judul: 'Operasi Campuran Pecahan & Desimal',
              isi: 'Hitung $2 \\times 3/4 + 0,5$: selesaikan perkalian dahulu $2 \\times 3/4 = 6/4 = 1,5$, lalu $1,5 + 0,5 = 2,0$. Penjumlahan: $4/5 + 0,6 = 0,8 + 0,6 = 1,4$.'
            }
          ],
          rumusAtauAturan: [
            '$1/2 = 0,5$ | $1/4 = 0,25$ | $3/4 = 0,75$ | $1/5 = 0,2$ | $3/5 = 0,6$ | $4/5 = 0,8$.'
          ]
        },
        {
          babTitle: 'Bab 3: Rasio, Rasio Satuan, & Perbandingan Senilai',
          subtitle: 'Konsep Rasio, Menyamakan Satuan Sejenis, Rasio Total, & Rasio Selisih',
          ringkasanBab:
            'Rasio membandingkan dua besaran atau lebih dalam bentuk paling sederhana menggunakan FPB, baik untuk besaran sejenis maupun besaran berbeda jenis pada rasio satuan.',
          materiDetail: [
            'Konsep, Urutan, & Kesamaan Rasio Senilai: Penulisan rasio mengikuti urutan yang ditanyakan ("rasio air terhadap sirup" = air di depan, $4 : 1$). Sederhanakan dengan FPB (contoh: $12 : 18 \\div 6 = 2 : 3$). Mencari suku belum diketahui pada rasio senilai ($2 : 3 = 8 : n$): $8 \\div 2 = 4$, maka $n = 3 \\times 4 = 12$.',
            'Menyamakan Satuan Besaran Sejenis: Jika dua besaran bertipe sama masih berbeda satuan, WAJIB disamakan satuannya dahulu! Contoh: 45 menit dibanding $1,5\\text{ jam} \\implies 45 : 90 = 1 : 2$; 30 detik dibanding 2 menit $\\implies 30 : 120 = 1 : 4$.',
            'Rasio Bagian terhadap Keseluruhan: Hitung jumlah total seluruh item dahulu! (Misal 6 apel + 9 jeruk = 15 total -> rasio apel terhadap seluruh buah = $6 : 15 = 2 : 5$; 16 bola + 24 bulutangkis = 40 -> $24 : 40 = 3 : 5$).',
            'Rasio Satuan & Diketahui Satu Bagian: Cari nilai untuk 1 satuan dahulu (contoh: harga 5 buku Rp20.000 -> 1 buku Rp4.000 -> 8 buku Rp32.000; 120 km / 3 liter = 40 km/liter; mesin 180 lembar / 3 menit = 60 lembar/menit -> 5 menit = 300 lembar). Jika diketahui satu bagian (ayam : bebek = $7 : 4$, ayam 35 -> bebek = $(4/7) \\times 35 = 20$).'
          ],
          contohNyata: [
            {
              judul: 'Rumus Rasio Diketahui Jumlah & Diketahui Selisih',
              isi: 'Diketahui Jumlah (Laki : Perempuan = $2 : 3$, total 25 siswa) -> Laki = $[2 / (2+3)] \\times 25 = 10$ siswa. Diketahui Selisih (Kakak : Adik = $5 : 3$, selisih 6 tahun) -> Kakak = $[5 / (5-3)] \\times 6 = 15$ tahun.'
            }
          ],
          rumusAtauAturan: [
            'Diketahui Jumlah = $[Rasio\\ Ditanya / (Jumlah\\ Rasio)] \\times Total$ | Diketahui Selisih = $[Rasio\\ Ditanya / (Selisih\\ Rasio)] \\times Selisih$.',
            'Diketahui Satu Bagian: Nilai Ditanya = $(Rasio\\ Ditanya / Rasio\\ Diketahui) \\times Nilai\\ Diketahui$.'
          ]
        }
      ],
      poinKunci: [
        'Perkalian pecahan memakai coret silang bila ada faktor sama; pembagian pecahan memakai bilangan kebalikan.',
        'Pada desimal, angka pertama di belakang koma adalah persepuluhan ($/10$) dan angka kedua perseratusan ($/100$); samakan bentuk saat membandingkan.',
        'Untuk besaran bertipe sama (waktu/panjang/berat), samakan satuannya dahulu (1 jam = 60 menit; 1 menit = 60 detik) lalu sederhanakan dengan FPB.',
        'Kuasai 4 tipe rasio: kesamaan senilai ($2:3 = 8:n$), rasio satuan, bagian terhadap keseluruhan, diketahui jumlah/selisih/satu bagian.'
      ],
      rumusAturan: [
        '$(a/b) \\div c = (a/b) \\times (1/c)$ | $a \\div (b/c) = a \\times (c/b)$.',
        '1 jam = 60 menit | 1 menit = 60 detik.'
      ],
      polaPikir: [
        'Selalu periksa apakah soal menanyakan perbandingan terhadap "pasangannya" atau terhadap "SELURUH jumlah" (jangan lupa menjumlahkan totalnya!).',
        'Ubah pecahan dan desimal ke bentuk sejenis sebelum membandingkan atau menjumlahkan.'
      ],
      sumberResmi: [
        {
          title: 'Buku Matematika SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Dicky Susanto dkk., Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/matematika-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Buku Panduan Guru Matematika SD/MI Kelas VI',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-matematika-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Modul Belajar Numerasi Sekolah Dasar',
          publisher: 'Direktorat Sekolah Dasar Kemendikbudristek',
          url: 'https://ditpsd.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'pai',
    name: 'Pendidikan Agama Islam (PAI)',
    shortName: 'PAI & BP',
    code: 'PAI',
    speechLang: 'id-ID',
    blockColor: '#059669',
    accentHex: '#047857',
    description: 'Modul 4 Bab: Surah Ad-Duha, Asmaulhusna, Akhlak & Berbagi, serta Khulafaur Rasyidin.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul PAI dan Budi Pekerti Kelas VI Semester Ganjil memadukan buku paket Kemendikbudristek dan modul guru Kabupaten Sidoarjo: mendalami pesan Surah Ad-Duha, empat Asmaulhusna indah, akhlak memaafkan serta berbuat baik kepada tetangga (muslim & nonmuslim), perbedaan infak-sedekah-hadiah, serta keteladanan Khalifah Abu Bakar As-Siddiq dan Khalifah Umar bin Khattab.',
      modulBab: [
        {
          babTitle: 'Bab 1: Mengkaji Surah Ad-Duha',
          subtitle: 'Pesan Harapan, Kasih Sayang kepada Yatim, dan Bersyukur',
          ringkasanBab:
            'Surah Ad-Duha adalah surah ke-93 dalam Al-Qur\'an yang terdiri atas 11 ayat, tergolong surah Makkiyah, dan diturunkan setelah Surah Al-Fajr untuk meneguhkan hati Nabi Muhammad saw.',
          materiDetail: [
            'Ayat 3: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلٰى" (Tuhanmu tidak meninggalkan engkau dan tidak pula membencimu).',
            'Ayat 6–8: Allah mengingatkan nikmat perlindungan saat Nabi yatim, petunjuk ketika bingung, dan kecukupan ketika berada dalam kekurangan.',
            'Ayat 9 & 10: "فَاَمَّا الْيَتِيْمَ فَلَا تَقْهَرْ ۝ وَاَمَّا السَّاۤىِٕلَ فَلَا تَنْهَرْ" -> melarang berlaku sewenang-wenang terhadap anak yatim dan melarang menghardik/membentak orang yang meminta-minta.',
            'Ayat 11 (Penutup): "وَاَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ" -> perintah senantiasa mensyukuri dan menyebut nikmat pemberian Allah Swt. (tahaddus bin ni\'mah).'
          ],
          contohNyata: [
            {
              judul: 'Penerapan di Sekolah',
              isi: 'Menyayangi teman yatim, berbicara lembut kepada siapa saja yang meminta bantuan, serta selalu mengucapkan Alhamdulillah atas rezeki maupun ilmu.'
            }
          ],
          rumusAtauAturan: [
            'Al-Yatiima falaa taqhar = jangan sewenang-wenang pada anak yatim | As-Saa\'ila falaa tanhar = jangan membentak peminta.'
          ]
        },
        {
          babTitle: 'Bab 2: Meneladani Empat Asmaulhusna',
          subtitle: "Al-Ghaffaar, Al-'Afuw, Al-Waahid, dan As-Shamad",
          ringkasanBab:
            'Mengenal arti masing-masing sifat mulia Allah Swt. beserta pengamalannya dalam sikap sehari-hari.',
          materiDetail: [
            'Al-Ghaffaar (Yang Maha Pengampun): Allah menutup dan mengampuni dosa-dosa hamba-Nya yang bersungguh-sungguh bertaubat.',
            'Al-\'Afuw (Yang Maha Pemaaf): Allah menghapuskan dosa hamba secara total seolah-olah kesalahan itu tidak pernah terjadi. Diteladani dengan ikhlas memaafkan kesalahan teman tanpa menyimpan dendam.',
            'Al-Waahid (Yang Maha Esa / Tunggal): satu-satunya Tuhan yang berhak disembah, tidak bersekutu, tidak beranak, dan tidak diperanakkan. Diteladani dengan bertauhid dan menjauhi perbuatan syirik.',
            'As-Shamad (Yang Maha Dibutuhkan / Tempat Bergantung): seluruh makhluk membutuhkan Allah, sedangkan Allah tidak membutuhkan siapa pun. Diteladani dengan selalu berdoa memohon pertolongan kepada Allah serta gemar membantu sesama yang membutuhkan.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Al-Ghaffaar vs Al-\'Afuw',
              isi: 'Al-Ghaffaar = mengampuni dan menutupi dosa | Al-\'Afuw = memaafkan sekaligus menghapus total bekas dosa.'
            }
          ],
          rumusAtauAturan: [
            'Al-Ghaffaar (Pengampun) · Al-\'Afuw (Pemaaf/Penghapus Dosa) · Al-Waahid (Maha Esa) · As-Shamad (Tempat Bergantung).'
          ]
        },
        {
          babTitle: 'Bab 3: Akhlak Bertetangga, Toleransi, & Amalan Berbagi',
          subtitle: 'Hidup Damai dengan Sesama serta Beda Infak, Sedekah, dan Hadiah',
          ringkasanBab:
            'Kesempurnaan iman diwujudkan melalui akhlak damai kepada tetangga dan semangat berbagi harta maupun kebaikan secara ikhlas.',
          materiDetail: [
            'Hadis Riwayat Bukhari & Muslim: Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berbuat baik dan memuliakan tetangganya (menjenguk saat sakit, mendoakan, membantu).',
            'QS Al-Mumtahanah ayat 8: Terhadap tetangga maupun teman nonmuslim yang tidak memerangi umat Islam, kita wajib berbuat baik, bersikap adil, bertoleransi, dan bekerja sama dalam kebaikan sosial.',
            'INFAK: mengeluarkan harta atau uang di jalan Allah untuk kemaslahatan umat (misalnya infak masjid atau panti asuhan).',
            'SEDEKAH: pemberian sukarela yang ikhlas semata mengharap rida Allah dengan cakupan lebih luas, baik berupa harta benda maupun non-harta (senyum ramah, tenaga, dan ilmu bermanfaat).',
            'HADIAH: pemberian berupa barang secara sukarela untuk menghormati, mengapresiasi, atau menyenangkan hati penerima (misalnya kado ulang tahun atau penghargaan prestasi).'
          ],
          contohNyata: [
            {
              judul: 'Hikmah Berbagi',
              isi: 'Infak, sedekah, dan hadiah tidak membuat harta habis dan jatuh miskin, melainkan membersihkan sifat kikir, mempererat silaturahmi, dan melipatgandakan pahala serta keberkahan rezeki.'
            }
          ],
          rumusAtauAturan: [
            'Infak = harta/materi | Sedekah = harta & non-harta (senyum/tenaga/ilmu) | Hadiah = penghormatan/penghargaan.'
          ]
        },
        {
          babTitle: 'Bab 4: Jasa Khulafaur Rasyidin (Abu Bakar & Umar)',
          subtitle: 'Khalifah Abu Bakar As-Siddiq r.a. dan Khalifah Umar bin Khattab r.a.',
          ringkasanBab:
            'Mempelajari keteladanan dua khalifah pertama setelah wafatnya Nabi Muhammad saw. yang jujur, dermawan, tegas, adil, dan sederhana.',
          materiDetail: [
            'Abu Bakar As-Siddiq r.a. (Khalifah ke-1, 11–13 H / 632–634 M): nama lengkap Abdullah bin Abu Quhafah (sebelum masuk Islam bernama Abdul Ka\'bah, juga dikenal dengan julukan mulia Atiq). Gelar "As-Siddiq" (yang membenarkan) diberikan ketika beliau langsung membenarkan peristiwa Isra\' dan Mi\'raj Nabi. Beliau terkenal lembut hati dan dermawan.',
            'Jasa Besar Abu Bakar: menyetujui usulan Umar bin Khattab setelah banyak penghafal Al-Qur\'an gugur pada Perang Yamamah, lalu menugaskan Zaid bin Tsabit mengumpulkan & membukukan ayat Al-Qur\'an dalam satu mushaf, serta menumpas gerakan murtad (Perang Riddah) dan nabi palsu Musailamah Al-Kazzab.',
            'Umar bin Khattab r.a. (Khalifah ke-2, 13–23 H / 634–644 M): bergelar "Al-Faruq" (pemisah tegas antara yang hak/benar dan batil/salah) dan menjadi pemimpin pertama yang memakai gelar resmi "Amirul Mukminin" menggantikan sebutan "Khalifatu Khalifati Rasulillah".',
            'Jasa Besar Umar: menetapkan sistem penanggalan Kalender Hijriah (dimulai dari peristiwa hijrah Nabi) serta melembagakan dan mengembangkan Baitul Mal secara formal dan teratur untuk mengelola keuangan negara dan bantuan rakyat miskin. Beliau sangat tegas, adil, pemberani, sederhana, dan sering berkeliling malam hari di Kota Madinah membantu rakyatnya yang kelaparan.'
          ],
          contohNyata: [
            {
              judul: 'Teladan di Sekolah',
              isi: 'Ketua kelas yang adil, jujur menyampaikan hasil musyawarah, dan berani menegakkan tata tertib tanpa pilih kasih meneladani Abu Bakar dan Umar.'
            }
          ],
          rumusAtauAturan: [
            'Abu Bakar = As-Siddiq, Penghimpunan Mushaf Al-Qur\'an (Zaid bin Tsabit), Perang Riddah | Umar = Al-Faruq, Amirul Mukminin, Kalender Hijriah, Baitul Mal.'
          ]
        }
      ],
      poinKunci: [
        'QS Ad-Duha (93, 11 ayat): turun setelah Al-Fajr; larangan menyakiti anak yatim dan membentak peminta; syukuri nikmat Allah.',
        'Asmaulhusna: Al-Ghaffaar (Pengampun), Al-\'Afuw (Pemaaf penghapus dosa), Al-Waahid (Maha Esa), As-Shamad (Tempat Bergantung).',
        'Infak (harta) vs Sedekah (harta & non-harta seperti senyum) vs Hadiah (penghargaan/kado ulang tahun); QS Al-Mumtahanah: 8 (berbuat baik & adil kepada tetangga nonmuslim).',
        'Abu Bakar As-Siddiq (11–13 H, mushaf Al-Qur\'an bersama Zaid bin Tsabit) & Umar bin Khattab (13–23 H, Al-Faruq, Amirul Mukminin, Hijriah, Baitul Mal).'
      ],
      rumusAturan: [
        'Keimanan sejati = kesalehan ibadah kepada Allah + akhlak mulia kepada sesama manusia.'
      ],
      polaPikir: [
        'Bedakan jasa kedua khalifah: penghimpunan mushaf Al-Qur\'an (Abu Bakar) vs penetapan kalender Hijriah dan pelembagaan Baitul Mal (Umar).'
      ],
      sumberResmi: [
        {
          title: 'Buku PAI dan Budi Pekerti Kelas VI SD (Kurikulum Merdeka)',
          publisher: 'Nazirwan & Kholili Abdullah, Kemendikbudristek & Kemenag RI',
          url: 'https://buku.kemdikbud.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-sd-kelas-vi'
        },
        {
          title: "Al-Qur'an Digital Kemenag RI (Surah Ad-Duha & Al-Mumtahanah)",
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Portal Pendidikan Agama Islam Kementerian Agama RI',
          publisher: 'Direktorat PAI Kemenag RI',
          url: 'https://pendis.kemenag.go.id/'
        }
      ]
    }
  },
  {
    id: 'pjok',
    name: 'PJOK',
    shortName: 'PJOK',
    code: 'PJOK',
    speechLang: 'id-ID',
    blockColor: '#dc2626',
    accentHex: '#991b1b',
    description: 'Modul 5 Bab (Kemendikbud): Permainan Invasi, Bola Voli, Rounders/Kasti, Pencak Silat, & Senam Lantai.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul PJOK Kelas VI Semester Ganjil disusun sesuai Buku Panduan Guru PJOK Kelas VI Kurikulum Merdeka Kemendikbudristek: membahas variasi dan kombinasi pola gerak dasar pada permainan invasi (bola tangan modifikasi), permainan net (bola voli), permainan lapangan (rounders/kasti), bela diri pencak silat, dan gerak dominan senam lantai beserta faktor keselamatan.',
      modulBab: [
        {
          babTitle: 'Bab 1: Permainan Invasi (Bola Tangan Modifikasi)',
          subtitle: 'Formasi Berbanjar, Lemparan Atas Kepala, dan Menggiring Berbelok',
          ringkasanBab:
            'Melatih variasi dan kombinasi gerak dasar melempar, menangkap, dan menggiring bola dalam permainan invasi modifikasi untuk sekolah dasar.',
          materiDetail: [
            'Formasi Berbanjar (Passing Run): siswa berbaris memanjang ke belakang, siswa paling depan melempar bola ke belakang lalu segera berlari berpindah ke ujung barisan belakang.',
            'Lemparan Atas Kepala (Overhead Pass): memegang bola dengan kedua tangan di atas kepala lalu melempar lurus tanpa memantul ke tanah -> melatih kekuatan otot lengan dan konsentrasi menangkap bola atas.',
            'Menggiring Bola (Dribbling) Mengitari Kerucut (Cone): menggiring bola sambil berlari berbelok-belok melewati deretan rintangan -> melatih kelincahan bergerak dan kontrol bola saat berbelok arah.',
            'Tujuan Modifikasi Aturan Bola Tangan SD: memudahkan penguasaan teknik dasar dan membuat seluruh siswa aktif bermain bersama.'
          ],
          contohNyata: [
            {
              judul: 'Fokus Latihan Invasi',
              isi: 'Berbanjar = kerja sama umpan & lari; Lemparan atas kepala = kekuatan lengan; Zig-zag kerucut = kelincahan dan kontrol bola.'
            }
          ],
          rumusAtauAturan: [
            'Seluruh aktivitas permainan invasi menjunjung kerja sama tim dan sportivitas (fair play).'
          ]
        },
        {
          babTitle: 'Bab 2: Permainan Net (Bola Voli)',
          subtitle: 'Passing Bawah, Passing Atas, Servis Bawah, & Servis Atas',
          ringkasanBab:
            'Menguasai empat teknik dasar permainan bola voli dan modifikasi latihan bertahap bagi siswa kelas VI.',
          materiDetail: [
            'Passing Bawah: kedua lengan lurus dirapatkan di depan badan untuk menerima servis lawan atau bola rendah. Sikap tubuh yang benar: kedua lutut sedikit ditekuk mengeper dan badan agak condong ke depan.',
            'Passing Atas (Set): jari-jari kedua tangan dibuka membentuk setengah lingkaran seperti mangkuk di atas kepala untuk mendorong bola ke atas sebagai umpan bagi penyerang (spiker).',
            'Servis Bawah: teknik servis paling mudah bagi pemula SD; bola dipegang tangan non-dominan lalu dipukul dari bawah ayunan tangan dominan.',
            'Servis Atas: bola dilambungkan tinggi di atas kepala lalu dipukul keras dari belakang atas -> laju bola lebih keras, cepat, dan menukik tajam ke area lawan.',
            'Modifikasi Voli Kelas VI (boleh menangkap bola terlebih dahulu lalu maksimal 2 sentuhan passing sebelum diseberangkan): membantu siswa menguasai teknik passing secara bertahap dan benar.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Passing Bawah vs Passing Atas',
              isi: 'Bola datang rendah/servis -> Passing Bawah (lengan rapat, lutut mengeper). Umpan bola tinggi untuk serangan -> Passing Atas (jari membentuk mangkuk).'
            }
          ],
          rumusAtauAturan: [
            'Pemula = Servis Bawah | Servis Menukik Cepat = Servis Atas.'
          ]
        },
        {
          babTitle: 'Bab 3: Permainan Lapangan (Rounders & Kasti)',
          subtitle: 'Lemparan Mendatar, Menangkap Bola Tanah, Pegangan Pemukul, & Memukul Mandiri',
          ringkasanBab:
            'Variasi gerak dasar melempar, menangkap, memegang tongkat pemukul, dan memukul bola dalam permainan lapangan.',
          materiDetail: [
            'Lemparan Bola Mendatar: arah lintasan bola lurus cepat sejajar dada atau bahu.',
            'Menangkap Bola Menggelinding Menyusur Tanah: sikap badan jongkok atau membungkuk rendah dengan kedua telapak tangan dekat permukaan tanah menghadap ke depan.',
            'Cara Memegang Tongkat Pemukul (Grip): kedua tangan memegang bagian pegangan pemukul secara rapat dan berdekatan.',
            'Latihan Memukul Mandiri (Self-Toss): melambungkan bola ke atas menggunakan satu tangan sendiri lalu memukulnya dengan tongkat pemukul menggunakan tangan lainnya.'
          ],
          contohNyata: [
            {
              judul: '5 Variasi Lemparan Rounders',
              isi: 'Melambung (tinggi), Mendatar (sejajar dada/bahu), Rendah, Menggelinding menyusur tanah, dan Lemparan khusus pelambung (pitcher).'
            }
          ],
          rumusAtauAturan: [
            'Pegangan pemukul yang benar = kedua tangan rapat berdekatan di gagang pemukul.'
          ]
        },
        {
          babTitle: 'Bab 4: Bela Diri Pencak Silat',
          subtitle: 'Kuda-Kuda, Tendangan, Elakan Tanpa Kontak, & Kombinasi Tangkisan',
          ringkasanBab:
            'Menguasai teknik dasar serangan kaki, belaan menghindar (elakan), dan kombinasi tangkisan dengan pukulan dalam pencak silat.',
          materiDetail: [
            'Kuda-Kuda: sikap menapakkan kaki secara kuat dan seimbang sebagai dasar tumpuan serangan maupun belaan.',
            'Tendangan Depan (Lurus): mengangkat kaki lurus ke depan dengan perkenaan pada pangkal jari-jari kaki bagian dalam.',
            'Tendangan Samping (Tendangan T): badan dimiringkan ke samping lalu meluruskan tungkai menggunakan bagian sisi luar telapak kaki (pisau kaki) atau tumit.',
            'Elakan (menghindar TANPA kontak fisik dengan lawan): Elakan Bawah (merendah/jongkok menghindari serangan kepala atau dada atas), Elakan Atas (melompat mengangkat kedua kaki menghindari sapuan atau tendangan bawah), dan Elakan Samping (menggeser badan ke kiri/kanan menghindari serangan lurus dari depan).',
            'Kombinasi Tangkisan & Pukulan: menangkis serangan dari dalam ke luar (tangkisan luar) lalu segera membalas pukulan depan tinju. Dalam ujian jurus dasar (kuda-kuda tengah -> tangkisan silang tinggi -> pukulan ketok), sikap mental wajib fokus, tenang, bertenaga, dan seimbang.'
          ],
          contohNyata: [
            {
              judul: 'Logika Arah Elakan',
              isi: 'Serangan mengarah ke ATAS (kepala) -> badan turun (ELAKAN BAWAH). Serangan mengarah ke BAWAH (kaki) -> melompat mengangkat kaki (ELAKAN ATAS).'
            }
          ],
          rumusAtauAturan: [
            'Elakan = menghindar tanpa menyentuh tubuh lawan | Tangkisan = membendung serangan dengan kontak lengan atau kaki.'
          ]
        },
        {
          babTitle: 'Bab 5: Gerak Dominan Senam Lantai',
          subtitle: 'Handstand, Guling Lenting, Meroda, dan Keselamatan Matras',
          ringkasanBab:
            'Melatih kekuatan otot lengan dan bahu, kelenturan, keseimbangan tubuh, serta keberanian di atas matras dengan mengutamakan keselamatan.',
          materiDetail: [
            'Latihan Dasar Menuju Handstand (berdiri bertumpu kedua tangan): berjalan maju bertumpu tangan, lompat kelinci, dan merangkak dengan posisi panggul tinggi.',
            'Guling Lenting (Neck Spring): diawali dari sikap berdiri atau jongkok, meletakkan kedua tangan dan tengkuk pada matras untuk mengguling KE DEPAN, lalu melecutkan kedua kaki ke atas depan hingga tubuh melenting mendarat berdiri tegak (arah putaran depan). Latihan berpasangan: tidur telentang di matras lalu melecutkan kedua kaki ke atas-depan sambil tangan memegang pergelangan kaki teman yang membantu.',
            'Meroda (Cartwheel): memutar tubuh KE SAMPING kanan atau kiri menyerupai putaran roda dengan tumpuan kedua tangan dan kaki secara bergantian. Tahap awal pemula: meroda mengangkat pinggang dengan kedua lutut sedikit ditekuk serta dibantu teman atau guru.',
            'Faktor Keselamatan Utama: lakukan pemanasan yang cukup, wajib menggunakan matras yang empuk dan rata, serta berlatih bertahap di bawah pengawasan guru.'
          ],
          contohNyata: [
            {
              judul: 'Membedakan Arah Gerak Guling Lenting dan Meroda',
              isi: 'Guling Lenting = mengguling ke depan lalu melecutkan kaki ke depan-atas | Meroda (Cartwheel) = memutar tubuh ke samping kanan atau kiri.'
            }
          ],
          rumusAtauAturan: [
            'Keselamatan Senam Lantai = Pemanasan Cukup + Matras Empuk + Latihan Bertahap dengan Pengawasan.'
          ]
        }
      ],
      poinKunci: [
        'Invasi: Formasi berbanjar (umpan & lari), Lemparan atas kepala (kekuatan lengan), Zig-zag kerucut (kelincahan).',
        'Voli: Passing bawah (lutut mengeper), Passing atas (jari membentuk mangkuk), Servis bawah (pemula) vs Servis atas (menukik cepat).',
        'Rounders: Mendatar (sejajar dada), Pegangan pemukul rapat berdekatan, Self-toss (lambung dan pukul mandiri).',
        'Silat & Senam: Elakan bawah/atas/samping tanpa kontak; Guling lenting mengguling ke depan lalu melenting; Meroda memutar ke samping.'
      ],
      rumusAturan: [
        'Karakter PJOK: Sportivitas (fair play), kerja sama tim, disiplin, dan percaya diri.'
      ],
      polaPikir: [
        'Bayangkan arah datang serangan lawan pada soal Pencak Silat (serangan atas -> elakan bawah; serangan bawah -> elakan atas).',
        'Utamakan selalu faktor keselamatan (pemanasan, matras empuk, bertahap) untuk soal praktik senam lantai.'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru PJOK SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Muhajir & Agus Gunawan, Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-pendidikan-jasmani-olahraga-dan-kesehatan-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Pembelajaran & Gerak Dasar SD',
          publisher: 'Direktorat Sekolah Dasar Kemendikbudristek',
          url: 'https://ditpsd.kemdikbud.go.id/'
        },
        {
          title: 'Katalog Perbukuan Resmi PJOK Kemendikbud',
          publisher: 'Kemendikbudristek RI',
          url: 'https://buku.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'ppkn',
    name: 'Pendidikan Pancasila (PKN)',
    shortName: 'P. Pancasila',
    code: 'PPKN',
    speechLang: 'id-ID',
    blockColor: '#b91c1c',
    accentHex: '#7f1d1d',
    description: 'Modul 4 Bab (Kemendikbud): Kesatuan Sila Pancasila, Kedudukan Pancasila, Norma & Hak/Kewajiban, & Musyawarah.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Pendidikan Pancasila Kelas VI Semester Ganjil sesuai buku paket Kemendikbudristek (Bab 1–4): memahami Pancasila sebagai satu kesatuan nilai yang utuh, tiga kedudukan Pancasila, kepatuhan pada empat norma masyarakat beserta keseimbangan hak dan kewajiban, serta praktik musyawarah mufakat.',
      modulBab: [
        {
          babTitle: 'Bab 1: Belajar Pancasila dengan Menyenangkan (Satu Kesatuan Utuh)',
          subtitle: 'Keterkaitan Antarsila dari Sila Pertama hingga Sila Kelima',
          ringkasanBab:
            'Kelima sila Pancasila saling menjiwai, saling menguatkan, dan tidak dapat dipisahkan. Jika satu sila dilanggar, maka pengamalan sila lainnya ikut melemah.',
          materiDetail: [
            'Sila ke-1 (Ketuhanan Yang Maha Esa) menjiwai dan melandasi keempat sila berikutnya.',
            'Contoh Sila 1 + Sila 4: berdoa bersama menurut keyakinan masing-masing sebelum memulai musyawarah pemilihan ketua kelas.',
            'Contoh Sila 3 (Persatuan Indonesia): menggunakan bahasa Indonesia yang baik saat berdiskusi, mengikuti upacara bendera dengan khidmat, serta bangga memakai seragam batik produk pengrajin lokal Sidoarjo.',
            'Contoh Sila 2 + Sila 5: warga bergotong royong membantu tetangga yang sakit atau tertimpa banjir secara adil tanpa membeda-bedakan suku maupun agama.'
          ],
          contohNyata: [
            {
              judul: 'Hubungan Saling Menguatkan',
              isi: 'Menghormati keberagaman agama teman (Sila 1) + menolong sesama tanpa membeda-bedakan (Sila 2 & 5) = memperkukuh persatuan sekolah (Sila 3).'
            }
          ],
          rumusAtauAturan: [
            'Lima sila Pancasila merupakan satu kesatuan yang bulat dan utuh.'
          ]
        },
        {
          babTitle: 'Bab 2: Mengamalkan Pancasila untuk Kebahagiaan Bersama',
          subtitle: 'Dasar Negara, Pandangan Hidup Bangsa, Ideologi Negara, & Pemersatu',
          ringkasanBab:
            'Memahami tiga kedudukan utama Pancasila dalam mengatur penyelenggaraan negara, membimbing perilaku rakyat, dan mewujudkan cita-cita bersama.',
          materiDetail: [
            'Pancasila sebagai DASAR NEGARA: sumber dari segala sumber hukum sehingga seluruh peraturan perundang-undangan dan penyelenggaraan pemerintahan wajib berlandaskan Pancasila.',
            'Pancasila sebagai PANDANGAN HIDUP BANGSA: pedoman dan petunjuk arah bertingkah laku bagi seluruh rakyat Indonesia dalam kehidupan sehari-hari.',
            'Pancasila sebagai IDEOLOGI NEGARA: sistem nilai, gagasan, dan cita-cita luhur bersama yang ingin diwujudkan oleh bangsa Indonesia.',
            'Peran Pancasila dalam Keberagaman: sebagai alat pemersatu bangsa yang memperkukuh persatuan di tengah kebinekaan suku, agama, ras, dan budaya.'
          ],
          contohNyata: [
            {
              judul: 'Pembeda Mudah 3 Kedudukan Pancasila',
              isi: 'Landasan hukum & pemerintahan = Dasar Negara | Pedoman perilaku sehari-hari = Pandangan Hidup | Gagasan & cita-cita luhur bangsa = Ideologi Negara.'
            }
          ],
          rumusAtauAturan: [
            'Dasar Negara (hukum) · Pandangan Hidup (perilaku) · Ideologi (gagasan & cita-cita).'
          ]
        },
        {
          babTitle: 'Bab 3: Mengenal Norma, Hak, dan Kewajiban',
          subtitle: 'Empat Jenis Norma Masyarakat serta Keseimbangan Hak & Kewajiban Anak',
          ringkasanBab:
            'Norma adalah pedoman tingkah laku untuk menciptakan ketertiban bersama, sedangkan pelaksanaan hak dan kewajiban harus berjalan seimbang dan bertanggung jawab.',
          materiDetail: [
            'Norma Agama: bersumber dari wahyu Tuhan Yang Maha Esa dalam kitab suci; sanksinya berupa dosa dan balasan di akhirat.',
            'Norma Kesusilaan: bersumber dari bisikan hati nurani manusia (contoh: bersikap jujur mengembalikan dompet teman yang ditemukan meski tidak ada orang yang melihat).',
            'Norma Kesopanan: bersumber dari adat istiadat dan tata krama pergaulan masyarakat setempat (contoh: membungkukkan badan dan mengucap permisi saat lewat di depan orang tua).',
            'Norma Hukum: ditetapkan oleh lembaga negara yang berwenang, bersifat tegas dan memaksa, dengan sanksi nyata berupa denda uang, kurungan, atau penjara.',
            'Hak Anak: segala sesuatu yang seharusnya dan mutlak diterima oleh anak (hak dasar seperti kasih sayang dan perlindungan diterima sejak lahir; di sekolah anak berhak memperoleh pengajaran, fasilitas, dan nilai adil) dengan tetap menghormati hak orang lain.',
            'Kewajiban Anak: segala sesuatu yang wajib dikerjakan penuh tanggung jawab (di rumah: hormati orang tua & bantu keluarga; di masyarakat: jaga ketertiban & kebersihan). Prinsip utama: hak dan kewajiban harus dilaksanakan secara seimbang dan bertanggung jawab, tanpa menuntut hak sambil melalaikan kewajiban.'
          ],
          contohNyata: [
            {
              judul: 'Hubungan Norma, Kewajiban, dan Hak Bersama',
              isi: 'Warga mematuhi norma hukum & kewajiban menjaga kebersihan sungai -> seluruh warga menikmati hak lingkungan bersih, aman, dan tertib.'
            }
          ],
          rumusAtauAturan: [
            'Kitab suci = Agama | Hati nurani = Kesusilaan | Tata krama = Kesopanan | Negara/denda/penjara = Hukum.'
          ]
        },
        {
          babTitle: 'Bab 4: Belajar Bermusyawarah (Sila ke-4)',
          subtitle: 'Ciri Musyawarah, Langkah Pelaksanaan, Etika Diskusi, dan Voting',
          ringkasanBab:
            'Musyawarah adalah pembahasan bersama untuk mencapai keputusan mufakat demi kepentingan umum.',
          materiDetail: [
            'Ciri Musyawarah Demokratis: mengutamakan kepentingan umum, setiap peserta punya hak sama menyampaikan pendapat, keputusan berdasarkan kesepakatan bersama (mufakat), dan tidak memaksakan kehendak pribadi.',
            'Langkah Urut Musyawarah: (1) Menentukan topik masalah dan memilih pemimpin musyawarah -> (2) Setiap peserta menyampaikan pendapat bergiliran dengan santun -> (3) Mendiskusikan kelebihan dan kekurangan tiap usul untuk mencari titik temu -> (4) Menyepakati mufakat -> (5) Melaksanakan hasil bersama penuh tanggung jawab.',
            'Etika Saat Teman Berbicara: dengarkan dengan tenang hingga selesai, lalu angkat tangan sebelum memberi tanggapan (tidak memotong atau menertawakan).',
            'Sikap Jika Pendapat Kita Tidak Terpilih: menerima keputusan dengan lapang dada dan tetap ikut melaksanakannya.',
            'Jalan Keluar Jika Mufakat Belum Tercapai: setelah diskusi mendalam tetap buntu, keputusan sah diambil melalui pemungutan suara terbanyak (voting) yang disepakati bersama.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Penerapan Musyawarah',
              isi: 'Di Sekolah: menyusun jadwal piket kelas & rencana pentas seni | Di Rumah: menentukan tujuan liburan keluarga & pembagian tugas rumah.'
            }
          ],
          rumusAtauAturan: [
            'Urutan Keputusan: Musyawarah Mufakat dahulu -> Jika buntu setelah diskusi mendalam, baru Voting terbanyak.'
          ]
        }
      ],
      poinKunci: [
        'Sila-sila Pancasila merupakan satu kesatuan utuh (melanggar satu sila melemahkan sila lainnya).',
        '3 Kedudukan: Dasar Negara (hukum), Pandangan Hidup (perilaku), Ideologi (gagasan & cita-cita).',
        '4 Norma: Agama (wahyu/dosa), Kesusilaan (hati nurani), Kesopanan (tata krama), Hukum (negara/denda/penjara).',
        'Hak dan kewajiban dijalankan secara seimbang & bertanggung jawab; Musyawarah (Sila 4) utamakan mufakat sebelum voting.'
      ],
      rumusAturan: [
        'Hak = yang seharusnya DITERIMA | Kewajiban = yang wajib DIKERJAKAN dengan tanggung jawab.'
      ],
      polaPikir: [
        'Cari kata kunci sumber aturan pada soal Norma (wahyu kitab suci / hati nurani / adat sopan santun / peraturan negara).',
        'Dalam soal musyawarah, selalu pilih sikap yang menghargai pendapat berbeda dan menerima hasil bersama.'
      ],
      sumberResmi: [
        {
          title: 'Buku Pendidikan Pancasila SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Mohamad Alwi Lutfi dkk., Kemendikbudristek & BPIP',
          url: 'https://buku.kemdikbud.go.id/katalog/pendidikan-pancasila-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Buku Panduan Guru Pendidikan Pancasila SD/MI Kelas VI',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-pendidikan-pancasila-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Edukasi & Nilai Kebangsaan Pancasila',
          publisher: 'Badan Pembinaan Ideologi Pancasila (BPIP RI)',
          url: 'https://bpip.go.id/'
        }
      ]
    }
  },
  {
    id: 'seni-rupa',
    name: 'Seni Rupa',
    shortName: 'Seni Rupa',
    code: 'SRUP',
    speechLang: 'id-ID',
    blockColor: '#7c3aed',
    accentHex: '#5b21b6',
    description: 'Modul 3 Bab (Kemendikbud Unit 1–6): Unsur & Ritme Seni Rupa, Makrame, & Suvenir Anyaman.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Seni Rupa Kelas VI Semester Ganjil disusun sesuai Buku Panduan Guru Seni Rupa Kelas VI Kurikulum Merdeka (Unit 1–6): mengenal unsur, prinsip, serta penataan ritme seni rupa (repetisi, transisi/gradasi, oposisi/berselang), membuat kerajinan ikatan dan simpul makrame, serta menghasilkan suvenir dari aneka anyaman bahan alami dan sintetis.',
      modulBab: [
        {
          babTitle: 'Bab 1: Unsur, Prinsip, dan Menggambar Ritme Seni Rupa (Unit 1–2)',
          subtitle: 'Unsur Rupa, Prinsip Penekanan & Proporsi, serta Repetisi, Transisi, & Oposisi',
          ringkasanBab:
            'Karya seni rupa yang indah tersusun dari perpaduan unsur rupa dan prinsip pengorganisasiannya, terutama penciptaan irama atau ritme.',
          materiDetail: [
            'Unsur Seni Rupa: (1) Garis (jejak titik yang bergerak: lurus, lengkung, zig-zag, diagonal), (2) Warna (3 warna primer/pokok: MERAH yang memberi kesan hangat/bersemangat, BIRU yang memberi kesan dingin/tenang, dan KUNING), (3) Bidang/Bentuk, (4) Ruang (kesan kedalaman jarak pada gambar 2D lewat perspektif, ukuran dekat-besar jauh-kecil, dan tumpang tindih), (5) Tekstur (nyata saat diraba vs TEKSTUR SEMU/visual yang tampak kasar pada lukisan namun terasa halus rata saat disentuh), (6) Gelap-Terang / Value (perbedaan intensitas cahaya & arsiran agar objek tampak bervolume 3D).',
            'Prinsip Seni Rupa: Penekanan / Emphasis (menonjolkan satu bagian sebagai pusat perhatian/focal point), Proporsi & Harmoni (perbandingan ukuran antarbagian yang serasi dan wajar), Kesatuan (unity), Keseimbangan, dan Ritme (irama).',
            'Tiga Penataan Ritme (Buku Seni Rupa Kemendikbud): (1) Repetisi / Berulang = pengulangan unsur atau motif yang sama secara teratur; (2) Transisi / Gradasi = perubahan bertahap pada ukuran, warna, atau jarak (misal kecil -> sedang -> besar); (3) Oposisi / Berselang = penyusunan kontras atau pengulangan dua motif berbeda secara bergantian (misal lingkaran-segitiga-lingkaran-segitiga).',
            'Langkah Pertama Menggambar Motif Ritme: menentukan motif dasar yang akan diulang secara teratur (contoh nyata: motif kain batik, pagar berulang, barisan pohon).'
          ],
          contohNyata: [
            {
              judul: 'Tekstur Nyata vs Tekstur Semu',
              isi: 'Batang kayu asli diraba terasa kasar = Tekstur Nyata. Lukisan bebatuan gunung di kanvas datar = Tekstur Semu (tekstur visual).'
            }
          ],
          rumusAtauAturan: [
            'Warna Primer = Merah, Biru, Kuning | Ritme: Repetisi (sama), Transisi/Gradasi (bertahap), Oposisi/Berselang (kontras/bergantian).'
          ]
        },
        {
          babTitle: 'Bab 2: Ikatan dan Simpul dalam Makrame (Unit 3–4)',
          subtitle: 'Simpul Kepala, Simpul Tunggal, Simpul Ganda/Datar, & Karya Makrame',
          ringkasanBab:
            'Makrame adalah seni kerajinan tangan membuat karya tekstil atau benda fungsional dengan cara mengikat dan menyimpul untaian tali tanpa alat jahit.',
          materiDetail: [
            'Perbedaan Ikatan vs Simpul: IKATAN menghubungkan tali pada benda/penyangga (kayu atau cincin) sebagai fondasi awal, sedangkan SIMPUL menyilangkan antartali hingga mengunci membentuk pola.',
            'Jenis Simpul Baku Makrame (Unit 3 Kemendikbud): Simpul Kepala (simpul pangkal awal mengaitkan tali pada kayu/cincin), Simpul Tunggal / Spiral (melilitkan tali berulang ke satu arah), Simpul Ganda / Simpul Datar (Square Knot — ikatan berpasangan yang kuat, padat, dan rapi), Simpul Mati, serta Simpul Rantai.',
            'Bahan Tali Makrame: tali katun, tali rami, tali nilon, tali kur, dan tali jute.',
            'Aturan Panjang Tali: panjang potongan tali awal disiapkan sekitar 4 sampai 8 KALI panjang karya jadi yang direncanakan agar tidak kurang di tengah proses menyimpul.',
            'Urutan Membuat Makrame: siapkan tali -> buat ikatan simpul kepala pada kayu/cincin -> buat rangkaian simpul berulang -> atur pola -> rapikan sisa tali.',
            'Produk & Penilaian: gantungan pot tanaman, gantungan kunci, tas kecil, hiasan dinding. Dinilai dari kerapian simpul, keteraturan pola, kekuatan ikatan, dan keindahan keseluruhan.'
          ],
          contohNyata: [
            {
              judul: 'Menghitung Kebutuhan Tali',
              isi: 'Untuk membuat gantungan pot sepanjang 50 cm, siapkan tali sepanjang 200 cm hingga 400 cm (4–8× lipat panjang karya jadi).'
            }
          ],
          rumusAtauAturan: [
            'Panjang Tali Awal = 4× sampai 8× Panjang Karya Jadi.'
          ]
        },
        {
          babTitle: 'Bab 3: Aneka Anyaman untuk Suvenir (Unit 5–6)',
          subtitle: 'Bahan Alami vs Sintetis, Ragam Motif, & Penyelesaian Tepi',
          ringkasanBab:
            'Menganyam adalah teknik mengaitkan atau menyilangkan (tumpang-tindih) helaian lungsi dan pakan bahan lentur secara bergantian membentuk benda hias atau fungsional.',
          materiDetail: [
            'Bahan Alami Anyaman: daun pandan, rotan, bambu, mendong, dan eceng gondok. Sebelum dianyam wajib direndam air atau dijemur sesuai aturan agar LENTUR, lemas, dan tidak mudah patah.',
            'Bahan Sintetis (Buatan): kertas warna, pita satin, tali plastik, dan benang sintetis.',
            'Ragam Motif & Arah Sumbu (persilangan lungsi dan pakan): motif polos (sasag/bilik), kepang, berlubang, geometris, dan bunga. Berdasarkan arah sumbu: anyaman tunggal, anyaman ganda, dan anyaman tiga sumbu.',
            'Penyelesaian Tepi (Finishing): melipat, menyelipkan, atau mengikat tepi helaian agar susunan anyaman terkunci kuat dan tidak mudah terurai. Agar bernilai jual tinggi dapat ditambah hiasan pita, manik-manik, atau sentuhan cat.',
            'Contoh Suvenir Anyaman Praktis: tatakan gelas (coaster), tempat pensil, gantungan kunci, dan tas mini. Membina ketelitian, kesabaran, kreativitas, dan rasa bangga terhadap kerajinan Nusantara.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Makrame (Bab 2) vs Anyaman (Bab 3)',
              isi: 'Makrame = mengikat & menyimpul untaian tali | Anyaman = menyilangkan tumpang-tindih helaian lungsi dan pakan bahan lentur.'
            }
          ],
          rumusAtauAturan: [
            'Bahan alami direndam agar lentur | Tepi anyaman dilipat/diselipkan agar terkunci kuat.'
          ]
        }
      ],
      poinKunci: [
        'Warna primer: merah (hangat), biru (tenang), kuning; Tekstur semu = terlihat kasar pada lukisan tetapi halus saat diraba.',
        'Penataan Ritme: Repetisi (berulang sama), Transisi/Gradasi (bertahap), Oposisi/Berselang (kontras/bergantian); Emphasis = pusat perhatian.',
        'Makrame: Ikatan (tali ke penyangga lewat simpul kepala) vs Simpul (tunggal, ganda/datar, rantai); panjang tali 4–8× panjang karya jadi.',
        'Anyaman: menyilangkan lungsi & pakan bahan alami (pandan, rotan, bambu, mendong, eceng gondok) atau sintetis (kertas, pita, plastik).'
      ],
      rumusAturan: [
        'Panjang tali makrame = 4–8 × panjang karya jadi.',
        'Urutan makrame: siapkan tali -> ikat pada kayu/cincin -> buat simpul berulang -> atur pola -> rapikan sisa tali.'
      ],
      polaPikir: [
        'Bedakan kata kunci teknik kriya: mengikat dan menyimpul tali = Makrame; menyilangkan tumpang-tindih helaian = Anyaman.',
        'Pada ritme dekoratif, amati apakah polanya sama persis (repetisi), bergantian (berselang/oposisi), atau berubah ukuran bertahap (transisi/gradasi).'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru Seni Rupa SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-seni-rupa-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Direktorat Sekolah Dasar Kemendikbudristek',
          publisher: 'Direktorat SD Kemendikbudristek RI',
          url: 'https://ditpsd.kemdikbud.go.id/'
        },
        {
          title: 'Warisan Kriya Anyaman & Budaya Nusantara',
          publisher: 'Direktorat Jenderal Kebudayaan Kemendikbudristek',
          url: 'https://warisanbudaya.kemdikbud.go.id/'
        }
      ]
    }
  }
];

export const SUBJECT_MAP: Record<string, SubjectInfo> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);
