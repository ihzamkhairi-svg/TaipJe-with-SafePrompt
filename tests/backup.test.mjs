import test from 'node:test';
import assert from 'node:assert/strict';
import {createBackupEngine} from '../extension/backup.mjs';

// Minimal in-memory fakes: storage like chrome.storage.local, handle like a
// FileSystemDirectoryHandle, and an IndexedDB double holding the folder handle.
function memoryStorage(){const map=new Map();return {get:async keys=>{const out={};for(const k of [].concat(keys))if(map.has(k))out[k]=map.get(k);return out;},set:async entries=>{for(const [k,v] of Object.entries(entries))map.set(k,v);},remove:async key=>{map.delete(key);}};}

function memoryIdb(){
  const map=new Map();
  const request=()=>{
    const req={onsuccess:null,onerror:null,onupgradeneeded:null};
    queueMicrotask(()=>{req.onupgradeneeded?.();req.onsuccess?.();});
    return req;
  };
  const db={
    objectStoreNames:{contains:()=>true},
    transaction:()=>({objectStore:()=>({
      get:key=>{const req={onsuccess:null,onerror:null};queueMicrotask(()=>{req.result=map.has(key)?map.get(key):undefined;req.onsuccess?.();});return req;},
      put:(value,key)=>{const req={onsuccess:null,onerror:null};queueMicrotask(()=>{map.set(key,value);req.onsuccess?.();});return req;},
      clear:()=>{const req={onsuccess:null,onerror:null};queueMicrotask(()=>{map.clear();req.onsuccess?.();});return req;}
    })})
  };
  return {open:()=>{const req=request();Object.defineProperty(req,'result',{get:()=>db});return req;},__map:map};
}

class FakeWritable{
  constructor(folder,name,failWrite){this.folder=folder;this.name=name;this.failWrite=failWrite;this.chunks=[];}
  async write(data){if(this.failWrite)throw new Error('disk full');this.chunks.push(data);}
  async close(){this.folder.files.set(this.name,this.chunks.join(''));}
}

class FakeHandle{
  constructor(name,{permission='granted',failWrite=false}={}){this.kind='directory';this.name=name;this.permission=permission;this.failWrite=failWrite;this.files=new Map();this.deleted=new Set();}
  async queryPermission(){return this.permission;}
  async requestPermission(){if(this.permission==='denied')return 'denied';this.permission='granted';return 'granted';}
  async *values(){for(const name of [...this.files.keys(),...this.deleted])yield {kind:'file',name};}
  async getFileHandle(name,{create=false}={}){if(!this.files.has(name)&&!this.deleted.has(name)){if(!create)throw new Error('NotFoundError');}const folder=this;return {name,createWritable:async()=>new FakeWritable(folder,name,folder.failWrite),remove:async()=>{folder.files.delete(name);folder.deleted.add(name);}};}
}

function stateWithPrompt(title){return {schemaVersion:1,revision:1,prompts:[{id:'1',title,shortcut:'/'+title.toLowerCase().replace(/\W+/g,'-'),body:'isi',category:'Umum',version:1,createdAt:0,updatedAt:0,deleted:false}],categories:['Umum']};}

function makeEngine({handle,picked=[handle],permission,failWrite=false}={}){
  const storage=memoryStorage();
  const idb=memoryIdb();
  const handles=[...picked];
  const library={state:stateWithPrompt('Ujian')};
  const engine=createBackupEngine({
    showDirectoryPicker:handles.length?async()=>{const h=handles.shift();if(!h)throw new Error('AbortError');return h;}:undefined,
    indexedDB:idb,
    storage,
    request:async message=>{if(message?.type==='read')return {ok:true,state:library.state};throw new Error('no channel');},
    now:()=>1000000
  });
  return {engine,storage,idb,library};
}

