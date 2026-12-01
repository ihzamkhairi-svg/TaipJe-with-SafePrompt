# Baseline SafePrompt 0.1.21

Tarikh semakan: 12 Oktober 2026. Semua label ialah draf sintetik. Ini ukuran lokal pada polisi cadangan, bukan ketepatan nasional atau UAT Chrome. Rentang mask + atribut review diukur sebagai privacy targets. Profil mask identiti dan profil ketat berasingan; runtime semasa menyamarkan semua findings.

| Set | Kaedah | TP | FP | FN | Precision | Recall | F1 | Popup pada allow | Terlepas review |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| all (144) | rules | 72 | 3 | 91 | 96.0% | 44.2% | 60.5% | 2/59 | 34/85 |
| all (144) | hybrid | 112 | 43 | 51 | 72.3% | 68.7% | 70.4% | 11/59 | 10/85 |
| train (84) | rules | 55 | 2 | 46 | 96.5% | 54.5% | 69.6% | 2/33 | 14/51 |
| train (84) | hybrid | 76 | 25 | 25 | 75.2% | 75.2% | 75.2% | 6/33 | 3/51 |
| dev (24) | rules | 11 | 1 | 12 | 91.7% | 47.8% | 62.9% | 0/9 | 6/15 |
| dev (24) | hybrid | 15 | 8 | 8 | 65.2% | 65.2% | 65.2% | 2/9 | 4/15 |
| test (36) | rules | 6 | 0 | 33 | 100.0% | 15.4% | 26.7% | 0/17 | 14/19 |
| test (36) | hybrid | 21 | 10 | 18 | 67.7% | 53.8% | 60.0% | 3/17 | 3/19 |
| education (48) | rules | 27 | 2 | 25 | 93.1% | 51.9% | 66.7% | 0/21 | 10/27 |
| education (48) | hybrid | 36 | 18 | 16 | 66.7% | 69.2% | 67.9% | 4/21 | 1/27 |
| daily (48) | rules | 34 | 1 | 19 | 97.1% | 64.2% | 77.3% | 2/19 | 6/29 |
| daily (48) | hybrid | 45 | 13 | 8 | 77.6% | 84.9% | 81.1% | 7/19 | 2/29 |
| health (48) | rules | 11 | 0 | 47 | 100.0% | 19.0% | 31.9% | 0/19 | 18/29 |
| health (48) | hybrid | 31 | 12 | 27 | 72.1% | 53.4% | 61.4% | 0/19 | 7/29 |

Muat model: 474 ms; median contoh: 68 ms; p95: 113 ms; satu thread. Hasil Node/WASM pada komputer ini sahaja; tidak termasuk paste/UI/queue Chrome.

## Mengikut label (gabungan semua split)

| Label | Gold | TP | FP | FN |
|---|---:|---:|---:|---:|
| PERSON | 68 | 59 | 42 | 9 |
| MY_ID | 6 | 5 | 0 | 1 |
| PHONE | 7 | 7 | 0 | 0 |
| EMAIL | 10 | 10 | 0 | 0 |
| ADDRESS | 5 | 3 | 1 | 2 |
| SECRET | 10 | 7 | 0 | 3 |
| RECORD_ID | 8 | 4 | 0 | 4 |
| FINANCIAL | 5 | 3 | 0 | 2 |
| HEALTH | 30 | 8 | 0 | 22 |
| EDUCATION | 11 | 3 | 0 | 8 |
| FAMILY | 3 | 3 | 0 | 0 |

NER nama sahaja (adapter PER, termasuk tokoh yang dikekalkan): TP 62, FP 60, FN 9; precision 50.8%, recall 87.3%. Perbezaan skor ini dengan PERSON-mask menunjukkan kesan rules dan polisi privasi.

## Kes yang perlu diperiksa

- **education-student-fields-2** (train): TP 2, FP 2, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-student-fields-3** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-class-history-3** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-class-history-4** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-pbd-tp-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-pbd-tp-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-pbd-tp-4** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-discipline-counselling-1** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-discipline-counselling-2** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-rpi-support-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-attendance-table-1** (train): TP 0, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-attendance-table-2** (train): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-attendance-table-3** (train): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-names-format-1** (dev): TP 0, FP 2, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-names-format-4** (dev): TP 0, FP 2, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-school-linkage-1** (dev): TP 0, FP 0, FN 0; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-school-linkage-2** (dev): TP 1, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-school-linkage-3** (dev): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-prose-student-1** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-prose-student-2** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-prose-student-3** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-headings-negative-3** (test): TP 0, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-record-guidance-3** (test): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-identity-labels-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-contact-address-3** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-credentials-2** (train): TP 3, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-private-finance-2** (train): TP 1, FP 0, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-forms-placeholders-1** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-forms-placeholders-3** (train): TP 0, FP 0, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-forms-placeholders-4** (train): TP 0, FP 2, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-unicode-format-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-informal-mixed-3** (dev): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-numbers-context-1** (dev): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-numbers-context-2** (dev): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-public-names-1** (test): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-public-names-2** (test): TP 0, FP 2, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-public-names-3** (test): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-public-names-4** (test): TP 0, FP 2, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **daily-secrets-prose-1** (test): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **daily-secrets-prose-2** (test): TP 0, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-patient-fields-2** (train): TP 2, FP 3, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-general-education-3** (train): TP 1, FP 0, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-self-disclosure-1** (train): TP 0, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-self-disclosure-2** (train): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-self-disclosure-3** (train): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-appointments-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-appointments-2** (train): TP 0, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-appointments-4** (train): TP 0, FP 0, FN 0; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-next-of-kin-1** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-next-of-kin-2** (train): TP 3, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-labs-medication-1** (train): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-labs-medication-2** (train): TP 1, FP 2, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-negation-history-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-negation-history-2** (train): TP 0, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-negation-history-3** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-mental-health-2** (dev): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-dental-dependent-1** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-dental-dependent-2** (dev): TP 0, FP 0, FN 2; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-clinical-prose-1** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-clinical-prose-2** (test): TP 1, FP 0, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-clinical-prose-3** (test): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-multirecord-1** (test): TP 2, FP 0, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-multirecord-2** (test): TP 1, FP 1, FN 3; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-privacy-context-1** (test): TP 0, FP 0, FN 0; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **health-privacy-context-4** (test): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.

## Batas ukuran

- Synthetic draft labels, no human adjudication
- Test has now been observed; not a blind gold benchmark
- Exact privacy-target spans count mask and review attributes; not pure NER accuracy
- Default corpus mask preserves review attributes; strict mask redacts them. Current runtime always masks detected findings.
- Warnings include existing completeness warnings; a mismatch may be a policy difference
- No Chrome integration test or real-device timing
- No model training or extension changes
