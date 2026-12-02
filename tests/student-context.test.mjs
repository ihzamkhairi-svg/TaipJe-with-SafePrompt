import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../extension/safeprompt.js';
import {tokenize,personSpans} from '../extension/ai-core.mjs';
const {scan,mask}=globalThis.TaipJeSafety;
const tokenizer=JSON.parse(fs.readFileSync(new URL('../extension/ai/tokenizer.json',import.meta.url)));
test('student name in prose is masked without swallowing surrounding narrative',()=>{
 for(const text of ['Seorang pelajar bernama Muhammad Ali, memasuki kelas 1 Ibnu Sina.','Murid bernama Nur Aisyah menghidap asma.']){
 const r=scan(text);assert.equal(r.findings.filter(f=>f.type==='person').length,1);
 assert.match(mask(text,r.findings),/bernama \[MURID_1\][, ]/);
 }
 assert.equal(scan('Pelajar belajar mengenal huruf di kelas 1 Ibnu Sina.').findings.length,0);
});
test('model guesses for field labels and class names are suppressed, actual student retained',()=>{
 const text='Nama Pelajar : Muhammad Ali bin Ismail\nKad Pengenalan : 112203-08-1123\nKelas : 1 Ibnu Sina';
 const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 ts.forEach((t,i)=>{v[(i+1)*15+2]=10;});
 const spans=personSpans(text,ts,v).map(f=>text.slice(f.start,f.end));
 assert.deepEqual(spans,['Muhammad Ali bin Ismail']);
});
test('class name in prose is not a person while same name outside class context remains detectable',()=>{
 for(const text of ['kelas 1 Ibnu Sina dan belajar.','Ibnu Sina']){
 const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 ts.forEach((t,i)=>{if(t.start>=text.indexOf('Ibnu')&&t.end<=text.indexOf('Ibnu')+'Ibnu Sina'.length)v[(i+1)*15+2]=10;});
 const spans=personSpans(text,ts,v);assert.equal(spans.length,text.startsWith('kelas')?0:1);
 }
});
test('class warning requires detected identity; unrelated learning instructions remain clean',()=>{
 assert.equal(scan('Nama Pelajar: Muhammad Ali\nKelas: 1 Ibnu Sina').warnings.length,1);
 assert.equal(scan('Sediakan aktiviti untuk kelas 1 Ibnu Sina.').warnings.length,0);
});

test('partial model guesses inside the Kad Pengenalan label are suppressed without blacklisting names',()=>{
 for(const part of ['Kad','Pengenalan']){
  const text='Kad Pengenalan: 000000-00-0001',ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15),start=text.indexOf(part);
  ts.forEach((t,i)=>{if(t.start>=start&&t.end<=start+part.length)v[(i+1)*15+2]=10;});
  assert.deepEqual(personSpans(text,ts,v),[]);
 }
 const text='Nama Pelajar: Kad bin Ali',ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 ts.forEach((t,i)=>{if(t.start>=text.indexOf('Kad'))v[(i+1)*15+2]=10;});
 assert.deepEqual(personSpans(text,ts,v).map(f=>text.slice(f.start,f.end)),['Kad bin Ali']);
});


