import {educationPack} from './education-pack.mjs';
import {universityPack} from './university-pack.mjs';
import {officePack} from './office-pack.mjs';
import {$,request,status,button,preparePrompt,wireUse} from './ui-common.mjs';
import {initBackup} from './backup.mjs';
import {validatePrompt,parseImport,importPlan,exportLibrary,MAX_RECORDS,MAX_IMPORT_BYTES,categoryNames,categoryOf} from './domain.mjs';
let state=null, editing=null, dirty=false, trash=false, pendingImport='', busy=false, category='', page=1;
const backup=initBackup(document,chrome,request);
// Maklumat saya: local-only key-value pairs used to prefill prompt forms.
let myInfo={};
async function loadMyInfo(){try{const r=await request({type:'my-info'});if(r?.values)myInfo=r.values;renderMyInfo();}catch{}}
function renderMyInfo(){
  const box=$('my-info-fields');if(!box)return;
  box.replaceChildren();
  for(const [k,v] of Object.entries(myInfo)){
    const row=document.createElement('div');row.className='my-info-row';
    const label=document.createElement('span');label.textContent=k+' = '+v;
    const del=document.createElement('button');del.type='button';del.textContent='Buang';
    del.onclick=async()=>{const {[k]:removed,...rest}=myInfo;myInfo=rest;try{await request({type:'my-info',action:'set',values:myInfo});renderMyInfo();status('Maklumat '+k+' dibuang.');}catch(error){status(error.message,true);}};
    row.append(label,del);box.append(row);
  }
  if(!Object.keys(myInfo).length){const p=document.createElement('p');p.className='hint';p.textContent='Belum ada maklumat. Tambah medan yang kerap ditulis semula.';box.append(p);}
}
$('my-info-add').onclick=async()=>{
  const k=$('my-info-key').value.trim().toLowerCase().replaceAll(' ','_');
  const v=$('my-info-value').value.trim();
  if(!k||!v){status('Isi nama medan dan nilai dahulu.',true);return;}
  if(k.includes('{')){status('Nama medan tanpa { } — contoh: nama_sekolah.',true);return;}
  myInfo={...myInfo,[k]:v};
  try{await request({type:'my-info',action:'set',values:myInfo});$('my-info-key').value='';$('my-info-value').value='';renderMyInfo();status('Maklumat '+k+' disimpan. Medan {{{'+k+'}}} akan terisi automatik dalam borang.');}catch(error){status(error.message,true);}
};
loadMyInfo();
const PAGE_SIZE=6;
function showEditor(){ $('editor-panel').hidden=false;document.querySelector('.workspace').classList.add('is-editing'); }
function closeEditor(){ $('editor-panel').hidden=true;document.querySelector('.workspace').classList.remove('is-editing'); }
function rawDraft(){return {title:$('title').value,shortcut:$('shortcut').value,body:$('body').value,category:$('category').value};}
wireUse();
function draftGuard(){return !dirty || confirm('Draf belum disimpan. Teruskan dan lepaskan perubahan draf ini?');}
function markClean(){dirty=false;$('draft-status').textContent=editing?'Perubahan disimpan pada peranti ini.':'Draf belum disimpan.';}
function clearFieldErrors(){document.querySelectorAll('.field-error').forEach(node=>node.remove());for(const id of ['title','shortcut','body','category']){$(id).removeAttribute('aria-invalid');$(id).removeAttribute('aria-describedby');}}
function newDraft(){clearFieldErrors();editing=null;$('editor-form').reset();$('editor-title').textContent='Prompt baharu';$('category').value=category || 'Umum';$('trash-current').hidden=true;$('variant-current').hidden=true;markClean();}
function setBusy(value){busy=value;for(const id of ['education-pack','university-pack','office-pack','new','save','reload','import','export','confirm-import','cancel-import','cancel-edit','variant-current','backup-choose','backup-now','backup-forget'])$(id).disabled=value;for(const field of $('editor-form').querySelectorAll('input,textarea,button'))field.disabled=value;if(state)refreshCategoryButtons();}
function editPrompt(prompt){
  if(busy||!draftGuard())return;
  clearFieldErrors();editing={id:prompt.id,version:prompt.version};
  $('title').value=prompt.title;$('shortcut').value=prompt.shortcut;$('body').value=prompt.body;$('category').value=categoryOf(prompt);
  $('editor-title').textContent='Edit prompt';$('trash-current').hidden=false;$('variant-current').hidden=false;$('variant-current').hidden=false;markClean();showEditor();render();$('title').focus();
}
function render() {
  $('list').replaceChildren();if(!state)return;
  $('capacity').textContent=`${state.prompts.length} / ${MAX_RECORDS} rekod digunakan · ${state.prompts.filter(p=>p.deleted).length} dalam tong sampah`;
  const all=state.prompts.filter(p=>p.deleted===trash);
  const names=categoryNames(state).sort((a,b)=>a.localeCompare(b,'ms'));
  if(category&&!names.includes(category))category='';
  refreshCategoryButtons();
  $('categories').replaceChildren();
  for(const name of ['',...names]){const b=button(name || 'Semua kategori',()=>{category=name;page=1;render();});b.setAttribute('aria-pressed',String(category===name));const count=document.createElement('span');count.textContent=name?all.filter(p=>categoryOf(p)===name).length:all.length;b.append(count);$('categories').append(b);}
  $('category-options').replaceChildren();for(const name of names){const option=document.createElement('option');option.value=name;$('category-options').append(option);}
  const query=$('search').value.trim().toLocaleLowerCase('ms');
  const prompts=all.filter(p=>(!category||categoryOf(p)===category) && (p.title+' '+p.shortcut+' '+categoryOf(p)).toLocaleLowerCase('ms').includes(query)).sort((a,b)=>a.title.localeCompare(b.title,'ms'));
  const pages=Math.max(1,Math.ceil(prompts.length/PAGE_SIZE));page=Math.min(page,pages);
  $('list-title').textContent=category || (trash?'Tong sampah':'Semua prompt');$('count').textContent=prompts.length+' prompt'+(trash?' · Boleh dipulihkan':' · Pilih dan guna semula');
  $('page-info').textContent='Halaman '+page+' / '+pages;$('previous').disabled=page===1;$('next').disabled=page===pages;document.querySelector('.pagination').hidden=prompts.length<=PAGE_SIZE;
  if(!prompts.length){const p=document.createElement('p');p.className='empty';p.textContent=query||category?'Tiada padanan. Tukar kategori atau kosongkan carian.':trash?'Tong sampah kosong.':'Belum ada prompt aktif. Klik Prompt baharu untuk bermula.';$('list').append(p);}
  for(const prompt of prompts.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE)){
    const article=document.createElement('article');article.className='prompt-row'+(editing?.id===prompt.id?' selected':'');
    const info=document.createElement('div');info.className='prompt-info';
    const title=document.createElement('h2');title.textContent=prompt.title;
    const meta=document.createElement('div');meta.className='prompt-meta';const code=document.createElement('code');code.textContent=prompt.shortcut;const tag=document.createElement('span');tag.textContent=categoryOf(prompt);const use=document.createElement('span');use.className='use-count';use.textContent=(prompt.uses?prompt.uses+'× guna':(prompt.lastUsed?'pernah guna':'belum guna'));meta.append(code,tag,use);
    const summary=document.createElement('p');summary.className='excerpt';summary.textContent=prompt.body.replace(/\s+/g,' ').slice(0,120);info.append(title,meta,summary);
    const actions=document.createElement('div');actions.className='row-actions';
    if(!trash){actions.append(button('Guna',()=>{if(!busy)preparePrompt(prompt);},'primary'),button('Edit',()=>editPrompt(prompt)));}
    else actions.append(button('Pulihkan',()=>mutateRecord('restore',prompt),'primary'),button('Padam kekal',()=>{if(!busy&&confirm('Padam kekal '+prompt.title+'? Tindakan ini tidak boleh dibatalkan. Eksport sandaran dahulu jika diperlukan.'))mutateRecord('purge',prompt);},'danger'));
    article.append(info,actions);$('list').append(article);
  }
}
async function load(){if(busy)return;setBusy(true);try{state=(await request({type:'read'})).state;render();status('Koleksi dimuatkan. Semua prompt disimpan pada peranti ini.');}catch(error){status(error.message,true);}finally{setBusy(false);}}
async function deleteCategory(name){if(busy)return;setBusy(true);try{state=(await request({type:'delete-category',category:name})).state;backup.schedule();category='';page=1;$('search').value='';render();$('list-title').focus();status('Kategori '+name+' dipadam. Taip nama kategori itu semasa menyimpan prompt untuk menciptanya semula.');}catch(error){status(error.message,true);}finally{setBusy(false);refreshCategoryButtons();}}
function refreshCategoryButtons(){
 const b=$('delete-category'),help=$('delete-category-help');
 b.hidden=!category;help.hidden=!category;
 const used=!!state?.prompts.some(p=>categoryOf(p)===category);
 b.disabled=busy||used||!category;
 help.textContent=used?'Kategori masih mempunyai prompt, termasuk dalam tong sampah.':'Kategori kosong boleh dipadam.';
}
$('delete-category').onclick=()=>{if(category&&!busy&&!$('delete-category').disabled)deleteCategory(category);};
async function mutateRecord(type,prompt){if(busy)return;if(editing?.id===prompt.id && !draftGuard())return;setBusy(true);try{state=(await request({type,id:prompt.id,version:prompt.version})).state;backup.schedule();if(editing?.id===prompt.id){newDraft();closeEditor();}render();status(type==='trash'?'Prompt dipindahkan ke tong sampah. Anda boleh memulihkannya.':type==='purge'?'Prompt dipadam kekal. Ruang koleksi telah dibebaskan.':'Prompt dipulihkan.');}catch(error){status(error.message,true);}finally{setBusy(false);}}
function showFieldError(error){
 const message=error.message;let id;
 if(/pintasan|huruf atau nombor selepas/i.test(message))id='shortcut';
 else if(/Nama prompt/i.test(message))id='title';
 else if(/Kategori mesti/i.test(message))id='category';
 else if(/Prompt mesti|20 medan/i.test(message))id='body';
 if(id){const field=$(id),node=document.createElement('p');node.className='field-error';node.id=id+'-error';node.textContent=message;document.getElementById(node.id)?.remove();field.after(node);field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',node.id);field.focus();}
 status(message,true);
}
$('editor-form').addEventListener('input',event=>{const field=event.target;if(field.id){document.getElementById(field.id+'-error')?.remove();field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby');}});
$('editor-form').addEventListener('input',()=>{dirty=true;$('draft-status').textContent='Perubahan belum disimpan.';});
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});
$('editor-form').addEventListener('submit',async event=>{event.preventDefault();if(busy)return;const raw=rawDraft();try{const prompt=validatePrompt(raw);setBusy(true);const response=await request({type:'save',prompt,...editing});state=response.state;backup.schedule();const record=state.prompts.find(p=>p.shortcut===prompt.shortcut);editing={id:record.id,version:record.version};$('shortcut').value=record.shortcut;$('category').value=record.category;$('editor-title').textContent='Edit prompt';$('trash-current').hidden=false;category=record.category;trash=false;page=1;$('search').value='';$('active-view').setAttribute('aria-pressed','true');$('trash-view').setAttribute('aria-pressed','false');markClean();render();status('Prompt berjaya disimpan.');}catch(error){setBusy(false);showFieldError(error);}finally{setBusy(false);}});
$('new').onclick=()=>{if(draftGuard()){newDraft();showEditor();$('title').focus();}};
$('cancel-edit').onclick=()=>{if(draftGuard()){newDraft();closeEditor();render();$('new').focus();}};
$('preview').onclick=()=>{try{preparePrompt(validatePrompt(rawDraft()));}catch(error){status(error.message,true);}};
$('search').oninput=()=>{page=1;render();};
$('previous').onclick=()=>{page--;render();};$('next').onclick=()=>{page++;render();};
$('variant-current').onclick=()=>{if(!draftGuard())return;
  editing=null;
  const base=($('shortcut').value.replace(/^\\/,'')||'varian');
  let candidate=base;let suffix=2;
  while(state?.prompts.some(p=>p.shortcut==='/'+candidate))candidate=base+'-'+(++suffix);
  $('shortcut').value='/'+candidate;
  $('title').value=($('title').value||'Prompt')+' (varian)';
  $('editor-title').textContent='Prompt baharu';
  $('trash-current').hidden=true;$('variant-current').hidden=true;
  dirty=true;$('draft-status').textContent='Varian belum disimpan.';
  status('Draf varian sedia. Semak, ubah suai dan simpan sebagai prompt baharu.');
};
$('trash-current').onclick=()=>{const prompt=state?.prompts.find(p=>p.id===editing?.id);if(prompt)mutateRecord('trash',prompt);};
function switchView(deleted){trash=deleted;page=1;category='';$('active-view').setAttribute('aria-pressed',String(!trash));$('trash-view').setAttribute('aria-pressed',String(trash));render();}
$('active-view').onclick=()=>switchView(false);$('trash-view').onclick=()=>switchView(true);
$('reload').onclick=()=>{if(draftGuard()){newDraft();closeEditor();load();}};
$('export').onclick=async()=>{if(busy)return;setBusy(true);try{state=(await request({type:'read'})).state;const blob=new Blob([JSON.stringify(exportLibrary(state),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='taipje-sandaran-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);status('Muat turun sandaran dimulakan. Fail termasuk prompt aktif dan tong sampah.');render();}catch(error){status(error.message,true);}finally{setBusy(false);}};
$('import').onclick=()=>$('import-file').click();
$('import-file').onchange=async()=>{const file=$('import-file').files[0];$('import-file').value='';if(!file||busy)return;setBusy(true);try{if(file.size>MAX_IMPORT_BYTES)throw new Error('Fail melebihi had 8 MB. Pilih sandaran yang lebih kecil.');const text=await file.text();const imported=parseImport(text);state=(await request({type:'read'})).state;const plan=importPlan(state,imported);pendingImport=text;$('import-error').textContent='';$('import-summary').textContent=`${plan.add.length} prompt akan ditambah (${plan.add.filter(p=>p.deleted).length} dalam tong sampah). ${plan.skipped} pintasan berulang akan dilangkau.`;$('import-dialog').showModal();}catch(error){status(error.message,true);}finally{setBusy(false);}};
$('office-pack').onclick=async()=>{if(busy)return;setBusy(true);try{state=(await request({type:'read'})).state;pendingImport=JSON.stringify(officePack);const plan=importPlan(state,parseImport(pendingImport));$('import-error').textContent='';$('import-summary').textContent=`${plan.add.length} templat pejabat akan ditambah; ${plan.skipped} pintasan sedia ada dilangkau. Termasuk /minitrasmi, /emelrasmi, /laporan, /arahanstaf, /aduan, /memo, /pengumuman dan /cadangan. Sesuai untuk kakitangan pejabat dan pentadbiran; guna penanda tempat, jangan tampal maklumat sulit.`;$('import-dialog').showModal();}catch(error){status(error.message,true);}finally{setBusy(false);}};
$('university-pack').onclick=async()=>{if(busy)return;setBusy(true);try{state=(await request({type:'read'})).state;pendingImport=JSON.stringify(universityPack);const plan=importPlan(state,parseImport(pendingImport));$('import-error').textContent='';$('import-summary').textContent=`${plan.add.length} templat universiti akan ditambah; ${plan.skipped} pintasan sedia ada dilangkau. Termasuk /konsep, /notakuliah, /tugasan, /fyp, /litrev, /parafrasa, /english, /rujukan, /slaid, /soalan, /liason, /resume, /minit dan /kod. Templat untuk pelajar universiti Malaysia; nota privasi: jangan tampal nombor matriks, kad pengenalan atau data sulit syarikat.`;$('import-dialog').showModal();}catch(error){status(error.message,true);}finally{setBusy(false);}};
$('education-pack').onclick=async()=>{if(busy)return;setBusy(true);try{state=(await request({type:'read'})).state;pendingImport=JSON.stringify(educationPack);const plan=importPlan(state,parseImport(pendingImport));$('import-error').textContent='';$('import-summary').textContent=`${plan.add.length} templat contoh akan ditambah; ${plan.skipped} pintasan sedia ada dilangkau. Termasuk /rph-struktur, /kuiz-struktur, /aktiviti, /semakfakta, /semakbias, /kritik, /portfolio, /chibi, /lembaran, /rubrik, /tiketkeluar, /intervensi /maklumbalas, /diorama, /pelekat dan /komik. Templat pendidikan diolah berasaskan Panduan Literasi AI 2026; portfolio dan chibi ialah contoh tambahan. Bukan templat rasmi atau pengesahan KPM.`;$('import-dialog').showModal();}catch(error){status(error.message,true);}finally{setBusy(false);}};
$('cancel-import').onclick=()=>{pendingImport='';$('import-dialog').close();};
$('import-dialog').addEventListener('cancel',event=>{if(busy)event.preventDefault();});
$('confirm-import').onclick=async()=>{if(busy||!pendingImport)return;setBusy(true);try{const response=await request({type:'import',text:pendingImport});state=response.state;pendingImport='';backup.schedule();$('import-dialog').close();render();status(`${response.added} prompt ditambah; ${response.skipped} pintasan berulang dilangkau.`);}catch(error){$('import-error').textContent=error.message;}finally{setBusy(false);}};
// First-run onboarding: choose an audience, import the matching pack, learn the / trigger.
(async()=>{
  const KEY='taipjeOnboarded';
  try{
    const seen=(await chrome.storage.local.get(KEY))[KEY];
    if(seen)return;
    $('onboard-dialog').addEventListener('cancel',event=>event.preventDefault());
    const finish=async()=>{await chrome.storage.local.set({[KEY]:true});$('onboard-dialog').close();};
    const importPack=async pack=>{try{const plan=importPlan(state??{schemaVersion:1,revision:1,prompts:[],categories:[]},parseImport(JSON.stringify(pack)));if(plan.add.length)state=(await request({type:'import',text:JSON.stringify(pack)})).state;render();}catch{}};
    $('onboard-guru').onclick=async()=>{await importPack(educationPack);await finish();status('Templat guru ditambah. Taip / pada ruang mesej laman AI untuk mula.');};
    $('onboard-pelajar').onclick=async()=>{await importPack(universityPack);await finish();status('Templat universiti ditambah. Taip / pada ruang mesej laman AI untuk mula.');};
    $('onboard-pejabat').onclick=async()=>{await importPack(officePack);await finish();status('Templat pejabat ditambah. Taip / pada ruang mesej laman AI untuk mula.');};
    $('onboard-skip').onclick=finish;
    $('onboard-dialog').showModal();
  }catch{}
})();
load().then(()=>{
  // Deep link from the in-page prompt panel: open the editor on one prompt.
  const id=new URLSearchParams(location.hash.slice(1)).get('prompt');
  if(!id)return;
  const tryOpen=()=>{const target=state?.prompts.find(p=>p.id===id&&!p.deleted);if(target){category=categoryOf(target);page=1;editPrompt(target);}else if(busy)setTimeout(tryOpen,100);};
  tryOpen();
});
