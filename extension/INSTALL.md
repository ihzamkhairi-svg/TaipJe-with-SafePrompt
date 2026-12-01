# Pasang TaipJe 0.1.30 untuk percubaan

1. Ekstrak ZIP TaipJe ke satu folder kekal. Jika menggunakan folder projek ini, pilih folder `extension` terus.
2. Buka Chrome pada komputer dan taip `chrome://extensions`.
3. Hidupkan **Developer mode**.
4. Klik **Load unpacked**, kemudian pilih folder yang mengandungi `manifest.json`.
5. Semat ikon TaipJe melalui menu Extensions Chrome jika mahu mudah dicapai.
6. Klik ikon TaipJe → **Urus koleksi & sandaran**. Empat contoh awal akan muncul.
7. Muat semula tab ChatGPT, Gemini atau Claude yang telah terbuka. Klik ruang mesej, kemudian taip `/semak` dan tekan Enter.
8. Cuba `/rph`, isi medan dan pilih **Masukkan prompt**. Semak teks; mesej tidak dihantar secara automatik.

## Data dan backup
- Koleksi sebenar disimpan dalam profil Chrome melalui storage extension, berasingan daripada laman demo.
- Tekan **Simpan prompt** sebelum menutup pengurus.
- Eksport sandaran JSON sebelum uninstall. Uninstall akan memadam simpanan extension.
- Import memaparkan ringkasan sebelum digunakan. Pintasan sedia ada dilangkau; tiada overwrite senyap.
- Tong sampah boleh dipulihkan. Tiada padam kekal dalam versi ini. Had 300 rekod termasuk tong sampah dan 20,000 aksara setiap prompt.
- Jangan ubah lokasi folder extension semasa menggunakan versi unpacked.

## Jika pintasan tidak muncul
Pastikan TaipJe aktif pada laman tersebut dan muat semula tab selepas pemasangan/reload extension. Pilih ruang mesej yang boleh diedit, bukan kotak carian atau butang. Jika editor platform tidak serasi, gunakan Guna/Salin dari pengurus atau popup, kemudian tampal secara manual.

Escape menutup menu TaipJe. Ini membolehkan anda menggunakan slash command asal platform jika terdapat pertindihan. TaipJe tidak mengubah draft jika anda membatalkan borang.

## Status ujian
Versi ini ialah binaan percubaan, belum Chrome Web Store. Ujian automatik data dan trust boundary lulus; textarea/contenteditable generik serta pengurus diuji dalam harness tempatan. Aliran /rph telah diuji pada ChatGPT dan Claude sebagai extension terpasang; penggunaan pada Gemini disahkan oleh CikguIK. Perubahan UI platform mungkin memerlukan pembaikan integrasi.

## Permissions
Permission `storage` dan content script pada tiga domain: chatgpt.com, gemini.google.com, claude.ai. Tiada semua-laman, tabs, sejarah pelayaran, Google Drive, analytics atau remote code. Baca privacy.html dalam folder ini atau melalui pengurus untuk perincian.
