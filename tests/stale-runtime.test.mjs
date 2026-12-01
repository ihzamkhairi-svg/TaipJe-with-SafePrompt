import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../extension/safety-ai.js',import.meta.url),'utf8');
test('cancel tolerates missing and synchronously invalidated extension runtime; scan reports incomplete',async()=>{
 for(const chrome of [{},{runtime:{sendMessage(){throw new Error('Extension context invalidated');}}}]){
  const ctx=vm.createContext({chrome});vm.runInContext(source,ctx);
  assert.doesNotThrow(()=>ctx.TaipJeCancelSafety());assert.equal((await ctx.TaipJeScanAI('teks ujian')).ok,false);
 }
});
