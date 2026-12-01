import './form-wizard.js';
import './safeprompt.js';
import './safety-ai.js';
import './safety-review.js';
import {variables,renderPrompt} from './domain.mjs';
export const $=id=>document.getElementById(id);
export async function request(message) {
  let response;
  try {response=await chrome.runtime.sendMessage(message);}catch{throw new Error('TaipJe tidak dapat dihubungi. Muat semula halaman extension dan cuba lagi.');}
  if(!response?.ok) throw new Error(response?.error||'Operasi tidak selesai. Cuba lagi.');
  return response;
}
export function status(text,error=false) {$('status').textContent=text;$('status').classList.toggle('error',error);}
export function button(text,action,className='') {const node=document.createElement('button');node.type='button';node.textContent=text;node.className=className;node.addEventListener('click',action);return node;}
let clearPreview;
export function preparePrompt(prompt) {
  clearPreview?.();
  $('use-title').textContent=prompt.title;
  $('use-form').append($('build-use'));
  $('use-fields').replaceChildren();
  $('use-output').hidden=true;$('use-dialog').querySelector('label[for="use-output"]').hidden=true;$('copy-use').hidden=true;
  $('use-form').noValidate=true;
  const flow=TaipJeForm.mount($('use-fields'),variables(prompt.body),{submit:$('build-use'),onChange:()=>{$('use-output').value='';$('copy-use').disabled=true;}});
  const inputs=flow.inputs;globalThis.taipjeUseFields=inputs;
  clearPreview=TaipJeForm.attachPreview($('use-dialog'),$('use-title'),prompt.body,inputs);
  $('use-dialog').classList.toggle('wizard-dialog',flow.wizard);
  $('use-output').value=inputs.size?'':prompt.body;
  if(!inputs.size){$('use-output').hidden=false;$('use-dialog').querySelector('label[for="use-output"]').hidden=false;$('copy-use').hidden=false;}
  if(!inputs.size)$('build-use').hidden=true;
  $('copy-use').disabled=inputs.size!==0;
  $('use-status').textContent=inputs.size?'Isi maklumat untuk melengkapkan prompt.':'Semak sebelum salin. Tiada mesej dihantar secara automatik.';
  $('use-form').onsubmit=event=>{event.preventDefault();if(!flow.validate())return;try{$('use-output').value=renderPrompt(prompt.body,Object.fromEntries([...inputs].map(([k,v])=>[k,v.value])));$('use-output').hidden=false;$('use-dialog').querySelector('label[for="use-output"]').hidden=false;$('copy-use').hidden=false;$('copy-use').disabled=false;$('use-status').textContent='Prompt tersedia untuk disalin.';}catch(error){$('use-status').textContent=error.message;const missing=[...inputs.values()].find(input=>!input.value.trim());if(missing){missing.setAttribute('aria-invalid','true');missing.focus();}}};
  $('use-fields').oninput=event=>{$('use-status').textContent='Isi maklumat untuk melengkapkan prompt.';event.target.removeAttribute('aria-invalid');event.target.setCustomValidity?.('');$('use-output').value='';$('copy-use').disabled=true;};
  $('use-output').readOnly=false;$('use-dialog').showModal();flow.focus();
}
export function wireUse() {
  $('use-form').addEventListener('invalid',event=>{event.target.setAttribute('aria-invalid','true');event.target.setCustomValidity(event.target.dataset.fieldName.replaceAll('_',' ')+' belum dilengkapkan.');const missing=[...(globalThis.taipjeUseFields||[])].filter(([name,input])=>!input.value.trim()&&!input.closest('section')?.hidden).map(([name])=>name.replaceAll('_',' '));$('use-status').textContent='Maklumat belum dilengkapkan: '+missing.join(', ')+'.';},true);
  $('use-output').addEventListener('input',()=>{$('use-status').textContent='Teks diubah. Semak sebelum salin.';});
  $('use-dialog').addEventListener('close',()=>{globalThis.TaipJeCancelSafety?.();clearPreview?.();clearPreview=null;$('use-form').append($('build-use'));$('use-fields').replaceChildren();$('use-fields').oninput=null;$('use-form').onsubmit=null;$('use-output').value='';globalThis.taipjeUseFields=null;document.getElementById('safety-review')?.remove();$('use-form').hidden=false;$('copy-use').hidden=false;});
  $('close-use').addEventListener('click',()=>$('use-dialog').close());
  $('copy-use').addEventListener('click',async()=>{const text=$('use-output').value;if(!text)return;const form=$('use-form'),copy=$('copy-use');let panel=document.getElementById('safety-review');if(!panel){panel=document.createElement('section');panel.id='safety-review';$('use-dialog').append(panel);}form.hidden=true;copy.hidden=true;
    const back=()=>{panel.replaceChildren();form.hidden=false;copy.hidden=false;$('use-output').focus();};
    TaipJeReview(panel,text,[...(globalThis.taipjeUseFields||[])].map(([name,input])=>({name,value:input.value.trim()})),{copy:true,back,accept:async chosen=>{back();$('use-output').value=chosen;try{await navigator.clipboard.writeText(chosen);try{chrome.runtime.sendMessage({type:'review',action:'used'}).catch(()=>{});}catch{}$('use-status').textContent='Prompt disalin. Tampal ke AI pilihan anda.';}catch{$('use-output').focus();$('use-output').select();$('use-status').textContent='Salin secara manual dengan Ctrl+C.';}}});});
}

