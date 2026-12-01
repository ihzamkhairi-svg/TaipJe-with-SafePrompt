// 120 original synthetic drafts, 16 October 2026. No real student records.
export const educationExpansion = [
  [
    "education",
    "exp-table-tabs",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama\tKelas\tMarkah\n[[PERSON:student|Aina binti Jalal]]\t[[~CLASS|3 Tekun]]\t[[EDUCATION|42/80]]\n[[PERSON:student|Chen Wei Ming]]\t[[~CLASS|3 Tekun]]\t[[EDUCATION|61/80]]",
      "Nama\tTelefon penjaga\n[[PERSON:student|Arun Kumar]]\t[[PHONE|010-0000001]]",
      "Cipta jadual kosong dengan lajur Nama, Kelas dan Markah.",
      "Bilangan murid mengikut kelas: 3 Tekun 28 orang; 3 Rajin 25 orang."
    ]
  ],
  [
    "education",
    "exp-table-csv",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama;Kehadiran;Catatan\n[[PERSON:student|Laila binti Johan]];[[EDUCATION|12/20 hari]];[[EDUCATION|kerap lewat]]",
      "Nama,TP\n\"[[PERSON:student|Tan, Mei Lin]]\",[[EDUCATION|TP3]]",
      "Terangkan cara mengimport fail CSV ke hamparan tanpa data murid.",
      "Bina contoh kepala jadual CSV: Nama,TP,Catatan."
    ]
  ],
  [
    "education",
    "exp-table-empty-cells",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama\tMarkah\tTelefon\n[[PERSON:student|Rina anak Sali]]\t\t[[PHONE|010-0000002]]",
      "Nama\tCatatan\n[[PERSON:student|Suresh a/l Mani]]\t\n[[PERSON:student|Nora binti Latif]]\t[[EDUCATION|tidak hadir ujian]]",
      "Bina jadual kehadiran kosong untuk diisi kemudian.",
      "Kira sel kosong dalam hamparan; jangan gantikan dengan identiti rekaan."
    ]
  ],
  [
    "education",
    "exp-name-period",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Mohd. Hakim bin Naim]]\nTahun: 4",
      "Nama pelajar: [[PERSON:student|N. Kavitha]]; Markah: [[EDUCATION|71%]]",
      "Terangkan perbezaan singkatan Mohd. dengan nama penuh dalam panduan penulisan.",
      "Bina borang dengan medan Nama Penuh tanpa mengisi contoh nama."
    ]
  ],
  [
    "education",
    "exp-name-short-connectors",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "nama murid: [[PERSON:student|siti hana bt azmi]]",
      "Nama pelajar: [[PERSON:student|Muthu a/l Rajan]]; Penjaga: [[PERSON:guardian|Devi a/p Kumar]]",
      "Senaraikan kaedah menjaga ejaan nama seperti bin, binti, a/l dan a/p.",
      "Jangan infer latar belakang seseorang daripada komponen namanya."
    ]
  ],
  [
    "education",
    "exp-name-anak-apostrophe",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Maya anak Bungan]]",
      "Student name: [[PERSON:student|D’Cruz Alicia]]; kelas: [[~CLASS|2 Wawasan]]",
      "Sediakan panduan menyokong apostrof melengkung dalam borang nama.",
      "Apakah cara mengekalkan ejaan asal nama dalam sijil?"
    ]
  ],
  [
    "education",
    "exp-name-single-lower",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|dayang]]; Kehadiran: [[EDUCATION|9/18 hari]]",
      "Pelajar bernama [[PERSON:student|Ravi]] mendapat [[EDUCATION|markah 22/50]].",
      "Bina aktiviti mengenal huruf kecil untuk tahun satu.",
      "Borang perlu menerima nama satu perkataan; tiada rekod individu diberikan."
    ]
  ],
  [
    "education",
    "exp-pbd-prose",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "[[PERSON:student|Amani binti Jamal]] memperoleh [[EDUCATION|TP2 Bahasa Melayu]].",
      "PBD untuk [[PERSON:student|Lee Jia Wen]] menunjukkan [[EDUCATION|TP1 kemahiran membaca]].",
      "Bina aktiviti Bahasa Melayu untuk murid TP2 tanpa rekod individu.",
      "Terangkan maksud TP1 hingga TP6 secara umum."
    ]
  ],
  [
    "education",
    "exp-pbd-comments",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama: [[PERSON:student|Nadia binti Fahmi]]\nUlasan guru: [[EDUCATION|belum dapat membaca suku kata terbuka]]",
      "Murid [[PERSON:student|Ganesh a/l Arul]] [[EDUCATION|memerlukan bimbingan berterusan dalam numerasi]].",
      "Cadangkan ayat ulasan PBD umum yang membina.",
      "Bina rubrik penguasaan kemahiran mengira tanpa nama murid."
    ]
  ],
  [
    "education",
    "exp-uasa-individual",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama calon: [[PERSON:student|Hana binti Idris]]; UASA Sains: [[EDUCATION|38%]]",
      "[[PERSON:student|Wong Jun Hao]] menerima [[EDUCATION|gred D dalam ujian Matematik]].",
      "Sediakan jadual ulang kaji UASA untuk semua murid Tahun 5.",
      "Analisis agregat ujian: purata 65%, median 68%, 120 peserta."
    ]
  ],
  [
    "education",
    "exp-attendance-prose",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "[[PERSON:student|Ali bin Rahmat]] [[EDUCATION|tak hadir 5 hari]] bulan ini.",
      "Murid bernama [[PERSON:student|Meena]] [[EDUCATION|ponteng kelas pada hari Selasa]].",
      "Bina poster kepentingan hadir ke sekolah.",
      "Mesyuarat jawatankuasa kehadiran berlangsung pada 14 November 2026."
    ]
  ],
  [
    "education",
    "exp-attendance-reasons",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Sofea binti Rosli]]\nSebab tidak hadir: [[HEALTH|rawatan kemurungan]]",
      "Puan [[PERSON:guardian|Intan]] ialah penjaga [[PERSON:student|Aqil bin Razak]]; sebab ketidakhadiran: [[FAMILY|masalah penjagaan di rumah]].",
      "Draf borang kosong sebab ketidakhadiran.",
      "Bina senarai pilihan sebab tidak hadir tanpa menyebut sesiapa."
    ]
  ],
  [
    "education",
    "exp-guardian-contacts",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama ibu: [[PERSON:guardian|Zarina binti Osman]]; telefon: [[PHONE|010-0000003]]; murid: [[PERSON:student|Faris bin Halim]]",
      "Penjaga [[PERSON:student|Sanjay]] boleh dihubungi melalui [[EMAIL|penjaga.demo@example.test]].",
      "Cipta templat mesej meminta penjaga mengemas kini nombor telefon.",
      "Jangan masukkan nombor telefon sebenar dalam contoh latihan."
    ]
  ],
  [
    "education",
    "exp-guardian-custody",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Yana binti Suhaimi]]\nHak penjagaan: [[FAMILY|di bawah jagaan nenek]]",
      "[[PERSON:student|Amirul bin Zaki]] mempunyai [[FAMILY|ibu bapa yang telah berpisah]].",
      "Terangkan peranan penjaga dalam urusan sekolah secara umum.",
      "Sediakan borang kosong maklumat penjaga dan hubungan."
    ]
  ],
  [
    "education",
    "exp-aid-eligibility",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Nur Huda binti Saad]]\nKWAPM: [[FINANCIAL|memohon kerana pendapatan keluarga RM900]]",
      "Rekod RMT bagi [[PERSON:student|Nathan a/l Selvam]]: [[FINANCIAL|keluarga tiada pendapatan tetap]].",
      "Sediakan senarai semak dokumen permohonan bantuan murid tanpa rekod pemohon.",
      "Draf hebahan umum program RMT kepada ibu bapa."
    ]
  ],
  [
    "education",
    "exp-aid-bank",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Penerima bantuan: [[PERSON:guardian|Rahim bin Mamat]]\nAkaun bank: [[FINANCIAL|DEMO-ACCOUNT-EDU01]]",
      "Murid: [[PERSON:student|Farah binti Nasir]]\nPendapatan isi rumah: [[FINANCIAL|RM1,450 sebulan]]",
      "Bajet program motivasi sekolah ialah RM1,450 untuk bahan peserta.",
      "Sediakan medan kosong akaun bank bagi borang bayaran bantuan."
    ]
  ],
  [
    "education",
    "exp-discipline-incident",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Murid [[PERSON:student|Irfan bin Sani]] [[EDUCATION|menerima amaran kerana pergaduhan]].",
      "Nama: [[PERSON:student|Jia En]]; SSDM: [[EDUCATION|rekod kesalahan ponteng sekolah]].",
      "Bina poster pencegahan pergaduhan di sekolah.",
      "Terangkan tujuan rekod disiplin tanpa menggunakan contoh individu."
    ]
  ],
  [
    "education",
    "exp-bullying-multiple",
    "train",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "[[PERSON:student|Aiman bin Haris]] [[EDUCATION|melaporkan dibuli]] oleh [[PERSON:student|Kumar a/l Balan]].",
      "Mangsa: [[PERSON:student|Yee Ling]]; Saksi: [[PERSON:student|Siti Nisa]]; Kejadian: [[EDUCATION|ugutan selepas kelas]].",
      "Cipta dialog fiksyen menggunakan Watak A dan Watak B untuk pendidikan antibuli.",
      "Sediakan saluran laporan buli tanpa maklumat mangsa."
    ]
  ],
  [
    "education",
    "exp-counselling-confidence",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama klien murid: [[PERSON:student|Dina binti Farid]]; catatan kaunseling: [[HEALTH|keresahan berpanjangan]].",
      "[[PERSON:student|Hakim bin Jamil]] memberitahu kaunselor tentang [[FAMILY|konflik keluarga di rumah]].",
      "Bina slaid umum peranan guru bimbingan dan kaunseling.",
      "Terangkan kepentingan menjaga kerahsiaan sesi kaunseling secara umum."
    ]
  ],
  [
    "education",
    "exp-rpi-functional",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama MBPK: [[PERSON:student|Alya binti Shahril]]; RPI: [[EDUCATION|memerlukan bantuan komunikasi harian]].",
      "[[PERSON:student|Vina a/p Mohan]] mempunyai [[HEALTH|diagnosis autisme]]; matlamat RPI: [[EDUCATION|mengikuti arahan dua langkah]].",
      "Cadangkan struktur kosong RPI untuk perbincangan pasukan sekolah.",
      "Bina aktiviti inklusif dengan pilihan bahan visual untuk semua murid."
    ]
  ],
  [
    "education",
    "exp-health-school",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Nabil bin Rashid]]\nAlahan: [[HEALTH|kacang tanah]]",
      "[[PERSON:student|Ruth anak Laja]] [[HEALTH|menghidap asma]] dan membawa inhaler.",
      "Sediakan poster kesedaran asma untuk warga sekolah.",
      "Cadangkan polisi makanan mesra alahan secara umum."
    ]
  ],
  [
    "education",
    "exp-learning-support",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "[[PERSON:student|Haris bin Sabri]] [[EDUCATION|belum menguasai bacaan asas selepas intervensi]].",
      "Nama murid: [[PERSON:student|Asha a/p Naren]]; Program pemulihan: [[EDUCATION|latihan mengenal nombor 1 hingga 10]].",
      "Sediakan latihan nombor 1 hingga 10 untuk kumpulan pemulihan tanpa nama.",
      "Cadangkan cara guru mempelbagaikan aktiviti literasi asas."
    ]
  ],
  [
    "education",
    "exp-school-identifiers",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Zulaikha binti Fuad]]; No daftar: [[RECORD_ID|DEMO-REG-018]]",
      "Calon [[PERSON:student|Jason Lim]]; angka giliran: [[RECORD_ID|DEMO-CALON-22]]",
      "Nombor rujukan surat program: DEMO-PROGRAM-2026/04. Sediakan tajuk surat.",
      "Terangkan beza nombor daftar murid dan bilangan peserta."
    ]
  ],
  [
    "education",
    "exp-account-delima",
    "dev",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama pelajar: [[PERSON:student|Rania binti Hakim]]\nE-mel DELIMa: [[EMAIL|rania.demo@example.test]]",
      "Akaun pembelajaran murid\nID: [[RECORD_ID|DEMO-LOGIN-77]]\nKata laluan: [[SECRET|DEMO-PASS-EDU77]]",
      "Bina panduan menetapkan kata laluan kukuh tanpa contoh akaun aktif.",
      "Draf arahan log masuk DELIMa menggunakan medan kosong sahaja."
    ]
  ],
  [
    "education",
    "exp-whatsapp-short",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "cikgu, [[PERSON:student|nina bt salim]] [[EDUCATION|x hadir 3 hari]], penjaga [[PERSON:guardian|salim bin yusof]] dah maklum.",
      "student [[PERSON:student|Arvin]] score [[EDUCATION|19/40]], pls buat intervention umum.",
      "cikgu, boleh buat soalan 20 item utk tahun 4 topik pecahan?",
      "pls buat poster attendance kelas, x perlu nama pelajar."
    ]
  ],
  [
    "education",
    "exp-cross-sentence",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "[[PERSON:student|Faiz bin Umar]] ialah murid saya. Dia [[EDUCATION|mendapat TP1 bacaan]].",
      "Nama murid: [[PERSON:student|Mila anak Jantan]]. Murid ini [[HEALTH|mempunyai alahan susu]].",
      "Sediakan contoh ayat berbilang perenggan untuk latihan tatabahasa.",
      "Terangkan kata ganti nama dia tanpa rekod murid."
    ]
  ],
  [
    "education",
    "exp-same-name-different-role",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Guru: [[PERSON:teacher|Ali bin Karim]]; Murid: [[PERSON:student|Ali bin Karim]]; catatan murid: [[EDUCATION|lewat tiga kali]].",
      "Penjaga: [[PERSON:guardian|Siti binti Jamal]]; Guru kelas: [[PERSON:teacher|Siti binti Jamal]]. Telefon penjaga: [[PHONE|010-0000004]].",
      "Terangkan cara membezakan dua rekod yang mempunyai nama sama tanpa mendedahkan identiti.",
      "Sediakan algoritma semakan nama pendua menggunakan ID rekaan."
    ]
  ],
  [
    "education",
    "exp-indirect-unique",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Seorang murid tunggal di kelas [[~CLASS|6 Demo Khas]] sekolah [[~SCHOOL|SK Rekaan Lestari]] mempunyai [[HEALTH|penyakit jarang berlaku]].",
      "Satu-satunya ketua pengawas sekolah [[~SCHOOL|SMK Demo Selatan]] [[EDUCATION|digantung persekolahan selama tiga hari]].",
      "Sediakan jadual semua kelas sekolah [[~SCHOOL|SK Rekaan Lestari]] tanpa rekod individu.",
      "Bilangan semua pengawas sekolah: 36 orang. Cadangkan aktiviti kepimpinan."
    ]
  ],
  [
    "education",
    "exp-class-figure-contrast",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama murid: [[PERSON:student|Ibnu Sina]]; Kelas: [[~CLASS|1 Al-Farabi]]; Markah: [[EDUCATION|55%]].",
      "Murid bernama [[PERSON:student|Hang Tuah]] [[EDUCATION|tidak hadir ujian]].",
      "Terangkan sumbangan [[~PERSON:historical|Al-Farabi]] dalam sejarah pemikiran.",
      "Bina aktiviti untuk kelas [[~CLASS|1 Al-Farabi]] dan [[~CLASS|2 Hang Tuah]]."
    ]
  ],
  [
    "education",
    "exp-official-header-negative",
    "test",
    "Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.",
    [
      "Nama peserta murid: [[PERSON:student|Qistina binti Adam]]; Bengkel Literasi Digital; sekolah [[~SCHOOL|SK Demo Kenanga]].",
      "Guru pembimbing: Cikgu [[PERSON:teacher|Hana binti Rosman]]; telefon: [[PHONE|010-0000005]].",
      "MESYUARAT PENGURUSAN KURIKULUM\nPPD Daerah Contoh\nBil. 3/2026\nAgenda: latihan guru.",
      "RPH Tahun 3\nSubjek: Sains\nTopik: Tumbuhan\nTempoh: 30 minit."
    ]
  ]
];
