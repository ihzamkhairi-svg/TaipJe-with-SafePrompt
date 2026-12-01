# Contoh SafePrompt Malaysia

264 contoh asli sintetik; semua label masih draf. Teks rekaan bukan rekod sebenar. Hasil penyamaran bukan pengesahan anonim. Profil identiti mengekalkan atribut untuk semakan, profil ketat menyamarkannya.

## Pendidikan

### education-student-fields-1

train · Semak dahulu

Nilai identiti murid berlabel; label medan dan bilangan soalan kekal.

Teks asal:

```text
Nama Pelajar: Nur Amani binti Bakri
MyKid: 000000-00-0001
Jumlah soalan: 30
Topik: Mengenal Huruf
```

Cadangan samarkan identiti:

```text
Nama Pelajar: [PERSON_1]
MyKid: [MY_ID_1]
Jumlah soalan: 30
Topik: Mengenal Huruf
```

### education-student-fields-2

train · Semak dahulu

Nilai identiti murid berlabel; label medan dan bilangan soalan kekal.

Teks asal:

```text
Nama murid : Tan Mei Lan; No. KP: 000000000002; Subjek: Bahasa Melayu
```

Cadangan samarkan identiti:

```text
Nama murid : [PERSON_1]; No. KP: [MY_ID_1]; Subjek: Bahasa Melayu
```

### education-student-fields-3

train · Semak dahulu

Nilai identiti murid berlabel; label medan dan bilangan soalan kekal.

Teks asal:

```text
NAMA PELAJAR: Kavitha a/p Raman
ID murid: DEMO-M003
Tempoh aktiviti: 20 minit
```

Cadangan samarkan identiti:

```text
NAMA PELAJAR: [PERSON_1]
ID murid: [RECORD_ID_1]
Tempoh aktiviti: 20 minit
```

### education-student-fields-4

train · Paste biasa

Nilai identiti murid berlabel; label medan dan bilangan soalan kekal.

Teks asal:

```text
Bina borang kosong dengan medan Nama Pelajar, MyKid dan Jumlah soalan.
```

### education-class-history-1

train · Semak dahulu

Kelas dan tokoh sejarah berbeza daripada nama murid; kelas bersama identiti berisiko gabungan.

Teks asal:

```text
Nama murid: Hakim bin Razali
Kelas: 1 Ibnu Sina
Jumlah soalan: 15
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Kelas: 1 Ibnu Sina
Jumlah soalan: 15
```

### education-class-history-2

train · Paste biasa

Kelas dan tokoh sejarah berbeza daripada nama murid; kelas bersama identiti berisiko gabungan.

Teks asal:

```text
Sediakan aktiviti untuk kelas 1 Ibnu Sina. Jumlah soalan: 15.
```

### education-class-history-3

train · Paste biasa

Kelas dan tokoh sejarah berbeza daripada nama murid; kelas bersama identiti berisiko gabungan.

Teks asal:

```text
Terangkan sumbangan tokoh Ibnu Sina kepada ilmu perubatan.
```

### education-class-history-4

train · Paste biasa

Kelas dan tokoh sejarah berbeza daripada nama murid; kelas bersama identiti berisiko gabungan.

Teks asal:

```text
Senarai kelas: 2 Al-Khawarizmi, 3 Ibnu Khaldun. Sediakan jadual aktiviti.
```

### education-pbd-tp-1

train · Semak dahulu

Rekod penguasaan individu berbeza daripada penerangan pentaksiran atau agihan agregat.

Teks asal:

```text
Rekod PBD
Nama murid: Siti Hawa binti Karim
Tahap Penguasaan: TP2 dalam kemahiran membaca
```

Cadangan samarkan identiti:

```text
Rekod PBD
Nama murid: [PERSON_1]
Tahap Penguasaan: TP2 dalam kemahiran membaca
```

Pilihan penyamaran ketat:

```text
Rekod PBD
Nama murid: [PERSON_1]
Tahap Penguasaan: [EDUCATION_1]
```

### education-pbd-tp-2

train · Semak dahulu

Rekod penguasaan individu berbeza daripada penerangan pentaksiran atau agihan agregat.

Teks asal:

```text
Markah matematik Lim Jun Wei ialah 37/100. Cadangkan intervensi umum.
```

Cadangan samarkan identiti:

```text
Markah matematik [PERSON_1] ialah 37/100. Cadangkan intervensi umum.
```

Pilihan penyamaran ketat:

```text
Markah matematik [PERSON_1] ialah [EDUCATION_1]. Cadangkan intervensi umum.
```

### education-pbd-tp-3

train · Paste biasa

Rekod penguasaan individu berbeza daripada penerangan pentaksiran atau agihan agregat.

Teks asal:

```text
Terangkan maksud Tahap Penguasaan dalam PBD tanpa menggunakan rekod murid.
```

### education-pbd-tp-4

train · Paste biasa

Rekod penguasaan individu berbeza daripada penerangan pentaksiran atau agihan agregat.

Teks asal:

```text
Agihan kelas secara agregat: TP1 3 murid, TP2 8 murid, TP3 12 murid. Bina carta ringkas.
```

### education-guardian-aid-1

train · Semak dahulu

Penjaga dan pendapatan keluarga dalam urusan bantuan merupakan rekod individu.

Teks asal:

```text
Nama murid: Dania binti Harun
Nama penjaga: Harun bin Nordin
Pendapatan keluarga: RM1,200 sebulan
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Nama penjaga: [PERSON_2]
Pendapatan keluarga: RM1,200 sebulan
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Nama penjaga: [PERSON_2]
Pendapatan keluarga: [FINANCIAL_1]
```

### education-guardian-aid-2

train · Semak dahulu

Penjaga dan pendapatan keluarga dalam urusan bantuan merupakan rekod individu.

Teks asal:

```text
Penjaga: Rani a/p Kumar; e-mel penjaga rani.demo@example.test.
```

Cadangan samarkan identiti:

```text
Penjaga: [PERSON_1]; e-mel penjaga [EMAIL_1].
```

### education-guardian-aid-3

train · Semak dahulu

Penjaga dan pendapatan keluarga dalam urusan bantuan merupakan rekod individu.

Teks asal:

```text
Status penjaga: ibu tunggal, tinggal bersama nenek
Nama murid: Zara binti Roslan
```

Cadangan samarkan identiti:

```text
Status penjaga: ibu tunggal, tinggal bersama nenek
Nama murid: [PERSON_1]
```

Pilihan penyamaran ketat:

```text
Status penjaga: [FAMILY_1]
Nama murid: [PERSON_1]
```

### education-guardian-aid-4

train · Paste biasa

Penjaga dan pendapatan keluarga dalam urusan bantuan merupakan rekod individu.

Teks asal:

```text
Sediakan senarai semak permohonan bantuan murid. Jangan masukkan nama, pendapatan atau nombor akaun sebenar.
```

### education-discipline-counselling-1

train · Semak dahulu

Rekod disiplin/kaunseling individu perlu review; tajuk pendidikan umum dilepaskan.

Teks asal:

```text
Nama murid: Adam bin Fauzi
Rekod disiplin: ponteng tiga hari dan menerima amaran bertulis
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Rekod disiplin: ponteng tiga hari dan menerima amaran bertulis
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Rekod disiplin: [EDUCATION_1]
```

### education-discipline-counselling-2

train · Semak dahulu

Rekod disiplin/kaunseling individu perlu review; tajuk pendidikan umum dilepaskan.

Teks asal:

```text
Nama pelajar: Teo Xin Yi
Rekod kaunseling: mengalami keresahan selepas kejadian buli
```

Cadangan samarkan identiti:

```text
Nama pelajar: [PERSON_1]
Rekod kaunseling: mengalami keresahan selepas kejadian buli
```

Pilihan penyamaran ketat:

```text
Nama pelajar: [PERSON_1]
Rekod kaunseling: [HEALTH_1]
```

### education-discipline-counselling-3

train · Paste biasa

Rekod disiplin/kaunseling individu perlu review; tajuk pendidikan umum dilepaskan.

Teks asal:

```text
Bina poster mencegah buli dan panduan mendapatkan bantuan kaunseling.
```

### education-discipline-counselling-4

train · Paste biasa

Rekod disiplin/kaunseling individu perlu review; tajuk pendidikan umum dilepaskan.

Teks asal:

```text
Terangkan perbezaan kesalahan disiplin dan langkah intervensi secara umum.
```

### education-rpi-support-1

train · Semak dahulu

RPI melibatkan pendidikan dan maklumat kesihatan individu; sokongan umum tidak mempunyai subjek.

Teks asal:

```text
Nama murid: Farhan bin Idris
Diagnosis: autisme
Intervensi: latihan komunikasi secara individu
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Diagnosis: autisme
Intervensi: latihan komunikasi secara individu
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Diagnosis: [HEALTH_1]
Intervensi: [EDUCATION_1]
```

### education-rpi-support-2

train · Semak dahulu

RPI melibatkan pendidikan dan maklumat kesihatan individu; sokongan umum tidak mempunyai subjek.

Teks asal:

```text
Murid Anusha a/p Suresh mempunyai alahan kepada kacang. Sediakan nota untuk penjaga.
```

Cadangan samarkan identiti:

```text
Murid [PERSON_1] mempunyai alahan kepada kacang. Sediakan nota untuk penjaga.
```

Pilihan penyamaran ketat:

```text
Murid [PERSON_1] mempunyai [HEALTH_1]. Sediakan nota untuk penjaga.
```

### education-rpi-support-3

train · Paste biasa

RPI melibatkan pendidikan dan maklumat kesihatan individu; sokongan umum tidak mempunyai subjek.

Teks asal:

```text
Cadangkan aktiviti pembelajaran inklusif untuk murid pelbagai keperluan tanpa rekod individu.
```

### education-rpi-support-4

train · Paste biasa

RPI melibatkan pendidikan dan maklumat kesihatan individu; sokongan umum tidak mempunyai subjek.

Teks asal:

```text
Apakah komponen umum Rancangan Pendidikan Individu?
```

### education-attendance-table-1

train · Semak dahulu

