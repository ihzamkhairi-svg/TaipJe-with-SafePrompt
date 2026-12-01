import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../extension/content.js',import.meta.url),'utf8');
const insertSource=source.slice(source.indexOf('  function insert(text) {'),source.indexOf('  function pasteSnapshot(element)'));
const text='PWA untuk system tempahan PKG Berpusat\nSemak balik daftar kehadiran, ada nama sama.\nGambar masuk dalam google drive.';
function run({before='',token='',start=0,inserted=text,reported=false,changed=false}={}){
 const node={textContent:before};
 const element={isConnected:true,innerText:changed?'Draf berubah':before,textContent:before,focus(){}};
 const outcomes=[];let calls=0;
 const range={setStart(){},setEnd(){},toString:()=>token,selectNodeContents(){},collapse(){}};
 const ctx=vm.createContext({active:{element,original:before,plainText:before,textStart:start,token,paste:true},HTMLTextAreaElement:class {},NodeFilter:{SHOW_TEXT:4},
 document:{createRange:()=>range,createTreeWalker:()=>{let seen=false;return {currentNode:node,nextNode(){if(seen)return false;seen=true;return !!before;}};},execCommand(){calls++;element.textContent=before.slice(0,start)+inserted.replace(/\n/g,'')+before.slice(start+token.length);return reported;}},
 window:{getSelection:()=>({removeAllRanges(){},addRange(){}})},unlockFormFocus(){},chrome:{runtime:{sendMessage:()=>Promise.resolve()}},close:()=>outcomes.push('closed'),fallback:()=>outcomes.push('fallback')});
 vm.runInContext(insertSource,ctx);ctx.insert(text);return {outcomes,calls};
}
test('complete multiline insertion succeeds even when editor reports false',()=>{
 assert.deepEqual(run().outcomes,['closed']);
});
test('complete insertion preserves existing prefix and suffix around selection',()=>{
 assert.deepEqual(run({before:'Sebelum PILIH selepas',token:'PILIH',start:8}).outcomes,['closed']);
});
test('partial insertion is rejected even when editor reports true',()=>{
 assert.deepEqual(run({inserted:text.split('\n')[0],reported:true}).outcomes,['fallback']);
});
test('failed insertion is not retried or silently accepted',()=>{
 const r=run({inserted:''});assert.deepEqual(r.outcomes,['fallback']);assert.equal(r.calls,1);
});
test('changed draft is protected before insertion',()=>{
 const r=run({before:'Draf asal',changed:true});assert.deepEqual(r.outcomes,['fallback']);assert.equal(r.calls,0);
});
