import {$,request,status,button,preparePrompt,wireUse} from './ui-common.mjs';
let prompts=[];wireUse();
function render(){const query=$('search').value.trim().toLowerCase();$('list').replaceChildren();const matches=prompts.filter(p=>(p.title+' '+p.shortcut).toLowerCase().includes(query));for(const prompt of matches){const row=button('',()=>preparePrompt(prompt),'popup-prompt');const title=document.createElement('span');title.textContent=prompt.title;const code=document.createElement('code');code.textContent=prompt.shortcut;row.append(title,code);$('list').append(row);}status(matches.length?matches.length+' prompt tersedia.':'Tiada prompt sepadan. Cuba carian lain atau tambah melalui pengurus koleksi.');}
$('search').oninput=render;$('manage').onclick=()=>chrome.runtime.openOptionsPage();
request({type:'active'}).then(response=>{prompts=response.prompts;render();}).catch(error=>status(error.message,true));
// Save a new prompt straight from the popup: the full authoring loop no longer
// requires opening the Manager. Mutation happens through the trusted background.
$('save-new').onclick=()=>{$('save-form').reset();$('save-dialog').showModal();$('save-name').focus();};
$('save-cancel').onclick=()=>$('save-dialog').close();
$('save-dialog').addEventListener('cancel',event=>event.preventDefault());
$('save-form').addEventListener('submit',async event=>{
  event.preventDefault();
  try{
    const response=await request({type:'save',prompt:{title:$('save-name').value,shortcut:$('save-short').value,body:$('save-body').value}});
    if(!response?.ok)throw new Error(response?.error||'Simpanan gagal.');
    $('save-dialog').close();
    status('Prompt disimpan dan tersedia melalui pintasan.');
    const active=await request({type:'active'});prompts=active.prompts;render();
  }catch(error){status(error.message,true);}
});
