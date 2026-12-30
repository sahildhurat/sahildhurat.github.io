"use strict";
const byId = id=>document.getElementById(id);
if(byId('split')){
 const cost=byId('budget'),people=byId('people'),money=new Intl.NumberFormat("en-IN",{maximumFractionDigits:2});
 byId('split').addEventListener('submit',e=>e.preventDefault());
 byId('split').addEventListener('input',()=>{
  byId("each").value=(cost.validity.valid&&people.validity.valid)?'₹'+money.format(cost.valueAsNumber/people.valueAsNumber)+' each':'Check the amounts';
 });
}
if(byId('scenario')){
 const states={
 pending:['Complete','Pending','Where’s my money?', 'The debit went through. The fund hasn’t allotted units yet. This instalment is still in progress.'],
 failed:['Failed','Not started','Did I buy any units?', 'No. The bank debit failed, so this instalment didn’t reach the fund. The payment needs attention.'],
 allotted:['Complete','Complete','Did the investment go through?', 'Yes. The bank debit went through and the fund allotted units. This instalment is complete.']
 };
 const update=()=>{const vals=states[byId('scenario').value];['debit','units','meaning','explain'].forEach((key,i)=>byId(key).textContent=vals[i])};
 byId('scenario').addEventListener('change',update);update();
}
if(byId('find')){
 const album=[...document.querySelectorAll('.album figure')],hint=byId('clue');
 const synonyms={rucksack:'backpack',rucksacks:'backpack',bag:'backpack',hill:'hills',mountains:'mountain',local:'train',book:'books',jeans:'denim',snack:'snacks',knight:'chess',cup:'tea',hike:'hiking',pole:'poles',water:'bottle',sea:'sea',railway:'train',coast:'sea',trekking:'hiking',treks:'trek',biscuit:'biscuits',jacket:'jacket',worn:'clothes',man:'man',shirt:'blue'};
 const validWords=new Set(album.flatMap(f=>f.dataset.key.split(' ')));
 let previous=[];
 function search(txt){
  const words=txt.toLowerCase().replace(/back\s+pack/g,'backpack').match(/[a-z]+/g)||[];
  const matches=words.map(w=>synonyms[w]||w).filter(w=>validWords.has(w));
  if(!txt.trim()){reset();return}
  if(!matches.length){byId('count').textContent='No familiar clues in that search. Try a colour, place or object.';hint.value='';return}
  const keys=[...new Set([...previous,...matches])];
  let n=0;
  album.forEach(f=>{const found=keys.every(w=>f.dataset.key.split(' ').includes(w));f.hidden=!found;if(found)n++});
  const description=keys.join(' + ');
  if(n){previous=keys;byId('count').textContent=description+' · '+n+(n===1?' picture':' pictures');hint.placeholder=n===1?'Try another detail':'Add another clue';}
  else byId('count').textContent=description+' · No matches. Change the last clue or start over.';
  hint.value='';
 }
 function reset(){hint.value='';previous=[];byId('count').textContent='6 pictures';hint.placeholder='An orange backpack';album.forEach(f=>f.hidden=false)}
 byId('find').addEventListener('submit',e=>{e.preventDefault();search(hint.value)});
 byId('resetSearch').addEventListener('click',reset);
 document.querySelectorAll('[data-clue]').forEach(el=>el.addEventListener('click',()=>search(el.dataset.clue)));
}
if(byId('concern')){
 const options=document.querySelectorAll('[data-mode]');
 const original=['concern','check','nextCheck'].map(k=>byId(k).textContent);
 const fit=['Will it fit over a jumper?', 'The example size M measures 108 cm around the chest and 64 cm in length. The cut is cropped and relaxed.', 'Compare those measurements with a jacket you already like.'];
 options.forEach(el=>el.addEventListener('click',()=>{
  options.forEach(other=>other.setAttribute('aria-pressed',String(el===other)));
  const lines=el.dataset.mode==='fit'?fit:original;
  ['concern','check','nextCheck'].forEach((k,i)=>byId(k).textContent=lines[i]);
 }));
}

