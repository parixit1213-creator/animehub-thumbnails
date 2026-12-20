/* Live monitor: deliberately renders no synthetic metrics. Backend contract: GET /api/youtube/channel/summary -> {updatedAt,views,watchTime,subscribers,recentUploads,series:[{label,views}]}. */
(() => {
 const $=id=>document.getElementById(id); const canvas=$('liveGraph'); if(!canvas)return;
 const ctx=canvas.getContext('2d');
 function emptyGraph(){const w=canvas.clientWidth||600,h=230,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);ctx.strokeStyle='#252b49';ctx.lineWidth=1;for(let i=1;i<=4;i++){const y=i*h/5;ctx.beginPath();ctx.moveTo(8,y);ctx.lineTo(w-8,y);ctx.stroke();}}
 function fmt(v){return typeof v==='number'?new Intl.NumberFormat().format(v):'—';}
 async function refresh(){ $('liveConnection').textContent='BACKEND NOT CONFIGURED'; $('liveUpdated').textContent='No secure YouTube OAuth backend is connected'; $('liveViews').textContent='—';$('liveWatch').textContent='—';$('liveSubs').textContent='—';$('liveUploads').textContent='—'; $('liveEmpty').hidden=false; emptyGraph(); }
 $('liveRefresh').addEventListener('click',refresh);window.addEventListener('resize',emptyGraph);refresh();
})();