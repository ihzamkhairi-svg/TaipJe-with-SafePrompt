import test from 'node:test';
import assert from 'node:assert/strict';
import '../extension/safeprompt.js';
const {scan,mask}=globalThis.TaipJeSafety;
const people=t=>scan(t).findings.filter(f=>f.type==='person').map(f=>t.slice(f.start,f.end));
test('labelled Malaysian names include abbreviation dots and never cross fields',()=>{
 assert.deepEqual(people('Nama murid: Mohd. Hakim bin Naim\nKelas: 4 Tekun'),['Mohd. Hakim bin Naim']);
 assert.deepEqual(people('Nama pelajar: N. Kavitha; Markah: 71%'),['N. Kavitha']);
 assert.deepEqual(people('Nama murid: Ali. Topik: Air'),['Ali']);
 assert.deepEqual(people('Nama murid:\nTopik: Air'),[]);
 assert.deepEqual(people('Nama Pelajar: Muhammad Ali bin Ismail, 112203-08-1123'),['Muhammad Ali bin Ismail']);
});
test('guardian and teacher labels preserve roles outside name span',()=>{
 assert.deepEqual(people('Nama ibu: Zarina binti Osman; Guru pembimbing: Cikgu Hana binti Rosman'),['Zarina binti Osman','Hana binti Rosman']);
 assert.deepEqual(people('Nama murid: Mary anak Jalong; Nama penjaga: Rani a/p Kumar'),['Mary anak Jalong','Rani a/p Kumar']);
});
test('education tables mask each name without touching class or blank cells',()=>{
 const t='Nama\tKelas\tMarkah\r\nAina binti Jalal\t3 Tekun\t42/80\r\nChen Wei Ming\t3 Tekun\t61/80';
 assert.deepEqual(people(t),['Aina binti Jalal','Chen Wei Ming']);
 assert.match(mask(t,scan(t).findings),/3 Tekun/);
 assert.deepEqual(people('Nama;Kehadiran;Catatan\nLaila binti Johan;12/20 hari;kerap lewat'),['Laila binti Johan']);
 assert.deepEqual(people('Nama,TP\n"Tan, Mei Lin",TP3'),['Tan, Mei Lin']);
});
test('general educational language is not a labelled personal record',()=>{
 for(const t of ['Bina aktiviti untuk kelas 1 Ibnu Sina.','Terangkan maksud Tahap Penguasaan dalam PBD.','Cipta jadual kosong dengan lajur Nama, Kelas dan Markah.','Nama\tKelas\tMarkah','Nama murid: {{nama}}','Nama program: Minggu Bahasa'])assert.equal(scan(t).findings.length,0,t);
});

test('PBD record labels need identity context, general pedagogical settings remain untouched',()=>{
 assert.equal(scan('Nama murid: Nur Huda; Tahap Penguasaan: TP2').findings.filter(f=>f.type==='education').length,1);
 assert.equal(scan('Tahap Penguasaan: TP2\nBina aktiviti umum.').findings.length,0);
});
