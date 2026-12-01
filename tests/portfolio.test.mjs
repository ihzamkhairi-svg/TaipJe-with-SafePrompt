import test from 'node:test';import assert from 'node:assert/strict';
import {portfolioPrompt} from '../extension/portfolio-template.mjs';
import {initialState,validatePrompt,variables,renderPrompt,reduce} from '../extension/domain.mjs';
test('portfolio fits TaipJe fields and is installed in a fresh library',()=>{
 validatePrompt(portfolioPrompt);assert.equal(variables(portfolioPrompt.body).length,16);
 const rendered=renderPrompt(portfolioPrompt.body,Object.fromEntries(variables(portfolioPrompt.body).map(n=>[n,'Tidak berkenaan'])));
 assert(!rendered.includes('{{'));assert(rendered.includes('ONE SINGLE LONG-SCROLL PAGE'));assert(rendered.includes('Do NOT invent statistics'));
 let i=0;assert(initialState(()=>String(++i),1).prompts.some(p=>p.shortcut==='/portfolio'));
});
test('portfolio import preserves an existing custom shortcut and is repeatable',()=>{
 let i=0;const id=()=>String(++i);let s=initialState(id,1);const p=s.prompts.find(p=>p.shortcut==='/portfolio');
 s=reduce(s,{type:'save',id:p.id,version:p.version,prompt:{...p,body:'Arahan saya'}},id,2).state;
 const out=reduce(s,{type:'import',text:JSON.stringify({app:'TaipJe',schemaVersion:1,prompts:[portfolioPrompt]})},id,3);
 assert.equal(out.added,0);assert.equal(out.state.prompts.find(p=>p.shortcut==='/portfolio').body,'Arahan saya');
});
