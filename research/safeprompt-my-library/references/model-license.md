# Model, lesen dan laluan latihan SafePrompt Malaysia

Semakan: 12 Oktober 2026. Skop: sumber TaipJe lokal `experiments/reviews-v0111/extension/` (manifest 0.1.21), metadata penerbit, dokumentasi dan kajian asal. Tiada pemberat, pakej atau kod extension diubah untuk nota ini. Metadata tidak sama dengan audit hak cipta seluruh korpus.

## Keputusan praktikal

Model semasa sesuai dijadikan **baseline pengesan nama yang kecil**, tetapi belum terbukti tepat merentasi pendidikan, kegunaan harian dan rekod kesihatan Malaysia. Bina dan semak library berlabel terlebih dahulu; bandingkan rules sahaja, model sahaja dan gabungan. Fine-tuning ialah eksperimen berasingan selepas label, split dan hak penggunaan data disahkan. Fail JSONL tidak melatih model secara automatik.

Untuk calon latihan, bandingkan (A) sambung fine-tune model mini semasa dengan (B) fine-tune terus IndoBERT-Lite base yang menyatakan MIT menggunakan contoh Malaysia kita. Pilihan B mengurangkan pergantungan kepada korpus/teacher fine-tuning mini yang dokumentasinya tidak lengkap, tetapi tidak menghapuskan persoalan korpus pralatihan base. Ini cadangan eksperimen, bukan keputusan bahawa lesen semasa tidak sah atau model baharu pasti lebih baik.

## Apa sebenarnya berada dalam extension

| Item | Bukti diperiksa |
|---|---|
| Penerbit/model | `0xcynyx/ner-pii-indonesian-mini`, revision `627f9401b735b6ce6f3bf7c683b2bf649d15a348`; sepadan dengan `licenses/MODEL-NOTICE.txt` dan API penerbit pada tarikh semakan |
| Jenis | ALBERT untuk token classification / named entity recognition (NER), bukan LLM generatif untuk berbual. Config menyatakan `AlbertForTokenClassification` |
| Bahasa asal | Bahasa Indonesia; bukan model yang dilatih khusus untuk Bahasa Melayu Malaysia |
| Base | `indobenchmark/indobert-lite-base-p1`; metadata base semasa revision `5b3f705b18a164b7917e4a94e8ed2cdbdbb8b639`. Revision asal yang digunakan oleh penerbit mini tidak dipinkan dalam card yang diperiksa; jangan menganggap revision semasa ialah revision latihan asal |
| Pemberat bundled | `ai/model.onnx`: **11,507,276 bytes**, SHA-256 `AC3606BDBB9B7CD5A80BB5A025A0801D9543A8ED0918DC14059AD9CEB4A36DDF` |
| Tokenizer bundled | `ai/tokenizer.json`: **696,735 bytes**, SHA-256 `B5BD4D95B49136D744DF2243DAB2182764DC7A7315BF7FE249A45FA9B8F583F9` |
| Transformasi lokal | Model bundled sepadan hash dengan `experiments/safeprompt-v018/models/indo-mini/model_optimized.onnx`. Skrip `optimize-indo.py` menggunakan ONNX Runtime extended graph optimization pada model quantized. Model upstream INT8 ialah 11,740,922 bytes dan mempunyai hash lain; fail metadata lama `bundled-model-hashes.json` merekodkan upstream, bukan bundled semasa |
| Runtime | ONNX Runtime Web **1.20.1**, WASM satu thread. Worker memuat fail lokal; manifest `connect-src 'self'` |

