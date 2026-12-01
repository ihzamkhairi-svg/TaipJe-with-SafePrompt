import test from 'node:test';import assert from 'node:assert/strict';import '../extension/safeprompt.js';
const {scan,mask}=globalThis.TaipJeSafety;
test('labelled sensitive records mask values while preserving labels',()=>{
 const text='Pasport: A12345678\nDiagnosis: asma\nMarkah: 42\nAkaun bank: 123456789012\nMasalah keluarga: penjaga berpisah\nOTP: 765432';
 const r=scan(text);assert.deepEqual(r.findings.map(f=>f.type),['identifier','health','education','financial','family','secret']);
 assert.equal(mask(text,r.findings),'Pasport: [PENGENALAN_1]\nDiagnosis: [KESIHATAN_1]\nMarkah: [REKOD_MURID_1]\nAkaun bank: [KEWANGAN_1]\nMasalah keluarga: [KELUARGA_1]\nOTP: [RAHSIA_1]');
});
test('general education topics do not become identifiers or records',()=>{
 for(const text of ['Pasport diperlukan untuk perjalanan','Poster kesedaran asma','Terangkan konsep akaun bank','Bina rubrik markah pelajar'])assert.equal(scan(text).findings.length,0,text);
});
test('birth certificate and student identifiers',()=>{assert.equal(scan('No sijil kelahiran: AB123456; ID pelajar: P00123').findings.filter(f=>f.type==='identifier').length,2);});
test('free-form personal health raises review warning',()=>{assert(scan('Seorang murid menghidap asma').warnings.length>0);});
test('financial records cannot swallow following line',()=>{const text='Pendapatan keluarga: RM2000\nSediakan aktiviti membaca.';assert.equal(mask(text,scan(text).findings),'Pendapatan keluarga: [KEWANGAN_1]\nSediakan aktiviti membaca.');});
