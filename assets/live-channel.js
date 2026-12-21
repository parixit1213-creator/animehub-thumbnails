/* AnimeHub Live Channel — fetches actual YouTube Analytics data through the Apps Script JSONP endpoint. */
(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('liveGraph');
  if (!canvas) return;

  const API_URL = 'https://script.google.com/macros/s/AKfycbymkyCKR7BQn0QLDFv6VLbhUsrkxP57Dd0ws9w3yLs-0ppjclULoM2VnUn11IjYzeHo/exec';
  const overview = $('overviewGraph');
  let latestSeries = [];
  const number = value => Number.isFinite(Number(value)) ? new Intl.NumberFormat().format(Number(value)) : '—';

  function draw(target, series) {
    if (!target) return;
    const width = target.clientWidth || 600, height = 230, dpr = window.devicePixelRatio || 1;
    target.width = width * dpr; target.height = height * dpr;
    const c = target.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, width, height);
    c.strokeStyle = '#252b49'; c.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const y = i * height / 5; c.beginPath(); c.moveTo(8, y); c.lineTo(width - 8, y); c.stroke();
    }
    if (!Array.isArray(series) || series.length < 1) return;
    const values = series.map(p => Math.max(0, Number(p.views) || 0));
    const max = Math.max(1, ...values), left = 12, right = width - 12, top = 14, bottom = height - 28;
    const points = values.map((v, i) => ({
      x: left + (values.length === 1 ? (right-left)/2 : i * (right-left)/(values.length-1)),
      y: bottom - (v/max) * (bottom-top)
    }));
    c.beginPath(); points.forEach((p,i) => i ? c.lineTo(p.x,p.y) : c.moveTo(p.x,p.y));
    c.strokeStyle = '#9b8cff'; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = '#9b8cff'; points.forEach(p => { c.beginPath(); c.arc(p.x,p.y,3,0,Math.PI*2); c.fill(); });
    c.fillStyle = '#aab0ca'; c.font = '11px system-ui'; c.fillText(series[0].label || '', left, height-8);
    if (series.length > 1) c.fillText(series[series.length-1].label || '', Math.max(left,right-70), height-8);
  }

  function setStatus(text, state) {
    $('liveConnection').textContent = state;
    $('liveUpdated').textContent = text;
  }

  function requestJsonp() {
    return new Promise((resolve, reject) => {
      const callback = '__animeHubLive' + Date.now() + Math.floor(Math.random()*1000);
      const script = document.createElement('script');
      const timer = setTimeout(() => finish(new Error('API request timed out')), 20000);
      function finish(error, data) {
        clearTimeout(timer); delete window[callback]; script.remove();
        error ? reject(error) : resolve(data);
      }
      window[callback] = data => finish(null, data);
      script.onerror = () => finish(new Error('Could not load Apps Script endpoint'));
      script.src = API_URL + '?action=summary&callback=' + encodeURIComponent(callback) + '&_=' + Date.now();
      document.head.appendChild(script);
    });
  }

  async function refresh() {
    const button = $('liveRefresh');
    button.disabled = true; button.textContent = 'Loading…';
    setStatus('Requesting YouTube Analytics…', 'CONNECTING');
    try {
      const data = await requestJsonp();
      if (!data || data.status !== 'success' || !Array.isArray(data.series)) {
        throw new Error(data && data.message ? data.message : 'Unexpected API response');
      }
      latestSeries = data.series;
      window.__animeHubSeries = latestSeries;
      $('liveViews').textContent = number(data.views);
      $('liveWatch').textContent = Number.isFinite(Number(data.watchTime)) ? Number(data.watchTime).toFixed(1) + ' hrs' : '—';
      $('liveSubs').textContent = number(data.subscribers);
      $('liveUploads').textContent = data.recentUploads == null ? '—' : number(data.recentUploads);
      $('liveEmpty').hidden = data.series.length > 0;
      $('liveEmpty').textContent = data.series.length ? '' : 'The API connected, but no daily analytics rows were returned for this date range.';
      draw(canvas, data.series); draw(overview, data.series);
      const stamp = data.updatedAt ? new Date(data.updatedAt).toLocaleString() : 'just now';
      setStatus('Last updated ' + stamp + ' • last 28 days', 'CONNECTED');
      const overviewEmpty = $('overviewGraphEmpty');
      if (overviewEmpty) overviewEmpty.hidden = data.series.length > 0;
    } catch (error) {
      const detail = error && error.message ? error.message : String(error);
      setStatus('Connection failed: ' + detail, 'API ERROR');
      $('liveEmpty').hidden = false;
      $('liveEmpty').textContent = 'Could not load YouTube Analytics. Open the Apps Script web-app URL in the same Google account, complete its requested authorization, then redeploy as a new version. Also confirm the deployment allows access. Details: ' + detail;
      draw(canvas, []); draw(overview, []);
    } finally {
      button.disabled = false; button.textContent = 'Refresh data';
    }
  }

  $('liveRefresh').addEventListener('click', refresh);
  window.addEventListener('resize', () => { draw(canvas, latestSeries); draw(overview, latestSeries); });
  refresh();
})();