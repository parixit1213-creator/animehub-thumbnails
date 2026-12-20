/* Anime Universe Explorer — on-demand AniList search; no bulk scraping or catalogue mirroring. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const endpoint = 'https://graphql.anilist.co';
  const query = `query ($search: String, $format: MediaFormat, $sort: [MediaSort]) {
    Page(page: 1, perPage: 12) {
      media(search: $search, type: ANIME, format: $format, sort: $sort, isAdult: false) {
        id
        title { romaji english native }
        format status episodes seasonYear averageScore genres siteUrl
        coverImage { large }
        description(asHtml: false)
      }
    }
  }`;
  const status = (message) => { $('animeStatus').textContent = message; };
  const safe = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shorten = (value, n=170) => { const s=String(value||'').replace(/\s+/g,' ').trim(); return s.length>n?s.slice(0,n).trim()+'…':s; };
  let busy = false;
  async function search(popular=false) {
    if (busy) return;
    const term = $('animeQuery').value.trim();
    if (!popular && !term) { status('Enter an anime title first.'); $('animeQuery').focus(); return; }
    busy = true; $('animeSearch').disabled = true; status('Loading live catalogue results…');
    $('animeResults').replaceChildren();
    const variables = { search: popular ? undefined : term, format: $('animeFormat').value || undefined, sort: popular ? ['POPULARITY_DESC'] : [$('animeSort').value] };
    try {
      const response = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({query,variables})});
      if (!response.ok) throw new Error(response.status===429?'Catalogue rate limit reached. Wait a little and retry.':`Catalogue request failed (${response.status}).`);
      const payload = await response.json();
      if (payload.errors?.length) throw new Error(payload.errors[0].message || 'Catalogue query failed.');
      const items = payload.data?.Page?.media || [];
      if (!items.length) { status('No matches found. Try another spelling.'); return; }
      items.forEach(item => {
        const title = item.title?.english || item.title?.romaji || item.title?.native || 'Untitled anime';
        const card = document.createElement('article'); card.className='anime-card';
        const cover = document.createElement('img'); cover.loading='lazy'; cover.alt=''; cover.src=item.coverImage?.large || ''; cover.referrerPolicy='no-referrer';
        const body = document.createElement('div');
        const heading=document.createElement('h3'); heading.textContent=title;
        const meta=document.createElement('div');meta.className='anime-meta';
        meta.textContent=[item.format,item.seasonYear,item.status?.replaceAll('_',' '),item.episodes?item.episodes+' episodes':null,item.averageScore?'Score '+item.averageScore+'/100':null].filter(Boolean).join(' • ');
        const genres=document.createElement('div');genres.className='anime-genres';genres.textContent=(item.genres||[]).join(' · ');
        const desc=document.createElement('p');desc.textContent=shorten(item.description||'No synopsis supplied.');
        const link=document.createElement('a');link.href=item.siteUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open catalogue entry ↗';
        body.append(heading,meta,genres,desc,link);card.append(cover,body);$('animeResults').append(card);
      });
      status(`Showing ${items.length} live results. Data is fetched on demand.`);
    } catch(error) { status(error.message || 'Could not reach the anime catalogue. Check connection and retry.'); }
    finally { busy=false; $('animeSearch').disabled=false; }
  }
  $('animeSearch').addEventListener('click',()=>search(false));
  $('animeQuery').addEventListener('keydown',e=>{if(e.key==='Enter')search(false);});
  $('animeTrending').addEventListener('click',()=>search(true));
  $('animeClear').addEventListener('click',()=>{$('animeResults').replaceChildren();status('Results cleared.');});
})();