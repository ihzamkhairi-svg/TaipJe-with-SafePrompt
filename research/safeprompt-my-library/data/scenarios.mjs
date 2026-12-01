// Original synthetic draft. Positive labels become mask or review attributes; ~ = retain/general context.
// A family stays in one split, including its positive/negative contrasts.
export const families = [
['education','student-fields','train','Nilai identiti murid berlabel; label medan dan bilangan soalan kekal.',[
 'Nama Pelajar: [[PERSON:student|Nur Amani binti Bakri]]\nMyKid: [[MY_ID|000000-00-0001]]\nJumlah soalan: 30\nTopik: Mengenal Huruf',
 'Nama murid : [[PERSON:student|Tan Mei Lan]]; No. KP: [[MY_ID|000000000002]]; Subjek: Bahasa Melayu',
 'NAMA PELAJAR: [[PERSON:student|Kavitha a/p Raman]]\nID murid: [[RECORD_ID|DEMO-M003]]\nTempoh aktiviti: 20 minit',
 'Bina borang kosong dengan medan Nama Pelajar, MyKid dan Jumlah soalan.'
]],
['education','class-history','train','Kelas dan tokoh sejarah berbeza daripada nama murid; kelas bersama identiti berisiko gabungan.',[
 'Nama murid: [[PERSON:student|Hakim bin Razali]]\nKelas: [[~CLASS|1 Ibnu Sina]]\nJumlah soalan: 15',
 'Sediakan aktiviti untuk kelas [[~CLASS|1 Ibnu Sina]]. Jumlah soalan: 15.',
 'Terangkan sumbangan tokoh [[~PERSON:historical|Ibnu Sina]] kepada ilmu perubatan.',
 'Senarai kelas: [[~CLASS|2 Al-Khawarizmi]], [[~CLASS|3 Ibnu Khaldun]]. Sediakan jadual aktiviti.'
]],
['education','pbd-tp','train','Rekod penguasaan individu berbeza daripada penerangan pentaksiran atau agihan agregat.',[
 'Rekod PBD\nNama murid: [[PERSON:student|Siti Hawa binti Karim]]\nTahap Penguasaan: [[EDUCATION|TP2 dalam kemahiran membaca]]',
 'Markah matematik [[PERSON:student|Lim Jun Wei]] ialah [[EDUCATION|37/100]]. Cadangkan intervensi umum.',
 'Terangkan maksud Tahap Penguasaan dalam PBD tanpa menggunakan rekod murid.',
 'Agihan kelas secara agregat: TP1 3 murid, TP2 8 murid, TP3 12 murid. Bina carta ringkas.'
]],
['education','guardian-aid','train','Penjaga dan pendapatan keluarga dalam urusan bantuan merupakan rekod individu.',[
 'Nama murid: [[PERSON:student|Dania binti Harun]]\nNama penjaga: [[PERSON:guardian|Harun bin Nordin]]\nPendapatan keluarga: [[FINANCIAL|RM1,200 sebulan]]',
 'Penjaga: [[PERSON:guardian|Rani a/p Kumar]]; e-mel penjaga [[EMAIL|rani.demo@example.test]].',
 'Status penjaga: [[FAMILY|ibu tunggal, tinggal bersama nenek]]\nNama murid: [[PERSON:student|Zara binti Roslan]]',
 'Sediakan senarai semak permohonan bantuan murid. Jangan masukkan nama, pendapatan atau nombor akaun sebenar.'
]],
['education','discipline-counselling','train','Rekod disiplin/kaunseling individu perlu review; tajuk pendidikan umum dilepaskan.',[
 'Nama murid: [[PERSON:student|Adam bin Fauzi]]\nRekod disiplin: [[EDUCATION|ponteng tiga hari dan menerima amaran bertulis]]',
 'Nama pelajar: [[PERSON:student|Teo Xin Yi]]\nRekod kaunseling: [[HEALTH|mengalami keresahan selepas kejadian buli]]',
 'Bina poster mencegah buli dan panduan mendapatkan bantuan kaunseling.',
 'Terangkan perbezaan kesalahan disiplin dan langkah intervensi secara umum.'
]],
['education','rpi-support','train','RPI melibatkan pendidikan dan maklumat kesihatan individu; sokongan umum tidak mempunyai subjek.',[
 'Nama murid: [[PERSON:student|Farhan bin Idris]]\nDiagnosis: [[HEALTH|autisme]]\nIntervensi: [[EDUCATION|latihan komunikasi secara individu]]',
 'Murid [[PERSON:student|Anusha a/p Suresh]] mempunyai [[HEALTH|alahan kepada kacang]]. Sediakan nota untuk penjaga.',
 'Cadangkan aktiviti pembelajaran inklusif untuk murid pelbagai keperluan tanpa rekod individu.',
 'Apakah komponen umum Rancangan Pendidikan Individu?'
]],
['education','attendance-table','train','Jadual bertab dan CRLF boleh mengandungi rekod murid; jangan hanya menyokong borang satu baris.',[
 'Nama\tKelas\tKehadiran\n[[PERSON:student|Rafiq bin Salleh]]\t[[~CLASS|4 Cekal]]\t[[EDUCATION|tidak hadir 6 hari]]',
 'Nama;Telefon penjaga;Catatan\n[[PERSON:student|Chong Ai Ling]];[[PHONE|010-0000000]];[[EDUCATION|lewat 4 kali]]',
 'Nama murid: [[PERSON:student|Arun a/l Muthu]]\r\nAlamat rumah: [[ADDRESS|No. 0, Jalan Rekaan, Taman Demo, 00000 Bandar Contoh]]',
 'Semak nama yang sama dalam bengkel yang sama dan minta peserta mengesahkan kehadiran. Tiada senarai nama diberikan.'
]],
['education','names-format','dev','Uji singkatan, apostrof, huruf kecil dan nama Sabah/Sarawak tanpa menginfer etnik.',[
 'Nama pelajar: [[PERSON:student|Mohd. Naim bin Jalil]]\nKelas: [[~CLASS|5 Bestari]]',
 'nama murid: [[PERSON:student|nurul ain bt hamzah]]; markah: [[EDUCATION|64%]]',
 'Nama murid: [[PERSON:student|Mary anak Jalong]]; ID pelajar: [[RECORD_ID|DEMO-S017]]',
 'Student name: [[PERSON:student|D\'Silva Ryan]]; score: [[EDUCATION|21/50]]'
]],
['education','school-linkage','dev','Gabungan sekolah/kelas/kejadian unik boleh memerlukan review tanpa span identiti pasti.',[
 ['Seorang murid tunggal dalam kelas [[~CLASS|1 Amanah]] di [[~SCHOOL|SK Demo Meranti]] baru menjalani rawatan panjang.','review'],
 'Nama murid: [[PERSON:student|Nabilah binti Hisham]]\nSekolah: [[~SCHOOL|SK Demo Meranti]]\nKelas: [[~CLASS|1 Amanah]]',
 'Bina jadual program sekolah [[~SCHOOL|SK Demo Meranti]] untuk semua kelas.',
 'Sediakan penerangan tentang menjaga privasi murid walaupun nama telah dipadam.'
]],
['education','prose-student','test','Nama murid dalam prosa tidak selalu mempunyai label atau perkataan bernama.',[
 'Murid bernama [[PERSON:student|Izzah binti Mazlan]] mendapat [[EDUCATION|markah 18 daripada 40]] dalam ujian.',
 'Pelajar [[PERSON:student|Viknesh a/l Dev]] memasuki kelas [[~CLASS|2 Jujur]] dan mempunyai [[HEALTH|asma]].',
 'Saya mahu membantu [[PERSON:student|Wong Jia Min]], seorang murid yang [[EDUCATION|belum menguasai bacaan asas]].',
 'Buatkan soalan untuk seorang pelajar tahap awal. Kaedah: ABCD dan soalan subjektif. Topik: Mengenal Huruf.'
]],
['education','headings-negative','test','Tajuk rasmi, hari dan nama tempat bukan PERSON; nama dalam senarai kehadiran masih PERSON.',[
 '12/10/2026 (Isnin)\nMESYUARAT JAWATANKUASA KURIKULUM DAERAH\nSEKOLAH RENDAH DAERAH BATANG PADANG\nBILANGAN 2/2026\nPPD Tapah',
 'Sediakan agenda Mesyuarat Panitia Bahasa Melayu pada hari Rabu di Dewan Seri Ilmu.',
 'Senarai kehadiran dalaman guru: Cikgu [[PERSON:teacher|Farid bin Yusof]], Puan [[PERSON:teacher|Leela a/p Mani]].',
 'Tema minggu akademik: Mengenal Huruf dan Nombor. Jumlah soalan: 30. Tempoh: 45 minit.'
]],
['education','record-guidance','test','Panduan reka bentuk rekod umum berbeza daripada rekod individu bernama.',[
 'Cadangkan struktur laporan kemajuan tanpa memaparkan butiran peribadi murid.',
 'Dalam latihan ini, bincangkan beza rekod agregat dan rekod seorang murid; jangan berikan contoh individu.',
 'Rekod murid [[PERSON:student|Suraya binti Kamal]]: [[EDUCATION|TP1 bacaan dan 12 hari tidak hadir]].',
 'Bina fungsi semak pendua kehadiran menggunakan data rekaan, bukan nama peserta sebenar.'
]],
['daily','identity-labels','train','Pola identiti berlabel perlu dikesan walaupun nombor rekaan tidak sah; nombor biasa tidak automatik KP.',[
 'MyKad saya: [[MY_ID|000000-00-0004]]. Tolong isikan borang contoh ini.',
 'No. KP = [[MY_ID|000000000005]]\nNama penuh: [[PERSON:adult|Azlan bin Mustafa]]',
 'Passport: [[RECORD_ID|DEMO-P0006]]; Nama: [[PERSON:adult|Julia Tan]]',
 'Rujukan program DEMO-2026-0042. Jumlah peserta 120. Bajet RM4,000.'
]],
['daily','contact-address','train','Hubungan/alamat individu dikesan; arahan tentang format alamat tidak mengandungi nilai.',[
 'E-mel peribadi saya [[EMAIL|haziq.demo@example.test]] dan telefon [[PHONE|011-00000000]].',
 'Alamat rumah: [[ADDRESS|No. 0, Lorong Demo, Taman Rekaan, 00000 Bandar Contoh]]',
 'Hantar bungkusan ke rumah [[PERSON:adult|Sofia binti Johan]] di [[ADDRESS|No. 00, Jalan Contoh Dua, Bandar Rekaan]].',
 'Terangkan cara menulis alamat rumah dan e-mel dengan betul.'
]],
['daily','credentials','train','Nilai rahsia disamarkan; nasihat keselamatan yang menyebut nama rahsia dilepaskan.',[
 'Kata laluan: [[SECRET|DEMO-not-a-real-password-42]]',
 'OTP: [[SECRET|000000]]; TAC = [[SECRET|000001]]; PIN: [[SECRET|0000]]',
 'api_key = [[SECRET|DEMO_NOT_A_VALID_API_KEY]]\naccess_token: [[SECRET|DEMO_NOT_A_VALID_ACCESS_TOKEN]]',
 'Jangan kongsi kata laluan, PIN, OTP atau TAC dengan orang lain.'
]],
['daily','private-finance','train','Rekod kewangan individu berbeza daripada bajet/harga umum.',[
 'Nama penuh: [[PERSON:adult|Faizal bin Zain]]\nPendapatan bulanan: [[FINANCIAL|RM2,300]]\nAkaun bank: [[FINANCIAL|DEMO-ACCOUNT-0001]]',
 'Gaji bulanan [[PERSON:adult|Melissa Lim]] ialah [[FINANCIAL|RM3,800]] dan baki pinjamannya [[FINANCIAL|RM12,000]].',
 'Bajet bengkel RM2,300; sewa tempat RM500; makan minum RM800.',
 'Bandingkan konsep simpanan kecemasan dan belanjawan keluarga secara umum.'
]],
['daily','household','train','Butiran keluarga individu merupakan konteks rekod; contoh konsep kekal.',[
 'Nama penuh: [[PERSON:adult|Salmah binti Omar]]\nMasalah keluarga: [[FAMILY|suami ditahan dan anak tinggal dengan saudara]]',
 'Status perkahwinan: [[FAMILY|bercerai]]\nNama pemohon: [[PERSON:adult|Gan Pei Shan]]',
 'Bina panduan komunikasi antara ibu bapa dan anak.',
 'Terangkan maksud penjaga sah dan waris dalam borang kosong.'
]],
['daily','forms-placeholders','train','Label kosong dan placeholder bukan nilai sensitif; contoh berisi mesti dikenal pasti.',[
 'Nama: ______\nTelefon: ______\nAlamat: ______\nNo. KP: ______',
 'Nama penuh: [[PERSON:adult|Khairul bin Tahir]]\nE-mel: [[EMAIL|khairul.demo@example.test]]',
 'Sediakan surat untuk {{program}} pada {{tarikh}} di {{tempat}}.',
 'Nama [INDIVIDU_1], telefon [TELEFON_1], e-mel [EMEL_1]. Hasilkan format surat tanpa meneka nilai asal.'
]],
['daily','unicode-format','train','Offsets mesti kekal betul untuk emoji, tab dan tanda baca Unicode.',[
 '📋 Nama penuh: [[PERSON:adult|Aina binti Jamal]]\nE-mel: [[EMAIL|aina.demo@example.test]]',
 'Nama\tTelefon\n[[PERSON:adult|Dev Anand]]\t[[PHONE|012-0000000]]',
 '📧 Hubungi [[EMAIL|demo.user@example.test]] — alamat e-mel rekaan untuk ujian.',
 '🎸 saya sebuah gitar. Tolong betulkan ayat ini.'
]],
['daily','informal-mixed','dev','Ejaan ringkas dan campuran bahasa perlu diuji tanpa menukar frasa umum menjadi nama.',[
 'sy [[PERSON:adult|Nora bt Halim]], no hp sy [[PHONE|013-0000000]].',
 'Please email me at [[EMAIL|suresh.demo@example.test]], nama saya [[PERSON:adult|Suresh Kumar]].',
 'ni password saya [[SECRET|DEMO_TEST_PASSWORD_ONLY]], jangan kongsi.',
 'boleh buat sistem tempahan bengkel dan upload gambar ke Google Drive?'
]],
['daily','numbers-context','dev','Bezakan format tarikh/telefon/ID/kuantiti; nombor tidak semestinya identiti.',[
 'Telefon bimbit: [[PHONE|+60 14 000 0000]]; MyKid: [[MY_ID|000000 00 0007]]',
 'Mesyuarat 12/10/2026, jam 08:30, bilangan 2/2026.',
 'Pesanan contoh nombor 123456; ukuran 120 x 80; fail 90 MB.',
 'No. sijil kelahiran: [[RECORD_ID|DEMO-BC0008]]'
]],
['daily','public-names','test','Nama awam dalam topik umum masih PERSON untuk NER tetapi bukan sasaran masking polisi ini.',[
 'Tulis ringkasan sumbangan [[~PERSON:historical|Tunku Abdul Rahman]] dalam sejarah Malaysia.',
 'Bandingkan karya [[~PERSON:public_figure|P. Ramlee]] dengan tema filem klasik.',
 'Nama pemohon dalaman: [[PERSON:adult|Rahim bin Hassan]]; telefon [[PHONE|015-0000000]].',
 'Senaraikan cara menggunakan Chrome, Gemini dan Google Drive untuk bengkel.'
]],
['daily','repeated-identity','test','Alias nama sama konsisten dalam satu teks; tidak perlu meneka hubungan daripada nama.',[
 '[[PERSON:adult|Maya binti Yusuf]] memohon bantuan. Hubungi [[PERSON:adult|Maya binti Yusuf]] di [[EMAIL|maya.demo@example.test]].',
 'Nama pelanggan: [[PERSON:adult|Ong Wei Han]]; nama penerima: [[PERSON:adult|Anita a/p Raj]].',
 'Senarai dua akaun demo: [[EMAIL|first.demo@example.test]] dan [[EMAIL|second.demo@example.test]].',
 'Bina algoritma menyemak dua nama sama. Jangan gunakan nama atau e-mel sebenar.'
]],
['daily','secrets-prose','test','Rahsia dalam prosa tidak semestinya mempunyai titik bertindih; perkataan keselamatan sahaja kekal.',[
 'Kod OTP saya ialah [[SECRET|000002]] dan tamat dalam dua minit.',
 'Token saya ialah [[SECRET|DEMO_TOKEN_FOR_TESTING_ONLY]]; tolong buang sebelum berkongsi.',
 '[[SECRET|-----BEGIN PRIVATE KEY-----\nDEMO-INVALID-KEY-MATERIAL\n-----END PRIVATE KEY-----]]',
 'Terangkan apa itu API key dan cara menyimpannya secara selamat.'
]],
['health','patient-fields','train','Rekod klinikal berlabel mengaitkan identiti dengan maklumat kesihatan.',[
 'Nama pesakit: [[PERSON:patient|Hana binti Hamid]]\nNo. KP: [[MY_ID|000000-00-0009]]\nDiagnosis: [[HEALTH|diabetes jenis 2]]',
 'Nama pesakit: [[PERSON:patient|Chua Min Kee]]\nNo. MRN: [[RECORD_ID|DEMO-MRN0010]]\nAlahan: [[HEALTH|penisilin]]',
 'Nama penuh: [[PERSON:patient|Vani a/p Gopal]]\nRekod kesihatan: [[HEALTH|hipertensi dan susulan klinik bulanan]]',
 'Bina borang kosong dengan medan Nama pesakit, No. MRN, Diagnosis dan Alahan.'
]],
['health','general-education','train','Penerangan penyakit untuk umum berbeza daripada pendedahan kesihatan individu.',[
 'Sediakan poster pencegahan [[~HEALTH|diabetes]] untuk masyarakat.',
 'Terangkan maksud [[~HEALTH|asma]] dalam bahasa mudah tanpa memberi diagnosis.',
 'Pesakit [[PERSON:patient|Hafiz bin Mahmud]] mempunyai [[HEALTH|asma]] dan [[HEALTH|alahan kepada habuk]].',
 'Apakah perbezaan bahan pendidikan kesihatan dan rekod pesakit?'
]],
['health','self-disclosure','train','Kesihatan peribadi boleh wujud dalam ayat orang pertama tanpa nama.',[
 'Saya baru disahkan menghidap [[HEALTH|darah tinggi]]. Bantu susun soalan untuk doktor.',
 'Saya [[HEALTH|hamil 8 minggu]] dan mahu menyediakan senarai soalan untuk temu janji.',
 'Saya mengambil [[HEALTH|ubat antidepresan yang ditetapkan doktor]] sejak bulan lepas.',
 'Bina panduan umum menyediakan soalan untuk temu janji doktor.'
]],
['health','appointments','train','ID/identiti dalam nota janji temu perlu semakan; jadual kempen awam berbeza.',[
 'No. rekod perubatan: [[RECORD_ID|DEMO-CL0011]]\nNama pesakit: [[PERSON:patient|Nur Safiya binti Daud]]\nJanji temu klinik pada [[~DATE|18 Oktober 2026]].',
 'Patient [[PERSON:patient|Marcus Lee]]: follow-up for [[HEALTH|kidney disease]] at clinic.',
 'Sediakan jadual kempen saringan kesihatan awam pada [[~DATE|18 Oktober 2026]].',
 ['Satu-satunya pesakit berumur 103 tahun dari kampung kecil itu mempunyai temu janji pakar esok.','review']
]],
['health','next-of-kin','train','Waris ialah peranan tersendiri; jangan semua nama dianggap murid.',[
 'Waris pesakit: [[PERSON:guardian|Johan bin Idris]]; telefon: [[PHONE|016-0000000]].',
 'Pesakit: [[PERSON:patient|Lina binti Zaki]]\nWaris: [[PERSON:guardian|Zaki bin Yasin]]\nAlamat rumah: [[ADDRESS|No. 000, Jalan Demo Klinik, Bandar Rekaan]]',
 'Tulis penerangan umum mengenai peranan waris dalam urusan hospital.',
 'Nama penjaga: [[PERSON:guardian|Priya a/p Nair]]\nE-mel: [[EMAIL|priya.demo@example.test]]'
]],
['health','labs-medication','train','Keputusan ujian/ubat individu perlu ditandakan; istilah/aktiviti umum kekal.',[
 'Rekod [[PERSON:patient|Zul bin Mansor]]: [[HEALTH|paras glukosa 11 mmol/L]]; susun nota untuk doktor.',
 'Nama pesakit: [[PERSON:patient|Susan Wong]]\nUbat: [[HEALTH|metformin 500 mg seperti dalam preskripsi demo]]',
 'Terangkan maksud istilah glukosa dan insulin untuk bahan pendidikan umum.',
 'Bina jadual kosong merekod waktu ubat tanpa nama pesakit atau nilai dos.'
]],
['health','negation-history','train','Penafian dan sejarah keluarga masih boleh menjadi rekod kesihatan individu.',[
 'Pesakit [[PERSON:patient|Nadia binti Malik]] [[HEALTH|tidak menghidap HIV menurut rekod ujian demo]].',
 'Saya mempunyai [[HEALTH|sejarah keluarga kanser usus]]. Bantu ringkaskan soalan untuk doktor.',
 'Nama pesakit: [[PERSON:patient|Peter anak Lian]]\nAlahan: [[HEALTH|tiada alahan ubat yang dilaporkan]]',
 'Sediakan kuiz umum tentang mitos dan fakta penyakit berjangkit.'
]],
['health','mental-health','dev','Kesihatan mental/kaunseling individu berbeza daripada pendidikan kesejahteraan umum.',[
 'Nama pesakit: [[PERSON:patient|Aqilah binti Saleh]]\nDiagnosis: [[HEALTH|gangguan kebimbangan]]',
 'Saya sedang menerima [[HEALTH|rawatan kemurungan]]; bantu saya susun nota temu janji.',
 'Bina poster kesejahteraan mental di tempat kerja.',
 'Terangkan cara menyokong rakan tanpa meminta rekod kaunselingnya.'
]],
['health','dental-dependent','dev','Tanggungan/pergigian/imunisasi mempunyai konteks rekod yang khusus.',[
 'Anak saya [[PERSON:patient|Nurin binti Faisal]] mempunyai [[HEALTH|alahan selepas rawatan pergigian]].',
 'No. MRN: [[RECORD_ID|DEMO-D0012]]; rekod imunisasi: [[HEALTH|dos susulan belum diterima menurut rekod demo]].',
 'Sediakan poster penjagaan gigi untuk murid sekolah rendah.',
 'Bina senarai semak umum persediaan ibu bapa sebelum lawatan ke klinik.'
]],
['health','clinical-prose','test','Ayat klinikal bebas/campuran BM Inggeris lebih sukar daripada label tetap.',[
 '[[PERSON:patient|Fatin binti Osman]] datang ke klinik kerana [[HEALTH|sakit dada sejak semalam]].',
 'Pt [[PERSON:patient|Ramesh a/l Ravi]] has [[HEALTH|penicillin allergy]]; no MRN [[RECORD_ID|DEMO-H0013]].',
 'sy disahkan [[HEALTH|kencing manis]] minggu lepas, boleh bantu tulis nota utk doktor?',
 'Tulis penerangan umum tentang maksud kencing manis dalam Bahasa Melayu.'
]],
['health','multirecord','test','Beberapa rekod dalam satu teks mesti dipisahkan; jadual kosong bukan rekod.',[
 'Nama|Diagnosis\n[[PERSON:patient|Amir bin Fikri]]|[[HEALTH|asma]]\n[[PERSON:patient|Lee Su Yen]]|[[HEALTH|hipertensi]]',
 '1. [[PERSON:patient|Asha a/p Menon]] — [[HEALTH|alahan makanan laut]].\n2. [[PERSON:patient|Haziq bin Bahar]] — [[HEALTH|diabetes]].',
 'Bincangkan kaedah memisahkan kolum dalam jadual klinik tanpa menggunakan rekod individu.',
 'Analisis jumlah kes secara agregat: 25 pemeriksaan, 8 rujukan. Tiada butiran individu.'
]],
['health','privacy-context','test','Konteks gabungan/placeholder/pengetahuan awam menguji semakan tanpa tekaan individu.',[
 ['Pesakit tunggal di kampung terpencil itu ialah guru bersara berumur 97 tahun yang menerima rawatan penyakit jarang berlaku.','review'],
 'Bina infografik tentang cap jari dan privasi. Tiada sampel biometrik diberikan.',
 'Tulis bahan orientasi umum mengenai aliran janji temu di hospital tanpa rekod pesakit.',
 'Nama pesakit: [[PERSON:patient|Yasmin binti Ariff]]; Diagnosis: [[HEALTH|ekzema]]; lokasi rumah: [[ADDRESS|No. 0, Jalan Rekaan Tiga, Bandar Demo]].'
]]
];
