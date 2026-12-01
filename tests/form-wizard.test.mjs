import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
function setup(names){
 class E{children=[];value='';hidden=false;classList={add(){}};dataset={};listeners={};valid='';setAttribute(){}removeAttribute(){}addEventListener(n,f){this.listeners[n]=f;}append(...n){this.children.push(...n);}replaceChildren(...n){this.children=n;}setCustomValidity(s){this.valid=s;}checkValidity(){return !this.valid;}reportValidity(){return this.checkValidity();}focus(){this.focused=true;}click(){this.onclick?.();}}
 const c=vm.createContext({document:{createElement:()=>new E(),createTextNode:t=>t}});
 vm.runInContext(readFileSync(new URL('../extension/form-wizard.js',import.meta.url),'utf8'),c);
 const box=new E(),submit=new E(),flow=c.TaipJeForm.mount(box,names,{submit});
 return {api:c.TaipJeForm,box,submit,flow,actions:box.children.at(-1)};
}
test('five unique fields stay simple; six use wizard; repeated fields count once',()=>{
 const {api}=setup(['a']);assert.equal(api.plan(['a','b','c','d','e']).length,1);assert.equal(api.plan(['a','b','c','d','e','f']).length,2);assert.equal(api.plan(['a','a','b']).flat().length,2);
});
test('blank step cannot advance; Back preserves values; final summary gates completion',()=>{
 const {flow,box,actions,submit}=setup(['a','b','c','d','e','f']);const [back,next]=actions.children;
 next.click();assert.equal(box.children[1].hidden,false);assert.equal(flow.inputs.get('a').focused,true);
 for(const input of flow.inputs.values())input.value='Example';
 next.click();assert.equal(box.children[1].hidden,true);back.click();assert.equal(flow.inputs.get('a').value,'Example');
 assert.equal(flow.validate(),false);next.click();assert.equal(submit.hidden,false);assert.equal(flow.validate(),true);
});
test('missing prior field returns to correct step rather than focusing hidden input',()=>{
 const {flow,actions,box}=setup(['a','b','c','d','e','f']);for(const input of flow.inputs.values())input.value='Example';actions.children[1].click();actions.children[1].click();flow.inputs.get('a').value=' ';assert.equal(flow.validate(),false);assert.equal(box.children[1].hidden,false);
});
test('empty prompt has no wizard and no required input',()=>{const {flow}=setup([]);assert.equal(flow.inputs.size,0);assert.equal(flow.validate(),true);});

test('full preview fills completed fields, retains missing tokens and literal replacement text',()=>{const {api}=setup([]);const inputs=new Map([['nama',{value:'Ali $& <script>'}],['tempat',{value:'  '}]]);assert.equal(api.previewText('Hai {{nama}}. {{tempat}} / {{nama}}',inputs),'Hai Ali $& <script>. {{tempat}} / Ali $& <script>');});
