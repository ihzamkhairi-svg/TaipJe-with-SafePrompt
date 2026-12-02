import {test} from 'node:test';
import assert from 'node:assert/strict';
let listener,stored={},access='';
globalThis.chrome={runtime:{id:'test-extension',getURL:file=>'chrome-extension://test-extension/'+file,onMessage:{addListener:fn=>{listener=fn;}}},storage:{local:{get:async()=>structuredClone(stored),set:async data=>{stored=structuredClone(data);},setAccessLevel:async({accessLevel})=>{access=accessLevel;}}},tabs:{created:[],create:async({url})=>{globalThis.chrome.tabs.created.push(url);}}};
await import('../extension/background.js');
const send=(message,sender)=>new Promise(resolve=>listener(message,sender,resolve));
const manager={id:'test-extension',url:'chrome-extension://test-extension/manager.html'};
test('only extension manager can mutate; matched main-frame AI pages may read active prompts',async()=>{
  assert.equal((await send({type:'read'},manager)).ok,true);
  assert.equal(access,'TRUSTED_CONTEXTS');
  const content={id:'test-extension',frameId:0,url:'https://chatgpt.com/'};
  const active=await send({type:'active'},content);assert.equal(active.ok,true);assert.equal(active.prompts.length,18);assert.equal(active.state,undefined);assert.ok(active.prompts.every(p=>typeof p.category==='string'&&p.category));
  assert.equal((await send({type:'review',action:'stop'},content)).ok,false);
  assert.equal((await send({type:'review',action:'used'},content)).ok,true);
  assert.equal((await send({type:'review',action:'status'},manager)).ok,true);
  const before=structuredClone(stored);
  assert.equal((await send({type:'save',prompt:{title:'Bad',shortcut:'/bad',body:'bad'}},content)).ok,false);
  assert.equal((await send({type:'delete-category',category:'Video'},content)).ok,false);
  assert.equal((await send({type:'purge',id:'any',version:1},content)).ok,false);
  assert.deepEqual(stored,before);
  assert.equal((await send({type:'delete-category',category:'Video'},manager)).ok,true);
  for(const sender of [{...content,url:'https://evil.example/'},{...content,frameId:1},{...content,id:'other-extension'},{...content,url:'https://chatgpt.com.evil.example/'},{...content,url:'http://chatgpt.com/'}]) assert.equal((await send({type:'active'},sender)).ok,false);
  for(const sender of [{...content,url:'https://evil.example/'},{...content,frameId:1},{...content,id:'other-extension'}])assert.equal((await send({type:'safety-scan',text:'secret'},sender)).ok,false);
  const created=await send({type:'save',prompt:{title:'Allowed',shortcut:'/allowed',body:'Hello'}},manager);assert.equal(created.ok,true);assert.equal(created.state.prompts.length,19);
  const target=created.state.prompts.at(-1);await send({type:'trash',id:target.id,version:target.version},manager);
  const after=await send({type:'active'},content);assert(!after.prompts.some(p=>p.shortcut==='/allowed'));
  const trashed=(await send({type:'read'},manager)).state.prompts.find(p=>p.id===target.id);
  assert.equal((await send({type:'purge',id:trashed.id,version:trashed.version},manager)).ok,true);
  assert(!(await send({type:'read'},manager)).state.prompts.some(p=>p.id===target.id));
});

test('SafePrompt settings persist through trusted background and reject invalid senders',async()=>{
 const content={id:'test-extension',frameId:0,url:'https://gemini.google.com/'};
 assert.equal((await send({type:'safe-setting',action:'get'},content)).enabled,true);
 assert.equal((await send({type:'safe-setting',action:'set',enabled:false},content)).ok,true);
 assert.equal((await send({type:'safe-setting',action:'get'},content)).enabled,false);
 assert.equal(access,'TRUSTED_CONTEXTS');
 for(const sender of [{...content,url:'https://evil.example/'},{...content,frameId:1},{...content,id:'other'}])assert.equal((await send({type:'safe-setting',action:'set',enabled:true},sender)).ok,false);
 assert.equal((await send({type:'safe-setting',action:'set',enabled:'false'},content)).ok,false);
 assert.equal((await send({type:'safe-setting',action:'get'},content)).enabled,false);
});

test('open-manager opens the Manager tab for trusted senders only',async()=>{
 const content={id:'test-extension',frameId:0,url:'https://chatgpt.com/'};
 const before=chrome.tabs.created.length;
 assert.equal((await send({type:'open-manager',prompt:'abc-123'},content)).ok,true);
 assert.equal(chrome.tabs.created.length,before+1);
 assert.match(chrome.tabs.created.at(-1),/manager\.html#prompt=abc-123$/);
 assert.equal((await send({type:'open-manager',prompt:'abc'},manager)).ok,true);
 for(const sender of [{...content,url:'https://evil.example/'},{...content,id:'other'}])assert.equal((await send({type:'open-manager',prompt:'abc'},sender)).ok,false);
 assert.equal(chrome.tabs.created.length,before+2);
});

test('ILMU chat can read active prompts and settings but cannot mutate the collection',async()=>{
 const content={id:'test-extension',frameId:0,url:'https://chat.ilmu.ai/chat/new'};
 assert.equal((await send({type:'active'},content)).ok,true);
 assert.equal((await send({type:'safe-setting',action:'get'},content)).ok,true);
 assert.equal((await send({type:'review',action:'used'},content)).ok,true);
 const before=structuredClone(stored);
 for(const type of ['read','save','trash','purge','import','delete-category'])assert.equal((await send({type},content)).ok,false);
 assert.deepEqual(stored,before);
 for(const sender of [{...content,url:'https://chat.ilmu.ai.evil.example/chat/new'},{...content,url:'http://chat.ilmu.ai/chat/new'},{...content,frameId:1},{...content,id:'other'}]){
  for(const type of ['active','safe-setting','safety-scan'])assert.equal((await send({type,action:'get',text:'DEMO'},sender)).ok,false);
 }
 assert.equal((await send({type:'active'},{...content,url:'https://chat.ilmu.ai/chat/demo-conversation'})).ok,true);
 assert.equal((await send({type:'active'},{...content,url:'https://chat.ilmu.ai/education'})).ok,true);
 // The 0.4.0 site additions are trusted like the other matched hosts.
 for(const host of ['https://www.kimi.ai/en','https://kimi.ai/','https://chat.deepseek.com/','https://chat.mistral.ai/chat','https://www.perplexity.ai/','https://grok.com/','https://copilot.microsoft.com/','https://copilot.com/chat?fromcode=x'])assert.equal((await send({type:'active'},{...content,url:host})).ok,true,host);
 for(const sender of [{...content,url:'https://kimi.ai.evil.example/'},{...content,url:'https://deepseek.com/'},{...content,url:'https://mistral.ai/'},{...content,url:'https://perplexity.ai/'},{...content,url:'https://x.com/'},{...content,url:'https://microsoft.com/'}])assert.equal((await send({type:'active'},sender)).ok,false,sender.url);
});
