const $ = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll('.tab')];
function showTab(id) {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === id));
  document.querySelectorAll('.panel').forEach((panel) => panel.classList.toggle('active', panel.id === id));
}
tabs.forEach((tab) => tab.addEventListener('click', () => showTab(tab.dataset.tab)));
document.querySelectorAll('[data-goto]').forEach((button) => button.addEventListener('click', () => showTab(button.dataset.goto)));
function copy(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const field = document.createElement('textarea');
  field.value = text; document.body.append(field); field.select();
  document.execCommand('copy'); field.remove();
}
function safeText(value) { return String(value || '').trim(); }
let latestSeo = '';
$('generate').addEventListener('click', () => {
  const series = safeText($('series').value);
  const topic = safeText($('topic').value);
  const characters = safeText($('characters').value);
  const hook = safeText($('hook').value);
  const part = safeText($('part').value);
  const language = safeText($('language').value);
  if (!series || !topic) {
    $('output').textContent = 'Please add the anime/series and exact scene or topic first.';
    $('copyAll').disabled = true; return;
  }
  const cleanSeries = series.replace(/[^a-z0-9]/gi, '');
  const titleHook = hook || topic;
  const title = `${titleHook} 🔥 | ${series}${part ? ` | ${part}` : ''} #shorts`;
  const description = [
    `⚡ ${topic}`,
    characters ? `Featuring: ${characters}` : '',
    `Anime: ${series}`,
    language ? `Language: ${language}` : '',
    '',
    'Follow AnimeHub for more anime edits and iconic moments.',
    '',
    '#anime #animeedit #animeShorts #AnimeHub',
    `#${cleanSeries}`
  ].filter(Boolean).join('\n');
  const tags = [...new Set([series, ...characters.split(',').map(safeText), topic, 'anime edit', 'anime shorts', 'animehub'].filter(Boolean))].join(', ');
  latestSeo = `TITLE\n${title}\n\nDESCRIPTION\n${description}\n\nTAGS\n${tags}`;
  $('output').textContent = latestSeo;
  $('copyAll').disabled = false;
});
$('copyAll').addEventListener('click', () => copy(latestSeo));
const PLAN_KEY = 'animehub-plans-v2';
function getPlans() {
  try { const value = JSON.parse(localStorage.getItem(PLAN_KEY) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function savePlans(items) { localStorage.setItem(PLAN_KEY, JSON.stringify(items)); renderPlans(); }
function renderPlans() {
  const root = $('plans'); root.replaceChildren();
  const items = getPlans().sort((a,b) => (a.date || '').localeCompare(b.date || ''));
  if (!items.length) { const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'No ideas yet. Add your first Short or community post above.'; root.append(p); return; }
  items.forEach((item) => {
    const row = document.createElement('div'); row.className = 'plan';
    const details = document.createElement('div'); details.style.flex = '1';
    const title = document.createElement('b'); title.textContent = item.title;
    const meta = document.createElement('small'); meta.textContent = `${item.type} • ${item.date || 'Date not set'}`;
    details.append(title, meta);
    const remove = document.createElement('button'); remove.className = 'ghost'; remove.textContent = 'Remove';
    remove.addEventListener('click', () => savePlans(getPlans().filter((x) => x.id !== item.id)));
    row.append(details, remove); root.append(row);
  });
}
$('addPlan').addEventListener('click', () => {
  const title = safeText($('planTitle').value);
  if (!title) return;
  const items = getPlans();
  items.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2,7)}`, title, date: $('planDate').value, type: $('planType').value });
  savePlans(items); $('planTitle').value = '';
});
$('exportPlans').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(getPlans(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = 'animehub-content-plan.json'; a.click(); URL.revokeObjectURL(url);
});
$('importPlans').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed) || parsed.some((x) => !x || typeof x.title !== 'string')) throw new Error('Invalid plan file');
    const current = getPlans(); const known = new Set(current.map((x) => x.id));
    const merged = [...current, ...parsed.map((x) => ({ id: x.id || `import-${Date.now()}-${Math.random()}`, title: x.title, date: x.date || '', type: x.type || 'Short' })).filter((x) => !known.has(x.id))];
    savePlans(merged); alert('Plan backup imported.');
  } catch { alert('Could not import this file. Please choose a valid AnimeHub JSON backup.'); }
  event.target.value = '';
});
$('clearPlans').addEventListener('click', () => {
  if (getPlans().length && confirm('Clear all locally saved content ideas? Export a backup first if you need one.')) savePlans([]);
});
let latestPost = '';
$('makePost').addEventListener('click', () => {
  const type = $('postType').value, a = safeText($('postA').value), b = safeText($('postB').value), extra = safeText($('postExtra').value);
  if (!a) { $('postOutput').textContent = 'Add at least a character or topic first.'; $('copyPost').disabled = true; return; }
  const templates = {
    faceoff: `⚔️ WHO WINS?\n\n💙 Team ${a}${b ? `\n❤️ Team ${b}` : ''}\n\nDrop your pick and explain why! ${extra}`,
    prediction: `🔮 WHAT HAPPENS NEXT?\n\nA) ${a}\nB) ${b || 'Unexpected plot twist'}\nC) Nobody is ready for it\n\nWhat's your theory? ${extra}`,
    rating: `⭐ RATE THIS MOMENT\n\nHow iconic was ${a}?\n\nRate it from 1–10! ${extra}`,
    choice: `🎬 WHAT SHOULD ANIMEHUB EDIT NEXT?\n\nA) ${a}\nB) ${b || 'Suggest your favourite'}\n\nVote below! ${extra}`
  };
  latestPost = templates[type]; $('postOutput').textContent = latestPost; $('copyPost').disabled = false;
});
$('copyPost').addEventListener('click', () => copy(latestPost));
renderPlans();

