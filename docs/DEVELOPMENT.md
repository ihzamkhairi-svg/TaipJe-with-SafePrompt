# Menjalankan dan membina projek

Arahan ini dijalankan dari root pakej serahan. Node v24.19.0 dan Python 3.14.7 digunakan untuk pemeriksaan serahan. Suite teras menggunakan modul terbina dalam Node dan runtime produk yang sudah dibekalkan.

```powershell
node --test tests/*.test.mjs
node tests/extension-check.cjs
node research/safeprompt-my-library/scripts/validate.mjs
python tools/package.py
```

Suite teras merangkumi tests/backup.test.mjs (enjin sandaran automatik dengan dependency diinject) dan ujian pasangan rules prosa Melayu dalam tests/student-context.test.mjs. Aliran backup dipanggil dari Manager sahaja; content script tidak terlibat.

tools/package.py menghasilkan dist/TaipJe-{version}-UAT.zip dari folder extension/ sahaja, dengan manifest.json pada akar ZIP serta package.json yang mengandungi hash. Ia menyemak setiap byte selepas ZIP dibina. Kod extension disalin byte-for-byte daripada sumber asal.

## Chrome sebenar

1. Eksport sandaran koleksi melalui Manager, atau gunakan Sandaran automatik (pilih folder sekali).
2. Buka chrome://extensions, hidupkan Developer mode dan Load unpacked folder extension.
3. Refresh tab AI. Sahkan nombor versi pada panel dan gunakan satu pemasangan yang dikenal pasti untuk mengelakkan kekeliruan versi.
4. Jalankan matriks docs/VERIFICATION.md. Reload extension selepas perubahan dan refresh tab AI.
5. Untuk pemulihan, gunakan ZIP asal releases/ dengan backup koleksi. Jangan bergantung pada uninstall untuk menyimpan data.

## Evaluator model pilihan

Dataset evaluation menggunakan import ke dependency di experiments/safeprompt-v018/node_modules. Package dan lock asal disertakan untuk dependency ONNX Runtime 1.20.1.

```powershell
npm.cmd ci --prefix experiments/safeprompt-v018
node research/safeprompt-my-library/scripts/evaluate.mjs
```

Langkah npm memerlukan rangkaian untuk mengambil dependency. Evaluator memproses dataset dan model secara lokal serta menulis semula reports dalam library. Jalankan pada salinan kerja dan simpan laporan sebelum/selepas. Tiada fine-tuning pipeline yang telah diluluskan dalam serahan ini. build-library.mjs menjana dataset daripada scenarios.mjs.

## Website

```powershell
node tools/serve-site.cjs
```

Buka http://127.0.0.1:4173/. Pelayan hanya mendengar localhost dan menyajikan site/ dengan asetnya. Preview ini tidak menjalankan extension Chrome. Fail site/ ialah snapshot lokal, termasuk perubahan pautan kopi yang status deploymentnya perlu disahkan.

## Menghasilkan versi seterusnya

Selepas perubahan dipersetujui, selaraskan version dalam manifest.json, content.js, popup.html, manager.html dan privacy.html. Jalankan suite dan extension-check, uji Chrome sebenar untuk aliran yang berubah, kemudian hasilkan ZIP. Asingkan rekod ujian tempatan daripada status review/published Google.
