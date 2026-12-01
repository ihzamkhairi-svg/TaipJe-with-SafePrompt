# Kajian SafePrompt untuk konteks Malaysia

Tarikh: 12 Oktober 2026. Kajian ini menggunakan sumber primer rasmi dan fail extension sebenar 0.1.21. Sumber diringkaskan untuk konsep; bukan korpus yang disalin. Semua hasil dataset ialah draf sintetik.

## Dapatan yang mengubah reka bentuk library

**Pendidikan mempunyai rekod yang saling berkait.** Panduan PBS KPM menerangkan rekod perkembangan/penguasaan dan pelaporan PBD; RPI menghubungkan identiti dengan diagnosis/sokongan; konteks KWAPM melibatkan murid, penjaga dan keadaan isi rumah. Oleh itu pengecaman nama sahaja tidak cukup. Label dan konteks individu perlu berasingan daripada arahan umum membuat kuiz/rubrik. [Panduan PBS KPM 2025](https://www.moe.gov.my/storage/files/shares/pekeliling_dan_garis_panduan/Panduan%20Pengurusan%20PBS%20Edisi%201%20Tahun%202025.pdf). Bukti terperinci RPI/KWAPM, halaman dan batas penggunaan berada dalam [nota pendidikan](references/education.md).

**Kesihatan peribadi tidak memerlukan nama untuk menjadi pendedahan peribadi.** Cadangan produk: ayat orang pertama tentang diagnosis/rawatan ditanda review; poster penyakit umum boleh allow. Kerahsiaan pesakit juga melibatkan kemungkinan pengenalpastian daripada gabungan keadaan, umur, pekerjaan dan kawasan. Alias nama sahaja bukan jaminan anonimisasi. Ini inferens reka bentuk daripada prinsip kerahsiaan, bukan algoritma yang diwajibkan MMC. [MMC Confidentiality Guidelines, perenggan 4 dan 65(c)](https://mmc.gov.my/wp-content/uploads/2019/11/Confidentiality-guidelines.pdf).

**Kategori risiko produk lebih luas daripada takrif undang-undang.** Dataset tidak menyamakan setiap markah atau pendapatan dengan kategori statutori data peribadi sensitif. Akta 709 mempunyai skop dan pengecualian; pindaan 2024 menambah biometrik. Rujukan semasa dan batas kerajaan/komersial dinyatakan dalam [nota kesihatan/harian](references/health-daily.md). [Akta A1727](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/11/Act-A1727.pdf), [Akta 709 cetakan 2022](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2024/07/UNDANG-UNDANG-MALAYSIA_AKTA_PERLINDUNGAN_DATA_PERIBADI_2010_709_MALAY_AND-ENG_V2022.pdf).

**Model kecil sekarang mempunyai batas bahasa dan penilaian.** Penerbit model menyatakan ia NER Indonesia dan kebanyakan data latihan sintetik. Skor card mengukur persetujuan dengan teacher pada data sejenis; ia bukan ketepatan bebas Bahasa Melayu atau privasi Malaysia. Pemeriksaan kod mengesahkan TaipJe hanya mengambil PER; kategori lain bergantung pada rules. [Card penerbit](https://huggingface.co/0xcynyx/ner-pii-indonesian-mini), [bukti lokal dan lesen](references/model-license.md).

**Lesen yang dinyatakan pada model tidak menyelesaikan semua hak korpus.** Mini dan base menyatakan MIT; dokumentasi teacher dan sumber setiap baris latihan belum lengkap. Untuk eksperimen seterusnya, bandingkan checkpoint mini dengan fine-tune base berlesen yang dinyatakan menggunakan library asli kita. Jangan menganggap MIT model memberikan hak menyalin semua data atau skrip upstream. [Base model](https://huggingface.co/indobenchmark/indobert-lite-base-p1), [teacher](https://huggingface.co/0xcynyx/ner-roberta-large-bahasa-indonesia-finetuned).

## Pendekatan paling praktikal

Gunakan gabungan **rules untuk format tepat + model nama + polisi konteks**. Ini sepadan dengan batas card model dan keputusan baseline lokal. Model generatif besar belum diperlukan untuk menangani label KP, OTP, MRN dan kelas. Pilihan ini juga menjaga saiz inference; fail model bundled semasa sekitar 11.51 MB. Bajet penuh maksimum 90 MB mesti diuji selepas export/kuantisasi, bukan disimpulkan daripada parameter sahaja.

Mengecam PERSON dan memutuskan masking ialah dua tugas. `Ibnu Sina` dalam soalan sejarah ialah PERSON tetapi bukan sasaran penyamaran. `1 Ibnu Sina` ialah CLASS. `Nama murid: …; diagnosis: …` memerlukan review kerana hubungan rekod. Model NER tidak boleh dianggap memahami hubungan itu hanya kerana ia menandakan satu nama.

Profil default library menyamarkan identiti dan memberi review terhadap atribut, supaya kandungan tujuan prompt tidak hilang secara automatik. Profil ketat turut menyamarkan atribut. Kedua-duanya tidak mengubah UI/polisi runtime sekarang; keputusan produk perlu dibuat sebelum implementasi berikutnya.

## Bukti ujian dan keutamaan pembaikan

Lihat [BASELINE.md](reports/BASELINE.md) untuk semua denominator dan [baseline.json](reports/baseline.json) untuk keluaran setiap contoh.

1. **Amaran palsu daripada nama model.** Tokoh sejarah, nama sekolah, Chrome/Gemini dan `TP1` ditemui sebagai PERSON dalam beberapa contoh. Penyelesaian perlu memahami konteks; jangan blacklist semua nama tokoh, jenama atau huruf besar kerana boleh bertembung nama orang sebenar.
2. **Rekod kesihatan dan prosa tanpa label.** Kehamilan diri, rawatan kemurungan, kencing manis dalam ejaan ringkas, MRN dan beberapa rekod klinikal terlepas. Keutamaan ialah hubungan subjek–atribut dan label/sinonim tempatan, bukan kamus penyakit yang sentiasa mencetuskan dialog.
3. **Rahsia dalam ayat.** `Kod OTP saya ialah …` dan `password saya …` memerlukan konteks prosa, selain `OTP:`/`password=`. Nilai enam digit tanpa konteks tidak boleh dianggap OTP secara automatik.
4. **Nilai berlabel dan sempadan.** Nama selepas `Nama pesakit`, singkatan bertitik, gelaran dan nama berbilang orang memerlukan batas tepat. Padanan separuh bukan masking lengkap.
5. **Gabungan tanpa pengecam langsung.** Kes murid/pesakit tunggal dalam konteks kecil boleh review tanpa mencipta nama; ini belum diselesaikan oleh adapter PER sekarang.

## Laluan latihan yang boleh diuji

1. Semak 144 seed melalui pembaca manusia domain; rekod keputusan label dan kes ambigu. Tambah hubungan subjek untuk senario berbilang orang sebelum membina classifier konteks.
2. Perluaskan secara berperingkat, contohnya 1,000–3,000 ayat asli disemak sebagai sasaran kerja awal, bukan jaminan jumlah data mencukupi. Utamakan kes kegagalan, variasi nama, BM-English, singkatan, kelas/sekolah, rahsia prosa dan klinik. Jangan menggandakan ayat sama dengan nama ditukar lalu menganggapnya kepelbagaian.
3. Bekukan set baharu yang tidak digunakan memilih rules/model. Seed test yang sudah diperiksa di sini menjadi set regresi. Simpan pemeriksaan template merentas domain serta kelompok nama/permukaan yang belum dilihat.
4. Fine-tune tugas nama dahulu menggunakan spans PERSON, termasuk nama awam yang dikekalkan oleh polisi. Gunakan BIO dan alignment token yang betul; HEALTH/CLASS atau classifier konteks ialah eksperimen berasingan apabila data hubungan cukup. [Panduan token classification](https://huggingface.co/docs/transformers/tasks/token_classification).
5. Bandingkan baseline, calon FP32 dan INT8 dengan hash data/model dan parameter latihan. Ukur span tepat, salah padan, review/allow serta cold/warm latency. Kuantisasi perlu pengesahan ketepatan tersendiri. [Dokumentasi ONNX Runtime](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html).
6. Integrasi hanya apabila peningkatan disahkan pada set belum dilihat, error states dan Chrome sebenar untuk ketiga-tiga platform. Simpan model/pakej lama sebagai rollback.

## Sumber yang belum lengkap dan had

PDF KKM2023 dan buku AI KPM2026 belum dibaca penuh dalam kajian ini kerana isu pautan/ekstraksi; nota tidak mereka klausa daripadanya. Lesen sumber latihan lama belum diaudit menyeluruh. Jawi/Tamil/Mandarin, OCR, gambar, biometrik sebenar dan dokumen panjang belum diliputi oleh seed ini. Ketepatan klinikal contoh tidak membenarkan penggunaan sebagai nasihat diagnosis/dos; konteksnya hanya pengesanan pendedahan teks.

Library ini ialah asas kerja berstruktur yang boleh diukur. Latihan weights, keputusan profil runtime dan pengesahan pakar merupakan kerja berikutnya yang berasingan.
