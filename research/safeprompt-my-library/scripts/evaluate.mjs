// Local diagnostic benchmark using exactly the current rules, tokenizer and span adapter.
// This measures text detection/policy; it does not exercise browser paste or privacy UI.
import fs from 'node:fs';
import crypto from 'node:crypto';
import {performance} from 'node:perf_hooks';
import ort from '../../../experiments/safeprompt-v018/node_modules/onnxruntime-web/dist/ort.node.min.js';
import {tokenize,chunks,personSpans,mergeFindings} from '../../../experiments/reviews-v0111/extension/ai-core.mjs';
import '../../../experiments/reviews-v0111/extension/safeprompt.js';
const root=new URL('../',import.meta.url),extension=new URL('../../../experiments/reviews-v0111/extension/',import.meta.url);
const labelMap={person:'PERSON',id:'MY_ID',phone:'PHONE',email:'EMAIL',address:'ADDRESS',secret:'SECRET',identifier:'RECORD_ID',financial:'FINANCIAL',health:'HEALTH',education:'EDUCATION',family:'FAMILY'};
const dataset=fs.readFileSync(new URL('data/library.jsonl',root),'utf8');
const rows=dataset.trim().split('\n').map(JSON.parse);
ort.env.wasm.numThreads=1;
const tokenizer=JSON.parse(fs.readFileSync(new URL('ai/tokenizer.json',extension)));
const model=fs.readFileSync(new URL('ai/model.onnx',extension)),loadStart=performance.now();
const session=await ort.InferenceSession.create(model,{executionProviders:['wasm'],graphOptimizationLevel:'disabled'});
const loadMs=performance.now()-loadStart;
const results=[];
const key=e=>`${e.label}:${e.start}:${e.end}`;
function measure(row,findings,warnings){
 const expected=row.entities.filter(e=>e.action!=='retain'),gold=new Set(expected.map(key));
 const predicted=findings.map(f=>({...f,label:labelMap[f.type],text:row.text.slice(f.start,f.end)}));
 const actual=new Set(predicted.map(key)),tp=[...gold].filter(k=>actual.has(k)).length;
 const missed=expected.filter(e=>!actual.has(key(e))),extra=predicted.filter(e=>!gold.has(key(e)));
 // Match masking targets; neutral alias naming in the corpus deliberately differs from current UI.
 const attributeMasks=predicted.filter(p=>row.entities.some(e=>e.action==='review'&&e.label===p.label&&e.start===p.start&&e.end===p.end)).length;
 return {tp,fp:actual.size-tp,fn:gold.size-tp,attribute_masks_in_identifier_profile:attributeMasks,expected_ui:row.expected_ui,actual_ui:findings.length||warnings.length?'review':'allow',
  missed,extra,warnings,findings:predicted,masked:globalThis.TaipJeSafety.mask(row.text,findings)};
}
for(const row of rows){
 const start=performance.now(),rules=globalThis.TaipJeSafety.scan(row.text),tokens=tokenize(row.text,tokenizer),parts=chunks(tokens),found=[];
 for(const part of parts){
  const ids=[tokenizer.model.vocab['[CLS]'],...part.map(t=>t.id),tokenizer.model.vocab['[SEP]']],n=ids.length;
  const feeds={input_ids:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,n]),attention_mask:new ort.Tensor('int64',new BigInt64Array(n).fill(1n),[1,n]),token_type_ids:new ort.Tensor('int64',new BigInt64Array(n),[1,n])};
  const output=await session.run(feeds);found.push(...personSpans(row.text,part,output.logits.data));
  for(const tensor of Object.values(output))tensor.dispose();for(const tensor of Object.values(feeds))tensor.dispose();
 }
 const ai=mergeFindings([],found),merged=mergeFindings(rules.findings,ai);
 const personGold=new Set(row.entities.filter(e=>e.label==='PERSON').map(key)),personActual=new Set(ai.map(e=>key({...e,label:'PERSON'})));
 const personTp=[...personGold].filter(k=>personActual.has(k)).length;
 results.push({id:row.id,domain:row.domain,family:row.family,split:row.split,text:row.text,ms:performance.now()-start,tokens:tokens.length,chunks:parts.length,
  person_ner:{tp:personTp,fp:personActual.size-personTp,fn:personGold.size-personTp},
  rules:measure(row,rules.findings,rules.warnings),hybrid:measure(row,merged,rules.warnings)});
 if(results.length%24===0)console.log(`${results.length}/${rows.length} examples evaluated`);
}
await session.release();
function aggregate(selected,mode){
 const scored=selected.map(r=>r[mode]),tp=scored.reduce((n,r)=>n+r.tp,0),fp=scored.reduce((n,r)=>n+r.fp,0),fn=scored.reduce((n,r)=>n+r.fn,0);
 const allows=scored.filter(r=>r.expected_ui==='allow'),reviews=scored.filter(r=>r.expected_ui==='review');
 const precision=tp+fp?tp/(tp+fp):null,recall=tp+fn?tp/(tp+fn):null;
 return {examples:selected.length,tp,fp,fn,precision,recall,f1:precision!==null&&recall!==null&&precision+recall?2*precision*recall/(precision+recall):0,
  allow_examples:allows.length,false_interruptions:allows.filter(r=>r.actual_ui==='review').length,review_examples:reviews.length,missed_reviews:reviews.filter(r=>r.actual_ui==='allow').length,attribute_masks_in_identifier_profile:scored.reduce((n,r)=>n+r.attribute_masks_in_identifier_profile,0)};
}
const timing=results.map(r=>r.ms).sort((a,b)=>a-b);
const summary={date:'2026-10-17',extension_version:JSON.parse(fs.readFileSync(new URL('manifest.json',extension))).version,
 model_sha256:crypto.createHash('sha256').update(model).digest('hex'),dataset_sha256:crypto.createHash('sha256').update(dataset).digest('hex'),
 code_hashes:Object.fromEntries(['ai-core.mjs','safeprompt.js','ai/tokenizer.json','ai-worker.js','manifest.json'].map(name=>[name,crypto.createHash('sha256').update(fs.readFileSync(new URL(name,extension))).digest('hex')])),
 environment:{node:process.version,runtime:'onnxruntime-web 1.20.1 WASM/Node',threads:1,load_ms:loadMs,p50_ms:timing[Math.floor(timing.length*.5)],p95_ms:timing[Math.floor(timing.length*.95)],first_example_ms:results[0].ms},
 limitations:['Synthetic draft labels, no human adjudication','Test has now been observed; not a blind gold benchmark','Exact privacy-target spans count mask and review attributes; not pure NER accuracy','Default corpus mask preserves review attributes; strict mask redacts them. Current runtime always masks detected findings.','Warnings include existing completeness warnings; a mismatch may be a policy difference','No Chrome integration test or real-device timing','No model training or extension changes'],
 groups:{}};
