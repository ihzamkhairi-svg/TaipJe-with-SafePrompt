import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initialState,normalShortcut,validatePrompt,reduce,parseImport,exportLibrary,renderPrompt,variables,createRepository,KEY} from '../extension/domain.mjs';
let counter=0;const id=()=>`test-${++counter}`;
const seed=()=>initialState(id,100);
const prompt={title:'Contoh',shortcut:'/contoh',body:'Bantu saya menulis.'};
test('shortcut validation and normalization',()=>{assert.equal(normalShortcut(' RPH '),'/rph');for(const value of ['/','/dua ruang','/a/b','/é','a'.repeat(31),'//rph'])assert.throws(()=>normalShortcut(value));});
test('reject empty, oversized and malformed prompts',()=>{for(const bad of [{...prompt,title:' '},{...prompt,body:' '},{...prompt,body:'a'.repeat(20001)},{...prompt,title:'a'.repeat(101)},null])assert.throws(()=>validatePrompt(bad));});
test('save and edit preserve unrelated records and reject stale version',()=>{const state=seed(), saved=reduce(state,{type:'save',prompt},id,200).state;assert.equal(state.prompts.length,18);assert.equal(saved.prompts.length,19);const record=saved.prompts.at(-1);const changed=reduce(saved,{type:'save',id:record.id,version:1,prompt:{...prompt,title:'Dikemas kini'}},id,300).state;assert.equal(changed.prompts.at(-1).version,2);assert.throws(()=>reduce(changed,{type:'save',id:record.id,version:1,prompt},id));assert.deepEqual(changed.prompts.slice(0,18),saved.prompts.slice(0,18));});
test('trash restore and shortcut uniqueness includes trash',()=>{const state=seed(),record=state.prompts[0];const deleted=reduce(state,{type:'trash',id:record.id,version:record.version},id,200).state;assert.equal(deleted.prompts[0].deleted,true);assert.throws(()=>reduce(deleted,{type:'save',prompt:{...prompt,shortcut:'/rph'}},id));const restored=reduce(deleted,{type:'restore',id:record.id,version:2},id,300).state;assert.equal(restored.prompts[0].deleted,false);assert.equal(restored.prompts[0].body,record.body);});
test('import round trip keeps body and trash; repeated import skips without overwrite',()=>{const state=seed();state.prompts[0].deleted=true;const text=JSON.stringify(exportLibrary(state));const empty={schemaVersion:1,revision:0,prompts:[]};const first=reduce(empty,{type:'import',text},id,200);assert.equal(first.added,18);assert.equal(first.state.prompts[0].deleted,true);assert.equal(first.state.prompts[0].body,state.prompts[0].body);const repeated=reduce(first.state,{type:'import',text},id);assert.equal(repeated.added,0);assert.equal(repeated.skipped,18);});
test('invalid import is atomic',()=>{const state=seed(),original=structuredClone(state);for(const text of ['bad','{}',JSON.stringify({app:'TaipJe',schemaVersion:2,prompts:[]}),JSON.stringify({app:'TaipJe',schemaVersion:1,prompts:[prompt,{...prompt,title:''}]}),JSON.stringify({app:'TaipJe',schemaVersion:1,prompts:[prompt,prompt]})])assert.throws(()=>reduce(state,{type:'import',text},id));assert.deepEqual(state,original);});
test('variables preserve literal replacement strings and reject blanks',()=>{const body='Topik {{ topik }}; {{topik}}; {{__proto__}}';assert.deepEqual(variables(body),['topik','__proto__']);assert.equal(renderPrompt(body,Object.fromEntries([['topik','$& <b>text</b>'],['__proto__','selamat']])),'Topik $& <b>text</b>; $& <b>text</b>; selamat');assert.throws(()=>renderPrompt('{{topik}}',{topik:' '}));});
test('repository serializes concurrent writes and does not lose either record',async()=>{let data={};const storage={get:async()=>structuredClone(data),set:async value=>{await new Promise(resolve=>setTimeout(resolve,3));data=structuredClone(value);}};const repo=createRepository(storage,id,()=>100);await Promise.all([repo.mutate({type:'save',prompt}),repo.mutate({type:'save',prompt:{...prompt,shortcut:'/kedua'}})]);assert.equal((await repo.read()).prompts.length,20);});
test('failed persistence is not success and queue recovers',async()=>{let data={[KEY]:seed()},broken=true;const storage={get:async()=>structuredClone(data),set:async value=>{if(broken)throw new Error('quota');data=structuredClone(value);}};const repo=createRepository(storage,id);await assert.rejects(repo.mutate({type:'save',prompt}));assert.equal(data[KEY].prompts.length,18);broken=false;await repo.mutate({type:'save',prompt});assert.equal(data[KEY].prompts.length,19);});
test('corrupt storage is not silently overwritten or reset',async()=>{let written=false;const repo=createRepository({get:async()=>({[KEY]:{schemaVersion:77}}),set:async()=>{written=true;}},id);await assert.rejects(repo.read());assert.equal(written,false);});

