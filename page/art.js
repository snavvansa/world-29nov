// Hand-drawn SVG pictures for the three leads and ten cards. Each returns an <svg> string.
// Leads are drawn on a 320 x 130 canvas, cards on 190 x 56.
(function () {
  const A = {};

  // ---- Spain: a 350-seat hemicycle coloured by party, worked out from the seat counts ----
  A.spain = () => {
    const parties = [
      ['Frente Amplio', 10, '#c2185b'], ['ERC', 11, '#f2a900'], ['PSOE', 116, '#e30613'],
      ['others', 27, '#9e9e9e'], ['PP', 132, '#1d64c8'], ['UPN', 2, '#4fa3e0'], ['Vox', 52, '#5ab031'],
    ];
    // 350 in all: the regional and smaller parties (Bildu 7, Junts 5 and the rest) are the grey "others"
    const seats = [];
    // the arc sits between the headline tag (top 34) and the chips (bottom 20): a flattened half-ellipse
    const rows = 8, cx = 160, cy = 106, r0 = 26, r1 = 66, sx = 1.5;
    // spread 350 seats over the arcs, more on the outer ones
    const radii = [...Array(rows)].map((_, i) => r0 + (r1 - r0) * i / (rows - 1));
    const sumR = radii.reduce((a, b) => a + b, 0);
    let left = 350;
    radii.forEach((rad, i) => {
      const n = i === rows - 1 ? left : Math.round(350 * rad / sumR);
      left -= n;
      for (let k = 0; k < n; k++) {
        const a = Math.PI - Math.PI * (k + 0.5) / n;
        seats.push({ a, x: cx + sx * rad * Math.cos(a), y: cy - rad * Math.sin(a) });
      }
    });
    seats.sort((p, q) => q.a - p.a); // left to right
    const fill = [];
    parties.forEach(p => { for (let i = 0; i < p[1]; i++) fill.push(p[2]); });
    let dots = '';
    seats.forEach((s, i) => { dots += `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="2.5" fill="${fill[i]}"/>`; });
    return `<svg viewBox="0 0 320 130" preserveAspectRatio="none">
      <rect width="320" height="130" fill="#fdf6e3"/>${dots}
      <line x1="160" y1="36" x2="160" y2="110" stroke="#111" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="6" y="64" font-size="13" font-weight="700" fill="#e30613">PSOE</text><text x="6" y="80" font-size="15" font-weight="700" fill="#e30613">116</text>
      <text x="314" y="56" font-size="12" font-weight="700" fill="#1d64c8" text-anchor="end">PP 132</text>
      <text x="314" y="71" font-size="12" font-weight="700" fill="#3d8f1f" text-anchor="end">Vox 52</text>
      <text x="314" y="86" font-size="9" font-weight="700" fill="#111" text-anchor="end">majority 176</text>
      <text x="160" y="100" font-size="22" font-weight="700" fill="#111" text-anchor="middle" font-family="Liberation Serif">186</text></svg>`;
  };

  // ---- Hormuz: coasts of Iran and Oman's Musandam, the three claimed mine strikes ----
  A.hormuz = () => {
    const fire = (x, y, n) => `<g transform="translate(${x},${y})">
      <path d="M-15 4 L13 4 L16 -1 L-12 -1 Z" fill="#222"/><rect x="-6" y="-6" width="9" height="5" fill="#444"/>
      <path d="M-3 -6 Q-9 -18 -2 -26 Q0 -17 4 -22 Q9 -12 3 -6 Z" fill="#ff7a00"/><path d="M-1 -7 Q-4 -15 0 -19 Q2 -13 3 -8 Z" fill="#ffd400"/>
      <circle cx="17" cy="-20" r="7.5" fill="#b3261e"/><text x="17" y="-16.5" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">${n}</text></g>`;
    return `<svg viewBox="0 0 320 130" preserveAspectRatio="none">
      <rect width="320" height="130" fill="#7fb3d5"/>
      <path d="M0 0 L320 0 L320 44 Q270 52 228 46 Q190 40 160 52 Q120 64 70 48 Q35 40 0 46 Z" fill="#e8d9b0" stroke="#8a7a50"/>
      <path d="M126 130 L136 104 Q146 84 164 82 Q178 80 182 94 Q190 106 216 108 Q262 110 320 102 L320 130 Z" fill="#e8d9b0" stroke="#8a7a50"/>
      <text x="300" y="40" font-size="14" font-weight="700" fill="#5b4a1e" text-anchor="end">IRAN</text>
      <text x="186" y="104" font-size="10" font-weight="700" fill="#5b4a1e">OMAN</text>
      <text x="150" y="99" font-size="8.5" fill="#5b4a1e">Khasab</text><circle cx="160" cy="90" r="2.2" fill="#5b4a1e"/>
      <text x="8" y="70" font-size="9.5" font-weight="700" fill="#0b2e4a">Persian Gulf</text>
      ${fire(126, 92, 1)}${fire(262, 90, 2)}${fire(206, 78, 3)}</svg>`;
  };

  // ---- Ukraine: a frozen front line from Kharkiv to Kherson ----
  A.ukraine = () => `<svg viewBox="0 0 320 130" preserveAspectRatio="none">
      <rect width="320" height="130" fill="#e9eef5"/>
      <path d="M0 30 L262 30 L250 50 L270 66 L246 86 L222 100 L160 112 L130 130 L0 130 Z" fill="#ffd500" opacity=".5"/>
      <path d="M262 30 L320 30 L320 130 L130 130 L160 112 L222 100 L246 86 L270 66 L250 50 Z" fill="#c9cfd8"/>
      <path d="M262 30 L250 50 L270 66 L246 86 L222 100 L160 112 L130 130" fill="none" stroke="#b3261e" stroke-width="4" stroke-dasharray="9 5"/>
      <text x="296" y="58" font-size="10.5" font-weight="700" fill="#444" text-anchor="middle">RUSSIAN-</text>
      <text x="296" y="70" font-size="10.5" font-weight="700" fill="#444" text-anchor="middle">HELD</text>
      <circle cx="100" cy="52" r="4.5" fill="#111"/><text x="108" y="57" font-size="13" font-weight="700">Kyiv</text>
      <circle cx="236" cy="56" r="3" fill="#111"/><text x="230" y="60" font-size="9.5" text-anchor="end">Kharkiv</text>
      <circle cx="206" cy="94" r="3" fill="#111"/><text x="200" y="98" font-size="9.5" text-anchor="end">Zaporizhzhia</text>
      <circle cx="60" cy="98" r="3" fill="#111"/><text x="66" y="102" font-size="9.5">Odesa</text>
      <text x="88" y="84" font-size="10.5" font-weight="700" fill="#b3261e">freeze the line here?</text></svg>`;

  // ---- cards (190 x 56) ----
  const sky = (c) => `<rect width="190" height="56" fill="${c}"/>`;
  A.swiss = () => {
    const bars = [['Arms exports', 54.3, 1], ['Pension VAT', 44.8, 0], ['Couples tax', 41.1, 0], ['Fireworks ban', 59.8, 1]];
    let g = '';
    bars.forEach((b, i) => {
      const y = 22 + i * 8.4, w = b[1] * 1.0;
      g += `<rect x="64" y="${y}" width="100" height="6.6" fill="#ddd"/><rect x="64" y="${y}" width="${w}" height="6.6" fill="${b[2] ? '#2e7d32' : '#b3261e'}"/>
            <text x="61" y="${y + 6}" font-size="7" text-anchor="end">${b[0]}</text><text x="186" y="${y + 6}" font-size="7.5" font-weight="700" text-anchor="end" fill="${b[2] ? '#2e7d32' : '#b3261e'}">${b[2] ? 'YES' : 'NO'}</text>`;
    });
    return `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#f4f4f4')}<line x1="114" y1="20" x2="114" y2="56" stroke="#111" stroke-dasharray="2 1"/>${g}</svg>`;
  };
  A.davis = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#1565c0')}
      <rect x="0" y="40" width="190" height="16" fill="#c0603a"/><line x1="0" y1="44" x2="190" y2="44" stroke="#fff"/>
      <path d="M118 16 h26 v6 q0 12 -13 14 q-13 -2 -13 -14 Z" fill="#c9a227"/><rect x="127" y="36" width="8" height="5" fill="#c9a227"/><rect x="122" y="40" width="18" height="4" fill="#8d6e1f"/>
      <circle cx="160" cy="30" r="7" fill="#d4e157"/><path d="M154 27 q6 4 12 0" stroke="#fff" fill="none"/>
      <rect x="64" y="22" width="10" height="16" fill="#009246"/><rect x="74" y="22" width="10" height="16" fill="#fff"/><rect x="84" y="22" width="10" height="16" fill="#ce2b37"/>
      <text x="98" y="35" font-size="13" font-weight="700" fill="#fff">2\u20131</text></svg>`;
  A.f1 = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#20252b')}
      <rect x="0" y="40" width="190" height="16" fill="#555"/><path d="M0 47 h190" stroke="#fff" stroke-dasharray="10 8"/>
      <g transform="translate(78,30)"><path d="M0 8 L10 2 L44 2 L58 6 L60 10 L0 10 Z" fill="#00a19b"/><rect x="40" y="-2" width="6" height="6" fill="#111"/><rect x="-4" y="0" width="8" height="10" fill="#111"/>
      <circle cx="10" cy="11" r="5" fill="#111"/><circle cx="48" cy="11" r="5" fill="#111"/></g>
      
      <text x="70" y="27" font-size="9" font-weight="700" fill="#fff">1 ANT \u00b7 2 RUS \u00b7 3 PIA</text></svg>`;
  A.gaza = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#e6dcc8')}
      <rect x="0" y="44" width="190" height="12" fill="#bba67f"/>
      <rect x="100" y="26" width="14" height="18" fill="#9e9e9e"/><rect x="116" y="20" width="10" height="24" fill="#8d8d8d"/><path d="M128 44 v-12 l6 -4 l5 6 v10 Z" fill="#7a7a7a"/>
      ${[0, 1, 2].map(i => `<g transform="translate(${146 + i * 13},28)"><circle cx="4" cy="2" r="3.5" fill="#4a90d9"/><rect x="1" y="6" width="7" height="11" fill="#556b2f"/></g>`).join('')}
      <text x="160" y="24" font-size="7" font-weight="700" fill="#1f4e8c" text-anchor="middle">ISF</text></svg>`;
  A.bangla = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#f0e0d0')}
      <rect x="0" y="44" width="190" height="12" fill="#777"/>
      <rect x="86" y="38" width="44" height="7" rx="3" fill="#6d4c2f"/><path d="M140 44 q4 -16 9 -2 q3 -10 7 0 Z" fill="#ff7a00"/>
      ${[0, 1, 2, 3].map(i => `<g transform="translate(${70 + i * 30},${i % 2 ? 18 : 20})"><circle cx="4" cy="3" r="3.5" fill="#5d4037"/><rect x="1" y="7" width="7" height="12" fill="${i % 2 ? '#006a4e' : '#333'}"/></g>`).join('')}
      <rect x="150" y="8" width="30" height="18" fill="#006a4e"/><circle cx="163" cy="17" r="5.5" fill="#f42a41"/></svg>`;
  A.miners = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#d9c7a5')}
      <path d="M60 56 L95 16 L130 56 Z" fill="#5d4c3a"/><path d="M88 56 v-14 a7 7 0 0 1 14 0 v14 Z" fill="#111"/>
      <path d="M140 46 h34 v-12 h-14 l-4 -6 h-16 Z" fill="#8d6e63"/><circle cx="148" cy="47" r="4" fill="#222"/><circle cx="168" cy="47" r="4" fill="#222"/>
      <text x="160" y="22" font-size="14" font-weight="700" fill="#b3261e" text-anchor="middle">11</text></svg>`;
  A.yemen = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#f5e9d0')}
      <rect x="0" y="44" width="190" height="12" fill="#d8b779"/>
      <path d="M80 18 L150 30" stroke="#666" stroke-width="2" stroke-dasharray="4 3"/><path d="M150 30 l-7 -5 l1 8 Z" fill="#666"/>
      <g transform="translate(150,40)"><circle r="8" fill="#ff7a00"/><circle r="4" fill="#ffd400"/></g>
      <path d="M64 20 l14 -3 l3 2 l-14 3 Z" fill="#455a64"/>
      <text x="150" y="16" font-size="11" font-weight="700" fill="#b3261e" text-anchor="middle">16</text></svg>`;
  A.storm = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#5c6b7a')}
      <path d="M70 22 a10 10 0 0 1 18 -8 a13 13 0 0 1 24 2 a9 9 0 0 1 4 17 h-44 a8 8 0 0 1 -2 -11 Z" fill="#cfd8dc"/>
      <path d="M100 33 l-6 10 h6 l-4 10 l12 -14 h-6 l4 -6 Z" fill="#ffd400"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${128 + i * 8}" y1="20" x2="${124 + i * 8}" y2="44" stroke="#bbdefb" stroke-width="1.5"/>`).join('')}
      <path d="M0 50 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V56 H0 Z" fill="#37474f"/></svg>`;
  A.cygnus = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#0d1b3e')}
      ${[[70, 10], [100, 6], [176, 14], [130, 4], [84, 30]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1" fill="#fff"/>`).join('')}
      <rect x="140" y="10" width="7" height="32" fill="#eceff1"/><path d="M140 10 l3.5 -7 l3.5 7 Z" fill="#eceff1"/>
      <path d="M140 42 l-3 6 h13 l-3 -6 Z" fill="#90a4ae"/><path d="M139 48 q4.5 10 9 0 Z" fill="#ff9800"/>
      <rect x="0" y="50" width="190" height="6" fill="#263238"/></svg>`;
  A.bondi = () => `<svg viewBox="0 0 190 56" preserveAspectRatio="none">${sky('#4fc3f7')}
      <rect x="0" y="38" width="190" height="18" fill="#f2d39b"/><path d="M0 38 q12 -4 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="#0288d1"/>
      <g transform="translate(150,26)"><path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#c9a227" stroke="#7b5e12"/><circle r="4" fill="#b3261e"/></g>
      <path d="M144 2 l6 12 l6 -12" stroke="#1565c0" stroke-width="3" fill="none"/></svg>`;

  window.ART = A;
})();
