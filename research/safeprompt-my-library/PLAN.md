# SafePrompt MY Library — skop kajian v0.1

Dimulakan: 11 Oktober 2026. Disambung: 12 Oktober 2026. Pemilik produk: CikguIK.

## Objektif dan batas

Bina library contoh Bahasa Melayu Malaysia untuk pendidikan, kegunaan harian dan kesihatan; ukur kelemahan pengesan semasa sebelum melatih model baharu. Semua contoh baharu ialah teks rekaan, bukan rekod murid/pesakit/pelanggan. Sumber rasmi digunakan untuk memahami konsep dan istilah, bukan menyalin korpus atau mengambil rekod sebenar.

Hasil: kajian bersumber, protokol anotasi, dataset JSONL berlabel, validator, dan baseline inferens lokal. Tiada perubahan extension, permission, model, ZIP, laman, dashboard atau versi diterbitkan. Latihan model, pengesahan pakar domain dan UAT Chrome ialah fasa berikutnya.

## Syarat penerimaan

- Setiap contoh mempunyai asal usul, domain, keluarga senario, split, entiti dengan batas tepat, tindakan privasi dan rasional.
- Nama/kelas/tokoh, rekod kesihatan/penerangan penyakit, kewangan peribadi/bajet umum mempunyai contoh pembezaan.
- Keluarga senario tidak merentas train/dev/test. Split beku dan dilaporkan; contoh regresi lama tidak digunakan untuk mendakwa generalisasi.
- Validator menyemak batas UTF-16, label, pendua, pertindihan, alias dan struktur split.
- Ujian baseline melaporkan pengesanan terlepas dan amaran palsu, serta contoh kegagalan; tidak menyembunyikannya melalui purata sahaja.
- Inferens berjalan lokal dengan fail model sedia ada. Prestasi Node/WASM bukan bukti kelajuan atau integrasi Chrome sebenar.
- Dataset kekal berstatus draf sintetik sehingga semakan manusia; bukan benchmark nasional atau gold standard.

## Urutan

1. Semak sumber rasmi dan provenance/lesen model.
2. Tetapkan anotasi dan bina contoh asli berlabel.
3. Sahkan dataset, bekukan hash, jalankan baseline semasa.
4. Semak kelemahan secara bebas dan betulkan isu material pada library/evaluator sahaja.
5. Serahkan library, keputusan sebenar dan pelan latihan berperingkat.

## Risiko dan kawalan

- NER menjawab jenis entiti; polisi menjawab tindakan. Jangan menyamakan semua nama/penyakit dengan data yang wajib dimasking.
- Rekod tanpa nama masih boleh mengenal pasti individu melalui kelas, sekolah, tarikh atau keadaan luar biasa. Penyamaran bukan jaminan anonimisasi.
- Nombor contoh boleh menyerupai nombor sebenar; gunakan penanda DEMO, domain example.test dan nombor rekaan tidak sah apabila munasabah. Jangan cuba mengesahkan identiti/nombor dengan perkhidmatan luar.
- Data train dan dev boleh membantu pembangunan; test yang sudah dilihat menjadi set regresi untuk kitaran seterusnya. Perlukan set buta baharu sebelum tuntutan ketepatan umum.
- Pemulihan: padam folder kajian ini sahaja jika tidak diperlukan; pakej dan model asal tidak disentuh.
