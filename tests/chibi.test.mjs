import test from 'node:test';import assert from 'node:assert/strict';
import {chibiPrompt} from '../extension/chibi-template.mjs';
import {initialState,validatePrompt,variables,renderPrompt} from '../extension/domain.mjs';
test('chibi template renders with four fields, preserves reference requirement and original defaults',()=>{
 validatePrompt(chibiPrompt);const fields=variables(chibiPrompt.body);assert.equal(fields.length,4);
 const rendered=renderPrompt(chibiPrompt.body,Object.fromEntries(fields.map(f=>[f,'Asal'])));
 assert(!rendered.includes('{{'));assert(rendered.includes('vertical 4:5'));assert(rendered.includes('ask me to upload one'));assert(rendered.includes('open left palm'));assert(rendered.includes('right hand gently'));
 let i=0;const p=initialState(()=>String(++i),1).prompts.find(p=>p.shortcut==='/chibi');assert.equal(p.category,'Grafik');
});
