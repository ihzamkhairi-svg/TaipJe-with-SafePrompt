export const REVIEW_KEY='taipjeReview';
export const DAY=86400000;
export function eligible(state,now=Date.now()) {return !state.stopped&&state.uses>=10&&now-state.firstSeen>=7*DAY&&now>=state.snoozeUntil;}
export function createReviewStore(storage,clock=Date.now){
 let queue=Promise.resolve();
 return action=>{
  const work=queue.then(async()=>{
   const now=clock();const stored=(await storage.get(REVIEW_KEY))[REVIEW_KEY];
   const state=stored??{firstSeen:now,uses:0,snoozeUntil:0,stopped:false};
   if(!Number.isFinite(state.firstSeen)||!Number.isSafeInteger(state.uses)||state.uses<0||!Number.isFinite(state.snoozeUntil)||typeof state.stopped!=='boolean')throw new Error('Review preferences unavailable');
   if(action==='used')state.uses=Math.min(state.uses+1,1000000);
   else if(action==='later')state.snoozeUntil=now+30*DAY;
   else if(action==='stop'||action==='opened')state.stopped=true;
   else if(action!=='status')throw new Error('Unknown review action');
   if(stored===undefined||action!=='status')await storage.set({[REVIEW_KEY]:state});
   return {eligible:eligible(state,now)};
  });queue=work.catch(()=>{});return work;
 };
}
