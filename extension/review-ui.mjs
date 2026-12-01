const card=document.getElementById('creator-review');
const message=document.getElementById('review-status');
const request=action=>chrome.runtime.sendMessage({type:'review',action}).then(r=>{if(!r?.ok)throw new Error();return r;});
request('status').then(r=>{if(card)card.hidden=!r.eligible;}).catch(()=>{});
async function dismiss(action){
 const buttons=[...card.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);
 try{await request(action);card.hidden=true;document.getElementById('search')?.focus();}
 catch{message.textContent='Pilihan belum disimpan. Cuba lagi; sambungan TaipJe mungkin perlu dimuat semula.';}
 finally{buttons.forEach(b=>b.disabled=false);}
}
document.getElementById('review-later')?.addEventListener('click',()=>dismiss('later'));
document.getElementById('review-stop')?.addEventListener('click',()=>dismiss('stop'));
for(const link of document.querySelectorAll('[data-review-link]')){
 link.addEventListener('click',()=>{request('opened').then(()=>{if(card)card.hidden=true;}).catch(()=>{if(message)message.textContent='Pautan dibuka, tetapi pilihan peringatan belum disimpan. Cuba Jangan ingatkan lagi.';});});
}
