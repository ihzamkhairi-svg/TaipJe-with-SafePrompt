// One request at a time. A cancelled/timed-out Worker is terminated, clearing model and text.
export class LocalEngine {
 constructor({factory=()=>new Worker(new URL('./ai-worker.js',import.meta.url)),idleMs=15000,timeoutMs=120000}={}){Object.assign(this,{factory,idleMs,timeoutMs});this.worker=null;this.pending=null;this.counter=0;}
 dispose(error='Semakan dibatalkan.'){clearTimeout(this.idle);if(this.pending){clearTimeout(this.pending.timer);this.pending.resolve({ok:false,error});this.pending=null;}this.worker?.terminate();this.worker=null;}
 scan(text){
  if(typeof text!=='string'||text.length>20000)return Promise.resolve({ok:false,error:'Prompt melebihi had semakan.'});
  if(this.pending)return Promise.resolve({ok:false,error:'AI sedang menyemak prompt lain. Cuba lagi.'});
  clearTimeout(this.idle);
  if(!this.worker){this.worker=this.factory();this.worker.onmessage=({data})=>{if(data.id!==this.pending?.id)return;if(data.progress){this.onprogress?.(data.progress);return;}clearTimeout(this.pending.timer);this.pending.resolve(data);this.pending=null;this.idle=setTimeout(()=>this.dispose(),this.idleMs);};this.worker.onerror=()=>this.dispose();}
  return new Promise(resolve=>{const id=++this.counter;this.pending={id,resolve,timer:setTimeout(()=>this.dispose('AI mengambil masa terlalu lama. Semakan penuh belum selesai.'),this.timeoutMs)};this.worker.postMessage({id,text});});
 }
}