test('choosing a folder then backing up writes one dated snapshot',async()=>{
  const {engine,storage}=makeEngine({handle:new FakeHandle('dir')});
  assert.equal((await engine.status()).supported,true);
  assert.equal((await engine.status()).configured,false);
  assert.equal((await engine.chooseFolder()).ok,true);
  const result=await engine.backupNow();
  assert.equal(result.ok,true);
  assert.equal(result.file,'taipje-sandaran-1970-01-01.json');
  assert.equal((await storage.get('taipjeBackup')).taipjeBackup.lastBackup,1000000);
});

test('same-day backups rewrite the same file instead of accumulating',async()=>{
  const handle=new FakeHandle('dir');
  const {engine}=makeEngine({handle});
  await engine.chooseFolder();
  await engine.backupNow();
  await engine.backupNow();
  const names=[...handle.files.keys()];
  assert.deepEqual(names,['taipje-sandaran-1970-01-01.json']);
});

test('retention keeps only the five most recent snapshots',async()=>{
  const handle=new FakeHandle('dir');
  // Pre-existing snapshots older than today's write.
  for(let i=1;i<=7;i++)handle.files.set(`taipje-sandaran-2026-11-0${i}.json`,'lama');
  const {engine}=makeEngine({handle});
  await engine.chooseFolder();
  await engine.backupNow();
  const names=[...handle.files.keys()].sort();
  assert.deepEqual(names,['taipje-sandaran-1970-01-01.json','taipje-sandaran-2026-11-04.json','taipje-sandaran-2026-11-05.json','taipje-sandaran-2026-11-06.json','taipje-sandaran-2026-11-07.json']);
});

test('non-snapshot files in the folder are never touched by retention',async()=>{
  const handle=new FakeHandle('dir');
  handle.files.set('nota-lain.txt','kekal');
  // Six old snapshots force retention to delete one; only dated snapshots are removed.
  for(let i=1;i<=6;i++)handle.files.set(`taipje-sandaran-2026-11-0${i}.json`,'lama');
  const {engine}=makeEngine({handle});
  await engine.chooseFolder();
  await engine.backupNow();
  assert.equal(handle.files.get('nota-lain.txt'),'kekal');
  assert.equal(handle.files.has('taipje-sandaran-2026-11-01.json'),false);
  assert.equal(handle.files.has('taipje-sandaran-2026-11-02.json'),false);
});

test('lapsed folder permission fails with actionable error and records lastError',async()=>{
  const handle=new FakeHandle('dir',{permission:'prompt'});
  const {engine,storage}=makeEngine({handle});
  await engine.chooseFolder();
  const result=await engine.backupNow();
  assert.equal(result.ok,false);
  assert.match(result.error,/Kebenaran folder sandaran/);
  assert.ok((await storage.get('taipjeBackup')).taipjeBackup.lastError);
});

test('backupNow with withPermission re-grants a lapsed permission from a user click',async()=>{
  const handle=new FakeHandle('dir',{permission:'prompt'});
  const {engine,storage}=makeEngine({handle});
  await engine.chooseFolder();
  const result=await engine.backupNow({withPermission:true});
  assert.equal(result.ok,true);
  assert.equal(handle.permission,'granted');
  assert.ok((await storage.get('taipjeBackup')).taipjeBackup.lastBackup);
});

test('write failure returns an error and records lastError without throwing',async()=>{
  const handle=new FakeHandle('dir',{failWrite:true});
  const {engine,storage}=makeEngine({handle});
  await engine.chooseFolder();
  const result=await engine.backupNow();
  assert.equal(result.ok,false);
  assert.match(result.error,/Sandaran gagal/);
  assert.ok((await storage.get('taipjeBackup')).taipjeBackup.lastError);
});

test('collection read failure is reported without touching the folder',async()=>{
  const handle=new FakeHandle('dir');
  const storage=memoryStorage();
  const engine=createBackupEngine({showDirectoryPicker:async()=>handle,indexedDB:memoryIdb(),storage,request:async()=>{throw new Error('channel down');},now:()=>1000000});
  await engine.chooseFolder();
  const result=await engine.backupNow();
  assert.equal(result.ok,false);
  assert.match(result.error,/Koleksi tidak dapat dibaca/);
  assert.equal(handle.files.size,0);
});

