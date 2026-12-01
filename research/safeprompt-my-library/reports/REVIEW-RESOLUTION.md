# Tindakan daripada satu semakan draf

Tarikh: 12 Oktober 2026. Rujukan: ANNOTATION-REVIEW.md; laporan asal dikekalkan sebagai bukti semakan sebelum pembetulan.

| Dapatan | Tindakan |
|---|---|
| Atribut peribadi dimasking secara menyeluruh | HEALTH/EDUCATION/FAMILY dan kewangan atribut ditanda `review`; expected_mask mengekalkannya untuk semakan. expected_strict_mask menyediakan profil ketat. Baseline mengukur privacy targets, bukan memaksa satu polisi mask |
| Template placeholder/borang kosong hampir sama | Contoh test yang hampir berulang merentas domain diganti dengan panduan umum yang berbeza. Family split dan pendua normalisasi disahkan. Persamaan semantik umum masih mungkin; tidak didakwa set buta sempurna |
| Role penjaga ambigu | Ayat diubah kepada `Penjaga: ...; e-mel penjaga ...` |
| Gelaran tidak konsisten | Cikgu/Puan diletakkan di luar PERSON; protokol menetapkan aturan itu |
| Private-key boundary | Seluruh blok header/material/footer menjadi SECRET, bukan material sahaja |

Validator dan baseline dijalankan semula selepas pembetulan. Tiada gold diubah kerana ramalan model; perubahan berpunca daripada polisi/batas anotasi yang disemak. Tiada extension/model diubah. Semakan pakar manusia masih belum dilakukan.
