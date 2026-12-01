import {$,request,status,button,preparePrompt,wireUse} from './ui-common.mjs';
let prompts=[];wireUse();
function render(){const query=$('search').value.trim().toLowerCase();$('list').replaceChildren();const matches=prompts.filter(p=>(p.title+' '+p.shortcut).toLowerCase().includes(query));for(const prompt of matches){const row=button('',()=>preparePrompt(prompt),'popup-prompt');const title=document.createElement('span');title.textContent=prompt.title;const code=document.createElement('code');code.textContent=prompt.shortcut;row.append(title,code);$('list').append(row);}status(matches.length?matches.length+' prompt tersedia.':'Tiada prompt sepadan. Cuba carian lain atau tambah melalui pengurus koleksi.');}
$('search').oninput=render;$('manage').onclick=()=>chrome.runtime.openOptionsPage();
request({type:'active'}).then(response=>{prompts=response.prompts;render();}).catch(error=>status(error.message,true));
