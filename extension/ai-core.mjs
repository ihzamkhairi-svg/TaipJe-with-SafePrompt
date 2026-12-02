// Minimal WordPiece adapter for the pinned IndoBERT BertNormalizer vocabulary.
// Offsets always reference the original UTF-16 text, including combining marks.
export function tokenize(text, data) {
 const specials=[...text.matchAll(/\[(?:UNK|SEP|PAD|CLS|MASK)\]/g)];
 if(specials.length){const out=[];let cursor=0;for(const m of specials){for(const t of tokenize(text.slice(cursor,m.index),data))out.push({...t,start:t.start+cursor,end:t.end+cursor});out.push({id:data.model.vocab[m[0]],start:m.index,end:m.index+m[0].length});cursor=m.index+m[0].length;}for(const t of tokenize(text.slice(cursor),data))out.push({...t,start:t.start+cursor,end:t.end+cursor});return out;}
 const vocab=data.model.vocab, words=[];let word='',maps=[];
 const flush=()=>{if(word){words.push({word,maps});word='';maps=[];}};
 let pos=0;
 for(const c of text){const start=pos;pos+=c.length;const cp=c.codePointAt(0);
  if(cp===0||cp===0xfffd||(/[\p{Cc}\p{Cf}]/u.test(c)&&!/[\t\r\n]/.test(c)))continue;
  if(/\s/u.test(c)){flush();continue;}
  const punct=/\p{P}/u.test(c)||(/[!-\/:-@\[-`{-~]/.test(c));
  const chinese=(cp>=0x4e00&&cp<=0x9fff)||(cp>=0x3400&&cp<=0x4dbf)||(cp>=0x20000&&cp<=0x2fa1f);
  if(punct||chinese)flush();
  let normalized=c.toLowerCase().normalize('NFD').replace(/\p{Mn}/gu,'');
  if(!normalized&&maps.length)maps[maps.length-1][1]=pos;
  for(const n of normalized){word+=n;maps.push([start,pos]);}
  if(punct||chinese)flush();
 }
 flush();const tokens=[];
 for(const w of words){const chars=Array.from(w.word),parts=[];let i=0;
  if(chars.length>100){tokens.push({id:vocab['[UNK]'],start:w.maps[0][0],end:w.maps.at(-1)[1]});continue;}
  while(i<chars.length){let j=chars.length,id;
   while(j>i){const key=(i?'##':'')+chars.slice(i,j).join('');id=Object.hasOwn(vocab,key)?vocab[key]:undefined;if(id!==undefined)break;j--;}
   if(j===i){parts.length=0;parts.push({id:vocab['[UNK]'],start:w.maps[0][0],end:w.maps.at(-1)[1]});break;}
   parts.push({id,start:w.maps[i][0],end:w.maps[j-1][1]});i=j;
  }tokens.push(...parts);
 }return tokens;
}
export function chunks(tokens,size=158,overlap=32){
 if(size<2||overlap<0||overlap>=size)throw new Error('Invalid chunk size');
 const result=[];for(let i=0;i<tokens.length;i+=size-overlap){result.push(tokens.slice(i,i+size));if(i+size>=tokens.length)break;}return result;
}
export function personSpans(text,tokens,logits,labelCount=15){
 // Suppress model guesses only within an entire, recognised education header row.
 // Requiring every cell to be a label preserves names such as Markah bin Ali in data rows.
 const tableHeaders=[];
 const nameHeader=/^(?:nama(?: murid| pelajar| penuh)?|student name|name)$/iu;
 const columnHeader=/^(?:nama(?: murid| pelajar| penuh)?|student name|name|kelas|class|markah|score|tp|tahap penguasaan|kehadiran|attendance|telefon(?: penjaga)?|phone|catatan|remarks|bil\.?|no\.?)$/iu;
 for(const line of text.matchAll(/[^\r\n]+/g)){
  if(!/[\t;,|]/.test(line[0]))continue;
  const cells=line[0].split(/[\t;,|]/).map(c=>c.trim().replace(/^"(.*)"$/u,'$1').replace(/[ \t]+/g,' '));
  if(cells.length>=2&&cells.some(c=>nameHeader.test(c))&&cells.some(c=>!nameHeader.test(c))&&cells.every(c=>columnHeader.test(c)))tableHeaders.push({start:line.index,end:line.index+line[0].length});
 }

 const idLabelRanges=[...text.matchAll(/\b(kad\s+pengenalan)\s*:/giu)].map(m=>({start:m.index,end:m.index+m[1].length}));
 const classRanges=[...text.matchAll(/\bkelas\s*:\s*[^\n;,.]+|\bkelas\s+\d+[ \t]+[\p{L}][\p{L} \t]*?(?=\s+(?:dan|yang|serta|untuk|di|memasuki)\b|[\n;,.]|$)/giu)].map(m=>({start:m.index,end:m.index+m[0].length}));
 const emailLabels=[...text.matchAll(/\be[-\u2011\u2013](?:mel|mail)\b/giu)].map(m=>({start:m.index,end:m.index+m[0].length}));
 // Exclude known calendar words and official heading phrases, not arbitrary capitals.
 const nonPersonRanges=[...text.matchAll(/\b(?:isnin|selasa|rabu|khamis|jumaat|sabtu|ahad|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\bmesyuarat\s+jawatankuasa(?:\s+kurikulum\s+daerah)?\b/giu)].map(m=>({start:m.index,end:m.index+m[0].length}));
 const out=[];let active=null;
 for(let i=0;i<tokens.length;i++){
  const row=logits.subarray((i+1)*labelCount,(i+2)*labelCount);let label=0;
  for(let k=1;k<row.length;k++)if(row[k]>row[label])label=k;
  const t=tokens[i];
  if(/[:;\r\n]/.test(text.slice(t.start,t.end))){active=null;continue;}
  if(label!==1&&label!==2){active=null;continue;}
  if(active&&label===2&&!/[\r\n]/.test(text.slice(active.end,t.start))&&!text.slice(active.end,t.start).trim())active.end=t.end;
  else {active={start:t.start,end:t.end,type:'person',source:'model'};out.push(active);}
 }
 // Reject fragments cut inside a word and numeric-only guesses; never expand to guessed names.
 return out.filter(f=>/\p{L}/u.test(text.slice(f.start,f.end))&&
  !tableHeaders.some(r=>f.start>=r.start&&f.end<=r.end)&&
  !idLabelRanges.some(r=>f.start>=r.start&&f.end<=r.end)&&
  !classRanges.some(r=>f.start>=r.start&&f.end<=r.end)&&
  !nonPersonRanges.some(range=>f.start<range.end&&f.end>range.start&&
    /^[\s()\[\]{}"'“”‘’]*$/u.test(text.slice(f.start,Math.max(f.start,range.start)))&&
    /^[\s()\[\]{}"'“”‘’]*$/u.test(text.slice(Math.min(f.end,range.end),f.end)))&&
  !emailLabels.some(label=>f.start<label.end&&f.end>label.start)&&
  !(/^(?:nama\s+(?:pelajar|murid|penuh)|kad\s+pengenalan|kelas|jumlah\s+soalan|kaedah|markah|tempoh|emel|e-mel|telefon|mykid|mykad|no\.?\s*kp|mata pelajaran|tahun|tingkatan|subjek|topik|rujukan\s*cukai|TIN|LHDN|PLKS|i\?-?kad|sijil\s*(?:lahir|kelahiran)|no\.?\s*daftar\s*(?:hospital|klinik)|kemasukan|pendaftaran|giliran|mat(?:ri|e)[ki]\?\s?\?no|pasport|passport|visa|jenis\s*pas|hakmilik|geran|pajakan|no\.?\s*lot|mukim|daerah|kad|pengenalan)$/i.test(text.slice(f.start,f.end))&&/^\s*:/.test(text.slice(f.end)))&&
  !(f.start&&/[\p{L}\p{N}]/u.test(text[f.start-1]))&&
  !(f.end<text.length&&/[\p{L}\p{N}]/u.test(text[f.end])));
}
export function mergeFindings(rules,ai){
 const out=[...rules];for(const f of [...ai].sort((a,b)=>(b.end-b.start)-(a.end-a.start)))
  if(!out.some(x=>f.start<x.end&&f.end>x.start))out.push(f);
 return out.sort((a,b)=>a.start-b.start);
}
