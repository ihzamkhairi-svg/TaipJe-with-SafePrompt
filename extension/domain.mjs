import {visualPrompts} from './visual-templates.mjs';
import {chibiPrompt} from './chibi-template.mjs';
import {portfolioPrompt} from './portfolio-template.mjs';
import {educationPrompts} from './education-pack.mjs';
export const KEY = 'taipjeLibrary';
export const MAX_RECORDS = 300;
export const MAX_BODY = 20000;
export const MAX_IMPORT_BYTES = 8000000;
export const DEFAULT_CATEGORIES=['Umum','Pengajaran','Pentadbiran','Penulisan','Grafik','Video'];
export const categoryOf=p=>p.category || 'Umum';
export function categoryNames(state){return [...new Set([...(state.categories ?? DEFAULT_CATEGORIES),...state.prompts.map(categoryOf)])];}
function validateCategories(names){if(names!==undefined && (!Array.isArray(names)||names.length>600||names.some(n=>typeof n!=='string'||!n.trim()||n!==n.trim()||n.length>40)))fail('Senarai kategori tidak sah. Data asal tidak ditimpa.');}
export class UserError extends Error {}
const fail = message => { throw new UserError(message); };
export function normalShortcut(value) {
  if (typeof value !== 'string') fail('Pintasan perlu dalam bentuk teks.');
  const shortcut = '/' + value.trim().replace(/^\//,'').toLowerCase();
  if (!/^\/[a-z0-9][a-z0-9_-]{0,29}$/.test(shortcut)) fail('Gunakan 1–30 huruf atau nombor selepas /. Tanda - dan _ dibenarkan.');
  return shortcut;
}
export function variables(body) {return [...new Set(Array.from(body.matchAll(/\{\{\s*([\p{L}\p{N}_ -]{1,50})\s*\}\}/gu), m=>m[1].trim()))];}
export function renderPrompt(body, values) {
  const missing = variables(body).filter(name=>typeof values[name] !== 'string' || !values[name].trim());
  if (missing.length) fail('Maklumat belum dilengkapkan: '+missing.map(name=>name.replaceAll('_',' ')).join(', ')+'.');
  return body.replace(/\{\{\s*([\p{L}\p{N}_ -]{1,50})\s*\}\}/gu,(_,name)=>values[name.trim()].trim());
}
export function validatePrompt(input) {
  if (!input || typeof input !== 'object') fail('Rekod prompt tidak sah.');
  if (typeof input.title !== 'string' || !input.title.trim() || input.title.trim().length > 100) fail('Nama prompt mesti antara 1 hingga 100 aksara.');
  if (typeof input.body !== 'string' || !input.body.trim() || input.body.length > MAX_BODY) fail('Prompt mesti diisi dan tidak melebihi 20,000 aksara.');
  if (variables(input.body).length > 20) fail('Gunakan tidak lebih daripada 20 medan dalam satu prompt.');
  if (input.category !== undefined && (typeof input.category !== 'string' || input.category.trim().length > 40)) fail('Kategori mesti teks tidak melebihi 40 aksara.');
  return {title:input.title.trim(),shortcut:normalShortcut(input.shortcut),body:input.body.trim(),category:input.category?.trim() || 'Umum'};
}
export function validateState(state) {
  validateCategories(state?.categories);
  if (!state || state.schemaVersion !== 1 || !Array.isArray(state.prompts) || state.prompts.length > MAX_RECORDS || !Number.isSafeInteger(state.revision) || state.revision < 0) fail('Simpanan tidak dapat dibaca. Jangan uninstall extension; simpan fail sandaran jika ada dan dapatkan bantuan.');
  const ids = new Set(), shortcuts = new Set();
  for (const prompt of state.prompts) {
    const clean = validatePrompt(prompt);
    if (clean.shortcut !== prompt.shortcut || typeof prompt.id !== 'string' || !prompt.id || ids.has(prompt.id) || !Number.isSafeInteger(prompt.version) || prompt.version < 1 || typeof prompt.deleted !== 'boolean') fail('Struktur simpanan tidak sah. Data asal tidak ditimpa.');
    if (!Number.isFinite(prompt.createdAt) || !Number.isFinite(prompt.updatedAt)) fail('Tarikh rekod tidak sah. Data asal tidak ditimpa.');
  if (prompt.uses !== undefined && (!Number.isSafeInteger(prompt.uses) || prompt.uses < 0)) fail('Bilangan penggunaan tidak sah. Data asal tidak ditimpa.');
  if (prompt.lastUsed !== undefined && !Number.isFinite(prompt.lastUsed)) fail('Tarikh penggunaan tidak sah. Data asal tidak ditimpa.');
    if (shortcuts.has(prompt.shortcut)) fail('Simpanan mengandungi pintasan berulang. Data asal tidak ditimpa.');
    ids.add(prompt.id); shortcuts.add(prompt.shortcut);
  }
  return state;
}
export const starterPrompts = [
  {category:'Pengajaran',title:'Rancangan pengajaran harian',shortcut:'/rph',body:'Sediakan draf RPH dalam Bahasa Melayu Malaysia.\n\nMata pelajaran: {{subjek}}\nTahun / Tingkatan: {{tahun_tingkatan}}\nTopik: {{topik}}\nTempoh: {{tempoh_minit}} minit\n\nSertakan objektif yang boleh diukur, kriteria kejayaan, set induksi, aktiviti mengikut tahap murid, pentaksiran dan ruang refleksi. Cadangkan agihan masa. Jangan mereka kod DSKP; tinggalkan standard kandungan dan pembelajaran untuk pengesahan guru.'},
  {category:'Pengajaran',title:'Kuiz mengikut topik',shortcut:'/kuiz',body:'Bina {{bilangan}} soalan kuiz dalam Bahasa Melayu Malaysia.\n\nMata pelajaran: {{subjek}}\nTahap murid: {{tahap}}\nTopik: {{topik}}\n\nGunakan bahasa sesuai, gabungan aras kesukaran dan arahan jelas. Asingkan skema jawapan serta penerangan ringkas. Nyatakan perkara yang perlu disemak guru; jangan mereka rujukan kurikulum.'},
  {category:'Pentadbiran',title:'Draf surat rasmi',shortcut:'/surat',body:'Drafkan surat rasmi dalam Bahasa Melayu Malaysia.\n\nPengirim: {{pengirim}}\nPenerima: {{penerima}}\nTujuan: {{tujuan}}\nButiran: {{butiran}}\n\nGunakan tajuk jelas, bahasa sopan dan perenggan ringkas. Tandakan maklumat belum diberikan sebagai [UNTUK DILENGKAPKAN]. Jangan mereka nombor rujukan, kelulusan atau komitmen rasmi.'},
  {category:'Penulisan',title:'Semak tulisan',shortcut:'/semak',body:'Semak teks yang saya berikan selepas arahan ini dari segi ejaan, tatabahasa dan kejelasan menggunakan Bahasa Melayu Malaysia. Kekalkan maksud serta fakta asal. Berikan versi yang diperbaik dan senarai ringkas perubahan. Jika fakta tidak dapat disahkan, tandakan untuk semakan, bukan mereka jawapan.'}
];
starterPrompts[0]={...educationPrompts[0],shortcut:'/rph'};
starterPrompts[1]={...educationPrompts[1],shortcut:'/kuiz'};
starterPrompts.push(...educationPrompts.slice(2));
export function initialState(id = ()=>crypto.randomUUID(), now = Date.now()) {
  return {schemaVersion:1,revision:0,prompts:[...starterPrompts,portfolioPrompt,chibiPrompt,...visualPrompts].map(p=>({...p,id:id(),version:1,createdAt:now,updatedAt:now,deleted:false}))};
}
export function parseImport(text) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > MAX_IMPORT_BYTES) fail('Fail terlalu besar. Had import ialah 8 MB.');
  let data; try {data=JSON.parse(text);} catch {fail('Fail bukan JSON yang sah. Pilih fail eksport TaipJe.');}
  if (data?.app !== 'TaipJe' || data.schemaVersion !== 1 || !Array.isArray(data.prompts) || data.prompts.length > MAX_RECORDS) fail('Format fail tidak disokong. Gunakan eksport TaipJe versi 1, maksimum 300 prompt.');
  validateCategories(data.categories);
  const seen = new Set();
  return data.prompts.map(p=>{
    const clean=validatePrompt(p);
    if (p.deleted !== undefined && typeof p.deleted !== 'boolean') fail('Status tong sampah dalam fail tidak sah.');
    if(seen.has(clean.shortcut)) fail('Fail mengandungi pintasan berulang: '+clean.shortcut);
    seen.add(clean.shortcut);
    return {...clean,deleted:p.deleted === true};
  });
}
export function exportLibrary(state) {validateState(state);return {app:'TaipJe',schemaVersion:1,categories:categoryNames(state),exportedAt:new Date().toISOString(),prompts:state.prompts.map(({title,shortcut,body,deleted,category,uses,lastUsed})=>({title,shortcut,body,deleted,category:category || 'Umum',...(uses?{uses}:{}),...(lastUsed?{lastUsed}:{})}))};}
export function importPlan(state, imported) {
  const existing=new Set(state.prompts.map(p=>p.shortcut));
  const add=imported.filter(p=>!existing.has(p.shortcut));
  if(state.prompts.length+add.length>MAX_RECORDS) fail('Import melebihi had 300 rekod termasuk tong sampah. Fail asal kekal selamat.');
  return {add,skipped:imported.length-add.length};
}
export function reduce(state, action, id=()=>crypto.randomUUID(), now=Date.now()) {
  validateState(state);
  const next=structuredClone(state);
  next.categories=categoryNames(state);
  let result={};
  if(action.type==='save') {
    const clean=validatePrompt(action.prompt);
    const record=action.id ? next.prompts.find(p=>p.id===action.id) : null;
    if(action.id && (!record || record.deleted)) fail('Prompt sudah dipindahkan atau tiada. Muat semula koleksi. Draf anda masih di sini.');
    if(record && record.version!==action.version) fail('Prompt telah berubah di tab lain. Salin draf anda dahulu, kemudian muat semula koleksi.');
    if(next.prompts.some(p=>p.shortcut===clean.shortcut && p.id!==record?.id)) fail('Pintasan ini sudah digunakan, termasuk dalam tong sampah. Pilih pintasan lain atau pulihkan rekod tersebut.');
    if(record) Object.assign(record,clean,{version:record.version+1,updatedAt:now});
    else {if(next.prompts.length>=MAX_RECORDS) fail('Had 300 rekod dicapai. Eksport sandaran, kemudian padam rekod yang tidak diperlukan secara kekal dalam Tong sampah.'); next.prompts.push({...clean,id:id(),version:1,createdAt:now,updatedAt:now,deleted:false});}
  } else if (action.type==='mark-used') {
    const record=next.prompts.find(p=>p.id===action.id);
    if(!record) fail('Rekod telah diubah. Muat semula koleksi sebelum mencuba lagi.');
    record.uses=(record.uses||0)+1;record.lastUsed=now;record.updatedAt=now;record.version++;
  } else if (action.type==='trash' || action.type==='restore') {
    const record=next.prompts.find(p=>p.id===action.id);
    if(!record || record.version!==action.version) fail('Rekod telah berubah. Muat semula koleksi sebelum mencuba lagi.');
    record.deleted=action.type==='trash';record.version++;record.updatedAt=now;
  } else if(action.type==='purge') {
    const record=next.prompts.find(p=>p.id===action.id);
    if(!record || record.version!==action.version) fail('Rekod telah berubah. Muat semula koleksi sebelum mencuba lagi.');
    if(!record.deleted) fail('Hanya prompt dalam tong sampah boleh dipadam kekal.');
    next.prompts=next.prompts.filter(p=>p.id!==record.id);
  } else if(action.type==='delete-category') {
    if(typeof action.category!=='string'||!next.categories.includes(action.category))fail('Kategori sudah tiada. Muat semula koleksi.');
    if(next.prompts.some(p=>categoryOf(p)===action.category))fail('Kategori masih digunakan oleh prompt aktif atau dalam tong sampah. Pindahkan semua prompt ke kategori lain dahulu.');
    next.categories=next.categories.filter(name=>name!==action.category);
  } else if(action.type==='import') {
    const plan=importPlan(next,parseImport(action.text));
    next.prompts.push(...plan.add.map(p=>({...p,id:id(),version:1,createdAt:now,updatedAt:now})));
    next.categories=[...new Set([...next.categories,...(JSON.parse(action.text).categories ?? [])])];
    result={added:plan.add.length,skipped:plan.skipped};
  } else fail('Tindakan tidak disokong.');
  next.revision++;
  next.categories=categoryNames(next);
  validateState(next);
  return {state:next,...result};
}
export function createRepository(storage, id, now=()=>Date.now()) {
  let queue=Promise.resolve();
  const serial=fn=>{const pending=queue.then(fn);queue=pending.catch(()=>{});return pending;};
  async function read() {
    const stored=await storage.get(KEY);
    if(stored[KEY] === undefined) {const state=initialState(id,now());await storage.set({[KEY]:state});return state;}
    return validateState(stored[KEY]);
  }
  return {
    read:()=>serial(read),
    mutate:action=>serial(async()=>{const result=reduce(await read(),action,id,now());await storage.set({[KEY]:result.state});return result;})
  };
}
