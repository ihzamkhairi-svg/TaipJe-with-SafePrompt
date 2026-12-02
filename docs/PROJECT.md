# Produk dan architecture semasa

TaipJe with SafePrompt ialah Chrome Extension Manifest V3 untuk menyimpan dan menggunakan semula prompt sendiri serta membantu menyemak maklumat sensitif dalam teks yang ditampal. Sokongan manifest meliputi https://chatgpt.com/*, https://gemini.google.com/*, https://claude.ai/*, https://chat.ilmu.ai/*, https://kimi.ai/*, https://www.kimi.ai/*, https://chat.deepseek.com/*, https://chat.mistral.ai/*, https://www.perplexity.ai/*, https://grok.com/* dan https://copilot.microsoft.com/*. Sasaran Chrome desktop minimum 116 dalam manifest. Sokongan browser atau telefon lain memerlukan ujian berasingan.

## Peta sumber aktif

| Fail | Tanggungjawab |
|---|---|
| manifest.json | Entry point, padanan laman, permission dan CSP |
| background.js | Pengesahan penghantar mesej, repositori koleksi, tetapan SafePrompt dan ulasan |
| domain.mjs | Validasi, schema, import/eksport, mutasi dan templat awal |
| content.js | Pengesanan editor, menu /, borang, preview, paste dan pemasukan teks |
| form-wizard.js | Borang sehingga 5 medan satu halaman. Lebih 5 medan dibahagi kumpulan 4 |
| safeprompt.js | Corak dan konteks sensitif, penjanaan penyamaran |
| safety-review.js, safety-ai.js | Keputusan UI semakan dan jambatan inferens lokal |
| ai-background.mjs, offscreen.mjs, offscreen.html | Pengurusan kerja inferens dalam offscreen document |
| ai-engine.mjs, ai-worker.js, ai-core.mjs | Worker, tokenizer, chunk, penukaran span dan ONNX inference |
| popup.html/mjs, manager.html/mjs | Carian, salin, pengurusan kategori, koleksi, tong sampah dan sandaran |
| backup.mjs | Sandaran automatik lokal melalui File System Access API; handle folder dalam IndexedDB |
| education-pack.mjs, portfolio-template.mjs, chibi-template.mjs, visual-templates.mjs | Templat contoh |
| review-state.mjs | Keadaan peringatan ulasan lokal |
| ai/, vendor/, licenses/ | Model, tokenizer, runtime serta atribusi |

## Kontrak pengalaman pengguna

- Taip /, pilih prompt, isi medan {{nama_medan}}, semak preview dan masukkan sebagai draf. Label medan mengikuti placeholder dengan underscore ditukar kepada ruang.
- Pemilihan /pintasan memasukkan prompt tanpa semakan SafePrompt. Mesej dihantar oleh pengguna pada platform AI.
- SafePrompt aktif secara lalai. Tetapan disimpan lokal dan perubahan dimaklumkan kepada tab berkaitan.
- Paste teks menjalani rules dan bantuan model lokal. Semakan lengkap tanpa padanan atau amaran terus memasukkan teks. Padanan, amaran atau semakan tidak lengkap membuka panel semakan.
- Panel memaparkan teks asal dan selepas penyamaran. Pengguna boleh menyunting cadangan, memilih versi disamarkan, mengedit maklumat, memilih asal atau membatalkan.
- Sandaran automatik 0.2.0: pilih folder sekali dalam Manager; salinan JSON bertarikh (5 terkini) ditulis selepas koleksi berubah dan semasa Manager dibuka. Kegagalan dipaparkan pada baris status; butang Sandarkan sekarang boleh memberi kebenaran semula. Chrome lama boleh gunakan Eksport manual.
- Versi 0.1.30 membaca text/plain untuk clipboard yang turut mempunyai imej. Tab dan baris asal dihantar ke aliran semakan. Image-only menggunakan paste native. SafePrompt OFF menggunakan paste native.
- Ketika kedudukan kursor tidak sah, UI menerangkan cara klik editor dan paste semula. Pemasukan yang tidak dapat disahkan menyediakan salinan manual supaya pengguna boleh memeriksa pendua.
- Tambah templat contoh mengelakkan menimpa pintasan aktif atau tong sampah yang sudah ada.
- Pautan sukarela berbunyi “Extension ini bermanfaat? Belanja CikguIK Kopi.” dengan destinasi https://buymeacoffee.com/cikguik.

## Data dan keselamatan

Koleksi menggunakan chrome.storage.local, key taipjeLibrary, schemaVersion 1 dan revision. Had 300 rekod, body 20,000 aksara dan import 8 MB. Rekod mempunyai id, title, shortcut, body, category, version, timestamps dan deleted. Gunakan domain.mjs sebagai rujukan kontrak tepat. Eksport membawa app TaipJe dan schemaVersion 1.

Permission ialah storage dan offscreen. Content script berjalan pada document_start dalam top frame laman yang dinyatakan. Tiada host_permissions berasingan dalam manifest. CSP mengehadkan connect-src kepada self. Semak sender validation background.js apabila mengubah message API.

SafePrompt menggabungkan rules Malaysia dan model pengesanan entiti kecil 0xcynyx/ner-pii-indonesian-mini. Ini model NER lokal. Pemberat dan tokenizer dibekalkan dalam pakej. Semakan ini belum membuktikan ketepatan menyeluruh Bahasa Melayu. Pautan laman AI berada di luar kawalan extension dan input yang ada pada halaman mungkin boleh diakses laman tersebut.

## Templat semasa

18 templat awal, termasuk /rph, /kuiz, /surat, /semak, /aktiviti, /semakfakta, /semakbias, /kritik, /portfolio, /chibi, /lembaran, /rubrik, /tiketkeluar, /intervensi, /maklumbalas, /diorama, /pelekat dan /komik. Sahkan terus initialState dan educationPack jika menambah templat.
