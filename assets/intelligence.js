/* AnimeHub Creator Intelligence — browser-local analytics vault.
   CSV import is best-effort; validate source values in YouTube Studio. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const KEY = 'animehub-intelligence-v1';
  const number = (v) => { const n = Number(String(v ?? '').replace(/,/g, '').replace(/%/g, '').trim()); return Number.isFinite(n) && n >= 0 ? n : 0; };
  const clean = (v) => String(v ?? '').trim();
  const load = () => { try { const x = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(x) ? x.filter(v => v && typeof v.title === 'string') : []; } catch { return []; } };
  let records = load();
  const status = (msg) => { $('intelStatus').textContent = msg; };
  const fmt = (n) => Math.round(n).toLocaleString('en-IN');
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(records)); render(); status('Saved in this browser. Export a backup to move it to another device.'); } catch { status('Could not save: browser storage may be full or disabled. Export data and free storage.'); } };
  const el = (tag, text) => { const n = document.createElement(tag); n.textContent = text; return n; };
  function render() {
    const views = records.reduce((s,r)=>s+r.views,0), watch = records.reduce((s,r)=>s+r.watchMinutes,0), subs = records.reduce((s,r)=>s+r.subs,0);
    $('intelTotalViews').textContent=fmt(views); $('intelWatchHours').textContent=(watch/60).toFixed(1); $('intelTotalSubs').textContent=fmt(subs); $('intelCount').textContent=fmt(records.length);
    const ranked=[...records].sort((a,b)=>b.views-a.views).slice(0,5);
    $('intelRanking').textContent=ranked.length?ranked.map((r,i)=>`${i+1}. ${r.title}\n   ${fmt(r.views)} views • ${r.watchMinutes.toFixed(1)} watch min`).join('\n\n'):'Import data or add a video to begin.';
    let insight='Add more records to reveal patterns.';
    if(records.length){
      const avg=views/records.length, best=ranked[0];
      insight=`Dataset: ${records.length} videos. Average views per tracked video: ${fmt(avg)}.\n\nTop by views: ${best.title} (${fmt(best.views)} views).\n\nNext steps:\n• Compare videos with similar age and format.\n• Review retention and viewed-vs-swiped metrics in Studio before changing hooks.\n• Repeat the strongest topic only as a controlled test; one result does not prove a trend.`;
      if(records.length>=4){const sorted=[...records].sort((a,b)=>a.views-b.views);const mid=Math.floor(sorted.length/2);const median=sorted.length%2?sorted[mid].views:(sorted[mid-1].views+sorted[mid].views)/2;insight+=`\n\nMedian views: ${fmt(median)}. Use this as a more robust baseline than the single top video.`;}
    }
    $('intelInsights').textContent=insight;
    const root=$('intelTable'); root.replaceChildren();
    if(!records.length){root.append(el('p','No records yet. Import a CSV or add a video above.'));return;}
    const table=document.createElement('table'),thead=document.createElement('thead'),tr=document.createElement('tr');
    ['Video','Date','Views','Watch min','Subs +','Action'].forEach(x=>tr.append(el('th',x)));thead.append(tr);table.append(thead);
    const body=document.createElement('tbody');
    records.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).forEach(r=>{
      const row=document.createElement('tr');[r.title,r.date||'—',fmt(r.views),r.watchMinutes.toFixed(1),fmt(r.subs)].forEach(x=>row.append(el('td',String(x))));
      const td=document.createElement('td'),btn=el('button','Remove');btn.className='intel-delete';btn.type='button';btn.addEventListener('click',()=>{records=records.filter(x=>x.id!==r.id);save();});td.append(btn);row.append(td);body.append(row);
    });table.append(body);root.append(table);
  }
  $('intelAdd').addEventListener('click',()=>{
    const title=clean($('intelTitle').value); if(!title){status('Add a video title first.');return;}
    records.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now())+'-'+Math.random(),title,date:$('intelDate').value,views:number($('intelViews').value),watchMinutes:number($('intelWatch').value),subs:number($('intelSubs').value),avd:number($('intelAvd').value)});
    ['intelTitle','intelDate','intelViews','intelWatch','intelSubs','intelAvd'].forEach(id=>$(id).value='');save();
  });
  function csvRows(text){
    const rows=[];let row=[],cell='',quoted=false;
    for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'&&quoted&&text[i+1]==='"'){cell+='"';i++;}else if(c==='"'){quoted=!quoted;}else if(c===','&&!quoted){row.push(cell);cell='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell='';}else cell+=c;}
    row.push(cell);if(row.some(x=>x.trim()))rows.push(row);return rows;
  }
  const key=(s)=>clean(s).toLowerCase().replace(/[^a-z0-9]/g,'');
  function findIndex(headers,patterns){return headers.findIndex(h=>patterns.some(p=>key(h).includes(p)));}
  $('intelCsv').addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{
      const rows=csvRows(await file.text());if(rows.length<2)throw Error('No data rows found');
      const headers=rows[0].map(key), ti=findIndex(headers,['videotitle','content','title']),vi=findIndex(headers,['views']),wi=findIndex(headers,['watchtimehours','estimatedminuteswatched','watchtimeminutes']),si=findIndex(headers,['subscribersgained']),di=findIndex(headers,['publisheddate','videopublishdate','date']),ai=findIndex(headers,['averageviewduration']);
      if(ti<0||vi<0)throw Error('Could not identify video title and views columns. Use a YouTube Studio video-level CSV.');
      const imported=rows.slice(1).map((r,i)=>({id:'csv-'+Date.now()+'-'+i,title:clean(r[ti]),date:di>=0?clean(r[di]):'',views:number(r[vi]),watchMinutes:wi>=0?number(r[wi])*(headers[wi].includes('hours')?60:1):0,subs:si>=0?number(r[si]):0,avd:ai>=0?number(r[ai]):0})).filter(r=>r.title);
      if(!imported.length)throw Error('No usable video rows found');
      records=[...records,...imported];save();status(`Imported ${imported.length} rows. Check units and values against YouTube Studio.`);
    }catch(err){status('CSV import failed: '+err.message);}e.target.value='';
  });
  function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  $('intelBackup').addEventListener('click',()=>download('animehub-intelligence-backup.json',JSON.stringify(records,null,2),'application/json'));
  $('intelExport').addEventListener('click',()=>{const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const lines=[['title','date','views','watch_minutes','subscribers_gained','average_view_duration_seconds'],...records.map(r=>[r.title,r.date,r.views,r.watchMinutes,r.subs,r.avd])].map(row=>row.map(q).join(',')).join('\n');download('animehub-video-performance.csv',lines,'text/csv');});
  $('intelRestore').addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data)||data.some(r=>!r||typeof r.title!=='string'))throw Error('Invalid backup');records=data.map((r,i)=>({id:r.id||'restore-'+i,title:clean(r.title),date:clean(r.date),views:number(r.views),watchMinutes:number(r.watchMinutes),subs:number(r.subs),avd:number(r.avd)}));save();status('Backup restored.');}catch(err){status('Restore failed: '+err.message);}e.target.value='';});
  $('intelClear').addEventListener('click',()=>{if(records.length&&confirm('Permanently clear this browser-local analytics dataset? Export a backup first if needed.')){records=[];save();}});
  render();
})();