for(const split of ['all','train','dev','test']){
 const selected=split==='all'?results:results.filter(r=>r.split===split);
 summary.groups[split]={rules:aggregate(selected,'rules'),hybrid:aggregate(selected,'hybrid')};
}
for(const domain of ['education','daily','health'])summary.groups[domain]={rules:aggregate(results.filter(r=>r.domain===domain),'rules'),hybrid:aggregate(results.filter(r=>r.domain===domain),'hybrid')};
const types={};for(const label of Object.values(labelMap)){
 const golds=rows.flatMap(row=>row.entities.filter(e=>e.action!=='retain'&&e.label===label).map(e=>({id:row.id,...e})));
 const preds=results.flatMap(row=>row.hybrid.findings.filter(e=>e.label===label).map(e=>({id:row.id,...e})));
 const keys=new Set(golds.map(e=>e.id+':'+key(e)));const tp=preds.filter(e=>keys.has(e.id+':'+key(e))).length;
 types[label]={gold:golds.length,tp,fp:preds.length-tp,fn:golds.length-tp};
}summary.types=types;
const nerTp=results.reduce((n,r)=>n+r.person_ner.tp,0),nerFp=results.reduce((n,r)=>n+r.person_ner.fp,0),nerFn=results.reduce((n,r)=>n+r.person_ner.fn,0);
summary.person_ner={tp:nerTp,fp:nerFp,fn:nerFn,precision:nerTp/(nerTp+nerFp),recall:nerTp/(nerTp+nerFn),note:'PER adapter only; gold includes retained public figures. Not a privacy decision score.'};
fs.writeFileSync(new URL('reports/baseline.json',root),JSON.stringify({summary,results},null,2)+'\n');
const percent=n=>n===null?'n/a':(n*100).toFixed(1)+'%';
let md=`# Baseline SafePrompt ${summary.extension_version}\n\nTarikh semakan: 17 Oktober 2026. Semua label ialah draf sintetik. Ini ukuran lokal pada polisi cadangan, bukan ketepatan nasional atau UAT Chrome. Rentang mask + atribut review diukur sebagai privacy targets. Profil mask identiti dan profil ketat berasingan; runtime semasa menyamarkan semua findings.\n\n`;
md+='| Set | Kaedah | TP | FP | FN | Precision | Recall | F1 | Popup pada allow | Terlepas review |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---:|\n';
for(const [group,modes]of Object.entries(summary.groups))for(const [mode,r]of Object.entries(modes))md+=`| ${group} (${r.examples}) | ${mode} | ${r.tp} | ${r.fp} | ${r.fn} | ${percent(r.precision)} | ${percent(r.recall)} | ${percent(r.f1)} | ${r.false_interruptions}/${r.allow_examples} | ${r.missed_reviews}/${r.review_examples} |\n`;
md+=`\nMuat model: ${loadMs.toFixed(0)} ms; median contoh: ${summary.environment.p50_ms.toFixed(0)} ms; p95: ${summary.environment.p95_ms.toFixed(0)} ms; satu thread. Hasil Node/WASM pada komputer ini sahaja; tidak termasuk paste/UI/queue Chrome.\n\n## Mengikut label (gabungan semua split)\n\n| Label | Gold | TP | FP | FN |\n|---|---:|---:|---:|---:|\n`;
for(const [label,r]of Object.entries(types))md+=`| ${label} | ${r.gold} | ${r.tp} | ${r.fp} | ${r.fn} |\n`;
md+=`\nNER nama sahaja (adapter PER, termasuk tokoh yang dikekalkan): TP ${nerTp}, FP ${nerFp}, FN ${nerFn}; precision ${percent(summary.person_ner.precision)}, recall ${percent(summary.person_ner.recall)}. Perbezaan skor ini dengan PERSON-mask menunjukkan kesan rules dan polisi privasi.\n`;
md+='\n## Kes yang perlu diperiksa\n\n';
for(const r of results.filter(r=>r.hybrid.fp||r.hybrid.fn||r.hybrid.actual_ui!==r.hybrid.expected_ui))md+=`- **${r.id}** (${r.split}): TP ${r.hybrid.tp}, FP ${r.hybrid.fp}, FN ${r.hybrid.fn}; UI ${r.hybrid.actual_ui}, jangkaan ${r.hybrid.expected_ui}. Lihat spans dan warnings dalam baseline.json.\n`;
md+='\n## Batas ukuran\n\n'+summary.limitations.map(s=>'- '+s).join('\n')+'\n';
fs.writeFileSync(new URL('reports/BASELINE.md',root),md.replace('วันที่ semakan','Tarikh semakan'));
console.log(JSON.stringify(summary,null,2));