test('categories survive save, export/import, trash and restore; legacy records remain readable',async()=>{
  const old=seed();for(const p of old.prompts)delete p.category;
  const original=structuredClone(old);let writes=0;
  const repo=createRepository({get:async()=>({[KEY]:structuredClone(old)}),set:async()=>{writes++;}},id);
  assert.deepEqual(await repo.read(),original);assert.equal(writes,0);
  assert.ok(parseImport(JSON.stringify(exportLibrary(old))).every(p=>p.category==='Umum'));
  const added=reduce(old,{type:'save',prompt:{...prompt,category:'  Mesyuarat  '}},id,200).state;
  const record=added.prompts.at(-1);assert.equal(record.category,'Mesyuarat');
  const trashed=reduce(added,{type:'trash',id:record.id,version:1},id,300).state;
  const restored=reduce(trashed,{type:'restore',id:record.id,version:2},id,400).state;
  assert.equal(restored.prompts.at(-1).category,'Mesyuarat');
  assert.equal(parseImport(JSON.stringify(exportLibrary(restored))).at(-1).category,'Mesyuarat');
  for(const category of [null,{},'x'.repeat(41)])assert.throws(()=>validatePrompt({...prompt,category}));
  assert.equal(validatePrompt(prompt).category,'Umum');
});

test('empty category deletion persists and used or trashed categories are protected',()=>{
 const state=seed(), removed=reduce(state,{type:'delete-category',category:'Video'},id).state;
 assert(!removed.categories.includes('Video')); assert.deepEqual(removed.prompts,state.prompts);
 assert.throws(()=>reduce(state,{type:'delete-category',category:'Pengajaran'},id),/masih digunakan/);
 const trashed=structuredClone(state);trashed.prompts.forEach(p=>p.deleted=true);
 assert.throws(()=>reduce(trashed,{type:'delete-category',category:'Pengajaran'},id),/masih digunakan/);
 const restored=reduce(removed,{type:'save',prompt:{...prompt,category:'Video'}},id).state;
 assert(restored.categories.includes('Video'));
 assert(!exportLibrary(removed).categories.includes('Video'));
});
test('custom categories remain after moving prompt and can then be deleted',()=>{
 let state=reduce(seed(),{type:'save',prompt:{...prompt,category:'Khas'}},id).state;
 const record=state.prompts.at(-1);
 state=reduce(state,{type:'save',id:record.id,version:record.version,prompt:{...prompt,category:'Umum'}},id).state;
 assert(state.categories.includes('Khas'));
 state=reduce(state,{type:'delete-category',category:'Khas'},id).state;
 assert(!state.categories.includes('Khas'));assert.equal(state.prompts.at(-1).category,'Umum');
});
test('queued save before deletion prevents stale UI deleting a used category',async()=>{
 let data={[KEY]:seed()};const repo=createRepository({get:async()=>structuredClone(data),set:async v=>{data=structuredClone(v);}},id);
 const results=await Promise.allSettled([repo.mutate({type:'save',prompt:{...prompt,category:'Video'}}),repo.mutate({type:'delete-category',category:'Video'})]);
 assert.equal(results[0].status,'fulfilled');assert.equal(results[1].status,'rejected');assert.equal((await repo.read()).prompts.at(-1).category,'Video');
});

test('purge only removes a trashed record with current version and preserves other records',()=>{
 const state=seed(),record=state.prompts[0];
 assert.throws(()=>reduce(state,{type:'purge',id:record.id,version:record.version}),/tong sampah/);
 const trashed=reduce(state,{type:'trash',id:record.id,version:record.version}).state;
 assert.throws(()=>reduce(trashed,{type:'purge',id:record.id,version:record.version}),/berubah/);
 const deleted=trashed.prompts.find(p=>p.id===record.id);
 const result=reduce(trashed,{type:'purge',id:deleted.id,version:deleted.version}).state;
 assert.deepEqual(result.prompts,trashed.prompts.filter(p=>p.id!==deleted.id));
 assert.deepEqual(state.prompts[0],record);
});
test('purge frees capacity at 300 records and releases shortcut',()=>{
 let state=seed();
 while(state.prompts.length<300)state=reduce(state,{type:'save',prompt:{title:'Test',shortcut:'/test'+state.prompts.length,body:'Text'}},id).state;
 assert.throws(()=>reduce(state,{type:'save',prompt:{title:'Extra',shortcut:'/extra',body:'Text'}},id),/300/);
 const original=state.prompts[0];state=reduce(state,{type:'trash',id:original.id,version:original.version}).state;
 state=reduce(state,{type:'purge',id:original.id,version:state.prompts[0].version}).state;
 const restored=reduce(state,{type:'save',prompt:{title:'New',shortcut:original.shortcut,body:'New'}},id).state;
 assert.equal(restored.prompts.length,300);
});
test('mark-used increments usage and stamps lastUsed without clobbering others',()=>{
 const state=initialState();
 const target=state.prompts[0];
 const next=reduce(state,{type:'mark-used',id:target.id});
 const updated=next.state.prompts.find(p=>p.id===target.id);
 assert.equal(updated.uses,(target.uses||0)+1);
 assert.ok(Number.isFinite(updated.lastUsed));
 assert.equal(next.state.prompts.length,state.prompts.length);
 // legacy records without the fields remain valid
 const legacy=structuredClone(state);legacy.prompts.forEach(p=>{delete p.uses;delete p.lastUsed;});
 exportLibrary(legacy);
});
test('export keeps usage fields; import tolerates their absence',()=>{
 const state=initialState();
 const after=reduce(state,{type:'mark-used',id:state.prompts[0].id}).state;
 const exported=exportLibrary(after);
 assert.ok(exported.prompts[0].uses>=1);
 const imported=parseImport(JSON.stringify({...exported,prompts:exported.prompts.map(({uses,lastUsed,...rest})=>rest)}));
 assert.equal(imported.length,exported.prompts.length);
});
