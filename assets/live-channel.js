/* Live monitor: deliberately renders no synthetic metrics. Backend contract: GET /api/youtube/channel/summary -> {updatedAt,views,watchTime,subscribers,recentUploads,series:[{label,views}]}. */
(() => {
 const $=id=>document.getElementById(id); const canvas=$('liveGraph'); if(!canvas)return;
 const ctx=canvas.getContext('2d');
 function drawGrid(target){if(!target)return;const c=target.getContext('2d'),w=target.clientWidth||600,h=230,dpr=window.devicePixelRatio||1;target.width=w*dpr;target.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.strokeStyle='#252b49';c.lineWidth=1;for(let i=1;i<=4;i++){const y=i*h/5;c.beginPath();c.moveTo(8,y);c.lineTo(w-8,y);c.stroke();}}
 const overview=$('overviewGraph');
 function emptyGraph(){drawGrid(canvas);drawGrid(overview);}
 function fmt(v){return typeof v==='number'?new Intl.NumberFormat().format(v):'—';}
 async function refresh(){ $('liveConnection').textContent='BACKEND NOT CONFIGURED'; $('liveUpdated').textContent='No secure YouTube OAuth backend is connected'; $('liveViews').textContent='—';$('liveWatch').textContent='—';$('liveSubs').textContent='—';$('liveUploads').textContent='—'; $('liveEmpty').hidden=false; emptyGraph(); }
 $('liveRefresh').addEventListener('click',refresh);window.addEventListener('resize',emptyGraph);refresh();
})();