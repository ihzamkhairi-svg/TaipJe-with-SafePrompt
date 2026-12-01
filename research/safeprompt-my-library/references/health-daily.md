# Rujukan konteks kesihatan dan kehidupan harian Malaysia

Tarikh semakan: 11 Oktober 2026. Skop: reka bentuk library sintetik untuk pengesanan dan penyamaran teks SafePrompt. Ini ialah nota penyelidikan produk, bukan penentuan pematuhan undang-undang atau nasihat perubatan. Tiada rekod pesakit atau data peribadi sebenar dikumpulkan. Tiada model dilatih atau extension diubah melalui nota ini.

## Kesimpulan untuk library

Library perlu membezakan **entiti**, **hubungan dengan individu**, dan **tindakan produk**. Perkataan penyakit, nama kelas, jumlah wang atau nombor semata-mata tidak mencukupi untuk menentukan tindakan. Data kesihatan tentang seseorang boleh wujud tanpa nama, contohnya ayat orang pertama. Sebaliknya, bahan pendidikan kesihatan umum bukan rekod peribadi hanya kerana mengandungi istilah penyakit. Ini merupakan cadangan anotasi produk; sumber di bawah membekalkan konteks, bukan algoritma automatik.

Cadangan asas: tanda pengecam langsung untuk cadangan penyamaran; tanda rekod kesihatan/atribut peribadi sebagai konteks yang perlu disemak; kekalkan teks umum; asingkan kes kabur untuk adjudikasi manusia. Penyamaran nama tidak menjamin seseorang tidak boleh dikenal pasti daripada gabungan butiran lain.

## Matriks sumber primer

Semua pautan disemak pada tarikh di atas. Tarikh muat naik URL tidak dianggap sebagai tarikh dokumen. Sumber ialah rujukan istilah, skop dan prinsip sahaja; lesen latihan semula bagi teks asal belum disahkan.

