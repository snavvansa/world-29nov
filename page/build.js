// Lays the page out from DAY (data.js), ART (art.js) and WORLD (world.js).
// Story count, region bar and map pins are all computed from the same list, so they cannot disagree.
(function () {
  const D = window.DAY, $ = (id) => document.getElementById(id);
  const NAMES = { eu: 'EUROPE', me: 'MIDDLE EAST', as: 'ASIA', af: 'AFRICA', am: 'AMERICAS', oc: 'OCEANIA', wd: 'MARKETS' };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // number every story in reading order: leads, cards, briefs
  const all = [...D.leads, ...D.cards, ...D.briefs];
  all.forEach((s, i) => { s.no = i + 1; });
  const counts = {};
  all.forEach((s) => { counts[s.r] = (counts[s.r] || 0) + 1; });
  const regionsUsed = Object.keys(NAMES).filter((r) => counts[r]);
  const places = regionsUsed.filter((r) => r !== 'wd').length;

  $('kick').textContent = `${all.length} STORIES \u00b7 ${places} REGIONS \u00b7 EVERY ONE DATED 29 NOV 2026`;
  $('date').textContent = D.date;
  $('deck').textContent = D.deck;

  $('nums').innerHTML = D.nums.map((n) => `<div class="num ${n.r}"><div class="v">${esc(n.v)}${n.badge ? `<i>${n.badge}</i>` : ''}</div><div class="l">${esc(n.l)}</div></div>`).join('');

  $('regions').innerHTML = regionsUsed.filter((r) => r !== 'wd').map((r) => `<div class="${r}" style="flex:${counts[r] + 3}">${NAMES[r]} ${counts[r]}</div>`).join('');

  $('tl').innerHTML = `<div class="k">29 NOV \u00b7 UTC</div>` + D.timeline.map((x) => `<span><b>${x[0]}</b>${esc(x[1])}</span>`).join('');

  $('leads').innerHTML = D.leads.map((s) => `<div class="lead ${s.r}">${window.ART[s.id]()}
      <div class="tag">${esc(s.tag)}</div><div class="st${/CLAIM/.test(s.status) ? ' claim' : ''}">${esc(s.status)}</div><div class="src">${esc(s.src)}</div>
      <div class="where"><span class="n ${s.r}">${s.no}</span>${esc(s.where)}</div>
      <h2>${esc(s.h)}</h2><p>${esc(s.p)}</p></div>`).join('');

  $('cards').innerHTML = D.cards.map((s) => `<div class="card ${s.r}"><div class="pic">${window.ART[s.id]()}<div class="ct">${esc(s.tag)}</div><div class="cs">${esc(s.src)}</div></div>
      <div class="w">${s.no} \u00b7 ${esc(s.where)}</div>
      <h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join('');

  $('moreh').textContent = `ALSO ON 29 NOVEMBER \u2014 ${D.briefs.length} MORE DATED STORIES`;
  $('briefs').innerHTML = D.briefs.map((s) => `<li><span class="n ${s.r}">${s.no}</span>${esc(s.t)} <b>(${esc(s.s)})</b></li>`).join('');

  $('check').innerHTML = `<div class="t">DATE<br>CHECK</div><div class="b"><strong>Left out, not 29 Nov:</strong> ${D.check.out.map(esc).join(' \u00b7 ')}.<br><strong>Not yet happened:</strong> ${D.check.notYet.map(esc).join(' \u00b7 ')}. Iran\u2019s tanker claim and Russia\u2019s drone count are shown as claims.</div>`;

  // ---- locator map, equirectangular ----
  const W = 312, H = 192, LON0 = -130, LON1 = 180, LAT0 = 74, LAT1 = -56, TOP = 14;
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
