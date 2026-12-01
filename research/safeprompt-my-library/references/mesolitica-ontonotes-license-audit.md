# Audit asal-usul dan lesen ms-ontonotes5-augmentation

Tarikh semakan: 13 Oktober 2026. Skop: metadata, senarai fail, dokumentasi pencipta dan perjanjian sumber asal; tiada latihan atau muat turun korpus penuh.

## Keputusan

**HOLD untuk latihan model yang akan diedarkan dalam TaipJe.** Kesesuaian teknikal NER tidak menyelesaikan hak penggunaan. Tiada lesen eksplisit ditemui pada snapshot dataset. Hubungan dengan OntoNotes ialah risiko asal-usul yang perlu dijelaskan, bukan bukti bahawa setiap baris melanggar hak.

## Fakta yang disahkan

- API Hugging Face melaporkan revision `d1909b5395941509949b1f06ef7229679225330e`, `cardData: null`, hanya tag `region:us`, dan tujuh fail: `.gitattributes` serta enam fail JSON `augmentation-{fac,gpe,language,norp,org,product}-ontonotes5.json`. Tiada README, LICENSE atau fail provenance dalam snapshot tersebut. [Metadata API](https://huggingface.co/api/datasets/mesolitica/ms-ontonotes5-augmentation), [pokok fail dipin](https://huggingface.co/datasets/mesolitica/ms-ontonotes5-augmentation/tree/d1909b5395941509949b1f06ef7229679225330e).
- Halaman dataset menyatakan tiada dataset card. Pratonton mengandungi pasangan token-label dan teks seperti Presiden Clinton; viewer gagal menyatukan kolum train/test. Ini bukan kenyataan lesen. [Halaman dataset](https://huggingface.co/datasets/mesolitica/ms-ontonotes5-augmentation).
- Notebook Malaya `session/entities-ontonotes5/albert-tiny.ipynb` menggunakan prefix Backblaze `malay-dataset/tagging/ontonotes5/`, membaca `ontonotes5-train-test.json` dan fail `augmentation-*-ontonotes5.json`. Beberapa basename sepadan dengan dataset HF, tetapi notebook ini sahaja tidak mengesahkan kandungan semua fail HF atau kaedah pembinaannya. [Notebook pencipta](https://github.com/malaysia-ai/malaya/blob/master/session/entities-ontonotes5/albert-tiny.ipynb).
- LICENSE Malaya ialah MIT untuk software dan dokumentasi berkaitan. Ia tidak memberikan bukti geran semula hak korpus pihak ketiga. [LICENSE Malaya](https://github.com/malaysia-ai/malaya/blob/master/LICENSE).
- Katalog rasmi OntoNotes Release 5.0, LDC2013T19, menyenaraikan English, Mandarin/Chinese dan Arabic, pelbagai sumber teks, pemegang hak cipta pihak ketiga dan **LDC User Agreement for Non-Members**. [Katalog LDC](https://catalog.ldc.upenn.edu/LDC2013T19).
- Perjanjian bukan ahli yang dipautkan katalog mengehadkan penggunaan kepada pendidikan linguistik, penyelidikan dan pembangunan teknologi bukan komersial. Jika penggunaan menghasilkan produk komersial, ia mensyaratkan keahlian For-Profit dan bayaran berkaitan sebelum pelepasan. Edaran data ke luar kumpulan penyelidikan turut dihadkan, dengan pengecualian petikan terhad dalam laporan penyelidikan. PDF berjaya dimuat turun melalui HTTPS dan dibaca secara lokal selepas alat web gagal fetch. [PDF rasmi](https://catalog.ldc.upenn.edu/license/ldc-non-members-agreement.pdf). Salinan bukti lokal: `ldc-non-members-agreement.pdf` dalam folder ini.

## Inferens dan perkara belum disahkan

Nama fail, notebook dan pratonton memberikan petunjuk kuat hubungan pemprosesan/augmentation dengan OntoNotes. Namun, belum ada manifest per baris, penerangan terjemahan, lesen pembekal yang diterima uploader, atau geran edaran yang menunjukkan sama ada semua, sebahagian atau tiada baris tertentu merupakan bahan terbitan OntoNotes. **Jangan menyatakan keseluruhan dataset terbukti terjemahan OntoNotes.**

Tiada bukti diperiksa bahawa uploader mempunyai atau tidak mempunyai kebenaran tambahan; ketiadaan metadata ialah ketidakpastian, bukan tuduhan. Tiada kesimpulan bahawa semua model terlatih ialah salinan/derivative corpus dari sudut undang-undang. Perjanjian sumber membuat produk hasil penggunaan relevan, maka kebenaran model deployment perlu disahkan secara khusus.

TaipJe percuma untuk komuniti tidak secara automatik menentukan status bukan komersial atau memberi hak pengedaran dataset/model. Semakan ini ialah keputusan pemerolehan teknikal, bukan keputusan undang-undang menyeluruh.

## Maklumat diperlukan sebelum GO

1. Lesen eksplisit untuk revision HF ini: latihan, transformasi, penyimpanan dalaman, edaran dataset dan model terlatih—bezakan setiap hak.
2. Manifest provenance per fail/baris dan pipeline: sumber asal, terjemahan, pertukaran entiti, output sintetik, servis yang digunakan dan terma servis pada masa pembinaan.
3. Jika menggunakan teks/anotasi OntoNotes: bukti asas kebenaran untuk terjemahan/augmentation, pemuatan semula di HF, pengguna downstream dan model terlatih dalam extension percuma atau komersial.
4. Syarat atribusi, notices, sekatan, yuran dan sama ada hak diberikan kepada pengguna downstream tanpa kontrak lain.
5. Jika provenance bercampur: senarai subset yang dibenarkan dan cara menapisnya secara boleh ulang.

Cadangan praktikal: teruskan audit sampel/metadata; tangguh latihan dan edaran berdasarkan korpus ini sehingga hak jelas. Library sintetik TaipJe yang ditulis sendiri boleh berkembang sementara itu; kekalkan log provenance dan ujian berasingan. Jangan menghubungi pembekal atau menerbitkan isu bagi pihak CikguIK tanpa arahan.
