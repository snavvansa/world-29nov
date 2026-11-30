// Every story on the page, with where it happened (lon, lat) for the locator map.
// Each item was checked to be an event of Sunday 29 November 2026 (any time zone), or first reported that day.
// r = region: we Western Europe, ee Eastern Europe & Russia, me Middle East, sa South Asia, ea East Asia,
//     se South-east Asia, af Africa, na North America, la Latin America, oc Oceania, wd worldwide (no pin)
// f = field, st = how sure: OFFICIAL (an authority's own result or statement), CONFIRMED (several outlets),
//     REPORTED (one outlet or agency), CLAIM (one side's word, not verified)
window.DAY = {
  date: 'Sunday 29 November 2026',
  deck: 'Spain swings right \u00b7 Iran says 3 tankers hit mines in Hormuz \u00b7 Zelensky offers a front-line ceasefire \u00b7 Italy win a 4th Davis Cup',

  nums: [
    { v: '186', l: 'of 350 seats for Spain\u2019s right (PP+Vox+UPN)', r: 'we' },
    { v: '3', l: 'tankers Iran\u2019s Guards say hit mines in Hormuz', r: 'me', badge: 'CLAIM' },
    { v: '54.3%', l: 'Swiss yes to looser arms-export rules', r: 'we' },
    { v: '11', l: 'coal miners shot dead in Balochistan', r: 'sa' },
    { v: '14', l: 'civilians killed by drones in West Kordofan', r: 'af' },
    { v: '189', l: 'days in orbit for Shenzhou-23 crew, home 21:21 UTC', r: 'ea' },
  ],

  leads: [
    {
      id: 'spain', r: 'we', f: 'election', tag: 'SPAIN VOTES RIGHT', where: 'MADRID \u00b7 GENERAL ELECTION', lon: -3.7, lat: 40.4,
      st: 'OFFICIAL', src: 'EFE \u00b7 Interior Ministry',
      h: 'PP wins; with Vox the right holds 186 of 350 seats',
      p: 'PP 132, PSOE 116, Vox 52, Frente Amplio 10; 176 is a majority. Record turnout near 80%. S\u00e1nchez concedes: \u201ca sad night\u201d.',
    },
    {
      id: 'hormuz', r: 'me', f: 'war', tag: 'HORMUZ: 3 TANKERS', where: 'STRAIT OF HORMUZ \u00b7 IRAN WAR', lon: 56.3, lat: 26.6,
      st: 'CLAIM', src: 'Iran Intl \u00b7 IRGC',
      h: 'Iran\u2019s Guards say 3 tankers hit mines and burned',
      p: 'One, they say, a supertanker with 2m+ barrels near Oman\u2019s Khasab. Ships unnamed; no shipping authority has confirmed it.',
    },
    {
      id: 'ukraine', r: 'ee', f: 'diplomacy', tag: 'UKRAINE: TRUCE OFFER', where: 'KYIV \u00b7 WAR & DIPLOMACY', lon: 30.5, lat: 50.45,
      st: 'CONFIRMED', src: 'Kyiv Independent \u00b7 Al Jazeera',
      h: 'Zelensky: ready for a ceasefire on today\u2019s front line',
      p: '\u201cA very big compromise,\u201d he says, and rejects any US-brokered deal that makes Ukraine pay. Air strikes go on both ways.',
    },
  ],

  // fig = the big figure laid over each card's picture
  cards: [
    { id: 'swiss', r: 'we', f: 'vote', tag: 'SWISS VOTE', fig: '54.3% YES', st: 'OFFICIAL', where: 'SWITZERLAND', lon: 7.45, lat: 46.95, src: 'swissinfo',
      h: 'Arms exports eased; VAT rise fails', p: 'VAT 55.2% no; fireworks ban 59.8% yes.' },
    { id: 'davis', r: 'we', f: 'sport', tag: 'DAVIS CUP', fig: '2\u20131', st: 'CONFIRMED', where: 'BOLOGNA', lon: 11.34, lat: 44.49, src: 'ATP',
      h: 'Italy beat Spain for a 4th title', p: 'Musetti/Vavassori win the doubles.' },
    { id: 'f1', r: 'me', f: 'sport', tag: 'QATAR GP', fig: 'P1 ANT', st: 'CONFIRMED', where: 'LUSAIL, QATAR', lon: 51.45, lat: 25.49, src: 'Formula 1',
      h: 'Antonelli wins by 31.5 s', p: 'Russell 2nd, Piastri 3rd.' },
    { id: 'gaza', r: 'me', f: 'diplomacy', tag: 'GAZA FORCE', fig: 'PILOT OK', st: 'OFFICIAL', where: 'ISRAEL \u00b7 GAZA', lon: 34.45, lat: 31.45, src: 'The National',
      h: 'Israel lets in first ISF troops', p: '\u201cNo rebuilding till Hamas disarms\u201d' },
    { id: 'shenzhou', r: 'ea', f: 'space', tag: 'SHENZHOU-23', fig: 'LANDED', st: 'OFFICIAL', where: 'INNER MONGOLIA', lon: 101.0, lat: 41.6, src: 'Xinhua',
      h: 'Crew home with first Pakistani astronaut', p: '21:21 UTC (05:21 Mon, Beijing)' },
    { id: 'sudan', r: 'af', f: 'war', tag: 'SUDAN', fig: '14 KILLED', st: 'REPORTED', where: 'W. KORDOFAN', lon: 28.4, lat: 11.5, src: 'AFP \u00b7 The Hindu',
      h: 'Drones hit a market road, a caf\u00e9', p: 'Monitors blame army; it denies it.' },
    { id: 'miners', r: 'sa', f: 'terror', tag: 'PAKISTAN', fig: '11 KILLED', st: 'CONFIRMED', where: 'KOHLU, BALOCHISTAN', lon: 69.25, lat: 29.9, src: 'Reuters',
      h: 'Gunmen kill coal miners', p: 'Pulled off trucks; no claim yet.' },
    { id: 'bangla', r: 'sa', f: 'unrest', tag: 'BANGLADESH', fig: '2 DEAD', st: 'OFFICIAL', where: 'SHARIATPUR', lon: 90.3, lat: 23.2, src: 'Al Jazeera \u00b7 AFP',
      h: 'Clashes over Hasina\u2019s return vow', p: 'Awami League lockdown.' },
    { id: 'ecuador', r: 'la', f: 'election', tag: 'ECUADOR', fig: 'RE-ELECTED', st: 'CONFIRMED', where: 'QUITO', lon: -78.5, lat: -0.2, src: 'CNE \u00b7 El Comercio',
      h: 'Quito re-elects mayor Pabel Mu\u00f1oz', p: '39.8% in local polls; turnout 80%+.' },
    { id: 'storm', r: 'we', f: 'weather', tag: 'STORM ARGOS', fig: 'RED ALERT', st: 'OFFICIAL', where: 'ATHENS \u00b7 CYPRUS', lon: 23.7, lat: 37.98, src: 'Kathimerini',
      h: 'Gales and snow halt ferries', p: 'Hail floods Famagusta, Cyprus.' },
    { id: 'cygnus', r: 'na', f: 'space', tag: 'ISS CARGO', fig: 'LIFT-OFF', st: 'OFFICIAL', where: 'FLORIDA', lon: -80.6, lat: 28.5, src: 'NASA',
      h: 'Falcon 9 sends Cygnus to ISS', p: 'NG-25 lifts off 15:47 UTC.' },
    { id: 'bondi', r: 'oc', f: 'honours', tag: 'BONDI HERO', fig: 'VALOUR', st: 'OFFICIAL', where: 'AUSTRALIA', lon: 149.1, lat: -35.3, src: 'Al Jazeera',
      h: 'Cross of Valour for Ahmed al-Ahmed', p: 'He disarmed a Bondi gunman.' },
  ],

  // one-line briefs: text (source)
  briefs: [
    { r: 'ee', f: 'war', lon: 37.6, lat: 55.75, t: 'Russia claims 1,017 drones downed, a village taken', s: 'Al Jazeera' },
    { r: 'ee', f: 'war', lon: 35.1, lat: 47.8, t: 'Zaporizhzhia: girl, 14, saved; her mother killed', s: 'AP' },
    { r: 'ee', f: 'war', lon: 36.25, lat: 50.0, t: 'Kharkiv: strike sets a post office on fire', s: 'Kyiv Independent' },
    { r: 'ee', f: 'diplomacy', lon: 39.5, lat: 57.5, t: 'Kremlin: Europe is hindering peace efforts', s: 'Reuters' },
    { r: 'we', f: 'unrest', lon: 19.8, lat: 41.3, t: 'Albania: 2nd day of clashes, PM told to go', s: 'Euronews' },
    { r: 'we', f: 'sport', lon: -0.3, lat: 51.45, t: 'Rugby: France beat South Africa 40\u201334', s: 'AFP' },
    { r: 'we', f: 'sport', lon: -2.2, lat: 53.0, t: 'Arsenal 2\u20132 Man City; Everton 1\u20131 Liverpool', s: 'BBC' },
    { r: 'we', f: 'religion', lon: 12.45, lat: 41.9, t: 'Pope Leo opens Advent with plea for peace', s: 'Vatican' },
    { r: 'me', f: 'war', lon: 34.3, lat: 31.3, t: 'Gaza strike kills 1; West Bank man shot dead', s: 'AP' },
    { r: 'me', f: 'politics', lon: 34.8, lat: 32.3, t: 'Netanyahu\u2013Eisenkot unity talks: big gaps', s: 'ToI' },
    { r: 'me', f: 'war', lon: 44.2, lat: 15.35, t: 'Saudi-led coalition says it hit 16 Houthi targets', s: 'Al Jazeera' },
    { r: 'me', f: 'energy', lon: 46.7, lat: 24.7, t: 'OPEC+ puts off 2027 output baselines', s: 'CNBC' },
    { r: 'me', f: 'markets', lon: 50.0, lat: 22.0, t: 'Saudi TASI +0.86% to 10,009', s: 'Argaam' },
    { r: 'se', f: 'war', lon: 96.0, lat: 21.0, t: 'Myanmar: opposition says air strikes killed 70+', s: 'AP' },
    { r: 'ea', f: 'diplomacy', lon: 116.4, lat: 39.9, t: 'Beijing on Taiwan vote: \u201creunification\u201d unstoppable', s: 'Al Jazeera' },
    { r: 'se', f: 'security', lon: 117.8, lat: 15.2, t: 'Chinese air and sea patrols at Scarborough Shoal', s: 'Bloomberg' },
    { r: 'ea', f: 'space', lon: 111.6, lat: 38.0, t: 'Long March-6C puts 4 satellites in orbit', s: 'Xinhua' },
    { r: 'ea', f: 'politics', lon: 139.7, lat: 35.7, t: 'Japan: \u00a530m donation claim hits PM Takaichi', s: 'Xinhua' },
    { r: 'sa', f: 'health', lon: 77.2, lat: 28.6, t: 'Modi\u2019s monthly radio talk targets drug abuse', s: 'The Hindu' },
    { r: 'sa', f: 'weather', lon: 88.5, lat: 17.0, t: 'Bay of Bengal low may become Cyclone Kani', s: 'IMD' },
    { r: 'se', f: 'disaster', lon: 116.0, lat: 5.9, t: 'Malaysia floods: 1,619 still in relief centres', s: 'Bernama' },
    { r: 'af', f: 'election', lon: -13.7, lat: 9.5, t: 'Guinea holds its first regional council vote', s: 'Madar' },
    { r: 'af', f: 'health', lon: 45.3, lat: 2.05, t: 'Somalia starts polio drive for 1.4m children', s: 'Xinhua' },
    { r: 'af', f: 'crime', lon: 36.9, lat: 0.0, t: 'Kenya: conservancy boss held over tusks, lion skin', s: 'AP' },
    { r: 'la', f: 'election', lon: -79.9, lat: -2.2, t: 'Guayaquil: Cynthia Viteri claims mayoral win', s: 'Teleamazonas' },
    { r: 'la', f: 'economy', lon: -47.9, lat: -15.8, t: 'Brazil: Lula vows investment above 20% of GDP', s: 'CNN Brasil' },
    { r: 'la', f: 'energy', lon: -59.0, lat: -51.7, t: 'Argentina loses bid to stop Falklands oil drilling', s: 'Al Jazeera' },
    { r: 'na', f: 'politics', lon: -75.7, lat: 45.4, t: 'Canada: Carney to whip vote on budget bill C-39', s: 'CTV News' },
    { r: 'na', f: 'sport', lon: -118.3, lat: 33.95, t: 'NFL: Patriots rout Chargers 35\u201310', s: 'Chargers.com' },
    { r: 'na', f: 'culture', lon: -112.0, lat: 38.5, t: 'Hunger Games prequel wins Thanksgiving: $83.6m', s: 'Forbes' },
    { r: 'oc', f: 'sport', lon: 172.6, lat: -43.5, t: 'Cricket: NZ lead India by 243 after day 3', s: 'ICC' },
    { r: 'wd', f: 'markets', lon: null, lat: null, t: 'Bitcoin near $60,000, down 22% in a month', s: 'Investing.com' },
  ],

  // reported times, UTC, each from the source named for that story
  timeline: [
    ['07:07', 'IRGC: 2 tankers hit'],
    ['07:43', 'Zelensky\u2019s offer'],
    ['11:00', 'Swiss polls close'],
    ['15:47', 'Cygnus lifts off'],
    ['19:00', 'Spain\u2019s polls close'],
    ['20:32', '3rd tanker claimed'],
    ['21:21', 'Shenzhou-23 lands'],
  ],

  check: {
    out: [
      'Taiwan local polls and nuclear vote (Sat 28 Nov)',
      'Victoria state election (Sat 28)',
      'Kyiv daytime drone strike (Sat 28)',
      'Ebola deaths pass 6,000 in DR Congo (data of Sat 28)',
      'MSF staff killed at Gaza clinic (Fri 27)',
    ],
    notYet: ['Hasina\u2019s planned return (16 Dec)', 'Kim Jong Un\u2019s China visit (announced Mon 30)'],
  },
};
