import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../extension/content.js',import.meta.url),'utf8');
const handler=source.slice(source.indexOf("window.addEventListener('paste',event=>{")+"window.addEventListener('paste',".length,source.indexOf("  document.addEventListener('input'" )).replace(/,true\);\s*$/,'');
test('SafePrompt off leaves native paste untouched and never starts a scan',()=>{
 const ctx=vm.createContext({host:null,safePromptEnabled:false,editable:()=>{throw Error('must not inspect editor');}});
 const paste=vm.runInContext('('+handler+')',ctx);
 paste({target:{},composedPath:()=>[],preventDefault:()=>{throw Error('must not prevent paste');}});
});
test('SafePrompt on intercepts text paste and sends original to review',()=>{
 const seen=[],element={};
 const ctx=vm.createContext({host:null,safePromptEnabled:true,editable:()=>element,pasteSnapshot:()=>({element,paste:true}),buildUI:()=>{},sequence:0,reviewText:t=>seen.push(t)});
 const paste=vm.runInContext('('+handler+')',ctx);let prevented=false;
 paste({target:element,clipboardData:{getData:()=> 'murid@example.com',files:[]},preventDefault:()=>prevented=true,stopImmediatePropagation:()=>{}});
 assert.equal(prevented,true);assert.deepEqual(seen,['murid@example.com']);
});
test('shortcut without variables inserts directly without calling safety review',()=>{
 const seen=[],ctx=vm.createContext({active:{element:{isConnected:true}},sequence:0,names:()=>[],insert:t=>seen.push(t)});
 const choose=source.slice(source.indexOf('  function choose('),source.indexOf('  function editRaw('));
 vm.runInContext(choose,ctx);ctx.choose({body:'murid@example.com'});assert.deepEqual(seen,['murid@example.com']);
});

test('filled shortcut form validates then inserts without a safety scan',()=>{
 const start=source.indexOf("form.addEventListener('submit',event=>{")+"form.addEventListener('submit',".length;
 const end=source.indexOf("    form.addEventListener('invalid'",start);
 const handler=source.slice(start,end).trim().replace(/\);$/,'');
 const seen=[],ctx=vm.createContext({flow:{validate:()=>true},prompt:{body:'Hubungi {{email}}'},inputs:new Map([['email',{value:'murid@example.com'}]]),insert:t=>seen.push(t)});
 vm.runInContext('('+handler+')',ctx)({preventDefault:()=>{}});assert.deepEqual(seen,['Hubungi murid@example.com']);
 ctx.flow.validate=()=>false;vm.runInContext('('+handler+')',ctx)({preventDefault:()=>{}});assert.equal(seen.length,1);
});
