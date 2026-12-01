import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {tokenize,chunks,mergeFindings,personSpans} from '../extension/ai-core.mjs';import {LocalEngine} from '../extension/ai-engine.mjs';
const tokenizer=JSON.parse(fs.readFileSync(new URL('../extension/ai/tokenizer.json',import.meta.url)));
test('token IDs and original offsets match reference tokenizer on 36 frozen cases',()=>{const rows=JSON.parse(fs.readFileSync(new URL('../research/indo-tokenizer-parity.json',import.meta.url)));for(const r of rows){const ts=tokenize(r.text,tokenizer);assert.deepEqual([2,...ts.map(t=>t.id),3],r.ids,r.text);assert.deepEqual([[0,0],...ts.map(t=>[t.start,t.end]),[0,0]],r.offsets,r.text);}});
test('chunking covers every token with bounded overlap and no silent truncation',()=>{const ts=tokenize('Nama Nur Aisyah. '.repeat(1000),tokenizer);const cs=chunks(ts);assert(cs.length>10);assert(cs.every(c=>c.length<=158));assert.equal(cs.at(-1).at(-1),ts.at(-1));assert.equal(new Set(cs.flat()).size,ts.length);});
test('Unicode offsets preserve emoji and combining accent boundaries',()=>{const s='🙂 José A\u0301hmad 中文';for(const t of tokenize(s,tokenizer)){assert(t.start>=0&&t.end<=s.length);assert(s.slice(t.start,t.end));}});
test('tokenizer matches ten additional Unicode and special-token reference inputs',()=>{for(const r of JSON.parse(fs.readFileSync(new URL('../research/unicode-parity.json',import.meta.url))))assert.deepEqual([2,...tokenize(r.text,tokenizer).map(t=>t.id),3],r.ids,r.text);});
test('rules override model overlap and repeated chunks deduplicate',()=>{const r={start:0,end:12,type:'id'};assert.deepEqual(mergeFindings([r],[{start:0,end:3,type:'person'}]),[r]);assert.equal(mergeFindings([],[{start:1,end:5},{start:1,end:5}]).length,1);});
test('person spans cannot swallow the next field label across a newline',()=>{const text='Nur Aisyah\nTempoh: 30';const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);ts.forEach((t,i)=>{v[(i+1)*15+(i?2:1)]=10;});const spans=personSpans(text,ts,v);assert.deepEqual(spans.map(f=>text.slice(f.start,f.end)),['Nur Aisyah']);});
class Fake {postMessage(m){this.last=m;}terminate(){this.stopped=true;}}
test('model fragments within email labels are not names; real initials remain names',()=>{
 for(const text of ['E-mel ujian rekaan: murid@example.com','E-mail: demo@example.com']){
  const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
  v[15+1]=10;
  assert.deepEqual(personSpans(text,ts,v),[]);
 }
 const text='E Ali';const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 ts.forEach((t,i)=>{v[(i+1)*15+(i?2:1)]=10;});
 assert.deepEqual(personSpans(text,ts,v).map(f=>text.slice(f.start,f.end)),['E Ali']);
});

test('Markah field label is not a person but following names remain detectable',()=>{
 const text='Markah: Nur Aina Contoh';const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);
 ts.forEach((t,i)=>{v[(i+1)*15+2]=10;});
 assert.deepEqual(personSpans(text,ts,v).map(f=>text.slice(f.start,f.end)),['Nur Aina Contoh']);
});
test('label-like words remain detectable inside names and without a field separator',()=>{
 for(const text of ['Markah','Nur Markah: 42']){const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);ts.forEach((t,i)=>{if(/\p{L}/u.test(text.slice(t.start,t.end)))v[(i+1)*15+2]=10;});assert.deepEqual(personSpans(text,ts,v).map(f=>text.slice(f.start,f.end)),[text.split(':')[0]]);}
});
test('engine loads only on demand and releases Worker on idle',async()=>{let w;const e=new LocalEngine({factory:()=>w=new Fake(),idleMs:5});assert.equal(e.worker,null);const p=e.scan('Nama rekaan');w.onmessage({data:{id:w.last.id,ok:true}});assert.equal((await p).ok,true);await new Promise(r=>setTimeout(r,15));assert(w.stopped);assert.equal(e.worker,null);});
test('timeout, cancel, stale response and concurrent request handled safely',async()=>{let w;const e=new LocalEngine({factory:()=>w=new Fake(),timeoutMs:5});const p=e.scan('first');assert.equal((await e.scan('second')).ok,false);assert.equal((await p).ok,false);assert(w.stopped);const q=e.scan('third');const newer=w;newer.onmessage({data:{id:0,ok:true}});e.dispose();assert.equal((await q).ok,false);assert(newer.stopped);});

test('calendar and meeting headings are not names, genuine uppercase names remain',()=>{
 for(const text of ['Isnin','MESYUARAT JAWATANKUASA','MESYUARAT JAWATANKUASA KURIKULUM DAERAH','NUR AISYAH','Nur Isnin Ali']){
 const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);ts.forEach((t,i)=>v[(i+1)*15+(i?2:1)]=10);
 const spans=personSpans(text,ts,v).map(f=>text.slice(f.start,f.end));assert.deepEqual(spans,text.includes('AISYAH')||text.includes('Ali')?[text]:[]);
 }
});

test('day spans including unmatched parentheses are filtered; names with parentheses remain',()=>{
 for(const text of ['(Isnin','(Isnin)','Isnin)','(Nur Isnin Ali)']){
 const ts=tokenize(text,tokenizer),v=new Float32Array((ts.length+2)*15);ts.forEach((t,i)=>v[(i+1)*15+(i?2:1)]=10);
 const spans=personSpans(text,ts,v);assert.equal(spans.length,text.includes('Nur')?1:0,text);
 }
});