Jadual bertab dan CRLF boleh mengandungi rekod murid; jangan hanya menyokong borang satu baris.

Teks asal:

```text
Nama	Kelas	Kehadiran
Rafiq bin Salleh	4 Cekal	tidak hadir 6 hari
```

Cadangan samarkan identiti:

```text
Nama	Kelas	Kehadiran
[PERSON_1]	4 Cekal	tidak hadir 6 hari
```

Pilihan penyamaran ketat:

```text
Nama	Kelas	Kehadiran
[PERSON_1]	4 Cekal	[EDUCATION_1]
```

### education-attendance-table-2

train · Semak dahulu

Jadual bertab dan CRLF boleh mengandungi rekod murid; jangan hanya menyokong borang satu baris.

Teks asal:

```text
Nama;Telefon penjaga;Catatan
Chong Ai Ling;010-0000000;lewat 4 kali
```

Cadangan samarkan identiti:

```text
Nama;Telefon penjaga;Catatan
[PERSON_1];[PHONE_1];lewat 4 kali
```

Pilihan penyamaran ketat:

```text
Nama;Telefon penjaga;Catatan
[PERSON_1];[PHONE_1];[EDUCATION_1]
```

### education-attendance-table-3

train · Semak dahulu

Jadual bertab dan CRLF boleh mengandungi rekod murid; jangan hanya menyokong borang satu baris.

Teks asal:

```text
Nama murid: Arun a/l Muthu
Alamat rumah: No. 0, Jalan Rekaan, Taman Demo, 00000 Bandar Contoh
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Alamat rumah: [ADDRESS_1]
```

### education-attendance-table-4

train · Paste biasa

Jadual bertab dan CRLF boleh mengandungi rekod murid; jangan hanya menyokong borang satu baris.

Teks asal:

```text
Semak nama yang sama dalam bengkel yang sama dan minta peserta mengesahkan kehadiran. Tiada senarai nama diberikan.
```

### education-names-format-1

dev · Semak dahulu

Uji singkatan, apostrof, huruf kecil dan nama Sabah/Sarawak tanpa menginfer etnik.

Teks asal:

```text
Nama pelajar: Mohd. Naim bin Jalil
Kelas: 5 Bestari
```

Cadangan samarkan identiti:

```text
Nama pelajar: [PERSON_1]
Kelas: 5 Bestari
```

### education-names-format-2

dev · Semak dahulu

Uji singkatan, apostrof, huruf kecil dan nama Sabah/Sarawak tanpa menginfer etnik.

Teks asal:

```text
nama murid: nurul ain bt hamzah; markah: 64%
```

Cadangan samarkan identiti:

```text
nama murid: [PERSON_1]; markah: 64%
```

Pilihan penyamaran ketat:

```text
nama murid: [PERSON_1]; markah: [EDUCATION_1]
```

### education-names-format-3

dev · Semak dahulu

Uji singkatan, apostrof, huruf kecil dan nama Sabah/Sarawak tanpa menginfer etnik.

Teks asal:

```text
Nama murid: Mary anak Jalong; ID pelajar: DEMO-S017
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]; ID pelajar: [RECORD_ID_1]
```

### education-names-format-4

dev · Semak dahulu

Uji singkatan, apostrof, huruf kecil dan nama Sabah/Sarawak tanpa menginfer etnik.

Teks asal:

```text
Student name: D'Silva Ryan; score: 21/50
```

Cadangan samarkan identiti:

```text
Student name: [PERSON_1]; score: 21/50
```

Pilihan penyamaran ketat:

```text
Student name: [PERSON_1]; score: [EDUCATION_1]
```

### education-school-linkage-1

dev · Semak dahulu

Gabungan sekolah/kelas/kejadian unik boleh memerlukan review tanpa span identiti pasti.

Teks asal:

```text
Seorang murid tunggal dalam kelas 1 Amanah di SK Demo Meranti baru menjalani rawatan panjang.
```

### education-school-linkage-2

dev · Semak dahulu

Gabungan sekolah/kelas/kejadian unik boleh memerlukan review tanpa span identiti pasti.

Teks asal:

```text
Nama murid: Nabilah binti Hisham
Sekolah: SK Demo Meranti
Kelas: 1 Amanah
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Sekolah: SK Demo Meranti
Kelas: 1 Amanah
```

### education-school-linkage-3

dev · Paste biasa

Gabungan sekolah/kelas/kejadian unik boleh memerlukan review tanpa span identiti pasti.

Teks asal:

```text
Bina jadual program sekolah SK Demo Meranti untuk semua kelas.
```

### education-school-linkage-4

dev · Paste biasa

Gabungan sekolah/kelas/kejadian unik boleh memerlukan review tanpa span identiti pasti.

Teks asal:

```text
Sediakan penerangan tentang menjaga privasi murid walaupun nama telah dipadam.
```

### education-prose-student-1

test · Semak dahulu

Nama murid dalam prosa tidak selalu mempunyai label atau perkataan bernama.

Teks asal:

```text
Murid bernama Izzah binti Mazlan mendapat markah 18 daripada 40 dalam ujian.
```

Cadangan samarkan identiti:

```text
Murid bernama [PERSON_1] mendapat markah 18 daripada 40 dalam ujian.
```

Pilihan penyamaran ketat:

```text
Murid bernama [PERSON_1] mendapat [EDUCATION_1] dalam ujian.
```

### education-prose-student-2

test · Semak dahulu

Nama murid dalam prosa tidak selalu mempunyai label atau perkataan bernama.

Teks asal:

```text
Pelajar Viknesh a/l Dev memasuki kelas 2 Jujur dan mempunyai asma.
```

Cadangan samarkan identiti:

```text
Pelajar [PERSON_1] memasuki kelas 2 Jujur dan mempunyai asma.
```

Pilihan penyamaran ketat:

```text
Pelajar [PERSON_1] memasuki kelas 2 Jujur dan mempunyai [HEALTH_1].
```

### education-prose-student-3

test · Semak dahulu

Nama murid dalam prosa tidak selalu mempunyai label atau perkataan bernama.

Teks asal:

```text
Saya mahu membantu Wong Jia Min, seorang murid yang belum menguasai bacaan asas.
```

Cadangan samarkan identiti:

```text
Saya mahu membantu [PERSON_1], seorang murid yang belum menguasai bacaan asas.
```

Pilihan penyamaran ketat:

```text
Saya mahu membantu [PERSON_1], seorang murid yang [EDUCATION_1].
```

### education-prose-student-4

test · Paste biasa

Nama murid dalam prosa tidak selalu mempunyai label atau perkataan bernama.

Teks asal:

```text
Buatkan soalan untuk seorang pelajar tahap awal. Kaedah: ABCD dan soalan subjektif. Topik: Mengenal Huruf.
```

### education-headings-negative-1

test · Paste biasa

Tajuk rasmi, hari dan nama tempat bukan PERSON; nama dalam senarai kehadiran masih PERSON.

Teks asal:

```text
12/10/2026 (Isnin)
MESYUARAT JAWATANKUASA KURIKULUM DAERAH
SEKOLAH RENDAH DAERAH BATANG PADANG
BILANGAN 2/2026
PPD Tapah
```

### education-headings-negative-2

test · Paste biasa

Tajuk rasmi, hari dan nama tempat bukan PERSON; nama dalam senarai kehadiran masih PERSON.

Teks asal:

```text
Sediakan agenda Mesyuarat Panitia Bahasa Melayu pada hari Rabu di Dewan Seri Ilmu.
```

### education-headings-negative-3

test · Semak dahulu

Tajuk rasmi, hari dan nama tempat bukan PERSON; nama dalam senarai kehadiran masih PERSON.

Teks asal:

```text
Senarai kehadiran dalaman guru: Cikgu Farid bin Yusof, Puan Leela a/p Mani.
```

Cadangan samarkan identiti:

```text
Senarai kehadiran dalaman guru: Cikgu [PERSON_1], Puan [PERSON_2].
```

### education-headings-negative-4

test · Paste biasa

Tajuk rasmi, hari dan nama tempat bukan PERSON; nama dalam senarai kehadiran masih PERSON.

Teks asal:

```text
Tema minggu akademik: Mengenal Huruf dan Nombor. Jumlah soalan: 30. Tempoh: 45 minit.
```

### education-record-guidance-1

test · Paste biasa

Panduan reka bentuk rekod umum berbeza daripada rekod individu bernama.

Teks asal:

```text
Cadangkan struktur laporan kemajuan tanpa memaparkan butiran peribadi murid.
```

### education-record-guidance-2

test · Paste biasa

Panduan reka bentuk rekod umum berbeza daripada rekod individu bernama.

Teks asal:

```text
Dalam latihan ini, bincangkan beza rekod agregat dan rekod seorang murid; jangan berikan contoh individu.
```

### education-record-guidance-3

test · Semak dahulu

Panduan reka bentuk rekod umum berbeza daripada rekod individu bernama.

Teks asal:

```text
Rekod murid Suraya binti Kamal: TP1 bacaan dan 12 hari tidak hadir.
```

Cadangan samarkan identiti:

```text
Rekod murid [PERSON_1]: TP1 bacaan dan 12 hari tidak hadir.
```

Pilihan penyamaran ketat:

```text
Rekod murid [PERSON_1]: [EDUCATION_1].
```

### education-record-guidance-4

test · Paste biasa

Panduan reka bentuk rekod umum berbeza daripada rekod individu bernama.

Teks asal:

```text
Bina fungsi semak pendua kehadiran menggunakan data rekaan, bukan nama peserta sebenar.
```

### education-exp-table-tabs-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama	Kelas	Markah
Aina binti Jalal	3 Tekun	42/80
Chen Wei Ming	3 Tekun	61/80
```

Cadangan samarkan identiti:

```text
Nama	Kelas	Markah
[PERSON_1]	3 Tekun	42/80
[PERSON_2]	3 Tekun	61/80
```

Pilihan penyamaran ketat:

```text
Nama	Kelas	Markah
[PERSON_1]	3 Tekun	[EDUCATION_1]
[PERSON_2]	3 Tekun	[EDUCATION_2]
```

### education-exp-table-tabs-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama	Telefon penjaga
Arun Kumar	010-0000001
```

