import fs from 'node:fs';
import crypto from 'node:crypto';
import { families as seedFamilies } from '../data/scenarios.mjs';
import { educationExpansion } from '../data/education-expansion.mjs';
const families=[...seedFamilies,...educationExpansion];

const root = new URL('../', import.meta.url);
const labels = ['PERSON','MY_ID','PHONE','EMAIL','ADDRESS','SECRET','RECORD_ID','FINANCIAL','HEALTH','EDUCATION','FAMILY','CLASS','SCHOOL','DATE','ORG','LOCATION'];
const rows = [];
for (const [domain, family, split, rationale, examples] of families) {
  for (const [index, example] of examples.entries()) {
    const [marked, requestedUi] = Array.isArray(example) ? example : [example];
    let text = '', cursor = 0;
    const entities = [];
    for (const m of marked.matchAll(/\[\[(~?)([A-Z_]+)(?::([a-z_]+))?\|([^\]]+)\]\]/g)) {
      text += marked.slice(cursor, m.index);
      const start = text.length;
      text += m[4];
      const attribute=['HEALTH','EDUCATION','FAMILY'].includes(m[2]) || (m[2]==='FINANCIAL'&&!m[4].startsWith('DEMO-ACCOUNT'));
      entities.push({start, end: text.length, text: m[4], label: m[2], role: m[3] || 'unspecified', action: m[1] ? 'retain' : attribute ? 'review' : 'mask'});
      cursor = m.index + m[0].length;
    }
    text += marked.slice(cursor);
    if (text.includes('[[') || text.includes(']]')) throw Error(`Unparsed markup: ${family}`);
    function render(strict=false){const alias = new Map(), counts = {};
    let masked = '', last = 0;
    for (const e of entities.filter(e => e.action === 'mask'||strict&&e.action==='review')) {
      const key = e.label + '\0' + e.text;
      if (!alias.has(key)) alias.set(key, `[${e.label}_${counts[e.label] = (counts[e.label] || 0) + 1}]`);
      masked += text.slice(last, e.start) + alias.get(key); last = e.end;
    }
    return masked + text.slice(last);}
    rows.push({schema_version:1, id:`${domain}-${family}-${index+1}`, domain, family:`${domain}/${family}`, split,
      language:'ms-MY', origin:'original_synthetic', created:family.startsWith('exp-')?'2026-10-16':'2026-10-12', human_reviewed:false,
      annotation_status:'synthetic_draft', source_basis:`references/${domain==='education'?'education':domain==='health'?'health-daily':'health-daily'}.md`,
      text, entities, expected_ui:requestedUi || (entities.some(e=>e.action!=='retain')?'review':'allow'), expected_mask:render(), expected_strict_mask:render(true), rationale});
  }
}
fs.mkdirSync(new URL('data/',root),{recursive:true});
for (const split of ['train','dev','test']) fs.writeFileSync(new URL(`data/${split}.jsonl`,root),rows.filter(r=>r.split===split).map(r=>JSON.stringify(r)).join('\n')+'\n');
fs.writeFileSync(new URL('data/library.jsonl',root),rows.map(r=>JSON.stringify(r)).join('\n')+'\n');
const count = (key) => Object.fromEntries([...new Set(rows.map(r=>r[key]))].map(v=>[v,rows.filter(r=>r[key]===v).length]));
const hashes = Object.fromEntries(['library','train','dev','test'].map(n=>[`${n}.jsonl`,crypto.createHash('sha256').update(fs.readFileSync(new URL(`data/${n}.jsonl`,root))).digest('hex')]));
fs.writeFileSync(new URL('data/manifest.json',root),JSON.stringify({version:'0.2',created:'2026-10-16',rows:rows.length,domains:count('domain'),splits:count('split'),actions:count('expected_ui'),families:new Set(rows.map(r=>r.family)).size,labels,hashes,license:'LicenseRef-TaipJe-Internal-Research',training_status:'NOT_TRAINED',human_review_status:'PENDING',test_status:'EXPOSED_BASELINE_NOT_BLIND'},null,2)+'\n');
let catalogue=`# Contoh SafePrompt Malaysia\n\n${rows.length} contoh asli sintetik; semua label masih draf. Teks rekaan bukan rekod sebenar. Hasil penyamaran bukan pengesahan anonim. Profil identiti mengekalkan atribut untuk semakan, profil ketat menyamarkannya.\n`;
for(const domain of ['education','daily','health']){
 catalogue+=`\n## ${domain==='education'?'Pendidikan':domain==='daily'?'Kegunaan harian':'Kesihatan'}\n`;
 for(const r of rows.filter(r=>r.domain===domain)){
  catalogue+=`\n### ${r.id}\n\n${r.split} · ${r.expected_ui==='allow'?'Paste biasa':'Semak dahulu'}\n\n${r.rationale}\n\nTeks asal:\n\n\`\`\`text\n${r.text}\n\`\`\`\n`;
  if(r.expected_mask!==r.text)catalogue+=`\nCadangan samarkan identiti:\n\n\`\`\`text\n${r.expected_mask}\n\`\`\`\n`;
  if(r.expected_strict_mask!==r.expected_mask)catalogue+=`\nPilihan penyamaran ketat:\n\n\`\`\`text\n${r.expected_strict_mask}\n\`\`\`\n`;
 }
}
fs.writeFileSync(new URL('CONTOH.md',root),catalogue);
console.log(JSON.stringify({rows:rows.length,domains:count('domain'),splits:count('split'),actions:count('expected_ui')}));
