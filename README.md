# TaipJe with SafePrompt

**TaipJe** ialah Chrome Extension (Manifest V3) untuk menyimpan dan menggunakan semula prompt sendiri melalui pintasan `/`, dengan **SafePrompt** — semakan maklumat sensitif secara lokal sebelum teks ditampal ke laman AI. Dibina khas untuk konteks Malaysia, terutamanya guru dan kakitangan institusi.

[English summary below.]

## Masalah yang diselesaikan

1. **Prompt yang sama ditaip berulang kali.** Guru menaip arahan yang sama (RPH, kuiz, surat, analisis markah) setiap hari ke ChatGPT, Gemini, Claude dan platform AI lain. TaipJe simpan prompt itu sebagai koleksi; taip `/` dalam ruang mesej, pilih prompt, isi medan, dan ia dimasukkan sebagai draf — mesej tidak dihantar secara automatik.

2. **Maklumat sensitif bocor melalui copy-paste.** Menampal senarai murid, rekod pesakit, atau laporan rasmi ke laman AI boleh mendedahkan nama, nombor kad pengenalan, nombor telefon, alamat, rekod kesihatan, akaun bank dan banyak lagi. **SafePrompt** memintas paste (Ctrl+V / Cmd+V), menyemak teks **pada peranti sendiri**, dan memaparkan panel perbandingan asal-vs-disamarkan. Pengguna memilih: guna versi disamarkan, edit, guna teks asal, atau batal.

## Apa yang SafePrompt kesan (konteks Malaysia)

Dibina daripada kajian format sebenar dokumen Malaysia (JPN, MOH, LHDN, KWSP, JPJ, PDRM, ATM, SSM):

| Kategori | Contoh |
|---|---|
| Identiti | Kad Pengenalan (dengan/tanpa dash), MyKid, pasport |
| Nama | Patronimik Melayu (`bin`/`binti`), India (`a/l`, `a/p`), Iban (`anak`), nama berlabel (`Nama murid:`), pangkat pegawai |
| Nombor rasmi | Rujukan cukai LHDN (TIN), no polis RF, NOKTA tentera, PLKS, MRN pesakit, SSM syarikat, sijil kelahiran |
| Kewangan | Akaun bank (label + nama bank), kad kredit (pengesahan Luhn), pendapatan, TAC/OTP |
| Kenderaan | Plat (`WXY 8888`) — hanya dengan kata kunci kenderaan |
| Alamat & tanah | Alamat berlabel, lot/hakmilik/geran, amaran alamat kampung majmuk |
| Rekod | Kesihatan, pendidikan, kewangan, keluarga — berlabel dan dalam prosa |

Penyamaran menggunakan label **bermakna**: `[NAMA_1]`/`[MURID_1]` (ikut konteks), `[NO_KP_1]`, `[NOMBOR_LAPORAN_1]`, `[NO_AKAUN_1]`, `[NO_PLAT_1]` — teks yang disamarkan kekal difahami. Setiap corak sensitif diuji berpasangan dengan contoh "allow" supaya ayat biasa (ajaran tentang akaun bank, nama kelas, tokoh sejarah) tidak menaikkan panel secara palsu.

## Ciri utama

- **Pintasan `/`** — cari, pilih, isi medan `{{topik}}`, pratonton, masukkan sebagai draf
- **Koleksi prompt** — 300 rekod, kategori, tong sampah, import/eksport JSON
- **18 templat pendidikan** siap sedia (RPH, kuiz, rubrik, portfolio, komik, chibi...)
- **Sandaran automatik** — salinan JSON bertarikh ke folder pilihan (5 terkini), tiada permission tambahan
- **Semua lokal** — model NER kecil berjalan dalam offscreen document; tiada rangkaian keluar, tiada akaun, tiada analitik
- **10 laman AI disokong** — ChatGPT, Gemini, Claude, ILMUchat, Kimi, DeepSeek, Mistral, Perplexity, Grok, Copilot

## Paparan

*(Ruang untuk tangkapan skrin — akan ditambah semasa UAT: menu `/pintasan` pada laman AI, panel semakan asal-vs-disamarkan, dan pengurus koleksi.)*

## Muat cuba

```
chrome://extensions → Developer mode → Load unpacked → folder extension/
```

Ujian: `node --test tests/*.test.mjs` (145 ujian) · Binaan ZIP: `python tools/package.py`

## Struktur repo

| Folder | Kandungan |
|---|---|
| `extension/` | Sumber extension (Load unpacked di sini) |
| `tests/` | Suite regresi termasuk ujian pasangan sensitif/allow |
| `docs/` | Dokumen projek (PROJECT, DEVELOPMENT, VERIFICATION, data UAT) |
| `research/` | Library sintetik untuk evaluasi SafePrompt |
| `concepts_brief.md` | Rancangan penambahbaikan (EGM) |
| `CHROMEWEBSTORE.md` | Metadata senarai Chrome Web Store |
| `CREDITS.md` | Kredit AI & komponen pihak ketiga |
| `LICENSE.md` | Status lesen projek |

---

# TaipJe with SafePrompt (English)

**TaipJe** is a Chrome Extension (Manifest V3) that stores and reuses your own prompts via `/` shortcuts, with **SafePrompt** — on-device scanning of pasted text for sensitive Malaysian personal data before it reaches AI chat sites. Built primarily for Malaysian teachers and institutional staff.

**The problem it solves:** people retype the same prompts daily, and pasting real records (student lists, patient data, official reports) into AI sites leaks names, IC numbers, phones, addresses, health records and more. TaipJe gives you a personal prompt library (type `/` in the chat box, pick a prompt, fill its fields) and SafePrompt intercepts every paste, scans it locally, and shows an original-vs-masked comparison — the user always decides what gets sent.

**Credits:** built with ILMUcode as the primary development agent during Build Week; ChatGPT/Codex assisted with real-Chrome testing and automation (extension install, hands-on UAT) plus the owner's earlier 0.1.x drafts; NER model and third-party components are attributed in `CREDITS.md`.

Privacy posture: everything runs locally (storage, offscreen NER model, rules). No network calls, no accounts, no telemetry. Only `storage` and `offscreen` permissions; content scripts run on 10 named AI sites.

This repository also ships an ILMUcode port of Google's
[elephant-goldfish-model](https://github.com/google/elephant-goldfish-model)
(Apache-2.0) development workflow skills in `.agents/skills/`:

| Command | Purpose |
| --- | --- |
| `/egm-brainstorm` | Turn a half-baked idea into a structured concepts brief |
| `/egm-draft` | Turn the brief into a design doc, section by section |
| `/egm-review` | Five-stage Goldfish review of a design doc |
| `/egm-resolve` | Triage review findings and apply approved fixes |
| `/egm-lite` | Lightweight 5-step protocol for small tasks, fixes, refactors |
| `/egm-review-loop` | Iterative review rounds until convergence |
| `/egm-bootstrap` | Generate README contracts (Interface/Invariants/Side Effects) |
| `/egm-drift-report` | Detect design-doc vs. code drift |

Typical flow: `/egm-brainstorm` → `/egm-draft` → `/egm-review` → resolve
findings → implement.