let latestScript = '';
$('makeScript').addEventListener('click', () => {
  const scene = safeText($('scriptScene').value), focus = safeText($('scriptFocus').value) || 'this character';
  const seconds = Number($('scriptLength').value), style = $('scriptStyle').value;
  if (!scene) { $('scriptOutput').textContent = 'Add the exact scene or topic first.'; $('copyScript').disabled = true; return; }
  const hooks = { hype: 'WAIT… DID YOU SEE THAT?', story: 'Everything changed in this one moment…', fun: 'The confidence level is unreal 😂', analysis: 'Here is why this moment matters:' };
  const ctas = { hype: 'Who had the better moment? Comment your pick.', story: 'What do you think happens next?', fun: 'Rate this moment out of 10.', analysis: 'Agree or disagree? Explain below.' };
  const beats = seconds <= 15
    ? ['0–2s: Start with the strongest visual and hook.', '2–10s: Show the key moment with tight pacing.', '10–15s: End on the payoff and CTA.']
    : seconds <= 30
      ? ['0–3s: Open with the hook; skip the intro.', '3–10s: Set up the scene in your own words.', '10–23s: Build to the key visual/payoff.', '23–30s: Add a quick reaction or question.']
      : ['0–3s: Strong visual hook.', '3–12s: Give only the context viewers need.', '12–35s: Build the moment with clear pacing.', '35–50s: Deliver the payoff or brief analysis.', 'Final seconds: End with a natural CTA.'];
  latestScript = [`SCENE: ${scene}`, `FOCUS: ${focus}`, '', `HOOK: ${hooks[style]}`, ...beats, '', `CTA: ${ctas[style]}`, '', 'EDIT NOTES: Use rights-cleared footage/audio; add readable captions; keep cuts purposeful; verify all names and episode details.'].join('\\n');
  $('scriptOutput').textContent = latestScript; $('copyScript').disabled = false;
});
$('copyScript').addEventListener('click', () => copy(latestScript));

