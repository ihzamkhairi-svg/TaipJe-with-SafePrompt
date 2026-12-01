import {LocalEngine} from './ai-engine.mjs';
const engine=new LocalEngine();let active=null;const queue=[];
// Progress exists only while a user-requested scan runs; no background heartbeat.
engine.onprogress=()=>{chrome.runtime.sendMessage({target:'taipje-ai-progress'}).catch(()=>{});};
// Waiting text stays in memory only, with a bounded lifetime and one Worker.
async function drain(){
 if(active||!queue.length)return;
 const request=queue.shift();active=request;clearTimeout(request.timer);
 let result;
 try{result=await engine.scan(request.text);}
 catch{engine.dispose();result={ok:false,error:'AI lokal tidak dapat dimulakan. Cuba lagi atau gunakan semakan asas.'};}
 finally{request.text=null;active=null;}
 try{request.respond(result);}finally{void drain();}
}
chrome.runtime.onMessage.addListener((m,sender,respond)=>{
 if(m?.target!=='taipje-ai'||sender.id!==chrome.runtime.id||sender.tab||(sender.url&&sender.url!==chrome.runtime.getURL('background.js')))return false;
 if(m.type==='cancel'){
  if(active?.owner===m.owner&&active?.requestId===m.requestId)engine.dispose();
  const index=queue.findIndex(r=>r.owner===m.owner&&r.requestId===m.requestId);
  if(index>=0){const [r]=queue.splice(index,1);clearTimeout(r.timer);r.text=null;r.respond({ok:false,error:'Semakan dibatalkan.'});}
  respond({ok:true});return false;
 }
 if(m.type!=='scan')return false;
 if(typeof m.text!=='string'||m.text.length>20000){respond({ok:false,error:'Had semakan ialah 20,000 aksara.'});return false;}
 if(queue.length>=3){respond({ok:false,error:'Giliran semakan penuh. Cuba lagi selepas semakan lain selesai.'});return false;}
 const request={owner:m.owner,requestId:m.requestId,text:m.text,respond};
 request.timer=setTimeout(()=>{
  const index=queue.indexOf(request);if(index<0)return;
  queue.splice(index,1);request.text=null;
  respond({ok:false,error:'AI masih menyemak prompt lain. Cuba lagi selepas semakan itu selesai.'});
 },30000);
 queue.push(request);void drain();return true;
});
