(() => {
 const root=document.getElementById('command'); if(!root)return;
 const key='animehub-command-checklist-v1';
 const boxes=[...root.querySelectorAll('[data-task]')];
 const progress=document.getElementById('commandProgress');
 const bar=document.getElementById('commandProgressBar');
 function load(){let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 boxes.forEach(b=>b.checked=!!saved[b.dataset.task]);paint();}
 function paint(){const done=boxes.filter(b=>b.checked).length;progress.textContent=done+' of '+boxes.length+' completed';bar.style.width=(done/boxes.length*100)+'%';}
 boxes.forEach(b=>b.addEventListener('change',()=>{const state={};boxes.forEach(x=>state[x.dataset.task]=x.checked);try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}paint();}));
 document.getElementById('commandReset').addEventListener('click',()=>{boxes.forEach(b=>b.checked=false);try{localStorage.removeItem(key)}catch(e){}paint();});
 document.getElementById('commandCopy').addEventListener('click',async()=>{
  const video=document.getElementById('commandVideo').value.trim();
  const task=document.getElementById('commandTask').selectedOptions[0].textContent;
  const status=document.getElementById('commandStatus');
  if(!video){status.textContent='Add the exact video link or title first.';return;}
  const prompt='For AnimeHub (@animehub.edits_yt), please '+task.toLowerCase()+'. Video: '+video+'. Use the existing channel context; do not invent facts. Tell me what needs approval before making any channel change.';
  try{await navigator.clipboard.writeText(prompt);status.textContent='Task prompt copied. Paste it into your AnimeHub ChatGPT conversation.';}
  catch(e){status.textContent='Clipboard unavailable in this browser. Select and copy this prompt manually: '+prompt;}
 });
 load();
})();