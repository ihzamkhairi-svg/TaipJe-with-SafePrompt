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
