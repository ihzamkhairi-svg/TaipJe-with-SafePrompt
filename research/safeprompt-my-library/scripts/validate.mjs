import fs from 'node:fs';
import crypto from 'node:crypto';
const root = new URL('../',import.meta.url);
const manifest=JSON.parse(fs.readFileSync(new URL('data/manifest.json',root)));
const rows=fs.readFileSync(new URL('data/library.jsonl',root),'utf8').trim().split('\n').map(JSON.parse);
const errors=[],ids=new Set(),texts=new Set(),families=new Map();
const fail=(r,msg)=>errors.push(`${r.id}: ${msg}`);
for(const r of rows){
 if(ids.has(r.id))fail(r,'duplicate ID');ids.add(r.id);
 const normalized=r.text.normalize('NFC').replace(/\s+/gu,' ').trim();
 if(texts.has(normalized))fail(r,'duplicate normalized text');texts.add(normalized);
 if(families.has(r.family)&&families.get(r.family)!==r.split)fail(r,'family crosses split');families.set(r.family,r.split);
 if(!['train','dev','test'].includes(r.split)||!['education','daily','health'].includes(r.domain)||!['allow','review'].includes(r.expected_ui))fail(r,'invalid metadata');
 if(r.origin!=='original_synthetic'||r.human_reviewed!==false||r.annotation_status!=='synthetic_draft')fail(r,'provenance changed without review');
 if(!fs.existsSync(new URL(r.source_basis,root)))fail(r,'missing source basis');
 let prior=0,last=0,masked='',aliases=new Map(),counts={};
 for(const e of r.entities){
  if(!Number.isInteger(e.start)||!Number.isInteger(e.end)||e.start<prior||e.end<=e.start||e.end>r.text.length||r.text.slice(e.start,e.end)!==e.text)fail(r,'invalid/overlapping span');
  prior=e.end;
  if(!manifest.labels.includes(e.label)||!['mask','review','retain'].includes(e.action))fail(r,'unknown label/action');
  if(e.action==='mask'){
   const key=e.label+'\0'+e.text;if(!aliases.has(key))aliases.set(key,`[${e.label}_${counts[e.label]=(counts[e.label]||0)+1}]`);
   masked+=r.text.slice(last,e.start)+aliases.get(key);last=e.end;
  }
 }
 masked+=r.text.slice(last);
 if(masked!==r.expected_mask)fail(r,'mask rendering mismatch');
 if(r.expected_ui==='allow'&&r.entities.some(e=>e.action!=='retain'))fail(r,'allow with privacy target');
 let strict='',strictLast=0,strictAlias=new Map(),strictCounts={};
 for(const e of r.entities.filter(e=>e.action!=='retain')){const k=e.label+'\0'+e.text;if(!strictAlias.has(k))strictAlias.set(k,`[${e.label}_${strictCounts[e.label]=(strictCounts[e.label]||0)+1}]`);strict+=r.text.slice(strictLast,e.start)+strictAlias.get(k);strictLast=e.end;}
 if(strict+r.text.slice(strictLast)!==r.expected_strict_mask)fail(r,'strict mask rendering mismatch');
}
for(const split of ['train','dev','test']){
 const expected=rows.filter(r=>r.split===split);
 const actual=fs.readFileSync(new URL(`data/${split}.jsonl`,root),'utf8').trim().split('\n').map(JSON.parse);
 if(JSON.stringify(actual)!==JSON.stringify(expected))errors.push(`${split}: split file mismatch`);
}
for(const [name,hash]of Object.entries(manifest.hashes))if(crypto.createHash('sha256').update(fs.readFileSync(new URL('data/'+name,root))).digest('hex')!==hash)errors.push(`${name}: SHA256 mismatch`);
if(rows.length!==manifest.rows||families.size!==manifest.families)errors.push('manifest counts mismatch');
const report={date:manifest.created,rows:rows.length,families:families.size,errors,passed:errors.length===0};
fs.writeFileSync(new URL('reports/validation.json',root),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
