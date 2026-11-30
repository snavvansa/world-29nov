// Lays the page out from DAY (data.js), ART (art.js, lead pictures), CARDS (cards.js) and WORLD (world.js).
// Story count, region and field counts, the region bar and the map pins are all computed from the same list,
// so the labels cannot disagree with the content.
(function () {
  const D = window.DAY, $ = (id) => document.getElementById(id);
  const NAMES = {
    we: 'W. EUROPE', ee: 'E. EUROPE', me: 'MIDDLE EAST', af: 'AFRICA', sa: 'S. ASIA', ea: 'E. ASIA',
    se: 'SE ASIA', oc: 'OCEANIA', na: 'N. AMERICA', la: 'LATIN AM.', wd: 'WORLD',
  };
  const ST = { OFFICIAL: 'off', CONFIRMED: 'con', REPORTED: 'rep', CLAIM: 'clm' };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const chip = (st) => `<i class="stc ${ST[st]}">${st}</i>`;

  // number every story in reading order: leads, cards, briefs
  const all = [...D.leads, ...D.cards, ...D.briefs];
  all.forEach((s, i) => { s.no = i + 1; });
  const counts = {};
  all.forEach((s) => { counts[s.r] = (counts[s.r] || 0) + 1; });
  const regionsUsed = Object.keys(NAMES).filter((r) => r !== 'wd' && counts[r]);
  const fields = new Set(all.map((s) => s.f)).size;
  const drawings = D.leads.length + D.cards.length;

  // 29 November is day 333 of 2026 (worked out, not typed)
  const day = Math.round((Date.UTC(2026, 10, 29) - Date.UTC(2026, 0, 1)) / 864e5) + 1;
  $('kickl').textContent = `THE WORLD IN ONE DAY \u00b7 DAY ${day} OF 2026`;
  $('kick').textContent = `${all.length} STORIES \u00b7 ${regionsUsed.length} REGIONS \u00b7 ${fields} FIELDS \u00b7 ${drawings} DRAWINGS \u00b7 ALL DATED 29 NOV`;
  $('date').textContent = D.date;
  $('deck').textContent = D.deck;

  $('nums').innerHTML = D.nums.map((n) => `<div class="num ${n.r}"><div class="v">${esc(n.v)}${n.badge ? `<i>${n.badge}</i>` : ''}</div><div class="l">${esc(n.l)}</div></div>`).join('');

  $('regions').innerHTML = regionsUsed.map((r) => `<div class="${r}" style="flex:${counts[r] + 4}">${NAMES[r]} ${counts[r]}</div>`).join('');

  $('tl').innerHTML = `<div class="k">SUN 29 NOV \u00b7 UTC</div>` + D.timeline.map((x) => `<span><b>${x[0]}</b>${esc(x[1])}</span>`).join('');

  $('leads').innerHTML = D.leads.map((s) => `<div class="lead ${s.r}">${window.ART[s.id]()}
      <div class="tag">${esc(s.tag)}</div>${chip(s.st)}<div class="src">${esc(s.src)}</div>
      <div class="where"><span class="n ${s.r}">${s.no}</span>${esc(s.where)}</div>
      <h2>${esc(s.h)}</h2><p>${esc(s.p)}</p></div>`).join('');

  $('cards').innerHTML = D.cards.map((s) => `<div class="card ${s.r}"><div class="pic">${window.CARDS[s.id]()}
      <div class="ct">${esc(s.tag)}</div>${chip(s.st)}<div class="fig">${esc(s.fig)}</div></div>
      <div class="w"><span>${s.no} \u00b7 ${esc(s.where)}</span></div>
      <h3>${esc(s.h)}</h3><p>${esc(s.p)} <b>${esc(s.src)}</b></p></div>`).join('');

  $('moreh').innerHTML = `<span>ALSO ON SUNDAY 29 NOVEMBER</span><span>${D.briefs.length} MORE DATED STORIES \u00b7 SOURCE IN BRACKETS</span>`;
  $('briefs').innerHTML = D.briefs.map((s) => `<li><span class="n ${s.r}">${s.no}</span>${esc(s.t)} <b>(${esc(s.s)})</b></li>`).join('');

  $('check').innerHTML = `<div class="t">DATE<br>CHECK</div><div class="b"><strong>Left out, not 29 Nov:</strong> ${D.check.out.map(esc).join(' \u00b7 ')}.<br><strong>Not yet:</strong> ${D.check.notYet.map(esc).join(' \u00b7 ')}. <strong>Claims</strong> (Iran\u2019s tankers, Russia\u2019s drone count, the coalition\u2019s targets) are marked as claims.</div>`;

  $('legend').innerHTML = `<span>HOW SURE: ${chip('OFFICIAL')} an authority\u2019s own result ${chip('CONFIRMED')} several outlets ${chip('REPORTED')} one outlet ${chip('CLAIM')} one side\u2019s word, unverified</span><span>Hand-drawn SVG \u00b7 no photos \u00b7 times in UTC</span>`;

  // ---- locator map, equirectangular ----
  const W = 312, H = 202, LON0 = -130, LON1 = 180, LAT0 = 74, LAT1 = -56, TOP = 15;
  const px = (lon) => (lon - LON0) / (LON1 - LON0) * W;
  const py = (lat) => TOP + (LAT0 - lat) / (LAT0 - LAT1) * (H - TOP);
  let svg = '';
  window.WORLD.forEach((ring) => {
    svg += `<path d="M${ring.map((p) => `${px(p[0]).toFixed(1)} ${py(p[1]).toFixed(1)}`).join(' L')} Z" fill="#c9d6c1" stroke="#9fb59a" stroke-width=".6"/>`;
  });
  const css = getComputedStyle(document.documentElement);
  const pins = all.filter((s) => s.lon != null).sort((a, b) => b.no - a.no); // low numbers drawn on top
  pins.forEach((s) => {
    const x = px(s.lon), y = py(s.lat), col = css.getPropertyValue('--' + s.r).trim();
    const big = s.no <= 3, rad = big ? 7.5 : 5.6;
    svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}" fill="${col}" stroke="#fff" stroke-width="1"/>
            <text x="${x.toFixed(1)}" y="${(y + (big ? 3.3 : 2.6)).toFixed(1)}" font-size="${big ? 9.5 : 7.2}" font-weight="700" fill="#fff" text-anchor="middle" font-family="Liberation Sans">${s.no}</text>`;
  });
  $('map').innerHTML = svg;
  document.body.dataset.ready = '1';
})();
