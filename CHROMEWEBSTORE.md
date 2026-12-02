# Chrome Web Store Listing — TaipJe with SafePrompt

> Last Updated: 2026-12-02

## Store Listing

**Extension Name** [REQUIRED]
TaipJe with SafePrompt

**Short Description** [REQUIRED]
Simpan prompt sendiri, guna semula melalui /pintasan. SafePrompt membantu menyemak data sensitif dalam teks copy-paste secara lokal.

**Detailed Description** [REQUIRED]
TaipJe ialah perpustakaan prompt peribadi untuk guru dan pengguna AI dalam Bahasa Melayu Malaysia. Taip `/` pada ruang mesej ChatGPT, Gemini, Claude atau ILMUchat untuk memilih prompt yang disimpan, isi medan maklumat, semak preview dan masukkan sebagai draf.

Ciri utama:
- Pintasan `/prompt` sendiri dengan borang medan dan preview sebelum masuk
- Koleksi sehingga 300 prompt, kategori, tong sampah dan eksport/import sandaran JSON
- 18 templat contoh pendidikan Malaysia (RPH, kuiz, surat, rubrik, portfolio, komik, chibi dan lain-lain)
- SafePrompt membantu mengesan maklumat sensitif dalam teks yang ditampal (nama, KP, telefon, e-mel, rekod kewangan/kesihatan) dan mencadangkan penyamaran sebelum dihantar
- Semua semakan berjalan pada peranti anda sendiri; tiada data dihantar ke mana-mana
- Anda sentiasa kawal bila mesej dihantar; extension tidak menghantar mesej secara automatik

Cara guna: taip `/` pada ruang mesej laman AI yang disokong, pilih prompt, lengkapkan medan, masukkan draf. Untuk SafePrompt, tampal teks seperti biasa — panel semakan akan muncul jika ada kemungkinan maklumat sensitif.

Privasi: koleksi dan tetapan disimpan dalam pelayar anda sahaja. Semakan SafePrompt berjalan sepenuhnya lokal. Tiada akaun, tiada analitik, tiada capaian laman selain ruang mesej laman AI yang dinyatakan.

Maklum balas dan sokongan: gunakan pautan sokongan dalam senarai ini.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Menyimpan dan menggunakan semula prompt sendiri melalui pintasan `/` serta membantu menyemak maklumat sensitif dalam teks yang ditampal sebelum dihantar ke laman AI.

**Primary Language** [REQUIRED]
Bahasa Malaysia

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | extension/icons/128.png |
| Screenshot 1 [REQUIRED] | 1280×800 | 🟡 Needs update | Perlu tangkapan semasa 0.1.30: menu /pintasan pada laman AI |
| Screenshot 2 [RECOMMENDED] | 1280×800 | 🟡 Needs update | Panel semakan SafePrompt (asal vs disamarkan) |
| Screenshot 3 [RECOMMENDED] | 1280×800 | 🟡 Needs update | Pengurus koleksi dengan kategori dan tong sampah |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |

### Screenshot Notes
Semak semula aset terdahulu dalam dashboard; tangkapan 0.1.30 perlu menunjukkan versi terkini pada panel. Jangan sertakan data murid sebenar — guna data sintetik.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| storage | permissions | Menyimpan koleksi prompt pengguna, kategori dan tetapan SafePrompt secara lokal dalam pelayar. Tiada data disegerakkan ke pelayan. |
| offscreen | permissions | Menjalankan semakan nama bantuan SafePrompt secara lokal pada peranti pengguna semasa teks ditampal, tanpa menghantar teks keluar dari komputer. |
| chatgpt.com (content_scripts) | content script matches | Mengesan taipan `/pintasan` dan semakan paste pada ruang mesej ChatGPT supaya prompt boleh dipilih dan dimasukkan sebagai draf. |
| gemini.google.com (content_scripts) | content script matches | Sama seperti atas, untuk ruang mesej Gemini. |
| claude.ai (content_scripts) | content script matches | Sama seperti atas, untuk ruang mesej Claude. |
| chat.ilmu.ai (content_scripts) | content script matches | Sama seperti atas, untuk seluruh laman ILMUchat termasuk ruang mesej /chat dan /education. |
| kimi.ai, chat.deepseek.com, chat.mistral.ai, www.perplexity.ai, grok.com, copilot.microsoft.com (content_scripts) | content script matches | Sama seperti laman atas, untuk ruang mesej Kimi, DeepSeek, Mistral, Perplexity, Grok dan Copilot. |

