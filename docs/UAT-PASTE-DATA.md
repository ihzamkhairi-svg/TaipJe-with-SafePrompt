# Data UAT Paste — TaipJe 0.4.1

Tarikh: 2 Disember 2026. Semua data **rekaan sintetik** untuk QA — bukan rekod murid sebenar. Ikut arahan di bawah setiap jadual.

## Jadual 1 — SENSITIF (panel semakan SafePrompt MESTI muncul)

Salin baris di bawah (lima baris termasuk tajuk), tampal ke Excel *atau* Google Sheets, kemudian copy semula dari Excel/Sheets dan tampal ke ruang mesej laman AI.

```
Nama Murid	Kelas	Kad Pengenalan	Telefon Penjaga	Markah BM
Ahmad Faiz bin Roslan	4 Amanah	120905-14-5521	012-3456789	72
Siti Nurhaliza binti Omar	4 Amanah	120918-14-5533	013-9876543	85
Viknesh a/l Dev	4 Amanah	120921-14-5545	010-1112223	68
Nurul Aina binti Mohammad	4 Amanah	120902-14-5517	019-7778889	91
```

**Dijangka:** panel semakan muncul dengan penemuan nama (MURID), nombor pengenalan (NO_KP), telefon (TELEFON), dan amaran rekod pendidikan. Bandingkan teks asal vs disamarkan, pilih versi disamarkan. Pastikan baris dan lajur (tab) kekal, tiada lampiran imej, dan teks hanya masuk sekali.

## Jadual 2 — BERSIH (tiada panel; teks terus masuk sekali)

Salin, tampal ke Excel/Sheets, copy semula dan tampal ke laman AI dengan SafePrompt ON.

```
Bil	Mata Pelajaran	Tahap	Aktiviti	Bahan
1	Sains	Tinggi	Eksperimen daun	Kertas loupe
2	Matematik	Sederhana	Kuiz interaktif	Kad nombor
3	Bahasa Melayu	Rendah	Bacaan berpasangan	Teks ringkas
4	Sejarah	Tinggi	Galeri tokoh	Poster A4
```

**Dijangka:** tiada panel; teks masuk terus selepas semakan lengkap — sekali sahaja, format baris/lajur kekal.

## Kes tambahan (pilihan)

1. **Image-only**: copy satu gambar sahaja (tiada teks) dan tampal — paste asal laman digunakan, tiada intercept.
2. **SafePrompt OFF**: matikan suis pada panel TaipJe, tampal Jadual 1 semula — paste asal, tiada semakan.
3. **Nama tanpa label**: tampal ayat `Pelajar Aiman bin Haris melaporkan dibuli oleh Kumar a/l Balan.` — panel mesti muncul (rule patronimik baharu).

## Catat untuk setiap laman (ChatGPT, Gemini, Claude, ILMUchat, Copilot, dll.)

| Perkara | Nota |
|---|---|
| Laman & versi extension | |
| Jadual 1: panel muncul? teks sekali? tab kekal? | |
| Jadual 2: terus masuk tanpa panel? | |
| Masa muncul panel (segera / lewat) | |
| Sebarang janggal (pendua, hilang baris, imej disertakan) | |
