import test from 'node:test';import assert from 'node:assert/strict';
import {educationPack,educationPrompts} from '../extension/education-pack.mjs';
import {initialState,reduce,parseImport,renderPrompt,variables} from '../extension/domain.mjs';
let sequence=0;const id=()=>String(++sequence);
test('all education templates valid, structured and fillable',()=>{
 assert.equal(parseImport(JSON.stringify(educationPack)).length,16);
 for(const p of educationPrompts){for(const section of ['Konteks:','Peranan:','Tugasan:','Format:'])assert(p.body.includes(section));assert(!renderPrompt(p.body,Object.fromEntries(variables(p.body).map(k=>[k,'contoh']))).includes('{{'));}
});
test('pack import preserves edited and trashed shortcuts; repeated import adds nothing',()=>{
 let s=initialState(id,1);s=reduce(s,{type:'save',prompt:{title:'Milik pengguna',shortcut:'/semakfakta',body:'Arahan sendiri'},id:s.prompts.find(p=>p.shortcut==='/semakfakta').id,version:1},id,2).state;
 const trashed=s.prompts.find(p=>p.shortcut==='/semakbias');s=reduce(s,{type:'trash',id:trashed.id,version:trashed.version},id,2).state;
 const before=structuredClone(s.prompts);let result=reduce(s,{type:'import',text:JSON.stringify(educationPack)},id,3);assert.equal(result.added,2);
 for(const p of before)assert.deepEqual(result.state.prompts.find(x=>x.id===p.id),p);
 result=reduce(result.state,{type:'import',text:JSON.stringify(educationPack)},id,4);assert.equal(result.added,0);assert.equal(result.skipped,16);
});
test('missing fields name the exact field and do not discard supplied text',()=>{
 const values={subjek:'Sains',tempat:'  '};assert.throws(()=>renderPrompt('{{subjek}} di {{tempat}}',values),/tempat/);assert.equal(values.subjek,'Sains');
});

 test('five new teacher starters have bounded fields and render without placeholders',()=>{const state=initialState(id,1);for(const shortcut of ['/lembaran','/rubrik','/tiketkeluar','/intervensi','/maklumbalas']){const p=state.prompts.find(p=>p.shortcut===shortcut);assert(p,shortcut);const fields=variables(p.body);assert(fields.length<=4);assert(p.body.includes('jangan masukkan nama'));assert(p.body.includes('keputusan akhir oleh guru'));assert(!renderPrompt(p.body,Object.fromEntries(fields.map(k=>[k,'contoh']))).includes('{{'));}});
test('university pack templates valid, fillable and privacy-conscious',async()=>{
 const {universityPack}=await import('../extension/university-pack.mjs');
 const imported=parseImport(JSON.stringify(universityPack));
 assert.equal(imported.length,14);
 for(const p of imported){
  assert.match(p.body,/Konteks:|Peranan:|Tugasan:/,'structure '+p.shortcut);
  assert.ok(p.body.includes('{{'),'fields '+p.shortcut);
 }
 // No shortcut collides with the starter library.
 const {initialState}=await import('../extension/domain.mjs');
 const existing=new Set(initialState().prompts.map(p=>p.shortcut));
 for(const p of imported)assert.ok(!existing.has(p.shortcut),'collision '+p.shortcut);
 // Privacy-protective notes where the research flagged risk.
 const resume=imported.find(p=>p.shortcut==='/resume');
 assert.match(resume.body,/kad pengenalan/);
 const liason=imported.find(p=>p.shortcut==='/liason');
 assert.match(liason.body,/sulit/);
 const minit=imported.find(p=>p.shortcut==='/minit');
 assert.match(minit.body,/NAMA AHLI/);
});
test('office pack templates valid, fillable and privacy-conscious',async()=>{
 const {officePack}=await import('../extension/office-pack.mjs');
 const imported=parseImport(JSON.stringify(officePack));
 assert.equal(imported.length,8);
 for(const p of imported){
  assert.match(p.body,/Konteks:|Peranan:|Tugasan:/,'structure '+p.shortcut);
  assert.ok(p.body.includes('{{'),'fields '+p.shortcut);
 }
 const {initialState}=await import('../extension/domain.mjs');
 const existing=new Set(initialState().prompts.map(p=>p.shortcut));
 for(const p of imported)assert.ok(!existing.has(p.shortcut),'collision '+p.shortcut);
 // Meeting minutes and memos must not embed real names.
 const minit=imported.find(p=>p.shortcut==='/minitrasmi');
 assert.match(minit.body,/NAMA AHLI/);
 const arahan=imported.find(p=>p.shortcut==='/arahanstaf');
 assert.match(arahan.body,/\[NAMA\]/);
});
