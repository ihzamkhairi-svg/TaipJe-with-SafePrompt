import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const source=fs.readFileSync(new URL('../extension/offscreen.mjs',import.meta.url),'utf8').replace("import {LocalEngine} from './ai-engine.mjs';",'');
test('offscreen queues another tab and cancels waiting text without cancelling active scan',async()=>{
 const calls=[];let finish,cancels=0;
 const send=setup(class{scan(text){calls.push(text);return new Promise(r=>finish=r);}dispose(){cancels++;finish({ok:false});}});
 const a=new Promise(r=>send({type:'scan',owner:'tab:1',requestId:'a',text:'first'},r));
 const b=new Promise(r=>send({type:'scan',owner:'tab:2',requestId:'b',text:'second'},r));
 await new Promise(r=>setImmediate(r));assert.deepEqual(calls,['first']);
 send({type:'cancel',owner:'tab:2',requestId:'b'},()=>{});
 assert.equal((await b).ok,false);assert.equal(cancels,0);
 const c=new Promise(r=>send({type:'scan',owner:'tab:3',requestId:'c',text:'third'},r));
 finish({ok:true});assert.equal((await a).ok,true);
 await new Promise(r=>setImmediate(r));assert.deepEqual(calls,['first','third']);
 finish({ok:true});assert.equal((await c).ok,true);
});
function setup(Engine,timers={setTimeout,clearTimeout}){let listener;const ctx={LocalEngine:Engine,...timers,chrome:{runtime:{id:'test',getURL:p=>'chrome-extension://test/'+p,sendMessage:async()=>({}),onMessage:{addListener:f=>listener=f}}}};vm.runInNewContext(source,ctx);return (m,cb)=>listener({target:'taipje-ai',owner:'tab:1',...m},{id:'test',url:'chrome-extension://test/background.js'},cb);}
test('offscreen recovers after synchronous Worker construction failure',async()=>{
 let attempt=0;const send=setup(class{scan(){if(++attempt===1)throw Error('Worker creation');return Promise.resolve({ok:true});}dispose(){}});
 const first=await new Promise(r=>send({type:'scan',requestId:'a',text:'test'},r));assert.equal(first.ok,false);
 const second=await new Promise(r=>send({type:'scan',requestId:'b',text:'retry'},r));assert.equal(second.ok,true);
});
test('waiting request expires without reaching model or disturbing active scan',async()=>{
 const timers=new Map();let next=0,finish;const calls=[];
 const send=setup(class{scan(text){calls.push(text);return new Promise(r=>finish=r);}dispose(){}},{setTimeout:(fn,ms)=>{assert.equal(ms,30000);timers.set(++next,fn);return next;},clearTimeout:id=>timers.delete(id)});
 const a=new Promise(r=>send({type:'scan',requestId:'a',text:'active'},r));
 const b=new Promise(r=>send({type:'scan',owner:'tab:2',requestId:'b',text:'waiting'},r));
 [...timers.values()][0]();assert.equal((await b).ok,false);assert.deepEqual(calls,['active']);
 finish({ok:true});assert.equal((await a).ok,true);
});
test('queue capacity is bounded and active cancellation lets remaining tabs continue',async()=>{
 const calls=[];let finish;
 const send=setup(class{scan(text){calls.push(text);return new Promise(r=>finish=r);}dispose(){finish({ok:false});}});
 const promises=[];
 for(let i=0;i<4;i++)promises.push(new Promise(r=>send({type:'scan',owner:'tab:'+i,requestId:String(i),text:String(i)},r)));
 assert.equal((await new Promise(r=>send({type:'scan',owner:'tab:4',requestId:'4',text:'overflow'},r))).ok,false);
 send({type:'cancel',owner:'tab:0',requestId:'0'},()=>{});assert.equal((await promises[0]).ok,false);
 for(let i=1;i<4;i++){await new Promise(r=>setImmediate(r));assert.equal(calls.at(-1),String(i));finish({ok:true});assert.equal((await promises[i]).ok,true);}
});
test('offscreen ignores stale cancellation and releases busy state before response',async()=>{
 let finish,cancels=0;const send=setup(class{scan(){return new Promise(r=>finish=r);}dispose(){cancels++;finish({ok:false});}});
 const first=new Promise(r=>send({type:'scan',requestId:'new',text:'test'},r));
 send({type:'cancel',requestId:'old'},()=>{});assert.equal(cancels,0);
 send({type:'cancel',requestId:'new'},()=>{});assert.equal(cancels,1);await first;
 const next=new Promise(r=>send({type:'scan',requestId:'next',text:'test'},r));finish({ok:true});assert.equal((await next).ok,true);
});
