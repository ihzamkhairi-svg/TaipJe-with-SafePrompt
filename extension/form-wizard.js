/* Shared, local-only prompt form. Values live only in its DOM until closed. */
(() => {
  const labelFor=name=>name.replaceAll('_',' ');
  function plan(names){
    const fields=[...new Set(names)];
    if(fields.length<=5)return [fields];
    const groups=[];
    for(let i=0;i<fields.length;i+=4)groups.push(fields.slice(i,i+4));
    return groups;
  }
  function mount(container,names,{submit,onChange=()=>{},onLayout=()=>{}}={}){
    const groups=plan(names),wizard=groups.length>1,inputs=new Map();
    container.classList.add('prompt-fields');
    const progress=document.createElement('p');progress.className='form-progress';progress.setAttribute('role','status');
    const pages=groups.map(group=>{
      const page=document.createElement('section');
      for(const name of group){
        const label=document.createElement('label');label.textContent=labelFor(name);
        const input=document.createElement('textarea');input.rows=2;input.required=true;input.maxLength=3000;input.dataset.fieldName=name;
        label.append(input);page.append(label);inputs.set(name,input);
      }
      return page;
    });
    const summary=document.createElement('section');summary.className='form-summary';
    const actions=document.createElement('div');actions.className='form-actions';
    const back=document.createElement('button');back.type='button';back.textContent='Kembali';
    const next=document.createElement('button');next.type='button';next.textContent='Seterusnya';next.className='primary';
    let step=0;
    function validate(group){
      for(const name of group){const input=inputs.get(name);input.setCustomValidity(input.value.trim()?'':labelFor(name)+' belum dilengkapkan.');
        if(!input.checkValidity()){input.setAttribute('aria-invalid','true');input.reportValidity();input.focus();return false;}}
      return true;
    }
    function show(focus=true){
      pages.forEach((page,index)=>{page.hidden=index!==step;});
      summary.hidden=step!==pages.length;
      if(!summary.hidden){
        summary.replaceChildren();
        for(const [name,input] of inputs){const row=document.createElement('p'),title=document.createElement('b');title.textContent=labelFor(name)+': ';row.append(title,document.createTextNode(input.value));summary.append(row);}
      }
      progress.hidden=!wizard;
      progress.textContent=step===pages.length?'Semak isian · Langkah '+(step+1)+' daripada '+(pages.length+1):'Langkah '+(step+1)+' daripada '+(pages.length+1)+' · '+groups[step]?.map(labelFor).join(', ');
      back.hidden=!wizard||step===0;next.hidden=!wizard||step===pages.length;
      submit.hidden=wizard&&step!==pages.length;
      onLayout();
      if(focus)(step===pages.length?submit:inputs.get(groups[step][0]))?.focus();
    }
    next.onclick=()=>{if(validate(groups[step])){step++;show();}};
    back.onclick=()=>{step--;show();};
    container.addEventListener('input',event=>{event.target.setCustomValidity?.('');event.target.removeAttribute('aria-invalid');onChange();});
    actions.append(back,next,submit);container.append(progress,...pages,summary,actions);
    show(false);
    return {inputs,wizard,focus:()=>{(step===pages.length?submit:inputs.get(groups[step]?.[0]))?.focus();},validate:()=>{
      // Enter advances the current step; only the summary can finish a wizard.
      if(wizard&&step<pages.length){next.click();return false;}
      for(let i=0;i<groups.length;i++)if(groups[i].some(name=>!inputs.get(name).value.trim())){step=i;show(false);return validate(groups[i]);}
      return true;
    }};
  }
  function previewText(body,inputs){
    return body.replace(/\{\{\s*([\p{L}\p{N}_ -]{1,50})\s*\}\}/gu,(token,name)=>inputs.get(name.trim())?.value.trim()||token);
  }
  function attachPreview(root,title,body,inputs,onLayout=()=>{}){
    const button=document.createElement('button');button.type='button';button.className='preview-toggle';button.textContent='Lihat prompt penuh';
    let row=title.parentElement;
    if(row===root){row=document.createElement('div');row.className='prompt-heading';title.before(row);row.append(title);}
    title.after(button);
    const view=document.createElement('section');view.className='prompt-preview';view.hidden=true;
    const caption=document.createElement('p');caption.textContent='Pratonton sahaja. Medan belum diisi kekal dalam {{ }}. Tiada teks dihantar kepada AI.';
    const text=document.createElement('pre');text.tabIndex=0;text.setAttribute('aria-label','Prompt penuh');
    const back=document.createElement('button');back.type='button';back.textContent='Kembali ke borang';
    view.append(caption,text,back);root.append(view);
    let saved=[];
    function restore(focus=true){for(const [node,hidden] of saved)node.hidden=hidden;saved=[];view.hidden=true;button.hidden=false;onLayout();if(focus)button.focus();}
    button.onclick=()=>{
      text.textContent=previewText(body,inputs);
      saved=[...root.children].filter(node=>node!==row&&node!==view).map(node=>[node,node.hidden]);
      for(const [node] of saved)node.hidden=true;
      button.hidden=true;view.hidden=false;text.scrollTop=0;onLayout();back.focus();
    };
    back.onclick=()=>restore();
    return ()=>{restore(false);button.remove();view.remove();};
  }
  globalThis.TaipJeForm={plan,mount,previewText,attachPreview};
})();
