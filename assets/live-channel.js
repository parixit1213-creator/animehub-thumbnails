/* AnimeHub Live Channel — latest available API data with a clearly labelled historical fallback. */
(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('liveGraph');
  if (!canvas) return;

  const API_URL = 'https://script.google.com/macros/s/AKfycbxRQz7MBQoFaBZnyDnlZd-PU6T5vxUfcWhytyRhGic3Ek_OHf-9WjJsSXDzIcHDwX4/exec';
  const overview = $('overviewGraph');
  const number = value => Number.isFinite(Number(value)) ? new Intl.NumberFormat().format(Number(value)) : '—';

  // Verified historical snapshot saved in docs/ANIMEHUB-CONTEXT-ARCHIVE.md.
  // This is deliberately labelled historical and is never presented as live data.
  const historical = {
    status: 'success',
    views: 488,
    watchTime: 144 / 60,
    subscribers: 1,
    recentUploads: null,
    updatedAt: '2026-12-19T00:00:00+05:30',
    period: { start: '2026-12-16', end: '2026-12-19' },
    series: [
      { label: 'Dec 16', views: 71 },
      { label: 'Dec 17', views: 234 },
      { label: 'Dec 18', views: 129 },
      { label: 'Dec 19', views: 54 }
    ]
  };

  let latestSeries = [];
  let videoSeries = [];

  function draw(target, series) {
    if (!target) return;
    const width = target.clientWidth || 600, height = 260, dpr = window.devicePixelRatio || 1;
    target.width = width * dpr; target.height = height * dpr;
    const c = target.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, width, height);
    const left=52,right=width-18,top=18,bottom=height-42;
    const values=(Array.isArray(series)?series:[]).map(p=>Math.max(0,Number(p.views)||0));
    const max=Math.max(1,...values), tick=max/4;
    c.font='11px system-ui'; c.textAlign='right'; c.textBaseline='middle';
    for(let i=0;i<=4;i++){
      const y=bottom-(bottom-top)*i/4;
      c.strokeStyle='#29304c';c.lineWidth=1;c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();
      c.fillStyle='#aab0ca';c.fillText(number(Math.round(tick*i)),left-10,y);
    }
    if(!values.length) return;
    const pts=values.map((v,i)=>({
      x:left+(values.length===1?(right-left)/2:i*(right-left)/(values.length-1)),
      y:bottom-(v/max)*(bottom-top)
    }));
    const gradient=c.createLinearGradient(0,top,0,bottom);
    gradient.addColorStop(0,'rgba(155,140,255,.28)');gradient.addColorStop(1,'rgba(155,140,255,0)');
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
    c.lineTo(pts[pts.length-1].x,bottom);c.lineTo(pts[0].x,bottom);c.closePath();c.fillStyle=gradient;c.fill();
    c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
    c.strokeStyle='#9b8cff';c.lineWidth=3;c.lineJoin='round';c.lineCap='round';c.stroke();
    pts.forEach((p,i)=>{
      c.beginPath();c.arc(p.x,p.y,4,0,Math.PI*2);c.fillStyle='#0c1022';c.fill();
      c.strokeStyle='#b6aaff';c.lineWidth=2;c.stroke();
      if(values.length<=8||i===0||i===pts.length-1||i%Math.ceil(values.length/6)===0){
        c.fillStyle='#c8c2ff';c.font='10px system-ui';c.textAlign='center';c.fillText(number(values[i]),p.x,p.y-13);
      }
    });
    c.fillStyle='#aab0ca';c.font='10px system-ui';c.textAlign='center';
    const labelAt=(i)=>{const label=String(series[i].label||'');c.fillText(label.length>11?label.slice(0,11):label,pts[i].x,bottom+22);};
    labelAt(0);if(series.length>1)labelAt(series.length-1);
    const total=values.reduce((a,b)=>a+b,0);
    const totalEl=$('chartTotal'),rangeEl=$('chartDateRange');
    if(totalEl)totalEl.textContent=number(total)+' views in shown period';
    if(rangeEl)rangeEl.textContent=series.length?((series[0].label||'')+' – '+(series[series.length-1].label||'')):'No dated data';
  }

  function setStatus(updated, state) {
    $('liveConnection').textContent = state;
    $('liveUpdated').textContent = updated;
  }

  function render(data, historicalMode) {
    latestSeries = data.series || [];
    window.__animeHubSeries = latestSeries;
    $('liveViews').textContent = number(data.views);
    $('liveWatch').textContent = Number.isFinite(Number(data.watchTime)) ? Number(data.watchTime).toFixed(1) + ' hrs' : '—';
    $('liveSubs').textContent = number(data.subscribers);
    const subsLabel = $('liveSubsLabel');
    if (subsLabel) subsLabel.textContent = historicalMode ? 'NET SUBSCRIBERS (16–18 DEC)' : 'NET SUBSCRIBERS (28D)';
    $('liveUploads').textContent = data.recentUploads == null ? '—' : number(data.recentUploads);
    draw(canvas, latestSeries);
    draw(overview, latestSeries);

    const empty = $('liveEmpty');
    empty.hidden = false;
    empty.textContent = historicalMode
      ? 'Cached YouTube Analytics snapshot — 16–19 Dec 2026: 488 views, 144 watch minutes, +6 gained and −5 lost subscribers (+1 net). Cache age was about 90 seconds when refreshed. This is not second-by-second live data.'
      : 'Showing the latest available YouTube Analytics report. Daily reporting can be delayed by YouTube.';
    const overviewEmpty = $('overviewGraphEmpty');
    if (overviewEmpty) overviewEmpty.hidden = latestSeries.length > 0;

    if (historicalMode) {
      setStatus('Saved data • 16–18 Dec 2026', 'HISTORICAL DATA');
    } else {
      const stamp = data.updatedAt ? new Date(data.updatedAt).toLocaleString() : 'just now';
      setStatus('Latest report updated ' + stamp, 'API CONNECTED');
    }
  }

  function requestJsonp() {
    return new Promise((resolve, reject) => {
      const callback = '__animeHubLive' + Date.now() + Math.floor(Math.random()*1000);
      const script = document.createElement('script');
      const timer = setTimeout(() => finish(new Error('API request timed out')), 18000);
      function finish(error, data) {
        clearTimeout(timer); delete window[callback]; script.remove();
        error ? reject(error) : resolve(data);
      }
      window[callback] = data => finish(null, data);
      script.onerror = () => finish(new Error('Apps Script endpoint could not be loaded or authorized'));
      script.src = API_URL + '?action=summary&callback=' + encodeURIComponent(callback) + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }

  async function refresh() {
    const button = $('liveRefresh');
    button.disabled = true; button.textContent = 'Loading…';
    setStatus('Trying YouTube Analytics…', 'CONNECTING');
    try {
      const data = await requestJsonp();
      if (!data || data.status !== 'success' || !Array.isArray(data.series)) {
        throw new Error(data && data.message ? data.message : 'Unexpected API response');
      }
      render(data, false);
    } catch (error) {
      render(historical, true);
      setStatus('Live API unavailable: ' + (error && error.message ? error.message : 'request failed') + ' • showing cached snapshot', 'SNAPSHOT FALLBACK');
    } finally {
      button.disabled = false; button.textContent = 'Refresh data';
    }
  }



  function drawVideoLine(series) {
    const target = $('videoViewsLineGraph');
    if (!target) return;
    const width = target.clientWidth || 600, height = 270, dpr = window.devicePixelRatio || 1;
    target.width = width * dpr; target.height = height * dpr;
    const c = target.getContext('2d');
    c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,width,height);
    if (!Array.isArray(series) || !series.length) return;
    const metrics = [
      { key: 'views', label: 'Views', color: '#9b8cff' },
      { key: 'likes', label: 'Likes', color: '#46d6a5' },
      { key: 'comments', label: 'Comments', color: '#ffad66' }
    ];
    const left=38,right=width-16,top=18,bottom=height-55;
    c.font='10px system-ui'; c.fillStyle='#aab0ca'; c.strokeStyle='#252b49'; c.lineWidth=1;
    for(let i=0;i<=4;i++){
      const y=top+(bottom-top)*i/4;
      c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();
      c.fillText(String(100-i*25)+'%',3,y+3);
    }
    metrics.forEach(metric=>{
      const values=series.map(v=>Math.max(0,Number(v[metric.key])||0));
      const max=Math.max(1,...values);
      const pts=values.map((value,i)=>({
        x:left+(series.length===1?0:i*(right-left)/(series.length-1)),
        y:bottom-(value/max)*(bottom-top)
      }));
      c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
      c.strokeStyle=metric.color;c.lineWidth=2.4;c.stroke();
      pts.forEach((p,i)=>{
        c.beginPath();c.arc(p.x,p.y,2.7,0,Math.PI*2);c.fillStyle=metric.color;c.fill();
        if(metric.key==='views'&&(i===0||i===pts.length-1||i%5===0)){
          c.save();c.translate(p.x,bottom+12);c.rotate(-Math.PI/5);
          c.fillStyle='#aab0ca';c.font='9px system-ui';
          const title=series[i].title||'Video '+(i+1);
          c.fillText(title.length>13?title.slice(0,12)+'…':title,0,0);
          c.restore();
        }
      });
    });
  }

  // Load the separately sourced channel/video snapshot. These figures are not merged
  // into the daily history graph because their reporting periods and metrics differ.
  async function loadChannelSnapshot() {
    try {
      const response = await fetch('./data/channel-performance-snapshot.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('Snapshot unavailable');
      const snapshot = await response.json();
      videoSeries = [...(snapshot.videos || [])].sort((a,b)=>b.views-a.views);
      drawVideoLine(videoSeries);
      const fmt = value => new Intl.NumberFormat().format(Number(value) || 0);
      const put = (id, value) => { const el = $(id); if (el) el.textContent = value; };
      put('snapshotTotalViews', fmt(snapshot.public_snapshot.total_views));
      put('snapshotSubscribers', fmt(snapshot.public_snapshot.subscribers));
      put('snapshotVideos', fmt(snapshot.public_snapshot.public_videos));
      put('snapshotCountry', snapshot.public_snapshot.country || '—');
      put('analyticsShortsViews', fmt(snapshot.analytics_30d.shorts_views));
      put('analyticsEngagedViews', fmt(snapshot.analytics_30d.engaged_views));
      put('analyticsWatch', snapshot.analytics_30d.watch_minutes + ' min');
      put('analyticsSubs', fmt(snapshot.analytics_30d.subscribers_gained));
      put('analyticsExtra', 'Average view duration: ' + snapshot.analytics_30d.average_view_duration_seconds + ' sec • Average viewed: ' + snapshot.analytics_30d.average_viewed_percent + '% • Period: ' + snapshot.analytics_30d.start + ' to ' + snapshot.analytics_30d.end + '.');
      const table = $('videoSnapshotTable');
      if (table && Array.isArray(snapshot.videos)) {
        table.replaceChildren();
        const wrap = document.createElement('div');
        wrap.className = 'video-snapshot-scroll';
        const tbl = document.createElement('table');
        tbl.className = 'video-snapshot-grid';
        const head = document.createElement('thead');
        const hr = document.createElement('tr');
        ['Video','Views','Likes','Comments'].forEach(label => { const th=document.createElement('th'); th.textContent=label; hr.appendChild(th); });
        head.appendChild(hr); tbl.appendChild(head);
        const body = document.createElement('tbody');
        [...snapshot.videos].sort((a,b)=>b.views-a.views).forEach(video => {
          const tr=document.createElement('tr');
          const name=document.createElement('td');
          const link=document.createElement('a');
          link.href=video.url; link.target='_blank'; link.rel='noopener'; link.textContent=video.title;
          name.appendChild(link); tr.appendChild(name);
          [video.views,video.likes,video.comments].forEach(value=>{const td=document.createElement('td');td.textContent=fmt(value);tr.appendChild(td);});
          body.appendChild(tr);
        });
        tbl.appendChild(body); wrap.appendChild(tbl); table.replaceChildren(wrap);
        put('videoSnapshotCount', snapshot.videos.length + ' VIDEOS');
      }
    } catch (error) {
      const table=$('videoSnapshotTable');
      if(table) table.textContent='Saved video snapshot could not be loaded. Refresh the page or check the data file.';
    }
  }
  loadChannelSnapshot();

  $('liveRefresh').addEventListener('click', refresh);
  window.addEventListener('resize', () => {
    draw(canvas, latestSeries);
    draw(overview, latestSeries);
    drawVideoLine(videoSeries);
  });
  refresh();
  window.setInterval(() => {
    if (document.visibilityState === 'visible') refresh();
  }, 300000);
})();