Sumber model: [card mini](https://huggingface.co/0xcynyx/ner-pii-indonesian-mini), [API revision mini](https://huggingface.co/api/models/0xcynyx/ner-pii-indonesian-mini/revision/627f9401b735b6ce6f3bf7c683b2bf649d15a348), [card base](https://huggingface.co/indobenchmark/indobert-lite-base-p1). Fakta saiz/hash/runtime di atas diukur atau dibaca daripada fail lokal, bukan angka prestasi laman penerbit.

Config menyediakan **15 label BIO**: `O`, `B-/I-PER`, `B-/I-LOC`, `B-/I-DATE_TIME`, `B-/I-EMAIL`, `B-/I-PHONE`, `B-/I-GENDER`, `B-/I-SSN`. `SSN` dalam konteks model asal merujuk NIK Indonesia, bukan pengesahan MyKad. Walaupun `_num_labels` dalam config tertulis 5, jadual `id2label`/`label2id` mempunyai 15; jangan bergantung pada medan `_num_labels` yang bercanggah.

**Penggunaan TaipJe lebih sempit:** `ai-core.mjs::personSpans` hanya mengambil indeks 1 dan 2 (`PER`). Label lain tidak digunakan sebagai hasil AI. `safeprompt.js` menjalankan rules untuk KP/MyKid, telefon, e-mel, alamat berlabel, rahsia, pengenalan rekod, kewangan, kesihatan, pendidikan dan keluarga. Semakan konteks kelas/hari/label mengurangkan salah padan tetapi tidak membuktikan kefahaman konteks menyeluruh.

Dalam `safeprompt.js`, semua `person` masih dipaparkan sebagai `[MURID_n]`, termasuk jika AI menemui nama orang dewasa. Library menggunakan `PERSON` neutral dan peranan hanya apabila dinyatakan teks. Alias paparan tidak boleh dijadikan gold label NER.

Had sebenar: 20,000 **unit UTF-16** (`text.length` JS); token dipecahkan kepada 158 WordPiece + CLS/SEP, overlap 32. Config boleh menyimpan 512 posisi tetapi card menyatakan latihan panjang 160, maka konteks efektif worker kekal sekitar 160 token satu tetingkap. Nama/atribut yang jauh boleh terpisah. `ai-engine.mjs` menetapkan timeout 120 saat dan penamatan worker selepas 15 saat idle; ini had kawalan, **bukan masa respons biasa yang diukur**. Ujian panjang dan sempadan chunk wajib sebelum latihan dikeluarkan.

## Lesen mengikut lapisan

| Lapisan | Disahkan | Batas / tindakan |
|---|---|---|
| Pemberat mini + tokenizer | Card dan API revision menyatakan **MIT**; salinan card, atribusi dan terma MIT berada dalam `extension/licenses/` | Pernyataan penerbit disahkan. Tiada bukti audit setiap hak sumber latihan. Kekalkan revision, hash dan notis |
| Base IndoBERT-Lite | Card/API base menyatakan **MIT** | Repositori IndoNLU mempunyai lesen kod Apache-2.0; jangan mencampur lesen repositori dengan lesen pemberat atau menyimpulkan semua teks korpus MIT |
| Korpus pralatihan base | Indo4B dinyatakan dalam card; projek menerangkan korpus campuran dan pengeluaran tweets daripada edaran dataset | Manifest hak setiap sumber korpus tidak diaudit dalam kerja ini. Jangan muat turun/gabung seluruh Indo4B atas andaian lesen model meliputi teks |
| Data fine-tuning mini | Card menyatakan kebanyakannya ayat sintetik dengan tambahan baris Wikipedia Indonesia | Tiada manifest artikel/revision/atribusi Wikipedia atau lesen dataset berasingan ditemui dalam sumber yang diperiksa. Card sahaja tidak menyelesaikan lapisan ini |
| Teacher mini | `0xcynyx/ner-roberta-large-bahasa-indonesia-finetuned`, revision semasa `752e366a63d448b441eeff882fd124fa10e4e173`; card menerangkan fine-tuning sintetik | API tidak mempunyai deklarasi lesen pada semakan ini. Jangan tambah teacher ini kepada pakej atau guna untuk latihan baharu atas andaian lesen mini mewarisinya |
| Skrip compression upstream | Repo dan skrip boleh dibaca; GitHub API `license: null` | Tiada lesen perisian repo dikesan, bukan bukti pasti tiada kebenaran lain. Gunakan sebagai rujukan kaedah; tulis pipeline sendiri atau dapatkan penjelasan sebelum menyalin kod |
| ONNX Runtime 1.20.1 | MIT Microsoft disahkan di tag upstream; LICENSE dan ThirdPartyNotices disertakan lokal | Kekalkan kedua-dua notis apabila edarkan runtime |
| Malaya T5 Tiny (calon lama) | `mesolitica/ner-t5-tiny-standard-bahasa-cased`, revision `6dcb58275a1a9e7602cfbff7449ae3c4e177c37b` | Card/API tiada deklarasi lesen semasa. Lesen MIT library Malaya tidak automatik lesen model ini. Tidak dipilih untuk edaran tanpa penjelasan |
| Library Malaysia baharu | Teks dikarang sintetik; tidak mengambil rekod murid/pesakit sebenar | Simpan asal, authoring process, status semakan dan versi. Jangan lampirkan lesen terbuka pihak ketiga kepada data yang haknya belum disahkan; keputusan lesen edaran library perlu direkodkan berasingan |

Sumber lesen: [IndoNLU](https://github.com/IndoNLP/indonlu), [teacher card](https://huggingface.co/0xcynyx/ner-roberta-large-bahasa-indonesia-finetuned), [teacher API](https://huggingface.co/api/models/0xcynyx/ner-roberta-large-bahasa-indonesia-finetuned), [API repo compression](https://api.github.com/repos/0xcynyx/ner-app-gradio), [runtime MIT v1.20.1](https://raw.githubusercontent.com/microsoft/onnxruntime/v1.20.1/LICENSE), [T5 Tiny API](https://huggingface.co/api/models/mesolitica/ner-t5-tiny-standard-bahasa-cased). Pemerhatian `license: null` bermaksud lesen tidak dinyatakan di lokasi itu; bukan keputusan undang-undang tentang pemilikan atau kesahan.

## Mengapa angka penerbit tidak cukup

Penerbit mini sendiri menyatakan skor penilaiannya mengukur persetujuan dengan teacher pada data sejenis, bukan benchmark bebas. Ia tidak membuktikan ketepatan nama Malaysia, singkatan klinikal, campur bahasa atau rekod sekolah. Penerbit turut mengesyorkan gabungan pola untuk data berstruktur. Oleh itu nombor card tidak boleh dilabel sebagai “ketepatan SafePrompt Malaysia”. [Card dan batas mini](https://huggingface.co/0xcynyx/ner-pii-indonesian-mini).

Kajian **MYNER** menawarkan data NER Melayu dengan PERSON/LOCATION/ORGANIZATION, dibina daripada berita dan pemindahan label bahasa serumpun. Ini rujukan reka bentuk dan batas rentang, bukannya korpus PII pendidikan/kesihatan. Lesen artikel tidak automatik memberikan lesen korpus berita. Jangan import ayatnya ke library sehingga lesen dataset serta teks sumber disahkan. [Kajian asal MYNER](https://arxiv.org/abs/2109.01293), [butiran sumber dalam paper](https://arxiv.org/pdf/2109.01293).

Kajian **Malaysian English News** menunjukkan nilai anotasi khusus variasi Malaysian English dan menyelesaikan pertikaian label melalui adjudikasi pakar. Kita boleh mengambil kaedah semakan itu, tetapi tidak menyamakan skor berita dengan keupayaan mengenal pasti rekod peribadi. Lesen/izin dataset mesti diperiksa berasingan sebelum mengambil data. [Kajian asal MEN](https://aclanthology.org/2024.lrec-main.959/).

## Pelan latihan dan penilaian yang dicadangkan

1. **Bekukan baseline.** Simpan hash model, tokenizer, rules dan commit/salinan kod; ukur rules sahaja, PER model sahaja dan gabungan. Model yang tidak diubah tetapi rules berubah mesti dilaporkan sebagai pembaikan rules.
2. **Semak gold secara manusia.** Gunakan `ANNOTATION.md`: entiti, sempadan tepat, hubungan konteks dan tindakan ialah perkara berasingan. Semak semua seed sebelum fine-tuning. Contoh sintetik yang disemak AI sahaja kekal draf, bukan benchmark emas.
3. **Pisahkan keluarga sebelum mengembangkan contoh.** Ayat sama dengan nama diganti, pasangan positif/negatif, ejaan rosak dan paraphrase satu templat kekal satu split. Bekukan train/dev/test dengan seed; sisihkan juga nama/permukaan baharu dalam ujian khas. Split kumpulan membantu, tetapi ujian persamaan masih diperlukan. Jangan gunakan semula test untuk memilih rules berulang kali. [GroupShuffleSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupShuffleSplit.html).
4. **Sediakan token alignment.** Simpan span UTF-16 asli untuk extension dan tukar secara jelas kepada indeks code point apabila pipeline Python memerlukannya; emoji/combining marks mesti diuji. Tukar kepada BIO melalui offset tokenizer, abaikan padding/special tokens dalam loss, dan tentukan polisi subword yang konsisten. Jangan truncate semua contoh panjang secara senyap. [Panduan token classification](https://huggingface.co/docs/transformers/tasks/token_classification).
5. **Mulakan calon kecil.** Kekalkan tokenizer/arkitektur dahulu untuk mengurangkan regresi. Person NER boleh kekal tugas utama; nombor/rahsia berstruktur gunakan rules; polisi konteks mengawal review. Tambah label HEALTH/CLASS hanya selepas ada data disemak yang mencukupi dan adapter/inference yang menyokong label itu. “Kenal asma” tidak sama dengan “asma ialah rekod pesakit ini”.
6. **Latih luar browser.** Gunakan checkpoint floating point dan persekitaran Python terasing, rekod parameter, versi, seed, data hash dan keputusan dev. Extension menerima pemberat inference sahaja; tiada fine-tuning menggunakan clipboard pengguna secara senyap. Tiada latihan dijalankan dalam tugasan library ini.
7. **Banding sebelum/selepas INT8.** Export ONNX dan uji logits/span PyTorch, ONNX FP32 dan INT8, kemudian WASM sebenar. Kuantisasi boleh mengubah ketepatan; bilangan parameter sahaja tidak memastikan saiz pakej atau RAM. [ONNX quantization](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html).
8. **Ukur keluaran pengguna.** Lapor exact span+type precision/recall/F1, bilangan span terlepas/palsu, per domain/jenis/gaya bahasa, kadar popup salah pada teks biasa, kadar review terlepas serta latensi cold/warm median/p95. Bagi masking, padanan separuh nama bukan kejayaan penuh. [seqeval dan strict IOB2](https://github.com/chakki-works/seqeval).
9. **Gate keluaran.** Calon mesti memperbaiki set ujian terkunci tanpa regresi besar pada teks biasa, memenuhi bajet pakej penuh maksimum 90 MB, dan lulus Chrome sebenar pada ChatGPT/Gemini/Claude. Tetapkan ambang kuantitatif selepas baseline dan jumlah contoh perkelas mencukupi; jangan pilih peratus sasaran tanpa denominator.

Keluarga ujian penting termasuk nama bin/binti/a/l/a/p/anak, singkatan dan gelaran, nama pendek, huruf kecil/semua besar, BM-English, jadual/tab/newline, kelas dinamakan tokoh, nama jalan/sekolah, ajaran kesihatan berbanding pesakit, identiti tidak langsung, dan data berada di dua sisi sempadan chunk. Liputan Jawi/Tamil/Mandarin memerlukan penilaian tokenizer dan contoh berlabel tambahan; jangan janjikan sokongan hanya kerana Unicode diterima.

Bajet 90 MB nampak munasabah sebagai sasaran kejuruteraan untuk model sekelas ALBERT mini berdasarkan artifak semasa, **bukan jaminan calon fine-tune**. Ukur ZIP dan saiz ekstrak termasuk runtime/tokenizer/notis; ukur RAM dan masa secara berasingan. Library rujukan/latihan tidak perlu dibundel dalam extension.

## Matriks sumber ringkas

| Sumber primer | Tujuan | Penggunaan dalam library |
|---|---|---|
| Card/API mini dan base, dipinkan di atas | Asal, bahasa, label, deklarasi lesen | Metadata/rujukan; tiada ayat latihan upstream disalin |
| Kod lokal `ai-core.mjs`, `ai-worker.js`, `ai-engine.mjs`, `safeprompt.js`, manifest, notis | Perilaku sebenar dan batas integration | Baseline yang hendak diuji |
| Repo compression penerbit | Asal kaedah span supervision dan quantization | Bacaan kaedah sahaja; tiada kod upstream diimport |
| Dokumentasi HF token classification | Penjajaran token/label dan latihan | Rujukan pipeline |
| scikit-learn grouped splits; seqeval | Split kumpulan dan ukuran sequence labels | Rujukan reka bentuk penilaian |
| ONNX Runtime quantization | Risiko kehilangan ketepatan dan pemeriksaan export | Rujukan gate model |
| MYNER; MEN | Konteks penyelidikan BM/Malaysian English dan anotasi | Rujukan sahaja; hak korpus belum disahkan |

Status akhir nota: provenance artifak lokal dan deklarasi lesen model/runtime telah diperiksa; hak semua komponen korpus/teacher belum lengkap. Penyelidikan dan rancangan penilaian tersedia. Model belum dilatih semula dan ketepatan produksi baharu belum dibuktikan.
