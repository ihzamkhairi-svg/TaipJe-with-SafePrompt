import {createReviewStore} from './review-state.mjs';
const reviewStore=createReviewStore(chrome.storage.local);
import {createRepository,UserError} from './domain.mjs';
import {aiRequest} from './ai-background.mjs';
const repository=createRepository(chrome.storage.local);
const hosts=new Set(['chatgpt.com','gemini.google.com','claude.ai','chat.ilmu.ai','kimi.ai','www.kimi.ai','chat.deepseek.com','chat.mistral.ai','www.perplexity.ai','grok.com','copilot.com','copilot.microsoft.com']);
function managerSender(sender) {
  return sender.id===chrome.runtime.id && [chrome.runtime.getURL('manager.html'),chrome.runtime.getURL('popup.html')].includes((sender.url||'').split('?')[0].split('#')[0]);
}
function contentSender(sender) {
  try {const url=new URL(sender.url);return sender.id===chrome.runtime.id && sender.frameId===0 && url.protocol==='https:' && hosts.has(url.hostname) ;}catch{return false;}
}
chrome.runtime.onMessage.addListener((message,sender,respond)=>{
  if(message?.target==='taipje-ai'||message?.target==='taipje-ai-progress')return false;
  const trusted=managerSender(sender);
  if(['safety-scan','safety-cancel'].includes(message?.type)){
    if(!trusted&&!contentSender(sender)){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    aiRequest(message,sender).then(respond,()=>respond({ok:false,error:'AI lokal tidak tersedia. Cuba lagi atau gunakan semakan asas.'}));return true;
  }
  if(message?.type==='my-info'){
    if(!(trusted||contentSender(sender))){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    const KEY='taipjeMyInfo';
    if(message.action==='set'&&message.values&&typeof message.values==='object'&&!Array.isArray(message.values)){
      const clean={};
      for(const [k,v] of Object.entries(message.values).slice(0,30))if(typeof k==='string'&&k.trim()&&k.length<=60&&typeof v==='string'&&v.length<=300)clean[k.trim()]=v;
      (async()=>{
        await chrome.storage.local.set({[KEY]:clean});
        respond({ok:true,values:clean});
      })().catch(()=>respond({ok:false,error:'Maklumat saya tidak dapat disimpan.'}));
      return true;
    }
    (async()=>{const stored=(await chrome.storage.local.get(KEY))[KEY] ?? {};respond({ok:true,values:stored});})().catch(()=>respond({ok:false,error:'Maklumat saya tidak dapat dibaca.'}));
    return true;
  }
  if(message?.type==='last-values'){
    if(!(trusted||contentSender(sender))){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    const KEY='taipjeLastValues';
    if(message.action==='set'&&message.values&&typeof message.values==='object'&&!Array.isArray(message.values)){
      const clean={};
      for(const [k,v] of Object.entries(message.values).slice(0,40))if(typeof k==='string'&&k.length<=60&&typeof v==='string'&&v.length<=300)clean[k]=v;
      (async()=>{
        const stored=(await chrome.storage.local.get(KEY))[KEY] ?? {};
        const merged={...stored,...clean};
        await chrome.storage.local.set({[KEY]:Object.fromEntries(Object.entries(merged).slice(-80))});
        respond({ok:true});
      })().catch(()=>respond({ok:false,error:'Nilai terakhir tidak dapat disimpan.'}));
      return true;
    }
    (async()=>{const stored=(await chrome.storage.local.get(KEY))[KEY] ?? {};respond({ok:true,values:stored});})().catch(()=>respond({ok:false,error:'Nilai terakhir tidak dapat dibaca.'}));
    return true;
  }
  if(message?.type==='open-manager'){
    if(!(trusted||contentSender(sender))){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    const hash=typeof message.prompt==='string'&&message.prompt.length<100?'#prompt='+encodeURIComponent(message.prompt):'';
    chrome.tabs.create({url:chrome.runtime.getURL('manager.html'+hash)});
    respond({ok:true});return true;
  }
  if(message?.type==='safe-setting'){
    if(!trusted&&!contentSender(sender)){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    if(message.action!=='get'&&!(message.action==='set'&&typeof message.enabled==='boolean')){respond({ok:false,error:'Tetapan tidak sah.'});return false;}
    (async()=>{
      await chrome.storage.local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'});
      if(message.action==='set')await chrome.storage.local.set({taipjeSafePromptEnabled:message.enabled});
      const data=await chrome.storage.local.get('taipjeSafePromptEnabled');
      const enabled=data.taipjeSafePromptEnabled!==false;
      if(message.action==='set'&&chrome.tabs){
        try{const tabs=await chrome.tabs.query({});
          await Promise.allSettled(tabs.map(tab=>chrome.tabs.sendMessage(tab.id,{type:'safe-setting-updated',enabled})));
        }catch{} // Persistence succeeded even if a tab closed during notification.
      }
      respond({ok:true,enabled});
    })().catch(()=>respond({ok:false,error:'Tetapan tidak dapat disimpan. Cuba lagi.'}));return true;
  }
  if(message?.type==='review'){
    if(!(trusted&&['status','later','stop','opened','used'].includes(message.action))&&!(contentSender(sender)&&message.action==='used')){respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
    chrome.storage.local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'}).then(()=>reviewStore(message.action)).then(data=>respond({ok:true,...data}),()=>respond({ok:false,error:'Pilihan peringatan tidak dapat disimpan.'}));return true;
  }
  if(!trusted && !(contentSender(sender)&&message?.type==='active')) {respond({ok:false,error:'Akses tidak dibenarkan.'});return false;}
  (async()=>{
    await chrome.storage.local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'});
    if(message?.type==='active') {const state=await repository.read();return {prompts:state.prompts.filter(p=>!p.deleted).map(({id,title,shortcut,body,category})=>({id,title,shortcut,body,category:category || 'Umum'}))};}
    if(message?.type==='read') return {state:await repository.read()};
    if(['save','trash','restore','purge','import','delete-category','mark-used'].includes(message?.type)) return repository.mutate(message);
    throw new UserError('Tindakan tidak dikenali.');
  })().then(data=>respond({ok:true,...data}),error=>respond({ok:false,error:error instanceof UserError ? error.message : 'Simpanan tidak dapat dicapai. Draf anda belum disimpan. Cuba lagi atau eksport koleksi jika masih boleh dibaca.'}));
  return true;
});
