# Bukti dan status serahan

Diperiksa pada 2 Disember 2026 daripada fail lokal.

| Pemeriksaan | Hasil |
|---|---|
| Inventori manifest workspace tanpa node_modules | Versi tertinggi ditemui 0.1.30 |
| Salinan sumber aktif | 43 fail sepadan byte-for-byte dengan experiments/reviews-v0111/extension asal |
| Suite Node dari folder serahan | 104 lulus, 0 gagal. Lihat evidence/unit-tests.txt |
| Manifest, permission, reference, CSP dan saiz | Lulus. Lihat evidence/extension-check.txt |
| Validasi library sintetik | 264 baris, 66 keluarga, 0 ralat. Tarikh 2026-10-16 dalam output ialah metadata dataset. Arahan dijalankan semula pada tarikh serahan |
| Build portable | ZIP 43 fail berjaya dan hash sepadan ZIP asal 0.1.30 |
| Semakan pola credential berskop | Padanan private key merujuk contoh DEMO-INVALID-KEY-MATERIAL dalam dataset sintetik. Tiada padanan pola AWS access key, GitHub ghp atau OpenAI sk-proj ditemui |
| Model inferens sebenar pada sesi serahan | Belum dijalankan. Ujian unit mengandungi fixture/stub dan tidak membuktikan inferens model Chrome |
| UAT empat laman AI dengan 0.1.30 | Belum disahkan pada sesi serahan |
| Status Web Store | Rekod chat 9 November menunjukkan draft 0.1.30 dimuat naik dan penerangan disimpan, published 0.1.27 pada masa itu. Status semasa 2 Disember belum disemak |
| Website | Snapshot lokal disertakan. Kesepadanan dengan deployment live belum disemak |

ZIP extension asal dan hasil portable mempunyai SHA-256 b75cc2d5337b654475dfd214aa971255524a4773d423805dd2f5eea77baf8cf5, saiz 14,374,248 byte. Model, tokenizer dan runtime WASM disertakan. Fail model berukuran 11,507,276 byte.

## Matriks UAT untuk empat platform

Lakukan pada ChatGPT, Gemini, Claude dan ILMUchat. Catat platform, versi extension, input, langkah, hasil dan screenshot apabila relevan. Jangan menghantar mesej AI untuk menguji pemasukan draf.

- Taip /, cari /rph, lengkapkan borang, lihat prompt penuh, kembali ke borang dan masukkan sekali.
- Empat medan /aktiviti berada dalam satu paparan. Borang panjang /portfolio mempunyai langkah dan mengekalkan isian semasa berpindah langkah.
- Paste ayat bersih “saya sebuah gitar.” dengan SafePrompt ON, pastikan teks masuk sekali selepas semakan lengkap.
- Copy lima baris sebenar daripada Excel dan Sheets yang mengandungi tab/baris, pastikan tiada lampiran imej daripada aliran clipboard campuran.
- Paste rekod sintetik berlabel nama/KP, bandingkan asal/disamarkan dan guna versi disamarkan. Sahkan batal/Escape tidak memasukkan teks.
- Paste imej sahaja dan ulang teks dengan SafePrompt OFF untuk memeriksa laluan native.
- Uji input panjang, semakan gagal/timeout, edit kursor, refresh selepas reload extension dan pengesahan pemasukan yang tidak pasti.
- Tambah templat contoh dengan shortcut sedia ada, eksport/import, tong sampah dan restore menggunakan koleksi ujian.

## Semakan kendiri

Dokumen serahan dibandingkan dengan manifest, domain, wizard, handler paste, worker dan skrip ujian. Pembungkus baharu berasaskan lokasi skrip sendiri. README sejarah versi 0.1.5 serta eksperimen lama sengaja tidak dijadikan entry point serahan. Kajian lama dalam library mengekalkan tarikh dan batas asal. Tiada audit bebas baharu atau dakwaan pengesahan production dibuat.
