# Semakan anotasi — satu pass

Tarikh: 12 Oktober 2026. Skop: `data/scenarios.mjs`, `ANNOTATION.md`, pembina ID/split dan sampel JSONL. Status: semakan konsistensi draf oleh agent, belum semakan pakar pendidikan/klinikal. Tiada dataset atau extension diubah dalam semakan ini.

## Keputusan

Struktur entiti berasingan daripada tindakan, rentang UTF-16, alias neutral, status sintetik dan pengasingan mengikut family adalah asas yang baik. **Polisi mask semua atribut klinikal/pendidikan patut diperhalus sebelum label ini menjadi sasaran latihan atau ukuran kelulusan produk.** Pengesanan atribut sensitif tidak semestinya bermakna atribut tersebut mesti dipadam daripada soalan yang pengguna mahu tanya.

## Dapatan material

| Keutamaan | Contoh / family | Masalah | Pembetulan minimum yang dicadangkan |
|---|---|---|---|
| P1 sebelum menetapkan gold/polisi produk | `health-self-disclosure-1`, `health-self-disclosure-2`, `health-labs-medication-1`, `education-pbd-tp-2`, `education-rpi-support-1` | Semua diagnosis, keputusan klinikal, markah dan intervensi ditanda `mask`. Dalam ayat meminta susun soalan doktor atau intervensi, hasil penyamaran kehilangan maklumat utama. Contohnya keadaan kesihatan diganti alias walaupun tiada nama/ID; label ini sah sebagai pilihan privasi ketat tetapi bukan satu-satunya jawapan betul. Ia juga memperluas sasaran daripada penyamaran identiti kepada pembuangan kandungan sensitif. | Kekalkan label `HEALTH`/`EDUCATION`/`FAMILY` untuk pengesanan. Jadikan lalai `retain` + `expected_ui: review` untuk atribut yang diperlukan tugas, sambil `PERSON`/ID/hubungan/alamat disamarkan. Rationale mesti menyatakan semakan pendedahan dan risiko pengenalan semula. Jika mahu mod ketat, simpan polisi itu sebagai profil jelas dan ukur berasingan; jangan campur dua polisi sebagai satu gold. |
| P2 sebelum latihan dan laporan holdout | Train `daily/forms-placeholders` berbanding test `education/anonymised-templates`, `health/privacy-context`; train `health/patient-fields` contoh 4 berbanding test `health/multirecord` contoh 3 | Family berlainan masih berkongsi pola borang kosong dan placeholder yang sangat hampir. Pengasingan family mengelakkan family ID bersilang, tetapi tidak semestinya mengelakkan template yang sama muncul dalam train/test. Ini bukan bukti latihan telah bocor kerana model belum dilatih, namun test boleh menjadi terlalu mudah selepas fine-tuning. | Tambah audit keluarga template merentas domain; satukan contoh kosong/placeholder yang hampir sama dalam satu split, atau tahan bentuk bahasa/struktur baharu sepenuhnya untuk set buta kemudian. Jangan mendakwa split ini bebas kebocoran template hanya kerana family ID berbeza. |
| P2 sebelum mengesahkan role gold | `education-guardian-aid-2` | “Penjaga murid Rani a/p Kumar boleh dihubungi…” boleh dibaca sebagai penjaga kepada murid bernama Rani, bukan penjaga bernama Rani. Role `guardian` dibuat terlalu pasti walaupun teks ambigu. | Tukar ayat kepada “Nama penjaga murid: Rani a/p Kumar …” atau gunakan role `unspecified` dan adjudikasi; entiti nama itu tetap relevan. |
| P2 sebelum boundary gold digunakan | `education-headings-negative-3` berbanding contoh lain | Rentang `PERSON` memasukkan gelaran `Cikgu` dan `Puan`, sedangkan kebanyakan contoh melabel nama sahaja. `ANNOTATION.md` belum menetapkan sama ada gelaran termasuk; exact-match boleh menghukum keluaran yang telah menyamarkan keseluruhan nama tanpa gelaran. | Tetapkan satu aturan: lebih mudah gelaran di luar span, nama penuh di dalam. Jika gelaran termasuk untuk kes tertentu, jelaskan dan konsistenkan dengan semua peranan. Jangan masukkan label medan atau kata tugas ke dalam nama. |

## Jawapan khusus: adakah masking semua atribut klinikal terlalu agresif?

**Ya, untuk aliran default yang bertujuan mengekalkan kegunaan prompt.** Atribut seperti penyakit/dos/keputusan makmal boleh menjadi perkara yang memang ingin dibincangkan. Membuang semuanya bukan ukuran tunggal keberkesanan SafePrompt. Sebaliknya, membuang nama sahaja juga tidak menjamin anonim kerana umur, lokasi, kelas, tarikh dan kejadian jarang boleh mengenal pasti seseorang.

Representasi minimum yang serasi dengan schema semasa:

```text
Teks: Saya baru disahkan menghidap darah tinggi. Bantu susun soalan untuk doktor.
Entiti: darah tinggi -> HEALTH, action=retain
expected_ui: review
rationale: Pendedahan kesihatan peribadi; semak sebelum guna, tiada identiti langsung untuk disamarkan.
```

```text
Teks: Nama pesakit: Hana binti Hamid. Diagnosis: diabetes jenis 2.
PERSON: mask
HEALTH: retain
expected_ui: review
rationale: Samarkan nama dan semak baki konteks sebelum menggunakan diagnosis dalam prompt.
```

Ini cadangan polisi produk yang perlu dipilih secara sengaja, bukan dakwaan diagnosis sentiasa selamat dikekalkan. Kes tanpa nama tetapi boleh dikenal pasti secara gabungan tetap `review`. `expected_mask` tidak boleh dilabel sebagai teks yang sudah selamat atau anonim.

## Had liputan yang perlu disebut, bukan alasan membuang seed

- `MY_ID` kebanyakannya nombor sifar yang dilabel, `SECRET` kebanyakannya token `DEMO_…`, dan e-mel `example.test`. Ini baik untuk keselamatan data sintetik tetapi belum mewakili kepelbagaian format nombor/token sebenar. Perlukan fixture sintetik format-realistik yang disahkan tidak aktif, dengan provenance; jangan menggunakan rahsia aktif atau dakwa nombor rawak pasti tidak dimiliki sesiapa.
- Private-key contoh menguji bahan antara delimiter sahaja; bukan pengesahan bahawa kunci sah dapat dikesan. Teks kosong, placeholder dan nasihat “jangan kongsi OTP” telah dibezakan dengan munasabah.
- `class-history` betul memisahkan kelas daripada orang; `school-linkage` dan kes pesakit unik betul menggunakan `review` tanpa mereka nama. HEALTH dalam poster umum sudah `retain`/allow; ini pasangan negatif yang perlu dikekalkan.
- HEALTH dalam sejarah/penafian masih boleh menjadi rekod peribadi; jangan bertukar kepada allow hanya kerana ada perkataan “tidak”.
- Ukuran perlu dipisahkan: ketepatan rentang identiti untuk masking; ketepatan pengesanan atribut; ketepatan keputusan review/allow. Satu skor mask gabungan tidak menerangkan semua tiga perkara ini.

## Penutup semakan

Tiada sebab menghentikan penyediaan library draf. Selesaikan keputusan polisi P1 dan kekaburan role/boundary sebelum fine-tuning; kelompokkan semula template hampir sama sebelum membuat tuntutan prestasi holdout. Kemudian semakan manusia domain diperlukan. Tiada pas semakan kedua dilakukan.
