/* NEXUS Knowledge Engine — multi-source retrieval, transparent evidence, no fabricated AI answers. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 let busy=false;
 function card(title,source,summary,url){
  const article=document.createElement('article');article.className='world-result';
  const h=document.createElement('h3');h.textContent=title;
  const meta=document.createElement('small');meta.textContent=source;
  const p=document.createElement('p');p.textContent=summary||'No summary supplied by this source.';
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open source ↗';
  article.append(h,meta,p,a);return article;
 }
 async function run(){
  const q=$('nexusQuery').value.trim();if(!q){$('nexusStatus').textContent='Enter a question or topic first.';$('nexusQuery').focus();return;}if(busy)return;
  busy=true;$('nexusRun').disabled=true;$('nexusResults').replaceChildren();$('nexusStatus').textContent='Searching independent public knowledge sources…';
  const jobs=[
   ['Wikipedia',async()=>{const u='https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(q);const r=await fetch(u,{headers:{Accept:'application/json'}});if(!r.ok)throw Error('Wikipedia '+r.status);const d=await r.json();return card(d.title||q,'Wikipedia • overview',clean(d.extract),d.content_urls?.desktop?.page||'https://en.wikipedia.org/wiki/'+encodeURIComponent(q.replace(/ /g,'_')));}],
   ['Wikidata',async()=>{const u='https://www.wikidata.org/w/api.php?action=wbsearchentities&search='+encodeURIComponent(q)+'&language=en&format=json&origin=*&limit=5';const r=await fetch(u);if(!r.ok)throw Error('Wikidata '+r.status);const d=await r.json();return (d.search||[]).slice(0,5).map(x=>card(x.label||q,'Wikidata • entity record',x.description,'https://www.wikidata.org/wiki/'+encodeURIComponent(x.id)));}],
   ['OpenAlex',async()=>{const u='https://api.openalex.org/works?search='+encodeURIComponent(q)+'&per-page=5&select=id,title,publication_year,doi,authorships';const r=await fetch(u);if(!r.ok)throw Error('OpenAlex '+r.status);const d=await r.json();return (d.results||[]).map(x=>card(x.title||q,'OpenAlex • research work • '+(x.publication_year||'year unknown'),(x.authorships||[]).slice(0,3).map(a=>a.author?.display_name).filter(Boolean).join(', '),x.doi?'https://doi.org/'+x.doi:x.id));}]
  ];
  const settled=await Promise.allSettled(jobs.map(async([name,fn])=>({name,items:await fn()})));
  let count=0,failed=[];
  settled.forEach((result,i)=>{const name=jobs[i][0];if(result.status==='rejected'){failed.push(name);return;}const items=Array.isArray(result.value.items)?result.value.items:[result.value.items];items.forEach(el=>{$('nexusResults').append(el);count++;});});
  $('nexusStatus').textContent=count+' source records found. '+(failed.length?'Unavailable sources: '+failed.join(', ')+'. ':'')+'Cross-check important claims; results are source snippets, not a verified final answer.';
  busy=false;$('nexusRun').disabled=false;
 }
 $('nexusRun').addEventListener('click',run);$('nexusQuery').addEventListener('keydown',e=>{if(e.key==='Enter')run();});
})();