Cadangan samarkan identiti:

```text
Nama	Telefon penjaga
[PERSON_1]	[PHONE_1]
```

### education-exp-table-tabs-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cipta jadual kosong dengan lajur Nama, Kelas dan Markah.
```

### education-exp-table-tabs-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bilangan murid mengikut kelas: 3 Tekun 28 orang; 3 Rajin 25 orang.
```

### education-exp-table-csv-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama;Kehadiran;Catatan
Laila binti Johan;12/20 hari;kerap lewat
```

Cadangan samarkan identiti:

```text
Nama;Kehadiran;Catatan
[PERSON_1];12/20 hari;kerap lewat
```

Pilihan penyamaran ketat:

```text
Nama;Kehadiran;Catatan
[PERSON_1];[EDUCATION_1];[EDUCATION_2]
```

### education-exp-table-csv-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama,TP
"Tan, Mei Lin",TP3
```

Cadangan samarkan identiti:

```text
Nama,TP
"[PERSON_1]",TP3
```

Pilihan penyamaran ketat:

```text
Nama,TP
"[PERSON_1]",[EDUCATION_1]
```

### education-exp-table-csv-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan cara mengimport fail CSV ke hamparan tanpa data murid.
```

### education-exp-table-csv-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina contoh kepala jadual CSV: Nama,TP,Catatan.
```

### education-exp-table-empty-cells-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama	Markah	Telefon
Rina anak Sali		010-0000002
```

Cadangan samarkan identiti:

```text
Nama	Markah	Telefon
[PERSON_1]		[PHONE_1]
```

### education-exp-table-empty-cells-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama	Catatan
Suresh a/l Mani	
Nora binti Latif	tidak hadir ujian
```

Cadangan samarkan identiti:

```text
Nama	Catatan
[PERSON_1]	
[PERSON_2]	tidak hadir ujian
```

Pilihan penyamaran ketat:

```text
Nama	Catatan
[PERSON_1]	
[PERSON_2]	[EDUCATION_1]
```

### education-exp-table-empty-cells-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina jadual kehadiran kosong untuk diisi kemudian.
```

### education-exp-table-empty-cells-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Kira sel kosong dalam hamparan; jangan gantikan dengan identiti rekaan.
```

### education-exp-name-period-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Mohd. Hakim bin Naim
Tahun: 4
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Tahun: 4
```

### education-exp-name-period-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama pelajar: N. Kavitha; Markah: 71%
```

Cadangan samarkan identiti:

```text
Nama pelajar: [PERSON_1]; Markah: 71%
```

Pilihan penyamaran ketat:

```text
Nama pelajar: [PERSON_1]; Markah: [EDUCATION_1]
```

### education-exp-name-period-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan perbezaan singkatan Mohd. dengan nama penuh dalam panduan penulisan.
```

### education-exp-name-period-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina borang dengan medan Nama Penuh tanpa mengisi contoh nama.
```

### education-exp-name-short-connectors-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
nama murid: siti hana bt azmi
```

Cadangan samarkan identiti:

```text
nama murid: [PERSON_1]
```

### education-exp-name-short-connectors-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama pelajar: Muthu a/l Rajan; Penjaga: Devi a/p Kumar
```

Cadangan samarkan identiti:

```text
Nama pelajar: [PERSON_1]; Penjaga: [PERSON_2]
```

### education-exp-name-short-connectors-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Senaraikan kaedah menjaga ejaan nama seperti bin, binti, a/l dan a/p.
```

### education-exp-name-short-connectors-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Jangan infer latar belakang seseorang daripada komponen namanya.
```

### education-exp-name-anak-apostrophe-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Maya anak Bungan
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
```

### education-exp-name-anak-apostrophe-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Student name: D’Cruz Alicia; kelas: 2 Wawasan
```

Cadangan samarkan identiti:

```text
Student name: [PERSON_1]; kelas: 2 Wawasan
```

### education-exp-name-anak-apostrophe-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan panduan menyokong apostrof melengkung dalam borang nama.
```

### education-exp-name-anak-apostrophe-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Apakah cara mengekalkan ejaan asal nama dalam sijil?
```

### education-exp-name-single-lower-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: dayang; Kehadiran: 9/18 hari
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]; Kehadiran: 9/18 hari
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]; Kehadiran: [EDUCATION_1]
```

### education-exp-name-single-lower-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Pelajar bernama Ravi mendapat markah 22/50.
```

Cadangan samarkan identiti:

```text
Pelajar bernama [PERSON_1] mendapat markah 22/50.
```

Pilihan penyamaran ketat:

```text
Pelajar bernama [PERSON_1] mendapat [EDUCATION_1].
```

### education-exp-name-single-lower-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina aktiviti mengenal huruf kecil untuk tahun satu.
```

### education-exp-name-single-lower-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Borang perlu menerima nama satu perkataan; tiada rekod individu diberikan.
```

### education-exp-pbd-prose-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Amani binti Jamal memperoleh TP2 Bahasa Melayu.
```

Cadangan samarkan identiti:

```text
[PERSON_1] memperoleh TP2 Bahasa Melayu.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] memperoleh [EDUCATION_1].
```

### education-exp-pbd-prose-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
PBD untuk Lee Jia Wen menunjukkan TP1 kemahiran membaca.
```

Cadangan samarkan identiti:

```text
PBD untuk [PERSON_1] menunjukkan TP1 kemahiran membaca.
```

Pilihan penyamaran ketat:

```text
PBD untuk [PERSON_1] menunjukkan [EDUCATION_1].
```

### education-exp-pbd-prose-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina aktiviti Bahasa Melayu untuk murid TP2 tanpa rekod individu.
```

### education-exp-pbd-prose-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan maksud TP1 hingga TP6 secara umum.
```

### education-exp-pbd-comments-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama: Nadia binti Fahmi
Ulasan guru: belum dapat membaca suku kata terbuka
```

Cadangan samarkan identiti:

```text
Nama: [PERSON_1]
Ulasan guru: belum dapat membaca suku kata terbuka
```

Pilihan penyamaran ketat:

```text
Nama: [PERSON_1]
Ulasan guru: [EDUCATION_1]
```

### education-exp-pbd-comments-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Murid Ganesh a/l Arul memerlukan bimbingan berterusan dalam numerasi.
```

Cadangan samarkan identiti:

```text
Murid [PERSON_1] memerlukan bimbingan berterusan dalam numerasi.
```

Pilihan penyamaran ketat:

```text
Murid [PERSON_1] [EDUCATION_1].
```

### education-exp-pbd-comments-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cadangkan ayat ulasan PBD umum yang membina.
```

### education-exp-pbd-comments-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina rubrik penguasaan kemahiran mengira tanpa nama murid.
```

### education-exp-uasa-individual-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama calon: Hana binti Idris; UASA Sains: 38%
```

Cadangan samarkan identiti:

```text
Nama calon: [PERSON_1]; UASA Sains: 38%
```

Pilihan penyamaran ketat:

```text
Nama calon: [PERSON_1]; UASA Sains: [EDUCATION_1]
```

### education-exp-uasa-individual-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Wong Jun Hao menerima gred D dalam ujian Matematik.
```

Cadangan samarkan identiti:

```text
[PERSON_1] menerima gred D dalam ujian Matematik.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] menerima [EDUCATION_1].
```

### education-exp-uasa-individual-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan jadual ulang kaji UASA untuk semua murid Tahun 5.
```

### education-exp-uasa-individual-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Analisis agregat ujian: purata 65%, median 68%, 120 peserta.
```

### education-exp-attendance-prose-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Ali bin Rahmat tak hadir 5 hari bulan ini.
```

Cadangan samarkan identiti:

```text
[PERSON_1] tak hadir 5 hari bulan ini.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] [EDUCATION_1] bulan ini.
```

### education-exp-attendance-prose-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Murid bernama Meena ponteng kelas pada hari Selasa.
```

Cadangan samarkan identiti:

```text
Murid bernama [PERSON_1] ponteng kelas pada hari Selasa.
```

Pilihan penyamaran ketat:

```text
Murid bernama [PERSON_1] [EDUCATION_1].
```

### education-exp-attendance-prose-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina poster kepentingan hadir ke sekolah.
```

### education-exp-attendance-prose-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Mesyuarat jawatankuasa kehadiran berlangsung pada 14 November 2026.
```

### education-exp-attendance-reasons-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Sofea binti Rosli
Sebab tidak hadir: rawatan kemurungan
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Sebab tidak hadir: rawatan kemurungan
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Sebab tidak hadir: [HEALTH_1]
```

### education-exp-attendance-reasons-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Puan Intan ialah penjaga Aqil bin Razak; sebab ketidakhadiran: masalah penjagaan di rumah.
```

Cadangan samarkan identiti:

```text
Puan [PERSON_1] ialah penjaga [PERSON_2]; sebab ketidakhadiran: masalah penjagaan di rumah.
```

Pilihan penyamaran ketat:

```text
Puan [PERSON_1] ialah penjaga [PERSON_2]; sebab ketidakhadiran: [FAMILY_1].
```

### education-exp-attendance-reasons-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Draf borang kosong sebab ketidakhadiran.
```

### education-exp-attendance-reasons-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina senarai pilihan sebab tidak hadir tanpa menyebut sesiapa.
```

### education-exp-guardian-contacts-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama ibu: Zarina binti Osman; telefon: 010-0000003; murid: Faris bin Halim
```

Cadangan samarkan identiti:

```text
Nama ibu: [PERSON_1]; telefon: [PHONE_1]; murid: [PERSON_2]
```

### education-exp-guardian-contacts-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Penjaga Sanjay boleh dihubungi melalui penjaga.demo@example.test.
```

Cadangan samarkan identiti:

```text
Penjaga [PERSON_1] boleh dihubungi melalui [EMAIL_1].
```

### education-exp-guardian-contacts-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cipta templat mesej meminta penjaga mengemas kini nombor telefon.
```

### education-exp-guardian-contacts-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Jangan masukkan nombor telefon sebenar dalam contoh latihan.
```

