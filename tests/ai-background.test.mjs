import test from 'node:test';import assert from 'node:assert/strict';import {aiRequest} from '../extension/ai-background.mjs';
test('offscreen creation is serialized and invalid oversized text is rejected before creating context',async()=>{
 let created=0;const sent=[];globalThis.chrome={runtime:{getURL:p=>'chrome-extension://test/'+p,getContexts:async()=>[],sendMessage:async m=>{sent.push(m);return{ok:true};}},offscreen:{createDocument:async()=>{created++;await new Promise(r=>setTimeout(r,10));}}};
 assert.equal((await aiRequest({type:'safety-scan',text:'a'.repeat(20001)},{url:'manager'})).ok,false);assert.equal(created,0);
 await Promise.all([aiRequest({type:'safety-scan',text:'a'},{tab:{id:1},frameId:0}),aiRequest({type:'safety-scan',text:'b'},{tab:{id:2},frameId:0})]);assert.equal(created,1);assert.deepEqual(sent.map(m=>m.owner),['tab:1:0','tab:2:0']);assert(sent.every(m=>m.target==='taipje-ai'));
});

test('cancel while offscreen creation is pending prevents scan and permits retry',async()=>{
 let complete,started;const entered=new Promise(r=>started=r);let ready=false;const sent=[];
 globalThis.chrome={runtime:{getURL:p=>p,getContexts:async()=>ready?[{}]:[],sendMessage:async m=>{sent.push(m);return {ok:true};}},offscreen:{createDocument:()=>{started();return new Promise(r=>complete=()=>{ready=true;r();});}}};
 const sender={tab:{id:99},frameId:0};const scan=aiRequest({type:'safety-scan',text:'test'},sender);await entered;
 await aiRequest({type:'safety-cancel'},sender);complete();assert.equal((await scan).ok,false);assert.equal(sent.length,0);
 assert.equal((await aiRequest({type:'safety-scan',text:'retry'},sender)).ok,true);assert.equal(sent.length,1);
});
test('cancelling dispatched scan includes its identity and duplicate scan is rejected',async()=>{
 const sent=[];let finish;globalThis.chrome={runtime:{getURL:p=>p,getContexts:async()=>[{}],sendMessage:async m=>{sent.push(m);return m.type==='scan'?new Promise(r=>finish=r):{ok:true};}}};
 const sender={url:'manager'};const scan=aiRequest({type:'safety-scan',text:'test'},sender);await new Promise(r=>setImmediate(r));
 assert.equal((await aiRequest({type:'safety-scan',text:'duplicate'},sender)).ok,false);
 await aiRequest({type:'safety-cancel'},sender);assert.equal(sent[0].requestId,sent[1].requestId);finish({ok:false});await scan;
});
