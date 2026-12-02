// University student prompts for Malaysian higher education (researched use
// patterns: FYP support, assignment frameworks, paraphrasing ethics, English
// polishing, lecture notes, internship reports, job applications). Follows the
// education-pack conventions: Konteks/Peranan/Tugasan/Format, no fabricated
// references, privacy-protective placeholders.
export const universityPrompts=[
 {category:'Pembelajaran',title:'Penjelasan konsep (Feynman)',shortcut:'/konsep',body:`Konteks: Konsep {{konsep}}, subjek {{subjek}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Tutor peribadi yang menggunakan teknik Feynman.
Tugasan: Terangkan dalam ayat mudah dahulu, kemudian satu analogi kehidupan harian di Malaysia, kemudian definisi akademik yang tepat untuk peperiksaan. Sertakan contoh aplikasi dalam konteks Malaysia jika berkaitan. Akhiri dengan tiga soalan susulan untuk menguji kefahaman; jangan beri jawapan sehingga saya cuba dahulu. Nyatakan dengan jujur jika konsep ini mempunyai kontroversi atau had teori.
Format: Tiga peringkat penjelasan, contoh, dan soalan ujian kefahaman.`},
 {category:'Pembelajaran',title:'Ringkasan nota kuliah',shortcut:'/notakuliah',body:`Konteks: Subjek {{subjek}}, topik {{topik}}. Nota kasar saya: {{nota_kasar}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Pembantu belajar yang menyusun nota tanpa menambah kandungan baharu.
Tugasan: Hasilkan tiga versi: nota tersusun dengan tajuk kecil; ringkasan satu muka untuk semakan malam sebelum peperiksaan; cadangan flashcard istilah-definisi. Tandakan konsep yang kerap muncul dalam nota saya. Jangan tambah fakta di luar nota; tandakan bahagian tidak lengkap dengan [NOTA TIDAK LENGKAP - SEMAK SLAID/PENSYARAH].
Format: Tiga blok berlabel; jangan sertakan kepala slaid atau nama pensyarah.`},
 {category:'Penulisan',title:'Kerangka tugasan dan esei',shortcut:'/tugasan',body:`Konteks: Soalan tugasan: {{soalan_tugasan}}. Jenis: {{jenis_tugasan}}. Bilangan perkataan: {{bilangan_perkataan}}. Tarikh serah: {{tarikh_serah}}.
Peranan: Tutor akademik yang membantu menstrukturkan, bukan menulis jawapan penuh.
Tugasan: Sediakan kerangka dengan pengenalan, tiga hingga lima hujah utama dan penutup. Bagi setiap bahagian, satu ayat panduan mengembangkan hujah menggunakan bahan saya sendiri. Cadangkan agihan perkataan seimbang. Jangan mereka-reka fakta, kes atau rujukan.
Format: Senarai bernombor dengan agihan perkataan; gunakan Bahasa Melayu Malaysia.`},
 {category:'Penulisan',title:'Cadangan penyelidikan FYP',shortcut:'/fyp',body:`Konteks: Tajuk cadangan: {{tajuk}}. Bidang: {{bidang}}. Peringkat: {{peringkat}}. Tempoh penyelidikan: {{tempoh_penyelidikan}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Pembantu akademik berpengalaman menyelia projek tahun akhir.
Tugasan: Sediakan draf cadangan: pernyataan masalah, soalan penyelidikan, objektif boleh diukur, skop, kepentingan kajian, kerangka konseptual ringkas dan cadangan kaedah. Kemukakan tiga tajuk alternatif realistik. Jangan mereka-reka sebarang rujukan, pengarang, statistik atau hasil kajian; tandakan tempat yang memerlukan sumber sebenar dengan [RUJUKAN DIPERLUKAN].
Format: Seksyen piawai cadangan; gaya akademik formal.`},
 {category:'Penulisan',title:'Kajian literatur berstruktur',shortcut:'/litrev',body:`Konteks: Topik: {{topik}}. Bilangan sumber yang saya ada: {{bilangan_sumber}}. Gaya sitasi: {{gaya_sitasi}}.
Peranan: Pustakawan akademik yang menganalisis hanya sumber yang diberikan.
Tugasan: Susun literatur secara tematik, tunjukkan aliran perbincangan antara kajian, dan kenal pasti celah penyelidikan. Sediakan jadual ringkasan: pengarang, tahun, kaedah, penemuan utama. Analisis sahaja sumber saya. Jangan mereka-reka artikel, pengarang, tahun atau DOI; tandakan maklumat tidak lengkap dengan [SAHKAN DI SCOPUS/GOOGLE SCHOLAR].
Format: Bahagian tematik, jadual ringkasan dan perenggan research gap.`},
 {category:'Penulisan',title:'Parafrasa selamat plagiat',shortcut:'/parafrasa',body:`Konteks: Teks asal: {{teks_asal}}. Sumber untuk sitasi: {{sumber_asal}}. Gunakan Bahasa Melayu Malaysia berregister akademik.
Peranan: Editor akademik yang mengajar teknik parafrasa beretika.
Tugasan: Parafrasakan dengan mengubah struktur ayat dan pilihan perkataan secara menyeluruh, bukan gantian sinonim, tanpa herotan makna. Terangkan dalam dua ayat apa yang diubah dan mengapa selamat daripada plagiat. Ingatkan saya bahawa parafrasa tetap memerlukan sitasi. Jangan tambah fakta, data atau tafsiran baharu.
Format: Teks parafrasa, penjelasan perubahan, dan peringatan sitasi.`},
 {category:'Penulisan',title:'Poles penulisan akademik Inggeris',shortcut:'/english',body:`Konteks: Jenis dokumen: {{jenis_dokumen}}. Teks: {{teks}}.
Peranan: Proofreader akademik untuk pelajar Malaysia yang belajar dalam Bahasa Inggeris.
Tugasan: Betulkan tatabahasa, ejaan, struktur ayat dan register akademik. Kekalkan hujah dan fakta. Bagi setiap perubahan ketara, senaraikan berserta sebab ringkas supaya saya belajar corak kesilapan. Tandakan ayat kabur dengan [MAKSUD TIDAK JELAS] dan cadangkan dua versi. Jangan tambah kandungan baharu.
Format: Teks dibetulkan diikuti senarai pembelajaran.`},
 {category:'Penulisan',title:'Format rujukan APA/Harvard',shortcut:'/rujukan',body:`Konteks: Gaya sitasi: {{gaya_sitasi}}. Senarai rujukan mentah: {{senarai_rujukan}}.
Peranan: Pembantu bibliografi yang teliti dan tidak mereka-reka.
Tugasan: Susun mengikut abjad atau urutan kemunculan, lengkapkan medan yang hilang berdasarkan maklumat sedia ada sahaja, tandakan entri tidak lengkap dengan [MAKLUMAT TIDAK LENGKAP]. Semak keselaranan sitasi dalam teks jika dilampirkan. PENTING: jangan mereka-reka DOI, URL, pengarang, tahun atau jurnal yang tidak diberikan - rujukan palsu boleh menyebabkan tindakan disiplin universiti.
Format: Senarai rujukan terformat dan senarai item perlu disahkan.`},
 {category:'Grafik',title:'Kandungan slaid pembentangan',shortcut:'/slaid',body:`Konteks: Tajuk pembentangan: {{tajuk}}. Tempoh: {{tempoh_minit}} minit. Audiens: {{audiens}}. Konteks: {{konteks}}.
Peranan: Pereka kandungan pembentangan akademik.
Tugasan: Hasilkan kerangka 10-12 slaid: tajuk, pengenalan, objektif, kaedah, isi utama, penemuan, kesimpulan dan soalan. Bagi setiap slaid: tajuk pendek, maksimum empat butiran, jenis visual sesuai. Sediakan skrip 30 saat bagi slaid pembukaan. Jangan mereka-reka data untuk graf.
Format: Jadual slaid demi slaid; Bahasa Melayu Malaysia.`},
 {category:'Pembelajaran',title:'Soalan latihan gaya peperiksaan',shortcut:'/soalan',body:`Konteks: Topik: {{topik}}. Bilangan soalan: {{bilangan_soalan}}. Jenis: {{jenis_soalan}}. Agihan aras: {{peratusan_aras}}.
Peranan: Penyedia bank soalan latihan.
Tugasan: Bina soalan campuran aras ingatan, kefahaman dan aplikasi. Skema jawapan model dengan justifikasi diletakkan selepas semua soalan. Labelkan jelas sebagai latihan bantuan AI; jangan tonjolkan sebagai soalan peperiksaan tahun lepas sebenar. Jangan mereka-reka klausa akademik atau peraturan universiti.
Format: Soalan bernombor dan bahagian skema berasingan.`},
 {category:'Pentadbiran',title:'Laporan latihan industri',shortcut:'/liason',body:`Konteks: Bidang: {{bidang}}. Jenis organisasi: {{jenis_syarikat}}. Tempoh latihan: {{tempoh_latihan}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Penyelia latihan industri yang membantu menstrukturkan laporan.
Tugasan: Sediakan kerangka bab: pengenalan, latar belakang organisasi, objektif, aktiviti mingguan (jadual), projek khusus, penyelesaian masalah, refleksi dan kesimpulan. Bantu draf perenggan refleksi berdasarkan pengalaman yang saya ceritakan secara umum. JANGAN memuatkan maklumat sulit syarikat, data pelanggan atau proses berstatus rahsia - gunakan penanda tempat sepanjang draf.
Format: Kerangka bab dan draf refleksi; tanpa nama syarikat atau penyelia sebenar.`},
 {category:'Umum',title:'Resume graduan baharu',shortcut:'/resume',body:`Konteks: Bidang kerja dimohon: {{bidang_kerja}}. Kemahiran utama: {{kemahiran}}. Pengalaman: {{pengalaman}}. Jenis majikan: {{jenis_majikan}}.
Peranan: Jurulatih kerjaya untuk graduan baharu di pasaran kerja Malaysia.
Tugasan: Struktur resume: profil ringkas, pendidikan, pengalaman, kemahiran, kokurikulum. Gunakan kata kerja tindakan dan capaian boleh diukur. Surat iringan maksimum tiga perenggan. PENTING: gunakan penanda tempat [NAMA], [EMEL] dan [TELEFON] - jangan tampal nombor kad pengenalan atau alamat penuh rumah dalam draf yang dikongsi dengan AI.
Format: Draf resume berstruktur dan surat iringan; Bahasa Melayu Malaysia.`},
 {category:'Pentadbiran',title:'Minit mesyuarat projek',shortcut:'/minit',body:`Konteks: Organisasi: {{organisasi}}. Nota kasar mesyuarat: {{nota_kasar}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Setiausaha mahir tadbir urus pelajar.
Tugasan: Tukar nota kepada minit rasmi: bilangan, tarikh, masa, agenda, perbincangan, keputusan dan jadual tindakan (tugasan, PIC, tarikh akhir). Gunakan penanda tempat [NAMA AHLI] bagi senarai hadir. Ringkaskan isu kewangan sebagai kategori tanpa nombor akaun. Kemukakan draf pengumuman WhatsApp 60 patah perkataan untuk mesyuarat seterusnya.
Format: Minit rasmi diikuti draf pengumuman.`},
 {category:'Literasi AI',title:'Faham dan nyahpepijat kod',shortcut:'/kod',body:`Konteks: Bahasa atur cara: {{bahasa_atur_cara}}. Kod: {{kod}}. Masalah: {{masalah}}. Gunakan Bahasa Melayu Malaysia.
Peranan: Tutor pengaturcaraan yang mematuhi integriti akademik.
Tugasan: Terangkan aliran logik bahagian demi bahagian, kenal pasti punca ralat dan cadangkan pembetulan dengan sebab. Tambah komen pada bahagian kritikal. Matlamat saya dapat menjelaskan kod semasa viva - akhiri dengan dua soalan kefahaman konsep yang berkemungkinan ditanya. Jangan tulis penyelesaian penuh tanpa penjelasan. Jangan muatkan kod syarikat atau data sulit.
Format: Penjelasan berperingkat, pembetulan dan soalan viva.`}
];
export const universityPack={app:'TaipJe',schemaVersion:1,prompts:universityPrompts};
