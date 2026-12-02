# Kredit (Attribution)

TaipJe with SafePrompt dibina dengan [ILMUcode](https://ilmucode.ai) sebagai
agen pembangunan utama semasa Build Week (1–2 Disember 2026). Segala kod
produksi (sistem pintasan `/`, sandaran automatik, rules SafePrompt Malaysia,
integrasi 10 laman AI, suite 145 ujian) ditulis dan disemak melalui sesi
ILMUcode; sejarah komit repo ini merekodkannya.

## AI yang terlibat dalam penghasilan

| Peranan | Alat |
|---|---|
| Ejen pembangunan utama (kod, ujian, debug) | **ILMUcode** |
| Ujian & automasi Chrome sebenar — pemasangan extension, UAT tangan, dan pengesanan browser yang ILMUcode tidak dapat laksanakan sendiri | ChatGPT / Codex (OpenAI) |
| Draf awal 0.1.x, model ONNX & penyelidikan awal (sebelum Build Week, oleh CikguIK) | ChatGPT (OpenAI) |
| Model NER untuk bantuan pengesanan nama | `0xcynyx/ner-pii-indonesian-mini` (MIT), berasaskan `indobenchmark/indobert-lite-base-p1` (MIT) — notis penuh dalam `extension/licenses/` |

Kod sumber 0.1.30 baseline diwarisi daripada kerja pra-Build-Week CikguIK
bersama ChatGPT dan diserahkan melalui pakej handoff; bahagian substantif
(0.2.0 hingga 0.6.0 — sandaran automatik, rules konteks Malaysia, perluasan
laman, pembetulan UAT) dibina sepenuhnya dalam tempoh Build Week dengan
ILMUcode, sementara ChatGPT/Codex menyokong ujian Chrome sebenar (pemasangan
Load unpacked, UAT, automasi browser) yang memerlukan capaian browser langsung.
Sejarah komit mencerminkan pembahagian ini.

## Komponen pihak ketiga dalam pakej extension

| Komponen | Lesen | Notis |
|---|---|---|
| `ner-pii-indonesian-mini` (model ONNX + tokenizer) | MIT (pengarang) | `extension/licenses/MODEL-CARD.md`, `MODEL-NOTICE.txt` |
| `indobert-lite-base-p1` (model asas) | MIT | `extension/licenses/BASE-MODEL-CARD.md` |
| ONNX Runtime Web 1.20.1 (`vendor/`) | MIT + notis pihak ketiga | `extension/licenses/ONNXRuntime-LICENSE.txt`, `ONNXRuntime-ThirdPartyNotices.txt` |

## Kemahiran & aliran kerja

| Komponen | Sumber | Lesen |
|---|---|---|
| EGM skills (elephant-goldfish-model) | google/elephant-goldfish-model | Apache-2.0 |
| chrome-extensions & modern-web-guidance skills | GoogleChrome/modern-web-guidance | Apache-2.0 |
| retrieving-developer-knowledge skill | google/skills | Apache-2.0 |

Ketiga-tiga set kemahiran dipasang sebagai sebahagian persekitaran kerja
ILMUcode (folder `.agents/`), digunakan semasa pembangunan; ia bukan sebahagian
pakej extension yang diedarkan.

## Aset

- Ikon dan avatar CikguIK — milik pemilik projek.

*Lesen keseluruhan projek belum dipilih oleh pemilik; lihat `LICENSE.md`.*
