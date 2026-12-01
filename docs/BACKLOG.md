# Kerja pertama untuk ILMUcode

## Keutamaan 1 — UAT paste spreadsheet 0.1.30

Laporan pengguna ialah salinan lima baris Excel/Sheets diterima sebagai imej dan teks serentak, menyebabkan proses lambat. Fix lokal 0.1.30 menghapuskan penolakan clipboard campuran dan memproses text/plain sahaja apabila SafePrompt aktif. Regresi automatik tersedia dalam spreadsheet-paste.test.mjs.

Uji copy sebenar daripada Excel dan Google Sheets pada empat laman AI. Catat sumber, browser/version, bilangan baris, SafePrompt ON/OFF, clipboard campuran, hasil teks, lampiran, masa cold/warm serta pendua. Sahkan baris dan tab, nombor KP sensitif rekaan, image-only dan posisi kursor. Input rekaan yang bersih mesti masuk sekali tanpa panel semakan. Data sensitif perlu panel dengan pilihan pengguna. UAT 0.1.30 ini masih belum disahkan dalam Chrome pada serahan.

## Keutamaan 2 — ketepatan konteks Malaysia

Baca ANNOTATION.md, DATA-RIGHTS.md dan laporan library sebelum mengubah rules/model. Library 264 contoh ialah synthetic_draft dan belum adjudikasi manusia. Angka baseline terdahulu bukan tuntutan ketepatan produk. Gunakan pasangan contoh sensitif dan contoh allow supaya pengesanan nama tidak menandakan tajuk mesyuarat, nama kelas atau topik umum secara berlebihan.

Kes regresi pengguna terdahulu meliputi label Nama Pelajar, Kad Pengenalan, Kelas 1 Ibnu Sina, nama dalam ayat, nama penjaga/guru, TSV, tajuk MJKD dan tarikh 12/10/2026. Gunakan contoh rekaan yang disediakan dalam suite dan library.

## Keutamaan 3 — kebolehselenggaraan

Audit editor adapter, fokus, snapshot pilihan teks dan pengesahan pemasukan pada entry point biasa. Kod mengandungi beberapa blok padat. Refactor berskop hanya apabila manfaatnya jelas dan regression terpelihara. Semak keserasian koleksi lama dan Tambah templat contoh.

## Perkara yang memerlukan keputusan pemilik

Perubahan permission, model/lesen, penghantaran input ke servis luar, telemetry, kos, migrasi simpanan atau penerbitan perlu keputusan CikguIK mengikut perubahan sebenar. Permohonan MyIPO masih ditangguhkan. Penjelasan FAQ MyIPO yang ditemui pada 30 November perlu disemak bersama perakuan CR-1 sebelum sebarang tindakan permohonan.
