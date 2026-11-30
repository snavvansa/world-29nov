// Every story on the page, with where it happened (lon, lat) for the locator map.
// Each item was checked to be an event of Sunday 29 November 2026, or first reported that day.
// r = region: eu Europe, me Middle East, as Asia, af Africa, am Americas, oc Oceania, wd World (markets)
window.DAY = {
  date: 'Sunday 29 November 2026',
  deck: 'Spain swings right \u00b7 Iran says 3 tankers hit mines in Hormuz \u00b7 Zelensky offers a front-line ceasefire \u00b7 Italy win a 4th Davis Cup',

  nums: [
    { v: '186', l: 'seats of 350 for Spain\u2019s right bloc (PP+Vox+UPN)', r: 'eu' },
    { v: '3', l: 'tankers Iran\u2019s IRGC says hit mines in Hormuz', r: 'me', badge: 'CLAIM' },
    { v: '1,017', l: 'Ukrainian drones Russia says it shot down', r: 'eu', badge: 'CLAIM' },
    { v: '54.3%', l: 'Swiss yes to looser arms-export rules', r: 'eu' },
    { v: '11', l: 'coal miners shot dead in Balochistan, Pakistan', r: 'as' },
    { v: '4th', l: 'Davis Cup in a row for Italy, 2\u20131 v Spain', r: 'eu' },
  ],

  leads: [
    {
      id: 'spain', r: 'eu', tag: 'SPAIN VOTES RIGHT', where: 'MADRID \u00b7 GENERAL ELECTION', lon: -3.7, lat: 40.4,
      status: 'RESULT', src: 'EFE',
      h: 'PP wins; with Vox the right holds 186 of 350 seats',
      p: 'PP 132, PSOE 116, Vox 52 (its joint best), Frente Amplio 10; 176 is a majority. Record turnout near 80%. S\u00e1nchez concedes: \u201ca sad night\u201d.',
    },
    {
      id: 'hormuz', r: 'me', tag: 'HORMUZ: 3 TANKERS', where: 'STRAIT OF HORMUZ \u00b7 SHIPPING', lon: 56.3, lat: 26.6,
      status: 'IRAN CLAIM', src: 'Iran Intl / IRGC',
      h: 'Iran\u2019s Guards say 3 tankers hit mines and burned',
      p: 'One, they say, a supertanker with 2m+ barrels near Oman\u2019s Khasab. Ships unnamed; no shipping authority has confirmed it.',
    },
    {
      id: 'ukraine', r: 'eu', tag: 'UKRAINE: CEASEFIRE OFFER', where: 'KYIV \u00b7 WAR & DIPLOMACY', lon: 30.5, lat: 50.45,
      status: 'SAID', src: 'Kyiv Independent',
      h: 'Zelensky: ready for a ceasefire on today\u2019s front line',
      p: '\u201cA very big compromise,\u201d he says, and rejects any US-brokered deal that makes Ukraine pay. Air strikes go on both ways.',
    },
  ],

  cards: [
    { id: 'swiss', r: 'eu', tag: 'SWISS VOTE', where: 'SWITZERLAND', lon: 7.45, lat: 46.95, src: 'swissinfo',
      h: 'Yes to arms exports, no to VAT rise', p: 'Arms 54.3% yes \u00b7 pension VAT 55.2% no \u00b7 fireworks ban 59.8% yes' },
    { id: 'davis', r: 'eu', tag: 'DAVIS CUP', where: 'BOLOGNA, ITALY', lon: 11.34, lat: 44.49, src: 'Davis Cup',
      h: 'Italy beat Spain 2\u20131 for a 4th title', p: 'Musetti/Vavassori win the decider v Alcaraz/Granollers.' },
    { id: 'f1', r: 'me', tag: 'QATAR GP', where: 'LUSAIL, QATAR', lon: 51.45, lat: 25.49, src: 'Formula 1',
      h: 'Antonelli wins by 31.5 seconds', p: 'Mercedes 1\u20132: Russell 2nd after damage, Piastri 3rd.' },
    { id: 'gaza', r: 'me', tag: 'GAZA FORCE', where: 'JERUSALEM \u00b7 GAZA', lon: 34.45, lat: 31.45, src: 'The National',
      h: 'Israel OKs pilot of stabilisation force', p: 'Cabinet lets in a first ISF unit; \u201cno rebuilding before Hamas disarms\u201d' },
    { id: 'bangla', r: 'as', tag: 'BANGLADESH', where: 'SHARIATPUR', lon: 90.3, lat: 23.2, src: 'Al Jazeera / AFP',
      h: '2 killed in clashes over Hasina return', p: 'Rival rallies as ousted PM vows to return from exile.' },
    { id: 'miners', r: 'as', tag: 'PAKISTAN', where: 'KOHLU, BALOCHISTAN', lon: 69.25, lat: 29.9, src: 'Reuters',
      h: 'Gunmen kill 11 coal miners', p: 'Pulled off two trucks and shot; no group has claimed it.' },
    { id: 'yemen', r: 'me', tag: 'YEMEN \u2013 SAUDI', where: 'SANA\u2019A, YEMEN', lon: 44.2, lat: 15.35, src: 'CNBC / Al Jazeera',
      h: 'Coalition hits 16 Houthi targets', p: 'Strikes follow Houthi attacks aimed at western Saudi Arabia.' },
    { id: 'storm', r: 'eu', tag: 'STORM ARGOS', where: 'ATHENS \u00b7 CYPRUS', lon: 23.7, lat: 37.98, src: 'Kathimerini',
      h: 'Red alert in Athens; ferries halted', p: 'Gales, rain and snow; hail floods Famagusta, Cyprus.' },
    { id: 'cygnus', r: 'am', tag: 'ISS CARGO', where: 'FLORIDA, US', lon: -80.6, lat: 28.5, src: 'NASA',
      h: 'Falcon 9 launches Cygnus XL', p: 'NG-25 cargo lifts off 10:47 ET for the space station.' },
    { id: 'bondi', r: 'oc', tag: 'BONDI HERO', where: 'AUSTRALIA', lon: 149.1, lat: -35.3, src: 'Al Jazeera',
      h: 'Cross of Valour for Ahmed al-Ahmed', p: 'Top bravery award for disarming a Bondi Beach gunman.' },
  ],

  // one-line briefs: text (source)
  briefs: [
    { r: 'eu', lon: 37.6, lat: 55.75, t: 'Russia claims 1,017 drones downed, a village taken', s: 'Al Jazeera' },
    { r: 'eu', lon: 35.1, lat: 47.8, t: 'Zaporizhzhia: girl, 14, saved; her mother killed', s: 'AP' },
    { r: 'eu', lon: 39.5, lat: 57.5, t: 'Kremlin: Europe is hindering peace efforts', s: 'Reuters' },
    { r: 'eu', lon: 19.8, lat: 41.3, t: 'Albania: 2nd day of clashes, PM told to go', s: 'Euronews' },
    { r: 'eu', lon: -0.3, lat: 51.45, t: 'Rugby: France beat South Africa 40\u201334', s: 'AFP' },
    { r: 'eu', lon: -2.2, lat: 53.0, t: 'Arsenal 2\u20132 Man City; Everton 1\u20131 Liverpool', s: 'BBC' },
    { r: 'eu', lon: 12.45, lat: 41.9, t: 'Pope Leo opens Advent with plea for peace', s: 'Vatican' },
    { r: 'me', lon: 34.3, lat: 31.3, t: 'Gaza strike kills 1; West Bank man shot dead', s: 'AP' },
    { r: 'me', lon: 34.8, lat: 32.3, t: 'Netanyahu\u2013Eisenkot unity talks: big gaps', s: 'ToI' },
    { r: 'me', lon: 46.7, lat: 24.7, t: 'Saudi TASI +0.86% to 10,009, back above 10,000', s: 'Argaam' },
    { r: 'as', lon: 96.0, lat: 21.0, t: 'Myanmar: opposition says air strikes killed 70+', s: 'AP' },
    { r: 'as', lon: 116.4, lat: 39.9, t: 'Beijing on Taiwan vote: \u201creunification\u201d unstoppable', s: 'Al Jazeera' },
    { r: 'as', lon: 117.8, lat: 15.2, t: 'Chinese air and sea patrols at Scarborough Shoal', s: 'Bloomberg' },
    { r: 'as', lon: 111.6, lat: 38.0, t: 'Long March-6C puts 4 satellites in orbit', s: 'Xinhua' },
    { r: 'as', lon: 77.2, lat: 28.6, t: 'Modi\u2019s monthly radio talk targets drug abuse', s: 'The Hindu' },
    { r: 'as', lon: 139.7, lat: 35.7, t: 'Japan: \u00a530m donation claim hits PM Takaichi', s: 'Xinhua' },
    { r: 'as', lon: 116.0, lat: 5.9, t: 'Malaysia floods: 1,619 still in relief centres', s: 'Bernama' },
    { r: 'as', lon: 88.5, lat: 17.0, t: 'Bay of Bengal low may become Cyclone Kani', s: 'IMD' },
    { r: 'af', lon: 33.5, lat: 11.5, t: 'Sudan: thousands flee fighting in Blue Nile', s: 'Sudan Tribune' },
    { r: 'af', lon: 45.3, lat: 2.05, t: 'Somalia starts polio drive for 1.4m children', s: 'Xinhua' },
    { r: 'af', lon: 32.6, lat: 0.3, t: 'Uganda: army chief rebukes his foreign minister', s: 'Capital FM' },
    { r: 'af', lon: 36.9, lat: 0.0, t: 'Kenya: conservancy boss held over tusks, lion skin', s: 'AP' },
    { r: 'am', lon: -118.3, lat: 33.95, t: 'NFL: Patriots rout Chargers 35\u201310', s: 'Chargers.com' },
    { r: 'am', lon: -116.0, lat: 37.5, t: 'Hunger Games prequel wins Thanksgiving: $83.6m', s: 'Forbes' },
    { r: 'am', lon: -47.9, lat: -15.8, t: 'Brazil: Lula vows investment above 20% of GDP', s: 'CNN Brasil' },
    { r: 'am', lon: -75.7, lat: 45.4, t: 'Canada: Carney to whip vote on budget bill C-39', s: 'CTV News' },
    { r: 'am', lon: -59.0, lat: -51.7, t: 'Argentina loses bid to stop Falklands oil drilling', s: 'Al Jazeera' },
    { r: 'oc', lon: 172.6, lat: -43.5, t: 'Cricket: NZ lead India by 243 after day 3', s: 'ICC' },
    { r: 'wd', lon: null, lat: null, t: 'Bitcoin near $60,000, down 22% in a month', s: 'Investing.com' },
  ],

  // reported times, UTC, each from the source named for that story
  timeline: [
    ['07:07', 'IRGC: 2 tankers hit'],
    ['07:43', 'Zelensky\u2019s offer'],
    ['11:00', 'Swiss polls close'],
    ['15:47', 'Cygnus lifts off'],
    ['19:00', 'Spain\u2019s polls close'],
    ['20:32', '3rd tanker claimed'],
  ],

  check: {
    out: [
      'Taiwan local polls and nuclear vote (Sat 28 Nov)',
      'Victoria state election, Coalition win (Sat 28)',
      'Kyiv daytime drone strike (Sat 28)',
      'Ebola in DR Congo: 12,021 cases (data to 24 Nov)',
      'France marches on violence against women (Sat 28)',
      'MSF staff killed at Gaza clinic (Fri 27)',
    ],
    notYet: ['Hasina\u2019s planned return (16 Dec)', 'Mercosur summit (3\u20134 Dec)'],
  },
};
