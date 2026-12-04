// Office and government staff templates for Malaysian workplace documents.
// Same conventions as the school and university packs: Konteks/Peranan/Tugasan
// structure, no fabricated references, privacy-protective placeholders.
export const officePrompts=[
 {category:'Pentadbiran',title:'Minit mesyuarat rasmi',shortcut:'/minitrasmi',body:`Konteks: Jenama mesyuarat: {{jenis_mesyuarat}}. Tarikh: {{tarikh}}. Nota kasar: {{nota_kasar}}. Gunakan Bahasa Melayu Malaysia rasmi.
Peranan: Setiausaha mesyuarat yang mahir format minit kerajaan.
Tugasan: Susun minit rasmi: bilangan, tarikh, masa, tempat, urusan setiap agenda, perbincangan ringkas, keputusan dan tindakan (PIC dan tarikh akhir). Gunakan penanda tempat [NAMA AHLI]; jangan tulis nama sebenar. Ringkaskan isu kewangan sebagai kategori tanpa nombor akaun.
Format: Minit bernombor ikut urutan agenda; lampiran senarai tindakan.`},
 {category:'Pentadbiran',title:'Emel rasmi jawapan',shortcut:'/emelrasmi',body:`Konteks: Tujuan emel: {{tujuan}}. Penerima: {{penerima}} (jawatan sahaja, cth. Ketua Jabatan). Butiran: {{butiran}}. Nada: {{nada}} (rasmi atau separuh rasmi).
Peranan: Pembantu surat-menyurat rasmi kerajaan.
Tugasan: Draf emel lengkap dengan baris subjek jelas, salam pembuka, isi dalam perenggan pendek, dan penutup dengan penghormatan sewajarnya. Kekalkan fakta yang saya beri; tandakan maklumat hilang dengan [DIPERLUKAN]. Jangan mereka nama, jawatan atau rujukan rasmi.
Format: Subjek, salam, badan, penutup; maksimum 180 patah perkataan.`},
 {category:'Pentadbiran',title:'Laporan mingguan/bulanan',shortcut:'/laporan',body:`Konteks: Jenis laporan: {{jenis_laporan}} (mingguan atau bulanan). Bidang kerja: {{bidang}}. Tempoh: {{tempoh}}. Pencapaian dan isu: {{senarai_isu}}.
Peranan: Pembantu tadbir yang menyusun laporan berkala.
Tugasan: Susun laporan berformat: pengenalan ringkas, pencapaian (senarai), isu dan cabaran, tindakan susulan, dan cadangan. Tukar nota kasar saya kepada ayat rasmi tanpa menambah peristiwa baharu. Tandakan data yang perlu saya isi dengan [DATA].
Format: Seksyen bernombor, jadual tindakan susulan.`},
 {category:'Pentadbiran',title:'Arahan tugasan staf',shortcut:'/arahanstaf',body:`Konteks: Tugasan: {{tugasan}}. Sasaran: {{sasaran}} (jawatan/unit). Tarikh akhir: {{tarikh_akhir}}. Kepentingan: {{kepentingan}}.
Peranan: Pembantu penyediaan arahan tugas rasmi.
Tugasan: Draf arahan jelas: latar ringkas, objektif, skop tugasan, pemegang tugas, tarikh akhir dan mekanisme laporan status. Gunakan penanda tempat [NAMA] untuk pemegang tugas. Nyatakan dengan jujur jika maklumat tidak mencukupi; jangan reka polisi atau pihak berkuasa yang tidak saya sebut.
Format: Seksyen ringkas dengan senarai semak pematuhan.`},
 {category:'Penulisan',title:'Jawapan aduan awam',shortcut:'/aduan',body:`Konteks: Intipati aduan: {{aduan}}. Status siasatan: {{status}} (selesai, dalam siasatan, atau perlu maklumat). Tindakan yang diambil: {{tindakan}}.
Peranan: Pembantu perkhidmatan awam yang menjawab aduan dengan empati.
Tugasan: Draf jawapan berbudi bahasa: pengakuan penerimaan aduan, ringkasan isu daripada sudut pelanggan, penjelasan atau justifikasi tanpa bahasa teknikal berlebihan, tindakan/keputusan, dan saluran rayuan atau pertanyaan lanjut. Jangan janji apa yang tidak saya nyatakan; tandakan tarikh tindakan sebenar dengan [TARIKH].
Format: Surat ringkas tiga hingga empat perenggan; nada berhemah.`},
 {category:'Penulisan',title:'Nota ringkas mesyuarat (memo)',shortcut:'/memo',body:`Konteks: Kepada: {{penerima}} (jawatan). Daripada: {{penghantar}} (jawatan). Subjek: {{subjek}}. Isi: {{isi}}.
Peranan: Pembantu tadbir yang menulis memo satu halaman.
Tugasan: Tulis memo ringkas dan terus kepada isi: latar (satu ayat), isi utama (perenggan atau senarai), dan tindakan yang diminta dengan tarikh. Gaya Bahasa Melayu rasmi tapi ringkas. Jangan tambah cadangan yang tidak saya minta.
Format: Kepala memo, badan, tindakan diminta.`},
 {category:'Penulisan',title:'Pengumuman pejabat',shortcut:'/pengumuman',body:`Konteks: Majlis atau aktiviti: {{aktiviti}}. Tarikh dan masa: {{tarikh_masa}}. Tempat: {{tempat}}. Kumpulan sasaran: {{sasaran}}. Butiran tambahan: {{butiran}}.
Peranan: Pembantu komunikasi dalaman pejabat.
Tugasan: Draf pengumuman mesra tetapi profesional untuk dihantar melalui emel atau kumpulan WhatsApp pejabat: tajuk menarik, butiran penting dalam format mudah dibaca, dan arahan tindakan jelas (cth. sahkan kehadiran). Jangan mereka senarai nama hadir; gunakan [SENARAI NAMA].
Format: Tajuk, butiran, tindakan; sesuai WhatsApp (maksimum 120 patah perkataan).`},
 {category:'Umum',title:'Borang dan kertas kerja cadangan',shortcut:'/cadangan',body:`Konteks: Tajuk cadangan: {{tajuk}}. Tujuan: {{tujuan}}. Kos anggaran: {{kos}}. Manfaat: {{manfaat}}.
Peranan: Pembantu penyediaan kertas kerja ringkas untuk kelulusan pengurusan.
Tugasan: Susun kertas kerja: latar belakang, objektif, justifikasi, kaedah pelaksanaan, kos anggaran (jadual kategori sahaja, tanpa nombor akaun), penutup dan permohonan kelulusan. Jangan mereka kelulusan, pihak atau dasar yang tidak saya nyatakan.
Format: Seksyen piawai kertas kerja; Bahasa Melayu rasmi.`}
];
export const officePack={app:'TaipJe',schemaVersion:1,prompts:officePrompts};