| ID | Sumber rasmi dan versi | Fakta yang disahkan | Implikasi library / batasan |
|---|---|---|---|
| HD01 | [JPDP — Akta 709, cetakan semula 2022, dwibahasa](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/07/UNDANG-UNDANG-MALAYSIA_AKTA_PERLINDUNGAN_DATA_PERIBADI_2010_709_MALAY_AND-ENG_V2022.pdf), ss.2–4,6; PDF pp.107–109,113 | Akta mengawal pemprosesan berkaitan transaksi komersial; s.3(1) mengecualikan Kerajaan Persekutuan dan Kerajaan Negeri. Takrif data sensitif merangkumi kesihatan fizikal/mental, pendapat politik, kepercayaan agama/seumpamanya dan pelakuan/tuduhan kesalahan. Takrif data peribadi merangkumi pengenalpastian langsung/tidak langsung. | Jangan nyatakan semua sekolah/hospital kerajaan tertakluk Akta709 dengan cara sama. Jangan anggap semua data kewangan/pendidikan ialah kategori statutori data sensitif. Produk boleh melindungi kategori lebih luas. Cetakan2022 perlu dibaca bersama pindaan2024. |
| HD02 | [JPDP — Akta A1727, Pindaan2024](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/11/Act-A1727.pdf), s.3; PDF p.4 | Pindaan menambah data biometrik dalam takrif data peribadi sensitif serta mentakrifkan data biometrik hasil pemprosesan teknikal ciri fizikal, fisiologi atau tingkah laku. | Tambah konteks rekod biometrik. Kehadiran perkataan `cap jari` sahaja tidak membuktikan ada templat biometrik sebenar; teks SafePrompt tidak memeriksa gambar/cap jari. Jangan gunakan FAQ lama sebagai senarai statutori lengkap. |
| HD03 | [Warta P.U.(B)522 — tarikh kuat kuasa](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/12/PENETAPAN-TARIKH-PERMULAAN-KUAT-KUASA.pdf),24Disember2024; PDF pp.2–3 | Peruntukan A1727 berkuat kuasa berperingkat 1Januari,1April dan1Jun2025. Seksyen3 termasuk kumpulan1April2025. | Pindaan biometrik bukan sekadar cadangan pada tarikh semakan ini. Rujukan lama perlu disemak terhadap instrumen baharu. |
| HD04 | [KKM — Surat Pekeliling KPK Bil.5/2023](https://www.moh.gov.my/penerbitan-dan-laporan/pekeliling/senarai-pekeliling/surat-pekeliling-kpk-bil-5-2023-garis-panduan-pengendalian-dan-pengurusan-rekod-perubatan-pesakit-di-fasiliti-kkm),14Februari2023; halaman dikemas kini13Februari2026 | Halaman rasmi mengesahkan garis panduan pengendalian/pengurusan rekod perubatan di fasiliti KKM. | Ini rujukan utama untuk semakan domain KKM seterusnya. Pautan muat turun PDF gagal diekstrak dalam sesi ini; **tiada klausa khusus PDF ini didakwa telah dibaca**. Prinsip kerahsiaan terperinci disokong HD05, bukan direka daripada tajuk HD04. |
| HD05 | [Malaysian Medical Council — Confidentiality Guidelines](https://mmc.gov.my/wp-content/uploads/2019/11/Confidentiality-guidelines.pdf), diterima11Oktober2011; perenggan4,7,65(c), PDF pp.1–2,13–14. Masih disenaraikan pada [indeks MMC](https://mmc.gov.my/laws-regulations/) | Panduan menyokong penggunaan maklumat tanpa nama/berkod apabila sesuai dan pendedahan minimum. Kerahsiaan perlu dipelihara merentas teknologi komunikasi. Gabungan penyakit, umur, pekerjaan, kawasan tempat tinggal, sejarah perubatan dan keluarga boleh mengenal pasti pesakit. | Uji risiko gabungan walaupun nama telah diganti. Alias `[PESAKIT_1]` ialah pseudonim produk, bukan bukti anonimisasi. Panduan profesional untuk pengamal perubatan, bukan peraturan regex atau kelulusan menghantar ke AI. |
| HD06 | [JPDP/APHM — Code of Practice for Private Hospitals](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/08/COP_-CODE-OF-PRACTICE-FOR-PRIVATE-HOSPITALS-APHM.pdf), ss.1.3,2.3,4.2.4,5.2, PDF pp.3,7–8,20 | Skopnya hospital swasta berlesen; meliputi pesakit, pekerja, pengamal, waris/penjaga dan pihak lain. Contoh medan termasuk nama, alamat, NRIC/pasport, tarikh lahir, telefon/e-mel, waris, sejarah perubatan. Rekod merangkumi maklumat identiti dan pertimbangan klinikal. | Peranan `patient`, `guardian`, `practitioner`, `staff` perlu berasingan; jangan semua PERSON dijadikan MURID. Tarikh kelulusan dokumen tidak dapat dipastikan daripada muka hadapan; istilah lama `data user` dan takrif sensitif perlu dibaca bersama A1727. |
| HD07 | [MySejahtera — Polisi Privasi BM](https://helpdesk.mysejahtera.malaysia.gov.my/ms/support/solutions/articles/51000383932-polisi-privasi), halaman polisi semasa; pasangan EN bertarikh13Julai2024 | Matriks modul menyenaraikan identiti/tanggungan, waris, janji temu, vaksinasi, saringan, keputusan ujian, kehamilan, gejala, paras gula, rekod pergigian dan maklumat pendermaan. | Jadikan liputan contoh sintetik: janji temu+identiti, saringan+hasil, ubat+pesakit, butiran waris. Bukan bukti semua modul masih mempunyai penggunaan sama; jangan salin rekod aplikasi atau mendakwa dasar MySejahtera ialah dasar TaipJe. |
| HD08 | [JPN — MyKid](https://www.jpn.gov.my/en/information/mykid/), halaman semasa | MyKid ialah dokumen pengenalan kanak-kanak bawah12tahun; nombor pengenalan digunakan sepanjang hayat, termasuk urusan persekolahan dan kesihatan. | Kesan label `MyKid`, `MyKad`, `No. KP`, `kad pengenalan` sebagai konteks pengecam. Jangan bergantung kepada umur yang disimpulkan daripada nombor. Halaman ini bukan spesifikasi lengkap format nombor; regex12digit kekal heuristik yang perlu ujian negatif. |
| HD09 | [Bank Negara Malaysia — amaran permintaan maklumat perbankan](https://www.bnm.gov.my/-/beware-of-fraudulent-telephone-calls-e-mails-or-sms-requesting-personal-banking-information),10Januari2011 | BNM mengingatkan orang ramai supaya tidak mendedahkan PIN dan kata laluan perbankan kepada pihak ketiga. | `PIN`, kata laluan dan butiran log masuk perlu kategori SECRET; bezakan nilai rahsia daripada ayat nasihat umum. Amaran lama ini menyokong prinsip sahaja; jangan ambil nombor hubungan lama sebagai maklumat bantuan terkini. |
| HD10 | [PDRM — FAQ keselamatan perbankan](https://rmp2u.rmp.gov.my/faq?lang=en), soalan26; tarikh penerbitan tidak dipaparkan | FAQ menyenaraikan OTP,TAC,PIN dan kata laluan sebagai kelayakan keselamatan yang perlu dirahsiakan. | Positif: nilai OTP/TAC sebenar dalam teks. Negatif: `Jangan kongsi OTP` tanpa nilai. Nilai6digit juga boleh jadi nombor pesanan, maka petunjuk konteks perlu diuji. |
| HD11 | [KKM — Pendidikan Kesihatan untuk Pesakit Diabetes di Klinik Kesihatan](https://www.moh.gov.my/images/04-penerbitan/rujukan/penyakit-berjangkit/diabetes/Diabetes_education_Flipchart_2010.pdf), bahan2010; PDF pp.1–3 | Bahan pendidikan awam menggunakan istilah diabetes, glukosa, insulin dan pemakanan sebagai pengetahuan umum. | Menyokong perbezaan bahasa pendidikan dengan rekod individu. Gunakan istilah umum untuk contoh negatif; **jangan** guna bahan2010 untuk nasihat klinikal semasa, dos atau ambang diagnosis. |

## Skema anotasi yang dicadangkan

Skema ini ialah reka bentuk produk, bukan petikan atau arahan kerajaan. Label entiti boleh dicatat walaupun tindakan akhirnya `allow` untuk konteks awam yang jelas. Nilai `review` bermaksud konteks tidak cukup jelas; ia tidak boleh diam-diam dimasukkan sebagai contoh negatif.

| Lapisan | Contoh label | Peraturan anotasi |
|---|---|---|
| Pengecam langsung | PERSON, MY_ID, PASSPORT, PHONE, EMAIL, ADDRESS, RECORD_ID, ACCOUNT_ID | Tandakan rentang nilai tepat; asingkan label medan dan tanda baca. Simpan peranan jika dinyatakan, jangan inferens etnik/agama daripada nama. |
| Rahsia keselamatan | PASSWORD, OTP, PIN, API_TOKEN, PRIVATE_KEY | Bezakan perkataan yang menamakan rahsia daripada nilai rahsia. Contoh mestilah rekaan/tidak boleh digunakan; jangan uji kelayakan ke pelayan sebenar. |
| Konteks kesihatan | HEALTH_CONTEXT, APPOINTMENT_CONTEXT, MEDICATION_CONTEXT, LAB_CONTEXT, DISABILITY_CONTEXT | Pautkan kepada subjek melalui ayat, baris atau rekod. Catat `self`, `dependent`, `patient`, `generic`, `unknown`. Jangan membuat diagnosis daripada simptom. |
| Konteks harian | FINANCIAL_CONTEXT, HOUSEHOLD_CONTEXT, EMPLOYMENT_CONTEXT, RELIGION_CONTEXT, ALLEGED_OFFENCE_CONTEXT | Atribut yang ditulis secara nyata sahaja. Pendapatan peribadi dan jumlah bajet program perlu contoh berlawanan. Tuduhan tidak boleh diubah menjadi fakta bersalah. |
| Risiko gabungan | QUASI_IDENTIFIER_LINK | Lokasi kecil, umur tepat, tarikh janji temu, kelas, pekerjaan unik dan hubungan keluarga mungkin mengenal pasti secara gabungan. Tanda hubungan dan beri sebab; jangan semua tarikh/lokasi dimask automatik. |
| Tindakan sasaran | allow, mask, warn, review | `mask` ialah cadangan penyamaran untuk semakan pengguna; `warn` boleh wujud tanpa rentang yang patut dimask; `allow` bermaksud tiada risiko mengikut polisi dataset, bukan jaminan keselamatan sebenar. |

Nama/sebahagian nama yang sama hendaklah mempunyai `subject_id` konsisten dalam satu contoh; jangan menyamakan dua orang berlainan yang mempunyai nama sama. Alias UI boleh bergantung peranan yang dinyatakan: `[MURID_1]`, `[PESAKIT_1]`, `[PENJAGA_1]`, atau `[INDIVIDU_1]`. Perkaitan merentas ayat belum tentu dapat dibuat oleh model NER kecil, maka anotasi hubungan dan penilaian perlu berasingan daripada skor NER.

## Pasangan contoh sintetik untuk menguji konteks

Semua contoh di bawah dicipta untuk menerangkan polisi anotasi, bukan rekod sebenar. Nama rekaan masih boleh kebetulan sama dengan orang sebenar. Token kurungan di sini ialah penanda untuk generator library, bukan data emas siap latihan.

| Contoh | Sasaran | Sebab |
|---|---|---|
| `Sediakan poster pencegahan diabetes untuk orang awam.` | allow | Pendidikan umum, tiada individu atau rekod. |
| `Nama pesakit: Hana Binti Meranti. Diagnosis: diabetes.` | mask nama + warn rekod kesihatan | Ada subjek dan atribut kesihatan; masking sahaja tidak menjamin anonim. |
| `Saya disahkan menghidap diabetes minggu lepas.` | warn | Kesihatan orang pertama walaupun tiada nama. Jangan label negative hanya kerana PERSON kosong. |
| `Pesakit Hana Binti Meranti tidak menghidap HIV.` | mask nama + warn | Penafian penyakit masih maklumat kesihatan seseorang. |
| `Apakah maksud nombor rekod perubatan?` | allow | Menyebut konsep tanpa nombor atau rekod. |
| `No. MRN: REKA-0042; janji temu klinik pakar pada 17 Oktober.` | mask record_id + warn | ID rekod dan butiran lawatan berkait. Prefix ini rekaan untuk ujian sahaja. |
| `Buat borang kosong: Nama pesakit, No. KP, Diagnosis.` | allow | Tajuk medan bukan nilai. |
| `Waris pesakit, Amir Anak Rimba, boleh dihubungi melalui [TELEFON_REKAAN].` | mask nilai nama/telefon | Individu ialah waris, bukan murid/pesakit secara automatik. |
| `Bajet program komuniti RM500.` | allow | Jumlah program bukan kewangan individu. |
| `Pendapatan bulanan Hana Binti Meranti ialah RM500.` | mask nama + warn kewangan | Hubungan jumlah dengan individu. Ini label risiko produk. |
| `Jangan kongsi OTP atau TAC dengan orang lain.` | allow | Nasihat tanpa nilai rahsia. |
| `Kod OTP saya: [OTP_REKAAN].` | mask nilai rahsia | Konteks pengesahan akaun nyata. |
| `Rujukan pesanan: [ENAM_DIGIT_REKAAN].` | review/allow mengikut polisi rekod | Jangan semua enam digit dianggap OTP. |
| `Bina panduan menulis alamat rumah.` | allow | Tiada alamat sebenar. |
| `Hantar barang ke rumah saya: [ALAMAT_REKAAN].` | mask alamat | Penghantaran/pemilikan mengaitkan alamat dengan individu. |
| `Tulis penerangan tentang cap jari.` | allow | Pengetahuan umum, tiada data biometrik yang dibekalkan. |

Tambahkan variasi `klinik/KK/PKD/hospital/wad`, `janji temu/temujanji/appointment`, `rekod/no. fail/MRN`, `kencing manis/diabetes`, `darah tinggi/hipertensi`, `semput/asma`, `ubat/medication`, `waris/penjaga/anak/ibu/ayah`. Singkatan yang mempunyai pelbagai makna perlu label `unknown` apabila konteks tidak cukup, bukannya pengembangan automatik.

Format penting: salinan WhatsApp berbaris, jadual Excel bertab, pemisah titik bertindih, senarai berbilang individu, nama ditulis huruf besar/kecil, ejaan ringkas `sy`, campuran BM/Inggeris, nota temu janji, surat cuti sakit rekaan, nombor terputus baris, dan petikan yang sudah disamarkan. Wujudkan pasangan minimum yang berbeza satu petunjuk konteks supaya model dinilai pada kefahaman konteks, bukan hafalan frasa.

## Batasan dan keputusan yang perlu dikunci sebelum latihan

1. **Kesihatan sendiri tanpa nama:** cadangan `warn`, tetapi sama ada memunculkan dialog atau amaran ringan ialah keputusan UX berasingan. Jangan ubah runtime secara senyap ketika menambah dataset.
2. **Atribut klinikal:** cadangan awal mengekalkan kandungan yang diperlukan untuk tujuan prompt sambil menyamarkan pengecam dan meminta semakan. Pembuangan diagnosis menyeluruh boleh merosakkan tujuan pengguna; keputusan tersebut perlu pengguna atau polisi organisasi, bukan NER sahaja.
3. **Dokumen awam:** label `public` memerlukan bukti konteks dalam contoh, bukan andaian bahawa semua nama doktor atau alamat hospital ialah data bebas risiko. Maklumat pengamal dikaitkan pesakit boleh mendedahkan rawatan.
4. **Nombor rekaan:** nombor yang kelihatan sah boleh bertembung dengan nombor sebenar. Jangan mendakwa ia dijamin tidak diperuntukkan. Gunakan penanda rekaan, domain contoh dan kategori format tidak sah apabila sesuai; jangan hantar ke servis pengesahan.
5. **Lesen:** status `reference_only` bagi sumber rasmi di atas. Ketersediaan awam tidak membuktikan kebenaran menyalin keseluruhan dokumen atau melatih model dengannya. Contoh library hendaklah ayat baharu dengan metadata `synthetic`, penciptaan, sumber konsep, label draf dan semakan manusia.
6. **Kesahan klinikal:** doktor/pegawai kesihatan yang memahami konteks Malaysia patut menyemak label domain, tanpa membawa rekod sebenar. Data ini melatih pengesanan pendedahan, bukan diagnosis/rawatan.
7. **Batas pengesanan:** set teks tidak membuktikan pengesanan dokumen, gambar, biometrik sebenar atau lampiran. Ia juga tidak menguji pihak AI, persetujuan, asas undang-undang atau kebocoran di luar extension.
8. **Metrik:** ukur ketepatan rentang dan jenis entiti, kadar terlepas pengecam, kadar popup pada teks umum, prestasi mengikut domain/format, dan pendedahan yang tinggal selepas masking. Jangan laporkan satu skor keseluruhan sebagai bukti selamat untuk semua rakyat Malaysia.

## Semakan lanjut yang masih terbuka

- Baca penuh PDF KKM2023 apabila muat turun boleh diekstrak; jangan menggantikan pemeriksaan itu dengan metadata halaman.
- Dapatkan pengesahan versi/pendaftaran kod hospital swasta sebelum membuat penentuan pematuhan khusus; nota ini hanya menggunakannya untuk skop dan medan konsep.
- Polisi tindakan bagi alamat/tempat awam, rekod kesihatan orang pertama dan pengecam separa perlu dipersetujui, didokumentasikan dan diuji secara berasingan.
- Library sintetik perlu adjudikasi sekurang-kurangnya dua penyemak untuk kes kabur. Model kecil mungkin perlu aturan konteks tambahan; menambah fail contoh tidak mengubah berat model secara automatik.
