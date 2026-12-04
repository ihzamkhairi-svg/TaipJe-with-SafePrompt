/* Shared review renderer; only DOM text/value writes, never HTML interpretation. */
(() => {
 const names={id:'nombor pengenalan',person:'nama',phone:'telefon',email:'e-mel',address:'alamat',secret:'maklumat rahsia',identifier:'pengenalan lain',financial:'rekod kewangan',health:'rekod kesihatan',education:'rekod pendidikan',family:'rekod keluarga'};
 async function review(container,text,fields,{accept,back,copy=false,forceReview=false},cached){
  const missing=[...new Set(Array.from(text.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g),m=>m[1].replaceAll('_',' ')))];
  if(missing.length){container.replaceChildren();const message=document.createElement('p');message.setAttribute('role','alert');message.textContent='Maklumat belum dilengkapkan: '+missing.join(', ')+'. Lengkapkan atau buang medan ini sebelum guna.';const edit=document.createElement('button');edit.type='button';edit.textContent='Lengkapkan maklumat';edit.onclick=back;container.append(message,edit);edit.focus();return;}
  const result=cached||globalThis.TaipJeSafety.scan(text,fields);
  // Malaysia is multilingual: a mostly non-Latin paste (Mandarin/Tamil) is outside
  // the rules' and the NER model's coverage. Say so instead of implying safety.
  const letters=[...text].filter(c=>/\p{L}/u.test(c)).length;
  const nonLatin=[...text].filter(c=>/\p{Script=Han}/u.test(c)||/\p{Script=Tamil}/u.test(c)||/\p{Script=Arabic}/u.test(c)||/\p{Script=Thai}/u.test(c)).length;
  const nonLatinHeavy=letters>0&&nonLatin/Math.max(1,letters)>0.2;
  if(!cached&&result.complete){
   container.replaceChildren();const loading=document.createElement('p');loading.setAttribute('role','status');loading.textContent=text.length>2000?'Menyemak teks panjang pada peranti ini… Ini mungkin mengambil sehingga dua minit. Anda boleh kembali edit.':'Menyemak pada peranti ini…';
   const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Kembali edit';cancel.onclick=()=>{globalThis.TaipJeCancelSafety?.();back();};container.append(loading,cancel);cancel.focus();
   const ai=await globalThis.TaipJeScanAI?.(text);if(ai===null||!loading.isConnected)return;
   result.aiComplete=!!ai?.ok;
   if(ai?.ok){for(const f of ai.findings||[]){if(f.type==='person'&&Number.isInteger(f.start)&&Number.isInteger(f.end)&&f.start>=0&&f.end>f.start&&f.end<=text.length&&!result.findings.some(x=>f.start<x.end&&f.end>x.start))result.findings.push(f);}
    if(result.findings.some(f=>f.type==='person'||f.type==='id')&&/\b(?:menghidap|asma|alahan|kesihatan|disiplin|markah|intervensi|pendapatan)\b/i.test(text)&&!result.warnings.some(w=>w.startsWith('Identiti')))result.warnings.push('Nama atau nombor pengenalan bersama rekod kesihatan, pendidikan atau kewangan boleh mengenal pasti individu. Semak juga kelas dan sekolah sebelum guna.');
   }
   else result.warnings.push('AI tidak dapat menyelesaikan semakan. Rules asas sahaja digunakan. Jika extension baru dikemas kini, muat semula tab AI dan tampal semula. Jika tidak, cuba lagi melalui Edit maklumat.');
  }
  if(!forceReview&&result.complete&&result.aiComplete&&!result.findings.length&&!result.warnings.length){accept(text);return;}
  container.replaceChildren();
  const title=document.createElement('h3');title.textContent='Semak sebelum guna';container.append(title);
  const summary=document.createElement('p');summary.setAttribute('role','status');
  const counts={};for(const f of result.findings)counts[f.type]=(counts[f.type]||0)+1;
  summary.textContent=result.complete?'Kemungkinan maklumat sensitif: '+(Object.entries(counts).map(([k,v])=>`${v} ${names[k]}`).join(', ')||'semak kelengkapan prompt')+'.':'Semakan tidak lengkap.';container.append(summary);
  if(forceReview&&!result.findings.length&&result.complete&&result.aiComplete)summary.textContent='Tiada padanan dikesan. Semak sendiri sebelum memasukkan teks; pengesanan boleh terlepas.';
  for(const warning of result.warnings){const p=document.createElement('p');p.textContent=warning;container.append(p);}
  if(nonLatinHeavy){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent='Perhatian: sebahagian besar teks ini dalam tulisan bukan rumi. Semakan SafePrompt dioptimumkan untuk rumi; kandungan bukan rumi belum disemak penuh.';container.append(p);}
  const note=document.createElement('p');note.textContent=result.aiComplete?'Semakan lokal: rules Malaysia + AI bantuan nama. Pengesanan boleh tersalah atau terlepas.':'Semakan asas sahaja; keputusan ini bukan pengesahan prompt selamat.';container.append(note);
  let output;
  if(result.findings.length){
   const style=document.createElement('style');style.textContent='.safety-comparison{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin:12px 0}.safety-comparison label{margin:0;min-width:0;font-weight:600}.safety-comparison textarea{display:block;width:100%;height:220px;min-height:120px;max-height:40vh;resize:vertical;box-sizing:border-box;margin-top:6px;padding:10px;border:1px solid #a7bca9;border-radius:6px;background:#fff;color:#173c35;font:14px/1.5 "Segoe UI",sans-serif}.safety-comparison textarea[readonly]{background:#f2f3ed}.safety-comparison~.actions{margin-top:12px;gap:8px;display:flex;flex-wrap:wrap}.safety-comparison~.actions .primary{margin-top:0}@media(max-width:600px){.safety-comparison{grid-template-columns:minmax(0,1fr)}.safety-comparison textarea{height:150px}}';container.append(style);
   const grid=document.createElement('div');grid.className='safety-comparison';
   const originalLabel=document.createElement('label');originalLabel.textContent='Teks asal';const original=document.createElement('textarea');original.readOnly=true;original.value=text;originalLabel.append(original);
   const maskedLabel=document.createElement('label');maskedLabel.textContent='Selepas penyamaran';output=document.createElement('textarea');output.value=globalThis.TaipJeSafety.mask(text,result.findings);maskedLabel.append(output);grid.append(originalLabel,maskedLabel);container.append(grid);
   const help=document.createElement('p');help.textContent='Semak dan sunting cadangan penyamaran sebelum guna. Teks asal dan templat tidak berubah.';container.append(help);
  }
  const actions=document.createElement('div');actions.className='actions';container.append(actions);
  function button(label,action,primary=false){const b=document.createElement('button');b.type='button';b.textContent=label;if(primary)b.className='primary';b.onclick=action;actions.append(b);return b;}
  let focus;
  if(output)focus=button(copy?'Salin versi disamarkan':'Guna versi disamarkan',()=>{focus.disabled=true;accept(output.value);},true);
  const edit=button('Edit maklumat',back);focus??=edit;
  button(result.complete&&result.aiComplete?'Guna teks asal':'Guna tanpa semakan lengkap',()=>accept(text));focus.focus();
 }
 globalThis.TaipJeReview=review;
})();


