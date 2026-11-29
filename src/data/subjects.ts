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
    description: 'Modul 4 Bab: Teks Eksplanasi Ilmiah, Konjungsi, Cerita Rakyat Nusantara, & Makna Kata.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Indonesia Kelas 6 Semester Ganjil membahas cara memahami dan menyusun teks eksplanasi ilmiah secara faktual berdasarkan hubungan sebab-akibat, ketepatan kata hubung (konjungsi), ragam cerita rakyat Nusantara beserta nilai moralnya, serta membedakan makna denotatif dan konotatif.',
      modulBab: [
        {
          babTitle: 'Bab 1: Teks Eksplanasi Ilmiah',
          subtitle: 'Menjelaskan Proses Fenomena Alam, Sosial, dan Ilmu Pengetahuan',
          ringkasanBab:
            'Teks eksplanasi ilmiah adalah teks nonfiksi yang menjelaskan proses terjadinya suatu peristiwa atau fenomena untuk menjawab pertanyaan "mengapa" dan "bagaimana" secara runtut dan objektif.',
          materiDetail: [
            'Sifat informasi teks eksplanasi WAJIB faktual dan ilmiah berdasarkan kenyataan yang dapat dibuktikan (bukan khayalan, cerpen, atau opini pribadi penulis).',
            'Persamaan teks eksplanasi dengan laporan hasil pengamatan adalah keduanya disusun berdasarkan data fakta yang objektif.',
            'Struktur Teks Eksplanasi terdiri dari 3 bagian urut: (1) Pernyataan Umum / Identifikasi Fenomena (pengenalan topik atau definisi awal), (2) Deretan Penjelas (urutan proses sebab-akibat secara rinci), dan (3) Penutup / Simpulan / Interpretasi (intisari dan tanggapan umum penulis).',
            'Cara meringkas teks eksplanasi: baca judul dan paragraf pertama untuk menemukan topik utama -> tandai kata kunci penting (tokoh, peristiwa, sebab-akibat) di tiap paragraf -> tulis ulang 1 sampai 2 kalimat ringkas per paragraf memakai kata sendiri.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Paragraf Eksplanasi (Proses Terjadinya Pelangi)',
              isi: '"Pelangi terjadi karena pembiasan cahaya matahari oleh butiran air hujan di langit. Cahaya yang melewati tetesan air dibelokkan sehingga terurai menjadi tujuh spektrum warna indah." Paragraf ini menjawab pertanyaan mengapa dan bagaimana pelangi terbentuk.'
            },
            {
              judul: 'Contoh Pernyataan Umum',
              isi: '"Bola lampu pijar merupakan penemuan penting yang mengubah peradaban manusia dalam beraktivitas di malam hari." (Berisi gambaran umum pembuka topik).'
            }
          ],
          rumusAtauAturan: [
            'Urutan Struktur Baku: Pernyataan Umum -> Deretan Penjelas -> Penutup / Simpulan.',
            'Langkah Menulis Teks Eksplanasi: Tentukan topik -> Tulis pernyataan umum -> Jelaskan proses sebab-akibat -> Tutup dengan simpulan.'
          ]
        },
        {
          babTitle: 'Bab 2: Kata Hubung (Konjungsi) Teks Eksplanasi',
          subtitle: 'Menghubungkan Sebab, Akibat, Syarat, dan Tambahan Informasi',
          ringkasanBab:
            'Dalam deretan penjelas teks eksplanasi, kalimat-kalimat disambungkan oleh konjungsi (kata hubung) agar hubungan antarperistiwa jelas dan logis.',
          materiDetail: [
            'Konjungsi Hubungan SEBAB: "karena" dan "sebab" — dipakai untuk menerangkan alasan terjadinya suatu peristiwa.',
            'Konjungsi Hubungan AKIBAT: "sehingga" dan "maka" — dipakai untuk menerangkan dampak yang muncul dari peristiwa sebelumnya.',
            'Konjungsi Hubungan SYARAT / KONDISI: "jika" dan "apabila" — menyatakan keadaan yang harus terpenuhi agar peristiwa terjadi.',
            'Konjungsi PENAMBAH INFORMASI: "selain itu" dan "juga" — menyambungkan fakta tambahan yang mendukung topik sebelumnya.'
          ],
          contohNyata: [
            {
              judul: 'Kalimat Hubungan Akibat',
              isi: '"Aliran sungai di Sidoarjo tersumbat tumpukan sampah plastik, SEHINGGA air meluap ke jalan raya saat hujan deras turun."'
            },
            {
              judul: 'Kalimat Penambah Informasi',
              isi: '"Penemuan bola lampu pijar mempermudah aktivitas malam hari. SELAIN ITU, penemuan tersebut mendorong lahirnya peralatan elektronik modern."'
            }
          ],
          rumusAtauAturan: [
            'Sebab = karena, sebab | Akibat = sehingga, maka | Syarat = jika, apabila | Tambahan = selain itu, juga.'
          ]
        },
        {
          babTitle: 'Bab 3: Nusantara Berjuta Cerita (Cerita Rakyat)',
          subtitle: 'Mite, Legenda, Fabel, Dongeng, dan Nilai Moral',
          ringkasanBab:
            'Cerita rakyat Nusantara diwariskan secara turun-temurun untuk menghibur sekaligus menanamkan pesan moral (amanat) kepada generasi muda.',
          materiDetail: [
            'Mite / Mitos: cerita rakyat yang berkaitan dengan kepercayaan terhadap dewa, roh halus, atau kekuatan gaib serta asal-usul alam semesta.',
            'Legenda: cerita rakyat yang diyakini masyarakat setempat pernah terjadi pada masa lampau dan berkaitan dengan asal-usul suatu tempat atau sejarah (contoh: Malin Kundang, Sangkuriang, Batu Menangis).',
            'Fabel: cerita rakyat yang tokoh utamanya berupa binatang yang dapat berbicara, berpikir, dan berperilaku layaknya manusia (contoh: Si Kancil dan Buaya, Kura-Kura dan Kelinci).',
            'Dongeng: cerita khayalan (fiksi murni) untuk menghibur sekaligus menyampaikan budi pekerti (contoh: Bawang Merah dan Bawang Putih, Timun Mas).'
          ],
          contohNyata: [
            {
              judul: 'Peta Nilai Moral Cerita Rakyat Populer',
              isi: 'Malin Kundang = kepatuhan & berbakti kepada orang tua | Bawang Putih = kejujuran & kebaikan hati | Timun Mas = kerja keras & pantang menyerah | Kura-Kura & Kelinci = jangan sombong & hargai kemampuan teman.'
            }
          ],
          rumusAtauAturan: [
            'Amanat = pesan kebaikan yang ingin disampaikan penulis kepada pembaca.'
          ]
        },
        {
          babTitle: 'Bab 4: Makna Denotatif dan Makna Konotatif',
          subtitle: 'Membedakan Arti Sebenarnya (Kamus) dan Arti Kiasan (Ungkapan)',
          ringkasanBab:
            'Memahami perbedaan kata bermakna lugas/sebenarnya dengan kata kiasan/ungkapan yang sering muncul dalam bacaan sastra maupun soal SAS.',
          materiDetail: [
            'Makna Denotatif: makna kata yang sebenarnya, lugas, dan apa adanya sesuai arti kamus.',
            'Makna Konotatif: makna kiasan atau ungkapan tambahan yang mengandung nilai rasa atau perumpamaan tertentu.',
            'Contoh Denotatif: "Ibu menanam bunga mawar di halaman", "Jari tangannya tergigit semut merah".',
            'Contoh Konotatif Wajib Hafal: Bunga desa (gadis tercantik di desa), Tangan besi (kepemimpinan keras dan otoriter), Panjang tangan (suka mencuri), Banting tulang (bekerja keras), Tangan kanan (orang kepercayaan), Rendah hati (tidak sombong), Ringan tangan (suka menolong/membantu).'
          ],
          contohNyata: [
            {
              judul: 'Perbandingan Kata "Bunga"',
              isi: 'Denotatif: "Ibu menyiram bunga melati setiap pagi" (bagian tumbuhan). Konotatif: "Siti menjadi bunga desa karena budi pekertinya halus" (gadis tercantik).'
            }
          ],
          rumusAtauAturan: [
            'Tips Cepat: Ganti ungkapan dengan arti kamus — jika maknanya terasa aneh secara fisik (misal "tangan besi" bukan tangan robot), berarti itu KONOTATIF.'
          ]
        }
      ],
      poinKunci: [
        'Teks Eksplanasi bersifat faktual & ilmiah (Pernyataan Umum -> Deretan Penjelas -> Penutup/Simpulan).',
        'Konjungsi: karena/sebab (sebab), sehingga/maka (akibat), jika/apabila (syarat), selain itu (penambah).',
        'Cerita rakyat: Mite (gaib/dewa), Legenda (asal-usul tempat), Fabel (binatang), Dongeng (fiksi amanat).',
        'Denotatif = makna kamus sebenarnya; Konotatif = makna kiasan (bunga desa, ringan tangan, tangan besi, rendah hati).'
      ],
      rumusAturan: [
        'Struktur Eksplanasi: Pernyataan Umum -> Deretan Penjelas -> Simpulan/Interpretasi.',
        'Ungkapan Konotatif: Ringan tangan = suka membantu; Rendah hati = tidak sombong; Tangan besi = keras/otoriter.'
      ],
      polaPikir: [
        'Cek apakah teks di soal membahas fakta ilmiah (Eksplanasi) atau cerita rakyat/khayalan (Legenda/Fabel/Dongeng).',
        'Pada soal makna kata, uji apakah kata tersebut bermakna benda fisik nyata (denotatif) atau kiasan sifat manusia (konotatif).'
      ],
      sumberResmi: [
        {
          title: 'Buku Bahasa Indonesia: Anak-Anak yang Mengubah Dunia (Kelas VI)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/bahasa-indonesia-anak-anak-yang-mengubah-dunia-untuk-sdmi-kelas-vi'
        },
        {
          title: 'KBBI Daring Resmi (Cek Makna Denotatif & Kata Baku)',
          publisher: 'Badan Bahasa Kemendikbudristek',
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
    description: 'Modul 3 Unit: Vegetables & Preferences, Hygiene Habits, & A Trip to the Zoo (Past Tense).',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Inggris Kelas 6 Semester Ganjil mencakup 3 unit utama: mengenal jenis sayuran & cara menyatakan suka/tidak suka, kebiasaan menjaga kebersihan diri (Hygiene Habits), serta bercerita pengalaman masa lampau menggunakan Simple Past Tense dan Time Order Words.',
      modulBab: [
        {
          babTitle: 'Unit 1: Vegetables & Expressing Likes / Dislikes',
          subtitle: 'Kosakata Sayuran Sehat dan Kalimat Suka/Tidak Suka',
          ringkasanBab:
            'Mempelajari nama-nama sayuran dalam bahasa Inggris, ciri khas warna dan manfaat gizinya, serta dialog menanyakan sayuran favorit.',
          materiDetail: [
            'Sayuran Populer: Carrot (wortel — panjang oranye terang, kaya Vitamin A untuk kesehatan mata/eyes), Spinach (bayam), Cabbage (kubis/kol), Lettuce (selada), Cucumber (mentimun), Tomato (tomat).',
            'Sayuran yang Harus Dimasak: Potato (kentang — tidak dimakan mentah), Eggplant / Aubergine (terong ungu panjang), Corn (jagung kuning manis saat dibakar), Pumpkin (labu bulat besar oranye).',
            'Bumbu Dapur: Onion (bawang bombay — membuat mata berair/menangis saat diiris), Garlic (bawang putih), Chili (cabai).',
            'Pola Dialog Likes/Dislikes: "Do you like broccoli?" -> "Yes, I do." atau "No, I don\'t." | Mengungkapkan alasan: "I don\'t like onions because they make me cry."'
          ],
          contohNyata: [
            {
              judul: 'Dialog Tanya Jawab Sayuran Favorit',
              isi: 'Dina: "What is your favorite vegetable?" | Edo: "My favorite vegetable is corn because it is sweet and yellow."'
            }
          ],
          rumusAtauAturan: [
            'Do you like [noun]? -> Yes, I do / No, I don\'t.',
            'Carrot = Vitamin A -> good for our eyes.'
          ]
        },
        {
          babTitle: 'Unit 2: Our Hygiene Habits',
          subtitle: 'Kebiasaan Sehat Menjaga Kebersihan Tubuh Sehari-Hari',
          ringkasanBab:
            'Menggunakan kosakata rutinitas kebersihan tubuh dan kata kerja bantu "should" untuk memberi saran hidup sehat.',
          materiDetail: [
            'Brush my teeth (menggosok gigi): wajib dilakukan dua kali sehari (twice a day — pagi dan malam sebelum tidur).',
            'Wash my hands (mencuci tangan): wajib pakai sabun dan air mengalir pada dua waktu terpenting, yaitu sebelum makan (before eating) dan setelah dari toilet (after using the toilet) agar bebas kuman (free from germs).',
            'Cut my nails (memotong kuku): dilakukan rutin seminggu sekali (once a week).',
            'Comb my hair (menyisir rambut di depan cermin), Wash my hair (keramas dengan sampo), dan Take a shower / Take a bath (mandi setiap hari).'
          ],
          contohNyata: [
            {
              judul: 'Kalimat Saran Kesehatan (Modal "should")',
              isi: '"To keep our body healthy and fresh, we should take a shower every day and keep our bedroom clean."'
            }
          ],
          rumusAtauAturan: [
            'Brush teeth = twice a day | Cut nails = once a week | Wash hands = before eating & after using the toilet.',
            'Saran positif memakai "should" (sebaiknya), bukan "shouldn\'t" atau "didn\'t".'
          ]
        },
        {
          babTitle: 'Unit 3: A Trip to the Zoo (Simple Past Tense)',
          subtitle: 'Menceritakan Pengalaman Masa Lampau dengan Verb 2 & Time Order',
          ringkasanBab:
            'Menggunakan Simple Past Tense untuk peristiwa yang sudah terjadi di masa lalu (yesterday, last Sunday, last holiday) beserta urutan waktu cerita.',
          materiDetail: [
            'Irregular Verbs (Kata Kerja Tak Beraturan -> Verb 2): go -> went, see -> saw, eat -> ate, buy -> bought, feel -> felt, give -> gave, make -> made, have -> had, do -> did, take -> took, come -> came, meet -> met.',
            'Regular Verbs (Beraturan +ed): visit -> visited, walk -> walked, play -> played, look -> looked.',
            'Kalimat Negatif & Tanya Past Tense: gunakan "didn\'t + Verb 1" dan "Did + subjek + Verb 1?". Jawaban singkat: "Yes, I did." / "No, I didn\'t."',
            'Kata Tanya (5W+1H): Where (tempat tujuan), Who (orang yang menemani), When (waktu), What (benda/kegiatan).',
            'Time Order Words (Urutan Cerita): First (pertama) -> Next / Then (kemudian) -> After that (setelah itu) -> Finally (akhirnya).'
          ],
          contohNyata: [
            {
              judul: 'Mengubah Present menjadi Simple Past',
              isi: 'Present: "Siti eats ice cream and buys a souvenir." -> Past: "Last Sunday, Siti ATE ice cream and BOUGHT a souvenir at the zoo."'
            },
            {
              judul: 'Urutan Cerita Logis',
              isi: 'First, we bought tickets -> Then, we walked to the lion area -> After that, we visited the elephant cages -> Finally, we ate lunch and went home.'
            }
          ],
          rumusAtauAturan: [
            'Positif: S + Verb 2 | Negatif: S + didn\'t + Verb 1 | Tanya: Did + S + Verb 1?',
            'Hati-hati jebakan: "give -> gave" (BUKAN gived), "eat -> ate" (BUKAN eated), "go -> went" (BUKAN goed).'
          ]
        }
      ],
      poinKunci: [
        'Carrot (Vitamin A untuk mata), Spinach (bayam), Cabbage (kubis), Eggplant (terong), Pumpkin (labu), Potato (harus dimasak).',
        'Hygiene: brush teeth twice a day, wash hands before eating & after using toilet, cut nails once a week.',
        'Past Tense Verb 2: go-went, see-saw, eat-ate, buy-bought, feel-felt, give-gave, visit-visited.',
        'Time Order: First -> Next / Then -> After that -> Finally.'
      ],
      rumusAturan: [
        'Kalimat Past Negatif: S + didn\'t + Verb 1 (contoh: she didn\'t go).',
        'Pertanyaan Past: Where/Who/Did + S + Verb 1? -> Yes, I did.'
      ],
      polaPikir: [
        'Selalu cek keterangan waktu di kalimat ("yesterday", "last Sunday"): jika lampau, pilih Verb 2 atau "didn\'t".',
        'Manfaatkan tombol "Bacakan Soal" berbahasa Inggris untuk melatih pelafalan dan pemahaman kalimat.'
      ],
      sumberResmi: [
        {
          title: 'Buku My Next Words Grade 6 (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/my-next-words-grade-6-students-book-for-elementary-school'
        },
        {
          title: 'Katalog Buku Bahasa Inggris SD Kemendikbud',
          publisher: 'Kemendikbudristek RI',
          url: 'https://buku.kemdikbud.go.id/'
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
    description: 'Modul 4 Pasinaon: Teks Informasi, Tembang Macapat Pangkur, Basa Rinengga, & Unggah-Ungguh.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Basa Jawa Kelas 6 nyakup 4 pasinaon inti: mbedakake teks pawarta lan teks persuasi, paugeran sarta nggancarake tembang macapat Pangkur, basa rinengga (paribasan, bebasan, saloka, panyandra, panyendhu), lan tata krama unggah-ungguh basa ngoko lan krama.',
      modulBab: [
        {
          babTitle: 'Pasinaon 1: Teks Informasi (Pawarta & Persuasi)',
          subtitle: 'Mbedakake Kabar Fakta Kedadeyan karo Ukara Ajakan',
          ringkasanBab:
            'Teks informasi nduweni ancas menehi kawruh utawa katrangan adhedhasar kasunyatan nyata (fakta objektif, dudu khayalan utawa panemu pribadi).',
          materiDetail: [
            'Titikan utama teks informasi: isine wujud fakta nyata, lugas, gampang dimangerteni, lan ora ngemot panemu pribadi penulis.',
            'Teks Pawarta (Berita): ngabarake kedadeyan nyata kanthi unsur 5W+1H tanpa ngajak pamaca tumindak (tuladha: pawarta udan deres lan wit ambruk ing Sidoarjo).',
            'Teks Persuasi: nduweni ancas ngajak, ngyakinake, utawa mbujuk pamaca supaya gelem nindakake tumindak becik (biasane ana tembung ajakan "Ayo...").',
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
            'Ing kasusastran Jawa ana 11 jinis tembang macapat kang kaiket dening 3 paugeran baku.',
          materiDetail: [
            'Guru Gatra: cacahing larik utawa baris ing saben sak pada (bait).',
            'Guru Wilangan: cacahing wanda (suku kata) ing saben sak gatra/larik.',
            'Guru Lagu (dhong-dhinging swara): tibaning swara vokal (a, i, u, e, o) ing pungkasan saben gatra.',
            'Tembang Pangkur nduweni watak sereng, gagah, lan tegas kanggo ngandharake pitutur utawa pepenget. Cacahing larike ana 7 gatra.',
            'Nggancarake tembang: kagiyatan ngowahi tembang macapat dadi karangan prosa (ukara padinan biasa) supaya isi lan pitutur luhure luwih gampang dimangerteni.'
          ],
          contohNyata: [
            {
              judul: 'Ngetung Gatra 1 Tembang Pangkur',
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
            'Basa rinengga yaiku basa kang dipaesi/dihias supaya luwih endah lan ngresepake. (Cathetan: teks pawarta ora klebu basa rinengga).',
          materiDetail: [
            'Paribasan: unen-unen gumathok, tegese wantah (apa anane), ora ngemu pepindhan. Tuladha: "Adigang, adigung, adiguna" (ngendelake kekuwatan, pangkat, lan kepinteran), "Gajah alingan suket teki" (wong gedhe nyoba ndhelikake kaluputane).',
            'Bebasan: unen-unen tegese entar (kiasan) ngemu pepindhan tumrap kahanan/sipat/tumindak. Tuladha: "Ngundhuh wohing pakarti" (nampa piwales saka tumindake dhewe), "Kaya banyu karo lenga" (ora bisa rukun).',
            'Saloka: unen-unen tegese entar ngemu pepindhan marang kewan utawa samubarang. Tuladha: "Kebo nusu gudel" (wong tuwa njaluk wuruk marang wong enom).',
            'Panyandra: ngalembana (memuji) kaendahan awak utawa alam ("Alise nanggal sepisan" = nglarit tipis kaya rembulan tanggal siji, "Drijine mucuk eri"). Kosok baline yaiku Panyendhu (nyacad/nyemomi).'
          ],
          contohNyata: [
            {
              judul: 'Ringkasan Wajib Apal',
              isi: 'Paribasan (wantah) vs Bebasan (kiasan sipat) vs Saloka (kiasan kewan/barang) vs Panyandra (ngalembana) vs Panyendhu (nyacad).'
            }
          ],
          rumusAtauAturan: [
            'Adigang (kekuwatan) · Adigung (kaluhuran/pangkat) · Adiguna (kepinteran).'
          ]
        },
        {
          babTitle: 'Pasinaon 4: Unggah-Ungguh Basa Jawa',
          subtitle: 'Tata Krama Basa Ngoko lan Basa Krama Alus/Inggil',
          ringkasanBab:
            'Ngulinakake tata krama sopan santun nalika guneman karo kanca sebaya, wong tuwa, utawa Bapak Ibu Guru.',
          materiDetail: [
            'Basa Ngoko: digunakake nalika guneman karo kanca sabangku utawa kanca raket kang wis kulina.',
            'Basa Krama (Krama Alus): wajib digunakake siswa nalika matur marang Bapak Ibu Guru, wong tuwa, utawa tamu kang diajeni.',
            'Aturan Baku Krama Inggil: Tembung krama inggil MUNG kena kanggo ngurmati wong liya (Bapak, Ibu, Guru), ORA kena kanggo awak dhewe ("kula").'
          ],
          contohNyata: [
            {
              judul: 'Tabel Tembung Ngoko -> Krama Madya (Kanggo Kula) -> Krama Inggil (Kanggo Guru/Wong Tuwa)',
              isi: 'Mangan -> nedha (kula) / dhahar (Ibu/Bapak) | Ngombe -> ngombe (kula) / ngunjuk (Bapak) | Turu -> tilem (kula) / sare (Bapak) | Lunga -> kesah (kula) / tindak (Guru) | Ngomong -> sanjang (kula) / ngendika (Guru).'
            },
            {
              judul: 'Ukara Unggah-Ungguh Kang Bener',
              isi: '"Ibu sampun DHAHAR sekul pecel, dene kula sampun NEDHA." | "Bapak nembe NGUNJUK kopi, dene kula nembe NGOMBE teh."'
            }
          ],
          rumusAtauAturan: [
            'Kanggo Bapak/Ibu/Guru: dhahar, ngunjuk, sare, tindak, ngendika. Kanggo "kula": nedha, ngombe, tilem, kesah, sanjang.'
          ]
        }
      ],
      poinKunci: [
        'Teks pawarta = fakta 5W+1H; Teks persuasi = ajakan ("Ayo...").',
        'Paugeran Macapat Pangkur: 7 gatra (8a - 11i - 8u - 7a - 12u - 8a - 8i).',
        'Paribasan (Adigang adigung adiguna), Bebasan (Ngundhuh wohing pakarti), Saloka (Kebo nusu gudel), Panyandra (Alise nanggal sepisan).',
        'Unggah-ungguh: Ibu/Bapak/Guru = dhahar, ngunjuk, sare, tindak, ngendika; Kula = nedha, ngombe, tilem.'
      ],
      rumusAturan: [
        'Pangkur: 8a - 11i - 8u - 7a - 12u - 8a - 8i.',
        'Krama Inggil Dilarang untuk Diri Sendiri ("Kula")!'
      ],
      polaPikir: [
        'Cek subjek kalimat unggah-ungguh: jika subjeknya "kula", jangan pilih dhahar/sare/ngunjuk.',
        'Hitung jumlah suku kata (wanda) dan huruf vokal paling belakang untuk soal guru wilangan dan guru lagu.'
      ],
      sumberResmi: [
        {
          title: 'Portal Buku Kurikulum Merdeka & Muatan Lokal',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/'
        },
        {
          title: 'Pelestarian Bahasa Daerah & Sastra Nusantara',
          publisher: 'Badan Bahasa Kemendikbudristek',
          url: 'https://badanbahasa.kemdikbud.go.id/'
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
        "Modul BTQ Kelas 6 mengupas tuntas ilmu tajwid Hukum Bacaan Mad (Mad Thabi'i dan 14 cabang Mad Far'i lengkap dengan harakat dan contoh lafaz) serta kajian mendalam Surah Al-Qadr dan Surah Al-'Alaq.",
      modulBab: [
        {
          babTitle: "Bab 1: Mad Thabi'i & Mad Bertemu Hamzah",
          subtitle: "Mad Asli (2 Harakat), Mad Wajib Muttasil, dan Mad Jaiz Munfasil",
          ringkasanBab:
            "Hukum Mad dibagi menjadi Mad Thabi'i (Asli) dan Mad Far'i (Cabang karena bertemu hamzah, sukun, tasydid, atau waqaf).",
          materiDetail: [
            "Mad Thabi'i (Mad Asli): Alif setelah fathah, Wau sukun setelah dhammah, atau Ya sukun setelah kasrah yang tidak bertemu hamzah/sukun/tasydid -> panjang 2 harakat (contoh: قَالَ، يَقُوْلُ، لَيَطْغٰى، يَتَوَلّٰى).",
            "Mad Wajib Muttasil: Mad Thabi'i bertemu huruf Hamzah (ء) DALAM SATU KATA bersambung -> wajib dibaca panjang 4–5 harakat (contoh: جَاءَ، السَّمَاءُ، الشِّتَاءِ، الْمَلٰئِكَةُ).",
            "Mad Jaiz Munfasil: Mad Thabi'i bertemu huruf Hamzah (أ / إ) TERPISAH DI LAIN KATA -> boleh dibaca 2, 4, atau 5 harakat (contoh: إِنَّا أَنْزَلْنٰهُ، كَلَّا إِنَّهَا)."
          ],
          contohNyata: [
            {
              judul: 'Cara Mudah Membedakan Wajib vs Jaiz',
              isi: 'Lihat tanda Hamzah: jika menyatu dalam satu kata (جَاءَ / الْمَلٰئِكَةُ) = Mad Wajib Muttasil. Jika terpisah di kata berikutnya (إِنَّا أَنْزَلْنٰهُ) = Mad Jaiz Munfasil.'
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
            'Mengenal mad berharakat panjang 6 ketukan ketika bertemu tasydid atau sukun, serta mad saat berhenti (waqaf).',
          materiDetail: [
            'Mad Lazim Mutsaqqal Kilmi (6 harakat): Mad Thabi\'i bertemu huruf bertanda TASYDID (ـّ) dalam satu kata (contoh: وَلَا الضَّالِّيْنَ، الْحَاقَّةُ).',
            'Mad Lazim Mukhaffaf Kilmi (6 harakat): Mad Thabi\'i bertemu sukun asli dalam satu kata. Di seluruh Al-Qur\'an HANYA ada satu kata saja (Surah Yunus 51 & 91), yaitu آلْآنَ (aal-aana).',
            'Mad Lazim Harfi Musyba\' / Mutsaqqal Harfi (6 harakat): Huruf pembuka surah yang dieja 3 huruf dan diidghamkan (contoh: الۤمّۤ ، طٰسۤمّۤ).',
            'Mad Lazim Mukhaffaf Harfi (2 harakat): Huruf pembuka surah yang tergabung dalam kalimat حَيٌّ طَهُرَ (ح، ي، ط، هـ، ر), contoh: طٰهٰ dan huruf Ya pada يٰسۤ.',
            'Mad \'Arid Lissukun (2, 4, atau 6 harakat): Mad Thabi\'i diikuti huruf hidup yang disukunkan karena waqaf di akhir ayat (contoh: إِلٰهِ النَّاسِ، رَبِّ الْعَالَمِيْنَ).',
            'Mad Layyin / Lin: Wau sukun (وْ) atau Ya sukun (يْ) didahului harakat fathah lalu diikuti huruf hidup yang diwaqafkan (contoh: مِنْ خَوْفٍ، قُرَيْشٍ، الصَّيْفِ).'
          ],
          contohNyata: [
            {
              judul: 'Pengecualian Unik dalam Mushaf',
              isi: 'Mad Lazim Mukhaffaf Kilmi cuma 1 kata: آلْآنَ! Huruf pembuka 2 harakat ingat rumus: حَيٌّ طَهُرَ.'
            }
          ],
          rumusAtauAturan: [
            'Huruf ح، ي، ط، هـ، ر = 2 harakat (Mukhaffaf Harfi) | Huruf bertasydid dalam kata = 6 harakat (Mutsaqqal Kilmi).'
          ]
        },
        {
          babTitle: "Bab 3: Mad Khusus (Badal, 'Iwad, Silah, Tamkin, Farqi)",
          subtitle: 'Lima Hukum Mad Khusus dalam Ilmu Tajwid',
          ringkasanBab:
            'Mengidentifikasi ciri khas huruf Hamzah, tanwin fathah saat waqaf, Ha\' dhamir, dan pertemuan dua Ya.',
          materiDetail: [
            'Mad Badal (2 harakat): Hamzah bertemu huruf mad dalam satu kata, asalnya dua hamzah berurutan (contoh: اٰمَنُوْا، اُوْتُوْا، إِيْمَانًا).',
            'Mad \'Iwad (2 harakat): Berhenti (waqaf) pada akhir ayat berharakat fathatain (ـً) selain huruf ta\' marbuthah (contoh: عَلِيْمًا حَكِيْمًا dibaca hakiimaa, اَفْوَاجًا dibaca afwaajaa).',
            'Mad Silah Qasirah (2 harakat): Huruf Ha\' dhamir (ـهٗ / ـهٖ) diapit dua huruf berharakat hidup dan TIDAK bertemu hamzah (contoh: لَهٗ مَا، إِنَّهٗ كَانَ).',
            'Mad Silah Tawilah (4–5 harakat): Ha\' dhamir diapit dua huruf hidup dan BERTEMU Hamzah pada kata berikutnya (contoh: بِهٖ أَحَدٌ، مَالَهٗ أَخْلَدَهٗ).',
            'Mad Tamkin (2 harakat): Pertemuan dua huruf Ya dalam satu kata, Ya pertama kasrah bertasydid (يِّ) dan Ya kedua sukun (يْ) (contoh: حُيِّيْتُمْ، النَّبِيِّيْنَ).',
            'Mad Farqi (6 harakat): Mad Badal (hamzah tanya/istifham) bertemu tasydid untuk membedakan kalimat tanya dan berita (contoh: قُلْ آلذَّكَرَيْنِ). Hanya terdapat di 4 tempat dalam Al-Qur\'an.'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Kunci Cepat',
              isi: 'Ha\' dhamir tanpa hamzah = Qasirah (2h) | Ha\' dhamir + hamzah = Tawilah (4-5h) | Dua Ya = Tamkin | Fathatain waqaf = \'Iwad.'
            }
          ],
          rumusAtauAturan: [
            'Mad Farqi hanya ada di 4 tempat di dalam Al-Qur\'an!'
          ]
        },
        {
          babTitle: "Bab 4: Kajian Surah Al-Qadr & Surah Al-'Alaq",
          subtitle: 'Kandungan Ayat, Sejarah Wahyu Pertama, dan Tajwid Surah',
          ringkasanBab:
            'Memahami makna, jumlah ayat, sejarah turunnya, serta hukum tajwid pada Surah Al-Qadr (ke-97) dan Surah Al-\'Alaq (ke-96).',
          materiDetail: [
            'Surah Al-Qadr (surah ke-97, 5 ayat, Makkiyah): artinya Kemuliaan (malam Lailatul Qadar). Kemuliaan beribadah pada Lailatul Qadar lebih baik daripada seribu bulan (ayat 3).',
            'Pada ayat 4 Surah Al-Qadr, lafaz وَالرُّوْحُ (Ar-Ruh) yang turun bersama malaikat adalah Malaikat Jibril a.s. Kata الْمَلٰئِكَةُ mengandung Mad Wajib Muttasil; ayat 1 إِنَّا أَنْزَلْنٰهُ mengandung Mad Jaiz Munfasil.',
            'Ayat 5 penutup Surah Al-Qadr: سَلٰمٌ هِيَ حَتّٰى مَطْلَعِ الْفَجْرِ artinya "Sejahteralah (malam itu) sampai terbit fajar".',
            'Surah Al-\'Alaq (surah ke-96, 19 ayat, Makkiyah): artinya Segumpal Darah. Ayat 1–5 adalah WAHYU PERTAMA kepada Nabi Muhammad saw. di Gua Hira dengan kata pertama اِقْرَأْ (Iqra\' = Bacalah!) — mengajarkan pentingnya membaca dan menuntut ilmu dengan perantaraan pena/kalam (الَّذِيْ عَلَّمَ بِالْقَلَمِ).',
            'Ayat 3 Surah Al-\'Alaq (اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ) TIDAK mengandung hukum mad sama sekali. Ayat 5 berbunyi عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ.',
            'Ayat 6–19 mengecam tokoh kafir Abu Jahal yang melarang Nabi salat di sisi Ka\'bah, dan ditutup ayat 19: "كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ" (bersujud dan mendekatkan diri kepada Allah).'
          ],
          contohNyata: [
            {
              judul: 'Cek Tajwid Ayat Pilihan',
              isi: 'لَيَطْغٰى (ayat 6) & يَتَوَلّٰى (ayat 13) memiliki tanda fathah berdiri di huruf akhir -> hukum bacaannya Mad Thabi\'i (2 harakat).'
            }
          ],
          rumusAtauAturan: [
            'Al-Qadr = ke-97 (5 ayat, Kemuliaan, > 1000 bulan) | Al-\'Alaq = ke-96 (19 ayat, Segumpal Darah, wahyu pertama ayat 1–5).'
          ]
        }
      ],
      poinKunci: [
        'Wajib Muttasil (hamzah 1 kata), Jaiz Munfasil (hamzah lain kata), Mutsaqqal Kilmi (tasydid 1 kata, 6 harakat).',
        'Mukhaffaf Kilmi cuma آلْآنَ; Mukhaffaf Harfi = حَيٌّ طَهُرَ (2 harakat); Mad Farqi cuma 4 tempat.',
        'Surah Al-Qadr (97, 5 ayat): Lailatul Qadar > 1000 bulan, Ar-Ruh = Malaikat Jibril a.s.',
        'Surah Al-\'Alaq (96, 19 ayat): Wahyu pertama (1–5) perintah membaca & belajar dengan kalam; ayat 3 tanpa mad.'
      ],
      rumusAturan: [
        'Mad Badal = 2h | Mad \'Iwad = 2h | Silah Qasirah = 2h | Silah Tawilah = 4–5h | Tamkin = 2h | Farqi = 6h.'
      ],
      polaPikir: [
        'Periksa letak huruf hamzah, sukun, atau tasydid terhadap huruf mad sebelum menentukan nama hukum mad.',
        'Ingat ciri khas ayat-ayat Surah Al-Qadr dan Al-\'Alaq agar tidak tertukar terjemahan ayatnya.'
      ],
      sumberResmi: [
        {
          title: "Al-Qur'an Digital Resmi Kemenag RI (Surah Al-Qadr & Al-'Alaq)",
          publisher: 'Lajnah Pentashihan Mushaf Al-Qur\'an Kemenag RI',
          url: 'https://quran.kemenag.go.id/'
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
    description: 'Modul 3 Bab: Sistem Pencernaan & Gizi, Sistem Pernapasan Manusia, & Jejak Pahlawan.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul IPAS Kelas 6 Semester Ganjil mengintegrasikan IPA (cara kerja sistem pencernaan, gizi seimbang, dan sistem pernapasan beserta gangguannya) serta IPS (perjuangan pahlawan nasional dan tokoh pahlawan daerah Jawa Timur/Sidoarjo).',
      modulBab: [
        {
          babTitle: 'Bab 1: Sistem Pencernaan Manusia & Gizi Seimbang',
          subtitle: 'Organ Pencernaan, Enzim, "Isi Piringku", dan Cara Mencegah Gangguan',
          ringkasanBab:
            'Pencernaan mengolah makanan secara mekanis (fisik) dan kimiawi (enzim) menjadi sari makanan yang diserap darah.',
          materiDetail: [
            'Rongga Mulut: pencernaan mekanis oleh gigi dan kimiawi oleh enzim ptialin (amilase) yang mengubah amilum/karbohidrat menjadi zat gula (maltosa).',
            'Kerongkongan (Esofagus): mendorong makanan ke lambung melalui gerakan meremas yang disebut gerak peristaltik.',
            'Lambung: menghasilkan getah lambung berisi Asam Klorida/HCl (membunuh kuman & mengasamkan makanan), Pepsin (protein -> pepton), dan Renin (mengendapkan protein susu/kasein).',
            'Usus Halus (duodenum, jejunum, ileum): tempat pencernaan kimiawi terakhir dan PENYERAPAN sari-sari makanan oleh jonjot usus (vili).',
            'Usus Besar (Kolon): menyerap kembali air dan garam mineral serta membusukkan sisa makanan menjadi feses dibantu bakteri baik Escherichia coli (E. coli).',
            'Gizi & Gangguan: Protein (telur, ikan, tahu, tempe) = zat pembangun & perbaiki sel rusak. Pedoman "Isi Piringku": 1/2 piring sayur & buah, 1/2 piring makanan pokok & lauk. Diare -> pertolongan pertama larutan oralit; Sembelit -> kurang serat & air putih; Maag/Gastritis -> telat makan & terlalu pedas/asam.'
          ],
          contohNyata: [
            {
              judul: 'Alur Singkat Pencernaan',
              isi: 'Mulut (ptialin) -> Kerongkongan (peristaltik) -> Lambung (HCl) -> Usus Halus (vili serap sari) -> Usus Besar (E. coli & serap air) -> Rektum/Anus.'
            }
          ],
          rumusAtauAturan: [
            'Isi Piringku = 50% Sayur & Buah + 50% Karbohidrat & Protein.'
          ]
        },
        {
          babTitle: 'Bab 2: Sistem Pernapasan Manusia',
          subtitle: 'Saluran Napas, Mekanisme Diafragma, dan Kesehatan Paru-Paru',
          ringkasanBab:
            'Bernapas menghirup oksigen ($O_2$) untuk membakar sari makanan menjadi energi, lalu mengeluarkan karbon dioksida ($CO_2$) dan uap air.',
          materiDetail: [
            'Urutan Jalan Udara Masuk: Hidung -> Faring -> Laring -> Trakea -> Bronkus -> Bronkiolus -> Alveolus.',
            'Katup Epiglotis (pada Laring): menutup saluran pernapasan otomatis saat menelan makanan agar tidak tersedak.',
            'Silia / Rambut Getar (pada Trakea): menyaring dan mendorong debu/benda asing keluar lewat gerak refleks batuk atau bersin.',
            'Alveolus: gelembung halus di ujung bronkiolus yang menjadi tempat pertukaran gas oksigen ($O_2$) dan karbon dioksida ($CO_2$).',
            'Pernapasan Perut (Diafragma) saat INSPIRASI (menghirup): otot diafragma berkontraksi menjadi datar -> rongga dada membesar -> udara masuk.',
            'Gangguan Pernapasan: Emfisema (kerusakan alveolus akibat asap rokok jangka panjang), Asma (penyempitan saluran napas karena alergi debu/dingin/bulu), TBC (infeksi menular bakteri Mycobacterium tuberculosis).',
            'Hubungan Pencernaan & Pernapasan: Glukosa dari usus halus dibakar oleh gas oksigen ($O_2$) dari paru-paru untuk menghasilkan energi tubuh.'
          ],
          contohNyata: [
            {
              judul: 'Menjaga Udara Bersih di Kota Sidoarjo',
              isi: 'Menanam pohon hijau, menghindari asap rokok, memakai masker saat berdebu, dan tidak membakar sampah plastik.'
            }
          ],
          rumusAtauAturan: [
            'Urutan Wajib Hafal: Hidung -> Faring -> Laring -> Trakea -> Bronkus -> Bronkiolus -> Alveolus.'
          ]
        },
        {
          babTitle: 'Bab 3: Jejak Sang Pahlawan Nasional & Daerah',
          subtitle: 'Mengenal Jasa Tokoh Kemerdekaan Indonesia & Kabupaten Sidoarjo',
          ringkasanBab:
            'Menghargai jasa para pahlawan dalam merebut dan mengisi kemerdekaan serta meneladani sikap pantang menyerah mereka sebagai pelajar.',
          materiDetail: [
            'R.A. Kartini (Jepara): pelopor kesetaraan hak dan pendidikan perempuan Indonesia, penulis buku "Habis Gelap Terbitlah Terang". Lagu wajib "Ibu Kita Kartini" (dan "Indonesia Raya") diciptakan oleh W.R. Supratman.',
            'Bung Tomo (Sutomo): orator ulung yang membakar semangat arek-arek Suroboyo pada pertempuran 10 November 1945 (Hari Pahlawan) lewat siaran radio.',
            'KH. Hasyim Asy\'ari (Jombang): mencetuskan "Resolusi Jihad" pada 22 Oktober 1945 untuk mempertahankan kemerdekaan Indonesia.',
            'Ki Hajar Dewantara: Bapak Pendidikan Nasional, pendiri Taman Siswa (1922), pencipta semboyan "Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani".',
            'Tokoh di Kabupaten Sidoarjo: HR. Mohammad Mangoendiprodjo (pejuang kemerdekaan asal Sidoarjo/Surabaya yang diabadikan menjadi nama jalan/gedung) serta Ir. H. Djuanda Kartawidjaja (diabadikan menjadi nama Bandara Internasional Juanda di Sedati, Sidoarjo).'
          ],
          contohNyata: [
            {
              judul: 'Sikap Kepahlawanan Pelajar Kelas 6',
              isi: 'Belajar dengan tekun, disiplin, pantang menyerah, serta menjaga persatuan tanpa membeda-bedakan suku dan agama.'
            }
          ],
          rumusAtauAturan: [
            '22 Okt 1945 = Resolusi Jihad (KH. Hasyim Asy\'ari) | 10 Nov 1945 = Hari Pahlawan Surabaya (Bung Tomo).'
          ]
        }
      ],
      poinKunci: [
        'Pencernaan: Mulut (ptialin) -> Kerongkongan (peristaltik) -> Lambung (HCl) -> Usus Halus (vili) -> Usus Besar (E. coli).',
        'Pernapasan: Hidung -> Faring -> Laring (epiglotis) -> Trakea (silia) -> Bronkus -> Bronkiolus -> Alveolus (O₂ & CO₂).',
        'Penyakit: Diare (oralit), Emfisema (rusak alveolus/rokok), Asma (alergi), TBC (Mycobacterium tuberculosis).',
        'Pahlawan: Kartini, Bung Tomo (10 Nov), KH. Hasyim Asy\'ari (22 Okt), Ki Hajar Dewantara, HR. Mangoendiprodjo & Ir. Juanda (Sidoarjo).'
      ],
      rumusAturan: [
        'Inspirasi Diafragma: Kontraksi (mendatar) -> Rongga dada membesar -> Udara masuk.',
        'Pembakaran Energi: Glukosa (Usus Halus) + Oksigen O₂ (Paru-paru) -> Energi.'
      ],
      polaPikir: [
        'Jangan tertukar urutan Faring (tenggorokan atas) baru Laring (pangkal tenggorokan tempat epiglotis).',
        'Cocokkan nama pahlawan dengan daerah dan tanggal peristiwanya.'
      ],
      sumberResmi: [
        {
          title: 'Buku IPAS Kelas VI SD/MI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/ilmu-pengetahuan-alam-dan-sosial-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Pedoman Gizi Seimbang Isi Piringku',
          publisher: 'Kementerian Kesehatan Republik Indonesia',
          url: 'https://ayosehat.kemkes.go.id/isi-piringku-kebutuhan-gizi-harian-seimbang'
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
    description: 'Modul 3 Bab: Perkalian & Pembagian Pecahan, Bilangan Desimal, & Rasio Perbandingan.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Matematika Kelas 6 Semester Ganjil membimbing siswa menguasai operasi hitung perkalian dan pembagian pecahan, konversi serta perbandingan bilangan desimal, dan pemecahan masalah nyata menggunakan rasio senilai.',
      modulBab: [
        {
          babTitle: 'Bab 1: Perkalian & Pembagian Pecahan',
          subtitle: 'Teknik Coret Silang dan Aturan BA-KA-LI (Bagi-Kali-Balik)',
          ringkasanBab:
            'Menghitung perkalian pecahan dengan bilangan asli serta membagi pecahan dan bilangan asli dengan cepat dan akurat.',
          materiDetail: [
            'Perkalian Pecahan dengan Bilangan Asli: Kalikan bilangan asli dengan pembilang, penyebut tetap. Jika penyebut dan bilangan asli punya FPB yang sama, sederhanakan (coret silang) terlebih dahulu.',
            'Mengubah Pecahan Biasa ke Campuran: bagi pembilang dengan penyebut (contoh: $15/4 = 3$ sisa $3$, jadi $3\\ 3/4$).',
            'Pembagian Pecahan dengan Bilangan Asli ($a/b \\div c$): ubah bilangan asli $c$ menjadi $c/1$, lalu pakai BA-KA-LI: $a/b \\times 1/c$.',
            'Pembagian Bilangan Asli dengan Pecahan ($a \\div b/c$): langsung ubah jadi perkalian dan balik pecahannya: $a \\times c/b$.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Perkalian Coret Silang ($3/8 \\times 12$)',
              isi: 'Bagi $8$ dan $12$ dengan $4$ -> menjadi $3/2 \\times 3 = 9/2 = 4\\ 1/2$.'
            },
            {
              judul: 'Contoh Pembagian BA-KA-LI ($6 \\div 3/4$)',
              isi: '$6 \\div 3/4 = 6 \\times 4/3 = 24/3 = 8$ gelas.'
            }
          ],
          rumusAtauAturan: [
            'Perkalian: $a \\times (b/c) = (a \\times b) / c$.',
            'BA-KA-LI: $(a/b) \\div c = (a/b) \\times (1/c)$ | $a \\div (b/c) = a \\times (c/b)$.'
          ]
        },
        {
          babTitle: 'Bab 2: Bilangan Desimal & Perbandingannya',
          subtitle: 'Nilai Tempat, Konversi Pecahan ke Desimal, & Mengurutkan Bilangan',
          ringkasanBab:
            'Memahami nilai tempat di belakang koma dan menyamakan bentuk bilangan sebelum membandingkan atau menjumlahkan.',
          materiDetail: [
            'Nilai Tempat pada "3,4": angka 3 adalah SATUAN, angka 4 adalah PERSEPULUHAN ($4/10$). Angka kedua di belakang koma adalah PERSERATUSAN ($/100$).',
            'Mengubah Pecahan ke Desimal: ubah penyebutnya menjadi 10, 100, atau 1000 (contoh: $3/5 = 6/10 = 0,6$ dan $1/4 = 25/100 = 0,25$).',
            'Mengubah Desimal ke Pecahan Campuran: $2,5 = 25/10 = 5/2 = 2\\ 1/2$.',
            'Membandingkan Desimal: bandingkan angka depan koma dulu, baru persepuluhan, lalu perseratusan. Untuk membandingkan $0,5$ dan $1/4$, samakan menjadi $0,50 > 0,25$.'
          ],
          contohNyata: [
            {
              judul: 'Operasi Campuran Pecahan & Desimal',
              isi: 'Hitung $2 \\times 3/4 + 0,5$: $2 \\times 3/4 = 6/4 = 1,5$, lalu $1,5 + 0,5 = 2,0$.'
            }
          ],
          rumusAtauAturan: [
            '$1/2 = 0,5$ | $1/4 = 0,25$ | $3/4 = 0,75$ | $1/5 = 0,2$ | $3/5 = 0,6$ | $4/5 = 0,8$.'
          ]
        },
        {
          babTitle: 'Bab 3: Rasio, Rasio Satuan, & Perbandingan Senilai',
          subtitle: 'Menyamakan Satuan, Rasio Total, dan Rasio Selisih',
          ringkasanBab:
            'Rasio membandingkan dua besaran sejenis dalam bentuk paling sederhana menggunakan FPB.',
          materiDetail: [
            'Aturan Urutan Rasio: Perhatikan kalimat soal! Jika ditanya "rasio air terhadap sirup", maka angka air ditulis di DEPAN dan sirup di BELAKANG ($4 : 1$).',
            'Wajib Samakan Satuan Terlebih Dahulu: contoh 45 menit dibanding 1,5 jam -> ubah 1,5 jam = 90 menit -> sederhanakan $45 : 90 = 1 : 2$. Contoh 30 detik dibanding 2 menit -> ubah 2 menit = 120 detik -> $30 : 120 = 1 : 4$.',
            'Rasio Bagian terhadap Keseluruhan: hitung jumlah total seluruh item dulu! (Misal 6 apel + 9 jeruk = 15 total -> rasio apel terhadap seluruh buah = $6 : 15 = 2 : 5$).',
            'Rasio Satuan: cari nilai untuk 1 satuan dulu (contoh: 5 buku Rp20.000 -> 1 buku Rp4.000 -> 8 buku Rp32.000).'
          ],
          contohNyata: [
            {
              judul: 'Rumus Rasio Jumlah & Selisih',
              isi: 'Diketahui Jumlah (Laki : Perempuan = 2 : 3, total 25) -> Laki = $[2 / (2+3)] \\times 25 = 10$. Diketahui Selisih (Kakak : Adik = 5 : 3, selisih 6 thn) -> Kakak = $[5 / (5-3)] \\times 6 = 15$ thn.'
            }
          ],
          rumusAtauAturan: [
            'Diketahui Jumlah = $[Rasio\\ Ditanya / (Jumlah\\ Rasio)] \\times Total$.',
            'Diketahui Selisih = $[Rasio\\ Ditanya / (Selisih\\ Rasio)] \\times Selisih$.'
          ]
        }
      ],
      poinKunci: [
        'Perkalian pecahan bisa pakai coret silang; pembagian pecahan wajib BA-KA-LI (Bagi jadi Kali lalu balik).',
        'Pada desimal, angka pertama di belakang koma adalah persepuluhan ($/10$).',
        'Rasio wajib samakan satuan dulu (jam->menit, menit->detik) lalu sederhanakan dengan FPB.',
        'Perhatikan rasio diketahui jumlah ($+$) vs diketahui selisih ($-$) dan urutan A terhadap B.'
      ],
      rumusAturan: [
        '$(a/b) \\div c = (a/b) \\times (1/c)$ | $a \\div (b/c) = a \\times (c/b)$.',
        '1 jam = 60 menit | 1 menit = 60 detik.'
      ],
      polaPikir: [
        'Selalu cek apakah soal menanyakan "terhadap pasangannya" atau "terhadap SELURUH jumlah" (jangan lupa menjumlahkan!).',
        'Ubah pecahan dan desimal ke bentuk sejenis sebelum menghitung.'
      ],
      sumberResmi: [
        {
          title: 'Buku Matematika SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/matematika-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Katalog Perbukuan Matematika Kemendikbud',
          publisher: 'Kemendikbudristek RI',
          url: 'https://buku.kemdikbud.go.id/'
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
        'Modul PAI dan Budi Pekerti Kelas 6 Semester Ganjil mengajak siswa mendalami pesan Surah Ad-Duha, 4 Asmaulhusna indah, akhlak mulia kepada tetangga (muslim & nonmuslim), perbedaan infak-sedekah-hadiah, dan keteladanan Abu Bakar As-Siddiq serta Umar bin Khattab.',
      modulBab: [
        {
          babTitle: 'Bab 1: Mengkaji Surah Ad-Duha',
          subtitle: 'Pesan Harapan, Kasih Sayang kepada Yatim, dan Bersyukur',
          ringkasanBab:
            'Surah Ad-Duha adalah surah ke-93 dalam Al-Qur\'an terdiri atas 11 ayat, tergolong Makkiyah, dan diturunkan setelah Surah Al-Fajr untuk menghibur hati Nabi Muhammad saw.',
          materiDetail: [
            'Ayat 3: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلٰى" (Tuhanmu tidak meninggalkan engkau dan tidak pula membencimu).',
            'Ayat 6–8: Allah mengingatkan nikmat perlindungan saat Nabi yatim, petunjuk ketika bingung, dan kecukupan ketika berada dalam kekurangan.',
            'Ayat 9 & 10: "فَاَمَّا الْيَتِيْمَ فَلَا تَقْهَرْ ۝ وَاَمَّا السَّاۤىِٕلَ فَلَا تَنْهَرْ" -> melarang berlaku sewenang-wenang terhadap anak yatim dan melarang menghardik/membentak orang yang meminta-minta.',
            'Ayat 11 (Penutup): "وَاَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ" -> perintah senantiasa mensyukuri dan menyatakan nikmat pemberian Allah Swt.'
          ],
          contohNyata: [
            {
              judul: 'Penerapan di Sekolah',
              isi: 'Menyayangi teman yang sudah yatim, berbicara lembut kepada siapa saja yang meminta bantuan, serta selalu mengucapkan Alhamdulillah atas nilai maupun rezeki.'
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
            'Mengenal arti masing-masing sifat mulia Allah dan wujud pengamalannya dalam sikap sehari-hari.',
          materiDetail: [
            'Al-Ghaffaar (Yang Maha Pengampun): menutup dosa-dosa hamba-Nya yang bersungguh-sungguh bertaubat.',
            'Al-\'Afuw (Yang Maha Pemaaf): menghapuskan dosa hamba secara total seolah-olah kesalahan itu tidak pernah terjadi (lebih tinggi tingkatannya dari sekadar menutup). Diteladani dengan ikhlas memaafkan teman tanpa menyimpan dendam.',
            'Al-Waahid (Yang Maha Esa): satu-satunya Tuhan yang berhak disembah, tidak beranak dan tidak diperanakkan. Diteladani dengan bertauhid dan menjauhi perbuatan syirik/percaya jimat.',
            'As-Shamad (Yang Maha Dibutuhkan / Tempat Bergantung): seluruh makhluk membutuhkan Allah, sedangkan Allah tidak butuh siapa pun. Diteladani dengan selalu berdoa memohon pertolongan kepada Allah sebelum berusaha.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Al-Ghaffaar vs Al-\'Afuw',
              isi: 'Al-Ghaffaar = mengampuni dan menutupi aib dosa | Al-\'Afuw = memaafkan dan menghapus total bekas dosa.'
            }
          ],
          rumusAtauAturan: [
            'Al-Ghaffaar (Pengampun) · Al-\'Afuw (Pemaaf/Penghapus Dosa) · Al-Waahid (Maha Esa) · As-Shamad (Tempat Bergantung).'
          ]
        },
        {
          babTitle: 'Bab 3: Akhlak Bertetangga & Amalan Berbagi',
          subtitle: 'Toleransi Tetangga Nonmuslim serta Beda Infak, Sedekah, dan Hadiah',
          ringkasanBab:
            'Kesempurnaan iman diwujudkan melalui akhlak baik kepada tetangga dan semangat berbagi harta maupun kebaikan.',
          materiDetail: [
            'Hadis Riwayat Bukhari & Muslim: Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berbuat baik dan memuliakan tetangganya (menjenguk saat sakit, mendoakan, membantu).',
            'QS Al-Mumtahanah ayat 8: Terhadap tetangga/teman nonmuslim yang tidak memerangi umat Islam, kita wajib berbuat baik, bersikap adil, bertoleransi, dan bekerja sama dalam kebaikan sosial.',
            'INFAK: mengeluarkan harta atau uang di jalan Allah untuk kemaslahatan umat (misal infak masjid).',
            'SEDEKAH: pemberian ikhlas semata mengharap rida Allah yang cakupannya lebih luas (bisa harta benda maupun non-harta seperti senyum ramah, tenaga, dan ilmu bermanfaat).',
            'HADIAH: pemberian berupa barang untuk menghormati, memuliakan, atau menyenangkan hati penerima (contoh: kado ulang tahun teman).'
          ],
          contohNyata: [
            {
              judul: 'Hikmah Berbagi',
              isi: 'Infak, sedekah, dan hadiah TIDAK membuat harta habis/miskin, melainkan membersihkan sifat kikir, mempererat silaturahmi, dan melipatgandakan pahala serta keberkahan rezeki.'
            }
          ],
          rumusAtauAturan: [
            'Infak = harta/materi | Sedekah = harta & non-harta (senyum/tenaga) | Hadiah = penghargaan/mempererat kasih sayang.'
          ]
        },
        {
          babTitle: 'Bab 4: Keteladanan Khulafaur Rasyidin (1 & 2)',
          subtitle: 'Khalifah Abu Bakar As-Siddiq r.a. dan Khalifah Umar bin Khattab r.a.',
          ringkasanBab:
            'Mempelajari kepemimpinan dua khalifah pertama setelah wafatnya Nabi Muhammad saw. yang jujur, dermawan, tegas, adil, dan sederhana.',
          materiDetail: [
            'Abu Bakar As-Siddiq r.a. (Khalifah ke-1, 11–13 H / 632–634 M): nama lengkap Abdullah bin Abu Quhafah (nama kecil Atiq). Gelar "As-Siddiq" (yang membenarkan) diberikan saat beliau langsung membenarkan peristiwa Isra\' dan Mi\'raj Nabi.',
            'Jasa Besar Abu Bakar: menyetujui usulan Umar untuk mengumpulkan & membukukan ayat Al-Qur\'an dalam satu mushaf, serta menumpas gerakan murtad (perang Riddah) dan nabi palsu Musailamah Al-Kazzab.',
            'Umar bin Khattab r.a. (Khalifah ke-2, 13–23 H / 634–644 M): bergelar "Al-Faruq" (pemisah tegas antara yang hak/benar dan batil/salah) dan menjadi pemimpin pertama yang memakai gelar resmi "Amirul Mukminin".',
            'Jasa Besar Umar: menetapkan sistem penanggalan Kalender Hijriah (mulai hijrah Nabi) dan mendirikan lembaga perbendaharaan negara "Baitul Mal". Beliau sangat sederhana, adil, dan sering menyamar malam hari berkeliling Kota Madinah membantu rakyat kecil yang kelaparan.'
          ],
          contohNyata: [
            {
              judul: 'Teladan di Sekolah',
              isi: 'Ketua kelas yang adil, jujur menyampaikan hasil musyawarah, dan berani menegakkan aturan tanpa pilih kasih meneladani Abu Bakar dan Umar.'
            }
          ],
          rumusAtauAturan: [
            'Abu Bakar = As-Siddiq, Pembukuan Mushaf, Perang Riddah | Umar = Al-Faruq, Amirul Mukminin, Kalender Hijriah, Baitul Mal.'
          ]
        }
      ],
      poinKunci: [
        'QS Ad-Duha (93, 11 ayat): turun setelah Al-Fajr; jangan hardik yatim/peminta; syukuri nikmat Allah.',
        'Asmaulhusna: Al-Ghaffaar (Pengampun), Al-\'Afuw (Pemaaf penghapus dosa), Al-Waahid (Maha Esa), As-Shamad (Tempat Bergantung).',
        'Infak (harta) vs Sedekah (harta & non-harta seperti senyum) vs Hadiah (kado/penghargaan).',
        'Abu Bakar As-Siddiq (11–13 H, mushaf Al-Qur\'an) & Umar bin Khattab (13–23 H, Al-Faruq, Amirul Mukminin, Hijriah, Baitul Mal).'
      ],
      rumusAturan: [
        'Keimanan sejati = kesalehan ibadah kepada Allah + akhlak mulia kepada sesama manusia.'
      ],
      polaPikir: [
        'Bedakan jasa kedua khalifah: mengumpulkan Al-Qur\'an (Abu Bakar) vs kalender Hijriah & Baitul Mal (Umar).'
      ],
      sumberResmi: [
        {
          title: 'Buku PAI dan Budi Pekerti Kelas VI SD (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek & Kemenag RI',
          url: 'https://buku.kemdikbud.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-sd-kelas-vi'
        },
        {
          title: "Al-Qur'an Digital Kemenag RI (Surah Ad-Duha)",
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://quran.kemenag.go.id/'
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
    description: 'Modul 5 Bab: Permainan Invasi, Bola Voli, Rounders/Kasti, Pencak Silat, & Senam Lantai.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul PJOK Kelas 6 Semester Ganjil membahas teknik dasar 5 cabang pembelajaran olahraga: permainan invasi, permainan net (bola voli), permainan lapangan (rounders/kasti), bela diri pencak silat, dan gerak dominan senam lantai beserta keselamatan berlatih.',
      modulBab: [
        {
          babTitle: 'Bab 1: Permainan Invasi (Bola Tangan Modifikasi)',
          subtitle: 'Formasi Berbanjar, Overhead Pass, dan Dribbling Zig-Zag',
          ringkasanBab:
            'Melatih penguasaan gerak melempar, menangkap, dan menggiring bola dalam permainan invasi yang dimodifikasi untuk sekolah dasar.',
          materiDetail: [
            'Formasi Berbanjar (Passing Run): siswa berbaris memanjang ke belakang, siswa paling depan melempar bola ke belakang lalu segera berlari berpindah ke ujung barisan belakang.',
            'Overhead Pass: memegang bola dengan kedua tangan di atas kepala lalu melempar lurus tanpa memantul ke tanah -> melatih kekuatan otot lengan dan konsentrasi menangkap bola atas.',
            'Dribbling Mengitari Cone: menggiring bola berlari berbelok-belok mengitari kerucut rintangan -> melatih kelincahan bergerak dan kontrol bola saat berbelok arah.',
            'Tujuan Modifikasi Aturan Bola Tangan SD: memudahkan penguasaan teknik dasar dan membuat seluruh siswa aktif bermain bersama.'
          ],
          contohNyata: [
            {
              judul: 'Fokus Latihan Invasi',
              isi: 'Berbanjar = passing run; Overhead = kekuatan lengan; Cone zig-zag = kelincahan & kontrol bola.'
            }
          ],
          rumusAtauAturan: [
            'Semua variasi permainan invasi menjunjung kerja sama tim dan sportivitas (fair play).'
          ]
        },
        {
          babTitle: 'Bab 2: Permainan Net (Bola Voli)',
          subtitle: 'Passing Bawah, Passing Atas, Servis Bawah, & Servis Atas',
          ringkasanBab:
            'Menguasai empat teknik dasar permainan bola voli dan modifikasi latihan bertahap di kelas 6.',
          materiDetail: [
            'Passing Bawah: kedua lengan lurus rapat di depan badan untuk menerima servis lawan atau bola rendah. Sikap benar: kedua lutut sedikit ditekuk mengeper dan badan agak condong ke depan.',
            'Passing Atas (Set): jari-jari kedua tangan dibuka membentuk setengah lingkaran seperti mangkuk di atas kepala untuk mendorong bola ke atas sebagai umpan spiker.',
            'Servis Bawah: teknik servis paling mudah bagi pemula SD; bola dipegang tangan non-dominan lalu dipukul dari bawah ayunan tangan dominan.',
            'Servis Atas: bola dilambungkan tinggi di atas kepala lalu dipukul keras dari belakang atas -> laju bola lebih keras, cepat, dan menukik tajam ke area lawan.',
            'Modifikasi Voli Kelas 6 (boleh menangkap bola lalu maksimal 2 sentuhan passing sebelum diseberangkan): membantu siswa menguasai teknik passing secara bertahap dan benar.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Passing Bawah vs Passing Atas',
              isi: 'Bola datang rendah/servis -> Passing Bawah (lengan rapat, lutut mengeper). Umpan bola tinggi untuk smash -> Passing Atas (jari mangkuk).'
            }
          ],
          rumusAtauAturan: [
            'Pemula = Servis Bawah | Serangan Servis Menukik = Servis Atas.'
          ]
        },
        {
          babTitle: 'Bab 3: Permainan Lapangan (Rounders & Kasti)',
          subtitle: 'Lemparan Mendatar, Menangkap Bola Tanah, Grip, & Self-Toss',
          ringkasanBab:
            'Teknik melempar, menangkap, memegang pemukul, dan memukul bola dalam permainan lapangan.',
          materiDetail: [
            'Lemparan Bola Mendatar: arah lintasan bola lurus cepat sejajar dada atau bahu.',
            'Menangkap Bola Menggelinding Menyusur Tanah: sikap badan jongkok atau membungkuk rendah dengan kedua telapak tangan dekat permukaan tanah menghadap depan.',
            'Cara Memegang Tongkat Pemukul (Grip): kedua tangan memegang bagian pegangan pemukul secara rapat dan berdekatan.',
            'Latihan Memukul Mandiri (Self-Toss): melambungkan bola ke atas menggunakan satu tangan sendiri lalu memukulnya dengan stick menggunakan tangan lainnya.'
          ],
          contohNyata: [
            {
              judul: '5 Variasi Lemparan Rounders',
              isi: 'Melambung (tinggi), Mendatar (sejajar dada/bahu), Rendah, Menggelinding tanah, dan Lemparan khusus pelambung (pitcher).'
            }
          ],
          rumusAtauAturan: [
            'Grip yang benar = kedua tangan rapat berdekatan di pegangan stick.'
          ]
        },
        {
          babTitle: 'Bab 4: Bela Diri Pencak Silat',
          subtitle: 'Kuda-Kuda, Tendangan, Elakan Tanpa Kontak, & Kombinasi Tangkisan',
          ringkasanBab:
            'Menguasai teknik serangan kaki dan belaan menghindar (elakan) serta kombinasi jurus dasar pencak silat.',
          materiDetail: [
            'Kuda-Kuda: sikap kaki menapak kuat menopang seluruh serangan maupun belaan.',
            'Tendangan Depan (Lurus): mengangkat kaki lurus ke depan dengan perkenaan pangkal jari kaki atau tumit.',
            'Tendangan Samping: badan dimiringkan ke samping lalu meluruskan tungkai menggunakan bagian pisau kaki (sisi luar telapak kaki).',
            'Elakan (menghindar TANPA kontak fisik): Elakan Bawah (merendah/jongkok hindari pukulan kepala/dada atas), Elakan Atas (melompat angkat kedua kaki hindari tendangan bawah), Elakan Samping (geser badan kiri/kanan hindari serangan lurus dari depan).',
            'Kombinasi Tangkisan & Pukulan: menangkis serangan dari dalam ke luar lalu segera membalas pukulan depan tinju. Saat ujian jurus dasar (kuda-kuda tengah -> tangkisan silang tinggi -> pukulan ketok), sikap mental wajib fokus, tenang, bertenaga, dan seimbang.'
          ],
          contohNyata: [
            {
              judul: 'Logika Arah Elakan',
              isi: 'Serangan mengarah ATAS (kepala) -> kita turun/ELAKAN BAWAH. Serangan mengarah BAWAH (kaki) -> kita lompat/ELAKAN ATAS.'
            }
          ],
          rumusAtauAturan: [
            'Elakan = menghindar tanpa menyentuh tubuh lawan | Tangkisan = membendung serangan dengan kontak lengan/kaki.'
          ]
        },
        {
          babTitle: 'Bab 5: Gerak Dominan Senam Lantai',
          subtitle: 'Handstand, Guling Lenting, Meroda, dan Keselamatan Matras',
          ringkasanBab:
            'Melatih kekuatan lengan bahu, kelenturan, keseimbangan, dan keberanian di atas matras secara aman.',
          materiDetail: [
            'Latihan Dasar Menuju Handstand (berdiri dengan tangan): berjalan maju bertumpu tangan, lompat kelinci, dan merangkak panggul tinggi.',
            'Guling Lenting (Neck Spring): tidur telentang/jongkok -> menggulingkan badan lalu melecutkan kedua kaki ke atas depan hingga melenting berdiri (arah putaran depan-belakang). Latihan pasangan: lecutkan kaki sambil tangan memegang pergelangan kaki teman yang berdiri.',
            'Meroda (Cartwheel): memutar tubuh KE SAMPING kanan/kiri menyerupai roda bertumpu tangan-tangan-kaki-kaki bergantian. Tahap awal pemula: meroda mengangkat pinggang dengan kedua lutut ditekuk dibantu teman/guru.',
            'Faktor Keselamatan Utama: lakukan pemanasan cukup, wajib pakai matras empuk, dan berlatih bertahap dengan pengawasan guru.'
          ],
          contohNyata: [
            {
              judul: 'Bedakan Arah Putaran',
              isi: 'Guling Lenting = putaran depan-belakang | Meroda (Cartwheel) = putaran ke samping kanan atau kiri.'
            }
          ],
          rumusAtauAturan: [
            'Wajib Matras Empuk + Pemanasan Cukup + Bertahap di Bawah Pengawasan!'
          ]
        }
      ],
      poinKunci: [
        'Invasi: Passing run (berbanjar), Overhead pass (kekuatan lengan), Zig-zag cone (kelincahan).',
        'Voli: Passing bawah (lutut mengeper), Passing atas (jari mangkuk), Servis bawah (pemula) vs Servis atas (menukik).',
        'Rounders: Mendatar (sejajar dada), Grip rapat berdekatan, Self-toss (lambung & pukul sendiri).',
        'Silat & Senam: Elakan bawah/atas/samping tanpa kontak; Meroda ke samping vs Guling lenting depan-belakang.'
      ],
      rumusAturan: [
        'Karakter PJOK: Sportivitas (fair play), kerja sama tim, disiplin, dan percaya diri.'
      ],
      polaPikir: [
        'Bayangkan posisi tubuh lawan saat menjawab soal Pencak Silat (serangan atas -> elak ke bawah; serangan bawah -> lompat ke atas).',
        'Selalu utamakan faktor keselamatan (matras, pemanasan, bertahap) untuk soal praktik senam lantai.'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru PJOK SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-pendidikan-jasmani-olahraga-dan-kesehatan-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Katalog Perbukuan PJOK Kemendikbud',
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
    description: 'Modul 4 Bab: Kesatuan Sila Pancasila, Kedudukan Pancasila, Norma & Hak/Kewajiban, & Musyawarah.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Pendidikan Pancasila Kelas 6 Semester Ganjil menanamkan kesadaran bahwa Pancasila adalah satu kesatuan utuh, memahami 3 kedudukan Pancasila, kepatuhan pada 4 norma dan keseimbangan hak-kewajiban, serta tata cara bermusyawarah mufakat.',
      modulBab: [
        {
          babTitle: 'Bab 1: Pancasila Sebagai Satu Kesatuan yang Utuh',
          subtitle: 'Keterkaitan Antarsila dari Sila Pertama hingga Sila Kelima',
          ringkasanBab:
            'Kelima sila Pancasila saling menjiwai dan tidak terpisahkan. Jika satu sila dilanggar, maka pengamalan sila lainnya ikut melemah dan tercederai.',
          materiDetail: [
            'Sila ke-1 (Ketuhanan YME) menjiwai dan melandasi keempat sila berikutnya.',
            'Contoh Sila 1 + Sila 4: berdoa bersama sebelum memulai musyawarah pemilihan ketua kelas.',
            'Contoh Sila 3 (Persatuan Indonesia): memakai bahasa Indonesia yang baik saat berdiskusi, mengikuti upacara bendera khidmat, serta bangga memakai seragam batik produk pengrajin lokal Sidoarjo.',
            'Contoh Sila 2 + Sila 5: warga RT/RW bergotong royong membantu tetangga yang sakit atau tertimpa banjir tanpa membeda-bedakan suku maupun agama.'
          ],
          contohNyata: [
            {
              judul: 'Hubungan Saling Menguatkan',
              isi: 'Menghormati keberagaman agama teman (Sila 1) + menolongnya dengan adil (Sila 2 & 5) = memperkuat persatuan sekolah (Sila 3).'
            }
          ],
          rumusAtauAturan: [
            'Lima sila Pancasila = satu kesatuan bulat dan utuh yang tidak bisa dipisah-pisahkan.'
          ]
        },
        {
          babTitle: 'Bab 2: Tiga Kedudukan Pancasila & Pemersatu Bangsa',
          subtitle: 'Dasar Negara, Pandangan Hidup Bangsa, dan Ideologi Negara',
          ringkasanBab:
            'Memahami perbedaan fungsi Pancasila dalam mengatur negara, membimbing perilaku harian rakyat, dan mewujudkan cita-cita bersama.',
          materiDetail: [
            'Pancasila sebagai DASAR NEGARA: seluruh peraturan perundang-undangan dan penyelenggaraan pemerintahan Indonesia wajib bersumber serta berlandaskan pada Pancasila.',
            'Pancasila sebagai PANDANGAN HIDUP BANGSA: pedoman dan petunjuk arah bertingkah laku bagi seluruh rakyat Indonesia dalam kehidupan sehari-hari.',
            'Pancasila sebagai IDEOLOGI NEGARA: cita-cita luhur dan tujuan bersama yang ingin diwujudkan oleh bangsa Indonesia.',
            'Peran Pancasila dalam Keberagaman: sebagai alat pemersatu bangsa yang memperkukuh persatuan dalam kebinekaan suku, agama, ras, dan budaya.'
          ],
          contohNyata: [
            {
              judul: 'Pembeda Mudah 3 Kedudukan',
              isi: 'Aturan hukum & pemerintahan = Dasar Negara | Pedoman perilaku sehari-hari = Pandangan Hidup | Cita-cita & tujuan bangsa = Ideologi Negara.'
            }
          ],
          rumusAtauAturan: [
            'Dasar Negara (hukum) · Pandangan Hidup (perilaku) · Ideologi (cita-cita).'
          ]
        },
        {
          babTitle: 'Bab 3: Norma, Hak, dan Kewajiban Anak',
          subtitle: '4 Jenis Norma Masyarakat serta Keseimbangan Hak & Kewajiban',
          ringkasanBab:
            'Norma adalah aturan tingkah laku untuk menciptakan ketertiban. Pelaksanaan hak dan kewajiban harus selalu seimbang.',
          materiDetail: [
            'Norma Agama: bersumber dari wahyu Tuhan YME dalam kitab suci; sanksinya berupa dosa dan balasan di akhirat.',
            'Norma Kesusilaan: bersumber dari bisikan hati nurani manusia (contoh: jujur mengembalikan dompet teman yang jatuh meski tidak ada yang melihat).',
            'Norma Kesopanan: bersumber dari adat istiadat / tata krama pergaulan setempat (contoh: membungkukkan badan dan mengucap permisi saat lewat di depan orang tua).',
            'Norma Hukum: ditetapkan oleh negara, bersifat paling tegas dan memaksa, dengan sanksi nyata berupa denda uang, kurungan, atau penjara.',
            'Hak Anak: segala sesuatu yang mutlak dimiliki dan layak diterima anak sejak lahir (di sekolah: mendapat ilmu, fasilitas sekolah, nilai adil).',
            'Kewajiban Anak: segala sesuatu yang wajib dikerjakan penuh tanggung jawab (di rumah: hormati orang tua & bantu rumah; di masyarakat: jaga ketertiban & kebersihan lingkungan). Prinsip utama: dahulukan kewajiban sebelum menuntut hak!'
          ],
          contohNyata: [
            {
              judul: 'Hubungan Norma, Kewajiban, dan Hak Bersama',
              isi: 'Warga mematuhi norma hukum & kewajiban tidak membuang sampah di sungai -> semua warga mendapat hak lingkungan bersih, aman, dan tertib.'
            }
          ],
          rumusAtauAturan: [
            'Kitab suci = Agama | Hati nurani = Kesusilaan | Tata krama = Kesopanan | Negara/denda/penjara = Hukum.'
          ]
        },
        {
          babTitle: 'Bab 4: Budaya Musyawarah Mufakat (Sila ke-4)',
          subtitle: 'Langkah Musyawarah, Etika Diskusi, dan Voting',
          ringkasanBab:
            'Musyawarah adalah pembahasan bersama untuk mencapai keputusan mufakat demi kepentingan umum.',
          materiDetail: [
            'Ciri Musyawarah Demokratis: mengutamakan kepentingan umum, setiap peserta punya hak sama menyampaikan pendapat, keputusan berdasar kesepakatan bersama (mufakat), dan TIDAK memaksakan kehendak pribadi.',
            'Langkah Urut Musyawarah: (1) Tentukan topik masalah dan pilih pemimpin musyawarah -> (2) Setiap peserta menyampaikan pendapat bergiliran -> (3) Mendiskusikan kelebihan dan kekurangan tiap usul untuk mencari titik temu -> (4) Menyepakati mufakat -> (5) Melaksanakan hasil bersama.',
            'Etika Saat Teman Berbicara: dengarkan dengan tenang hingga selesai, baru angkat tangan jika ingin menanggapi (jangan memotong atau menertawakan).',
            'Sikap Jika Pendapat Kita Tidak Terpilih: menerima keputusan dengan lapang dada dan tetap ikut melaksanakannya penuh tanggung jawab.',
            'Jalan Keluar Jika Mufakat Buntu: lakukan pemungutan suara terbanyak (voting) yang disepakati bersama.'
          ],
          contohNyata: [
            {
              judul: 'Contoh Penerapan Musyawarah',
              isi: 'Di Sekolah: menyusun jadwal piket kelas & rencana pentas seni | Di Rumah: menentukan tujuan liburan keluarga & pembagian tugas rumah.'
            }
          ],
          rumusAtauAturan: [
            'Urutan Keputusan: Musyawarah Mufakat dahulu -> Jika buntu baru Voting terbanyak.'
          ]
        }
      ],
      poinKunci: [
        'Sila-sila Pancasila adalah satu kesatuan utuh (melanggar 1 sila melemahkan sila lainnya).',
        '3 Kedudukan: Dasar Negara (hukum), Pandangan Hidup (perilaku), Ideologi (cita-cita).',
        '4 Norma: Agama (wahyu/dosa), Kesusilaan (hati nurani), Kesopanan (tata krama), Hukum (tegas/denda/penjara).',
        'Dahulukan kewajiban baru tuntut hak; Musyawarah (Sila 4) utamakan mufakat -> voting jika buntu.'
      ],
      rumusAturan: [
        'Hak = yang kita TERIMA | Kewajiban = yang wajib kita KERJAKAN dengan tanggung jawab.'
      ],
      polaPikir: [
        'Cari kata kunci sumber aturan pada soal Norma (kitab suci / hati nurani / adat sopan santun / negara).',
        'Dalam soal musyawarah, selalu pilih sikap yang menghargai perbedaan pendapat dan menerima hasil bersama.'
      ],
      sumberResmi: [
        {
          title: 'Buku Pendidikan Pancasila SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek & BPIP',
          url: 'https://buku.kemdikbud.go.id/katalog/pendidikan-pancasila-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Buku Resmi Kemendikbudristek',
          publisher: 'Kemendikbudristek RI',
          url: 'https://buku.kemdikbud.go.id/'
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
    description: 'Modul 3 Bab: Unsur, Prinsip & Ritme Seni Rupa, Kerajinan Makrame, & Suvenir Anyaman.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Seni Rupa Kelas 6 Semester Ganjil membahas unsur dan prinsip dasar seni rupa (khususnya ritme), seni kerajinan tangan makrame melalui teknik ikatan dan simpul tali, serta kerajinan anyaman bahan alami dan sintetis untuk suvenir.',
      modulBab: [
        {
          babTitle: 'Bab 1: Unsur, Prinsip, dan Ritme Seni Rupa',
          subtitle: '6 Unsur Rupa, Prinsip Penekanan & Proporsi, serta 3 Jenis Ritme',
          ringkasanBab:
            'Karya seni rupa 2D maupun 3D yang indah tersusun dari perpaduan 6 unsur rupa dan 5 prinsip pengorganisasiannya.',
          materiDetail: [
            '6 Unsur Seni Rupa: (1) Garis (jejak titik bergerak: lurus, lengkung, zig-zag, diagonal), (2) Warna (3 warna primer/pokok: MERAH, BIRU, KUNING), (3) Bidang/Bentuk, (4) Ruang (kesan kedalaman jarak pada gambar 2D lewat hukum perspektif, dekat besar jauh kecil, & tumpang tindih), (5) Tekstur (nyata saat diraba vs TEKSTUR SEMU/visual yang tampak kasar di lukisan namun terasa halus rata saat disentuh), (6) Gelap-Terang / Value (perbedaan intensitas cahaya & arsiran shading agar tampak bervolume 3D).',
            'Prinsip Seni Rupa: Penekanan / Emphasis (menonjolkan satu bagian sebagai pusat perhatian/focal point agar tidak membosankan), Proporsi & Harmoni (perbandingan ukuran antarbagian yang serasi/wajar, misal ukuran kepala sebanding badan), Kesatuan (unity), Keseimbangan, dan Ritme (irama).',
            'Jenis Ritme: Ritme Berulang (motif sama terus), Ritme Berselang / Alternating (pengulangan 2 motif bergantian seperti lingkaran-segitiga-lingkaran-segitiga), dan Ritme Gradasi / Progressive (perubahan ukuran atau warna bertahap dari kecil ke besar atau muda ke tua).',
            'Langkah Pertama Menggambar Motif Ritme: tentukan motif dasar yang akan diulang secara teratur (contoh nyata: motif batik, pagar berulang, barisan pohon).'
          ],
          contohNyata: [
            {
              judul: 'Tekstur Nyata vs Tekstur Semu',
              isi: 'Batang kayu asli diraba kasar = Tekstur Nyata. Lukisan bebatuan gunung di kanvas rata = Tekstur Semu (visual).'
            }
          ],
          rumusAtauAturan: [
            'Warna Primer = Merah, Biru, Kuning | Ritme A-B-A-B = Berselang | Kecil -> Sedang -> Besar = Gradasi.'
          ]
        },
        {
          babTitle: 'Bab 2: Ikatan dan Simpul dalam Makrame',
          subtitle: 'Teknik Kerajinan Tali Tanpa Alat Jahit',
          ringkasanBab:
            'Makrame adalah teknik kerajinan tekstil/hiasan dengan cara mengikat dan menyimpul untaian tali secara berulang.',
          materiDetail: [
            'Perbedaan Ikatan vs Simpul: IKATAN menghubungkan tali pada benda/penyangga (kayu atau cincin) sebagai fondasi, sedangkan SIMPUL menyilangkan antar-tali hingga mengunci membentuk pola.',
            'Jenis Simpul Makrame: simpul dasar, simpul datar (square knot), half hitch, dan simpul ganda.',
            'Bahan Tali Makrame: tali katun, tali rami, tali nilon, tali kur, dan tali jute.',
            'Aturan Panjang Tali: panjang potongan tali wajib disiapkan sekitar 4 sampai 8 KALI panjang karya jadi yang direncanakan.',
            'Urutan Membuat Makrame: siapkan tali -> ikat ujung tali pada kayu/cincin -> buat simpul dasar berulang -> atur pola -> rapikan sisa tali.',
            'Produk & Penilaian: gantungan pot tanaman, gantungan kunci, tas kecil, hiasan dinding. Dinilai dari kerapian simpul, keteraturan pola, kekuatan ikatan, dan keindahan keseluruhan.'
          ],
          contohNyata: [
            {
              judul: 'Menghitung Kebutuhan Tali',
              isi: 'Jika ingin membuat gantungan pot sepanjang 50 cm, siapkan tali sepanjang 200 cm – 400 cm (4–8× lipat) agar tidak kehabisan di tengah simpul.'
            }
          ],
          rumusAtauAturan: [
            'Panjang Tali Awal = 4× sampai 8× Panjang Karya Jadi.'
          ]
        },
        {
          babTitle: 'Bab 3: Aneka Anyaman untuk Suvenir',
          subtitle: 'Bahan Alami vs Sintetis, Ragam Motif, & Finishing Tepi',
          ringkasanBab:
            'Menganyam adalah teknik mengaitkan atau menyilangkan (tumpang-tindih) helaian bahan lentur secara bergantian membentuk benda hias atau fungsional.',
          materiDetail: [
            'Bahan Alami Anyaman: daun pandan, rotan, bambu, mendong, dan eceng gondok. Sebelum dianyam wajib direndam air atau dijemur sesuai aturan agar LENTUR, lemas, dan tidak mudah patah.',
            'Bahan Sintetis (Buatan): kertas warna, pita satin, tali plastik, dan benang.',
            'Ragam Motif & Arah Sumbu: motif polos, kepang, berlubang, geometris, dan bunga. Berdasarkan sumbu: anyaman tunggal, anyaman ganda, dan anyaman tiga sumbu.',
            'Finishing Tepi Anyaman: melipat, menyelipkan, atau mengikat tepi helaian agar susunan anyaman terkunci kuat dan tidak terurai. Agar bernilai jual tinggi dapat ditambah pita, manik-manik, atau sentuhan cat.',
            'Contoh Suvenir Anyaman Praktis: tatakan gelas (coaster), tempat pensil, gantungan kunci, dan tas mini.'
          ],
          contohNyata: [
            {
              judul: 'Beda Makrame (Bab 2) vs Anyaman (Bab 3)',
              isi: 'Makrame = mengikat & menyimpul untaian tali | Anyaman = menyilangkan tumpang-tindih helaian bahan lentur.'
            }
          ],
          rumusAtauAturan: [
            'Bahan alami direndam agar lentur | Tepi anyaman dilipat/selipkan agar terkunci kuat.'
          ]
        }
      ],
      poinKunci: [
        'Warna primer: merah, biru, kuning; Tekstur semu = terlihat kasar di lukisan tapi halus saat diraba.',
        'Ritme: Berulang (sama), Berselang (A-B-A-B), Gradasi (berubah bertahap); Emphasis = pusat perhatian.',
        'Makrame: Ikatan (tali ke penyangga) vs Simpul (tali dikunci); panjang tali 4–8× panjang karya jadi.',
        'Anyaman: menyilangkan bahan alami (pandan, rotan, bambu, mendong, eceng gondok) atau sintetis (kertas, pita, plastik).'
      ],
      rumusAturan: [
        'Panjang tali makrame = 4–8 × panjang karya jadi.',
        'Urutan makrame: siapkan tali -> ikat di kayu/cincin -> buat simpul berulang -> atur pola -> rapikan sisa tali.'
      ],
      polaPikir: [
        'Bedakan kata kunci teknik kriya: menyimpul tali = Makrame; menyilangkan tumpang-tindih = Anyaman.',
        'Pada ritme dekoratif, amati apakah polanya bergantian (berselang) atau membesar bertahap (gradasi).'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru Seni Rupa SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Sistem Informasi Perbukuan Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-seni-rupa-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Buku Seni Budaya Kemendikbud',
          publisher: 'Kemendikbudristek RI',
          url: 'https://buku.kemdikbud.go.id/'
        }
      ]
    }
  }
];

export const SUBJECT_MAP: Record<string, SubjectInfo> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);
