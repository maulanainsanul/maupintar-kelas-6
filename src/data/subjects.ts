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
    description: 'Modul 4 Bab (Kemendikbud): Surat & Unsur Cerita, Wawancara & Kalimat Efektif, Legenda & Majas, serta Eksplanasi & Laporan.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Indonesia Kelas VI Semester Ganjil mengacu pada buku paket resmi Kemendikbudristek ("Bahasa Indonesia: Anak-Anak yang Mengubah Dunia", Bab 1–4) dan EYD V/KBBI: menelaah unsur intrinsik cerita serta menulis surat resmi/pribadi, formulir, dan surel; menggali biografi melalui peta pikiran, wawancara (ADIKSIMBA), kalimat efektif, serta kata baku KBBI; membedakan teks deskripsi/argumentasi, ragam cerita rakyat, fakta vs opini, majas, dan kalimat langsung/tidak langsung; serta menyusun ringkasan teks eksplanasi ilmiah, laporan hasil pengamatan, poster, dan makna denotatif/konotatif.',
      modulBab: [
        {
          babTitle: 'Bab 1: Bangga Menjadi Anak Indonesia (Cerita, Surat, Formulir, & Surel)',
          subtitle: 'Tokoh/Watak/Amanat, Ide Pokok, Surat Resmi vs Pribadi, Formulir, & Surel',
          ringkasanBab:
            'Melatih siswa menelaah unsur intrinsik cerita (termasuk peran tokoh dan ide pokok paragraf), membedakan ciri surat resmi dan surat pribadi, mengisi formulir dengan data baku, serta menulis surel secara santun.',
          materiDetail: [
            'Unsur Intrinsik Cerita Pendek (seperti kisah Hana "Aku Anak Indonesia"): Tokoh (pelaku cerita: Protagonis = berwatak baik/utama, Antagonis = penentang/berwatak buruk, Tritagonis = penengah), Watak (sifat tokoh), Latar (tempat, waktu, suasana), Alur (urutan peristiwa maju/mundur/campuran), dan Amanat (pesan moral penulis).',
            'Ide Pokok & Kalimat Utama: Ide pokok adalah gagasan inti yang mendasari keseluruhan isi paragraf (biasanya terdapat pada kalimat utama di awal/deduktif atau akhir/induktif paragraf), sedangkan kalimat lain berfungsi sebagai kalimat penjelas.',
            'Surat Resmi vs Surat Pribadi: Surat Resmi dikeluarkan instansi/lembaga memakai 9 unsur lengkap (kop/kepala surat, nomor surat, lampiran, perihal, tanggal, alamat tujuan, salam pembuka, isi berbahasa baku, salam penutup & tanda tangan/stempel). Surat Pribadi ditulis perorangan untuk teman/keluarga memakai bahasa santai akrab tanpa kop atau nomor surat.',
            'Formulir & Kwitansi: Formulir adalah lembar isian resmi data diri yang wajib diisi jujur, lengkap, dan sesuai petunjuk (misal Tempat, Tanggal Lahir: "Sidoarjo, 14 Mei 2014"). Kwitansi adalah bukti pembayaran sah yang memuat nama penerima, jumlah uang (angka & huruf), keperluan, tanggal, dan tanda tangan.',
            'Surat Elektronik (Surel/E-mail): Pesan digital melalui internet (`nama@domain.com`) yang tetap wajib mencantumkan kolom Kepada (To), Subjek (judul singkat maksud pesan), salam pembuka, isi yang jelas, dan salam penutup sopan.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Surat Resmi vs Surat Pribadi',
              isi: 'Undangan rapat wali murid dari Kepala SD Negeri di Sidoarjo memakai KOP SURAT, NOMOR SURAT, dan bahasa baku (Surat Resmi); surat cerita liburan kepada sepupu memakai bahasa akrab tanpa kop (Surat Pribadi).'
            },
            {
              judul: 'Mengidentifikasi Watak Tokoh & Ide Pokok',
              isi: 'Hana yang berani dan teman-teman yang ramah termasuk tokoh protagonis. Untuk mencari ide pokok paragraf, temukan kalimat yang paling umum dan dijelaskan oleh kalimat-kalimat sesudahnya.'
            }
          ],
          rumusAtauAturan: [
            'Surat Resmi = Kop + Nomor + Perihal + Bahasa Baku | Surat Pribadi = Tanpa Kop/Nomor + Bahasa Akrab.',
            'Tokoh: Protagonis (baik) · Antagonis (penentang) · Tritagonis (penengah) | Ide Pokok = inti kalimat utama.'
          ]
        },
        {
          babTitle: 'Bab 2: Musisi Indonesia di Pentas Dunia (Wawancara, KBBI, & Kalimat Efektif)',
          subtitle: 'Peta Pikiran, Pedoman Wawancara ADIKSIMBA, Kalimat Efektif, & Kata Baku',
          ringkasanBab:
            'Membimbing siswa merangkum teks biografi tokoh (seperti pianis Joey Alexander) dengan peta pikiran, melakukan wawancara bertahap dengan ADIKSIMBA, serta memakai kalimat efektif dan kosakata baku KBBI.',
          materiDetail: [
            'Peta Pikiran (Mind Map): Bagan bercabang yang menempatkan topik utama di tengah lalu menghubungkannya ke subtopik kunci agar isi teks biografi panjang lebih mudah dipahami dan diingat.',
            'Wawancara & 4 Tahapnya: Tanya jawab antara pewawancara (penanya) dan narasumber (orang yang ahli atau mengalami peristiwa) untuk menggali fakta. Urutannya: (1) Tentukan topik & hubungi narasumber -> (2) Susun daftar pertanyaan ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana) -> (3) Wawancara dengan bahasa santun tanpa memotong -> (4) Tulis laporan hasil wawancara.',
            'Kalimat Efektif (EYD V): Kalimat yang singkat, jelas, tidak bertele-tele, hemat kata (hindari pemborosan seperti "para siswa-siswa" -> cukup "para siswa" atau "siswa-siswa"; "agar supaya" -> cukup "agar"), serta memiliki minimal Subjek (S) dan Predikat (P) yang jelas.',
            'Kata Baku vs Tidak Baku (KBBI): Kata baku sesuai kaidah KBBI dipakai pada surat resmi, laporan, dan teks eksplanasi. Contoh wajib hafal: apotek (bukan apotik), izin (bukan ijin), atlet (bukan atlit), aktivitas (bukan aktifitas), praktik (bukan praktek), nasihat (bukan nasehat), jadwal (bukan jadual), kualitas (bukan kwalitas).'
          ],
          contohNyata: [
            {
              judul: 'Perbaikan Kalimat Tidak Efektif -> Efektif',
              isi: 'Salah: "Para siswa-siswa kelas enam harus belajar agar supaya pintar." | Benar: "Para siswa kelas enam harus belajar agar pintar."'
            },
            {
              judul: 'Pertanyaan Wawancara ADIKSIMBA Santun',
              isi: '"Selamat pagi, Pak. Kapan Bapak mulai merintis usaha Batik Tulis Jetis Sidoarjo ini, dan bagaimana cara menjaga kualitas warnanya?"'
            }
          ],
          rumusAtauAturan: [
            'ADIKSIMBA = Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana | Kalimat Efektif = S + P jelas + hemat kata.',
            'Kata Baku KBBI: apotek, izin, atlet, aktivitas, praktik, nasihat, jadwal, kualitas.'
          ]
        },
        {
          babTitle: 'Bab 3: Taman Nasional & Situs Warisan Dunia (Cerita Rakyat, Fakta/Opini, & Majas)',
          subtitle: 'Teks Deskripsi vs Argumentasi, Legenda/Fabel/Mite, Fakta/Opini, Majas, & Kalimat Langsung',
          ringkasanBab:
            'Mengenal ragam teks deskripsi dan argumentasi, membedakan empat jenis cerita rakyat, memisahkan fakta dari opini, mengenali gaya bahasa (majas), serta mengubah kalimat langsung menjadi tidak langsung.',
          materiDetail: [
            'Teks Deskripsi vs Argumentasi: Deskripsi menggambarkan objek nyata (misal Taman Nasional Komodo atau Tanjung Puting) seolah pembaca melihat dan merasakannya langsung. Argumentasi menyampaikan gagasan atau pendapat penulis yang diperkuat data, fakta, dan alasan logis.',
            'Ragam Cerita Rakyat: (1) Legenda = diyakini pernah terjadi & menjelaskan asal-usul tempat (Malin Kundang, Sangkuriang, Danau Toba); (2) Mite/Mitos = berkaitan dengan dewa, roh, atau kekuatan gaib; (3) Fabel = tokohnya hewan berperilaku seperti manusia (Kancil & Buaya, Kura-Kura & Kelinci); (4) Dongeng = cerita khayalan mengandung pesan budi pekerti (Timun Mas, Bawang Merah & Bawang Putih).',
            'Fakta vs Opini: Fakta adalah kejadian atau data nyata yang terukur dan dapat dibuktikan kebenarannya (contoh: Taman Nasional Tanjung Puting berada di Kalimantan Tengah). Opini adalah pendapat, dugaan, atau penilaian pribadi (ditandai kata: menurut saya, sebaiknya, paling, sepertinya).',
            'Majas (Gaya Bahasa): Metafora (perbandingan langsung tanpa kata hubung: "raja hutan", "bintang kelas"), Asosiasi/Simile (memakai kata "seperti", "bagai", "laksana": "wajahnya cerah bagai mentari"), Personifikasi (benda mati seolah hidup seperti manusia: "angin berbisik lembut"), Hiperbola (melebih-lebihkan: "suaranya menggelegar membelah angkasa").',
            'Kalimat Langsung vs Tidak Langsung: Kalimat langsung menirukan ucapan persis memakai tanda petik ("..."), sedangkan kalimat tidak langsung melaporkan kembali tanpa tanda petik dengan memakai "bahwa/agar" dan mengubah kata ganti ("kamu" -> "aku", "saya" -> "ia/beliau").'
          ],
          contohNyata: [
            {
              judul: 'Kalimat Langsung ke Tidak Langsung',
              isi: 'Langsung: Ibu berkata, "Kamu harus belajar dengan giat sebelum ujian." -> Tidak Langsung: Ibu berkata bahwa aku harus belajar dengan giat sebelum ujian.'
            },
            {
              judul: 'Peta Nilai Moral Cerita Rakyat',
              isi: 'Malin Kundang = berbakti kepada orang tua | Bawang Putih = jujur & baik hati | Timun Mas = kerja keras & pantang menyerah | Kura-Kura & Kelinci = tidak sombong.'
            }
          ],
          rumusAtauAturan: [
            'Fakta = data nyata objektif | Opini = pendapat/dugaan ("menurut saya", "sepertinya").',
            'Kalimat Langsung ("...") -> Kalimat Tidak Langsung (pakai "bahwa", ubah kata ganti, hapus tanda petik).'
          ]
        },
        {
          babTitle: 'Bab 4: Jeda untuk Iklim (Eksplanasi, Laporan Pengamatan, Poster, & Makna Kata)',
          subtitle: 'Struktur Eksplanasi & Laporan Observasi, Konjungsi, Sinonim/Antonim, & Denotatif/Konotatif',
          ringkasanBab:
            'Memahami teks eksplanasi ilmiah sebab-akibat, struktur laporan pengamatan dan poster lingkungan, kata hubung, sinonim/antonim, serta makna denotatif dan konotatif.',
          materiDetail: [
            'Teks Eksplanasi Ilmiah: Teks nonfiksi faktual yang menjawab "mengapa" dan "bagaimana" peristiwa alam/sosial terjadi secara runtut sebab-akibat. Strukturnya 3 bagian: (1) Pernyataan Umum (definisi/pengenalan topik), (2) Deretan Penjelas (proses sebab-akibat rinci), dan (3) Penutup / Simpulan / Interpretasi.',
            'Laporan Hasil Pengamatan (Observasi) & Poster: Laporan pengamatan ditulis faktual setelah mengamati objek langsung dengan struktur urut: (1) Judul, (2) Tujuan Pengamatan, (3) Hasil Pengamatan (data & tempat/waktu), dan (4) Simpulan. Poster adalah media kampanye perpaduan gambar mencolok dan kalimat ajakan singkat-persuasif (misal ajakan hemat listrik dan kurangi plastik).',
            'Konjungsi (Kata Hubung): Sebab ("karena", "sebab"), Akibat ("sehingga", "maka"), Syarat ("jika", "apabila"), Pertentangan ("tetapi", "sedangkan"), dan Penambah Informasi ("selain itu", "juga").',
            'Sinonim (persamaan makna: fakta = kenyataan, dampak = akibat) & Antonim (lawan makna: hemat x boros, global x lokal).',
            'Makna Denotatif vs Konotatif: Denotatif adalah makna sebenarnya sesuai kamus KBBI ("Ibu menyiram bunga melati"). Konotatif adalah makna kiasan bernilai rasa, seperti: bunga desa (gadis tercantik di desa), tangan besi (pemimpin keras/otoriter), panjang tangan (suka mencuri), banting tulang (bekerja keras), tangan kanan (orang kepercayaan), rendah hati (tidak sombong), besar kepala (sombong), ringan tangan (suka menolong atau memukul sesuai konteks), dan murah hati (suka memberi).'
          ],
          contohNyata: [
            {
              judul: 'Meringkas Teks Eksplanasi & Grafik',
              isi: 'Baca judul dan paragraf 1 -> tandai kata kunci sebab-akibat tiap paragraf -> susun 1–2 kalimat ringkas per paragraf dengan kata sendiri.'
            },
            {
              judul: 'Denotatif vs Konotatif dalam Kalimat',
              isi: 'Denotatif: "Jari tangannya tergigit semut merah." | Konotatif: "Meskipun juara kelas, Rina tetap rendah hati (tidak sombong) kepada semua teman."'
            }
          ],
          rumusAtauAturan: [
            'Eksplanasi = Pernyataan Umum -> Deretan Penjelas -> Simpulan | Laporan Observasi = Judul -> Tujuan -> Hasil -> Simpulan.',
            'Konjungsi: karena/sebab (sebab) · sehingga/maka (akibat) · jika/apabila (syarat) · selain itu (tambahan).'
          ]
        }
      ],
      poinKunci: [
        'Surat Resmi (kop, nomor, perihal, bahasa baku) x Pribadi; Protagonis (baik) x Antagonis (penentang) x Tritagonis (penengah); Ide Pokok = inti kalimat utama.',
        'Wawancara memakai ADIKSIMBA; Kalimat Efektif = S+P jelas & hemat kata; Kata Baku KBBI: apotek, izin, atlet, aktivitas, praktik, nasihat.',
        'Fakta (data nyata) x Opini (pendapat); Majas (Metafora, Simile, Personifikasi, Hiperbola); Kalimat Langsung ("...") x Tidak Langsung.',
        'Eksplanasi (Pernyataan Umum -> Deretan Penjelas -> Simpulan), Laporan Observasi (Judul-Tujuan-Hasil-Simpulan), & Denotatif (kamus) x Konotatif (kiasan).'
      ],
      rumusAturan: [
        'Konjungsi: karena/sebab (sebab) · sehingga/maka (akibat) · jika/apabila (syarat) · selain itu (penambah).',
        'Ungkapan Konotatif: tangan kanan (kepercayaan), panjang tangan (mencuri), rendah hati (tidak sombong), banting tulang (kerja keras).'
      ],
      polaPikir: [
        'Uji Fakta vs Opini dengan mencari bukti terukur (Fakta) atau kata penilaian subjektif seperti "menurut saya", "sebaiknya", "paling" (Opini).',
        'Saat mencari kalimat efektif, coret kata yang bermakna ganda seperti "agar supaya", "para siswa-siswa", atau "saling bantu-membantu".'
      ],
      sumberResmi: [
        {
          title: 'Buku Bahasa Indonesia: Anak-Anak yang Mengubah Dunia (Kelas VI)',
          publisher: 'Sistem Informasi Perbukuan Kemendikdasmen RI',
          url: 'https://buku.kemendikdasmen.go.id/katalog/bahasa-indonesia-anak-anak-yang-mengubah-dunia-untuk-sdmi-kelas-vi'
        },
        {
          title: 'KBBI VI Daring Resmi (Cek Kata Baku & Makna Kata)',
          publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen RI',
          url: 'https://kbbi.kemendikdasmen.go.id/'
        },
        {
          title: 'Portal Resmi Badan Bahasa (EYD V & Sastra)',
          publisher: 'Badan Bahasa Kemendikdasmen RI',
          url: 'https://badanbahasa.kemendikdasmen.go.id/'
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
    description: 'Modul 4 Unit (My Next Words + Sidoarjo): Vegetables, Hygiene Habits, Past Tense (V2 & Was/Were), & Feelings/Recount.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Bahasa Inggris Kelas VI Semester Ganjil memadukan buku paket resmi Kemendikbudristek ("My Next Words Grade 6" Unit 1–6) dan modul siswa Kabupaten Sidoarjo: menguasai kosakata sayuran sehat & ungkapan kesukaan (too/either), kebiasaan hidup bersih (Hygiene Habits + modal should), tata bahasa Simple Past Tense (Regular & Irregular Verbs V2, kalimat negatif didn\'t + V1, tanya Did + S + V1, serta nominal was/were), ungkapan perasaan (feelings), WH-Questions lampau, dan Time Order Words.',
      modulBab: [
        {
          babTitle: 'Unit 1: Vegetables & Expressing Likes / Dislikes',
          subtitle: 'Kosakata Sayuran Sehat, Kandungan Gizi, Dialog Kesukaan, serta "Too" vs "Either"',
          ringkasanBab:
            'Mempelajari nama sayuran dalam bahasa Inggris beserta ciri warna, bentuk, dan cara penyajiannya, serta cara menyatakan suka atau tidak suka dengan sopan.',
          materiDetail: [
            'Sayuran Populer & Manfaatnya: Carrot (wortel — panjang berwarna oranye cerah, kaya Vitamin A untuk kesehatan mata/eyes), Spinach (bayam — sayuran hijau kaya zat besi), Cabbage (kubis/kol — bulat berdaun lapis), Lettuce (selada), Cucumber (mentimun), Tomato (tomat), Broccoli (brokoli), Cauliflower (kembang kol).',
            'Sayuran yang Harus Dimasak & Ciri Khasnya: Potato (kentang — umumnya tidak dimakan mentah/cannot eat raw, harus dimasak dahulu), Eggplant / Aubergine (terong ungu panjang yang lembut saat digoreng atau dimasak balado), Corn (jagung kuning manis, lezat dibakar/grilled), Pumpkin (labu bulat besar berkulit oranye tebal).',
            'Bumbu Dapur: Onion (bawang bombay/merah — berbau tajam hingga membuat mata berair/make eyes water), Garlic (bawang putih), Chili (cabai pedas).',
            'Pola Dialog Likes/Dislikes & Kesamaan: "Do you like broccoli?" -> "Yes, I do." / "No, I don\'t." Alasan: "I don\'t like onions because they make me cry." Untuk kesamaan kalimat positif pakai "too" ("I like carrots, too"), sedangkan kalimat negatif pakai "either" ("I don\'t like raw onions, either").'
          ],
          contohNyata: [
            {
              judul: 'Dialog Tanya Jawab Sayuran Favorit',
              isi: 'Dina: "What is your favorite vegetable?" | Edo: "My favorite vegetable is corn because it is sweet and yellow."'
            },
            {
              judul: 'Penggunaan "Too" vs "Either"',
              isi: 'Positif: "Ayu likes spinach, and Budi likes spinach, TOO." | Negatif: "Siti doesn\'t like raw onions, and Ani doesn\'t like them, EITHER."'
            }
          ],
          rumusAtauAturan: [
            'Do you like [noun]? -> Yes, I do / No, I don\'t. | Positif = ... too | Negatif = ... either.'
          ]
        },
        {
          babTitle: 'Unit 2: Our Hygiene Habits & Giving Advice ("Should")',
          subtitle: 'Rutinitas Kebersihan Diri Sehari-Hari, Frekuensi, & Saran Kesehatan',
          ringkasanBab:
            'Menguasai ungkapan rutinitas menjaga kebersihan diri (oral, hand, nail, hair, body hygiene) dan memberikan saran kesehatan memakai "should / shouldn\'t".',
          materiDetail: [
            'Brush my teeth (menggosok gigi dengan toothbrush & toothpaste): minimal dua kali sehari (twice a day — pagi setelah sarapan dan malam sebelum tidur).',
            'Wash my hands (mencuci tangan dengan sabun/soap dan air mengalir): wajib dilakukan sebelum makan (before eating) dan setelah memakai toilet (after using the toilet) agar bebas kuman (free from harmful germs).',
            'Cut my nails (memotong kuku memakai nail clipper): dilakukan rutin seminggu sekali (once a week) agar kotoran dan kuman tidak bersarang di bawah kuku.',
            'Comb my hair (menyisir rambut dengan comb), Wash my hair (keramas mencuci rambut memakai shampoo), dan Take a bath / Take a shower (mandi setiap hari agar badan segar).',
            'Memberi Saran Kesehatan ("Should" vs "Shouldn\'t"): Gunakan "should + Verb 1" untuk hal baik yang dianjurkan ("We should take a shower every day") dan "shouldn\'t + Verb 1" untuk hal yang harus dihindari ("We shouldn\'t eat with dirty hands").'
          ],
          contohNyata: [
            {
              judul: 'Alasan Hidup Bersih dalam Kalimat Inggris',
              isi: '"I wash my hands before eating to keep my body healthy and free from germs." | "I brush my teeth twice a day so my teeth stay clean and strong."'
            }
          ],
          rumusAtauAturan: [
            'Brush teeth = twice a day | Cut nails = once a week | Wash hands = before eating & after using the toilet.',
            'Saran Baik = S + should + Verb 1 | Larangan Saran = S + shouldn\'t + Verb 1.'
          ]
        },
        {
          babTitle: 'Unit 3: Simple Past Tense — Verbs (V2) & Nominal "Was / Were" (My Next Words 1–3)',
          subtitle: 'Regular & Irregular Verbs, Kalimat Negatif/Tanya (Did/Didn\'t), dan Was vs Were',
          ringkasanBab:
            'Menceritakan aktivitas maupun keberadaan di masa lampau sesuai Unit 1–3 buku "My Next Words Grade 6" menggunakan kata kerja bentuk kedua (Verb 2) dan to be lampau (was/were).',
          materiDetail: [
            'Keterangan Waktu Lampau (Adverb of Time): yesterday (kemarin), last night (tadi malam), last week (minggu lalu), last Sunday (Minggu lalu), two days ago (dua hari lalu).',
            'Regular Verbs (+d/+ed): study -> studied, visit -> visited, watch -> watched, cook -> cooked, clean -> cleaned, wash -> washed, walk -> walked, play -> played, look -> looked.',
            'Irregular Verbs (Bentuk V2 Tak Beraturan): go -> went, see -> saw, eat -> ate, buy -> bought, feel -> felt, give -> gave (bukan gived!), make -> made, have -> had, do -> did, take -> took, come -> came, meet -> met, drink -> drank, sleep -> slept.',
            'Aturan Negatif & Tanya (Wajib V1!): Kalimat Positif pakai Verb 2 ("I studied last night"). Kalimat Negatif pakai "didn\'t + Verb 1" ("My sister didn\'t study"; "Rina didn\'t go"). Kalimat Tanya pakai "Did + S + Verb 1?" ("Did you visit the museum? Yes, I did / No, I didn\'t").',
            'Nominal Past ("Was" vs "Were"): Pengganti is/am/are saat tidak ada kata kerja aksi. Gunakan "WAS" untuk I, He, She, It, nama tunggal ("I was in Bali last week"; "He wasn\'t sad"). Gunakan "WERE" untuk You, We, They, subjek jamak ("They were at the library yesterday"; "Were you tired? Yes, I was").'
          ],
          contohNyata: [
            {
              judul: 'Perbandingan Kalimat Verbal vs Nominal Lampau',
              isi: 'Verbal (+): "Siti ATE ice cream and BOUGHT a souvenir." | Verbal (-): "She DIDN\'T EAT ice cream." | Nominal: "Cici WAS happy, and the elephants WERE big."'
            }
          ],
          rumusAtauAturan: [
            'Positif: S + V2 | Negatif: S + didn\'t + V1 | Tanya: Did + S + V1?',
            'Nominal: I / He / She / It + was | You / We / They + were.'
          ]
        },
        {
          babTitle: 'Unit 4: Feelings, WH-Questions, & Recount Stories (My Next Words 4–6)',
          subtitle: 'Kosakata Perasaan (Adjectives), Kata Tanya WH-, & Urutan Cerita (Time Order Words)',
          ringkasanBab:
            'Menanyakan dan mendeskripsikan perasaan di masa lalu, membuat kalimat tanya informatif WH-Questions, serta menyusun teks cerita pengalaman lampau (Recount Text) secara runtut.',
          materiDetail: [
            'Adjectives of Feelings (Kata Sifat Perasaan): happy (senang), sad (sedih), tired (lelah), hungry (lapar), thirsty (haus), angry (marah), scared (takut), worried (khawatir), nervous (gugup), excited (bersemangat). Pola: "How did Cici feel yesterday?" -> "She felt tired" / "She was happy."',
            'WH-Questions dalam Simple Past: What (apa yang dilakukan: "What did you do yesterday?"), Where (tempat: "Where did you go?"), When (waktu: "When did you arrive?"), Who (siapa orangnya: "Who did you go with?"), Why (alasan), How (keadaan/perasaan).',
            'Time Order Words (Kata Urutan Waktu): First (pertama/awalnya) -> Next / Then (kemudian/lalu) -> After that (setelah itu) -> Finally (akhirnya/penutup cerita).',
            'Memahami Teks Recount (Pengalaman ke Kebun Binatang): Kenali kalimat kunci seperti "because feeding the animals was forbidden" (forbidden = dilarang) dan urutkan kegiatan sesuai penanda waktu (First, Next, After that, Finally).'
          ],
          contohNyata: [
            {
              judul: 'Teks Recount Singkat: A Trip to the Zoo',
              isi: '"Yesterday, Edo went to the zoo. First, he bought a ticket. Next, he saw two big tigers sleeping under a tree. He didn\'t feed them because it was forbidden. Finally, he went home happily."'
            }
          ],
          rumusAtauAturan: [
            'WH-Question Past: WH-word + did + S + Verb 1? (atau WH-word + was/were + S?)',
            'Urutan Cerita: First -> Next / Then -> After that -> Finally.'
          ]
        }
      ],
      poinKunci: [
        'Carrot kaya Vitamin A untuk eyes; Potato dimasak dahulu; Eggplant/Aubergine terong ungu; Pumpkin bulat oranye besar; Onion bikin mata berair.',
        'Hygiene: brush teeth twice a day, wash hands before eating & after using the toilet, cut nails once a week, wash hair = keramas; saran = should + V1.',
        'Simple Past V2: go-went, see-saw, eat-ate, buy-bought, feel-felt, give-gave, make-made, have-had, study-studied; negatif = didn\'t + V1; Nominal: I/He/She/It was | You/We/They were.',
        'Feelings (tired, happy, sad, hungry, thirsty, worried) & WH-Questions (What, Where, Who, When, Why, How); Time Order: First -> Next/Then -> After that -> Finally.'
      ],
      rumusAturan: [
        'Verbal Past: (+) S + V2 | (-) S + didn\'t + V1 | (?) Did + S + V1?',
        'Nominal Past: I/He/She/It + was | You/We/They + were.'
      ],
      polaPikir: [
        'Cek apakah ada "did" atau "didn\'t" di kalimat: jika sudah ada "did/didn\'t", kata kerjanya HARUS kembali ke bentuk dasar (Verb 1), bukan Verb 2!',
        'Jika kalimat tidak memiliki kata kerja aksi (hanya diikuti tempat atau kata sifat seperti happy/tired/in Bali), gunakan "was" atau "were".'
      ],
      sumberResmi: [
        {
          title: "My Next Words Grade 6 - Student's Book (Kurikulum Merdeka)",
          publisher: 'EYLC Team, Sistem Informasi Perbukuan Kemendikdasmen RI',
          url: 'https://buku.kemendikdasmen.go.id/katalog/my-next-words-grade-6-students-book-for-elementary-school'
        },
        {
          title: "Teacher's Book - My Next Words Grade 6",
          publisher: 'Sistem Informasi Perbukuan Kemendikdasmen RI',
          url: 'https://buku.kemendikdasmen.go.id/katalog/teachers-book-my-next-words-grade-6'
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
    description: 'Modul 4 Pasinaon (Tantri Basa): Teks Informasi & Pariwara, Tembang Pangkur, Basa Rinengga & Purwakanthi, & Unggah-Ungguh.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Basa Jawa Kelas VI adhedhasar buku Tantri Basa Jawa Timur (Wulangan 1–3) lan modul guru Kabupaten Sidoarjo nyakup 4 pasinaon pokok: mbedakake jinis teks informasi (pawarta 5W+1H, persuasi, pariwara/iklan, lan sesanti/slogan), paugeran sarta nggancarake 11 tembang macapat mligine Tembang Pangkur, basa rinengga (paribasan, bebasan, saloka, panyandra, panyendhu, lan purwakanthi), sarta unggah-ungguh basa Ngoko lan Krama kang trep.',
      modulBab: [
        {
          babTitle: 'Pasinaon 1: Teks Informasi (Pawarta, Persuasi, Pariwara, & Sesanti)',
          subtitle: 'Mbedakake Kabar Fakta Kedadeyan, Ajakan, Iklan, lan Slogan',
          ringkasanBab:
            'Teks informasi nduweni ancas menehi kawruh utawa katrangan adhedhasar kasunyatan nyata (fakta objektif, dudu crita khayalan utawa panemu pribadi penulis).',
          materiDetail: [
            'Titikan Utama Teks Informasi: Isine wujud fakta nyata, ukarane lugas, gampang dimangerteni, lan ora ngemot panemu pribadi penulis.',
            'Teks Pawarta (Berita): Ngabarake kedadeyan nyata kanthi unsur 5W+1H (Apa, Sapa, Kapan, Ing ngendi, Geneya, Kepriye) tanpa ngajak pamaca tumindak (tuladha: pawarta udan deres lan wit ambruk ing Sidoarjo).',
            'Teks Persuasi: Nduweni ancas ngajak, ngyakinake, utawa mbujuk pamaca supaya gelem nindakake tumindak becik (biasane ana tembung ajakan "Ayo...", "Mangga...").',
            'Pariwara (Iklan) & Sesanti (Slogan): Pariwara yaiku teks informasi kang nawakake barang utawa jasa supaya pamaca kepengin tuku/nggunakake. Sesanti (slogan) yaiku ukara cekak, mentes, lan gampang dieling-eling kanggo mbangun semangat (tuladha: "Rawe-rawe rantas, malang-malang putung").',
            'Media Teks Informasi: Media Cetak (koran, majalah, buku pelajaran, brosur) lan Media Elektronik (radhio, televisi, internet).'
          ],
          contohNyata: [
            {
              judul: 'Bedane Pawarta, Persuasi, lan Pariwara',
              isi: 'Pawarta: "Wingi sore udan deres nyebabake wit ambruk ing Sidoarjo." | Persuasi: "Ayo kabeh murid padha njaga karesikan sekolah!" | Pariwara: "Ayo tuku Batik Tulis Jetis Sidoarjo, rega murah kualitas unggul!"'
            }
          ],
          rumusAtauAturan: [
            'Pawarta = kabar fakta 5W+1H | Persuasi = ajakan tumindak becik | Pariwara = iklan barang/jasa | Sesanti = slogan cekak.'
          ]
        },
        {
          babTitle: 'Pasinaon 2: Tembang Macapat & Tembang Pangkur',
          subtitle: '11 Jinis Macapat, Guru Gatra-Wilangan-Lagu, Watak, lan Nggancarake',
          ringkasanBab:
            'Ing kasusastran Jawa ana 11 jinis tembang macapat kang kaiket dening 3 paugeran baku, kanthi fokus ing Wulangan 2 yaiku Tembang Pangkur.',
          materiDetail: [
            '11 Jinis Tembang Macapat: Maskumambang, Mijil, Sinom, Kinanthi, Asmaradana, Gambuh, Dhandhanggula, Durma, Pangkur, Megatruh, lan Pocung (nggambarake lakuning urip manungsa saka lair nganti seda).',
            'Telung Paugeran Baku: (1) Guru Gatra = cacahing larik/baris saben sapada (bait); (2) Guru Wilangan = cacahing wanda (suku kata) saben sak gatra; (3) Guru Lagu (dhong-dhinging swara) = tibaning swara vokal (a, i, u, e, o) ing pungkasan saben gatra.',
            'Tembang Pangkur (Serat Wulangreh / Tantri Basa): Nduweni watak sereng, gagah, tegas, lan mantep kanggo ngandharake pitutur utawa pepenget (tuladha: "Mingkar-mingkuring angkara..."). Cacahing larike ana 7 gatra saben sapada.',
            'Nggancarake Tembang: Kagiyatan ngowahi tembang macapat dadi karangan gancaran (prosa utawa ukara padinan biasa) kanthi negesi tembung angel dhisik supaya pitutur luhure luwih gampang dimangerteni.'
          ],
          contohNyata: [
            {
              judul: 'Ngetung Paugeran Gatra 1 & 2 Tembang Pangkur',
              isi: '"Ming-kar-ming-ku-ring-ang-ka-ra" = 8 wanda, swara pungkasan "a" (8a) | "A-ka-ra-na ka-ren-an mar-di si-wi" = 11 wanda, swara "i" (11i).'
            }
          ],
          rumusAtauAturan: [
            'Paugeran Tembang Pangkur (7 Gatra): 8a - 11i - 8u - 7a - 12u - 8a - 8i.'
          ]
        },
        {
          babTitle: 'Pasinaon 3: Basa Rinengga & Purwakanthi',
          subtitle: 'Paribasan, Bebasan, Saloka, Panyandra, Panyendhu, lan Purwakanthi',
          ringkasanBab:
            'Basa rinengga yaiku basa kang dipaesi supaya katon endah lan ngresepake ing crita utawa geguritan. (Cathetan: teks pawarta nganggo basa lugas saengga dudu basa rinengga).',
          materiDetail: [
            'Paribasan: Unen-unen ajeg panganggone, teges wantah (apa anane, ora ngemu pepindhan). Tuladha: "Becik ketitik ala ketara" (tumindak becik lan ala mesthi bakal ketara), "Jer basuki mawa beya" (gegayuhan mbutuhake ragad/pangurbanan), "Adigang, adigung, adiguna" (ngendelake kekuwatan, pangkat, lan kepinteran).',
            'Bebasan: Unen-unen ajeg, teges entar (kiasan) ngemu pepindhan kahanan, sipat, utawa tumindake manungsa. Tuladha: "Ngundhuh wohing pakarti" (nampa piwales tumindake dhewe), "Kaya banyu karo lenga" (sedulur loro ora bisa rukun).',
            'Saloka: Unen-unen ajeg, teges entar ngemu pepindhan kewan utawa barang minangka jejere. Tuladha: "Kebo nusu gudel" (wong tuwa njaluk wuruk marang wong enom), "Gajah alingan suket teki" (wong gedhe/pangkat sing ndhelikake kaluputane nanging tetep ketara).',
            'Panyandra x Panyendhu: Panyandra kanggo ngalembana (memuji) kaendahan ("Alise nanggal sepisan", "Drijine mucuk eri"); Panyendhu kanggo nyacad utawa nyemomi ("Irunge pesek", "Lambene ndomble").',
            'Purwakanthi (Gandhenge Swara/Tembung): Guru Swara = runtut swara vokale ("Ana awan ana pangan" -> an-an); Guru Sastra = runtut aksara konsonane ("Bobot, bibit, bebet" -> b); Guru Basa/Lumaksita = tembung pungkasan gatra dibaleni ing wiwitan gatra candhake.'
          ],
          contohNyata: [
            {
              judul: 'Mbedakake Paribasan, Bebasan, Saloka, lan Purwakanthi',
              isi: 'Paribasan = wantah (Becik ketitik ala ketara) | Bebasan = kiasan kahanan (Ngundhuh wohing pakarti) | Saloka = kiasan kewan/barang (Kebo nusu gudel) | Purwakanthi = swara/aksara runtut (Bobot, bibit, bebet).'
            }
          ],
          rumusAtauAturan: [
            'Panyandra (ngalembana) x Panyendhu (nyacad) | Adigang (kuwat), Adigung (pangkat), Adiguna (pinter).'
          ]
        },
        {
          babTitle: 'Pasinaon 4: Unggah-Ungguh Basa Jawa',
          subtitle: 'Ragam Ngoko Lugu, Ngoko Alus, Krama Lugu, lan Krama Inggil/Alus',
          ringkasanBab:
            'Ngulinakake tata krama sopan santun nalika guneman karo kanca sebaya, adhik, wong tuwa, utawa Bapak Ibu Guru tanpa nyampur ragam ngoko lan krama.',
          materiDetail: [
            'Ngoko Lugu & Ngoko Alus: Ngoko lugu kabeh tembunge ngoko (kanggo kanca raket/sabangku utawa wong tuwa marang bocah). Ngoko alus tembunge ngoko dicampur krama inggil kanggo ngajeni wong kang wis akrab nanging pangkate luwih dhuwur.',
            'Krama Lugu (Madya) & Krama Alus (Inggil): Krama alus wajib digunakake siswa nalika matur marang Bapak Ibu Guru, wong tuwa, utawa tamu kang diajeni.',
            'Aturan Emas Krama Inggil: Tembung Krama Inggil MUNG kena kanggo ngurmati wong liya (Bapak, Ibu, Simbah, Guru), ORA kena kanggo awak dhewe ("kula"). Kanggo awak dhewe wajib nganggo tembung krama lugu/madya (nedha, nginum, tilem, kesah, matur/sanjang), aja nganggo tembung ngoko.'
          ],
          contohNyata: [
            {
              judul: 'Tabel Tembung Ngoko -> Krama Lugu (Kula) -> Krama Inggil (Guru/Wong Tuwa)',
              isi: 'Mangan -> nedha (kula) / dhahar (Ibu/Bapak) | Ngombe -> nginum (kula) / ngunjuk (Bapak) | Turu -> tilem (kula) / sare (Bapak) | Lunga -> kesah (kula) / tindak (Guru) | Ngomong -> matur/sanjang (kula) / ngendika (Guru) | Teka -> dhateng (kula) / rawuh (Guru).'
            },
            {
              judul: 'Ukara Unggah-Ungguh Kang Trep',
              isi: '"Ibu sampun DHAHAR sekul pecel, dene kula sampun NEDHA." | "Bapak Guru nembe NGENDIKA ing ngajeng kelas, dene kula MATUR kanthi alon."'
            }
          ],
          rumusAtauAturan: [
            'Kanggo Bapak/Ibu/Guru: dhahar, ngunjuk, sare, tindak, ngendika, rawuh. Kanggo "kula": nedha, nginum, tilem, kesah, matur/sanjang, dhateng.'
          ]
        }
      ],
      poinKunci: [
        'Teks informasi: Pawarta (fakta 5W+1H), Persuasi (ajakan "Ayo..."), Pariwara (iklan barang/jasa), Sesanti (slogan cekak); media cetak vs elektronik.',
        '11 Tembang Macapat; Paugeran Pangkur: 7 gatra (8a - 11i - 8u - 7a - 12u - 8a - 8i), watake sereng/gagah, nggancarake = ngowahi dadi prosa.',
        'Paribasan (Becik ketitik ala ketara), Bebasan (Ngundhuh wohing pakarti), Saloka (Kebo nusu gudel, Gajah alingan suket teki), Panyandra x Panyendhu, & Purwakanthi.',
        'Unggah-ungguh: Bapak/Ibu/Guru = dhahar, ngunjuk, sare, tindak, ngendika, rawuh; Kula = nedha, nginum, tilem, kesah, matur.'
      ],
      rumusAturan: [
        'Pangkur: 8a - 11i - 8u - 7a - 12u - 8a - 8i.',
        'Krama Inggil mligi kanggo ngurmati wong liya, ora kena kanggo awake dhewe ("kula").'
      ],
      polaPikir: [
        'Cek jejer (subjek) ukara unggah-ungguh: yen jejere "kula", aja milih dhahar/sare/ngunjuk/rawuh lan aja dicampur tembung ngoko.',
        'Yen ana jeneng kewan utawa barang minangka pepindhan ing wiwitan unen-unen (Kebo, Gajah), iku kalebu Saloka.'
      ],
      sumberResmi: [
        {
          title: 'Buku Tantri Basa Kelas VI SD/MI (Bahasa Jawa Jawa Timur)',
          publisher: 'Dinas Pendidikan Provinsi Jawa Timur',
          url: 'https://dindik.jatimprov.go.id/'
        },
        {
          title: 'Portal Pelestarian Bahasa Daerah & Sastra Nusantara',
          publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen RI',
          url: 'https://badanbahasa.kemendikdasmen.go.id/'
        },
        {
          title: 'KBBI & Kamus Istilah Kebahasaan Resmi',
          publisher: 'Kemendikdasmen Republik Indonesia',
          url: 'https://kbbi.kemendikdasmen.go.id/'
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
    description: "Modul 4 Bab: Alif Lam & Mad Thabi'i, Mad Bertemu Sukun/Tasydid, 6 Mad Khusus, & Surah Al-Qadr/Al-'Alaq.",
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        "Modul BTQ Kelas VI mengupas tuntas ilmu tajwid Hukum Bacaan Alif Lam (Qamariyah dan Syamsiyah), pembagian lengkap 13 Hukum Bacaan Mad (Mad Thabi'i dan cabang Mad Far'i lengkap dengan jumlah harakat serta contoh lafaz mushaf Al-Qur'an), dan kajian ayat, terjemahan, serta tajwid Surah Al-Qadr dan Surah Al-'Alaq.",
      modulBab: [
        {
          babTitle: "Bab 1: Alif Lam (Qamariyah/Syamsiyah), Mad Thabi'i, & Mad Hamzah",
          subtitle: "Hukum Alif Lam (ال), Mad Asli (2 Harakat), Mad Wajib Muttasil, dan Mad Jaiz Munfasil",
          ringkasanBab:
            "Menguasai cara membaca huruf Alif Lam (ال) di awal kata benda Arab serta membedakan Mad Thabi'i dengan dua cabang Mad yang bertemu huruf Hamzah.",
          materiDetail: [
            'Alif Lam Qamariyah (Izhar Qamariyah): Alif Lam (الْ) bertemu salah satu dari 14 huruf ا ب غ ح ج ك و خ ف ع ق ي م هـ (terhimpun: اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ). Tandanya huruf Lam bertanda SUKUN (ـْ) dan bunyi "L" dibaca JELAS tanpa tasydid (contoh: الْقَمَرُ، الْحَمْدُ، الْفَجْرِ، الْمَلٰئِكَةُ).',
            'Alif Lam Syamsiyah (Idgham Syamsiyah): Alif Lam (ال) bertemu salah satu dari 14 huruf sisa (ت ث د ذ ر ز س ش ص ض ط ظ ل ن). Tandanya huruf sesudah Alif Lam bertanda TASYDID (ـّ) sehingga bunyi "L" melebur tidak dibaca jelas (contoh: الشَّمْسُ dibaca asy-syamsu, الضَّالِّيْنَ، النَّاسِ).',
            "Mad Thabi'i (Mad Asli): Alif setelah fathah, Wau sukun setelah dhammah, atau Ya sukun setelah kasrah yang tidak bertemu hamzah, sukun, maupun tasydid -> dibaca panjang 2 harakat / 1 alif (contoh: قَالَ، يَقُوْلُ، لَيَطْغٰى، يَتَوَلّٰى).",
            "Mad Wajib Muttasil: Mad Thabi'i bertemu huruf Hamzah (ء) DALAM SATU KATA bersambung -> wajib dibaca panjang 4–5 harakat (contoh: جَاءَ، السَّمَاءُ، الشِّتَاءِ، الْمَلٰئِكَةُ).",
            "Mad Jaiz Munfasil: Mad Thabi'i bertemu huruf Hamzah (أ / إ) TERPISAH DI LAIN KATA -> boleh dibaca panjang 2, 4, atau 5 harakat (contoh: إِنَّا أَنْزَلْنٰهُ، كَلَّا إِنَّهَا)."
          ],
          contohNyata: [
            {
              judul: 'Membedakan Alif Lam & Wajib vs Jaiz',
              isi: 'Alif Lam bersukun tanpa tasydid = Qamariyah (الْفَجْرِ); bertasydid tanpa sukun Lam = Syamsiyah (النَّاسِ). Hamzah 1 kata = Wajib Muttasil (جَاءَ); lain kata = Jaiz Munfasil (إِنَّا أَنْزَلْنٰهُ).'
            }
          ],
          rumusAtauAturan: [
            'Qamariyah = Lam sukun dibaca jelas "L" | Syamsiyah = huruf setelahnya bertasydid, "L" melebur.',
            "Mad Thabi'i = 2 harakat | Mad Wajib Muttasil = 4–5 harakat (1 kata) | Mad Jaiz Munfasil = lain kata."
          ]
        },
        {
          babTitle: 'Bab 2: Mad Bertemu Sukun, Tasydid, & Fawatihus Suwar',
          subtitle: "Mad Lazim Kilmi/Harfi, Mad 'Arid Lissukun, dan Mad Layyin",
          ringkasanBab:
            'Mengenal hukum mad berharakat panjang 6 ketukan ketika bertemu tasydid atau sukun asli, huruf pembuka surah (Fawatihus Suwar), serta mad saat berhenti (waqaf).',
          materiDetail: [
            "Mad Lazim Mutsaqqal Kilmi (6 harakat): Mad Thabi'i bertemu huruf bertanda TASYDID (ـّ) dalam satu kata (contoh: وَلَا الضَّالِّيْنَ، الْحَاقَّةُ).",
            "Mad Lazim Mukhaffaf Kilmi (6 harakat): Mad Thabi'i bertemu huruf bersukun asli dalam satu kata tanpa tasydid. Di seluruh Al-Qur'an hanya terdapat pada kata آلْآنَ (aal-aana) dalam Surah Yunus ayat 51 dan 91.",
            "Mad Lazim Mutsaqqal Harfi / Harfi Musyba' (6 harakat): Huruf pembuka surah (Fawatihus Suwar) dari kelompok نَقَصَ عَسَلُكُمْ (ن، ق، ص، ع، س، ل، ك، م) yang dieja tiga huruf dan diidghamkan (dilebur bertasydid ke huruf sesudahnya), contohnya huruf Lam pada الۤمّۤ dan huruf Sin pada طٰسۤمّۤ. (Jika dieja 3 huruf tanpa diidghamkan seperti Mim di akhir الۤمّۤ disebut Mukhaffaf Harfi 6 harakat).",
            "Mad Lazim Mukhaffaf Harfi / Mad Thabi'i Harfi (2 harakat): Huruf pembuka surah yang tergabung dalam kalimat حَيٌّ طَهُرَ (ح، ي، ط، هـ، ر) yang dieja dua huruf dan dibaca 2 harakat, contoh: طٰهٰ (Thaa Haa) dan huruf Ya pada يٰسۤ.",
            "Mad 'Arid Lissukun (2, 4, atau 6 harakat): Mad Thabi'i diikuti huruf hidup yang disukunkan karena berhenti (waqaf) di akhir ayat (contoh: إِلٰهِ النَّاسِ، رَبِّ الْعَالَمِيْنَ).",
            "Mad Layyin / Lin (2, 4, atau 6 harakat): Wau sukun (وْ) atau Ya sukun (يْ) didahului harakat fathah lalu diikuti huruf hidup yang diwaqafkan (contoh: مِنْ خَوْفٍ، قُرَيْشٍ، الصَّيْفِ)."
          ],
          contohNyata: [
            {
              judul: 'Pengecualian Unik dalam Mushaf',
              isi: 'Mad Lazim Mukhaffaf Kilmi hanya ada pada kata آلْآنَ (QS Yunus: 51 & 91). Huruf pembuka surah 2 harakat ingat rumus: حَيٌّ طَهُرَ (طٰهٰ); huruf 6 harakat diidghamkan: نَقَصَ عَسَلُكُمْ.'
            }
          ],
          rumusAtauAturan: [
            'ح، ي، ط، هـ، ر = 2 harakat | ن، ق، ص، ع، س، ل، ك، م = 6 harakat | Tasydid dalam kata = 6 harakat (Mutsaqqal Kilmi).'
          ]
        },
        {
          babTitle: "Bab 3: Enam Hukum Mad Khusus (Badal, 'Iwad, Silah, Tamkin, Farqi)",
          subtitle: 'Ciri Khas Hamzah, Tanwin Fathah Waqaf, Ha\' Dhamir, Dua Ya, & Hamzah Tanya',
          ringkasanBab:
            'Mengidentifikasi ciri khas huruf Hamzah di awal kata, tanwin fathah saat waqaf, Ha\' dhamir, pertemuan dua Ya, dan mad pembeda kalimat tanya.',
          materiDetail: [
            "Mad Badal (2 harakat): Hamzah bertemu huruf mad dalam satu kata, asalnya dua hamzah berurutan lalu hamzah kedua diganti huruf mad (contoh: اٰمَنُوْا، اُوْتُوْا، إِيْمَانًا).",
            "Mad 'Iwad (2 harakat): Berhenti (waqaf) pada akhir ayat berharakat fathatain (ـً) selain huruf ta' marbuthah (ة) sehingga tanwin fathah dibaca fathah panjang 2 harakat (contoh: عَلِيْمًا حَكِيْمًا dibaca hakiimaa, اَفْوَاجًا dibaca afwaajaa).",
            "Mad Silah Qasirah (2 harakat): Huruf Ha' dhamir (ـهٗ / ـهٖ) diapit dua huruf berharakat hidup dan TIDAK bertemu hamzah (contoh: لَهٗ مَا، إِنَّهٗ كَانَ).",
            "Mad Silah Tawilah (4–5 harakat): Ha' dhamir diapit dua huruf berharakat hidup dan BERTEMU Hamzah pada kata berikutnya (contoh: بِهٖ أَحَدٌ، مَالَهٗ أَخْلَدَهٗ).",
            "Mad Tamkin (2 harakat): Pertemuan dua huruf Ya dalam satu kata, Ya pertama kasrah bertasydid (يِّ) dan Ya kedua sukun (يْ) (contoh: حُيِّيْتُمْ، النَّبِيِّيْنَ).",
            "Mad Farqi (6 harakat): Mad Badal (hamzah tanya/istifham) bertemu tasydid alif-lam untuk membedakan kalimat tanya dan kalimat berita (contoh: قُلْ آلذَّكَرَيْنِ). Terdapat di 4 tempat dalam Al-Qur'an (QS Al-An'am 143–144, Yunus 59, An-Naml 59)."
          ],
          contohNyata: [
            {
              judul: 'Pasangan Kunci Cepat Mad Khusus',
              isi: 'Ha\' dhamir tanpa hamzah = Qasirah (2h) | Ha\' dhamir + hamzah = Tawilah (4–5h) | Dua Ya = Tamkin | Fathatain waqaf selain ة = \'Iwad.'
            }
          ],
          rumusAtauAturan: [
            'Mad Farqi = 6 harakat (4 tempat di Al-Qur\'an, membedakan kalimat tanya dan kalimat berita).'
          ]
        },
        {
          babTitle: "Bab 4: Kajian Surah Al-Qadr & Surah Al-'Alaq",
          subtitle: 'Kandungan Ayat, Sejarah Wahyu Pertama, dan Analisis Tajwid Surah',
          ringkasanBab:
            'Memahami makna, jumlah ayat, sejarah turunnya, serta hukum tajwid pada Surah Al-Qadr (ke-97) dan Surah Al-\'Alaq (ke-96).',
          materiDetail: [
            'Surah Al-Qadr (surah ke-97, 5 ayat, Makkiyah): artinya Kemuliaan (malam Lailatul Qadar). Kemuliaan beribadah pada Lailatul Qadar lebih baik daripada seribu bulan (ayat 3: خَيْرٌ مِّنْ اَلْفِ شَهْرٍ).',
            'Pada ayat 4 Surah Al-Qadr, lafaz وَالرُّوْحُ (Ar-Ruh) yang turun bersama malaikat adalah Malaikat Jibril a.s. Kata الْمَلٰئِكَةُ mengandung Mad Wajib Muttasil + Alif Lam Qamariyah; ayat 1 إِنَّا أَنْزَلْنٰهُ mengandung Mad Jaiz Munfasil.',
            'Ayat 5 penutup Surah Al-Qadr: سَلٰمٌ هِيَ حَتّٰى مَطْلَعِ الْفَجْرِ artinya "Sejahteralah (malam itu) sampai terbit fajar".',
            "Surah Al-'Alaq (surah ke-96, 19 ayat, Makkiyah): artinya Segumpal Darah. Ayat 1–5 adalah WAHYU PERTAMA kepada Nabi Muhammad saw. di Gua Hira dengan kata pertama اِقْرَأْ (Iqra' = Bacalah!) — mengajarkan pentingnya membaca dan menuntut ilmu dengan perantaraan pena/kalam (ayat 4: الَّذِيْ عَلَّمَ بِالْقَلَمِ).",
            "Ayat 3 Surah Al-'Alaq (اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ) tidak mengandung hukum bacaan mad sama sekali. Ayat 5 berbunyi عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ (Dia mengajarkan manusia apa yang tidak diketahuinya).",
            "Ayat 6–19 mengecam manusia yang melampaui batas (seperti Abu Jahal yang melarang Nabi salat di sisi Ka'bah), dan ditutup ayat 19: \"كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ\" (perintah bersujud dan mendekatkan diri kepada Allah)."
          ],
          contohNyata: [
            {
              judul: "Cek Tajwid Ayat Pilihan Al-'Alaq",
              isi: "لَيَطْغٰى (ayat 6) & يَتَوَلّٰى (ayat 13) memiliki fathah berdiri di akhir -> Mad Thabi'i (2 harakat). الْقَلَمِ = Alif Lam Qamariyah. Ayat 3 اِقْرَأْ وَرَبُّكَ الْأَكْرَمُ -> tidak ada bacaan mad."
            }
          ],
          rumusAtauAturan: [
            "Al-Qadr = ke-97 (5 ayat, Kemuliaan, > 1000 bulan) | Al-'Alaq = ke-96 (19 ayat, Segumpal Darah, wahyu pertama ayat 1–5)."
          ]
        }
      ],
      poinKunci: [
        'Alif Lam Qamariyah (Lam sukun dibaca jelas L: اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ) x Alif Lam Syamsiyah (huruf bertasydid, L melebur).',
        "Mad Thabi'i (2h), Wajib Muttasil (hamzah 1 kata, 4–5h), Jaiz Munfasil (hamzah lain kata), Mutsaqqal Kilmi (tasydid 1 kata, 6h), Mukhaffaf Kilmi (آلْآنَ, 6h).",
        "Fawatihus Suwar: حَيٌّ طَهُرَ (2h) vs نَقَصَ عَسَلُكُمْ (6h); Badal (2h), 'Iwad (2h), Silah Qasirah (2h)/Tawilah (4–5h), Tamkin (2h), Farqi (6h).",
        "Surah Al-Qadr (97, 5 ayat, >1000 bulan, Ar-Ruh = Jibril a.s.) & Al-'Alaq (96, 19 ayat, wahyu pertama 1–5, ayat 3 tanpa mad)."
      ],
      rumusAturan: [
        "Mad Badal = 2h | 'Iwad = 2h | Silah Qasirah = 2h | Silah Tawilah = 4–5h | Tamkin = 2h | Farqi = 6h.",
        "Qamariyah = Lam bertanda sukun (الْ) | Syamsiyah = huruf sesudah Lam bertasydid (الشَّ)."
      ],
      polaPikir: [
        'Periksa letak tanda sukun vs tasydid pada Alif Lam, serta posisi hamzah, sukun, atau tasydid pada huruf Mad sebelum menentukan nama hukumnya.',
        'Ingat ciri khas ayat-ayat Surah Al-Qadr dan Al-\'Alaq agar tidak tertukar terjemahan maupun hukum tajwidnya.'
      ],
      sumberResmi: [
        {
          title: "Al-Qur'an Digital Resmi Kemenag RI (Surah Al-Qadr & Al-'Alaq)",
          publisher: "Lajnah Pentashihan Mushaf Al-Qur'an Kemenag RI",
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Buku PAI dan Budi Pekerti Kelas VI SD (Pembelajaran Al-Qur\'an & Tajwid)',
          publisher: 'Kemendikdasmen & Kementerian Agama RI',
          url: 'https://buku.kemendikdasmen.go.id/katalog/pendidikan-agama-islam-dan-budi-pekerti-untuk-sd-kelas-vi'
        },
        {
          title: 'Katalog Perbukuan Pendidikan Dasar Resmi',
          publisher: 'Sistem Informasi Perbukuan Kemendikdasmen RI',
          url: 'https://buku.kemendikdasmen.go.id/'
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
  },
  {
    id: 'seni-musik',
    name: 'Seni Musik',
    shortName: 'Seni Musik',
    code: 'SMUS',
    speechLang: 'id-ID',
    blockColor: '#c2410c',
    accentHex: '#7c2d12',
    description: 'Modul 4 Unit (Kemendikbud): Teknik Vokal & Notasi, Alat Musik & Sumber Bunyi, Irama & Aransemen, & Pergelaran.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Seni Musik Kelas VI disusun sesuai Buku Panduan Guru Seni Musik Kelas VI Kurikulum Merdeka Kemendikbudristek (Unit 1–4): teknik bernyanyi yang benar, membaca notasi angka/balok serta tangga nada mayor, minor, dan pentatonis, mengenal lagu daerah Nusantara dan Jawa Timur serta klasifikasi sumber bunyi alat musik, menyusun pola irama dan aransemen sederhana, hingga etika pergelaran musik.',
      modulBab: [
        {
          babTitle: 'Unit 1: Bernyanyi dengan Baik & Membaca Notasi Musik',
          subtitle: 'Teknik Vokal, Not Angka/Balok, Tangga Nada, Dinamika, & Tempo',
          ringkasanBab:
            'Bernyanyi merdu membutuhkan teknik vokal yang benar serta pemahaman simbol notasi, tangga nada, tempo, dan dinamika lagu.',
          materiDetail: [
            'Teknik Vokal Baku: Intonasi (ketepatan tinggi rendahnya bunyi nada agar tidak sumbang/fals), Artikulasi (kejelasan pengucapan huruf vokal A-I-U-E-O dan konsonan), Phrasering (pemenggalan kalimat musik sesuai makna syair dan pengaturan napas), serta Ekspresi (mimik wajah dan penghayatan suasana lagu).',
            'Pernapasan & Sikap Bernyanyi: Pernapasan paling dianjurkan adalah pernapasan diafragma (antara dada dan perut) karena ruang udara lebih lapang tanpa menegangkan bahu. Sikap tubuh yang benar adalah berdiri atau duduk tegak rileks dengan pandangan lurus ke depan.',
            'Notasi Angka & Balok: Dalam birama 4/4, satu angka berdiri sendiri bernilai 1 ketuk; setiap tanda titik di kanan menambah 1 ketuk (misal `5 . . .` bernilai 4 ketuk); garis datar di atas dua angka (`3̅ 4̅`) berarti tiap nada bernilai setengah (1/2) ketuk. Notasi balok ditulis pada 5 garis sejajar dan 4 spasi yang disebut garis paranada.',
            'Tangga Nada: Diatonis Mayor berinterval `1-1-1/2-1-1-1-1/2` (bersifat riang, gembira, bersemangat); Diatonis Minor berinterval `1-1/2-1-1-1/2-1-1` (bersifat syahdu, khidmat, haru seperti "Syukur" dan "Mengheningkan Cipta"); Pentatonis terdiri atas 5 nada pokok pada gamelan Nusantara yaitu laras slendro dan pelog.',
            'Unsur Tempo & Dinamika: Melodi (rangkaian nada teratur), Harmoni (keselarasan paduan nada), Tempo (cepat-lambat lagu: Allegro = cepat riang, Andante = sedang seperti berjalan, Largo = lambat), serta Dinamika (keras-lembut bunyi: forte / f = keras, piano / p = lembut).'
          ],
          contohNyata: [
            {
              judul: 'Menghitung Nilai Ketukan Not Angka (Birama 4/4)',
              isi: '`5` = 1 ketuk | `5 .` = 2 ketuk | `5 . . .` = 1 + 3 = 4 ketuk | Dua not dengan 1 garis atas (`3̅ 4̅`) = masing-masing 1/2 ketuk.'
            }
          ],
          rumusAtauAturan: [
            'Mayor (riang): 1-1-1/2-1-1-1-1/2 | Minor (haru/khidmat): 1-1/2-1-1-1/2-1-1 | Dinamika: f (keras), p (lembut).'
          ]
        },
        {
          babTitle: 'Unit 2: Lagu Daerah & Mengenal Alat Musik',
          subtitle: 'Lagu Daerah Jawa Timur, Fungsi Musik, dan Sumber Bunyi Instrumen',
          ringkasanBab:
            'Mengapresiasi warisan lagu daerah Nusantara serta mengelompokkan alat musik berdasarkan fungsi permainan dan sumber bunyinya.',
          materiDetail: [
            'Lagu Daerah Jawa Timur & Nusantara: "Rek Ayo Rek" (dialek Suroboyoan Jawa Timur), "Tanduk Majeng" (nelayan Madura Jawa Timur), "Cublak-Cublak Suweng" dan "Gundul-Gundul Pacul" (Jawa Tengah/Timur), "Manuk Dadali" (Jawa Barat), "Suwe Ora Jamu" (DI Yogyakarta), dan "Apuse" (Papua) mewariskan nilai moral serta cinta daerah.',
            'Fungsi Alat Musik: (1) Alat Musik Ritmis (pengatur irama/ketukan tanpa nada tetap: kendang, tamborin, triangle, marakas); (2) Alat Musik Melodis (membawa susunan nada utama: pianika, rekorder, seruling, biola); (3) Alat Musik Harmonis (pengiring akor dan melodi: gitar, piano, sasando).',
            'Sumber Bunyi Alat Musik: Idiofon (badan alat bergetar sendiri: angklung digoyang, saron, kolintang), Membranofon (selaput kulit bergetar: kendang, tifa, drum), Aerofon (udara ditiup: rekorder, suling bambu), dan Kordofon (senar/dawai dipetik atau digesek: gitar, kecapi, sasando, biola).',
            'Teknik Rekorder Soprano & Ansambel: tiup lembut "tu-tu-tu" dan tutup lubang rapat dengan bagian dalam ujung jari agar udara tidak bocor (fals). Gabungan berbagai jenis alat musik yang dimainkan bersama disebut ansambel campuran.'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Sumber Bunyi & Cara Main',
              isi: 'Angklung = Idiofon (digoyangkan) | Kendang = Membranofon (ditabuh) | Rekorder = Aerofon (ditiup) | Kecapi & Sasando = Kordofon (dipetik).'
            }
          ],
          rumusAtauAturan: [
            'Ritmis = ketukan/irama | Melodis = susunan nada | Idiofon (badan), Membranofon (kulit), Aerofon (udara), Kordofon (dawai).'
          ]
        },
        {
          babTitle: 'Unit 3–4: Karya Musik Sederhana & Pergelaran Kelas',
          subtitle: 'Instrumen Benda Sekitar, Pola Birama, Aransemen, & Gladi Bersih',
          ringkasanBab:
            'Berkreasi menyusun iringan ritmik dari benda sekitar, mengaransemen lagu sederhana, dan menampilkan karya musik secara tertib.',
          materiDetail: [
            'Alat Musik Ritmis Alternatif: benda sekitar seperti botol berisi biji kacang hijau (pengganti marakas) dan galon air bekas (pengganti drum/kendang) berperan sebagai alat musik ritmis sederhana pembentuk pola ketukan.',
            'Birama & Aransemen: Tanda birama `4/4` berarti ada 4 ketukan penuh pada setiap satu ruas garis birama (not seperempat bernilai 1 ketuk). Mengaransemen musik adalah menata ulang atau menambahkan iringan alat musik maupun suara vokal pada lagu yang sudah ada tanpa mengubah melodi pokok aslinya.',
            'Pergelaran & Gladi Bersih: Sebelum pentas kelas, kelompok melakukan gladi bersih (latihan gabungan terakhir menyerupai pementasan sesungguhnya lengkap dengan posisi dan cek alat). Penonton yang baik menyimak dengan tertib dan memberi tepuk tangan apresiasi saat lagu selesai.'
          ],
          contohNyata: [
            {
              judul: 'Mencipta Lagu vs Mengaransemen',
              isi: 'Membuat melodi dan lirik baru dari nol = Mencipta lagu. Menambah iringan kendang dan gitar pada lagu "Ampar-Ampar Pisang" = Mengaransemen.'
            }
          ],
          rumusAtauAturan: [
            'Birama 4/4 = 4 ketuk per ruas | Aransemen = menata ulang iringan lagu | Gladi Bersih = latihan akhir sebelum pentas.'
          ]
        }
      ],
      poinKunci: [
        'Teknik vokal: Intonasi (tepat nada), Artikulasi (jelas huruf), Phrasering (penggal kalimat), Pernapasan Diafragma, sikap tegak rileks.',
        'Notasi & Tangga Nada: `5 . . .` = 4 ketuk, garis atas = 1/2 ketuk, paranada = 5 garis 4 spasi; Mayor (riang), Minor (haru), Pentatonis (5 nada slendro/pelog).',
        'Sumber Bunyi: Idiofon (angklung), Membranofon (kendang), Aerofon (rekorder), Kordofon (sasando/kecapi dipetik); Rek Ayo Rek & Tanduk Majeng asal Jawa Timur.',
        'Ritmis benda sekitar (botol biji/galon), Ansambel campuran, Aransemen iringan lagu, Gladi bersih, dan etika apresiasi penonton.'
      ],
      rumusAturan: [
        'Dinamika: forte (f) = keras, piano (p) = lembut | Tempo: Allegro = cepat riang, Andante = sedang.',
        'Angka pembilang tanda birama (misal 4/4) = jumlah ketukan dalam 1 ruas birama.'
      ],
      polaPikir: [
        'Bedakan sumber bunyi alat musik dengan membayangkan bagian mana yang bergetar: badan alat (idiofon), selaput kulit (membranofon), udara (aerofon), atau senar (kordofon).',
        'Bedakan fungsi teknik vokal: intonasi untuk tinggi nada, artikulasi untuk kejelasan huruf, phrasering untuk napas dan kalimat.'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru Seni Musik SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Maylan Sofian & Rohadi Sukton Nurjamal, Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-seni-musik-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Portal Direktorat Sekolah Dasar Kemendikbudristek',
          publisher: 'Direktorat SD Kemendikbudristek RI',
          url: 'https://ditpsd.kemdikbud.go.id/'
        },
        {
          title: 'Warisan Budaya Musik & Lagu Daerah Nusantara',
          publisher: 'Direktorat Jenderal Kebudayaan Kemendikbudristek',
          url: 'https://warisanbudaya.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'seni-tari',
    name: 'Seni Tari',
    shortName: 'Seni Tari',
    code: 'STAR',
    speechLang: 'id-ID',
    blockColor: '#be185d',
    accentHex: '#831843',
    description: 'Modul 4 Unit (Kemendikbud): Unsur & Jenis Gerak Tari, Tari Jawa Timur & Pola Lantai, Properti, & Pergelaran.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Seni Tari Kelas VI mengacu pada Buku Panduan Guru Seni Tari Kelas VI Kurikulum Merdeka Kemendikbudristek (Unit 1–4) dan kekayaan budaya Jawa Timur/Sidoarjo: mengenal gerak sebagai media utama tari (murni vs maknawi), empat unsur tari dan Wiraga-Wirama-Wirasa, bentuk penyajian tari serta Tari Banjar Kemuning dan Tari Remo, eksplorasi level serta pola lantai, unsur pendukung tari, penciptaan tari kreasi baru, hingga pementasan.',
      modulBab: [
        {
          babTitle: 'Unit 1: Mengenal Gerak, Unsur Utama, & Tari Tradisional',
          subtitle: 'Gerak Murni vs Maknawi, 4 Unsur Tari, Wiraga-Wirama-Wirasa, & Tari Daerah',
          ringkasanBab:
            'Seni tari mengekspresikan jiwa manusia melalui media utama gerak tubuh yang ritmis, teratur, dan indah.',
          materiDetail: [
            'Media Pokok & Jenis Gerak: Media utama seni tari adalah gerak tubuh ritmis. Gerak Murni (Wantah) hanya mengutamakan keindahan visual tanpa arti khusus; Gerak Maknawi (Gestur) adalah penghalusan aktivitas manusia sehingga mengandung pesan/simbol tertentu (contoh: gerakan mendayung dan menebar jala nelayan pesisir).',
            'Empat Unsur Utama Tari & Penilaian Jawa: (1) Gerak, (2) Ruang, (3) Waktu (tempo cepat-lambat), dan (4) Tenaga (pengendali kuat-lemahnya hentakan maupun ayunan lembut). Kualitas penari dinilai dari Wiraga (penguasaan gerak), Wirama (ketepatan irama), dan Wirasa (penjiwaan karakter dan ekspresi).',
            'Bentuk Penyajian Tari: Tari Tunggal/Solo (1 penari), Tari Berpasangan/Duet (2 penari saling berinteraksi), dan Tari Kelompok/Massal (3 penari atau lebih secara serempak).',
            'Tari Khas Sidoarjo & Nusantara: Tari Banjar Kemuning khas pesisir Sedati Sidoarjo menggambarkan ketangguhan dan semangat perempuan/istri nelayan menunggu suami melaut; Tari Remo dari Jawa Timur memakai gongseng (lonceng pergelangan kaki) yang berbunyi nyaring saat kaki dihentakkan. Tari Saman (Aceh), Tari Piring (Sumatera Barat), Tari Kecak (Bali), dan Tari Serimpi (Jawa Tengah/DIY).'
          ],
          contohNyata: [
            {
              judul: 'Membedakan Gerak Murni dan Gerak Maknawi',
              isi: 'Memutar pergelangan tangan agar terlihat luwes = Gerak Murni. Gerak menebar jala nelayan Banjar Kemuning = Gerak Maknawi.'
            }
          ],
          rumusAtauAturan: [
            '4 Unsur: Gerak, Ruang, Waktu, Tenaga | Wiraga (raga) · Wirama (irama) · Wirasa (rasa/ekspresi).'
          ]
        },
        {
          babTitle: 'Unit 2: Level, Pola Lantai, & Tari Kreasi Baru',
          subtitle: 'Ketinggian Gerak, Jenis Pola Lantai Kelompok, dan Tahap Mencipta Tari',
          ringkasanBab:
            'Eksplorasi ruang gerak lewat level tubuh dan garis pola lantai menjadikan pertunjukan tari kelompok seimbang, rapi, dan memikat.',
          materiDetail: [
            'Level Gerak Tari: tingkat ketinggian tubuh penari di panggung, yaitu level tinggi (berdiri jinjit/melompat), level sedang (membungkuk/lutut ditekuk), dan level rendah (duduk bersimpuh/rebah).',
            'Pola Lantai: garis lintasan atau formasi perpindahan tempat penari di lantai panggung. Pola garis lurus (horizontal pada Tari Saman, vertikal, atau diagonal menyudut pojok ke pojok) memberi kesan kokoh dan tegas; pola garis lengkung/lingkaran (pada Tari Kecak) memberi kesan lembut, akrab, dan menyatu.',
            'Tari Kreasi Baru & Langkah Penciptaan: berakar dari gerak tradisi yang dikembangkan sesuai inspirasi masa kini (misal meniru burung terbang atau nelayan). Urutan runtut mencipta tari: menentukan tema -> eksplorasi gerak -> merangkai gerak dan pola lantai. Saat berlatih kelompok, hitung ketukan bersama dan tandai posisi lantai agar transisi pola tidak bertabrakan.'
          ],
          contohNyata: [
            {
              judul: 'Pola Lantai Tari Nusantara Terkenal',
              isi: 'Tari Saman (Aceh) = duduk berjajar garis lurus horizontal | Tari Kecak (Bali) = melingkar akrab | Formasi V/miring sudut ke sudut = diagonal.'
            }
          ],
          rumusAtauAturan: [
            'Mencipta Tari: Tentukan Tema -> Eksplorasi Gerak -> Merangkai Pola Lantai & Iringan.'
          ]
        },
        {
          babTitle: 'Unit 3–4: Unsur Pendukung & Pergelaran Tari',
          subtitle: 'Musik Internal/Eksternal, Properti, Tata Busana/Cahaya, & Panggung',
          ringkasanBab:
            'Pementasan tari menjadi utuh dan dramatis berkat dukungan musik pengiring, properti, tata rias/busana, tata cahaya, serta jenis panggung yang sesuai.',
          materiDetail: [
            'Musik Pengiring Tari: Musik Internal berasal dari suara tubuh penari sendiri (tepuk tangan, petikan jari, hentakan kaki, seruan "cak"); Musik Eksternal berasal dari luar diri penari (permainan langsung gamelan slendro atau rekaman audio MP3).',
            'Properti, Tata Rias, Busana, & Cahaya: Properti adalah benda yang dimainkan penari untuk menguatkan karakter dan estetika (piring pada Tari Piring, kipas pada Tari Pakarena/Legong, sampur/selendang untuk mempertegas keluwesan gerak tangan). Tata rias mempertegas watak tokoh; tata busana harus indah sekaligus nyaman dan aman untuk bergerak; tata cahaya (lighting) menerangi pentas serta membangun suasana dramatis (tata boga bukanlah unsur pendukung tari).',
            'Jenis Panggung, Gladi Bersih, & Nilai Karakter: Panggung Proscenium ditonton dari satu arah depan berbingkai tirai; Panggung Arena terbuka (pendopo/lapangan) dikelilingi penonton segala sisi sehingga terasa akrab dan interaktif. Sebelum tampil dilakukan gladi bersih (uji coba lengkap berkostum dan musik). Latihan tari menumbuhkan nilai Profil Pelajar Pancasila: gotong royong, kreatif, dan berkebinekaan global.'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Properti Tari Nusantara',
              isi: 'Tari Piring (Sumbar) = piring | Tari Pakarena (Sulsel) & Legong (Bali) = kipas | Tari Jawa/Banjar Kemuning = sampur (selendang) | Tari Remo = gongseng kaki.'
            }
          ],
          rumusAtauAturan: [
            'Musik Internal (tubuh penari) x Eksternal (gamelan/rekaman) | Proscenium (1 arah depan) x Arena (segala sisi).'
          ]
        }
      ],
      poinKunci: [
        'Gerak murni (keindahan saja) vs maknawi (bermakna simbolik); 4 unsur: gerak, ruang, waktu, tenaga; Wiraga-Wirama-Wirasa.',
        'Tari Banjar Kemuning (pesisir Sidoarjo) & Tari Remo (gongseng kaki); Solo (1), Duet (2), Kelompok (>=3).',
        'Level (tinggi/sedang/rendah) & Pola Lantai (horizontal Saman, melingkar Kecak, diagonal menyudut); urutan cipta: tema -> eksplorasi -> rangkai.',
        'Iringan internal vs eksternal; Properti (piring, kipas, sampur); Tata cahaya bangun suasana; Panggung Proscenium vs Arena; Gladi bersih.'
      ],
      rumusAturan: [
        'Urutan Cipta Tari: Tema -> Eksplorasi Gerak -> Merangkai Pola Lantai & Musik -> Gladi Bersih.',
        'Garis Lurus = kesan kokoh/tegas | Garis Lengkung/Lingkaran = kesan lembut, akrab, menyatu.'
      ],
      polaPikir: [
        'Tanyakan asal bunyi pengiringnya: jika keluar dari tubuh penari sendiri = musik internal; jika dari alat musik atau audio = musik eksternal.',
        'Perhatikan arah pandang penonton: 1 arah bingkai depan = proscenium; melingkari segala sisi = arena.'
      ],
      sumberResmi: [
        {
          title: 'Buku Panduan Guru Seni Tari SD/MI Kelas VI (Kurikulum Merdeka)',
          publisher: 'Agus Budiman & Dyan Indah Purnama Sari, Kemendikbudristek',
          url: 'https://buku.kemdikbud.go.id/katalog/buku-panduan-guru-seni-tari-untuk-sdmi-kelas-vi'
        },
        {
          title: 'Warisan Budaya Takbenda: Tari Banjar Kemuning Sidoarjo & Tari Remo',
          publisher: 'Direktorat Jenderal Kebudayaan Kemendikbudristek',
          url: 'https://warisanbudaya.kemdikbud.go.id/'
        },
        {
          title: 'Portal Direktorat Sekolah Dasar Kemendikbudristek',
          publisher: 'Direktorat SD Kemendikbudristek RI',
          url: 'https://ditpsd.kemdikbud.go.id/'
        }
      ]
    }
  },
  {
    id: 'plh',
    name: 'Pendidikan Lingkungan Hidup (PLH)',
    shortName: 'PLH',
    code: 'PLH',
    speechLang: 'id-ID',
    blockColor: '#4d7c0f',
    accentHex: '#365314',
    description: 'Modul 4 Bab (Mulok Sidoarjo/Jatim): Reboisasi & Mangrove, 3R & PHBS, SDA & Hemat Energi, & Biopori Air Tanah.',
    fullMinutes: 45,
    quickMinutes: 15,
    materi: {
      ringkasan:
        'Modul Muatan Lokal Pendidikan Lingkungan Hidup (PLH) Kelas VI SD Kabupaten Sidoarjo dan Jawa Timur membahas pelestarian hutan dan mangrove pesisir, pembibitan tanaman serta terasering, pengelolaan sampah prinsip 3R (Reduce, Reuse, Recycle) dan PHBS, pelestarian Sumber Daya Alam serta hemat energi, perlindungan air tanah melalui lubang resapan biopori dan sumur resapan, Sekolah Adiwiyata, hingga pencegahan pencemaran dan gerakan 3M Plus.',
      modulBab: [
        {
          babTitle: 'Bab 1: Pelestarian Alam, Pembibitan, & Pesisir Sidoarjo',
          subtitle: 'Reboisasi, Hutan Mangrove Sedati-Jabon, Pembibitan, & Terasering',
          ringkasanBab:
            'Memulihkan lahan kritis, melindungi pesisir timur Sidoarjo dan aliran Kali Brantas/Sungai Porong, serta memperbanyak tanaman secara tepat.',
          materiDetail: [
            'Reboisasi & Terasering: Reboisasi adalah penanaman kembali hutan atau lahan kritis yang gundul agar fungsi resapan air pulih. Di lereng perbukitan, petani menerapkan terasering (sengkedan bertingkat seperti anak tangga) untuk memperlambat aliran air hujan dan mencegah erosi/longsor.',
            'Hutan Mangrove Sidoarjo & Jalur Hijau Kota: Di pesisir timur Sidoarjo (Kecamatan Sedati dan Jabon), penanaman bakau (mangrove) bermanfaat utama menahan abrasi ombak pantai serta menjadi habitat ikan, udang, dan kepiting. Di tepi jalan raya perkotaan, jalur hijau pohon menyerap gas karbon dioksida ($CO_2$), menyaring debu, dan menghasilkan oksigen segar ($O_2$).',
            'Teknik Pembibitan Tanaman: Menyemai biji pada polybag/wadah humus (tomat, cabai) menjaga bibit muda terlindung hingga kuat ditanam; Setek batang (singkong, tebu); Mencangkok cabang dahan berkayu (mangga, jambu) menghasilkan bibit cepat berbuah dan sama dengan induknya.',
            'Menjaga Sungai Porong & Kali Brantas: Membuang sampah plastik rumah tangga ke aliran sungai memicu pencemaran ekosistem dan luapan banjir saat musim hujan.'
          ],
          contohNyata: [
            {
              judul: 'Pasangan Cara Pembibitan Tanaman',
              isi: 'Biji disemai = tomat & cabai | Setek batang = singkong & tebu | Cangkok dahan = mangga & jambu.'
            }
          ],
          rumusAtauAturan: [
            'Mangrove pesisir = cegah abrasi pantai | Terasering bukit = cegah erosi & longsor | Sampah di sungai = picu banjir.'
          ]
        },
        {
          babTitle: 'Bab 2: Pengelolaan Sampah 3R, Limbah B3, & PHBS',
          subtitle: 'Reduce-Reuse-Recycle, Pemilahan Sampah, PHBS, dan Gerakan 3M Plus',
          ringkasanBab:
            'Menekan timbulan sampah dari sumbernya dengan memilah jenis limbah dan membiasakan Perilaku Hidup Bersih dan Sehat.',
          materiDetail: [
            'Prinsip 3R: Reduce (mengurangi pemakaian barang sekali pakai, misal membawa botol tumbler dan kotak makan sendiri), Reuse (memakai ulang tanpa mengolah lagi, misal kaleng bekas jadi tempat pensil), dan Recycle (mendaur ulang menjadi produk baru bernilai, misal kompos daun atau kertas daur ulang).',
            'Jenis Sampah: Sampah Organik (daun gugur, kulit buah, sisa sayur) mudah terurai mikroba menjadi kompos; Sampah Anorganik (botol plastik, kaleng, kaca) sulit hancur ratusan tahun sehingga dipilah bersih dan disetor ke bank sampah — membakar plastik terbuka justru melepas asap beracun bagi paru-paru; Limbah B3 / Bahan Berbahaya Beracun (baterai bekas, lampu neon pecah, kaleng obat nyamuk) wajib ditangani khusus agar tidak meracuni tanah.',
            'PHBS & Gerakan 3M Plus: Cuci tangan memakai sabun dan air mengalir mencegah penyakit diare; buka jendela dan ventilasi agar sirkulasi udara kelas segar alami tanpa boros AC; cegah jentik nyamuk Aedes aegypti lewat 3M Plus (Menguras bak, Menutup rapat penampungan, Memanfaatkan/mendaur ulang barang bekas).'
          ],
          contohNyata: [
            {
              judul: 'Membedakan Reduce, Reuse, dan Recycle',
              isi: 'Bawa tumbler minum = Reduce | Kaleng bekas untuk tempat pensil = Reuse | Daun kering diolah di tong komposter = Recycle.'
            }
          ],
          rumusAtauAturan: [
            '3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang) | Limbah B3: baterai, lampu neon, kaleng semprot kimia.'
          ]
        },
        {
          babTitle: 'Bab 3: Sumber Daya Alam & Hemat Energi',
          subtitle: 'SDA Terbarukan vs Tak Terbarukan, Tambak Sidoarjo, & Energi Bersih',
          ringkasanBab:
            'Memanfaatkan kekayaan alam secara bijak dan beralih pada kebiasaan hemat listrik serta bahan bakar ramah lingkungan.',
          materiDetail: [
            'Klasifikasi SDA: SDA Terbarukan dapat pulih alami atau dibudidayakan kembali (tumbuhan, hewan, air, angin, sinar matahari; contoh khas Sidoarjo adalah budidaya perikanan tambak bandeng dan udang windu berkelanjutan). SDA Tak Terbarukan terbatas karena terbentuk jutaan tahun (minyak bumi, batu bara, gas alam, logam tambang).',
            'Energi Alternatif & Penghematan: Panel surya memanfaatkan sinar matahari tropis menjadi listrik bebas polusi asap. Pelajar menghemat listrik dengan mematikan lampu dan kipas saat keluar ruangan serta berjalan kaki atau bersepeda untuk jarak dekat ke sekolah agar bebas emisi BBM.'
          ],
          contohNyata: [
            {
              judul: 'Potensi SDA Sidoarjo Berkelanjutan',
              isi: 'Tambak ikan bandeng dan udang windu (SDA hayati terbarukan) akan terus lestari selama air tambak dijaga bersih dari limbah.'
            }
          ],
          rumusAtauAturan: [
            'Tak Terbarukan = minyak bumi, batu bara, gas alam | Terbarukan = surya, angin, air, hayati budidaya.'
          ]
        },
        {
          babTitle: 'Bab 4: Pelestarian Air Tanah, Adiwiyata, & Pencemaran',
          subtitle: 'Biopori, Sumur Resapan, Hemat Air, TOGA, & Pengendalian Pencemaran',
          ringkasanBab:
            'Menjaga cadangan air bersih di dalam tanah, membudidayakan Sekolah Adiwiyata dan apotek hidup, serta mencegah penurunan mutu lingkungan.',
          materiDetail: [
            'Menjaga Air Tanah: Penutupan tanah oleh beton dan aspal menghambat air hujan meresap ke tanah. Solusinya membuat lubang resapan biopori (lubang silinder vertikal sedalam 80–100 cm diameter 10 cm diisi daun organik untuk menyerap air dan membuat kompos) serta sumur resapan (sedalam 1,5–3 m menampung air talang atap rumah).',
            'Perlindungan & Hemat Air: Sumur air bersih wajib berjarak minimal 10 meter dari tangki septik agar tidak tercemar bakteri. Biasakan menutup rapat keran air setelah selesai dipakai dan memanfaatkan air bekas cucian beras/sayuran untuk menyiram tanaman pot.',
            'Sekolah Adiwiyata & Pencemaran: Sekolah Adiwiyata adalah program penghargaan sekolah peduli dan berbudaya lingkungan hidup, termasuk merawat taman obat keluarga / apotek hidup / TOGA (jahe, kunyit, kencur, serai, lidah buaya). Menurut UU Lingkungan Hidup, masuknya zat, energi, atau komponen asing akibat ulah manusia sehingga mutu lingkungan turun disebut pencemaran lingkungan.'
          ],
          contohNyata: [
            {
              judul: 'Perbedaan Biopori dan Sumur Resapan',
              isi: 'Biopori = lubang silinder kecil (diameter ~10 cm) diisi sampah daun | Sumur Resapan = bangunan sumur besar (1,5–3 m) penampung air atap rumah.'
            }
          ],
          rumusAtauAturan: [
            'Jarak aman sumur bersih dari tangki septik >= 10 meter | 3M = Menguras, Menutup, Memanfaatkan barang bekas.'
          ]
        }
      ],
      poinKunci: [
        'Reboisasi (tanam kembali), Hutan mangrove Sedati & Jabon (cegah abrasi & habitat ikan), Pembibitan (biji semai, setek batang, cangkok berkayu), Terasering bukit.',
        'Prinsip 3R (Reduce, Reuse, Recycle), Organik (kompos), Anorganik (bank sampah, jangan dibakar), Limbah B3 (baterai/neon), PHBS & 3M Plus.',
        'SDA Tak Terbarukan (minyak bumi, batu bara, gas alam) x Terbarukan (panel surya, tambak bandeng); hemat listrik dan bersepeda.',
        'Biopori (80–100 cm + daun organik), Sumur resapan, jarak sumur >=10 m dari septik, air cucian beras siram tanaman, Sekolah Adiwiyata & TOGA.'
      ],
      rumusAturan: [
        'Pencemaran Lingkungan (UU PLH) = masuknya zat/energi/komponen asing sehingga mutu lingkungan menurun.',
        'Pengendalian vektor demam berdarah = 3M Plus (Menguras, Menutup, Memanfaatkan barang bekas).'
      ],
      polaPikir: [
        'Pada soal 3R, cek apakah sampah tidak jadi dipakai (Reduce), dipakai ulang langsung dalam bentuk sama (Reuse), atau diolah menjadi benda/kompos baru (Recycle).',
        'Untuk soal air tanah, pilih tindakan yang memberi ruang resapan ke tanah (biopori, sumur resapan, pepohonan) dan menjauhkan sumber limbah.'
      ],
      sumberResmi: [
        {
          title: 'Program Sekolah Adiwiyata & Pendidikan Lingkungan Hidup',
          publisher: 'Kementerian Lingkungan Hidup dan Kehutanan (KLHK RI)',
          url: 'https://www.menlhk.go.id/'
        },
        {
          title: 'Informasi Lingkungan Hidup Kabupaten Sidoarjo',
          publisher: 'Dinas Lingkungan Hidup dan Kebersihan Kabupaten Sidoarjo',
          url: 'https://dlh.sidoarjokab.go.id/'
        },
        {
          title: 'Portal Pembelajaran SD & Penguatan Profil Pelajar Pancasila',
          publisher: 'Direktorat Sekolah Dasar Kemendikbudristek RI',
          url: 'https://ditpsd.kemdikbud.go.id/'
        }
      ]
    }
  }
];

export const SUBJECT_MAP: Record<string, SubjectInfo> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);