function guessedPeople(text, parts){
 const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 for(const part of parts){let from=0;while(true){const start=text.indexOf(part,from);if(start<0)break;ts.forEach((t,i)=>{if(t.start>=start&&t.end<=start+part.length)v[(i+1)*15+2]=10;});from=start+part.length;}}
 return personSpans(text,ts,v).map(f=>text.slice(f.start,f.end));
}
test('model guesses in education table headers are removed, pupil rows remain',()=>{
 for(const sep of ['\t',',',';','|']){
  const text=['Nama'+sep+'Kelas'+sep+'Markah','Markah bin Ali'+sep+'3 Tekun'+sep+'42/80','Chen Wei Ming'+sep+'3 Tekun'+sep+'61/80'].join('\r\n');
  assert.deepEqual(guessedPeople(text,['Markah','Markah bin Ali','Chen Wei Ming']),['Markah bin Ali','Chen Wei Ming']);
 }
});
test('header recognition handles column order, quotes and repeated header rows',()=>{
 const text='"Markah","Nama Murid","Kelas"\n42,"Aina binti Jalal","3 Tekun"\n"Markah","Nama Murid","Kelas"';
 assert.deepEqual(guessedPeople(text,['Markah','Aina binti Jalal']),['Aina binti Jalal']);
});
test('header words outside a complete table header are not globally blacklisted',()=>{
 for(const text of ['Nama murid: Markah bin Ali','Markah','Nama\tMarkah bin Ali','Nama\tKelas\tMarkah bin Ali']){
  const value=text.endsWith('Markah bin Ali')?'Markah bin Ali':'Markah';
  assert.deepEqual(guessedPeople(text,[value]),[value]);
 }
});
test('patronymic markers detect student names in any prose, including WhatsApp style',()=>{
 for(const text of ['Pelajar Viknesh a/l Dev memasuki kelas 2 Jujur dan mempunyai asma.','Amani binti Jamal memperoleh TP2 Bahasa Melayu.','Murid Irfan bin Sani menerima amaran kerana pergaduhan.','cikgu, nina bt salim x hadir 3 hari, penjaga salim bin yusof dah maklum.']){
 const r=scan(text);assert.ok(r.findings.filter(f=>f.type==='person').length>=1,text);
 assert.match(mask(text,r.findings),/\[(?:MURID|NAMA)_\d+\]/);
 }
});
test('historical and classroom names without patronymic markers stay untouched',()=>{
 for(const text of ['Bina aktiviti untuk kelas 1 Ibnu Sina.','Kisah Hang Tuah ialah lagenda Melayu.','Ibnu Sina ialah tokoh perubatan.','Bina aktiviti untuk kelas 1 Al-Farabi dan 2 Hang Tuah.'])assert.equal(scan(text).findings.filter(f=>f.type==='person').length,0,text);
});
test('titled guardian named in a relationship phrase is masked',()=>{
 const text='Puan Intan ialah penjaga Aqil bin Razak.';
 const r=scan(text);assert.equal(r.findings.filter(f=>f.type==='person').length,2);
});
test('titles as general address without a personal name remain clean',()=>{
 for(const text of ['Cikgu boleh gunakan rubrik ini untuk pentaksiran.','Puan, berikut ialah laporan bulanan.'])assert.equal(scan(text).findings.filter(f=>f.type==='person').length,0,text);
});
test('first-person health statements raise a warning without masking',()=>{
 for(const text of ['Saya baru disahkan menghidap darah tinggi.','sy disahkan kencing manis minggu lepas.','Saya mengambil ubat antidepresan yang ditetapkan doktor.']){const r=scan(text);assert.equal(r.findings.length,0,text);assert.ok(r.warnings.length>=1,text);}
});
test('generic health lessons and neutral first-person planning remain clean',()=>{
 for(const text of ['Terangkan konsep asma kepada murid tahun 5.','Saya mahu sediakan RPH tentang pemakanan.']){const r=scan(text);assert.equal(r.findings.length,0,text);assert.equal(r.warnings.length,0,text);}
});
test('first-person prose secrets are masked with the value only',()=>{
 const text='Kod OTP saya ialah 765432.';
 const r=scan(text);assert.equal(r.findings.filter(f=>f.type==='secret').length,1);
 assert.equal(mask(text,r.findings),'Kod OTP saya ialah [RAHSIA_1].');
});
test('secret words in questions and definitions are not secrets',()=>{
 for(const text of ['Terangkan apa itu OTP.','Apakah maksud kata laluan yang kukuh?'])assert.equal(scan(text).findings.filter(f=>f.type==='secret').length,0,text);
});
test('Malaysian teacher-corpus rules: labelled addresses with intervening words',()=>{
 assert.equal(scan('Alamat murid: No 12, Jalan Pasir Puteh, 31000 Batu Gajah, Perak.').findings.filter(f=>f.type==='address').length,1);
 assert.equal(scan('Alamat rumah penjaga ialah Lot 45, Kampung Baru, Slim River.').findings.filter(f=>f.type==='address').length,1);
});
test('money in prose without labels: account numbers and income figures',()=>{
 assert.equal(scan('Tabung kerosakan dipindahkan ke akaun bank 3054123456789 (BSN).').findings.filter(f=>f.type==='financial').length,1);
 assert.equal(scan('Bapa murid bekerja sebagai pemandu lori, pendapatan RM2500 sebulan.').findings.filter(f=>f.type==='financial').length,1);
 for(const t of ['Terangkan konsep akaun bank kepada murid tahun 5.','Yuran peperiksaan ialah RM180.','Kira jumlah yuran untuk 30 murid.'])assert.equal(scan(t).findings.filter(f=>f.type==='financial').length,0,t);
});
test('birth certificate number in prose without a label prefix',()=>{
 assert.equal(scan('Sijil kelahiran murid bernombor 2005123456789.').findings.filter(f=>f.type==='identifier').length,1);
});
test('kes disiplin label and the name after discipline labels',()=>{
 const text='Kes disiplin: Muhammad Danish telah diberi amaran kedua kerana ponteng.';
 const r=scan(text);assert.equal(r.findings.filter(f=>f.type==='education').length,1);
 assert.equal(r.findings.filter(f=>f.type==='person').length,1);
 assert.equal(scan('Surat amaran: Nurul Aina binti Mohammad kerana ponteng.').findings.filter(f=>f.type==='person').length,1);
});
test('role word before a capitalised name and a personal-record verb',()=>{
 assert.equal(scan('Murid Nazmi menghidap penyakit asma dan perlu ubat setiap pagi.').findings.filter(f=>f.type==='person').length,1);
 assert.equal(scan('Pelajar Aiman diberi amaran kerana ponteng.').findings.filter(f=>f.type==='person').length,1);
 for(const t of ['murid 4 Amanah menghidap asma','Murid berdisiplin dan rajin.','Murid Amanah perlu bantuan tambahan.'])assert.equal(scan(t).findings.filter(f=>f.type==='person').length,0,t);
});
test('anak saya names a minor in informal parent messages',()=>{
 assert.equal(scan('madam, anak saya fahmi hafiz tidak sihat, demam panas').findings.filter(f=>f.type==='person').length,1);
});
test('health history in prose raises a warning',()=>{
 for(const t of ['Pelajar itu ada sejarah sawan (epilepsi) dalam kelas.','Murid Nazmi menghidap penyakit asma.'])assert.ok(scan(t).warnings.length>=1,t);
});
test('the same person mentioned twice always shares one placeholder',()=>{
 const text='Ahmad Faiz bin Roslan hadir. Bapa Ahmad Faiz bin Roslan juga hadir.';
 const r=scan(text);
 assert.equal(r.findings.filter(f=>f.type==='person').length,2);
 assert.equal(mask(text,r.findings),'[NAMA_1] hadir. Bapa [NAMA_1] juga hadir.');
});
test('patronymic capture never glues role words or crosses lines',()=>{
 for(const [text,expected] of [['guru kelas Aiman bin Haris mengajar','Aiman bin Haris'],['Cikgu Hana binti Rosman mengajar','Hana binti Rosman'],['penjaga salim bin yusof dah maklum','salim bin yusof'],['ibu Rosnah binti Omar di rumah','Rosnah binti Omar']]){
  const r=scan(text);assert.deepEqual(r.findings.filter(f=>f.type==='person').map(f=>text.slice(f.start,f.end)),[expected],text);
 }
 const table='Markah\r\nAina binti Jalal';
 const rt=scan(table);assert.deepEqual(rt.findings.filter(f=>f.type==='person').map(f=>table.slice(f.start,f.end)),['Aina binti Jalal']);
});
test('institutional identifiers: military NOKTA, police case references and patient MRN',()=>{
 assert.equal(scan('NOKTA 8802, Markas Tentera Darat.').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Laporan polis: LP/2026/4455/K, IPD Tapah.').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Kes 3R: no siasatan SR-55/2026.').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('MRN 2233445556, wad 5B.').findings.filter(f=>f.type==='identifier').length,1);
});
test('ranked officers are masked, ranks themselves are not part of the name',()=>{
 assert.deepEqual(scan('Pangkat: Leftenan Muda Ahmad Faiz, 22 Rejimen.').findings.filter(f=>f.type==='person').map(f=>'Pangkat: Leftenan Muda Ahmad Faiz, 22 Rejimen.'.slice(f.start,f.end)),['Ahmad Faiz']);
});
test('patient health statements raise a warning without masking',()=>{
 const r=scan('Pesakit disahkan denggi, platelet 45.');
 assert.equal(r.findings.length,0);
 assert.ok(r.warnings.length>=1);
});
test('masking labels adapt to context and rule specificity',()=>{
 // Non-school text: neutral NAMA instead of MURID.
 assert.equal(mask('Ahmad Faiz bin Roslan hadir.',scan('Ahmad Faiz bin Roslan hadir.').findings),'[NAMA_1] hadir.');
 // School text keeps MURID.
 const school='Pelajar Aiman bin Haris menghidap asma.';
 assert.equal(mask(school,scan(school).findings),'[MURID_1] menghidap asma.');
 // Institutional numbers keep their meaning after masking.
 const report='Laporan polis: LP/2026/4455/K. NOKTA 8802. MRN 2233445556.';
 assert.equal(mask(report,scan(report).findings),'Laporan polis: [NOMBOR_LAPORAN_1]/K. [NOKTA_1]. MRN [NO_REKOD_PERUBATAN_1].');
});
test('Malaysian institutional identifier formats from the context research',()=>{
 assert.equal(scan('No Pengenalan: 920514145702').findings.filter(f=>f.type==='id').length,1);
 assert.equal(scan('MyKid murid: 151230075123').findings.filter(f=>f.type==='id').length,1);
 assert.equal(scan('No Rujukan Cukai: SG 01234567000').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('TIN: C20880050010').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No Polis: RF45231').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Bil. Kemasukan Sekolah: 4887/10').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Matric: A18CS0123').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No. Hakmilik: HS(D) 67890').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Lot 1234 Mukim Plentong').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Roland anak Kana').findings.filter(f=>f.type==='person').length,1);
});
test('official-form label vocabulary detects values with specific labels',()=>{
 assert.equal(scan('No. HP: 012-3456789').findings.filter(f=>f.type==='phone').length,1);
 assert.equal(scan('Emel: demo@example.test').findings.filter(f=>f.type==='email').length,1);
 assert.equal(scan('No. PLKS: 14123456789').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No. Daftar Hospital: 8437215').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No. Sijil Lahir: BW 25042').findings.filter(f=>f.type==='identifier').length,1);
});
test('generic usage of new label words stays clean',()=>{
 for(const t of ['Umur purata kelas ialah 11 tahun.','Agama Islam ialah agama rasmi persekutuan.','Senaraikan pekerjaan dalam sektor pertanian.','Tarikh lahir seseorang ditentukan JPN.'])assert.equal(scan(t).findings.length,0,t);
});
test('bank accounts and credit cards: context-gated with Luhn validation',()=>{
 assert.equal(scan('Sila bank in ke akaun Maybank 514234567890 atas nama Ali.').findings.filter(f=>f.type==='financial').length,1);
 assert.equal(scan('No akaun: 3054123456789 (BSN).').findings.filter(f=>f.type==='financial').length,1);
 assert.equal(scan('Kad kredit saya 4559-3320-1234-5678 expired.').findings.filter(f=>f.type==='financial').length,1);
 // A number one digit off fails the Luhn checksum and must not match.
 assert.equal(scan('Nombor pesanan 4559-3320-1234-5679 salah.').findings.filter(f=>f.type==='financial').length,0);
 for(const t of ['Kira kos bahan sebanyak RM1234.','Nombor meja 4599 dalam dewan.'])assert.equal(scan(t).findings.filter(f=>f.type==='financial').length,0,t);
});
test('SSM registrations are detected, ICs are not confused with them',()=>{
 assert.equal(scan('SSM: 202001012345 (Sdn Bhd).').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('Syarikat Faiz Enterprise SSM 123456-A.').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No Pengenalan: 920514145702.').findings.filter(f=>f.type==='id').length,1);
});
test('vehicle plates match only in vehicle context',()=>{
 assert.equal(scan('Kenderaan: WXY 8888 terlibat kemalangan.').findings.filter(f=>f.type==='identifier').length,1);
 assert.equal(scan('No plat kereta BHD 4321.').findings.filter(f=>f.type==='identifier').length,1);
 for(const t of ['Penerbangan MH 1234 ke Kuching.','Harga RM 1234 sahaja.','Kelas B 1234 murid.'])assert.equal(scan(t).findings.length,0,t);
});
test('compound kampung addresses with a postcode raise a warning',()=>{
 assert.ok(scan('Ali bin Abu, Lot 1234, Kampung Melayu Rantau, 71000 Port Dickson.').warnings.length>=1);
 assert.equal(scan('Peta taman bunga cantik untuk aktiviti seni.').warnings.length,0);
});
