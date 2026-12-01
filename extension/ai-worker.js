importScripts('vendor/ort.wasm.min.js');
ort.env.wasm.numThreads=1;ort.env.wasm.initTimeout=10000;ort.env.wasm.wasmPaths=new URL('vendor/',self.location.href).href;
let ready;
async function load(id){
 if(!ready)ready=Promise.all([import('./ai-core.mjs').then(x=>{self.postMessage({id,progress:'Core sedia'});return x;}),fetch('ai/tokenizer.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(x=>{self.postMessage({id,progress:'Tokenizer sedia'});return x;}),fetch('ai/model.onnx').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer();}).then(bytes=>{self.postMessage({id,progress:'Model bytes '+bytes.byteLength});return ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'disabled'});}).then(x=>{self.postMessage({id,progress:'Sesi ONNX sedia'});return x;})]);
 return ready;
}
self.onmessage=async({data})=>{
 const {id,text}=data;try{
  if(typeof text!=='string'||text.length>20000)throw Error('limit');
  const start=performance.now();self.postMessage({id,progress:'Memuat aset lokal'});const [core,tokenizer,session]=await load(id);self.postMessage({id,progress:'Model sedia'});
  const tokens=core.tokenize(text,tokenizer),parts=core.chunks(tokens),found=[];
  for(const part of parts){
   const ids=[tokenizer.model.vocab['[CLS]'],...part.map(t=>t.id),tokenizer.model.vocab['[SEP]']],n=ids.length;
   const feeds={input_ids:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,n]),attention_mask:new ort.Tensor('int64',new BigInt64Array(n).fill(1n),[1,n]),token_type_ids:new ort.Tensor('int64',new BigInt64Array(n),[1,n])};
   self.postMessage({id,progress:'Inferens '+n+' token'});const result=await session.run(feeds);found.push(...core.personSpans(text,part,result.logits.data));
   for(const tensor of Object.values(result))tensor.dispose();for(const tensor of Object.values(feeds))tensor.dispose();
  }
  self.postMessage({id,ok:true,findings:core.mergeFindings([],found),milliseconds:performance.now()-start,chunks:parts.length});
 }catch{ready=null;self.postMessage({id,ok:false,error:'AI lokal tidak dapat menyelesaikan semakan.'});}
};