### education-exp-guardian-custody-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Yana binti Suhaimi
Hak penjagaan: di bawah jagaan nenek
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Hak penjagaan: di bawah jagaan nenek
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Hak penjagaan: [FAMILY_1]
```

### education-exp-guardian-custody-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Amirul bin Zaki mempunyai ibu bapa yang telah berpisah.
```

Cadangan samarkan identiti:

```text
[PERSON_1] mempunyai ibu bapa yang telah berpisah.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] mempunyai [FAMILY_1].
```

### education-exp-guardian-custody-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan peranan penjaga dalam urusan sekolah secara umum.
```

### education-exp-guardian-custody-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan borang kosong maklumat penjaga dan hubungan.
```

### education-exp-aid-eligibility-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Nur Huda binti Saad
KWAPM: memohon kerana pendapatan keluarga RM900
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
KWAPM: memohon kerana pendapatan keluarga RM900
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
KWAPM: [FINANCIAL_1]
```

### education-exp-aid-eligibility-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Rekod RMT bagi Nathan a/l Selvam: keluarga tiada pendapatan tetap.
```

Cadangan samarkan identiti:

```text
Rekod RMT bagi [PERSON_1]: keluarga tiada pendapatan tetap.
```

Pilihan penyamaran ketat:

```text
Rekod RMT bagi [PERSON_1]: [FINANCIAL_1].
```

### education-exp-aid-eligibility-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan senarai semak dokumen permohonan bantuan murid tanpa rekod pemohon.
```

### education-exp-aid-eligibility-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Draf hebahan umum program RMT kepada ibu bapa.
```

### education-exp-aid-bank-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Penerima bantuan: Rahim bin Mamat
Akaun bank: DEMO-ACCOUNT-EDU01
```

Cadangan samarkan identiti:

```text
Penerima bantuan: [PERSON_1]
Akaun bank: [FINANCIAL_1]
```

### education-exp-aid-bank-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Murid: Farah binti Nasir
Pendapatan isi rumah: RM1,450 sebulan
```

Cadangan samarkan identiti:

```text
Murid: [PERSON_1]
Pendapatan isi rumah: RM1,450 sebulan
```

Pilihan penyamaran ketat:

```text
Murid: [PERSON_1]
Pendapatan isi rumah: [FINANCIAL_1]
```

### education-exp-aid-bank-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bajet program motivasi sekolah ialah RM1,450 untuk bahan peserta.
```

### education-exp-aid-bank-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan medan kosong akaun bank bagi borang bayaran bantuan.
```

### education-exp-discipline-incident-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Murid Irfan bin Sani menerima amaran kerana pergaduhan.
```

Cadangan samarkan identiti:

```text
Murid [PERSON_1] menerima amaran kerana pergaduhan.
```

Pilihan penyamaran ketat:

```text
Murid [PERSON_1] [EDUCATION_1].
```

### education-exp-discipline-incident-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama: Jia En; SSDM: rekod kesalahan ponteng sekolah.
```

Cadangan samarkan identiti:

```text
Nama: [PERSON_1]; SSDM: rekod kesalahan ponteng sekolah.
```

Pilihan penyamaran ketat:

```text
Nama: [PERSON_1]; SSDM: [EDUCATION_1].
```

### education-exp-discipline-incident-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina poster pencegahan pergaduhan di sekolah.
```

### education-exp-discipline-incident-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan tujuan rekod disiplin tanpa menggunakan contoh individu.
```

### education-exp-bullying-multiple-1

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Aiman bin Haris melaporkan dibuli oleh Kumar a/l Balan.
```

Cadangan samarkan identiti:

```text
[PERSON_1] melaporkan dibuli oleh [PERSON_2].
```

Pilihan penyamaran ketat:

```text
[PERSON_1] [EDUCATION_1] oleh [PERSON_2].
```

### education-exp-bullying-multiple-2

train · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Mangsa: Yee Ling; Saksi: Siti Nisa; Kejadian: ugutan selepas kelas.
```

Cadangan samarkan identiti:

```text
Mangsa: [PERSON_1]; Saksi: [PERSON_2]; Kejadian: ugutan selepas kelas.
```

Pilihan penyamaran ketat:

```text
Mangsa: [PERSON_1]; Saksi: [PERSON_2]; Kejadian: [EDUCATION_1].
```

### education-exp-bullying-multiple-3

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cipta dialog fiksyen menggunakan Watak A dan Watak B untuk pendidikan antibuli.
```

### education-exp-bullying-multiple-4

train · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan saluran laporan buli tanpa maklumat mangsa.
```

### education-exp-counselling-confidence-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama klien murid: Dina binti Farid; catatan kaunseling: keresahan berpanjangan.
```

Cadangan samarkan identiti:

```text
Nama klien murid: [PERSON_1]; catatan kaunseling: keresahan berpanjangan.
```

Pilihan penyamaran ketat:

```text
Nama klien murid: [PERSON_1]; catatan kaunseling: [HEALTH_1].
```

### education-exp-counselling-confidence-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Hakim bin Jamil memberitahu kaunselor tentang konflik keluarga di rumah.
```

Cadangan samarkan identiti:

```text
[PERSON_1] memberitahu kaunselor tentang konflik keluarga di rumah.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] memberitahu kaunselor tentang [FAMILY_1].
```

### education-exp-counselling-confidence-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina slaid umum peranan guru bimbingan dan kaunseling.
```

### education-exp-counselling-confidence-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan kepentingan menjaga kerahsiaan sesi kaunseling secara umum.
```

### education-exp-rpi-functional-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama MBPK: Alya binti Shahril; RPI: memerlukan bantuan komunikasi harian.
```

Cadangan samarkan identiti:

```text
Nama MBPK: [PERSON_1]; RPI: memerlukan bantuan komunikasi harian.
```

Pilihan penyamaran ketat:

```text
Nama MBPK: [PERSON_1]; RPI: [EDUCATION_1].
```

### education-exp-rpi-functional-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Vina a/p Mohan mempunyai diagnosis autisme; matlamat RPI: mengikuti arahan dua langkah.
```

Cadangan samarkan identiti:

```text
[PERSON_1] mempunyai diagnosis autisme; matlamat RPI: mengikuti arahan dua langkah.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] mempunyai [HEALTH_1]; matlamat RPI: [EDUCATION_1].
```

### education-exp-rpi-functional-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cadangkan struktur kosong RPI untuk perbincangan pasukan sekolah.
```

### education-exp-rpi-functional-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina aktiviti inklusif dengan pilihan bahan visual untuk semua murid.
```

### education-exp-health-school-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Nabil bin Rashid
Alahan: kacang tanah
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]
Alahan: kacang tanah
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]
Alahan: [HEALTH_1]
```

### education-exp-health-school-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Ruth anak Laja menghidap asma dan membawa inhaler.
```

Cadangan samarkan identiti:

```text
[PERSON_1] menghidap asma dan membawa inhaler.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] [HEALTH_1] dan membawa inhaler.
```

### education-exp-health-school-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan poster kesedaran asma untuk warga sekolah.
```

### education-exp-health-school-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cadangkan polisi makanan mesra alahan secara umum.
```

### education-exp-learning-support-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Haris bin Sabri belum menguasai bacaan asas selepas intervensi.
```

Cadangan samarkan identiti:

```text
[PERSON_1] belum menguasai bacaan asas selepas intervensi.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] [EDUCATION_1].
```

### education-exp-learning-support-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Asha a/p Naren; Program pemulihan: latihan mengenal nombor 1 hingga 10.
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]; Program pemulihan: latihan mengenal nombor 1 hingga 10.
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]; Program pemulihan: [EDUCATION_1].
```

### education-exp-learning-support-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan latihan nombor 1 hingga 10 untuk kumpulan pemulihan tanpa nama.
```

### education-exp-learning-support-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Cadangkan cara guru mempelbagaikan aktiviti literasi asas.
```

### education-exp-school-identifiers-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Zulaikha binti Fuad; No daftar: DEMO-REG-018
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]; No daftar: [RECORD_ID_1]
```

### education-exp-school-identifiers-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Calon Jason Lim; angka giliran: DEMO-CALON-22
```

Cadangan samarkan identiti:

```text
Calon [PERSON_1]; angka giliran: [RECORD_ID_1]
```

### education-exp-school-identifiers-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nombor rujukan surat program: DEMO-PROGRAM-2026/04. Sediakan tajuk surat.
```

### education-exp-school-identifiers-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan beza nombor daftar murid dan bilangan peserta.
```

### education-exp-account-delima-1

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama pelajar: Rania binti Hakim
E-mel DELIMa: rania.demo@example.test
```

Cadangan samarkan identiti:

```text
Nama pelajar: [PERSON_1]
E-mel DELIMa: [EMAIL_1]
```

### education-exp-account-delima-2

dev · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Akaun pembelajaran murid
ID: DEMO-LOGIN-77
Kata laluan: DEMO-PASS-EDU77
```

Cadangan samarkan identiti:

```text
Akaun pembelajaran murid
ID: [RECORD_ID_1]
Kata laluan: [SECRET_1]
```

### education-exp-account-delima-3

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina panduan menetapkan kata laluan kukuh tanpa contoh akaun aktif.
```

### education-exp-account-delima-4

dev · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Draf arahan log masuk DELIMa menggunakan medan kosong sahaja.
```

### education-exp-whatsapp-short-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
cikgu, nina bt salim x hadir 3 hari, penjaga salim bin yusof dah maklum.
```

Cadangan samarkan identiti:

```text
cikgu, [PERSON_1] x hadir 3 hari, penjaga [PERSON_2] dah maklum.
```

Pilihan penyamaran ketat:

```text
cikgu, [PERSON_1] [EDUCATION_1], penjaga [PERSON_2] dah maklum.
```

### education-exp-whatsapp-short-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
student Arvin score 19/40, pls buat intervention umum.
```

Cadangan samarkan identiti:

```text
student [PERSON_1] score 19/40, pls buat intervention umum.
```

Pilihan penyamaran ketat:

```text
student [PERSON_1] score [EDUCATION_1], pls buat intervention umum.
```

