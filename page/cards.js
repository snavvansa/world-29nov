// v3 card pictures: bold, high-contrast scenes on a 160 x 62 canvas, drawn to be read at thumbnail size.
// The big figure for each card (e.g. "11 KILLED") is laid over the picture by build.js, bottom-left,
// so every scene keeps its left-bottom corner quiet and puts its subject on the right half.
(function () {
  const C = {};
  const bg = (top, bottom) => `<defs><linearGradient id="g${top.slice(1)}${bottom.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="160" height="62" fill="url(#g${top.slice(1)}${bottom.slice(1)})"/>`;
  const svg = (inner) => `<svg viewBox="0 0 160 62" preserveAspectRatio="none">${inner}</svg>`;

  // Swiss ballot: a ballot box with the white cross, a YES slip going in
  C.swiss = () => svg(`${bg('#c62828', '#7f1010')}
    <rect x="98" y="26" width="46" height="32" rx="3" fill="#fff"/><rect x="112" y="33" width="18" height="18" fill="#d52b1e"/>
    <rect x="119" y="36" width="4" height="12" fill="#fff"/><rect x="115" y="40" width="12" height="4" fill="#fff"/>
    <rect x="108" y="24" width="26" height="3" fill="#333"/>
    <g transform="rotate(-12 80 16)"><rect x="66" y="6" width="28" height="20" fill="#fffde7" stroke="#333"/><text x="80" y="20" font-size="10" font-weight="700" text-anchor="middle" fill="#2e7d32">JA</text></g>`);

  // Davis Cup: the silver bowl, an Italian flag and a tennis ball
  C.davis = () => svg(`${bg('#0d47a1', '#062a63')}
    <path d="M100 10 h44 q0 22 -22 26 q-22 -4 -22 -26 Z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="1.5"/>
    <rect x="117" y="36" width="10" height="8" fill="#b0bec5"/><rect x="108" y="44" width="28" height="6" rx="2" fill="#78909c"/>
    <rect x="62" y="6" width="9" height="15" fill="#009246"/><rect x="71" y="6" width="9" height="15" fill="#fff"/><rect x="80" y="6" width="9" height="15" fill="#ce2b37"/>
    <circle cx="150" cy="52" r="7" fill="#d4e157"/><path d="M144 49 q6 5 12 0" stroke="#fff" fill="none" stroke-width="1.2"/>`);

  // Qatar GP: a silver-green car crossing the chequered line under floodlights
  C.f1 = () => svg(`${bg('#1a1f3a', '#0b0d18')}
    <circle cx="20" cy="8" r="3" fill="#fff59d"/><circle cx="60" cy="6" r="3" fill="#fff59d"/>
    <rect x="0" y="40" width="160" height="22" fill="#424242"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${128 + (i % 2) * 6}" y="${40 + i * 5.5}" width="6" height="5.5" fill="#fff"/><rect x="${134 - (i % 2) * 6}" y="${40 + i * 5.5}" width="6" height="5.5" fill="#111"/>`).join('')}
    <g transform="translate(66,32)"><path d="M0 10 L12 3 L48 3 L62 8 L64 12 L0 12 Z" fill="#00a19b"/><rect x="44" y="-2" width="7" height="6" fill="#111"/><rect x="-5" y="1" width="9" height="11" fill="#111"/>
    <circle cx="12" cy="13" r="5.5" fill="#111"/><circle cx="52" cy="13" r="5.5" fill="#111"/></g>`);

  // Gaza: blue-helmeted troops walking past ruins
  C.gaza = () => svg(`${bg('#f2d7a7', '#d9b77a')}
    <path d="M60 50 v-18 l8 -6 l6 8 v16 Z" fill="#8d8d8d"/><rect x="76" y="22" width="14" height="28" fill="#9e9e9e"/><rect x="79" y="26" width="3" height="4" fill="#555"/><rect x="84" y="34" width="3" height="4" fill="#555"/>
    <rect x="0" y="50" width="160" height="12" fill="#b08d57"/>
    ${[0, 1, 2].map((i) => `<g transform="translate(${104 + i * 17},26)"><ellipse cx="5" cy="3" rx="5.5" ry="3.5" fill="#1e88e5"/><circle cx="5" cy="7" r="3.5" fill="#8d6e63"/><rect x="0.5" y="11" width="9" height="13" fill="#556b2f"/></g>`).join('')}`);

  // Bangladesh: a road barricade on fire, flags of the rival camps
  C.bangla = () => svg(`${bg('#3e2723', '#1b0f0c')}
    <rect x="0" y="48" width="160" height="14" fill="#555"/>
    <rect x="88" y="40" width="56" height="9" rx="4" fill="#6d4c2f"/>
    <path d="M100 42 q4 -24 12 -6 q3 -16 9 -1 q5 -14 8 2 Z" fill="#ff6d00"/><path d="M108 42 q3 -12 7 -2 q3 -8 6 1 Z" fill="#ffd600"/>
    <rect x="146" y="10" width="2" height="38" fill="#ddd"/><rect x="148" y="10" width="12" height="9" fill="#006a4e"/><circle cx="154" cy="14.5" r="3" fill="#f42a41"/>`);

  // Balochistan: a coal mine mouth in a brown hillside, an empty truck
  C.miners = () => svg(`${bg('#6d5a44', '#3e3226')}
    <path d="M70 62 L112 14 L156 62 Z" fill="#4e3b2a"/><path d="M104 62 v-16 a8 8 0 0 1 16 0 v16 Z" fill="#000"/>
    <rect x="102" y="44" width="20" height="3" fill="#8d6e63"/>
    <circle cx="140" cy="12" r="6" fill="#ffcc80"/>`);

  // Yemen: a jet over a burst on a ridge
  C.yemen = () => svg(`${bg('#ffcc80', '#e0a050')}
    <path d="M0 62 L40 46 L80 52 L120 40 L160 48 V62 Z" fill="#a0784a"/>
    <g transform="translate(124,40)"><circle r="11" fill="#ff6d00"/><circle r="6" fill="#ffea00"/></g>
    <path d="M70 12 l26 -4 l4 3 l-26 5 Z M84 9 l-6 -6 h4 l9 5 Z" fill="#37474f"/>
    <path d="M100 12 L122 34" stroke="#37474f" stroke-width="1.5" stroke-dasharray="3 2"/>`);

  // Storm Argos: black cloud, lightning, rain over a ferry stuck in port
  C.storm = () => svg(`${bg('#37474f', '#1c262b')}
    <path d="M80 22 a11 11 0 0 1 20 -9 a14 14 0 0 1 26 2 a10 10 0 0 1 4 19 h-48 a9 9 0 0 1 -2 -12 Z" fill="#90a4ae"/>
    <path d="M112 34 l-7 11 h7 l-5 12 l14 -16 h-7 l5 -7 Z" fill="#ffeb3b"/>
    ${[0, 1, 2, 3, 4].map((i) => `<line x1="${132 + i * 6}" y1="34" x2="${128 + i * 6}" y2="56" stroke="#b3e5fc" stroke-width="1.5"/>`).join('')}
    <path d="M0 56 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V62 H0 Z" fill="#0d47a1"/>`);

  // Cygnus XL: Falcon 9 climbing into a night sky
  C.cygnus = () => svg(`${bg('#0a1a3c', '#02060f')}
    ${[[40, 8], [70, 18], [100, 6], [150, 20], [20, 22], [88, 30]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="1" fill="#fff"/>`).join('')}
    <rect x="122" y="6" width="8" height="34" fill="#eceff1"/><path d="M122 6 l4 -6 l4 6 Z" fill="#eceff1"/><rect x="122" y="18" width="8" height="2" fill="#263238"/>
    <path d="M121 40 q5 22 10 0 Z" fill="#ff9800"/><path d="M123 40 q3 12 6 0 Z" fill="#ffeb3b"/>`);

  // Bondi: the Cross of Valour medal on its ribbon over a beach
  C.bondi = () => svg(`${bg('#4fc3f7', '#0288d1')}
    <rect x="0" y="46" width="160" height="16" fill="#f2d39b"/>
    <path d="M110 0 l10 22 l10 -22" fill="#8e1b1b"/><path d="M114 0 l6 13 l6 -13" fill="#c62828"/>
    <g transform="translate(120,34)"><path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#ffd54f" stroke="#8d6e00"/><circle r="4" fill="#b3261e"/></g>`);

  // Shenzhou-23: the scorched capsule under its striped parachute over the steppe
  C.shenzhou = () => svg(`${bg('#283593', '#7986cb')}
    <rect x="0" y="50" width="160" height="12" fill="#c5a572"/>
    <path d="M96 22 q24 -26 48 0 Z" fill="#fff"/><path d="M108 22 q12 -24 12 0 M120 22 q0 -24 12 0" fill="#e53935"/>
    <line x1="96" y1="22" x2="117" y2="38" stroke="#fff" stroke-width=".8"/><line x1="144" y1="22" x2="123" y2="38" stroke="#fff" stroke-width=".8"/>
    <path d="M112 38 h16 l4 12 h-24 Z" fill="#5d4037"/><rect x="117" y="41" width="6" height="4" fill="#ffcc80"/>`);

  // Sudan: a burnt-out vehicle on a market road, drone above
  C.sudan = () => svg(`${bg('#ffb74d', '#e08a2a')}
    <rect x="0" y="48" width="160" height="14" fill="#a1887f"/>
    <path d="M96 48 v-10 h26 l8 6 h10 v4 Z" fill="#3e2723"/><circle cx="104" cy="49" r="4" fill="#111"/><circle cx="132" cy="49" r="4" fill="#111"/>
    <path d="M108 38 q-4 -16 6 -24 q2 10 8 6 q2 10 -4 18 Z" fill="#555" opacity=".7"/>
    <g transform="translate(132,10)"><rect x="-10" y="-1.5" width="20" height="3" fill="#263238"/><rect x="-3" y="-3" width="6" height="6" fill="#263238"/></g>`);

  // Ecuador: the Andes over Quito, a ballot going into a box in the flag's colours
  C.ecuador = () => svg(`${bg('#81d4fa', '#e1f5fe')}
    <path d="M40 62 L78 18 L96 36 L118 10 L160 62 Z" fill="#5d7a4a"/><path d="M112 17 L118 10 L124 18 L120 16 L116 19 Z" fill="#fff"/>
    <rect x="104" y="36" width="44" height="26" fill="#ffdd00"/><rect x="104" y="49" width="44" height="7" fill="#034ea2"/><rect x="104" y="56" width="44" height="6" fill="#ed1c24"/>
    <rect x="114" y="34" width="24" height="3" fill="#333"/>
    <g transform="rotate(8 126 22)"><rect x="116" y="12" width="20" height="16" fill="#fff" stroke="#333"/><path d="M120 20 l3 3 l7 -7" stroke="#2e7d32" stroke-width="2" fill="none"/></g>`);

  window.CARDS = C;
})();
