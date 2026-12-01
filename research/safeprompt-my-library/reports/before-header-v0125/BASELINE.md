# Baseline SafePrompt 0.1.24

Tarikh semakan: 17 Oktober 2026. Semua label ialah draf sintetik. Ini ukuran lokal pada polisi cadangan, bukan ketepatan nasional atau UAT Chrome. Rentang mask + atribut review diukur sebagai privacy targets. Profil mask identiti dan profil ketat berasingan; runtime semasa menyamarkan semua findings.

| Set | Kaedah | TP | FP | FN | Precision | Recall | F1 | Popup pada allow | Terlepas review |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| all (264) | rules | 127 | 4 | 161 | 96.9% | 44.1% | 60.6% | 3/119 | 57/145 |
| all (264) | hybrid | 191 | 68 | 97 | 73.7% | 66.3% | 69.8% | 18/119 | 12/145 |
| train (156) | rules | 90 | 2 | 87 | 97.8% | 50.8% | 66.9% | 3/69 | 28/87 |
| train (156) | hybrid | 126 | 41 | 51 | 75.4% | 71.2% | 73.3% | 11/69 | 3/87 |
| dev (48) | rules | 23 | 0 | 25 | 100.0% | 47.9% | 64.8% | 0/21 | 9/27 |
| dev (48) | hybrid | 31 | 11 | 17 | 73.8% | 64.6% | 68.9% | 3/21 | 4/27 |
| test (60) | rules | 14 | 2 | 49 | 87.5% | 22.2% | 35.4% | 0/29 | 20/31 |
| test (60) | hybrid | 34 | 16 | 29 | 68.0% | 54.0% | 60.2% | 4/29 | 5/31 |
| education (168) | rules | 80 | 3 | 97 | 96.4% | 45.2% | 61.5% | 1/81 | 33/87 |
| education (168) | hybrid | 114 | 43 | 63 | 72.6% | 64.4% | 68.3% | 11/81 | 3/87 |
| daily (48) | rules | 35 | 1 | 18 | 97.2% | 66.0% | 78.7% | 2/19 | 6/29 |
| daily (48) | hybrid | 46 | 13 | 7 | 78.0% | 86.8% | 82.1% | 7/19 | 2/29 |
| health (48) | rules | 12 | 0 | 46 | 100.0% | 20.7% | 34.3% | 0/19 | 18/29 |
| health (48) | hybrid | 31 | 12 | 27 | 72.1% | 53.4% | 61.4% | 0/19 | 7/29 |

Muat model: 371 ms; median contoh: 68 ms; p95: 109 ms; satu thread. Hasil Node/WASM pada komputer ini sahaja; tidak termasuk paste/UI/queue Chrome.

## Mengikut label (gabungan semua split)

| Label | Gold | TP | FP | FN |
|---|---:|---:|---:|---:|
| PERSON | 135 | 125 | 66 | 10 |
| MY_ID | 6 | 5 | 0 | 1 |
| PHONE | 12 | 12 | 0 | 0 |
| EMAIL | 12 | 12 | 0 | 0 |
| ADDRESS | 5 | 3 | 1 | 2 |
| SECRET | 11 | 8 | 0 | 3 |
| RECORD_ID | 11 | 4 | 0 | 7 |
| FINANCIAL | 9 | 4 | 0 | 5 |
| HEALTH | 37 | 9 | 0 | 28 |
| EDUCATION | 43 | 6 | 1 | 37 |
| FAMILY | 7 | 3 | 0 | 4 |

NER nama sahaja (adapter PER, termasuk tokoh yang dikekalkan): TP 113, FP 105, FN 26; precision 51.8%, recall 81.3%. Perbezaan skor ini dengan PERSON-mask menunjukkan kesan rules dan polisi privasi.

## Kes yang perlu diperiksa

- **education-student-fields-2** (train): TP 2, FP 2, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-student-fields-3** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-class-history-3** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-class-history-4** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-pbd-tp-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-pbd-tp-4** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-discipline-counselling-1** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-discipline-counselling-2** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-rpi-support-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-attendance-table-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-attendance-table-2** (train): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-names-format-4** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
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
- **education-exp-table-tabs-1** (train): TP 2, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-table-csv-1** (train): TP 1, FP 0, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-table-csv-2** (train): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-table-empty-cells-1** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-table-empty-cells-2** (train): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-name-short-connectors-2** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-name-short-connectors-3** (train): TP 0, FP 4, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-name-single-lower-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-name-single-lower-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-pbd-prose-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-pbd-prose-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-pbd-prose-4** (train): TP 0, FP 2, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-pbd-comments-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-pbd-comments-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-uasa-individual-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-uasa-individual-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-uasa-individual-4** (train): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-attendance-prose-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-attendance-prose-2** (train): TP 0, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-attendance-reasons-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-attendance-reasons-2** (train): TP 1, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-guardian-contacts-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-guardian-custody-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-guardian-custody-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-aid-eligibility-1** (train): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-aid-eligibility-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-aid-bank-1** (train): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-aid-bank-2** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-discipline-incident-1** (train): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-discipline-incident-2** (train): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-discipline-incident-4** (train): TP 0, FP 0, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-bullying-multiple-1** (train): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-bullying-multiple-2** (train): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-bullying-multiple-3** (train): TP 0, FP 2, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-counselling-confidence-1** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-counselling-confidence-2** (dev): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-rpi-functional-1** (dev): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-rpi-functional-2** (dev): TP 1, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-health-school-1** (dev): TP 2, FP 1, FN 0; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-health-school-2** (dev): TP 0, FP 2, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-learning-support-1** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-school-identifiers-1** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-school-identifiers-2** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-school-identifiers-3** (dev): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.
- **education-exp-account-delima-2** (dev): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-whatsapp-short-1** (test): TP 2, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-whatsapp-short-2** (test): TP 0, FP 0, FN 2; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-cross-sentence-1** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-cross-sentence-2** (test): TP 1, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-same-name-different-role-1** (test): TP 2, FP 0, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-indirect-unique-1** (test): TP 0, FP 0, FN 1; UI allow, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-indirect-unique-2** (test): TP 0, FP 2, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-class-figure-contrast-1** (test): TP 1, FP 1, FN 1; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-class-figure-contrast-2** (test): TP 0, FP 1, FN 2; UI review, jangkaan review. Lihat spans dan warnings dalam baseline.json.
- **education-exp-class-figure-contrast-3** (test): TP 0, FP 1, FN 0; UI review, jangkaan allow. Lihat spans dan warnings dalam baseline.json.

## Batas ukuran

- Synthetic draft labels, no human adjudication
- Test has now been observed; not a blind gold benchmark
- Exact privacy-target spans count mask and review attributes; not pure NER accuracy
- Default corpus mask preserves review attributes; strict mask redacts them. Current runtime always masks detected findings.
- Warnings include existing completeness warnings; a mismatch may be a policy difference
- No Chrome integration test or real-device timing
- No model training or extension changes
