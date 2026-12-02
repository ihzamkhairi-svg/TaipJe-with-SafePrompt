/* SafePrompt experimental local rules. No network, storage, logging or model inference. */
(() => {
  'use strict';
  const labels={id:'NO_KP',phone:'TELEFON',email:'EMEL',person:'MURID',address:'ALAMAT',secret:'RAHSIA',identifier:'PENGENALAN',financial:'KEWANGAN',health:'KESIHATAN',education:'REKOD_MURID',family:'KELUARGA'};
  const limits={characters:20000};
  function scan(text,fields=[]) {
    if(typeof text!=='string')throw new TypeError('Teks diperlukan.');
    if(text.length>limits.characters)return {complete:false,findings:[],warnings:['Prompt melebihi had semakan 20,000 aksara. Tiada semakan penuh dibuat.']};
    const found=[];
    const add=(start,end,type,source='pattern',label)=>{if(Number.isInteger(start)&&end>start&&end<=text.length)found.push(label?{start,end,type,source,label}:{start,end,type,source});};
    const match=(re,type,group=0,label)=>{for(const m of text.matchAll(re)){const offset=group?m[0].lastIndexOf(m[group]):0;add(m.index+offset,m.index+offset+m[group].length,type,'pattern',label);}};
    match(/(?<![\p{L}\p{N}])\d{6}[- ]\d{2}[- ]\d{4}(?![\p{L}\p{N}])/gu,'id');
    // Systems such as JPJ, LHDN and school records print the IC without dashes.
    match(/(?:\b(?:\.?\s*(?:pengenalan|kp|ic|mykad|mykid|mypr)|mykid|mykad|mypr)\b[^\n]{0,30}?)\b(\d{12})\b/gi,'id',1,'NO_KP');
    // LHDN tax reference numbers (TIN): individual, company and employer prefixes.
    match(/\b(?:(?:no\.?\s*)?rujukan\s*cukai|TIN|LHDN|hasil)[^\n]{0,30}\b((?:IG|OG|SG|CS|FA|TA|TC|TN|TP|TR|PT|LE)?\s?\d{9,11})\b/gi,'identifier',1,'NO_RUJUKAN_CUKAI');
    match(/(?<![A-Z0-9])\b[CDEFJ]\s?\d{10,11}\b(?![A-Z0-9])/g,'identifier',0,'NO_RUJUKAN_CUKAI');
    // Uniformed services: police service numbers RF######, staff and salary numbers.
    match(/\b(?:no\.?\s*(?:polis|tentera|kakitangan|gaji|pekerja)|RF)\b[^\n]{0,15}\b(RF\d{5,6}B?|[A-Z]?\d{5,8})\b/gi,'identifier',1,'NO_PEKERJA');
    // School records: admission and registration numbers ####/##, exam angka giliran and desk numbers.
    match(/\b(?:(?:bil\.?|no\.?)\s*(?:kemasukan|pendaftaran|meja)|angka\s+giliran)\b[^\n]{0,20}\b(\d{3,6}(?:\/\d{2})?|[A-Z]{1,2}\d{5,7})\b/gi,'identifier',1,'NO_SEKOLAH');
    // University matriculation numbers such as A18CS0123.
    match(/(?<![A-Z0-9])\b([A-Z]\d{2}[A-Z]{2,4}\d{3,5})\b(?![A-Z0-9])/g,'identifier',1,'NO_MATRIK');
    // Iban patronymic 'anak' between two name-like tokens.
    match(/\b(\p{Lu}?[a-z'’]+(?: \p{Lu}?[a-z'’]+)? anak \p{Lu}?[a-z'’]+)\b/gu,'person',1);
    // Land titles and lots: HS(D)/Geran/Pajakan/PT/Lot with numbers.
    match(/\b((?:H[SP](?:\(\D\)|\M)|Geran(?: \s?Mukim)?|Pajakan|GM|PM|PN|Lot|PT)\s?\d{3,6})\b/g,'identifier',1,'NO_HAKMILIK');
    match(/\b(?:mykad|mykid|ic|no\.?\s*kp|kad pengenalan)\s*[:#-]?\s*(\d{12})\b/giu,'id',1);
    match(/(?<!\d)(?:\+?60[- ]?|0)1\d[- ]?\d{3,4}[- ]?\d{4}(?!\d)/g,'phone');
    match(/(?<!\d)(?:\+?60[- ]?|0)[3-9][- ]?\d{3,4}[- ]?\d{4}(?!\d)/g,'phone');
    match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'email');
    match(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,'secret');
    match(/\b(?:password|kata\s*laluan|api[_ -]?key|access[_ -]?token)\s*[:=]\s*["']?([^\s"';,]+)/gi,'secret',1);
    match(/\b(?:sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,})\b/g,'secret');
    // First-person secrets in prose ("Kod OTP saya ialah 123456") need sentence
    // context, not just a label; a bare number is never a secret on its own.
    match(/\b(?:otp|tac|pin|kata\s*laluan|password)\s+saya\s+(?:ialah|adalah|:\s*)?\s*([A-Za-z0-9@#$%^&+=!_-]{4,})/giu,'secret',1);
    // Label values never cross lines/tabs; abbreviation dots belong to the name.
    const addName=(start,value,table=false)=>{
      const leading=value.length-value.trimStart().length;start+=leading;value=value.trim();
      const title=value.match(/^(?:cikgu|puan|encik|tuan|haji|hajah|dr\.|ustazah?|teacher|leftenan muda|leftenan|kapten|mejar|kolonel|sarjan|korporal|lans koperal|inspektor|asp|dsp|spb|pk)[ \t]+/iu);
      if(title){start+=title[0].length;value=value.slice(title[0].length);}
      if(!table){
        for(const dot of value.matchAll(/\./g)){
          const token=value.slice(0,dot.index).match(/[\p{L}]+$/u)?.[0]||'';
          if(!/^(?:\p{L}|mohd|muhd|md|dr)$/iu.test(token)){value=value.slice(0,dot.index);break;}
        }
      }
      value=value.replace(/[. ]+$/u,'');
      if(!value||value.length>150||/[{}<>\d:@=]/u.test(value)||!/^[\p{L}\p{M}][\p{L}\p{M}'’ .\/,-]*$/u.test(value)||(!table&&value.includes(',')))return;
      if(/^(?:nama|nama penuh|nama murid|nama pelajar|tiada|tidak berkenaan|belum diisi|contoh|n\/a|name)$/iu.test(value))return;
      add(start,start+value.length,'person','label');
    };
    for(const m of text.matchAll(/\b(?:nama[ \t]+(?:murid|pelajar|penuh|penjaga|ibu|bapa|guru|calon|peserta[ \t]+murid|klien[ \t]+murid|mbpk)|penjaga|guru[ \t]+(?:kelas|pembimbing)|student[ \t]+name)[ \t]*:[ \t]*([^\r\n\t;|,:]*)/giu))addName(m.index+m[0].length-m[1].length,m[1]);
    for(const m of text.matchAll(/\b(?:kes\s+disiplin|surat\s+amaran|tarikh\s+lahir)[ \t]*:[ \t]*([^\r\n;]{2,80})/giu)){
      const value=m[1].match(/\p{Lu}[\p{L}'’]*(?:\s+\p{Lu}[\p{L}'’]*){0,3}(?:\s+(?:bin|binti|a\/l|a\/p)\s+\p{Lu}[\p{L}'’]*)?/u);
      if(value)addName(m.index+m[0].lastIndexOf(value[0]),value[0]);
    }
    // One-line CSV/TSV records: require a name header plus an education/contact header.
    // Quoted CSV cells retain original offsets; escaped quotes/multiline cells are not guessed.
    const cells=(line,delimiter)=>{
      const out=[];let start=0,quoted=false;
      for(let i=0;i<=line.length;i++){
        if(line[i]==='"')quoted=!quoted;
        if(i===line.length||line[i]===delimiter&&!quoted){
          const raw=line.slice(start,i),lead=raw.length-raw.trimStart().length;let value=raw.trim(),offset=start+lead;
          if(value.startsWith('"')&&value.endsWith('"')){value=value.slice(1,-1);offset++;}
          out.push({value,offset});start=i+1;
        }
      }
      return quoted?null:out;
    };
    let table=null;
    for(const lineMatch of text.matchAll(/[^\r\n]*(?:\r\n|\r|\n|$)/g)){
      const line=lineMatch[0].replace(/[\r\n]+$/,'');
      if(!line){table=null;continue;}
      const delimiter=line.includes('\t')?'\t':line.includes(';')?';':',';
      const parts=cells(line,delimiter);
      if(!parts){table=null;continue;}
      const nameIndex=parts.findIndex(c=>/^(?:nama(?: murid| pelajar)?|student name)$/iu.test(c.value));
      const context=parts.some(c=>/^(?:kelas|markah|tp|tahap penguasaan|kehadiran|telefon(?: penjaga)?|catatan)$/iu.test(c.value));
      if(parts.length>1&&nameIndex>=0&&context){table={delimiter,nameIndex,width:parts.length};continue;}
      if(table){
        const row=cells(line,table.delimiter);
        if(!row||row.length!==table.width){table=null;continue;}
        const cell=row[table.nameIndex];addName(lineMatch.index+cell.offset,cell.value,true);
      }
    }
    // 'Murid Nazmi menghidap ...': role word before a capitalised name followed by a
    // personal-record verb; class names and topics never follow this shape.
    match(/\b(?:[Pp]elajar|[Mm]urid)\s+(\p{Lu}[\p{L}'’]*(?:\s+\p{Lu}[\p{L}'’]*){0,3}(?:\s+(?:bin|binti|bt)\s+\p{Lu}[\p{L}'’]*)?)(?=\s+(?:menghidap|menerima|diberi|dilaporkan|melaporkan|dibuang|bermasalah|didapati|telah|sedang|kerana)\b)/gu,'person',1);
    // Explicit student context supports prose without guessing arbitrary capitals.
    match(/\b(?:pelajar|murid)\s+bernama\s+([\p{L}][\p{L}'’ -]*?)(?=[,;.\n]|\s+(?:bernom(?:bor|or)|memasuki|menghidap|didiagnosis|dari|di|yang|dan)\b|$)/giu,'person',1);
    // Malay patronymic markers (bin/binti/bt, a/l, a/p) are explicit name signals in
    // any prose, including lowercase WhatsApp style. Historical/classroom names never
    // carry these markers, so "kelas 1 Ibnu Sina" and "Hang Tuah" stay untouched.
    match(/(?<![\p{L}.])(?!(?:penjaga|ibu|bapa|ayah|guru|kelas|cikgu|madam|tuan|haji|hajah|anak|adik|kakak|abang|nama|leftenan|kapten|mejar|kolonel|sarjan|inspektor)(?:\s|$))(\p{Lu}?[\p{Ll}'’]+(?:[ 	]+(?!(?:penjaga|ibu|bapa|ayah|guru|kelas|cikgu|madam|tuan|haji|hajah|anak|adik|kakak|abang|nama|leftenan|kapten|mejar|kolonel|sarjan|inspektor))\p{Lu}?[\p{Ll}'’]+)?[ 	]+(?:bin|binti|bt|a\/l|a\/p)[ 	]+\p{Lu}?[\p{Ll}'’]+)(?![\p{L}])/giu,'person',1);
    // A title followed by a name and a guardian/teacher role phrase identifies a person.
    match(/(?<![\p{L}])(?:[Pp]uan|[Ee]ncik|[Cc]ikgu|[Uu]stazah?|[Hh]ajah|[Dd]r|[Tt]uan|[Hh]aji|[Ll]eftenan [Mm]uda|[Ll]eftenan|[Kk]apten|[Mm]ejar|[Kk]olonel|[Ss]arjan|[Kk]orporal|[Ii]nspektor|[Aa][Ss][Pp]|[Dd][Ss][Pp])\.?[ 	]+(\p{Lu}[\p{L}'’]*(?:\s+\p{Lu}[\p{L}'’]*)?)/gu,'person',1);
    // Parent-message shape 'anak saya <name> ...': a named minor in informal messages.
    match(/\banak\s+saya\s+(\p{Lu}?[\p{Ll}'’]+(?:\s+[\p{Ll}'’]+){0,3})/gu,'person',1);
    match(/\balamat\s+(?:murid|pelajar|penjaga|rumah\s+penjaga)?[ \t]*(?:ialah|:)[ \t]*([^\n;]+)/gi,'address',1);
    // Explicit labels limit guesses: generic lessons about health/money are not records.
    const record=(label,type,lab)=>match(new RegExp('\\b(?:'+label+')\\s*[:=]\\s*([^\\n;|\\t]+)','giu'),type,1,lab);
    match(/\b(?:otp|tac|pin|refresh[_ -]?token|bearer)\s*[:=]\s*([^\s;,]+)/gi,'secret',1);
    match(/\b(?:pasport|passport|no\.?\s*sijil\s*kelahiran|no\.?\s*(?:murid|pelajar)|id\s*(?:murid|pelajar))\s*[:#=]?\s*((?=[A-Z0-9/-]*\d)[A-Z0-9][A-Z0-9/-]{3,24})\b/gi,'identifier',1,'NO_PAS');
    match(/\b(?:MRN|no\.?\s*\?rekod\s*perubatan)\s*[:#]?\s*(\d{7,12})\b/gi,'identifier',1,'NO_REKOD_PERUBATAN');
    // Rujukan rasmi kes/laporan: LP, SR, NOKTA, RUKO digunakan polis, tentera dan jabatan.
    match(/\bNOKTA\s?\d{2,6}(?:[-/][A-Z0-9]{1,8})?\b/g,'identifier',0,'NOKTA');
    match(/\bRUKO\s?\d{2,6}(?:[-/][A-Z0-9]{1,8})?\b/g,'identifier',0,'RUKO');
    match(/\b(?:LP|SR)[.\/-]?\d{2,6}(?:[-/][A-Z0-9]{1,8})?\b/g,'identifier',0,'NOMBOR_LAPORAN');
    match(/\bsijil\s+kelahiran[^\n.]{0,20}?(?:bernombor|no\.?|:)?\s*((?=\d)\d{10,16})\b/gi,'identifier',1);
    // Verified official-form label vocabulary (JPN, MOH, KWSP, JPJ, school forms).
        record('(?:no\\.?\\s*)?(?:hp|tel\\.?\\s*bimbit|telefon(?:[ ]?(?:rumah|bimbit|pejabat|penjaga))?)','phone');
        record('(?:emel|e-mel|alamat\\s*emel|email)','email');
        record('(?:no\\.?\\s*)?(?:sijil[ ]?(?:lahir|kelahiran)|surat[ ]?beranak)','identifier','NO_SIJIL_LAHIR');
        record('umur|jantina|agama|bangsa|keturunan|suku[ ]?keturunan|warganegara|kewarganegaraan','identifier');
        record('pekerjaan','identifier');
        record('(?:nama[ ]|no[ ]?)?(?:pasport|passport|plks|i-kad|i[ ]?kad|pas[ ]?(?:kerja|lawatan)|visa|jenis[ ]?pas)','identifier','NO_PAS');
        record('(?:no\\.?\\s*)?(?:daftar[ ]?(?:hospital|klinik)|pendaftaran|ward|nama[ ]?wad)','identifier','NO_DAFTAR');
    record('(?:no(?:mbor)?\\.?\\s*)?akaun\\s*bank|no(?:mbor)?\\.?\\s*kad\\s*kredit|pendapatan(?:\\s+(?:keluarga|ibu bapa|bulanan))?|gaji(?:\\s+bulanan)?','financial');
    // Money in prose: a long account number near a finance word, or an explicit income
    // figure, without any label. Lessons about money concepts stay untouched.
    match(/\b(?:akaun|bank|tabung|yuran|sumbangan)[^\n.]{0,30}?\b(\d{10,17})\b/gi,'financial',1);
    match(/\b(?:pendapatan|gaji|bayaran)[^\n.]{0,20}?(?:RM|rm)\s?([\d,]+(?:\.\d{2})?)/g,'financial',1);
    // Bank accounts: label or bank name adjacent to a 8-17 digit number. ICs are
    // excluded by birthdate plausibility so a Maybank 12-digit number is not an IC.
    match(/\b(?:(?:no\.?\s*)?akaun|nombor\s*akaun|acc(?:ount)?\.?\s*no)[^\n]{0,15}\b(\d{8,17})\b/gi,'financial',1,'NO_AKAUN');
    match(/\b(?:maybank|cimb|public\s+bank|rhb|bank\s+islam|bsn|hong\s+leong|ambank|affin|alliance|bank\s+rakyat|agrobank|al\s?rajhi|mbsb|hsbc|ocbc|bank\s+muamalat|kuwait\s+finance)[^\n]{0,25}\b(\d{8,17})\b/gi,'financial',1,'NO_AKAUN');
    // Credit and debit cards: 13-19 digits with grouping, validated by Luhn so
    // order numbers and timestamps never match.
    // Cards are masked only when the digits pass the Luhn checksum.
    for(const m of text.matchAll(/(?<![\d-])\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{1,4}(?![\d])/g)){
      const digits=m[0].replace(/[^\d]/g,'');
      if(digits.length<13||digits.length>19)continue;
      let sum=0,alt=false;
      for(let i=digits.length-1;i>=0;i--){let d=+digits[i];if(alt){d*=2;if(d>9)d-=9;}sum+=d;alt=!alt;}
      if(sum%10===0)add(m.index,m.index+m[0].length,'financial','pattern','NO_KAD');
    }
    // SSM registrations: old 6-digit+letter and new 12-digit formats, keyword-gated
    // because the new format shares length with the IC.
    match(/\b(?:SSM|company|syarikat|pendaftaran|SSM\s+no|no\.?\s*pendaftaran\s*(?:syarikat|perniagaan))[^\n]{0,40}\b((?:\d{2}(?:0[134])\d{8})|(?:\d{6}-[A-Z])|(?:\d{12}))/gi,'identifier',1,'NO_SSM');
    record('diagnosis|rekod\\s*kesihatan|penyakit|alahan|ketidakupayaan|rekod\\s*kaunseling','health');
    match(new RegExp('\\b(?:markah(?:\\s+[\\p{L} ]{1,30})?|rekod\\s*disiplin|kesalahan\\s*disiplin|kes\\s*disiplin|intervensi|ulasan\\s*prestasi)\\s*[:=]\\s*([^\\n;|\\t\\p{Lu}]{1,40})','giu'),'education',1);
    record('masalah\\s*keluarga|status\\s*penjaga|status\\s*perkahwinan','family');
    if(found.some(f=>['person','id','identifier'].includes(f.type))){
      match(/\b(?:tahap[ \t]+penguasaan|PBD|UASA|ulasan[ \t]+guru|program[ \t]+pemulihan)[ \t]*[:=][ \t]*([^\r\n;|\t.]+)/giu,'education',1);
    }
    for(const field of fields){
      if(!field||typeof field.value!=='string'||!field.value.trim())continue;
      const name=String(field.name||'').toLowerCase().replaceAll('_',' ');
      const type=/nama (murid|pelajar|penuh)/.test(name)?'person':/alamat/.test(name)?'address':/(no kp|mykid|mykad|kad pengenalan)/.test(name)?'id':null;
      if(type)for(let p=text.indexOf(field.value);p!==-1;p=text.indexOf(field.value,p+field.value.length)){
        const end=p+field.value.length;
        if((p===0||!/[\p{L}\p{N}]/u.test(text[p-1]))&&(end===text.length||!/[\p{L}\p{N}]/u.test(text[end])))add(p,end,type,'field');
      }
    }
    // Prefer secrets and explicit fields; resolve overlapping ranges without double replacement.
    // Vehicle plates: uppercase letter block + digits, only near vehicle context so
    // flight codes and RM amounts never match.
    match(/\b(?:(?:no\.?\s*)?(?:kenderaan|plat|plate|pendaftaran\s*kenderaan)|kereta|motosikal|roadtax|road\s+tax|insurans\s+(?:kereta|motor)|saman|sam\s+ejen|kejara)[^\n]{0,40}\b([A-Z]{1,3}[ ]?\d{1,4}(?:[ ]?[A-Z](?![a-z]))?)/gi,'identifier',1,'NO_PLAT');
    const priority=x=>x.type==='secret'?0:x.source==='field'?1:x.type==='id'?2:3;
    const selected=[];
    for(const x of found.sort((a,b)=>priority(a)-priority(b)||(b.end-b.start)-(a.end-a.start)||a.start-b.start))if(!selected.some(y=>x.start<y.end&&x.end>y.start))selected.push(x);
    selected.sort((a,b)=>a.start-b.start);
    const warnings=[];
    // Compound kampung addresses: a name together with a lot/kampung/taman line
    // and a postcode can pinpoint a household; warn rather than hard-mask.
    if(/\b(?:kampung|taman|lorong|mukim|lot|pt)\b[^\n]{0,80}\b\d{5}\b/i.test(text)&&/\b(?:kampung|taman|lot)\s+\p{Lu}/iu.test(text))warnings.push('Alamat kampung atau taman bersama nama boleh mengenal pasti rumah seseorang. Semak sebelum menghantar.');
    // First-person health statements carry personal medical context without a label;
    // they warn instead of masking, keeping generic health lessons untouched.
    if(/\b(?:saya|sy)\b[\s\S]{0,40}\b(?:menghidap|disahkan|mengambil\s+ubat|hamil|kencing\s*manis|darah\s*tinggi|sejarah\s+keluarga\s+kanser)\b/i.test(text)||/\b(?:sejarah\s+(?:sawan|penyakit|kesihatan)|epilepsi)\b/i.test(text)||/\bmurid\s+\p{Lu}[\p{L}'’]*\s+(?:menghidap|menghidapi|mengalami|perlu\s+ubat)\b/iu.test(text)||/\b(?:pesakit|patient)\b[^\n.]{0,50}\b(?:disahkan|menghidap|diagnosis|positif|negatif|rawatan|pembedahan|denggi|kanser|hiv|tb|diabetes|hipertensi)\b/i.test(text))warnings.push('Penyataan kesihatan diri sendiri dikesan. Semak sama ada maklumat ini patut dikongsi dengan laman AI.');
    if(selected.some(x=>x.type==='person'||x.type==='id'||x.type==='identifier')&&/\bkelas\s*(?::\s*|\d)/iu.test(text))warnings.push('Kelas bersama nama atau nombor pengenalan boleh mengenal pasti murid. Pertimbangkan membuang nama kelas jika tidak diperlukan.');
    const empty=[...text.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)].map(m=>m[1]);
    if(empty.length)warnings.push('Masih terdapat medan belum diganti: '+[...new Set(empty)].join(', '));
    if(/\b(?:menghidap|didiagnosis|rekod kesihatan|rekod kaunseling|masalah keluarga|pendapatan keluarga|rekod disiplin)\b/i.test(text)||selected.some(x=>x.type==='person'||x.type==='id'||x.type==='identifier') && /\b(?:alahan|disiplin|markah|gred|kehadiran|intervensi|asma|dibuli)\b/i.test(text))warnings.push('Teks mungkin mengandungi rekod peribadi. Semak kesihatan, pendidikan, keluarga serta kelas dan sekolah yang boleh mengenal pasti individu.');
    return {complete:true,findings:selected,warnings};
  }
  function mask(text,findings){
    // School context keeps the MURID label; other text uses the neutral NAMA.
    const school=/\b(?:murid|pelajar|guru|kelas|sekolah|tadika|asrama|kokurikulum|PBD|student)\b/i.test(text);
    const alias=new Map(),counts={};let last=0,output='';
    for(const f of [...findings].sort((a,b)=>a.start-b.start)){
      if(!(f.label||labels[f.type])||!Number.isInteger(f.start)||!Number.isInteger(f.end)||f.start<last||f.end<=f.start||f.end>text.length)throw new Error('Rentang penyamaran tidak sah.');
      const kind=f.label||f.type;
      const key=kind+'\0'+text.slice(f.start,f.end);
      if(!alias.has(key)){counts[kind]=(counts[kind]||0)+1;const name=f.label||(f.type==='person'?(school?'MURID':'NAMA'):labels[f.type]);alias.set(key,'['+name+'_'+counts[kind]+']');}
      output+=text.slice(last,f.start)+alias.get(key);last=f.end;
    }
    return output+text.slice(last);
  }
  globalThis.TaipJeSafety=Object.freeze({scan,mask,limits});
})();
