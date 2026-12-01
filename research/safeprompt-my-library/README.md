# SafePrompt MY Library v0.2

Kajian dan seed library TaipJe untuk konteks Malaysia. Disiapkan pada 12 Oktober 2026.

**Status:** 264 contoh sintetik berlabel siap; 120 contoh pendidikan ditambah pada 16 Oktober 2026. Validator lulus dan baseline model/rules 0.1.23 telah dijalankan. Label masih draf dan belum disemak pakar domain. **Tiada model dilatih semula dan tiada perubahan runtime extension.**

## Hasil yang boleh digunakan

| Kandungan | Hasil |
|---|---|
| Pendidikan | 168 contoh: nama murid/penjaga, kelas/tokoh, PBD/TP, markah, kehadiran, bantuan, disiplin, RPI dan konteks kesihatan |
| Harian | 48 contoh: identiti, hubungan, alamat, kewangan, keluarga, rahsia, ayat tidak formal, nama awam dan nombor biasa |
| Kesihatan | 48 contoh: pesakit/waris, rekod klinikal, janji temu, ubat/ujian, kesihatan mental, tanggungan, pendedahan diri dan penerangan umum |
| Keputusan | 145 contoh `review`; 119 contoh `allow` |
| Split | 156 train, 48 dev, 60 test; 66 keluarga senario. Tiada family ID merentas split |
| Label | 16 jenis entiti/konteks; rentang UTF-16 tepat; peranan hanya apabila ditulis dalam teks |
| Hak/data | Contoh asli rekaan; sumber rasmi `reference_only`. Tiada rekod sebenar dikumpul. Edaran awam/lesen terbuka belum diputuskan |

Fail utama: [kajian dan cadangan](FINDINGS.md), [contoh yang mudah dibaca](CONTOH.md), [protokol anotasi](ANNOTATION.md), [semua contoh berlabel](data/library.jsonl), [manifest dan hash](data/manifest.json), [baseline lengkap](reports/BASELINE.md), [hasil setiap contoh](reports/baseline.json).

Rujukan: [pendidikan](references/education.md), [kesihatan/harian](references/health-daily.md), [model, lesen dan latihan](references/model-license.md). Setiap nota menyatakan URL, versi dokumen, isi yang disahkan, hak penggunaan dan pemeriksaan yang masih terbuka.

## Dua profil penyamaran dalam library

- **Identiti:** `expected_mask` menyamarkan nama, KP, hubungan, alamat, ID rekod, akaun dan rahsia. Atribut peribadi ditanda `review` untuk pilihan pengguna.
- **Ketat:** `expected_strict_mask` turut menyamarkan diagnosis, keputusan klinikal, rekod pendidikan, kewangan individu dan keluarga.

Perkataan penyakit dalam poster, nama kelas dan bajet program boleh `retain/allow`. Atribut kesihatan orang pertama boleh `review` walaupun tiada nama. Kedua-dua profil ini ialah cadangan dataset; extension semasa belum mempunyai pilihan profil. Penyamaran bukan pengesahan anonim.

## Baseline selepas peluasan — 16 Oktober 2026

Pada 264 contoh draf, gabungan rules + model semasa mengenal pasti 174/288 sasaran privasi dengan rentang dan label tepat; 86 padanan tambahan. Terdapat gangguan pada 18/119 contoh allow dan 12/145 contoh review terlepas.

Khusus pendidikan (168 contoh): 98/177 sasaran tepat, 61 padanan tambahan, 11/81 gangguan allow dan 3/87 review terlepas. Ini ukuran diagnostik lokal pada draf, bukan ketepatan produk atau jaminan keselamatan. Angka tidak boleh dibanding terus dengan seed lama kerana set kini lebih besar dan sukar. Popup muncul tidak bermakna semua nilai sensitif telah disamarkan.

Baseline lama disimpan dalam reports/before-education-v02/. Semua split yang dinilai kini terdedah; bina set buta baharu sebelum tuntutan peningkatan. Lihat reports/BASELINE.md dan baseline.json untuk butiran.

120 contoh tambahan meliputi 30 keluarga: jadual TSV/CSV/sel kosong, variasi nama, PBD/UASA, kehadiran, penjaga/bantuan, disiplin/buli/kaunseling, RPI/kesihatan, ID/akaun pembelajaran, bahasa ringkas, hubungan merentas ayat, nama sama, identiti tidak langsung dan tajuk umum. Setiap keluarga mengandungi dua contoh review dan dua allow; keluarga tidak merentas split. Metadata hubungan berbilang individu belum dibina; label role sahaja tidak cukup untuk latihan hubungan.

## Jalankan semula

Dari root repository dengan Node yang sedia ada:

```powershell
node research/safeprompt-my-library/scripts/build-library.mjs
node research/safeprompt-my-library/scripts/validate.mjs
node research/safeprompt-my-library/scripts/evaluate.mjs
```

`build-library` membina JSONL daripada teks beranotasi dalam `data/scenarios.mjs`. `validate` menyemak spans, pendua, split, sumber, kedua-dua profil dan SHA256. `evaluate` memerlukan runtime ONNX yang sudah berada dalam `experiments/safeprompt-v018/node_modules` serta model extension semasa. Ia tidak memuat turun model atau menghantar contoh ke server.

Untuk menggunakan dataset di projek lain, ambil JSONL + ANNOTATION + manifest; skrip evaluator bergantung pada susunan repository TaipJe. `train.jsonl` belum melalui token alignment/BIO atau adjudikasi manusia, maka belum sesuai dianggap gold latihan siap.

## Had yang dikekalkan secara jelas

- Seed kecil, banyak nama/angka rekaan, belum mewakili seluruh variasi rakyat Malaysia. Tiada Jawi, OCR, lampiran atau ujian input beribu token dalam library ini.
- Gabungan rekod dan rujukan subjek merentas ayat belum mempunyai anotasi hubungan lengkap. Jangan fine-tune pengesan hubungan menggunakan role sahaja.
- MY_ID sifar dan token DEMO membantu memastikan contoh tidak aktif; format-realistik dan variasi kerosakan input memerlukan set tambahan yang disemak.
- Semakan satu pass telah memperbaiki profil atribut, role penjaga, gelaran dan template hampir sama. Group split tidak menjamin semua persamaan semantik hilang.
- Lesen model dan korpus asal ialah lapisan berasingan; lihat nota lesen sebelum memilih checkpoint latihan/edaran baharu.

Cadangan fasa berikutnya ialah semakan manusia dan perluasan contoh berasaskan kegagalan ini, kemudian perbandingan calon model lokal. Perincian dan gates berada dalam FINDINGS.md.

### Susulan rules 0.1.24 — 17 Oktober 2026

Laporan BASELINE.md kini menggunakan 0.1.24. Pendidikan: 114/177 sasaran tepat, 43 padanan tambahan (sebelum ini 98/177 dan 61). Gangguan allow 11/81 dan review terlepas 3/87 masih sama. Baseline sebelum perubahan disimpan dalam reports/before-rules-v0124/. Tiada weights dilatih semula.
