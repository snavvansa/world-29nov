// v4 lead pictures: dark, high-contrast scenes on a 320 x 124 canvas with one big caption inside each,
// so the story reads from the picture alone at thumbnail size. The red tag sits over the top-left
// (about 36 units) and the status/source chips over the bottom 16 units: key marks stay between them.
(function () {
  const A = {};
  const frame = (inner) => `<svg viewBox="0 0 320 124" preserveAspectRatio="none">${inner}</svg>`;
  const caption = (x, y, text, size, fill, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" font-family="Liberation Sans" stroke="#000" stroke-width="3" paint-order="stroke">${text}</text>`;

  // ---- Spain: the 350-seat Congress as a hemicycle, the right bloc past the majority line ----
  A.spain = () => {
    const parties = [
      ['#c2185b', 10], ['#f2a900', 11], ['#e30613', 116], ['#9e9e9e', 27], ['#1d64c8', 132], ['#4fa3e0', 2], ['#5ab031', 52],
    ]; // Frente Amplio, ERC, PSOE, others (Bildu, Junts and the rest), PP, UPN, Vox = 350
    const rows = 8, cx = 160, cy = 104, r0 = 30, r1 = 66, sx = 1.55;
    const radii = [...Array(rows)].map((_, i) => r0 + (r1 - r0) * i / (rows - 1));
    const sumR = radii.reduce((a, b) => a + b, 0);
    const seats = [];
    let left = 350;
    radii.forEach((rad, i) => {
      const n = i === rows - 1 ? left : Math.round(350 * rad / sumR);
      left -= n;
      for (let k = 0; k < n; k++) {
        const a = Math.PI - Math.PI * (k + 0.5) / n;
        seats.push({ a, x: cx + sx * rad * Math.cos(a), y: cy - rad * Math.sin(a) });
      }
    });
    seats.sort((p, q) => q.a - p.a);
    const fill = [];
    parties.forEach(([c, n]) => { for (let i = 0; i < n; i++) fill.push(c); });
    const dots = seats.map((s, i) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="2.7" fill="${fill[i]}"/>`).join('');
    // the right bloc's 186 seats as a bar against the 176 line
    return frame(`<rect width="320" height="124" fill="#14213d"/>${dots}
      <line x1="160" y1="34" x2="160" y2="106" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2"/>
      ${caption(8, 62, 'PSOE', 13, '#ff5a5a', 'start')}${caption(8, 79, '116', 17, '#ff5a5a', 'start')}
      ${caption(312, 52, 'PP 132', 13, '#6ea8ff', 'end')}${caption(312, 68, 'Vox 52', 13, '#7fd856', 'end')}${caption(312, 82, 'UPN 2', 10, '#9cc9ef', 'end')}
      ${caption(160, 101, '186', 24, '#fff')}
      <text x="166" y="42" font-size="8.5" font-weight="700" fill="#fff">176 = majority</text>`);
  };

  // ---- Hormuz: night strait, three burning tankers where the Guards say mines hit ----
  A.hormuz = () => {
    const ship = (x, y, n, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="-14" rx="22" ry="16" fill="#ff6d00" opacity=".25"/>
      <path d="M-24 6 L19 6 L25 -2 L-19 -2 Z" fill="#a7b3bf" stroke="#000"/><rect x="-15" y="-8" width="11" height="6" fill="#d7dde3" stroke="#000" stroke-width=".6"/>
      <path d="M-4 -2 Q-13 -20 -3 -32 Q0 -20 6 -26 Q13 -12 5 -2 Z" fill="#ff6d00"/><path d="M-1 -3 Q-6 -14 0 -21 Q3 -13 4 -4 Z" fill="#ffea00"/>
      <circle cx="21" cy="-24" r="8" fill="#b3261e" stroke="#fff"/><text x="21" y="-20.5" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${n}</text></g>`;
    return frame(`<rect width="320" height="124" fill="#0b1d33"/>
      <path d="M0 0 L320 0 L320 40 Q270 50 226 44 Q190 38 160 50 Q120 62 70 46 Q35 38 0 44 Z" fill="#3b3326"/>
      <path d="M118 124 L130 100 Q142 82 162 80 Q178 78 182 92 Q190 104 216 106 Q262 108 320 100 L320 124 Z" fill="#3b3326"/>
      ${caption(300, 34, 'IRAN', 14, '#e8d9b0', 'end')}${caption(140, 114, 'OMAN', 11, '#e8d9b0', 'start')}
      <circle cx="164" cy="88" r="2.2" fill="#e8d9b0"/><text x="170" y="92" font-size="8.5" fill="#e8d9b0">Khasab</text>
      ${ship(112, 74, 1, 1.05)}${ship(266, 78, 2)}${ship(200, 66, 3)}
      ${caption(44, 96, 'MINES?', 15, '#ffd54f')}`);
  };

  // ---- Ukraine: the front line as it stands, offered as the ceasefire line ----
  A.ukraine = () => frame(`<rect width="320" height="124" fill="#1b2a3a"/>
      <path d="M0 30 L262 30 L250 50 L270 66 L246 84 L222 98 L160 110 L132 124 L0 124 Z" fill="#f2c94c"/>
      <path d="M0 30 L262 30 L250 50 L270 66 L246 84 L222 98 L160 110 L132 124 L0 124 Z" fill="#1f5fbf" opacity=".28"/>
      <path d="M262 30 L320 30 L320 124 L132 124 L160 110 L222 98 L246 84 L270 66 L250 50 Z" fill="#6b6f76"/>
      <path d="M262 30 L250 50 L270 66 L246 84 L222 98 L160 110 L132 124" fill="none" stroke="#fff" stroke-width="6"/>
      <path d="M262 30 L250 50 L270 66 L246 84 L222 98 L160 110 L132 124" fill="none" stroke="#b3261e" stroke-width="3.5" stroke-dasharray="8 4"/>
      ${caption(296, 64, 'RUSSIAN-', 10, '#fff')}${caption(296, 76, 'HELD', 10, '#fff')}
      <path d="M100 47 l3 7 l7 0 l-5.5 4.5 l2 7 l-6.5 -4.5 l-6.5 4.5 l2 -7 l-5.5 -4.5 l7 0 Z" fill="#b3261e" stroke="#fff"/>
      ${caption(114, 62, 'KYIV', 14, '#fff', 'start')}
      <circle cx="236" cy="54" r="3" fill="#111"/><text x="230" y="58" font-size="9.5" font-weight="700" text-anchor="end" fill="#111">Kharkiv</text>
      <circle cx="206" cy="92" r="3" fill="#111"/><text x="200" y="96" font-size="9.5" font-weight="700" text-anchor="end" fill="#111">Zaporizhzhia</text>
      <circle cx="58" cy="96" r="3" fill="#111"/><text x="64" y="100" font-size="9.5" font-weight="700" fill="#111">Odesa</text>
      ${caption(238, 82, 'CEASEFIRE LINE?', 12, '#fff', 'end')}`);

  window.ART = A;
})();