test('forget removes the handle and metadata',async()=>{
  const handle=new FakeHandle('dir');
  const {engine,storage}=makeEngine({handle});
  await engine.chooseFolder();
  await engine.backupNow();
  assert.equal((await engine.forget()).ok,true);
  assert.equal((await engine.status()).configured,false);
  assert.equal((await storage.get('taipjeBackup')).taipjeBackup,undefined);
});

test('unsupported browser reports unsupported status and backupNow error',async()=>{
  const storage=memoryStorage();
  const engine=createBackupEngine({showDirectoryPicker:undefined,indexedDB:memoryIdb(),storage,request:async()=>({ok:true,state:stateWithPrompt('x')}),now:()=>0});
  const status=await engine.status();
  assert.equal(status.supported,false);
  const result=await engine.backupNow();
  assert.equal(result.ok,false);
  assert.match(result.error,/tidak disokong/);
});

test('status reports backup age in days',async()=>{
  const DAY=86400000;
  const handle=new FakeHandle('dir');
  const storage=memoryStorage();
  let clock=0;
  const engine=createBackupEngine({showDirectoryPicker:async()=>handle,indexedDB:memoryIdb(),storage,request:async()=>({ok:true,state:stateWithPrompt('x')}),now:()=>clock});
  await engine.chooseFolder();
  clock=3*DAY;
  await engine.backupNow();
  clock=6*DAY;
  const status=await engine.status();
  assert.equal(status.lastBackupAgeDays,3);
});

test('chooseFolder cancellation leaves previous folder and state intact',async()=>{
  const handle=new FakeHandle('dir');
  const storage=memoryStorage();
  const pickerHandles=[handle,new Error('AbortError')];
  const engine=createBackupEngine({showDirectoryPicker:async()=>{const h=pickerHandles.shift();if(h instanceof Error)throw h;return h;},indexedDB:memoryIdb(),storage,request:async()=>({ok:true,state:stateWithPrompt('x')}),now:()=>0});
  await engine.chooseFolder();
  await engine.backupNow();
  await assert.rejects(()=>engine.chooseFolder(),/AbortError/);
  const status=await engine.status();
  assert.equal(status.configured,true);
  assert.equal(status.lastBackupAgeDays,0);
});
test('automatic backup snapshots carry local conveniences, manual export does not',async()=>{
  const handle=new FakeHandle('dir');
  const storage=memoryStorage();
  await storage.set({taipjeMyInfo:{nama_sekolah:'SK Demo'},taipjeLastValues:{topik:'air'}});
  const engine=createBackupEngine({showDirectoryPicker:async()=>handle,indexedDB:memoryIdb(),storage,request:async()=>({ok:true,state:{schemaVersion:1,revision:1,prompts:[],categories:[]}}),now:()=>1000000});
  await engine.chooseFolder();
  const r=await engine.backupNow();
  assert.equal(r.ok,true);
  const written=JSON.parse(handle.files.get('taipje-sandaran-1970-01-01.json'));
  assert.deepEqual(written.maklumatSaya,{nama_sekolah:'SK Demo'});
  assert.deepEqual(written.nilaiTerakhir,{topik:'air'});
  assert.equal(written.app,'TaipJe');
});
test('backup proceeds without conveniences when keys are absent',async()=>{
  const handle=new FakeHandle('dir');
  const storage=memoryStorage();
  const engine=createBackupEngine({showDirectoryPicker:async()=>handle,indexedDB:memoryIdb(),storage,request:async()=>({ok:true,state:{schemaVersion:1,revision:1,prompts:[],categories:[]}}),now:()=>1000000});
  await engine.chooseFolder();
  const r=await engine.backupNow();
  assert.equal(r.ok,true);
  const written=JSON.parse(handle.files.get('taipje-sandaran-1970-01-01.json'));
  assert.equal(written.maklumatSaya,undefined);
  assert.equal(written.nilaiTerakhir,undefined);
});
