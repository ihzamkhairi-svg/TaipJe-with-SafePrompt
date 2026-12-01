let creating;
const pending=new Map();
async function ensure(){
 const url=chrome.runtime.getURL('offscreen.html');
 if((await chrome.runtime.getContexts({contextTypes:['OFFSCREEN_DOCUMENT'],documentUrls:[url]})).length)return;
 if(!creating)creating=chrome.offscreen.createDocument({url:'offscreen.html',reasons:['WORKERS'],justification:'Semak prompt secara lokal hanya apabila pengguna menggunakan TaipJe.'}).finally(()=>{creating=null;});
 await creating;
}
export async function aiRequest(message,sender){
 const owner=sender.tab?`tab:${sender.tab.id}:${sender.frameId}`:sender.url;
 if(message.type==='safety-cancel'){
  const request=pending.get(owner);
  if(request){request.cancelled=true;if(request.dispatched)await chrome.runtime.sendMessage({target:'taipje-ai',type:'cancel',owner,requestId:request.id});}
  return {ok:true};
 }
 if(typeof message.text!=='string'||message.text.length>20000)return{ok:false,error:'Had semakan ialah 20,000 aksara.'};
 if(pending.has(owner))return {ok:false,error:'Semakan sebelumnya belum selesai. Cuba lagi.'};
 const request={id:crypto.randomUUID(),cancelled:false,dispatched:false};pending.set(owner,request);
 try{
  await ensure();
  if(request.cancelled)return {ok:false,error:'Semakan dibatalkan.'};
  request.dispatched=true;
  return await chrome.runtime.sendMessage({target:'taipje-ai',type:'scan',owner,requestId:request.id,text:message.text});
 }finally{if(pending.get(owner)===request)pending.delete(owner);}
}
