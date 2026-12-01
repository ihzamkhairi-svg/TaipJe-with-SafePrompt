# Protokol anotasi draf v0.1

## Dua keputusan yang berbeza

**Entiti**: apakah teks itu? **Tindakan**: dalam konteks ini, patut disamarkan (`mask`), diperiksa (`review`) atau dikekalkan sebagai umum (`retain`)? Seorang tokoh sejarah tetap `PERSON` untuk NER tetapi boleh `retain` dalam soalan sejarah. `1 Ibnu Sina` ialah `CLASS`, bukannya nama murid. Data kesihatan dalam rekod pesakit berbeza daripada tajuk poster kesihatan.

Ini polisi produk yang dicadangkan untuk diuji, bukan senarai kewajipan undang-undang. Sumber dan batas undang-undang berada dalam `references/`.

| Label | Maksud | Tindakan lazim dalam rekod individu |
|---|---|---|
| PERSON | Nama/panggilan individu; role hanya jika teks menyatakannya | Mask; kekalkan tokoh/karakter awam dalam konteks pembelajaran |
| MY_ID | Nombor MyKad/MyKid/KP yang diberi atau pola yang menyerupainya | Mask walaupun tarikh dalaman tidak sah; pengesanan bukan pengesahan JPN |
| PHONE, EMAIL, ADDRESS | Maklumat hubungan/alamat individu | Mask; label kosong/placeholder bukan maklumat sebenar |
| SECRET | Kata laluan, OTP/TAC/PIN, token atau private key | Mask nilai, kekalkan nama medan; perkataan 'OTP' sahaja bukan rahsia |
| RECORD_ID | ID murid, pesakit, pasport atau rujukan rekod peribadi | Mask apabila ada pautan konteks; bukan semua nombor rujukan umum |
| FINANCIAL | Akaun/kad, pendapatan atau butiran kewangan individu | Mask akaun/kad; review pendapatan/baki; bajet program/harga umum kekal |
| HEALTH | Keadaan, diagnosis, rawatan/ubat, alahan, keputusan klinikal individu | Review atribut; pendidikan kesihatan umum kekal |
| EDUCATION | Markah/TP, disiplin, intervensi atau kehadiran individu | Review atribut; bilangan soalan/tahap kelas tidak automatik sensitif |
| FAMILY | Keadaan keluarga/penjagaan individu | Review atribut; perbincangan konsep kekal |
| CLASS, SCHOOL, DATE, ORG, LOCATION | Konteks dan kemungkinan pengecam tidak langsung | Kekalkan secara lalai; gabungan yang mudah mengenal pasti individu memerlukan review |

Tidak infer kaum, agama, jantina, status kewarganegaraan, diagnosis atau hubungan keluarga daripada nama. Data agama/biometrik, lokasi tepat, kenderaan dan lain-lain belum diliputi sepenuhnya oleh seed ini; jangan dakwa liputan menyeluruh.

## Keputusan paparan

- `allow`: tiada rekod/pengecam yang memerlukan campur tangan dalam contoh itu; paste biasa.
- `review`: terdapat mask target atau konteks tidak langsung/ambigu yang wajar disemak. Untuk konteks ambigu tanpa rentang pasti, senarai mask kosong adalah sah; jangan cipta identiti.
- Dataset ini hanya menggambarkan paste dengan SafePrompt aktif. `/pintasan`, SafePrompt OFF, imej, OCR dan lampiran berada di luar ukuran.
- `expected_mask` ialah cadangan mekanikal berdasarkan spans, bukan bukti teks sudah anonim atau selamat dihantar.
- `expected_mask` menyamarkan pengecam langsung/rahsia sahaja; `expected_strict_mask` turut menyamarkan atribut bertanda `review`. Kedua-duanya cadangan library. Extension semasa menyamarkan semua findings yang dikesan dan belum mempunyai pilihan profil ini.
- `review` pada entiti bukan `retain`: atribut itu masih peribadi dan boleh memerlukan minimization. Pengguna mesti memilih kandungan yang wajar dikekalkan; alias nama sahaja tidak menyelesaikan risiko gabungan.

## Batas rentang

Offsets ialah indeks UTF-16 JavaScript, `start` termasuk dan `end` tidak termasuk. `text.slice(start,end)` mesti sama dengan `entity.text`. Tanda baca/label di luar nilai dikekalkan; titik singkatan dalam nama boleh termasuk. Gelaran seperti Cikgu/Puan berada di luar PERSON; komponen bin/binti/a/l/a/p/anak berada di dalam. Dua entiti tidak bertindih. E-mel termasuk keseluruhan alamat, bukan nama di dalamnya sebagai PERSON kedua. Private key merangkumi header, kandungan dan footer.

Nama berulang yang sama, jenis sama, mendapat alias sama dalam satu contoh. Nama penuh dan nama panggilan tidak dianggap orang sama secara automatik: resolusi rujukan memerlukan bukti tambahan. Semua PERSON menggunakan alias neutral `[PERSON_n]` dalam library, dengan role berasingan; UI semasa mungkin menggunakan `[MURID_n]` untuk semua nama dan ini dilaporkan sebagai had reka bentuk.

## Asal usul, split dan semakan

- Contoh dikarang secara sintetik untuk tugasan ini. Nama/nombor tidak diambil daripada rekod sebenar; persamaan kebetulan masih mungkin. Alamat e-mel menggunakan example.test.
- Contoh regresi daripada perbualan diletakkan berasingan dan tidak diulang dalam train/dev/test.
- `family` mengumpulkan gaya/senario berkaitan; semua variasi dan pasangan positif/negatif dalam family mesti split sama. Ini mengurangkan kebocoran template, bukan membuktikan bebas daripada persamaan semantik.
- Status semua contoh: `synthetic_draft`, `human_reviewed: false`. Label ialah cadangan, bukan keputusan pakar/perundangan. Contoh review tanpa entiti perlu adjudikasi manusia sebelum latihan.
- Semak pendidik/penutur BM untuk pendidikan/harian, dan orang berkelayakan mengendalikan rekod klinikal untuk kesihatan. Gunakan dua pembaca untuk kes ambigu; simpan perbezaan dan keputusan, bukan paksa persetujuan.
- Jangan menggunakan markah model untuk mengubah gold supaya nampak lulus. Revisi label mestilah kerana kesilapan anotasi/polisi yang didokumentasi.
- Fail JSONL boleh menjadi bahan anotasi/fine-tuning, tetapi tidak melatih model dengan sendirinya. Token alignment/BIO, polisi context dan latihan weights memerlukan pipeline berasingan.

## Ukuran

Lapor exact boundary + label precision/recall/F1 untuk privacy targets (`mask` + atribut `review`); missed spans dan false spans; pecahan domain/jenis; false interruption pada contoh allow; missed review pada contoh review. Bezakan rules sahaja daripada gabungan rules+model. Lapor denominator, bukan peratus sahaja. Model semasa hanya memanfaatkan PER; markah gabungan bukan skor NER tulen. Ukur PERSON NER berasingan termasuk nama awam yang dikekalkan. Bilangan atribut yang dimask runtime sedangkan profil identiti mahu review dilaporkan sebagai perbezaan polisi, bukan automatik salah jenis entiti.

Label pertindihan longgar boleh membantu diagnosis tetapi tidak menggantikan exact-match: nama yang hanya ditutup separuh masih boleh bocor. Sasaran keluaran training tidak boleh dicampur dengan expected UI tanpa polisi konteks.