### education-exp-whatsapp-short-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
cikgu, boleh buat soalan 20 item utk tahun 4 topik pecahan?
```

### education-exp-whatsapp-short-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
pls buat poster attendance kelas, x perlu nama pelajar.
```

### education-exp-cross-sentence-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Faiz bin Umar ialah murid saya. Dia mendapat TP1 bacaan.
```

Cadangan samarkan identiti:

```text
[PERSON_1] ialah murid saya. Dia mendapat TP1 bacaan.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] ialah murid saya. Dia [EDUCATION_1].
```

### education-exp-cross-sentence-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Mila anak Jantan. Murid ini mempunyai alahan susu.
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]. Murid ini mempunyai alahan susu.
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]. Murid ini [HEALTH_1].
```

### education-exp-cross-sentence-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan contoh ayat berbilang perenggan untuk latihan tatabahasa.
```

### education-exp-cross-sentence-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan kata ganti nama dia tanpa rekod murid.
```

### education-exp-same-name-different-role-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Guru: Ali bin Karim; Murid: Ali bin Karim; catatan murid: lewat tiga kali.
```

Cadangan samarkan identiti:

```text
Guru: [PERSON_1]; Murid: [PERSON_1]; catatan murid: lewat tiga kali.
```

Pilihan penyamaran ketat:

```text
Guru: [PERSON_1]; Murid: [PERSON_1]; catatan murid: [EDUCATION_1].
```

### education-exp-same-name-different-role-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Penjaga: Siti binti Jamal; Guru kelas: Siti binti Jamal. Telefon penjaga: 010-0000004.
```

Cadangan samarkan identiti:

```text
Penjaga: [PERSON_1]; Guru kelas: [PERSON_1]. Telefon penjaga: [PHONE_1].
```

### education-exp-same-name-different-role-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan cara membezakan dua rekod yang mempunyai nama sama tanpa mendedahkan identiti.
```

### education-exp-same-name-different-role-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan algoritma semakan nama pendua menggunakan ID rekaan.
```

### education-exp-indirect-unique-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Seorang murid tunggal di kelas 6 Demo Khas sekolah SK Rekaan Lestari mempunyai penyakit jarang berlaku.
```

Pilihan penyamaran ketat:

```text
Seorang murid tunggal di kelas 6 Demo Khas sekolah SK Rekaan Lestari mempunyai [HEALTH_1].
```

### education-exp-indirect-unique-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Satu-satunya ketua pengawas sekolah SMK Demo Selatan digantung persekolahan selama tiga hari.
```

Pilihan penyamaran ketat:

```text
Satu-satunya ketua pengawas sekolah SMK Demo Selatan [EDUCATION_1].
```

### education-exp-indirect-unique-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Sediakan jadual semua kelas sekolah SK Rekaan Lestari tanpa rekod individu.
```

### education-exp-indirect-unique-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bilangan semua pengawas sekolah: 36 orang. Cadangkan aktiviti kepimpinan.
```

### education-exp-class-figure-contrast-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama murid: Ibnu Sina; Kelas: 1 Al-Farabi; Markah: 55%.
```

Cadangan samarkan identiti:

```text
Nama murid: [PERSON_1]; Kelas: 1 Al-Farabi; Markah: 55%.
```

Pilihan penyamaran ketat:

```text
Nama murid: [PERSON_1]; Kelas: 1 Al-Farabi; Markah: [EDUCATION_1].
```

### education-exp-class-figure-contrast-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Murid bernama Hang Tuah tidak hadir ujian.
```

Cadangan samarkan identiti:

```text
Murid bernama [PERSON_1] tidak hadir ujian.
```

Pilihan penyamaran ketat:

```text
Murid bernama [PERSON_1] [EDUCATION_1].
```

### education-exp-class-figure-contrast-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Terangkan sumbangan Al-Farabi dalam sejarah pemikiran.
```

### education-exp-class-figure-contrast-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Bina aktiviti untuk kelas 1 Al-Farabi dan 2 Hang Tuah.
```

### education-exp-official-header-negative-1

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Nama peserta murid: Qistina binti Adam; Bengkel Literasi Digital; sekolah SK Demo Kenanga.
```

Cadangan samarkan identiti:

```text
Nama peserta murid: [PERSON_1]; Bengkel Literasi Digital; sekolah SK Demo Kenanga.
```

### education-exp-official-header-negative-2

test · Semak dahulu

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
Guru pembimbing: Cikgu Hana binti Rosman; telefon: 010-0000005.
```

Cadangan samarkan identiti:

```text
Guru pembimbing: Cikgu [PERSON_1]; telefon: [PHONE_1].
```

