/* TaipJe: isolated content script. No network requests or automatic sending. */
(() => {
  'use strict';
  if (!globalThis.chrome?.runtime?.id) return;
  let host, shadow, panel, list, note, modal, active=null, selected=0, matches=[], sequence=0, mode='closed', dismissed=null, loading=false;
  let safePromptEnabled=true, safeToggle, pendingPaste=null;
  function syncSafeToggle(){if(safeToggle)safeToggle.checked=safePromptEnabled;}
  let settingEpoch=0;
  async function loadSafeSetting(){const epoch=settingEpoch;try{const data=await chrome.runtime.sendMessage({type:'safe-setting',action:'get'});if(data?.ok&&epoch===settingEpoch){safePromptEnabled=data.enabled;syncSafeToggle();}}catch{}}
  loadSafeSetting();
  chrome.runtime.onMessage.addListener((message,sender)=>{if(sender.id===chrome.runtime.id&&message?.type==='safe-setting-updated'&&typeof message.enabled==='boolean'){settingEpoch++;safePromptEnabled=message.enabled;syncSafeToggle();}});
  const editableSelector='textarea,[contenteditable="true"],[contenteditable="plaintext-only"]';
  // Closed shadow inputs are retargeted to our DIV outside the shadow root.
  // Host-page typing shortcuts may therefore focus their composer and steal text.
  // Stop only our form's keyboard events before document-level host handlers;
  // preserve browser defaults for typing, Tab, paste and implicit form submit.
  for(const type of ['keydown','keypress','keyup','focus','focusin']) window.addEventListener(type,event=>{
    if((mode!=='form' && mode!=='fallback') || !host || !event.composedPath().includes(host))return;
    event.stopImmediatePropagation();
    if(type==='keydown' && event.key==='Escape' && !event.isComposing){event.preventDefault();close(true);}
  },true);
  function editable(node) {
    if (!(node instanceof Element)) return null;
    let element=node.closest(editableSelector);
    if (!element || element.disabled || element.readOnly || element.getAttribute('aria-disabled')==='true') return null;
    while (element.parentElement?.closest('[contenteditable="true"],[contenteditable="plaintext-only"]')) element=element.parentElement.closest('[contenteditable="true"],[contenteditable="plaintext-only"]');
    return element;
  }
  function inspect(element) {
    if (!element?.isConnected) return null;
    if(element instanceof HTMLTextAreaElement) {
      if(element.selectionStart!==element.selectionEnd)return null;
      const end=element.selectionStart, prefix=element.value.slice(0,end), match=prefix.match(/(?:^|\s)(\/[a-zA-Z0-9_-]{0,30})$/);
      return match?{element,token:match[1],query:match[1].toLowerCase(),start:end-match[1].length,end,original:element.value}:null;
    }
    const selection=window.getSelection();
    if(!selection?.rangeCount || !selection.isCollapsed || !element.contains(selection.anchorNode))return null;
    const cursor=selection.getRangeAt(0), before=document.createRange();before.selectNodeContents(element);before.setEnd(cursor.endContainer,cursor.endOffset);
    const match=before.toString().match(/(?:^|\s)(\/[a-zA-Z0-9_-]{0,30})$/);
    if(!match)return null;
    // Locate exactly the token's text nodes. No whole-editor rewrite.
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT), nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    let endNode=cursor.endContainer,endOffset=cursor.endOffset;
    if(endNode.nodeType!==Node.TEXT_NODE){
      const last=nodes.filter(n=>{const probe=document.createRange();probe.selectNodeContents(n);return probe.compareBoundaryPoints(Range.END_TO_END,cursor)<=0;}).at(-1);
      if(!last)return null;endNode=last;endOffset=last.textContent.length;
    }
    let index=nodes.indexOf(endNode), left=match[1].length, offset=endOffset;
    if(index<0)return null;
    while(left>offset && index>0){left-=offset;index--;offset=nodes[index].textContent.length;}
    if(left>offset)return null;
    const range=document.createRange();range.setStart(nodes[index],offset-left);range.setEnd(endNode,endOffset);
    if(range.toString()!==match[1])return null;
    return {element,token:match[1],query:match[1].toLowerCase(),range,original:element.innerText,plainText:element.textContent,textStart:before.toString().length-match[1].length};
  }
  function buildUI() {
    if(host)return;
    host=document.createElement('div');host.setAttribute('data-taipje-ui','');
    Object.assign(host.style,{all:'initial',position:'fixed',zIndex:'2147483647',display:'none',width:'min(380px, calc(100vw - 24px))'});
    shadow=host.attachShadow({mode:'closed'});
    const style=document.createElement('style');style.textContent=`:host{color-scheme:light}.identity-brand{align-items:center;gap:8px}.brand-word{display:inline-flex;flex-direction:column;line-height:1.08}.brand-tagline{font-size:10px;line-height:1.3;font-weight:400;color:#52655e;margin-top:3px}.prompt-form .brand-tagline{font-size:12px}.header-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.safe-toggle{display:flex;align-items:center;gap:6px;position:relative;margin:0;font-size:12px;min-height:38px;cursor:pointer}.safe-toggle input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}.switch-track{width:36px;height:22px;border-radius:20px;background:#68756e;border:1px solid #52655e;pointer-events:none}.switch-track:before{content:"";display:block;width:16px;height:16px;margin:2px;border-radius:50%;background:white}.safe-toggle input:checked+span{background:#173c35}.safe-toggle input:checked+span:before{transform:translateX(14px)}.safe-toggle input:focus-visible+span{outline:3px solid #b84b26;outline-offset:2px}.safe-toggle input:disabled+span{opacity:.5}header{flex-wrap:wrap}*{box-sizing:border-box}dialog:modal{overscroll-behavior:contain}dialog::backdrop{overscroll-behavior:contain}.panel{background:#fffef8;color:#173c35;border:1px solid #99af9e;border-radius:12px;box-shadow:0 8px 28px #122f342c;font:14px/1.5 'Segoe UI',Arial,sans-serif;max-height:min(500px,80vh);overflow:auto;overscroll-behavior:contain;padding:12px;scrollbar-width:thin}header{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:7px}strong{font-size:15px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.brand-version{font-size:11px;font-weight:400;color:#52655e;white-space:nowrap}button,input,textarea{font:inherit}button{cursor:pointer;border:1px solid #afbead;border-radius:6px;background:#fff;color:#173c35;min-height:38px;padding:7px 10px}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #b84b26;outline-offset:2px}.option{display:flex;justify-content:space-between;gap:12px;align-items:center;width:100%;text-align:left;border:0;margin-top:3px;background:transparent}.option[aria-selected=true]{background:#dfead8}.option code{font:13px Consolas,monospace;white-space:nowrap}.edit-link{font-size:12px;min-height:34px;padding:4px 10px;margin:0 0 8px;background:#fff}.edit-link:focus-visible{outline:3px solid #b84b26;outline-offset:2px}.option-category{font-size:11px;color:#52655e;background:#e5eddf;border-radius:4px;padding:2px 6px;white-space:nowrap;flex-shrink:0}small,p{font-size:12px;color:#52655e}p{margin:8px 0 0}.coffee-support{display:inline-flex;align-items:center;min-height:44px;margin-left:0;max-width:100%;white-space:normal;color:#52655e;text-underline-offset:3px}.coffee-support:focus-visible{outline:3px solid #b84b26;outline-offset:3px}.error{color:#922f17}label{display:block;font-weight:600;margin:12px 0 6px}input,textarea{display:block;width:100%;border:1px solid #a7bca9;border-radius:5px;background:white;color:#173c35;padding:8px;min-height:40px}textarea{resize:vertical;line-height:1.5}.primary{background:#173c35;color:#fff;border-color:#173c35;margin-top:14px}.actions{display:flex;gap:8px;flex-wrap:wrap}h3{margin:8px 0;font-size:16px}.prompt-form{padding:24px;font-size:16px}.prompt-form header strong{font-size:26px}.prompt-form .brand-version{font-size:12px}.prompt-form h3{font-size:20px}.prompt-form button{min-height:44px}.form-progress{font-size:13px;border-bottom:1px solid #ccd5c8;padding-bottom:12px}.form-actions{display:flex;justify-content:flex-end;gap:10px;position:sticky;bottom:-24px;background:#fffef8;padding:16px 0;margin-top:12px}.form-actions .primary{margin:0}.prompt-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.prompt-heading h3{flex:1;min-width:220px}.preview-toggle{font-size:13px}.prompt-preview pre{font:15px/1.65 'Segoe UI',Arial,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere;max-height:55vh;overflow:auto;background:#f5f6ef;padding:16px;border:1px solid #ccd5c8;border-radius:8px}.form-summary{max-height:40vh;overflow:auto}.form-summary p{font-size:15px;white-space:pre-wrap;overflow-wrap:anywhere}[hidden]{display:none!important}@media(max-width:520px){.prompt-form{padding:16px}.prompt-form header strong{font-size:24px}}`;
    panel=document.createElement('div');panel.className='panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','TaipJe: pilih prompt');
    const header=document.createElement('header'),brand=document.createElement('strong');brand.className='identity-brand';const slash=document.createElement('span');slash.textContent='/';const word=document.createElement('span');word.className='brand-word';word.textContent='TaipJe';const tagline=document.createElement('span');tagline.className='brand-tagline';tagline.textContent='with SafePrompt';word.append(tagline);brand.append(slash,word);const version=document.createElement('span');version.className='brand-version';version.textContent='Versi 0.7.0';brand.append(version);
    const closeButton=document.createElement('button');closeButton.textContent='Tutup';closeButton.type='button';closeButton.addEventListener('click',()=>close(true));const tools=document.createElement('div');tools.className='header-tools';const toggleLabel=document.createElement('label');toggleLabel.className='safe-toggle';const toggleText=document.createElement('span');toggleText.textContent='SafePrompt';safeToggle=document.createElement('input');safeToggle.type='checkbox';safeToggle.setAttribute('role','switch');safeToggle.setAttribute('aria-label','SafePrompt: semak teks copy-paste');safeToggle.checked=safePromptEnabled;const track=document.createElement('span');track.className='switch-track';track.setAttribute('aria-hidden','true');toggleLabel.append(toggleText,safeToggle,track);safeToggle.addEventListener('change',async()=>{const enabled=safeToggle.checked;safeToggle.disabled=true;try{const response=await chrome.runtime.sendMessage({type:'safe-setting',action:'set',enabled});if(!response?.ok)throw new Error('Setting failed');settingEpoch++;safePromptEnabled=response.enabled;if(!enabled&&active?.paste&&pendingPaste!==null){globalThis.TaipJeCancelSafety?.();sequence++;insert(pendingPaste);}else hint(enabled?'SafePrompt aktif untuk copy-paste.':'SafePrompt dimatikan. Paste tidak disemak.');}catch{syncSafeToggle();hint('Tetapan tidak dapat disimpan. Cuba lagi.',true);}finally{safeToggle.disabled=false;}});tools.append(toggleLabel,closeButton);header.append(brand,tools);
    list=document.createElement('div');note=document.createElement('p');note.setAttribute('role','status');note.setAttribute('aria-live','polite');note.setAttribute('aria-atomic','true');panel.append(header,list,note);shadow.append(style,panel);document.documentElement.append(host);
    shadow.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close(true);}});
  }
  function lockFormFocus(){
    if(!modal){
      modal=document.createElement('dialog');modal.setAttribute('aria-label','Borang TaipJe');
      Object.assign(modal.style,{position:'fixed',inset:'0',margin:'0',padding:'0',border:'0',width:'100vw',height:'100vh',maxWidth:'none',maxHeight:'none',background:'transparent',color:'inherit',overflow:'visible'});
      modal.addEventListener('cancel',event=>{event.preventDefault();close(true);});
      modal.addEventListener('click',event=>{if(event.target===modal)close(true);});
      document.documentElement.append(modal);
    }
    modal.append(host);
    if(!modal.open)modal.showModal();
  }
  function unlockFormFocus(){
    if(modal?.open){modal.close();document.documentElement.append(host);}
  }
  function position() {
    if(!active)return;
    const centered=mode==='form'||mode==='fallback';
    const comparison=!!list?.querySelector('.safety-comparison');
    panel.classList.toggle('prompt-form',!!list?.querySelector('.prompt-fields,.prompt-preview'));
    const expanded=comparison&&!panel.classList.contains('comparison');
    panel.classList.toggle('comparison',comparison);
    // Menu mode sits beside the composer; its vertical budget is the viewport itself.
    panel.style.maxHeight=centered?'calc(100dvh - 24px)':'';
    const rect=active.element.isConnected?active.element.getBoundingClientRect():{left:innerWidth/2-190,top:24,bottom:24}, width=Math.min(comparison?820:list?.querySelector('.prompt-wizard')?680:list?.querySelector('.prompt-simple,.prompt-preview')?560:380,innerWidth-24);
    host.style.width=width+'px';host.style.left=(centered?(innerWidth-width)/2:Math.max(12,Math.min(rect.left,innerWidth-width-12)))+'px';
    host.style.top='12px';host.style.display='block';
    const height=host.getBoundingClientRect().height;
    // Menu mode docks at the top-right corner of the viewport: free space on every
    // supported site, clear of the composer band where the platform's own slash popup
    // lives, and never over the typing area. Forms and fallback panels stay centered.
    if(mode==='menu'&&!centered){
      host.style.left=(innerWidth-width-12)+'px';
      host.style.top='12px';
      return;
    }
    const top=centered?(innerHeight-height)/2:Math.min(rect.bottom+8,Math.max(12,rect.top-height-8));
    host.style.top=Math.max(12,top)+'px';
    if(expanded)panel.scrollTop=0;
  }
  function close(returnFocus=false){globalThis.TaipJeCancelSafety?.();sequence++;mode='closed';if(host)host.style.display='none';if(list)list.replaceChildren();if(note)note.textContent='';const previous=active;active=null;pendingPaste=null;if(returnFocus && previous) dismissed=previous.element;unlockFormFocus();if(returnFocus && previous?.element.isConnected){dismissed=previous.element;previous.element.focus();}}
  function hint(text,error=false){note.textContent=text;note.className=error?'error':'';if(text==='Nilai medan tidak disimpan. Escape untuk batal.'){const coffee=document.createElement('a');coffee.className='coffee-support';coffee.href='https://buymeacoffee.com/cikguik';coffee.target='_blank';coffee.rel='noopener noreferrer';coffee.textContent='Extension ini bermanfaat? Belanja CikguIK Kopi.';coffee.setAttribute('aria-label','Extension ini bermanfaat? Belanja CikguIK Kopi. Sokongan sukarela (tab baharu)');note.append(document.createTextNode(' '),coffee);}}
  function renderList() {
    list.replaceChildren();list.setAttribute('role','listbox');list.setAttribute('aria-label','Prompt TaipJe');
    if(!matches.length){hint('Tiada padanan. Urus prompt melalui ikon TaipJe. Tekan Escape untuk tutup.');return;}
    matches.forEach((prompt,index)=>{const item=document.createElement('button');item.type='button';item.className='option';item.setAttribute('role','option');item.setAttribute('aria-selected',String(index===selected));const name=document.createElement('span');name.textContent=prompt.title;const shortcut=document.createElement('code');shortcut.textContent=prompt.shortcut;const tag=document.createElement('span');tag.className='option-category';tag.textContent=prompt.category || 'Umum';item.append(name,shortcut,tag);item.addEventListener('mousedown',event=>event.preventDefault());item.addEventListener('click',()=>choose(prompt));item.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();choose(prompt);}});list.append(item);});
    hint(matches.length+' prompt · '+(matches[selected]?matches[selected].title+' '+matches[selected].shortcut+' · ':'')+'↑ ↓ pilih · Enter / Tab guna · Escape tutup');
    list.children[selected]?.scrollIntoView({block:'nearest'});
  }
  async function update(element,attempt=0) {
    if(mode==='form'||mode==='fallback')return;
    const snapshot=inspect(element);
    if(!snapshot){
      // Editors such as ILMUchat settle their DOM and caret asynchronously after
      // the first keystroke, so the token is not visible in the same tick. Retry
      // on the next frames before concluding there is no slash token.
      if(attempt<4 && element.isConnected){const retry=()=>{if(mode==='menu'||mode==='inserting'||mode==='form'||mode==='fallback')return;if(element!==dismissed)update(element,attempt+1);};requestAnimationFrame(retry);setTimeout(retry,120*attempt+120);}
      else close();
      return;
    }
    buildUI();active=snapshot;mode='menu';matches=[];loading=true;list.replaceChildren();list.removeAttribute('role');hint('Memuatkan prompt…');position();const ticket=++sequence;
    try{const response=await chrome.runtime.sendMessage({type:'active'});if(ticket!==sequence)return;if(!response?.ok)throw new Error(response?.error||'TaipJe tidak tersedia.');matches=response.prompts.filter(p=>p.shortcut.startsWith(snapshot.query)).sort((a,b)=>((b.uses||0)-(a.uses||0))||((b.lastUsed||0)-(a.lastUsed||0))||a.shortcut.localeCompare(b.shortcut));selected=0;loading=false;renderList();position();}
    catch{if(ticket!==sequence)return;matches=[];loading=false;hint('Koleksi tidak dapat dimuatkan. Muat semula tab atau buka ikon TaipJe untuk salin prompt.',true);}
  }
  function names(body){return [...new Set(Array.from(body.matchAll(/\{\{\s*([\p{L}\p{N}_ -]{1,50})\s*\}\}/gu),m=>m[1].trim()))];}
  function choose(prompt){
    if(!active?.element.isConnected)return close();
    sequence++;const fields=names(prompt.body);if(!fields.length)return insert(prompt.body);
    mode='form';list.replaceChildren();list.removeAttribute('role');const heading=document.createElement('h3');heading.textContent=prompt.title;const editLink=document.createElement('button');editLink.type='button';editLink.className='edit-link';editLink.textContent='Edit prompt ini (tab baharu)';editLink.addEventListener('click',()=>{try{chrome.runtime.sendMessage({type:'open-manager',prompt:prompt.id});}catch{}});const form=document.createElement('form');const inputs=new Map();
    form.noValidate=true;
    const submit=document.createElement('button');submit.type='submit';submit.className='primary';submit.textContent='Masukkan prompt';
    const flow=TaipJeForm.mount(form,fields,{submit,onLayout:()=>{if(form.isConnected)position();}});
    for(const [name,input] of flow.inputs)inputs.set(name,input);
    form.className=flow.wizard?'prompt-fields prompt-wizard':'prompt-fields prompt-simple';
    form.addEventListener('submit',event=>{event.preventDefault();if(!flow.validate())return;const values={};for(const [name,input] of inputs)values[name]=input.value.trim();const text=prompt.body.replace(/\{\{\s*([\p{L}\p{N}_ -]{1,50})\s*\}\}/gu,(_,name)=>values[name.trim()]);
    try{chrome.runtime.sendMessage({type:'last-values',action:'set',values}).catch(()=>{});chrome.runtime.sendMessage({type:'mark-used',id:prompt.id}).catch(()=>{});}catch{}
    insert(text);});
    form.addEventListener('invalid',event=>{event.target.setAttribute('aria-invalid','true');event.target.setCustomValidity(event.target.dataset.fieldName.replaceAll('_',' ')+' belum dilengkapkan.');const missing=[...inputs].filter(([name,input])=>!input.value.trim()&&!input.closest('section')?.hidden).map(([name])=>name.replaceAll('_',' '));hint('Maklumat belum dilengkapkan: '+missing.join(', ')+'.',true);},true);
    form.addEventListener('input',event=>{event.target.setCustomValidity?.('');event.target.removeAttribute('aria-invalid');});
    list.append(heading,editLink,form);TaipJeForm.attachPreview(list,heading,prompt.body,inputs,position);hint('Nilai medan tidak disimpan. Escape untuk batal.');lockFormFocus();position();
    const prefill=async()=>{
      const fill=values=>{for(const [name,input] of inputs)if(values&&values[name])input.value=values[name];};
      try{const mine=await chrome.runtime.sendMessage({type:'my-info'});if(mine?.ok)fill(mine.values);}catch{}
      try{const last=await chrome.runtime.sendMessage({type:'last-values'});if(last?.ok)fill(last.values);}catch{}
    };
    prefill();
    inputs.values().next().value.focus();
  }
  function editRaw(text){
    mode='form';list.replaceChildren();const label=document.createElement('label');label.textContent='Edit prompt untuk penggunaan ini';const input=document.createElement('textarea');input.rows=7;input.value=text;label.append(input);const b=document.createElement('button');b.type='button';b.textContent='Semak semula';b.className='primary';b.onclick=()=>reviewText(input.value,[],()=>editRaw(input.value));list.append(label,b);hint('Templat asal tidak berubah.');lockFormFocus();position();input.focus();
  }
  function reviewText(text,fields,back){
    pendingPaste=active?.paste?text:null;
    mode='form';list.replaceChildren();list.removeAttribute('role');hint(active?.paste?'Teks paste sahaja disemak. Format asal ditukar kepada teks biasa. Tutup / Escape untuk batal.':'Semakan lokal sebelum guna.');lockFormFocus();
    // Synchronous review warnings focus their action immediately. Reveal the
    // host first: descendants of display:none cannot receive keyboard focus.
    position();
    const ticket=++sequence;
    // Complete scans with no findings/warnings insert automatically, including paste.
    // Incomplete scans and findings retain the existing review and snapshot guards.
    TaipJeReview(list,text,fields,{accept:insert,back}).then(()=>{if(ticket===sequence&&mode==='form')position();});if(mode==='form')position();
  }
  function fallback(text,message) {
    mode='fallback';list.replaceChildren();list.removeAttribute('role');const label=document.createElement('label');label.textContent='Prompt untuk salinan manual';const output=document.createElement('textarea');output.value=text;output.readOnly=true;output.rows=7;label.append(output);const copy=document.createElement('button');copy.className='primary';copy.textContent='Salin prompt';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);hint(active?.paste?'Prompt disalin. Tutup panel dan masukkan secara manual; semak supaya tiada pendua.':'Prompt disalin. Gantikan /shortcut secara manual sebelum menghantar.');}catch{output.focus();output.select();hint('Teks dipilih. Tekan Ctrl+C atau gunakan menu Salin.');}});list.append(label,copy);hint(message,true);lockFormFocus();position();
  }
  function insert(text) {
    const snapshot=active, element=snapshot?.element;
    if(!element?.isConnected)return fallback(text,'Editor telah berubah. Salin prompt melalui ikon TaipJe.');
    const textarea=element instanceof HTMLTextAreaElement;
    // While completing the form, the page may replace or update the editor.
    if((textarea?element.value:element.innerText)!==snapshot.original)return fallback(text,'Draf asal telah berubah. Semak draf dan salin prompt secara manual.');
    try {
      mode='inserting';unlockFormFocus();element.focus();
      if(textarea){
        if(element.value.slice(snapshot.start,snapshot.end)!==snapshot.token)throw new Error('Token changed');
        element.setSelectionRange(snapshot.start,snapshot.end);
        const expected=element.value.slice(0,snapshot.start)+text+element.value.slice(snapshot.end);
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(element,expected);
        element.setSelectionRange(snapshot.start+text.length,snapshot.start+text.length);
        element.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:text}));
        if(element.value!==expected)throw new Error('Editor rejected input');
      } else {
        // Editors may rebuild their text nodes on blur/focus. Reconstruct only
        // when the entire text is unchanged, using the original token offset.
        if(element.textContent!==snapshot.plainText)throw new Error('Text changed');
        const range=document.createRange(),walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
        let offset=0,startSet=false,endSet=false;
        const end=snapshot.textStart+snapshot.token.length;
        while(walker.nextNode()){
          const node=walker.currentNode,length=node.textContent.length;
          if(!startSet && snapshot.textStart>=offset && snapshot.textStart<=offset+length){range.setStart(node,snapshot.textStart-offset);startSet=true;}
          if(startSet && end>=offset && end<=offset+length){range.setEnd(node,end-offset);endSet=true;break;}
          offset+=length;
        }
        if(!startSet && snapshot.paste && !snapshot.plainText && !snapshot.token){range.selectNodeContents(element);range.collapse(true);endSet=true;}
        if(!endSet || range.toString()!==snapshot.token)throw new Error('Range changed');
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        const expected=snapshot.plainText.slice(0,snapshot.textStart)+text+snapshot.plainText.slice(end);
        // Rich editors can insert successfully while reporting false. Paragraph
        // boundaries also omit newlines from textContent. Verify the complete
        // result, including the unchanged prefix/suffix; never retry insertion.
        document.execCommand('insertText',false,text);
        const plain=value=>value.replace(/\r\n?|\n/g,'');
        if(!element.isConnected || plain(element.textContent)!==plain(expected))throw new Error('Editor rejected input');
      }
      try{chrome.runtime.sendMessage({type:'review',action:'used'}).catch(()=>{});}catch{}
      close();
    } catch {active=snapshot;fallback(text,'Pemasukan automatik tidak dapat disahkan. Semak ruang mesej untuk mengelakkan pendua; salin hanya jika diperlukan.');}
  }
  function pasteSnapshot(element){
    if(element instanceof HTMLTextAreaElement){const start=element.selectionStart,end=element.selectionEnd;return {element,start,end,token:element.value.slice(start,end),original:element.value,paste:true};}
    const selection=window.getSelection();
    if(!selection?.rangeCount)return null;
    const range=selection.getRangeAt(0);
    if(!element.contains(range.startContainer)||!element.contains(range.endContainer))return null;
    const prefix=document.createRange();prefix.selectNodeContents(element);prefix.setEnd(range.startContainer,range.startOffset);
    return {element,token:range.toString(),textStart:prefix.toString().length,plainText:element.textContent,original:element.innerText,paste:true};
  }
  // Synchronous interception before normal page paste/default insertion. This is
  // a user aid, not a privacy boundary against hostile page scripts/other extensions.
  window.addEventListener('paste',event=>{
    if(host&&event.composedPath().includes(host)){event.stopImmediatePropagation();return;}
    if(!safePromptEnabled)return; // Keep the platform's native paste, including formatting/files.
    const element=editable(event.target);if(!element||!event.clipboardData)return;
    const text=event.clipboardData.getData('text/plain');
    // Spreadsheet clipboards can also contain an image. Review and insert only text.
    if(!text)return; // Images/files without text are outside this feature.
    event.preventDefault();event.stopImmediatePropagation();
    const snapshot=pasteSnapshot(element);buildUI();
    globalThis.TaipJeCancelSafety?.();sequence++;
    active=snapshot||{element,original:element.innerText||element.value||'',paste:true,unsupported:true};
    if(!snapshot){
      mode='form';list.replaceChildren();list.removeAttribute('role');
      const message=document.createElement('p');message.textContent='Kedudukan kursor tidak dapat dikenal pasti. Tutup panel, klik ruang mesej dan paste semula. Tiada teks dimasukkan.';
      list.append(message);hint('Clipboard asal tidak diubah.');lockFormFocus();position();return;
    }
    reviewText(text,[],()=>editRaw(text));
  },true);
  document.addEventListener('input',event=>{if(mode==='inserting'||mode==='form'||mode==='fallback')return;const element=editable(event.target);dismissed=null;if(element)update(element);},true);
  // Some editors settle text or caret without a document input event on the node we
  // listen to; keyup and selectionchange give extra chances to catch the settled state.
  document.addEventListener('keyup',event=>{if(mode==='inserting'||mode==='form'||mode==='fallback')return;const element=editable(event.target);if(element&&element!==dismissed)update(element);},true);
  document.addEventListener('selectionchange',()=>{if(mode!=='closed'&&active){const element=editable(document.activeElement);if(element&&element===active.element)update(element);}});
  document.addEventListener('focusin',event=>{if(host && event.composedPath().includes(host))return;const element=editable(event.target);if(element && element!==dismissed && mode!=='inserting' && mode!=='form' && mode!=='fallback')update(element);},true);
  document.addEventListener('keydown',event=>{
    if(mode!=='menu'||event.isComposing||event.ctrlKey||event.altKey||event.metaKey)return;
    if(editable(event.target)!==active?.element)return;
    if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();dismissed=active.element;close();return;}
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){if(!matches.length)return;event.preventDefault();event.stopImmediatePropagation();selected=(selected+(event.key==='ArrowDown'?1:-1)+matches.length)%matches.length;renderList();return;}
    if((event.key==='Enter'||event.key==='Tab') && loading){event.preventDefault();event.stopImmediatePropagation();return;}
    if((event.key==='Enter'||event.key==='Tab') && matches.length){event.preventDefault();event.stopImmediatePropagation();choose(matches[selected]);return;}
    if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key))close();
  },true);
  document.addEventListener('pointerdown',event=>{if(mode==='closed'||event.composedPath().includes(host))return;if(active?.element.contains(event.target))return;close();},true);
  document.addEventListener('selectionchange',()=>{if(mode==='menu' && active && document.activeElement===active.element){const next=inspect(active.element);if(!next || next.token!==active.token || (next.start!==undefined && next.start!==active.start) || (next.range && active.range && next.range.compareBoundaryPoints(Range.START_TO_START,active.range)!==0))close();}});
  window.addEventListener('resize',()=>{if(mode!=='closed')position();});
  window.addEventListener('scroll',()=>{if(mode!=='closed')position();},true);
})();

