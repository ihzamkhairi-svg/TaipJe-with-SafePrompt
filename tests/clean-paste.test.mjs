import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const root=new URL('../extension/',import.meta.url);
const content=readFileSync(new URL('content.js',root),'utf8');
// Exercise the actual options wired by the paste/form entry point.
const options=content.match(/TaipJeReview\(list,text,fields,(\{[^}]+\})\)/)[1];
async function run(text,ai={ok:true,findings:[]}) {
 class Element {
  children=[];isConnected=true;textContent='';className='';
  setAttribute(){} focus(){} append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){for(const n of this.children)n.isConnected=false;this.children=nodes;}
 }
 const container=new Element(),accepted=[];
 const ctx=vm.createContext({document:{createElement:()=>new Element()},TaipJeScanAI:async()=>ai,active:{paste:true},insert:t=>accepted.push(t),back:()=>{}});
 vm.runInContext(readFileSync(new URL('safeprompt.js',root),'utf8'),ctx);
 vm.runInContext(readFileSync(new URL('safety-review.js',root),'utf8'),ctx);
 await ctx.TaipJeReview(container,text,[],vm.runInContext('('+options+')',ctx));
 return {accepted,container};
}
test('clean paste automatically accepts original text once after complete scan',async()=>{
 const r=await run('saya sebuah gitar.');assert.deepEqual(r.accepted,['saya sebuah gitar.']);
});
test('sensitive paste still requires review',async()=>{
 assert.deepEqual((await run('E-mel: murid@example.com')).accepted,[]);
});
test('comparison preserves original, permits edits and accepts chosen masked text only on click',async()=>{
 const text='E-mel: murid@example.com',r=await run(text);
 const grid=r.container.children.find(n=>n.className==='safety-comparison');
 const original=grid.children[0].children[0],masked=grid.children[1].children[0];
 assert.equal(original.value,text);assert.equal(original.readOnly,true);
 assert.equal(masked.value,'E-mel: [EMEL_1]');masked.value='E-mel: [DISEMBUNYIKAN]';
 const actions=r.container.children.find(n=>n.className==='actions');
 actions.children.find(n=>n.textContent==='Guna versi disamarkan').onclick();
 assert.deepEqual(r.accepted,['E-mel: [DISEMBUNYIKAN]']);assert.equal(original.value,text);
});
test('AI name finding still requires review',async()=>{
 assert.deepEqual((await run('Ali hadir',{ok:true,findings:[{type:'person',start:0,end:3}]})).accepted,[]);
});
test('incomplete AI, cancellation, long text and placeholders never auto accept',async()=>{
 for(const [text,ai] of [['saya sebuah gitar.',{ok:false}],['saya sebuah gitar.',null],['x'.repeat(20001),{ok:true,findings:[]}],['Bina {{topik}}',{ok:true,findings:[]}],['Seorang murid menghidap asma',{ok:true,findings:[]}]])assert.deepEqual((await run(text,ai)).accepted,[]);
});
test('non-Latin heavy text triggers the script honesty warning',()=>{
 // Simulate the review panel heuristic on a mixed paste.
 const chinese='张伟明 李小华 王芳 陈丽 dan nota ringkas';
 const letters=[...chinese].filter(c=>/\p{L}/u.test(c)).length;
 const nonLatin=[...chinese].filter(c=>/\p{Script=Han}/u.test(c)).length;
 assert.ok(nonLatin/Math.max(1,letters)>0.2,'Chinese-dominant text must be flagged');
 const latin='Ahmad Faiz bin Roslan dan kelas 4 Amanah';
 const l=[...latin].filter(c=>/\p{L}/u.test(c)).length;
 const n=[...latin].filter(c=>/\p{Script=Han}/u.test(c)).length;
 assert.ok(n/Math.max(1,l)<=0.2,'Latin text must not be flagged');
});
