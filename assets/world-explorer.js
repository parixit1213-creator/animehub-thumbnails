/* World Explorer — on-demand Wikidata entity search plus trusted-domain launchpad. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const domains=[
  ['🌍','Geography & places','Countries, regions, mountains, rivers','https://unstats.un.org/unsd/methodology/m49/'],
  ['📜','History & heritage','Civilisations, timelines, archaeology','https://www.unesco.org/en/culture'],
  ['🔬','Science & mathematics','Physics, chemistry, biology, mathematics','https://www.nature.com/'],
  ['💻','Technology & computing','AI, computing, engineering, cyber safety','https://www.nist.gov/'],
  ['🚀','Space & astronomy','Solar system, galaxies, missions','https://science.nasa.gov/'],
  ['🌱','Environment & climate','Climate, biodiversity, energy, water','https://www.unep.org/'],
  ['🎓','Society & education','Languages, demographics, learning','https://uis.unesco.org/'],
  ['📈','Economy & development','GDP, trade, employment, development','https://data.worldbank.org/'],
  ['🏥','Health & public health','Health systems and population indicators','https://www.who.int/data'],
  ['🏛️','Institutions & civic knowledge','UN system, governance, public law','https://www.un.org/'],
  ['📰','Current affairs','Dated updates and official notices','https://news.un.org/'],
  ['🏅','Sports & games','Rules, events and dated records','https://olympics.com/']
 ];
 const root=$('worldDomains');
 domains.forEach(([icon,name,desc,url])=>{const b=document.createElement('button');b.type='button';b.className='domain-tile';const strong=document.createElement('b');strong.textContent=icon+' '+name;const small=document.createElement('small');small.textContent=desc;b.append(strong,small);b.addEventListener('click',()=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.click();});root.append(b);});
 const status=m=>$('worldStatus').textContent=m;
 const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let busy=false;
 async function search(){
  const term=$('worldQuery').value.trim();if(!term){status('Type a topic to search.');$('worldQuery').focus();return;}if(busy)return;
  busy=true;$('worldSearch').disabled=true;$('worldResults').replaceChildren();status('Searching public knowledge graph…');
  try{
   const url='https://www.wikidata.org/w/api.php?action=wbsearchentities&search='+encodeURIComponent(term)+'&language=en&uselang=en&format=json&origin=*&limit=10';
   const response=await fetch(url);if(!response.ok)throw new Error('Search service unavailable ('+response.status+').');
   const data=await response.json();const items=data.search||[];
   if(!items.length){status('No matching entities. Try a different phrase.');return;}
   items.forEach(item=>{
    const article=document.createElement('article');article.className='world-result';
    const h=document.createElement('h3');h.textContent=item.label||'Untitled entity';
    const p=document.createElement('p');p.textContent=item.description||'No short description supplied.';
    const link=document.createElement('a');link.href=item.concepturi||('https://www.wikidata.org/wiki/'+encodeURIComponent(item.id));link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open Wikidata record ↗';
    article.append(h,p,link);$('worldResults').append(article);
   });
   status('Showing '+items.length+' matching entities. Open records to inspect references and identifiers.');
  }catch(e){status(e.message||'Could not reach the knowledge service. Check connection and retry.');}
  finally{busy=false;$('worldSearch').disabled=false;}
 }
 $('worldSearch').addEventListener('click',search);$('worldQuery').addEventListener('keydown',e=>{if(e.key==='Enter')search();});
})();