Tiada `host_permissions`, tiada `<all_urls>`. CSP disekat kepada `self`; tiada capaian rangkaian keluar dalam kod extension.

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | No | Teks ditampal diproses lokal dalam memori sahaja untuk semakan | No |
| Health info | No | No | — | No |
| Financial info | No | No | — | No |
| Website content | No | No | Content script hanya membaca ruang mesej untuk memasukkan draf | No |

Semua pemprosesan (koleksi prompt, tetapan, semakan SafePrompt, model nama lokal) berlaku pada peranti pengguna melalui `chrome.storage.local` dan runtime offscreen. Tiada endpoint luar, tiada analitik, tiada telemetri.

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
Extension menyertakan privacy.html; URL awam perlu dihoskan sebelum serahan (cadangan: laman website projek). Status: belum dihoskan — perlu tindakan sebelum hantar review.

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
CikguIK

**Contact Email** [REQUIRED]
Perlu diisi oleh CikguIK (emel dashboard Chrome Web Store).

**Support URL / Email** [RECOMMENDED]
Pautan sokongan dashboard semasa — sahkan sebelum serahan.

**Homepage URL** [RECOMMENDED]
Laman website projek (snapshot site/ dalam pakej serahan; status deployment live belum disahkan).

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.2.1 | 2026-12-02 | Widened ILMUchat support to the whole chat.ilmu.ai site (previously /chat/ only). Patch fix from UAT report. | Draft — belum dihantar |
| 0.2.0 | 2026-12-02 | Sandaran automatik lokal: fail JSON bertarikh ke folder pilihan pengguna (retention 5, tiada permission baharu); rules SafePrompt konteks Melayu (nama patronimik dalam prosa, penjaga ber gelaran, kesihatan orang pertama sebagai amaran, rahsia prosa) dengan ujian pasangan allow. | Draft — belum dihantar |
| 0.1.30 | 2026-12-02 | Paste Excel/Google Sheets: clipboard campuran teks+imej diproses teks sekali, kekalkan tab/baris, elak lampiran imej melalui aliran intercept; laluan native untuk image-only dan SafePrompt OFF. | Draft dimuat naik 9 Nov (rekod chat); status published semasa belum disemak |
| 0.1.27 | (tarikh dashboard) | Versi terdahulu | Published pada 9 Nov (rekod chat) |

Status Web Store semasa (2 Dis 2026) belum disemak — perlu log masuk dashboard untuk pengesahan sebelum serahan baharu.

## Review Notes

### Known Issues / Limitations
- Pengesanan SafePrompt belum membuktikan ketepatan menyeluruh Bahasa Melayu; boleh tersalah/terlepas. UI sentiasa menyatakan ini dan pengguna membuat keputusan akhir.
- Model nama (0xcynyx/ner-pii-indonesian-mini) dibekalkan dalam pakej (~11.5 MB) — saiz ZIP besar tapi tanpa muat turun runtime.
- Chrome desktop 116+ sahaja; browser/telefon lain tidak disokong.
- Library sintetik dalam research/ ialah bahan evaluasi/latihan, bukan data murid sebenar, dan belum dilatih ke pemberat model.
- UAT paste 0.1.30 pada empat laman AI belum disahkan pada sesi serahan 2 Dis 2026.
- Sandaran automatik 0.2.0 belum diuji UAT pada Chrome sebenar; aliran permission berterusan (Chrome 122+) dan laluan Chrome lama perlu disahkan.

### Rejection History
Tiada rekod penolakan dalam pakej serahan.
