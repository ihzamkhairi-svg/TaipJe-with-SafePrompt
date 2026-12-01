(()=>{
 let generation=0;
 globalThis.TaipJeCancelSafety=()=>{generation++;try{chrome.runtime.sendMessage({type:'safety-cancel'}).catch(()=>{});}catch{/* Reload can invalidate the old tab's runtime synchronously. */}};
 globalThis.TaipJeScanAI=async(text)=>{
  const ticket=++generation;
  try{const result=await chrome.runtime.sendMessage({type:'safety-scan',text});return ticket===generation?result:null;}
  catch{return ticket===generation?{ok:false}:null;}
 };
})();
