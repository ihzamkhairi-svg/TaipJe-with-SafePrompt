import {exportLibrary} from './domain.mjs';

// Automatic local backups use the File System Access API from the Manager page.
// The folder handle lives in IndexedDB (handles cannot be stored in chrome.storage),
// backup metadata in chrome.storage.local, and snapshot files on the user's disk.
// No new manifest permissions; no network; nothing leaves the device.
const DB_NAME='taipje-backup',STORE='handles',KEY='folder',META_KEY='taipjeBackup';
const RETENTION=5,FILE_PREFIX='taipje-sandaran-',DAY=86400000;

function openStore(indexedDB){
  const open=()=>new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
  const done=(db,mode,fn)=>new Promise((resolve,reject)=>{const request=fn(db.transaction(STORE,mode).objectStore(STORE));request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
  return {
    async get(){const db=await open();if(!db.objectStoreNames.contains(STORE))return undefined;return await done(db,'readonly',s=>s.get(KEY));},
    async set(handle){const db=await open();return await done(db,'readwrite',s=>s.put(handle,KEY));},
    async clear(){const db=await open();if(!db.objectStoreNames.contains(STORE))return;return await done(db,'readwrite',s=>s.clear());}
  };
}

export function createBackupEngine(deps) {
  const supported=typeof deps.showDirectoryPicker==='function';
  const storage=deps.storage;
  const handles=supported?openStore(deps.indexedDB):null;
  let queue=Promise.resolve();
  const serial=fn=>{const pending=queue.then(fn);queue=pending.catch(()=>{});return pending;};
  async function readMeta(){return (await storage.get(META_KEY))[META_KEY] ?? {};}
  async function writeMeta(meta){await storage.set({[META_KEY]:meta});}
  return {
    supported,
    async status(){
      const now=(deps.now ?? Date.now)();
      const meta=await readMeta();
      if(!supported)return {supported:false,meta};
      const handle=await handles.get();
      if(!handle)return {supported:true,configured:false,meta};
      return {supported:true,configured:true,meta,lastBackupAgeDays:Number.isFinite(meta.lastBackup)?Math.floor((now-meta.lastBackup)/DAY):null};
    },
    chooseFolder:()=>serial(async()=>{
      const handle=await deps.showDirectoryPicker({mode:'readwrite'});
      await handles.set(handle);
      await writeMeta({});
      return {ok:true};
    }),
    forget:()=>serial(async()=>{
      await handles.clear();
      await storage.remove(META_KEY);
      return {ok:true};
    }),
    // A user gesture (button click) may re-grant a lapsed permission via withPermission.
    backupNow:(options={})=>serial(async()=>{
      if(!supported)return {ok:false,error:'Sandaran automatik tidak disokong Chrome ini. Gunakan Eksport sandaran, atau kemas kini Chrome kepada versi terkini.'};
      const handle=await handles.get();
      if(!handle)return {ok:false,error:'Tiada folder sandaran dipilih.'};
      let state;
      try{state=(await deps.request({type:'read'})).state;}catch{return {ok:false,error:'Koleksi tidak dapat dibaca. Sandaran tidak dibuat.'};}
      try{
        if(options.withPermission && handle.requestPermission)await handle.requestPermission({mode:'readwrite'});
        if(handle.queryPermission && await handle.queryPermission({mode:'readwrite'})!=='granted'){await writeMeta({lastError:'Kebenaran folder sandaran ditarik balik.'});return {ok:false,error:'Kebenaran folder sandaran telah ditarik balik. Klik Sandarkan sekarang untuk memberi kebenaran semula.'};}
        const timestamp=(deps.now ?? Date.now)();
        const name=FILE_PREFIX+new Date(timestamp).toISOString().slice(0,10)+'.json';
        const file=await handle.getFileHandle(name,{create:true});
        const writable=await file.createWritable();
        const snapshot=exportLibrary(state);
        // Local conveniences ride along with automatic backups so a machine change
        // restores them, but they stay out of manual exports that users may share.
        try{
          const extra=await deps.storage.get(['taipjeMyInfo','taipjeLastValues']);
          if(extra.taipjeMyInfo&&Object.keys(extra.taipjeMyInfo).length)snapshot.maklumatSaya=extra.taipjeMyInfo;
          if(extra.taipjeLastValues&&Object.keys(extra.taipjeLastValues).length)snapshot.nilaiTerakhir=extra.taipjeLastValues;
        }catch{}
        await writable.write(JSON.stringify(snapshot,null,2));
        await writable.close();
        // Keep only the RETENTION most recent snapshots. The just-written file
        // is always kept; older ones are ranked by the date in their filename.
        const names=[];
        for await(const entry of handle.values())if(entry.kind==='file' && entry.name.startsWith(FILE_PREFIX) && entry.name!==name)names.push(entry.name);
        names.sort();
        for(const old of names.slice(0,Math.max(0,names.length-(RETENTION-1))))await (await handle.getFileHandle(old)).remove();
        await writeMeta({lastBackup:timestamp});
        return {ok:true,file:name};
      }catch(error){
        await writeMeta({lastError:String(error?.message||error)});
        return {ok:false,error:'Sandaran gagal ditulis ke folder. Semak folder masih wujud dan boleh ditulis, atau pilih folder semula.'};
      }
    })
  };
}

export function initBackup(document,chrome,request,now=Date.now) {
  const $=id=>document.getElementById(id);
  const engine=createBackupEngine({showDirectoryPicker:globalThis.showDirectoryPicker?.bind(globalThis),indexedDB:globalThis.indexedDB,storage:chrome.storage.local,request,now});
  const choose=$('backup-choose'),nowButton=$('backup-now'),forget=$('backup-forget'),note=$('backup-status');
  let timer=null;
  function render(status){
    const configured=status.configured;
    if(choose)choose.hidden=configured;
    if(nowButton)nowButton.hidden=!configured;
    if(forget)forget.hidden=!configured;
    if(!note)return;
    if(!status.supported){note.textContent='Sandaran automatik memerlukan Chrome versi terkini. Gunakan butang Eksport sandaran di atas untuk simpan fail secara manual.';return;}
    if(!configured){note.textContent='Pilih folder sekali; TaipJe akan menyimpan salinan koleksi di sana secara automatik.';return;}
    const days=status.lastBackupAgeDays;
    if(status.meta?.lastError)note.textContent='Sandaran terakhir gagal: folder mungkin telah dipindah atau kebenaran ditarik balik. Klik Sandarkan sekarang untuk cuba semula.';
    else if(days===null)note.textContent='Folder sandaran sedia. Sandaran pertama akan dibuat apabila koleksi berubah.';
    else if(days===0)note.textContent='Sandaran terakhir: hari ini.';
    else if(days>=7)note.textContent='Sandaran terakhir: '+days+' hari lalu. Klik Sandarkan sekarang untuk mengemas kininya.';
    else note.textContent='Sandaran terakhir: '+days+' hari lalu.';
  }
  async function refresh(){render(await engine.status());}
  if(choose)choose.onclick=async()=>{
    try{await engine.chooseFolder();}catch{/* User cancelled the picker; keep previous state. */}
    await refresh();
  };
  if(nowButton)nowButton.onclick=async()=>{const result=await engine.backupNow({withPermission:true});if(!result.ok)note&&(note.textContent=result.error);await refresh();};
  if(forget)forget.onclick=async()=>{await engine.forget();await refresh();};
  function schedule(delay=30000){
    if(!engine.supported)return;
    clearTimeout(timer);
    timer=setTimeout(async()=>{timer=null;await engine.backupNow();await refresh();},delay);
  }
  // On load: attempt a silent backup only when a folder is configured; a lapsed
  // permission or write failure surfaces through the status line, never a prompt.
  (async()=>{render(await engine.status());await engine.backupNow();await refresh();})();
  return {schedule,refresh};
}