/* AnimeHub local creator copilot — deterministic playbook assistant, not a hosted LLM. */
const agentLabels = { strategist: 'Channel Strategist', seo: 'SEO Architect', script: 'Script Director', analyst: 'Analytics Coach', community: 'Community Builder' };
let activeAgent = 'strategist';
function setAgent(agent) {
  activeAgent = agentLabels[agent] ? agent : 'strategist';
  document.querySelectorAll('.agent-btn').forEach((b) => b.classList.toggle('active', b.dataset.agent === agent));
  $('agentName').textContent = agentLabels[agent] || agentLabels.strategist;
}
document.querySelectorAll('.agent-btn').forEach((b) => b.addEventListener('click', () => setAgent(b.dataset.agent)));
function copilotReply(raw) {
  const q = raw.toLowerCase();
  const channel = 'AnimeHub is positioned around mixed anime edits, character moments, versus comparisons and audience-led Shorts, with a vibrant mobile-first visual identity.';
  if (activeAgent === 'seo' || /title|seo|hashtag|tag|description/.test(q)) return 'SEO ARCHITECT\n1. Put the anime or character near the start.\n2. Make one accurate promise that matches the clip.\n3. Keep the description short and contextual.\n4. Use only a few relevant hashtags; avoid unrelated trends.\n5. Add episode, season, dub or Part labels only when verified.\n\nSend the exact anime, scene and characters in SEO Studio to build a tailored draft.';
  if (activeAgent === 'script' || /script|hook|story|retention/.test(q)) return 'SCRIPT DIRECTOR\n• 0–1s: open on the clearest high-impact visual.\n• 1–3s: state the question or context.\n• Middle: escalate with purposeful cuts; remove repeated beats.\n• Payoff: deliver the moment viewers stayed for.\n• End: ask one natural question.\n\nKeep captions readable, verify scene details, and use only footage/audio you are authorised to use.';
  if (activeAgent === 'analyst' || /analytics|views|retention|swiped|performance|subscriber/.test(q)) return 'ANALYTICS COACH\nShare the date range and these metrics: views, viewed-vs-swiped-away, average view duration, average percentage viewed, shares, subscribers gained/lost. I will help interpret them.\n\nDiagnosis guide: weak opening → test first frame/hook; mid-video drop → tighten setup; strong retention but inconsistent reach → test adjacent topics across several uploads. Compare equal date ranges and your own channel baseline.';
  if (activeAgent === 'community' || /poll|community|post|audience|comment/.test(q)) return 'COMMUNITY BUILDER\nTry a poll with a clear choice and a promised follow-up edit. Examples:\n• Gojo vs Sukuna — whose entrance wins?\n• Which character gets the next edit?\n• Rate this moment from 1–10.\n\nKeep the question simple, avoid fanbase insults, and publish only after reviewing the draft.';
  if (/plan|week|calendar|idea|growth/.test(q)) return '7-DAY CREATOR SPRINT\nDay 1: proven character moment.\nDay 2: versus poll.\nDay 3: deliver poll winner edit.\nDay 4: emotional/iconic moment.\nDay 5: test a new hook on a comparable topic.\nDay 6: rating or recommendation Short.\nDay 7: compare analytics and choose one experiment.\n\n'+channel+' Keep the cadence sustainable; consistency is not a guarantee of virality.';
  return 'CHANNEL STRATEGIST\n'+channel+'\n\nA strong next move: choose one clear content format, make the opening understandable instantly, deliver a satisfying payoff, and track retention plus subscriber impact. I can help with a 7-day plan, SEO package, script outline, community poll, or analytics interpretation. Which video or anime are you working on?';
}
function addChat(role, title, body) {
  const msg = document.createElement('div'); msg.className = 'chat-msg ' + role;
  const head = document.createElement('b'); head.textContent = title;
  const p = document.createElement('p'); p.textContent = body;
  msg.append(head,p); $('chatLog').append(msg); $('chatLog').scrollTop = $('chatLog').scrollHeight;
}
function sendCopilot(text) {
  const prompt = safeText(text); if (!prompt) return;
  addChat('user','You',prompt);
  addChat('assistant','AnimeHub Copilot',copilotReply(prompt));
}
$('copilotForm').addEventListener('submit', (event) => { event.preventDefault(); sendCopilot($('copilotInput').value); $('copilotInput').value=''; });
document.querySelectorAll('[data-prompt]').forEach((b) => b.addEventListener('click', () => sendCopilot(b.dataset.prompt)));
$('clearChat').addEventListener('click', () => { $('chatLog').replaceChildren(); addChat('assistant','AnimeHub Copilot','New session ready. What are we building today?'); });