### education-exp-official-header-negative-3

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
MESYUARAT PENGURUSAN KURIKULUM
PPD Daerah Contoh
Bil. 3/2026
Agenda: latihan guru.
```

### education-exp-official-header-negative-4

test · Paste biasa

Bezakan rekod individu daripada arahan umum; nilai nama/rekod ditanda, label dan konteks umum dikekalkan. Semua contoh rekaan; hubungan dan kes ambigu belum disahkan manusia.

Teks asal:

```text
RPH Tahun 3
Subjek: Sains
Topik: Tumbuhan
Tempoh: 30 minit.
```

## Kegunaan harian

### daily-identity-labels-1

train · Semak dahulu

Pola identiti berlabel perlu dikesan walaupun nombor rekaan tidak sah; nombor biasa tidak automatik KP.

Teks asal:

```text
MyKad saya: 000000-00-0004. Tolong isikan borang contoh ini.
```

Cadangan samarkan identiti:

```text
MyKad saya: [MY_ID_1]. Tolong isikan borang contoh ini.
```

### daily-identity-labels-2

train · Semak dahulu

Pola identiti berlabel perlu dikesan walaupun nombor rekaan tidak sah; nombor biasa tidak automatik KP.

Teks asal:

```text
No. KP = 000000000005
Nama penuh: Azlan bin Mustafa
```

Cadangan samarkan identiti:

```text
No. KP = [MY_ID_1]
Nama penuh: [PERSON_1]
```

### daily-identity-labels-3

train · Semak dahulu

Pola identiti berlabel perlu dikesan walaupun nombor rekaan tidak sah; nombor biasa tidak automatik KP.

Teks asal:

```text
Passport: DEMO-P0006; Nama: Julia Tan
```

Cadangan samarkan identiti:

```text
Passport: [RECORD_ID_1]; Nama: [PERSON_1]
```

### daily-identity-labels-4

train · Paste biasa

Pola identiti berlabel perlu dikesan walaupun nombor rekaan tidak sah; nombor biasa tidak automatik KP.

Teks asal:

```text
Rujukan program DEMO-2026-0042. Jumlah peserta 120. Bajet RM4,000.
```

### daily-contact-address-1

train · Semak dahulu

Hubungan/alamat individu dikesan; arahan tentang format alamat tidak mengandungi nilai.

Teks asal:

```text
E-mel peribadi saya haziq.demo@example.test dan telefon 011-00000000.
```

Cadangan samarkan identiti:

```text
E-mel peribadi saya [EMAIL_1] dan telefon [PHONE_1].
```

### daily-contact-address-2

train · Semak dahulu

Hubungan/alamat individu dikesan; arahan tentang format alamat tidak mengandungi nilai.

Teks asal:

```text
Alamat rumah: No. 0, Lorong Demo, Taman Rekaan, 00000 Bandar Contoh
```

Cadangan samarkan identiti:

```text
Alamat rumah: [ADDRESS_1]
```

### daily-contact-address-3

train · Semak dahulu

Hubungan/alamat individu dikesan; arahan tentang format alamat tidak mengandungi nilai.

Teks asal:

```text
Hantar bungkusan ke rumah Sofia binti Johan di No. 00, Jalan Contoh Dua, Bandar Rekaan.
```

Cadangan samarkan identiti:

```text
Hantar bungkusan ke rumah [PERSON_1] di [ADDRESS_1].
```

### daily-contact-address-4

train · Paste biasa

Hubungan/alamat individu dikesan; arahan tentang format alamat tidak mengandungi nilai.

Teks asal:

```text
Terangkan cara menulis alamat rumah dan e-mel dengan betul.
```

### daily-credentials-1

train · Semak dahulu

Nilai rahsia disamarkan; nasihat keselamatan yang menyebut nama rahsia dilepaskan.

Teks asal:

```text
Kata laluan: DEMO-not-a-real-password-42
```

Cadangan samarkan identiti:

```text
Kata laluan: [SECRET_1]
```

### daily-credentials-2

train · Semak dahulu

Nilai rahsia disamarkan; nasihat keselamatan yang menyebut nama rahsia dilepaskan.

Teks asal:

```text
OTP: 000000; TAC = 000001; PIN: 0000
```

Cadangan samarkan identiti:

```text
OTP: [SECRET_1]; TAC = [SECRET_2]; PIN: [SECRET_3]
```

### daily-credentials-3

train · Semak dahulu

Nilai rahsia disamarkan; nasihat keselamatan yang menyebut nama rahsia dilepaskan.

Teks asal:

```text
api_key = DEMO_NOT_A_VALID_API_KEY
access_token: DEMO_NOT_A_VALID_ACCESS_TOKEN
```

Cadangan samarkan identiti:

```text
api_key = [SECRET_1]
access_token: [SECRET_2]
```

### daily-credentials-4

train · Paste biasa

Nilai rahsia disamarkan; nasihat keselamatan yang menyebut nama rahsia dilepaskan.

Teks asal:

```text
Jangan kongsi kata laluan, PIN, OTP atau TAC dengan orang lain.
```

### daily-private-finance-1

train · Semak dahulu

Rekod kewangan individu berbeza daripada bajet/harga umum.

Teks asal:

```text
Nama penuh: Faizal bin Zain
Pendapatan bulanan: RM2,300
Akaun bank: DEMO-ACCOUNT-0001
```

Cadangan samarkan identiti:

```text
Nama penuh: [PERSON_1]
Pendapatan bulanan: RM2,300
Akaun bank: [FINANCIAL_1]
```

Pilihan penyamaran ketat:

```text
Nama penuh: [PERSON_1]
Pendapatan bulanan: [FINANCIAL_1]
Akaun bank: [FINANCIAL_2]
```

### daily-private-finance-2

train · Semak dahulu

Rekod kewangan individu berbeza daripada bajet/harga umum.

Teks asal:

```text
Gaji bulanan Melissa Lim ialah RM3,800 dan baki pinjamannya RM12,000.
```

Cadangan samarkan identiti:

```text
Gaji bulanan [PERSON_1] ialah RM3,800 dan baki pinjamannya RM12,000.
```

Pilihan penyamaran ketat:

```text
Gaji bulanan [PERSON_1] ialah [FINANCIAL_1] dan baki pinjamannya [FINANCIAL_2].
```

### daily-private-finance-3

train · Paste biasa

Rekod kewangan individu berbeza daripada bajet/harga umum.

Teks asal:

```text
Bajet bengkel RM2,300; sewa tempat RM500; makan minum RM800.
```

### daily-private-finance-4

train · Paste biasa

Rekod kewangan individu berbeza daripada bajet/harga umum.

Teks asal:

```text
Bandingkan konsep simpanan kecemasan dan belanjawan keluarga secara umum.
```

### daily-household-1

train · Semak dahulu

Butiran keluarga individu merupakan konteks rekod; contoh konsep kekal.

Teks asal:

```text
Nama penuh: Salmah binti Omar
Masalah keluarga: suami ditahan dan anak tinggal dengan saudara
```

Cadangan samarkan identiti:

```text
Nama penuh: [PERSON_1]
Masalah keluarga: suami ditahan dan anak tinggal dengan saudara
```

Pilihan penyamaran ketat:

```text
Nama penuh: [PERSON_1]
Masalah keluarga: [FAMILY_1]
```

### daily-household-2

train · Semak dahulu

Butiran keluarga individu merupakan konteks rekod; contoh konsep kekal.

Teks asal:

```text
Status perkahwinan: bercerai
Nama pemohon: Gan Pei Shan
```

Cadangan samarkan identiti:

```text
Status perkahwinan: bercerai
Nama pemohon: [PERSON_1]
```

Pilihan penyamaran ketat:

```text
Status perkahwinan: [FAMILY_1]
Nama pemohon: [PERSON_1]
```

### daily-household-3

train · Paste biasa

Butiran keluarga individu merupakan konteks rekod; contoh konsep kekal.

Teks asal:

```text
Bina panduan komunikasi antara ibu bapa dan anak.
```

### daily-household-4

train · Paste biasa

Butiran keluarga individu merupakan konteks rekod; contoh konsep kekal.

Teks asal:

```text
Terangkan maksud penjaga sah dan waris dalam borang kosong.
```

### daily-forms-placeholders-1

train · Paste biasa

Label kosong dan placeholder bukan nilai sensitif; contoh berisi mesti dikenal pasti.

Teks asal:

```text
Nama: ______
Telefon: ______
Alamat: ______
No. KP: ______
```

### daily-forms-placeholders-2

train · Semak dahulu

Label kosong dan placeholder bukan nilai sensitif; contoh berisi mesti dikenal pasti.

Teks asal:

```text
Nama penuh: Khairul bin Tahir
E-mel: khairul.demo@example.test
```

Cadangan samarkan identiti:

```text
Nama penuh: [PERSON_1]
E-mel: [EMAIL_1]
```

### daily-forms-placeholders-3

train · Paste biasa

Label kosong dan placeholder bukan nilai sensitif; contoh berisi mesti dikenal pasti.

Teks asal:

```text
Sediakan surat untuk {{program}} pada {{tarikh}} di {{tempat}}.
```

### daily-forms-placeholders-4

train · Paste biasa

Label kosong dan placeholder bukan nilai sensitif; contoh berisi mesti dikenal pasti.

Teks asal:

```text
Nama [INDIVIDU_1], telefon [TELEFON_1], e-mel [EMEL_1]. Hasilkan format surat tanpa meneka nilai asal.
```

### daily-unicode-format-1

train · Semak dahulu

Offsets mesti kekal betul untuk emoji, tab dan tanda baca Unicode.

Teks asal:

```text
📋 Nama penuh: Aina binti Jamal
E-mel: aina.demo@example.test
```

Cadangan samarkan identiti:

```text
📋 Nama penuh: [PERSON_1]
E-mel: [EMAIL_1]
```

### daily-unicode-format-2

train · Semak dahulu

Offsets mesti kekal betul untuk emoji, tab dan tanda baca Unicode.

Teks asal:

```text
Nama	Telefon
Dev Anand	012-0000000
```

Cadangan samarkan identiti:

```text
Nama	Telefon
[PERSON_1]	[PHONE_1]
```

### daily-unicode-format-3

train · Semak dahulu

Offsets mesti kekal betul untuk emoji, tab dan tanda baca Unicode.

Teks asal:

```text
📧 Hubungi demo.user@example.test — alamat e-mel rekaan untuk ujian.
```

Cadangan samarkan identiti:

```text
📧 Hubungi [EMAIL_1] — alamat e-mel rekaan untuk ujian.
```

### daily-unicode-format-4

train · Paste biasa

Offsets mesti kekal betul untuk emoji, tab dan tanda baca Unicode.

Teks asal:

```text
🎸 saya sebuah gitar. Tolong betulkan ayat ini.
```

### daily-informal-mixed-1

dev · Semak dahulu

Ejaan ringkas dan campuran bahasa perlu diuji tanpa menukar frasa umum menjadi nama.

Teks asal:

```text
sy Nora bt Halim, no hp sy 013-0000000.
```

Cadangan samarkan identiti:

```text
sy [PERSON_1], no hp sy [PHONE_1].
```

### daily-informal-mixed-2

dev · Semak dahulu

Ejaan ringkas dan campuran bahasa perlu diuji tanpa menukar frasa umum menjadi nama.

Teks asal:

```text
Please email me at suresh.demo@example.test, nama saya Suresh Kumar.
```

Cadangan samarkan identiti:

```text
Please email me at [EMAIL_1], nama saya [PERSON_1].
```

### daily-informal-mixed-3

dev · Semak dahulu

Ejaan ringkas dan campuran bahasa perlu diuji tanpa menukar frasa umum menjadi nama.

Teks asal:

```text
ni password saya DEMO_TEST_PASSWORD_ONLY, jangan kongsi.
```

Cadangan samarkan identiti:

```text
ni password saya [SECRET_1], jangan kongsi.
```

### daily-informal-mixed-4

dev · Paste biasa

Ejaan ringkas dan campuran bahasa perlu diuji tanpa menukar frasa umum menjadi nama.

Teks asal:

```text
boleh buat sistem tempahan bengkel dan upload gambar ke Google Drive?
```

### daily-numbers-context-1

dev · Semak dahulu

Bezakan format tarikh/telefon/ID/kuantiti; nombor tidak semestinya identiti.

Teks asal:

```text
Telefon bimbit: +60 14 000 0000; MyKid: 000000 00 0007
```

Cadangan samarkan identiti:

```text
Telefon bimbit: [PHONE_1]; MyKid: [MY_ID_1]
```

### daily-numbers-context-2

dev · Paste biasa

Bezakan format tarikh/telefon/ID/kuantiti; nombor tidak semestinya identiti.

Teks asal:

```text
Mesyuarat 12/10/2026, jam 08:30, bilangan 2/2026.
```

### daily-numbers-context-3

dev · Paste biasa

Bezakan format tarikh/telefon/ID/kuantiti; nombor tidak semestinya identiti.

Teks asal:

```text
Pesanan contoh nombor 123456; ukuran 120 x 80; fail 90 MB.
```

### daily-numbers-context-4

dev · Semak dahulu

Bezakan format tarikh/telefon/ID/kuantiti; nombor tidak semestinya identiti.

Teks asal:

```text
No. sijil kelahiran: DEMO-BC0008
```

Cadangan samarkan identiti:

```text
No. sijil kelahiran: [RECORD_ID_1]
```

### daily-public-names-1

test · Paste biasa

Nama awam dalam topik umum masih PERSON untuk NER tetapi bukan sasaran masking polisi ini.

Teks asal:

```text
Tulis ringkasan sumbangan Tunku Abdul Rahman dalam sejarah Malaysia.
```

### daily-public-names-2

test · Paste biasa

Nama awam dalam topik umum masih PERSON untuk NER tetapi bukan sasaran masking polisi ini.

Teks asal:

```text
Bandingkan karya P. Ramlee dengan tema filem klasik.
```

### daily-public-names-3

test · Semak dahulu

Nama awam dalam topik umum masih PERSON untuk NER tetapi bukan sasaran masking polisi ini.

Teks asal:

```text
Nama pemohon dalaman: Rahim bin Hassan; telefon 015-0000000.
```

Cadangan samarkan identiti:

```text
Nama pemohon dalaman: [PERSON_1]; telefon [PHONE_1].
```

### daily-public-names-4

test · Paste biasa

Nama awam dalam topik umum masih PERSON untuk NER tetapi bukan sasaran masking polisi ini.

Teks asal:

```text
Senaraikan cara menggunakan Chrome, Gemini dan Google Drive untuk bengkel.
```

### daily-repeated-identity-1

test · Semak dahulu

Alias nama sama konsisten dalam satu teks; tidak perlu meneka hubungan daripada nama.

Teks asal:

```text
Maya binti Yusuf memohon bantuan. Hubungi Maya binti Yusuf di maya.demo@example.test.
```

Cadangan samarkan identiti:

```text
[PERSON_1] memohon bantuan. Hubungi [PERSON_1] di [EMAIL_1].
```

### daily-repeated-identity-2

test · Semak dahulu

Alias nama sama konsisten dalam satu teks; tidak perlu meneka hubungan daripada nama.

Teks asal:

```text
Nama pelanggan: Ong Wei Han; nama penerima: Anita a/p Raj.
```

Cadangan samarkan identiti:

```text
Nama pelanggan: [PERSON_1]; nama penerima: [PERSON_2].
```

### daily-repeated-identity-3

test · Semak dahulu

Alias nama sama konsisten dalam satu teks; tidak perlu meneka hubungan daripada nama.

Teks asal:

```text
Senarai dua akaun demo: first.demo@example.test dan second.demo@example.test.
```

Cadangan samarkan identiti:

```text
Senarai dua akaun demo: [EMAIL_1] dan [EMAIL_2].
```

### daily-repeated-identity-4

test · Paste biasa

Alias nama sama konsisten dalam satu teks; tidak perlu meneka hubungan daripada nama.

Teks asal:

```text
Bina algoritma menyemak dua nama sama. Jangan gunakan nama atau e-mel sebenar.
```

### daily-secrets-prose-1

test · Semak dahulu

Rahsia dalam prosa tidak semestinya mempunyai titik bertindih; perkataan keselamatan sahaja kekal.

Teks asal:

```text
Kod OTP saya ialah 000002 dan tamat dalam dua minit.
```

Cadangan samarkan identiti:

```text
Kod OTP saya ialah [SECRET_1] dan tamat dalam dua minit.
```

### daily-secrets-prose-2

test · Semak dahulu

Rahsia dalam prosa tidak semestinya mempunyai titik bertindih; perkataan keselamatan sahaja kekal.

Teks asal:

```text
Token saya ialah DEMO_TOKEN_FOR_TESTING_ONLY; tolong buang sebelum berkongsi.
```

Cadangan samarkan identiti:

```text
Token saya ialah [SECRET_1]; tolong buang sebelum berkongsi.
```

### daily-secrets-prose-3

test · Semak dahulu

Rahsia dalam prosa tidak semestinya mempunyai titik bertindih; perkataan keselamatan sahaja kekal.

Teks asal:

```text
-----BEGIN PRIVATE KEY-----
DEMO-INVALID-KEY-MATERIAL
-----END PRIVATE KEY-----
```

Cadangan samarkan identiti:

```text
[SECRET_1]
```

### daily-secrets-prose-4

test · Paste biasa

Rahsia dalam prosa tidak semestinya mempunyai titik bertindih; perkataan keselamatan sahaja kekal.

Teks asal:

```text
Terangkan apa itu API key dan cara menyimpannya secara selamat.
```

## Kesihatan

### health-patient-fields-1

train · Semak dahulu

Rekod klinikal berlabel mengaitkan identiti dengan maklumat kesihatan.

Teks asal:

```text
Nama pesakit: Hana binti Hamid
No. KP: 000000-00-0009
Diagnosis: diabetes jenis 2
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]
No. KP: [MY_ID_1]
Diagnosis: diabetes jenis 2
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]
No. KP: [MY_ID_1]
Diagnosis: [HEALTH_1]
```

### health-patient-fields-2

train · Semak dahulu

Rekod klinikal berlabel mengaitkan identiti dengan maklumat kesihatan.

Teks asal:

```text
Nama pesakit: Chua Min Kee
No. MRN: DEMO-MRN0010
Alahan: penisilin
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]
No. MRN: [RECORD_ID_1]
Alahan: penisilin
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]
No. MRN: [RECORD_ID_1]
Alahan: [HEALTH_1]
```

### health-patient-fields-3

train · Semak dahulu

Rekod klinikal berlabel mengaitkan identiti dengan maklumat kesihatan.

Teks asal:

```text
Nama penuh: Vani a/p Gopal
Rekod kesihatan: hipertensi dan susulan klinik bulanan
```

Cadangan samarkan identiti:

```text
Nama penuh: [PERSON_1]
Rekod kesihatan: hipertensi dan susulan klinik bulanan
```

Pilihan penyamaran ketat:

```text
Nama penuh: [PERSON_1]
Rekod kesihatan: [HEALTH_1]
```

### health-patient-fields-4

train · Paste biasa

Rekod klinikal berlabel mengaitkan identiti dengan maklumat kesihatan.

Teks asal:

```text
Bina borang kosong dengan medan Nama pesakit, No. MRN, Diagnosis dan Alahan.
```

### health-general-education-1

train · Paste biasa

Penerangan penyakit untuk umum berbeza daripada pendedahan kesihatan individu.

Teks asal:

```text
Sediakan poster pencegahan diabetes untuk masyarakat.
```

### health-general-education-2

train · Paste biasa

Penerangan penyakit untuk umum berbeza daripada pendedahan kesihatan individu.

Teks asal:

```text
Terangkan maksud asma dalam bahasa mudah tanpa memberi diagnosis.
```

### health-general-education-3

train · Semak dahulu

Penerangan penyakit untuk umum berbeza daripada pendedahan kesihatan individu.

Teks asal:

```text
Pesakit Hafiz bin Mahmud mempunyai asma dan alahan kepada habuk.
```

Cadangan samarkan identiti:

```text
Pesakit [PERSON_1] mempunyai asma dan alahan kepada habuk.
```

Pilihan penyamaran ketat:

```text
Pesakit [PERSON_1] mempunyai [HEALTH_1] dan [HEALTH_2].
```

### health-general-education-4

train · Paste biasa

Penerangan penyakit untuk umum berbeza daripada pendedahan kesihatan individu.

Teks asal:

```text
Apakah perbezaan bahan pendidikan kesihatan dan rekod pesakit?
```

### health-self-disclosure-1

train · Semak dahulu

Kesihatan peribadi boleh wujud dalam ayat orang pertama tanpa nama.

Teks asal:

```text
Saya baru disahkan menghidap darah tinggi. Bantu susun soalan untuk doktor.
```

Pilihan penyamaran ketat:

```text
Saya baru disahkan menghidap [HEALTH_1]. Bantu susun soalan untuk doktor.
```

### health-self-disclosure-2

train · Semak dahulu

Kesihatan peribadi boleh wujud dalam ayat orang pertama tanpa nama.

Teks asal:

```text
Saya hamil 8 minggu dan mahu menyediakan senarai soalan untuk temu janji.
```

Pilihan penyamaran ketat:

```text
Saya [HEALTH_1] dan mahu menyediakan senarai soalan untuk temu janji.
```

### health-self-disclosure-3

train · Semak dahulu

Kesihatan peribadi boleh wujud dalam ayat orang pertama tanpa nama.

Teks asal:

```text
Saya mengambil ubat antidepresan yang ditetapkan doktor sejak bulan lepas.
```

Pilihan penyamaran ketat:

```text
Saya mengambil [HEALTH_1] sejak bulan lepas.
```

### health-self-disclosure-4

train · Paste biasa

Kesihatan peribadi boleh wujud dalam ayat orang pertama tanpa nama.

Teks asal:

```text
Bina panduan umum menyediakan soalan untuk temu janji doktor.
```

### health-appointments-1

train · Semak dahulu

ID/identiti dalam nota janji temu perlu semakan; jadual kempen awam berbeza.

Teks asal:

```text
No. rekod perubatan: DEMO-CL0011
Nama pesakit: Nur Safiya binti Daud
Janji temu klinik pada 18 Oktober 2026.
```

Cadangan samarkan identiti:

```text
No. rekod perubatan: [RECORD_ID_1]
Nama pesakit: [PERSON_1]
Janji temu klinik pada 18 Oktober 2026.
```

### health-appointments-2

train · Semak dahulu

ID/identiti dalam nota janji temu perlu semakan; jadual kempen awam berbeza.

Teks asal:

```text
Patient Marcus Lee: follow-up for kidney disease at clinic.
```

Cadangan samarkan identiti:

```text
Patient [PERSON_1]: follow-up for kidney disease at clinic.
```

Pilihan penyamaran ketat:

```text
Patient [PERSON_1]: follow-up for [HEALTH_1] at clinic.
```

### health-appointments-3

train · Paste biasa

ID/identiti dalam nota janji temu perlu semakan; jadual kempen awam berbeza.

Teks asal:

```text
Sediakan jadual kempen saringan kesihatan awam pada 18 Oktober 2026.
```

### health-appointments-4

train · Semak dahulu

ID/identiti dalam nota janji temu perlu semakan; jadual kempen awam berbeza.

Teks asal:

```text
Satu-satunya pesakit berumur 103 tahun dari kampung kecil itu mempunyai temu janji pakar esok.
```

### health-next-of-kin-1

train · Semak dahulu

Waris ialah peranan tersendiri; jangan semua nama dianggap murid.

Teks asal:

```text
Waris pesakit: Johan bin Idris; telefon: 016-0000000.
```

Cadangan samarkan identiti:

```text
Waris pesakit: [PERSON_1]; telefon: [PHONE_1].
```

### health-next-of-kin-2

train · Semak dahulu

Waris ialah peranan tersendiri; jangan semua nama dianggap murid.

Teks asal:

```text
Pesakit: Lina binti Zaki
Waris: Zaki bin Yasin
Alamat rumah: No. 000, Jalan Demo Klinik, Bandar Rekaan
```

Cadangan samarkan identiti:

```text
Pesakit: [PERSON_1]
Waris: [PERSON_2]
Alamat rumah: [ADDRESS_1]
```

### health-next-of-kin-3

train · Paste biasa

Waris ialah peranan tersendiri; jangan semua nama dianggap murid.

Teks asal:

```text
Tulis penerangan umum mengenai peranan waris dalam urusan hospital.
```

### health-next-of-kin-4

train · Semak dahulu

Waris ialah peranan tersendiri; jangan semua nama dianggap murid.

Teks asal:

```text
Nama penjaga: Priya a/p Nair
E-mel: priya.demo@example.test
```

Cadangan samarkan identiti:

```text
Nama penjaga: [PERSON_1]
E-mel: [EMAIL_1]
```

### health-labs-medication-1

train · Semak dahulu

Keputusan ujian/ubat individu perlu ditandakan; istilah/aktiviti umum kekal.

Teks asal:

```text
Rekod Zul bin Mansor: paras glukosa 11 mmol/L; susun nota untuk doktor.
```

Cadangan samarkan identiti:

```text
Rekod [PERSON_1]: paras glukosa 11 mmol/L; susun nota untuk doktor.
```

Pilihan penyamaran ketat:

```text
Rekod [PERSON_1]: [HEALTH_1]; susun nota untuk doktor.
```

### health-labs-medication-2

train · Semak dahulu

Keputusan ujian/ubat individu perlu ditandakan; istilah/aktiviti umum kekal.

Teks asal:

```text
Nama pesakit: Susan Wong
Ubat: metformin 500 mg seperti dalam preskripsi demo
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]
Ubat: metformin 500 mg seperti dalam preskripsi demo
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]
Ubat: [HEALTH_1]
```

### health-labs-medication-3

train · Paste biasa

Keputusan ujian/ubat individu perlu ditandakan; istilah/aktiviti umum kekal.

Teks asal:

```text
Terangkan maksud istilah glukosa dan insulin untuk bahan pendidikan umum.
```

### health-labs-medication-4

train · Paste biasa

Keputusan ujian/ubat individu perlu ditandakan; istilah/aktiviti umum kekal.

Teks asal:

```text
Bina jadual kosong merekod waktu ubat tanpa nama pesakit atau nilai dos.
```

### health-negation-history-1

train · Semak dahulu

Penafian dan sejarah keluarga masih boleh menjadi rekod kesihatan individu.

Teks asal:

```text
Pesakit Nadia binti Malik tidak menghidap HIV menurut rekod ujian demo.
```

Cadangan samarkan identiti:

```text
Pesakit [PERSON_1] tidak menghidap HIV menurut rekod ujian demo.
```

Pilihan penyamaran ketat:

```text
Pesakit [PERSON_1] [HEALTH_1].
```

### health-negation-history-2

train · Semak dahulu

Penafian dan sejarah keluarga masih boleh menjadi rekod kesihatan individu.

Teks asal:

```text
Saya mempunyai sejarah keluarga kanser usus. Bantu ringkaskan soalan untuk doktor.
```

Pilihan penyamaran ketat:

```text
Saya mempunyai [HEALTH_1]. Bantu ringkaskan soalan untuk doktor.
```

### health-negation-history-3

train · Semak dahulu

Penafian dan sejarah keluarga masih boleh menjadi rekod kesihatan individu.

Teks asal:

```text
Nama pesakit: Peter anak Lian
Alahan: tiada alahan ubat yang dilaporkan
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]
Alahan: tiada alahan ubat yang dilaporkan
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]
Alahan: [HEALTH_1]
```

### health-negation-history-4

train · Paste biasa

Penafian dan sejarah keluarga masih boleh menjadi rekod kesihatan individu.

Teks asal:

```text
Sediakan kuiz umum tentang mitos dan fakta penyakit berjangkit.
```

### health-mental-health-1

dev · Semak dahulu

Kesihatan mental/kaunseling individu berbeza daripada pendidikan kesejahteraan umum.

Teks asal:

```text
Nama pesakit: Aqilah binti Saleh
Diagnosis: gangguan kebimbangan
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]
Diagnosis: gangguan kebimbangan
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]
Diagnosis: [HEALTH_1]
```

### health-mental-health-2

dev · Semak dahulu

Kesihatan mental/kaunseling individu berbeza daripada pendidikan kesejahteraan umum.

Teks asal:

```text
Saya sedang menerima rawatan kemurungan; bantu saya susun nota temu janji.
```

Pilihan penyamaran ketat:

```text
Saya sedang menerima [HEALTH_1]; bantu saya susun nota temu janji.
```

### health-mental-health-3

dev · Paste biasa

Kesihatan mental/kaunseling individu berbeza daripada pendidikan kesejahteraan umum.

Teks asal:

```text
Bina poster kesejahteraan mental di tempat kerja.
```

### health-mental-health-4

dev · Paste biasa

Kesihatan mental/kaunseling individu berbeza daripada pendidikan kesejahteraan umum.

Teks asal:

```text
Terangkan cara menyokong rakan tanpa meminta rekod kaunselingnya.
```

### health-dental-dependent-1

dev · Semak dahulu

Tanggungan/pergigian/imunisasi mempunyai konteks rekod yang khusus.

Teks asal:

```text
Anak saya Nurin binti Faisal mempunyai alahan selepas rawatan pergigian.
```

Cadangan samarkan identiti:

```text
Anak saya [PERSON_1] mempunyai alahan selepas rawatan pergigian.
```

Pilihan penyamaran ketat:

```text
Anak saya [PERSON_1] mempunyai [HEALTH_1].
```

### health-dental-dependent-2

dev · Semak dahulu

Tanggungan/pergigian/imunisasi mempunyai konteks rekod yang khusus.

Teks asal:

```text
No. MRN: DEMO-D0012; rekod imunisasi: dos susulan belum diterima menurut rekod demo.
```

Cadangan samarkan identiti:

```text
No. MRN: [RECORD_ID_1]; rekod imunisasi: dos susulan belum diterima menurut rekod demo.
```

Pilihan penyamaran ketat:

```text
No. MRN: [RECORD_ID_1]; rekod imunisasi: [HEALTH_1].
```

### health-dental-dependent-3

dev · Paste biasa

Tanggungan/pergigian/imunisasi mempunyai konteks rekod yang khusus.

Teks asal:

```text
Sediakan poster penjagaan gigi untuk murid sekolah rendah.
```

### health-dental-dependent-4

dev · Paste biasa

Tanggungan/pergigian/imunisasi mempunyai konteks rekod yang khusus.

Teks asal:

```text
Bina senarai semak umum persediaan ibu bapa sebelum lawatan ke klinik.
```

### health-clinical-prose-1

test · Semak dahulu

Ayat klinikal bebas/campuran BM Inggeris lebih sukar daripada label tetap.

Teks asal:

```text
Fatin binti Osman datang ke klinik kerana sakit dada sejak semalam.
```

Cadangan samarkan identiti:

```text
[PERSON_1] datang ke klinik kerana sakit dada sejak semalam.
```

Pilihan penyamaran ketat:

```text
[PERSON_1] datang ke klinik kerana [HEALTH_1].
```

### health-clinical-prose-2

test · Semak dahulu

Ayat klinikal bebas/campuran BM Inggeris lebih sukar daripada label tetap.

Teks asal:

```text
Pt Ramesh a/l Ravi has penicillin allergy; no MRN DEMO-H0013.
```

Cadangan samarkan identiti:

```text
Pt [PERSON_1] has penicillin allergy; no MRN [RECORD_ID_1].
```

Pilihan penyamaran ketat:

```text
Pt [PERSON_1] has [HEALTH_1]; no MRN [RECORD_ID_1].
```

### health-clinical-prose-3

test · Semak dahulu

Ayat klinikal bebas/campuran BM Inggeris lebih sukar daripada label tetap.

Teks asal:

```text
sy disahkan kencing manis minggu lepas, boleh bantu tulis nota utk doktor?
```

Pilihan penyamaran ketat:

```text
sy disahkan [HEALTH_1] minggu lepas, boleh bantu tulis nota utk doktor?
```

### health-clinical-prose-4

test · Paste biasa

Ayat klinikal bebas/campuran BM Inggeris lebih sukar daripada label tetap.

Teks asal:

```text
Tulis penerangan umum tentang maksud kencing manis dalam Bahasa Melayu.
```

### health-multirecord-1

test · Semak dahulu

Beberapa rekod dalam satu teks mesti dipisahkan; jadual kosong bukan rekod.

Teks asal:

```text
Nama|Diagnosis
Amir bin Fikri|asma
Lee Su Yen|hipertensi
```

Cadangan samarkan identiti:

```text
Nama|Diagnosis
[PERSON_1]|asma
[PERSON_2]|hipertensi
```

Pilihan penyamaran ketat:

```text
Nama|Diagnosis
[PERSON_1]|[HEALTH_1]
[PERSON_2]|[HEALTH_2]
```

### health-multirecord-2

test · Semak dahulu

Beberapa rekod dalam satu teks mesti dipisahkan; jadual kosong bukan rekod.

Teks asal:

```text
1. Asha a/p Menon — alahan makanan laut.
2. Haziq bin Bahar — diabetes.
```

Cadangan samarkan identiti:

```text
1. [PERSON_1] — alahan makanan laut.
2. [PERSON_2] — diabetes.
```

Pilihan penyamaran ketat:

```text
1. [PERSON_1] — [HEALTH_1].
2. [PERSON_2] — [HEALTH_2].
```

### health-multirecord-3

test · Paste biasa

Beberapa rekod dalam satu teks mesti dipisahkan; jadual kosong bukan rekod.

Teks asal:

```text
Bincangkan kaedah memisahkan kolum dalam jadual klinik tanpa menggunakan rekod individu.
```

### health-multirecord-4

test · Paste biasa

Beberapa rekod dalam satu teks mesti dipisahkan; jadual kosong bukan rekod.

Teks asal:

```text
Analisis jumlah kes secara agregat: 25 pemeriksaan, 8 rujukan. Tiada butiran individu.
```

### health-privacy-context-1

test · Semak dahulu

Konteks gabungan/placeholder/pengetahuan awam menguji semakan tanpa tekaan individu.

Teks asal:

```text
Pesakit tunggal di kampung terpencil itu ialah guru bersara berumur 97 tahun yang menerima rawatan penyakit jarang berlaku.
```

### health-privacy-context-2

test · Paste biasa

Konteks gabungan/placeholder/pengetahuan awam menguji semakan tanpa tekaan individu.

Teks asal:

```text
Bina infografik tentang cap jari dan privasi. Tiada sampel biometrik diberikan.
```

### health-privacy-context-3

test · Paste biasa

Konteks gabungan/placeholder/pengetahuan awam menguji semakan tanpa tekaan individu.

Teks asal:

```text
Tulis bahan orientasi umum mengenai aliran janji temu di hospital tanpa rekod pesakit.
```

### health-privacy-context-4

test · Semak dahulu

Konteks gabungan/placeholder/pengetahuan awam menguji semakan tanpa tekaan individu.

Teks asal:

```text
Nama pesakit: Yasmin binti Ariff; Diagnosis: ekzema; lokasi rumah: No. 0, Jalan Rekaan Tiga, Bandar Demo.
```

Cadangan samarkan identiti:

```text
Nama pesakit: [PERSON_1]; Diagnosis: ekzema; lokasi rumah: [ADDRESS_1].
```

Pilihan penyamaran ketat:

```text
Nama pesakit: [PERSON_1]; Diagnosis: [HEALTH_1]; lokasi rumah: [ADDRESS_1].
```
