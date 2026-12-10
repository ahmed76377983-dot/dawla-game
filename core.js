/* بيانات اللعبة: الدول، الوزارات، الأحداث، الأيقونات */
window.DATA = (function () {
  var ICONS = {
    coin: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4v9.2M9.6 9.7h3.6a1.9 1.9 0 010 3.8H9.6"/>',
    heart: '<path d="M12 20s-7-4.3-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.7-7 9-7 9z"/>',
    star: '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
    user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c1.2-3.4 3.9-5 7-5s5.8 1.6 7 5"/>',
    people: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.9-2.9 3-4.3 5.5-4.3s4.6 1.4 5.5 4.3"/><circle cx="17" cy="9" r="2.4"/><path d="M15 14.6c2.2.1 3.9 1.4 4.6 4"/>',
    shield: '<path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z"/>',
    box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    boot: '<path d="M6 4h5v8l6 2c2 .7 3 2.2 3 4.2V20H6z"/>',
    book: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    chat: '<path d="M4 6h16v9H10l-6 4z"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/>',
    gem: '<path d="M12 3l7 6-7 12-7-12z"/><path d="M5 9h14"/>',
    pin: '<path d="M12 21s6-6.2 6-11a6 6 0 10-12 0c0 4.8 6 11 6 11z"/><circle cx="12" cy="10" r="2.3"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    ff: '<path d="M4 5l8 7-8 7zM13 5l8 7-8 7z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>',
    news: '<path d="M4 5h13v14H4z"/><path d="M17 9h3v8a2 2 0 01-2 2"/>',
    build: '<path d="M4 20V9l6-4v15M10 20V11l6-3v12M16 20v-8l4 2v6"/><path d="M3 20h18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>',
    gift: '<path d="M4 10h16v10H4z"/><path d="M3 10h18M12 10v10"/><path d="M12 10c-1.5-4-6-4.4-6-1.6 0 1.6 3 1.6 6 1.6zM12 10c1.5-4 6-4.4 6-1.6 0 1.6-3 1.6-6 1.6z"/>',
    info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4M12 7.8h.01"/>',
    pie: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12V3.5M12 12l7 5"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.4M12 17.2h.01"/>',
    wheat: '<path d="M12 21V8"/><path d="M12 9c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4zM12 9c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4z"/><path d="M12 14c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4zM12 14c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4z"/>',
    sugar: '<path d="M7 9h10v10H7z"/><path d="M7 9l3-4h10l-3 4M17 9l-3-4"/>',
    apple: '<path d="M12 8c-4 0-6 2.6-6 6s2.4 6 6 6 6-2.6 6-6-2-6-6-6z"/><path d="M12 8c0-2 1-3.4 3-4"/>',
    carrot: '<path d="M6 20l9-9 3 3-9 9z"/><path d="M15 11l-2-2c2-3 4-4 6-3 1 2 0 4-4 5z"/>',
    meat: '<path d="M14 4c3.3 0 6 2.7 6 6 0 2.4-1.4 4.4-3.4 5.4L11 21l-2-2 5.4-5.6C13.4 12.4 12 10.4 12 8c0-2.2 0-4 2-4z"/><circle cx="16" cy="8" r="1.6"/>',
    cotton: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="5.6" r="2.4"/><circle cx="17.6" cy="10" r="2.4"/><circle cx="15.4" cy="17.4" r="2.4"/><circle cx="8.6" cy="17.4" r="2.4"/><circle cx="6.4" cy="10" r="2.4"/>',
    bolt: '<path d="M13 2.5L5.5 13.5H11l-1.4 8 8.4-11.5H12z"/>',
    handshake: '<path d="M3 12l3-3 4 4 3-3 4 4 3-3"/><path d="M6 9V7h4l2 2 2-2h4v2"/>',
    flag: '<path d="M6 21V4"/><path d="M6 5h11l-2 4 2 4H6z"/>',
    peace: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 12l5.5 5.5M12 12L6.5 17.5"/>',
    sword: '<path d="M5 19l9-9M14 4h6v6l-8 8-4-4z"/><path d="M4 20l2-2"/>',
    scale: '<path d="M12 4v16M6 20h12"/><path d="M12 7l-6 2 3 5 3-7zM12 7l6 2-3 5-3-7z"/>',
    school: '<path d="M3 9l9-4 9 4-9 4z"/><path d="M6 11v6c0 1 2.7 2 6 2s6-1 6-2v-6"/>',
    bank: '<path d="M3 10l9-6 9 6z"/><path d="M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/>',
    flask: '<path d="M9 3h6v4l4 12H5L9 7z"/><path d="M7 15h10"/>',
    law: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 13h8M8 17h5"/>'
  };
  function ico(n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || '') + '</svg>';
  }

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var VIEW = { CN: 'ap', JP: 'ap', ID: 'ap', AU: 'ap', ZA: 'af', BR: 'am', MX: 'am', US: 'am', CA: 'am' };
  var PLAY = ['EG', 'SA', 'TR', 'IR', 'IN', 'CN', 'JP', 'RU', 'DE', 'FR', 'GB', 'IT', 'NG', 'ZA', 'BR', 'MX', 'US', 'CA', 'AU', 'ID'];

  /* pop: مليون نسمة | army: ألف جندي | budget: مليار دولار | food/energy/industry/popularity: 0-100 | rel: العلاقة مع مصر */
  var C = {
    EG: { pop: 114.5, army: 440, budget: 62, food: 68, energy: 55, industry: 44, popularity: 66, rel: 100, debt: 92 },
    SA: { pop: 36.9, army: 260, budget: 320, food: 40, energy: 92, industry: 58, popularity: 60, rel: 62, debt: 60 },
    TR: { pop: 85.6, army: 355, budget: 210, food: 62, energy: 48, industry: 66, popularity: 52, rel: 38, debt: 180 },
    IR: { pop: 89.2, army: 610, budget: 95, food: 58, energy: 78, industry: 48, popularity: 45, rel: 22, debt: 45 },
    IN: { pop: 1430, army: 1450, budget: 780, food: 70, energy: 60, industry: 62, popularity: 58, rel: 44, debt: 620 },
    CN: { pop: 1410, army: 2035, budget: 3800, food: 78, energy: 72, industry: 88, popularity: 62, rel: 40, debt: 1450 },
    JP: { pop: 124, army: 247, budget: 900, food: 45, energy: 52, industry: 92, popularity: 66, rel: 58, debt: 900 },
    RU: { pop: 144, army: 1150, budget: 480, food: 66, energy: 96, industry: 62, popularity: 50, rel: 30, debt: 120 },
    DE: { pop: 84, army: 183, budget: 900, food: 70, energy: 58, industry: 94, popularity: 60, rel: 55, debt: 640 },
    FR: { pop: 68, army: 205, budget: 700, food: 68, energy: 60, industry: 90, popularity: 55, rel: 52, debt: 780 },
    GB: { pop: 68, army: 190, budget: 800, food: 62, energy: 58, industry: 88, popularity: 52, rel: 50, debt: 820 },
    IT: { pop: 59, army: 165, budget: 480, food: 60, energy: 50, industry: 82, popularity: 48, rel: 48, debt: 900 },
    NG: { pop: 223, army: 223, budget: 90, food: 42, energy: 55, industry: 40, popularity: 40, rel: 42, debt: 70 },
    ZA: { pop: 60, army: 75, budget: 110, food: 48, energy: 46, industry: 52, popularity: 44, rel: 45, debt: 80 },
    BR: { pop: 216, army: 360, budget: 420, food: 66, energy: 62, industry: 58, popularity: 46, rel: 40, debt: 520 },
    MX: { pop: 129, army: 277, budget: 380, food: 58, energy: 56, industry: 62, popularity: 45, rel: 42, debt: 340 },
    US: { pop: 340, army: 1330, budget: 6000, food: 80, energy: 84, industry: 96, popularity: 55, rel: 35, debt: 2600 },
    CA: { pop: 39, army: 70, budget: 480, food: 78, energy: 82, industry: 80, popularity: 62, rel: 55, debt: 180 },
    AU: { pop: 26, army: 60, budget: 420, food: 76, energy: 80, industry: 72, popularity: 62, rel: 54, debt: 150 },
    ID: { pop: 280, army: 400, budget: 300, food: 62, energy: 66, industry: 54, popularity: 50, rel: 47, debt: 180 },
    DZ: { pop: 45.6, army: 150, budget: 200, food: 52, energy: 88, industry: 50, popularity: 48, rel: 58 },
    MA: { pop: 37.5, army: 200, budget: 140, food: 58, energy: 45, industry: 52, popularity: 50, rel: 60 },
    TN: { pop: 12.2, army: 40, budget: 45, food: 55, energy: 42, industry: 44, popularity: 45, rel: 55 },
    LY: { pop: 7, army: 30, budget: 40, food: 40, energy: 88, industry: 38, popularity: 40, rel: 52 },
    SD: { pop: 48.1, army: 120, budget: 35, food: 45, energy: 50, industry: 30, popularity: 35, rel: 66 },
    JO: { pop: 11.3, army: 100, budget: 50, food: 42, energy: 40, industry: 45, popularity: 50, rel: 62 },
    LB: { pop: 5.5, army: 60, budget: 25, food: 38, energy: 38, industry: 40, popularity: 35, rel: 45 },
    SY: { pop: 22, army: 170, budget: 20, food: 35, energy: 30, industry: 28, popularity: 30, rel: 25 },
    IQ: { pop: 44.5, army: 200, budget: 250, food: 40, energy: 92, industry: 38, popularity: 40, rel: 35 },
    YE: { pop: 33.7, army: 70, budget: 15, food: 28, energy: 25, industry: 20, popularity: 28, rel: 40 },
    KW: { pop: 4.3, army: 25, budget: 160, food: 45, energy: 95, industry: 55, popularity: 55, rel: 60 },
    QA: { pop: 2.7, army: 20, budget: 220, food: 40, energy: 96, industry: 60, popularity: 55, rel: 58 },
    AE: { pop: 9.5, army: 65, budget: 500, food: 50, energy: 92, industry: 70, popularity: 60, rel: 66 },
    OM: { pop: 4.6, army: 45, budget: 110, food: 50, energy: 80, industry: 52, popularity: 55, rel: 60 },
    IL: { pop: 9.8, army: 170, budget: 520, food: 60, energy: 55, industry: 85, popularity: 50, rel: 15 },
    PS: { pop: 5.4, army: 20, budget: 15, food: 35, energy: 30, industry: 25, popularity: 35, rel: 20 },
    PK: { pop: 240, army: 650, budget: 340, food: 48, energy: 50, industry: 42, popularity: 40, rel: 50 },
    AF: { pop: 41, army: 60, budget: 15, food: 30, energy: 25, industry: 20, popularity: 25, rel: 30 },
    KZ: { pop: 19.6, army: 110, budget: 220, food: 55, energy: 88, industry: 50, popularity: 50, rel: 48 },
    GR: { pop: 10.4, army: 140, budget: 240, food: 60, energy: 50, industry: 60, popularity: 50, rel: 52 },
    CY: { pop: 1.3, army: 12, budget: 30, food: 55, energy: 45, industry: 55, popularity: 55, rel: 55 },
    ES: { pop: 48, army: 130, budget: 1400, food: 66, energy: 55, industry: 80, popularity: 55, rel: 52 },
    PT: { pop: 10.4, army: 30, budget: 250, food: 62, energy: 50, industry: 70, popularity: 55, rel: 52 },
    MR: { pop: 4.9, army: 25, budget: 10, food: 35, energy: 60, industry: 25, popularity: 35, rel: 50 },
    ET: { pop: 126, army: 160, budget: 150, food: 40, energy: 45, industry: 30, popularity: 35, rel: 55 },
    KE: { pop: 55, army: 50, budget: 110, food: 42, energy: 48, industry: 40, popularity: 42, rel: 52 },
    SO: { pop: 18, army: 20, budget: 10, food: 25, energy: 25, industry: 15, popularity: 25, rel: 40 },
    SS: { pop: 11, army: 40, budget: 8, food: 30, energy: 50, industry: 15, popularity: 28, rel: 45 },
    TD: { pop: 18, army: 35, budget: 12, food: 28, energy: 40, industry: 15, popularity: 26, rel: 42 },
    NE: { pop: 26, army: 15, budget: 14, food: 25, energy: 35, industry: 14, popularity: 25, rel: 45 },
    ML: { pop: 23, army: 20, budget: 20, food: 30, energy: 35, industry: 20, popularity: 28, rel: 48 },
    SN: { pop: 18, army: 25, budget: 28, food: 38, energy: 42, industry: 28, popularity: 40, rel: 52 },
    GH: { pop: 34, army: 30, budget: 75, food: 45, energy: 50, industry: 38, popularity: 44, rel: 50 },
    CM: { pop: 28, army: 40, budget: 45, food: 42, energy: 45, industry: 32, popularity: 38, rel: 48 },
    UG: { pop: 48, army: 50, budget: 45, food: 44, energy: 45, industry: 30, popularity: 38, rel: 50 },
    ER: { pop: 3.7, army: 25, budget: 8, food: 26, energy: 30, industry: 18, popularity: 30, rel: 42 },
    DJ: { pop: 1.1, army: 10, budget: 5, food: 24, energy: 30, industry: 18, popularity: 32, rel: 45 },
    EH: { pop: 0.6, army: 8, budget: 2, food: 20, energy: 20, industry: 10, popularity: 25, rel: 40 },
    XK: { pop: 1.8, army: 10, budget: 10, food: 45, energy: 40, industry: 35, popularity: 45, rel: 50 },
    BA: { pop: 3.2, army: 15, budget: 25, food: 55, energy: 45, industry: 45, popularity: 48, rel: 52 },
    AL: { pop: 2.8, army: 10, budget: 20, food: 52, energy: 45, industry: 42, popularity: 48, rel: 55 },
    ME: { pop: 0.6, army: 2, budget: 6, food: 50, energy: 45, industry: 40, popularity: 50, rel: 52 },
    MK: { pop: 1.8, army: 10, budget: 14, food: 50, energy: 42, industry: 40, popularity: 48, rel: 52 },
    RS: { pop: 6.6, army: 30, budget: 65, food: 55, energy: 48, industry: 48, popularity: 48, rel: 52 },
    HR: { pop: 3.8, army: 20, budget: 70, food: 58, energy: 48, industry: 55, popularity: 52, rel: 54 },
    SI: { pop: 2.1, army: 8, budget: 60, food: 60, energy: 50, industry: 60, popularity: 55, rel: 55 },
    SK: { pop: 5.4, army: 20, budget: 110, food: 58, energy: 50, industry: 62, popularity: 52, rel: 52 },
    CZ: { pop: 10.9, army: 30, budget: 280, food: 60, energy: 52, industry: 70, popularity: 55, rel: 54 },
    PL: { pop: 37, army: 120, budget: 700, food: 62, energy: 52, industry: 72, popularity: 52, rel: 55 },
    HU: { pop: 9.6, army: 40, budget: 180, food: 58, energy: 48, industry: 65, popularity: 50, rel: 54 },
    RO: { pop: 19, army: 80, budget: 300, food: 60, energy: 50, industry: 60, popularity: 48, rel: 55 },
    BG: { pop: 6.4, army: 40, budget: 90, food: 58, energy: 50, industry: 55, popularity: 48, rel: 54 },
    UA: { pop: 36, army: 700, budget: 180, food: 55, energy: 55, industry: 50, popularity: 40, rel: 40 },
    BY: { pop: 9.2, army: 60, budget: 70, food: 52, energy: 55, industry: 55, popularity: 40, rel: 42 },
    LT: { pop: 2.8, army: 20, budget: 70, food: 58, energy: 50, industry: 60, popularity: 52, rel: 54 },
    LV: { pop: 1.9, army: 15, budget: 45, food: 58, energy: 48, industry: 55, popularity: 52, rel: 54 },
    EE: { pop: 1.4, army: 7, budget: 40, food: 58, energy: 48, industry: 58, popularity: 54, rel: 54 },
    MD: { pop: 2.5, army: 10, budget: 15, food: 50, energy: 42, industry: 40, popularity: 45, rel: 50 },
    GE: { pop: 3.7, army: 25, budget: 25, food: 50, energy: 45, industry: 42, popularity: 45, rel: 50 },
    AM: { pop: 3, army: 45, budget: 20, food: 48, energy: 42, industry: 40, popularity: 42, rel: 48 },
    AZ: { pop: 10.1, army: 70, budget: 70, food: 55, energy: 85, industry: 50, popularity: 48, rel: 50 },
    TM: { pop: 6.4, army: 40, budget: 55, food: 45, energy: 90, industry: 45, popularity: 45, rel: 48 },
    UZ: { pop: 35, army: 60, budget: 90, food: 50, energy: 60, industry: 45, popularity: 45, rel: 50 },
    TJ: { pop: 10, army: 15, budget: 12, food: 40, energy: 45, industry: 30, popularity: 40, rel: 50 },
    KG: { pop: 7, army: 15, budget: 12, food: 42, energy: 45, industry: 30, popularity: 42, rel: 50 },
    IE: { pop: 5.3, army: 9, budget: 550, food: 62, energy: 50, industry: 85, popularity: 58, rel: 54 },
    NL: { pop: 17.9, army: 35, budget: 1000, food: 68, energy: 52, industry: 88, popularity: 58, rel: 55 },
    BE: { pop: 11.8, army: 25, budget: 620, food: 66, energy: 52, industry: 82, popularity: 56, rel: 54 },
    CH: { pop: 8.9, army: 21, budget: 800, food: 62, energy: 55, industry: 90, popularity: 60, rel: 56 },
    AT: { pop: 9.1, army: 23, budget: 500, food: 62, energy: 52, industry: 82, popularity: 58, rel: 55 },
    LU: { pop: 0.7, army: 1, budget: 90, food: 60, energy: 50, industry: 80, popularity: 58, rel: 54 },
    IS: { pop: 0.4, army: 0.6, budget: 30, food: 50, energy: 45, industry: 65, popularity: 58, rel: 54 }
  };

  /* good: رصيد الخزينة | food/energy/industry: مؤشرات | army: ألف جندي | popularity: % */
  var GOODS = [
    { id: 'wheat', name: 'القمح', icon: 'wheat', res: 'food', amt: 7, base: 100 },
    { id: 'oil', name: 'النفط', icon: 'bolt', res: 'energy', amt: 7, base: 100 },
    { id: 'goods', name: 'السلع المصنعة', icon: 'build', res: 'industry', amt: 6, base: 100 }
  ];

  var MIN = [
    { id: 'trade', name: 'التجارة', icon: 'coin', eff: '+0.9 مليار دخل كل شهر لكل مستوى', cost: 8 },
    { id: 'production', name: 'الإنتاج الزراعي', icon: 'wheat', eff: '+0.8 الغذاء كل شهر لكل مستوى', cost: 7 },
    { id: 'taxes', name: 'الضرائب', icon: 'scale', eff: '+1.3 مليار كل شهر، -0.7 شعبية', cost: 6 },
    { id: 'bank', name: 'البنك المركزي', icon: 'bank', eff: '+0.5% نمو في الميزانية كل شهر', cost: 9 },
    { id: 'laws', name: 'القوانين', icon: 'law', eff: '+0.7 شعبية كل شهر، -0.6 مليار', cost: 6 },
    { id: 'edu', name: 'التعليم', icon: 'school', eff: '+0.4 الصناعة كل شهر لكل مستوى', cost: 8 },
    { id: 'infra', name: 'البنية التحتية', icon: 'build', eff: '+0.6 الطاقة كل شهر لكل مستوى', cost: 8 },
    { id: 'science', name: 'العلوم', icon: 'flask', eff: '+0.5 الجيش و+0.3 الصناعة كل شهر', cost: 10 }
  ];

  /* أحداث شهرية عشوائية: res = تعديل الموارد، rel = تعديل العلاقات، pop = شعبية */
  var EVENTS = [
    { h: 'موجة جفاف تضرب الدلتا', d: 'قلة الأمطار قللت محصول القمح هذا الشهر.', res: { food: -9 }, pop: -3, tone: 'bad' },
    { h: 'ارتفاع أسعار النفط عالمياً', d: 'فاتورة الطاقة ارتفعت على كل القطاعات.', res: { energy: -7, budget: -3 }, tone: 'bad' },
    { h: 'مظاهرات في العاصمة', d: 'احتجاجات على غلاء المعيشة خرجت في عدة مدن.', res: { budget: -2 }, pop: -6, tone: 'bad' },
    { h: 'اكتشاف حقل غاز جديد', d: 'شركة وطنية أعلنت عن حقل غاز كبير في البحر المتوسط.', res: { energy: 12, budget: 4 }, pop: 3, tone: 'good' },
    { h: 'قرض من صندوق النقد', d: 'اتفاق جديد ضخ سيولة سريعة في الخزينة بشروط صعبة.', res: { budget: 14 }, pop: -5, tone: 'mid' },
    { h: 'فوز المنتخب بكأس أفريقيا', d: 'الشوارع امتلأت بالاحتفالات بعد الفوز.', pop: 7, res: { budget: 1 }, tone: 'good' },
    { h: 'هجوم على موقع حدودي', d: 'اشتباكات على الحدود الغربية كلّفت الجيش خسائر.', res: { army: -6 }, pop: -2, tone: 'bad' },
    { h: 'استثمار أجنبي جديد', d: 'مصنع جديد افتُتح في المنطقة الصناعية.', res: { industry: 8, budget: 3 }, tone: 'good' },
    { h: 'إعصار في السويس', d: 'أضرار في الميناء والطرق أوقفت حركة الشحن أياماً.', res: { industry: -5, budget: -4 }, tone: 'bad' },
    { h: 'اتفاق تجاري جديد', d: 'اتفاقية تبادل تجاري مع دولة كبرى رفعت الصادرات.', res: { budget: 5 }, rel: 6, tone: 'good' },
    { h: 'أزمة سكن في المدن الكبرى', d: 'ارتفاع الإيجارات أشعل غضب الشباب.', pop: -4, tone: 'bad' },
    { h: 'تخرج دفعة جديدة من الكلية الحربية', d: 'ضباط جدد انضموا لصفوف الجيش.', res: { army: 7 }, tone: 'good' },
    { h: 'انهيار في البورصة', d: 'هبوط حاد في الأسهم أضر بالثقة والاستثمار.', res: { budget: -6, industry: -4 }, tone: 'bad' },
    { h: 'منحة تعليمية من الاتحاد الأوروبي', d: 'برنامج تبادل طلابي جديد مع جامعات أوروبا.', res: { industry: 2 }, pop: 3, rel: 3, tone: 'good' },
    { h: 'أزمة كهرباء', d: 'قطع التيار في المحافظات أثار موجة غضب.', res: { energy: -9 }, pop: -5, tone: 'bad' },
    { h: 'محصول قمح قياسي', d: 'إنتاج هذا الموسم تجاوز كل التوقعات.', res: { food: 10 }, tone: 'good' },
    { h: 'حريق في مصنع كبير', d: 'خسائر في خط إنتاج كامل.', res: { industry: -6 }, pop: -2, tone: 'bad' },
    { h: 'دعم خليجي للاقتصاد', d: 'وديعة جديدة في البنك المركزي من حلفاء الخليج.', res: { budget: 9 }, rel: 5, tone: 'good' },
    { h: 'احتجاجات على الأسعار', d: 'رفع الدعم عن بعض السلع أغضب الشارع.', pop: -7, res: { budget: 2 }, tone: 'bad' },
    { h: 'اكتشاف أثري يجذب السياحة', d: 'مقبرة فرعونية جديدة جذبت السياح والإيرادات.', res: { budget: 6 }, pop: 4, tone: 'good' },
    { h: 'موجة حر قياسية', d: 'الطلب على الطاقة بلغ أقصى مستوياته.', res: { energy: -6 }, pop: -2, tone: 'bad' },
    { h: 'برنامج توظيف للشباب', d: 'آلاف الوظائف الجديدة في القطاع الخاص.', pop: 5, res: { industry: 3, budget: -2 }, tone: 'good' },
    { h: 'أزمة دبلوماسية مع جار', d: 'تصريحات متبادلة رفعت التوتر على الحدود.', rel: -7, pop: 1, tone: 'bad' },
    { h: 'افتتاح طريق سريع جديد', d: 'الطريق الجديد وصل المدن الصناعية بالمرافئ.', res: { industry: 4, energy: 2 }, tone: 'good' }
  ];

  return { ICONS: ICONS, ico: ico, MONTHS: MONTHS, PLAY: PLAY, VIEW: VIEW, C: C, GOODS: GOODS, MIN: MIN, EVENTS: EVENTS };
})();

/* محرّك اللعبة: الحالة، الأوامر، نهاية الشهر */
window.G = (function () {
  var D = window.DATA, MD = window.MAPDATA;
  var SAVE_KEY = 'dawla.save.v1';
  var S = null;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ri(a, b) { return Math.floor(rnd(a, b + 1)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function nameOf(iso) {
    var m = MD.meta && MD.meta[iso];
    if (m && m.name) return m.name;
    return iso;
  }
  function fallback(iso) {
    var h = 0;
    for (var i = 0; i < iso.length; i++) h = (h * 31 + iso.charCodeAt(i)) % 9973;
    return {
      pop: 2 + (h % 40), army: 8 + (h % 90), budget: 8 + (h % 160),
      food: 35 + (h % 40), energy: 30 + (h % 45), industry: 25 + (h % 45),
      popularity: 35 + (h % 30), rel: 35 + (h % 25)
    };
  }
  function stats(iso) {
    var c = D.C[iso] || fallback(iso);
    if (c.debt == null) {
      var h = 0;
      for (var i = 0; i < iso.length; i++) h = (h * 17 + iso.charCodeAt(i)) % 97;
      c.debt = Math.round(c.budget * (0.5 + h / 60));
    }
    if (S && S.me && iso !== S.me) {
      var pen = (S.d && S.d.tsanc && S.d.tsanc[iso]) || null;
      if (pen) {
        if (pen === 'industry') c = Object.assign({}, c, { industry: Math.max(5, (c.industry || 40) - 14) });
        else if (pen === 'food') c = Object.assign({}, c, { popularity: Math.max(5, (c.popularity || 50) - 9) });
      }
    }
    return c;
  }
  function rel(iso) { return (iso in S.rel) ? S.rel[iso] : stats(iso).rel; }
  function casualties(frac) {
    var lost = 0;
    ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
      var have = S.mil[k] || 0;
      var l = Math.min(have, Math.round(have * frac + (have > 0 ? 0.4 : 0)));
      S.mil[k] = have - l;
      lost += l;
    });
    return lost;
  }
  function moraleHit(d) {
    if (!S.morale) S.morale = { inf: 70, arm: 70, air: 70, navy: 70 };
    ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
      S.morale[k] = clamp(S.morale[k] + d, 0, 100);
    });
    return Math.round(avgMorale()) + '%';
  }
  function avgMorale() {
    var m = S.morale || { inf: 70, arm: 70, air: 70, navy: 70 };
    return (m.inf + m.arm + m.air + m.navy) / 4;
  }
  function strength(iso) {
    var c = iso === S.me
      ? { army: S.res.army * (0.78 + ((S.supply.fuel + S.supply.ammo) / 400)) * (1 - S.unrest / 260) * (0.82 + avgMorale() / 390) * (S.civil ? 0.72 : 1),
          industry: S.res.industry, popularity: S.res.popularity }
      : stats(iso);
    var v = c.army * (0.60 + c.industry / 200) * (0.70 + c.popularity / 150);
    if (iso === S.me && S.adv) {
      var ap = 0;
      ADVU.forEach(function (x) { ap += (S.adv[x.k] || 0) * (x.p || 1); });
      v *= 1 + Math.min(0.35, ap * 0.02);
    }
    if (iso === S.me && nucStep() >= 3) v *= 1.15;
    if (iso !== S.me && S.d && S.d.blockade && S.d.blockade[iso]) v *= 0.85;
    if (iso !== S.me && S.d && S.d.tsanc && S.d.tsanc[iso] === 'energy') v *= 0.88;
    return v;
  }
  function flag(iso) { return (window.FLAGS && window.FLAGS[iso.toUpperCase()]) || ''; }

  function newGame(pick) {
    var me = pick || 'EG';
    var rels = {};
    D.PLAY.concat(['DZ', 'MA', 'TN', 'LY', 'SD', 'JO', 'LB', 'SY', 'IQ', 'YE', 'KW', 'QA', 'AE',
      'OM', 'IL', 'PS', 'PK', 'AF', 'KZ', 'GR', 'CY', 'ES', 'PT', 'MR', 'ET', 'KE', 'SO', 'SS',
      'TD', 'NE', 'ML', 'SN', 'GH', 'CM', 'UG', 'ER', 'DJ', 'EH']).forEach(function (iso) {
      if (iso !== me) rels[iso] = stats(iso).rel;
    });
    var c = stats(me);
    S = {
      v: 1, me: me, m: 1, y: 2027, orders: 3, maxOrders: 3, turn: 0,
      res: { budget: c.budget, food: c.food, energy: c.energy, industry: c.industry, army: c.army, popularity: c.popularity },
      pop: c.pop,
      debt: c.debt,
      taxRate: 1,
      loanRate: 0.012,
      rel: rels,
      d: { embassy: {}, pact: {}, ally: {}, embargo: {}, war: {}, aid: {}, org: {}, sanction: {}, blockade: {} },
      min: { trade: 1, production: 1, taxes: 1, bank: 1, laws: 1, edu: 1, infra: 1, science: 1 },
      prices: { wheat: 100, oil: 100, goods: 100 },
      mil: { inf: 6, arm: 2, air: 1, navy: 1 },
      upg: { inf: 1, arm: 1, air: 1, navy: 1 },
      adv: {}, bld: {},
      ideo: null, ideoRisk: 0, ideoT: 0,
      coup: { risk: 0, warn: 0 },
      protest: null,
      ref: { q: null, camp: 0, cool: 0 },
      pc: null,
      visit: null, visits: {},
      trial: null, ownRec: 0, amnestyCool: 0,
      blocs: {},
      short: null, outage: null, edu: { lit: 58, inv: 0 },
      epi: null, drain: 0,
      tour: { lvl: 0, soft: 10 }, space: { stage: 0 }, cyber: { def: 1, hit: 0 }, lib: 60, leak: null, terr: null,
      inc: null, call: null, sanc: { mode: null, risk: 0 }, bm: { back: 0 },
      refg: null,
      cyc: { oil: { ph: 0.4, amp: 24 }, wheat: { ph: 2.0, amp: 18 }, goods: { ph: 3.4, amp: 15 } },
      phist: { oil: [100], wheat: [100], goods: [100] }, fut: [],
      train: [],
      manpower: 120,
      supply: { fuel: 65, ammo: 65 },
      spy: { level: 1 },
      nuke: { stage: 0, exposed: false },
      sanction: 0,
      unrest: 12,
      cab: { fin: { lv: 1, tr: 0, loy: 70 }, def: { lv: 1, tr: 1, loy: 68 }, int: { lv: 1, tr: 2, loy: 72 }, frn: { lv: 1, tr: 3, loy: 66 } },
      build: [], offers: [], heat: false, shares: { def: 25, edu: 25, hea: 25, inf: 25 }, corrupt: 22, black: 18, arms: 1, morale: { inf: 70, arm: 70, air: 70, navy: 70 }, civil: false,
      water: 58, stock: { food: 45, fuel: 40 },
      fac: { youth: 55, army: 62, biz: 50, clergy: 48 },
      groups: [], black: 0,
      opp: { name: OPPNAMES[0], power: 22, tr: 0 },
      ach: [], elec: { at: 48, won: 0, last: null }, crisis: null, calm: 0,
      ind: { unemp: 12, infl: 9, sec: 55, appr: 50 }, decs: [], media: { lvl: 0, spin: 0 }, courts: { lvl: 1 },
      tech: { pts: 0, done: [] }, infra: { roads: 1, power: 1, water: 1, net: 1 }, era: 0, rank: 0, rankTop: [], goals: [], endgame: null,
      set: { theme: 'night', size: 'm', sound: 0, haptics: 1, motion: 1, speed: 1, auto: 0 },
      hist: [{ m: 1, y: 2027, b: Math.round(c.budget * 10) / 10, p: Math.round(c.pop * 10) / 10, pop: Math.round(c.popularity) }], log: [],
      news: [], reports: [], last: null
    };
    S.regEvent = null; S.secess = null; S.lost = []; S.cmpIso = null;
    S.endgameShown = false; S.legacy = null;
    applyTrait(me);
    initRegions();
    save();
    return S;
  }

  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      var o = JSON.parse(raw);
      if (!o || o.v !== 1 || !o.res) return false;
      S = o;
      if (!S.news) S.news = [];
      if (!S.reports) S.reports = [];
      if (!S.cab) S.cab = { fin: { lv: 1, tr: 0, loy: 70 }, def: { lv: 1, tr: 1, loy: 68 }, int: { lv: 1, tr: 2, loy: 72 }, frn: { lv: 1, tr: 3, loy: 66 } };
      Object.keys(S.cab).forEach(function (kk) { if (S.cab[kk].loy == null) S.cab[kk].loy = ri(60, 80); });
      if (!S.build) S.build = [];
      if (!S.offers) S.offers = [];
      if (S.unrest == null) S.unrest = 12;
      if (S.water == null) S.water = 58;
      if (!S.stock) S.stock = { food: 45, fuel: 40 };
      if (!S.fac) S.fac = { youth: 55, army: 62, biz: 50, clergy: 48 };
      if (!S.groups) S.groups = [];
      if (S.black == null) S.black = 0;
      if (!S.mil) S.mil = { inf: 6, arm: 2, air: 1, navy: 1 };
      if (!S.upg) S.upg = { inf: 1, arm: 1, air: 1, navy: 1 };
      if (!S.train) S.train = [];
      if (S.manpower == null) S.manpower = 120;
      if (!S.supply) S.supply = { fuel: 65, ammo: 65 };
      if (!S.spy) S.spy = { level: 1 };
      if (!S.nuke) S.nuke = { stage: 0, exposed: false };
      if (S.sanction == null) S.sanction = 0;
      if (!S.intel) S.intel = {};
      if (!S.me) S.me = 'EG';
      if (!S.d) S.d = { embassy: {}, pact: {}, ally: {}, embargo: {}, war: {} };
      if (!S.d.aid) S.d.aid = {};
      if (!S.d.org) S.d.org = {};
      if (!S.d.sanction) S.d.sanction = {};
      if (!S.d.blockade) S.d.blockade = {};
      if (!S.prices) S.prices = { wheat: 100, oil: 100, goods: 100 };
      if (!S.ach) S.ach = [];
      if (!S.opp) S.opp = { name: pick(OPPNAMES), power: 22, tr: ri(0, 4) };
      if (!S.elec) S.elec = { at: S.turn + 48, won: 0, last: null };
      if (S.crisis === undefined) S.crisis = null;
      if (S.calm == null) S.calm = 0;
      if (!S.ind) S.ind = { unemp: 12, infl: 9, sec: 55, appr: 50 };
      if (!S.decs) S.decs = [];
      if (!S.media) S.media = { lvl: 0, spin: 0 };
      if (!S.courts) S.courts = { lvl: 1 };
      if (!S.tech) S.tech = { pts: 0, done: [] };
      if (!S.adv) S.adv = {};
      if (!S.bld) S.bld = {};
      if (S.ideo === undefined) S.ideo = null;
      if (!S.coup) S.coup = { risk: 0, warn: 0 };
      if (S.protest === undefined) S.protest = null;
      if (!S.ref) S.ref = { q: null, camp: 0, cool: 0 };
      if (!S.trait) S.trait = traitOf(S.me);
      if (S.pc === undefined) S.pc = null;
      if (S.visit === undefined) S.visit = null;
      if (!S.visits) S.visits = {};
      if (!S.cyc) S.cyc = { oil: { ph: 0.4, amp: 24 }, wheat: { ph: 2.0, amp: 18 }, goods: { ph: 3.4, amp: 15 } };
      if (!S.phist) S.phist = { oil: [S.prices.oil || 100], wheat: [S.prices.wheat || 100], goods: [S.prices.goods || 100] };
      if (!S.fut) S.fut = [];
      if (S.refg === undefined) S.refg = null;
      if (S.inc === undefined) S.inc = null;
      if (S.call === undefined) S.call = null;
      if (!S.sanc) S.sanc = { mode: null, risk: 0 };
      if (!S.bm) S.bm = { back: 0 };
      if (S.trial === undefined) S.trial = null;
      if (S.ownRec === undefined) S.ownRec = 0;
      if (S.amnestyCool === undefined) S.amnestyCool = 0;
      if (!S.blocs) S.blocs = {};
      if (S.short === undefined) S.short = null;
      if (S.outage === undefined) S.outage = null;
      if (!S.edu) S.edu = { lit: 58, inv: 0 };
      if (S.epi === undefined) S.epi = null;
      if (S.drain === undefined) S.drain = 0;
      if (!S.tour) S.tour = { lvl: 0, soft: 10 };
      if (!S.space) S.space = { stage: 0 };
      if (!S.cyber) S.cyber = { def: 1, hit: 0 };
      if (S.lib === undefined) S.lib = 60;
      if (S.leak === undefined) S.leak = null;
      if (S.terr === undefined) S.terr = null;
      if (S.ideoRisk === undefined) S.ideoRisk = 0;
      if (!S.infra) S.infra = { roads: 1, power: 1, water: 1, net: 1 };
      if (S.era == null) S.era = 0;
      if (!S.rankTop) S.rankTop = [];
      if (!S.goals) S.goals = [];
      if (S.endgame === undefined) S.endgame = null;
      if (!S.set) S.set = { theme: 'night', size: 'm', sound: 0, haptics: 1, motion: 1, speed: 1, auto: 0 };
      if (!S.set.theme) S.set.theme = 'night';
      if (!S.set.size) S.set.size = 'm';
      if (S.set.speed == null) S.set.speed = 1;
      if (S.set.auto == null) S.set.auto = 0;
      if (!S.hist) S.hist = [];
      if (!S.log) S.log = [];
      Object.keys(S.cab).forEach(function (kk) { if (!S.cab[kk].nm) S.cab[kk].nm = pick(MINNAMES); });
      if (!S.min) S.min = { trade: 1, production: 1, taxes: 1, bank: 1, laws: 1, edu: 1, infra: 1, science: 1 };
      if (!S.rel) S.rel = {};
      if (!S.reg) { try { initRegions(); } catch (eR) { S.reg = null; } }
      if (S.regEvent === undefined) S.regEvent = null;
      if (S.secess === undefined) S.secess = null;
      if (!S.lost) S.lost = [];
      if (S.cmpIso === undefined) S.cmpIso = null;
      if (S.endgameShown === undefined) S.endgameShown = false;
      if (S.legacy === undefined) S.legacy = null;
      if (S.news && S.news.length) {
        S.news.forEach(function (nn) { if (nn.id == null) nn.id = ++NEWSID; if (nn.rd == null) nn.rd = true; if (nn.p == null) nn.p = prioOf(nn.t || '', nn.tone); });
      }
      return true;
    } catch (e) { return false; }
  }
  function state() { return S; }
  function reset(iso) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} newGame(iso); }

  function spend(n) {
    if (S.orders < n) return false;
    S.orders -= n;
    return true;
  }
  var NEWSID = 1;
  function prioOf(t, tone) {
    if (/حرب|انقلاب|انفصال|أزمة|استقالة|تسريب|احتجاج|انهيار|هجوم|عقوبات|مجاعة|انفصل/.test(t)) return 3;
    if (tone === 'bad' || tone === 'good') return 2;
    return 1;
  }
  function note(t, tone) {
    S.news.unshift({ id: ++NEWSID, m: S.m, y: S.y, t: t, tone: tone || 'mid', rd: false, p: prioOf(t, tone) });
    if (S.news.length > 60) S.news.length = 60;
  }

  /* ------------------------------ الأوامر ------------------------------ */
  var LBL = { food: 'الغذاء', energy: 'الطاقة', industry: 'الصناعة', budget: 'الميزانية', army: 'الجيش', popularity: 'الشعبية' };
  var COST = { embassy: 3, pact: 5, alliance: 10, unvote: 2, aid: 6, speech: 2, media: 6, subsidy: 8, salaries: 12, blockade: 4 };
  var ORGS = [
    { id: 'arab', name: 'الجامعة العربية', cost: 6, rel: 3 },
    { id: 'au', name: 'الاتحاد الأفريقي', cost: 5, rel: 2 },
    { id: 'brics', name: 'بريكس', cost: 12, rel: 4 }
  ];

  var BUILD = {
    factory: { n: 'مصنع', cost: 18, months: 3, d: 'الصناعة +6' },
    plant: { n: 'محطة طاقة', cost: 16, months: 2, d: 'الطاقة +8' },
    road: { n: 'طريق سريع', cost: 12, months: 2, d: 'الصناعة +3 والطاقة +2' },
    hospital: { n: 'مستشفى', cost: 14, months: 2, d: 'الشعبية +5' },
    housing: { n: 'إسكان', cost: 15, months: 3, d: 'الشعبية +4 والاضطراب -3' },
    port: { n: 'ميناء', cost: 22, months: 3, d: 'الصناعة +4 والدخل +1 مليار' },
    airport: { n: 'مطار', cost: 20, months: 3, d: 'الشعبية +3 والصناعة +2' },
    dam: { n: 'السد العالي الجديد', cost: 45, months: 8, d: 'الطاقة +14 والغذاء +8 والمياه +12' },
    metro: { n: 'مترو العاصمة', cost: 38, months: 7, d: 'الصناعة +6 والشعبية +6 والاضطراب -5' },
    city: { n: 'مدينة اقتصادية', cost: 55, months: 9, d: 'الصناعة +9 والدخل +3 مليار والشعبية +4' }
  };
  var MINP = {
    fin: { n: 'وزير المالية', d: 'دخل +0.35 مليار لكل مستوى' },
    def: { n: 'وزير الدفاع', d: 'نفقات الجيش -0.12 مليار لكل مستوى' },
    int: { n: 'وزير الداخلية', d: 'الاضطراب -0.55 كل شهر لكل مستوى' },
    frn: { n: 'وزير الخارجية', d: 'العلاقات تتحسن كل شهر' }
  };
  var TRAITS = ['خبير اقتصادي', 'رجل صارم', 'دبلوماسي', 'تكنوقراط', 'شعبي', 'هادئ'];

  /* ===== batch 6: أحداث، أزمات، شخصيات، انتخابات، أوسمة ===== */
  var MINNAMES = ['كريم عبد العزيز', 'هشام الشاذلي', 'سامي درويش', 'أمين رفعت', 'طارق لطفي',
    'مروان صبري', 'علاء الشريف', 'باسم قنديل', 'رامي الجندي', 'عادل منصور'];
  var OPPNAMES = ['فؤاد الشامي', 'نبيل حجازي', 'رأفت السيد', 'ماهر فتحي', 'سليم عبد الله'];
  var OPPTR = ['إصلاحي', 'شعبوي', 'إسلامي', 'ليبرالي', 'قومي'];
  var CRISES = [
    { id: 'oil', n: 'أزمة نفط عالمية', d: 'إمدادات النفط تنخفض والأسعار تقفز', g: 'oil', mul: 1.35, months: 4 },
    { id: 'wheat', n: 'أزمة قمح عالمية', d: 'جفاف يضرب المصدرين ويرفع سعر القمح', g: 'wheat', mul: 1.40, months: 5 },
    { id: 'rec', n: 'ركود عالمي', d: 'الطلب العالمي يهبط وأسعار السلع تتراجع', g: 'goods', mul: 0.75, months: 6 },
    { id: 'ship', n: 'أزمة شحن', d: 'طرق التجارة تتعطل وتغلو السلع', g: 'goods', mul: 1.30, months: 3 }
  ];
  var ACHS = [
    { id: 'rich', n: 'خزينة ذهبية', d: 'ميزانية فوق 250 مليار', f: function () { return S.res.budget > 250; } },
    { id: 'heart', n: 'قلب الشعب', d: 'شعبية فوق 80', f: function () { return S.res.popularity > 80; } },
    { id: 'host', n: 'جيش عظيم', d: 'الجيش فوق 250 ألفاً', f: function () { return S.res.army > 250; } },
    { id: 'diplo', n: 'ثقل دبلوماسي', d: 'ثلاثة تحالفات', f: function () { return Object.keys(S.d.ally).filter(function (k) { return S.d.ally[k]; }).length >= 3; } },
    { id: 'nuke', n: 'القوة النووية', d: 'إكمال الردع النووي', f: function () { return S.nuke && S.nuke.stage >= 3; } },
    { id: 'calm', n: 'سنة هادئة', d: 'سنة كاملة بلا حرب', f: function () { return (S.calm || 0) >= 12; } },
    { id: 'elec', n: 'تفويض شعبي', d: 'الفوز في انتخابات', f: function () { return S.elec && S.elec.won > 0; } }
  ];

  /* ===== batch 7: قرارات، مؤشرات، إعلام، قضاء ===== */
  var DECS = [
    { id: 'wage', t: 'رفع الحد الأدنى للأجور', d: 'النقابات تضغط قبل مؤتمرها السنوي، وأصحاب المصانع يحذرون من التكلفة.', opts: [
      { n: 'وافق (8 مليار)', cost: 8, fx: { pop: 5, unrest: -4, infl: 2 } },
      { n: 'ارفض', fx: { pop: -3, unrest: 2 } }] },
    { id: 'bread', t: 'دعم رغيف الخبز', d: 'سعر القمح ارتفع والمخابز تهدد بالإغلاق.', opts: [
      { n: 'دعم كامل (10 مليار)', cost: 10, fx: { food: 6, pop: 4, infl: 1 } },
      { n: 'دعم جزئي (5 مليار)', cost: 5, fx: { food: 3, pop: 1 } },
      { n: 'لا دعم', fx: { pop: -4, unrest: 3 } }] },
    { id: 'strike', t: 'إضراب عمال المصانع', d: 'عمال أكبر مصنع أوقفوا الخطوط وطالبوا بزيادة الأجور.', opts: [
      { n: 'استجب للمطالب (4 مليار)', cost: 4, fx: { pop: 3, unrest: -5, industry: -1 } },
      { n: 'أرسل الأمن', fx: { unrest: 4, pop: -2, sec: 3 } }] },
    { id: 'press', t: 'قانون تنظيم الصحافة', d: 'مشروع قانون يوسع صلاحيات الرقابة على الصحف.', opts: [
      { n: 'أقرّه', fx: { sec: 4, pop: -3, unrest: 2 } },
      { n: 'ارفضه', fx: { pop: 2, sec: -1 } }] },
    { id: 'judge', t: 'قاضٍ جديد للمحكمة العليا', d: 'مقعد شاغر في المحكمة العليا والقرار بيدك.', opts: [
      { n: 'قاضٍ إصلاحي (6 مليار)', cost: 6, fx: { corrupt: -5, pop: 2 } },
      { n: 'قاضٍ موالٍ', fx: { corrupt: 3, sec: 2, pop: -1 } }] },
    { id: 'flood', t: 'فيضان في الدلتا', d: 'مياه الفيضان غمرت قرى ومحاصيل في الشمال.', opts: [
      { n: 'إغاثة عاجلة (7 مليار)', cost: 7, fx: { pop: 4, unrest: -3, food: -1 } },
      { n: 'تجاهل', fx: { pop: -5, unrest: 4, food: -3 } }] }
  ];

  function applyFx(fx) {
    if (!fx) return;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (k === 'budget') S.res.budget += v;
      else if (k === 'corrupt') S.corrupt = clamp((S.corrupt == null ? 22 : S.corrupt) + v, 0, 100);
      else if (k === 'infl') S.ind.infl = clamp(S.ind.infl + v, 0, 60);
      else if (k === 'unemp') S.ind.unemp = clamp(S.ind.unemp + v, 1, 45);
      else if (k === 'sec') S.ind.sec = clamp(S.ind.sec + v, 0, 100);
      else if (k === 'unrest') S.unrest = clamp(S.unrest + v, 0, 100);
      else if (k === 'pop') S.res.popularity = clamp(S.res.popularity + v, 0, 100);
      else if (S.res[k] != null) S.res[k] = clamp(S.res[k] + v, 0, 100);
    });
  }

  /* ===== batch 8: شجرة بحث، بنية تحتية، عصور، ترتيب عالمي، أهداف ===== */
  var TECHS = [
    { id: 'agri', n: 'الزراعة الذكية', c: 60, pre: [], d: '+0.3 غذاء شهرياً' },
    { id: 'solar', n: 'الطاقة الشمسية', c: 70, pre: [], d: '+0.3 طاقة شهرياً' },
    { id: 'cyber', n: 'الأمن السيبراني', c: 90, pre: [], d: '+6 أمن' },
    { id: 'auto', n: 'التصنيع الآلي', c: 120, pre: ['solar'], d: '+0.4 صناعة و+0.5 مليار شهرياً' },
    { id: 'pharma', n: 'صناعة الدواء', c: 110, pre: ['agri'], d: '+0.3 شعبية شهرياً' },
    { id: 'missile', n: 'صواريخ دقيقة', c: 150, pre: ['auto'], d: '+8% قوة الجيش' },
    { id: 'ai', n: 'الذكاء الاصطناعي', c: 200, pre: ['cyber', 'auto'], d: '+1 مليار و+0.3 صناعة شهرياً' },
    { id: 'space', n: 'برنامج فضائي', c: 260, pre: ['ai'], d: '+4 شعبية وهيبة عالمية' }
  ];
  // d69 · item 65: research unlocks named units and buildings
  var ADVU = [
    { k: 'drone', n: 'مسيّرات هجومية', tech: 'cyber', c: 4, mp: 18, p: 2, d: 'وحدة استطلاع وضرب بعيد' },
    { k: 'rocket', n: 'لواء صواريخ', tech: 'missile', c: 7, mp: 30, p: 3, d: 'ردع بعيد المدى' },
    { k: 'orbit', n: 'وحدة فضاء عسكرية', tech: 'space', c: 9, mp: 20, p: 3, d: 'مراقبة ومعلومات' }
  ];
  var BLDG = [
    { k: 'solarplant', n: 'محطة شمسية', tech: 'solar', c: 8, d: '+0.6 طاقة شهرياً' },
    { k: 'drugs', n: 'مصنع أدوية', tech: 'pharma', c: 10, d: '+0.5 صحة شهرياً' },
    { k: 'datacenter', n: 'مركز بيانات', tech: 'ai', c: 14, d: '+0.8 مليار شهرياً' }
  ];
  // d69 · item 66: ideology path
  var IDEOS = [
    { k: 'dem', n: 'ديمقراطية', ic: 'scale', pw: '+0.5 شعبية و-1 اضطراب شهرياً', rk: 'انتخابات كل ٢٤ شهراً: تحت ٥٠٪ شعبية تخسر الحكومة' },
    { k: 'strong', n: 'قبضة قوية', ic: 'sword', pw: 'أمر إضافي كل شهر، وقمع أرخص', rk: 'خطر انقلاب يرتفع كلما هبطت روح الجيش' },
    { k: 'relig', n: 'دينية', ic: 'book', pw: '+0.6 شعبية و-1.2 اضطراب شهرياً', rk: 'انقسام اجتماعي، والبحث أبطأ بـ٢٥٪' }
  ];
  // d69 · item 68: protest waves with named demands
  var DEMANDS = [
    { k: 'prices', n: 'خفض الأسعار', c: 10, d: 'دعم أسعار الغذاء' },
    { k: 'jobs', n: 'وظائف للشباب', c: 14, d: 'برنامج توظيف' },
    { k: 'wages', n: 'رفع الأجور', c: 12, d: 'زيادة الرواتب' },
    { k: 'corrupt', n: 'محاسبة الفساد', c: 6, d: 'لجان محاسبة' },
    { k: 'services', n: 'إصلاح الخدمات', c: 9, d: 'خدمات ومرافق' },
    { k: 'freedom', n: 'حرية التعبير', c: 4, d: 'توسيع الحريات' }
  ];
  function demandOf(k) { var r = null; DEMANDS.forEach(function (x) { if (x.k === k) r = x; }); return r; }
  // d69 · item 69: referendum to settle a contested policy
  var POLICIES = [
    { k: 'const', n: 'تعديل الدستور', d: '+1 أمر شهرياً وشرعية أعلى', rk: 'معارضة تقول إنه تفصيل على المقاعد' },
    { k: 'subsidy', n: 'رفع الدعم تدريجياً', d: '+1.5 مليار شهرياً', rk: 'الشارع يرفض رفع الأسعار' },
    { k: 'peace', n: 'اتفاق سلام إقليمي', d: 'علاقات أفضل مع الجيران و-4 اضطراب', rk: 'المتشددون يرفضون التنازلات' },
    { k: 'powers', n: 'توسيع صلاحيات الحكومة', d: '+1 أمر و+0.3 هيبة', rk: 'المعارضة تصفه بالانقلاب على الدستور' }
  ];
  function policyOf(k) { var r = null; POLICIES.forEach(function (x) { if (x.k === k) r = x; }); return r; }
  // d69 · item 70: press conferences — three questions, three answers
  var PRESSQ = [
    { q: 'الأسعار ترتفع. هل ستخفضها؟', opts: [
      { t: 'حزمة دعم فورية', fx: { youth: 5, biz: -3, pop: 2, unrest: -3 }, cost: 6 },
      { t: 'الأسعار يحددها السوق', fx: { biz: 4, youth: -4, pop: -1 }, cost: 0 },
      { t: 'ندرس الأمر بعناية', fx: { pop: -1 }, cost: 0 }
    ] },
    { q: 'هل ستشدّد القبضة الأمنية؟', opts: [
      { t: 'حملة أمنية شاملة', fx: { army: 4, youth: -3, clergy: -2, sec: 4, pop: -1 }, cost: 4 },
      { t: 'القانون يكفي', fx: { youth: 3, army: -2, pop: 1 }, cost: 0 }
    ] },
    { q: 'الشباب يطالبون بالتعليم. ماذا تعرض؟', opts: [
      { t: 'استثمار في التعليم', fx: { youth: 5, biz: -1, pop: 2 }, cost: 8 },
      { t: 'لا زيادة في الإنفاق', fx: { biz: 3, youth: -4, pop: -1 }, cost: 0 }
    ] },
    { q: 'كيف تصف علاقتك بالجيش؟', opts: [
      { t: 'الجيش درع الوطن', fx: { army: 5, youth: -1, pop: 1 }, cost: 0 },
      { t: 'الجيش تحت القانون', fx: { army: -3, youth: 3, clergy: 1, pop: 1 }, cost: 0 }
    ] },
    { q: 'ما موقفك من دور الدين في المجتمع؟', opts: [
      { t: 'الدين أساس الهوية', fx: { clergy: 5, youth: -2, pop: 1 }, cost: 0 },
      { t: 'الدولة مدنية للجميع', fx: { clergy: -4, youth: 4, biz: 1 }, cost: 0 }
    ] },
    { q: 'رجال الأعمال يشتكون من الضرائب.', opts: [
      { t: 'تخفيض ضريبي', fx: { biz: 5, pop: -1 }, cost: 5 },
      { t: 'الضرائب تبقى', fx: { biz: -3, youth: 2, pop: 1 }, cost: 0 }
    ] }
  ];
  // d69 · item 72: national traits per country
  var TRAITS = {
    oil: { n: 'دولة نفطية', d: 'طاقة +12 وميزانية +2', fx: { energy: 12, budget: 2 } },
    agri: { n: 'أرض زراعية', d: 'غذاء +12 وميزانية +1', fx: { food: 12, budget: 1 } },
    industry: { n: 'قاعدة صناعية', d: 'صناعة +10', fx: { industry: 10 } },
    trade: { n: 'مركز تجاري', d: 'ميزانية +3 وعلاقات +6', fx: { budget: 3, rel: 6 } },
    tourism: { n: 'مقصد سياحي', d: 'شعبية +4 وميزانية +1', fx: { pop: 4, budget: 1 } },
    strait: { n: 'موقع استراتيجي', d: 'أمن +6 وعلاقات +4', fx: { sec: 6, rel: 4 } },
    tech: { n: 'قوة تقنية', d: 'نقاط بحث +40', fx: { tech: 40 } },
    manpower: { n: 'قوة بشرية', d: 'قوة بشرية +40', fx: { mp: 40 } }
  };
  var CTRAIT = {
    EG: 'strait', SA: 'oil', AE: 'trade', KW: 'oil', QA: 'oil', OM: 'oil', DZ: 'oil', LY: 'oil', NG: 'oil', IQ: 'oil',
    IR: 'oil', AZ: 'oil', KZ: 'oil', RU: 'oil', NO: 'oil', VE: 'oil',
    BR: 'agri', AR: 'agri', UA: 'agri', ET: 'agri', SD: 'agri', PK: 'manpower', IN: 'manpower', ID: 'manpower',
    US: 'tech', CN: 'industry', DE: 'industry', JP: 'tech', KR: 'tech', CH: 'tech', GB: 'trade', NL: 'trade',
    SG: 'trade', TR: 'trade', MA: 'tourism', TN: 'tourism', GR: 'tourism', ES: 'tourism', IT: 'tourism',
    FR: 'tourism', TH: 'tourism', ZA: 'industry', MX: 'industry', PL: 'industry', VN: 'industry'
  };
  function traitOf(iso) {
    if (CTRAIT[iso]) return CTRAIT[iso];
    var c = stats(iso);
    if ((c.energy || 0) >= 70) return 'oil';
    if ((c.food || 0) >= 65) return 'agri';
    if ((c.industry || 0) >= 62) return 'industry';
    if ((c.budget || 0) >= 120) return 'trade';
    if ((c.pop || 0) >= 90) return 'manpower';
    return 'tourism';
  }
  function applyTrait(iso) {
    var k = traitOf(iso), t = TRAITS[k];
    if (!t) return;
    S.trait = k;
    var f = t.fx || {};
    if (f.energy) S.res.energy = clamp(S.res.energy + f.energy, 0, 100);
    if (f.food) S.res.food = clamp(S.res.food + f.food, 0, 100);
    if (f.industry) S.res.industry = clamp(S.res.industry + f.industry, 0, 100);
    if (f.budget) S.res.budget += f.budget;
    if (f.pop) S.res.popularity = clamp(S.res.popularity + f.pop, 0, 100);
    if (f.sec) S.res.security = clamp((S.res.security || 55) + f.sec, 0, 100);
    if (f.tech) S.tech.pts = (S.tech.pts || 0) + f.tech;
    if (f.mp) S.manpower = (S.manpower || 0) + f.mp;
    if (f.rel) Object.keys(S.rel).forEach(function (k2) { S.rel[k2] = clamp((S.rel[k2] || 50) + f.rel, 0, 100); });
  }
  // d69 · item 73: world events calendar 2027-2040
  var WORLD = [
    { y: 2027, m: 6, n: 'ركود عالمي خفيف', d: 'الطلب يهبط والميزانيات تضيق', fx: { budget: -3, oil: -10, goods: -8 } },
    { y: 2027, m: 11, n: 'قمة مناخية', d: 'ضغط على الدول المنتجة للنفط', fx: { rel: 3, oil: -6 } },
    { y: 2028, m: 3, n: 'قفزة في أسعار النفط', d: 'المنتجون يربحون والمستوردون يدفعون', fx: { oil: 22 } },
    { y: 2028, m: 9, n: 'أزمة شحن في الممرات', d: 'كلفة الاستيراد ترتفع', fx: { goods: 14, budget: -2 } },
    { y: 2029, m: 2, n: 'اتفاق تجاري إقليمي', d: 'العلاقات تتحسن والتجارة تنشط', fx: { rel: 6, budget: 2 } },
    { y: 2029, m: 8, n: 'موجة جفاف إقليمية', d: 'الغذاء يغلو', fx: { wheat: 18, food: -4 } },
    { y: 2030, m: 1, n: 'بطولة عالمية للرياضة', d: 'هيبة وصورة إيجابية', fx: { pop: 3, rel: 3 } },
    { y: 2030, m: 7, n: 'طفرة تقنية عالمية', d: 'الاستثمار في البحث يتسارع', fx: { tech: 30, budget: 2 } },
    { y: 2031, m: 4, n: 'أزمة ديون عالمية', d: 'الاقتراض يغلو', fx: { budget: -4 } },
    { y: 2032, m: 5, n: 'ارتفاع أسعار الغذاء', d: 'ضغط على الشارع', fx: { wheat: 20, unrest: 4 } },
    { y: 2033, m: 3, n: 'معاهدة أمن إقليمي', d: 'التوتر يهبط', fx: { rel: 5, sec: 5 } },
    { y: 2034, m: 10, n: 'انهيار سعري في السلع', d: 'المصدرون يخسرون', fx: { oil: -18, goods: -10 } },
    { y: 2035, m: 6, n: 'موجة حرارة قياسية', d: 'الطاقة والغذاء تحت ضغط', fx: { energy: -4, food: -5, unrest: 3 } },
    { y: 2036, m: 2, n: 'تحالف اقتصادي جديد', d: 'فرص تصدير أوسع', fx: { rel: 4, budget: 3 } },
    { y: 2037, m: 9, n: 'أزمة سيولة عالمية', d: 'الميزانية تضيق', fx: { budget: -5 } },
    { y: 2038, m: 4, n: 'صدمة طاقة', d: 'الطاقة تتبدل بين الرابح والخاسر', fx: { oil: 26, energy: 3 } },
    { y: 2039, m: 1, n: 'اتفاق مناخي ملزم', d: 'كلفة انتقال الطاقة', fx: { budget: -3, rel: 4 } },
    { y: 2040, m: 5, n: 'قمة عالمية كبرى', d: 'فرصة لصورة دولية', fx: { pop: 4, rel: 5 } }
  ];
  function worldEventsFor(y, m) { return WORLD.filter(function (e) { return e.y === y && e.m === m; }); }
  // d69 · item 82: regional blocs with real perks
  var BLOCS = [
    { k: 'arab', n: 'التحالف العربي', fee: 2, d: 'تجارة حرة: عائد شهري يزيد مع قوة العلاقات', p: 'trade' },
    { k: 'afr', n: 'التجمع الأفريقي الاقتصادي', fee: 1.5, d: 'بحث مشترك: +6 نقاط بحث شهرياً', p: 'tech' },
    { k: 'med', n: 'شراكة المتوسط', fee: 2.5, d: 'دفاع متبادل: أمن +4 شهرياً ودعم أثناء الحرب', p: 'def' }
  ];
  var INFRA = {
    roads: { n: 'الطرق', d: '+0.25 صناعة شهرياً لكل مستوى', c: [14, 26, 40, 56] },
    power: { n: 'الكهرباء', d: '+0.3 طاقة شهرياً لكل مستوى', c: [16, 28, 42, 58] },
    water: { n: 'المياه', d: '+4 مياه فوراً لكل مستوى', c: [12, 24, 36, 52] },
    net: { n: 'الاتصالات', d: '+0.2 مليار دخل شهرياً لكل مستوى', c: [18, 30, 44, 60] }
  };
  var ERAS = [
    { n: 'دولة ناشئة', d: 0 }, { n: 'دولة صناعية', d: 60 }, { n: 'قوة إقليمية', d: 110 },
    { n: 'قوة عالمية', d: 180 }, { n: 'قوة عظمى', d: 260 }
  ];
  var GOALS = [
    { id: 'econ', n: 'اقتصاد كبير', d: 'الميزانية 400 مليار', f: function () { return S.res.budget >= 400; } },
    { id: 'mil', n: 'جيش كبير', d: 'الجيش 400 ألفاً', f: function () { return S.res.army >= 400; } },
    { id: 'tech', n: 'دولة تقنية', d: 'خمس تقنيات مكتملة', f: function () { return S.tech.done.length >= 5; } },
    { id: 'diplo', n: 'تحالفات', d: 'خمسة تحالفات', f: function () { return Object.keys(S.d.ally).filter(function (k) { return S.d.ally[k]; }).length >= 5; } },
    { id: 'era', n: 'قوة عالمية', d: 'الوصول إلى العصر الرابع', f: function () { return (S.era || 0) >= 3; } }
  ];

  function act(a, iso, val) {
    var r = { ok: false, msg: '' };
    var nm = iso ? nameOf(iso) : '';
    switch (a) {
      case 'embassy':
        if (S.d.embassy[iso]) return { ok: false, msg: 'السفارة مفتوحة بالفعل' };
        if (S.res.budget < COST.embassy) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.embassy;
        S.d.embassy[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 9, -100, 100);
        note('افتتحت سفارة في ' + nm, 'good');
        return { ok: true, msg: 'تم افتتاح سفارة في ' + nm + ' — العلاقة +9' };
      case 'logistics': {
        var wc = Object.keys(S.d.war).filter(function (k) { return S.d.war[k]; }).length;
        if (!wc) return { ok: false, msg: 'لا حرب قائمة' };
        if (!spend(1)) return noOrders();
        S.logi = (S.logi || 0) + 1;
        return { ok: true, msg: 'عقدت صفقة إمداد — الشهر القادم بلا تآكل' };
      }
      case 'buildline': {
        var ln = null;
        LINES.forEach(function (x) { if (x.id === iso) ln = x; });
        if (!ln) return { ok: false, msg: 'لا يوجد خط بهذا الاسم' };
        if (!S.lines) S.lines = [];
        if (S.lines.indexOf(iso) >= 0) return { ok: false, msg: 'الخط قائم بالفعل' };
        if (S.res.budget < ln.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + ln.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ln.cost;
        S.lines.push(iso);
        note('أنشأت ' + ln.n, 'good');
        return { ok: true, msg: ln.n + ' — يعمل إن توفر ' + ln.d };
      }
      case 'bailout': {
        if (!S.bailout) return { ok: false, msg: 'لا يوجد عرض إنقاذ' };
        var bo = S.bailout;
        S.res.budget += bo.amt;
        S.res.popularity = clamp(S.res.popularity - bo.pop, 0, 100);
        S.unrest = clamp(S.unrest + bo.unr, 0, 100);
        S.rating = clamp(S.rating + 14, 0, 100);
        S.austerity = 1;
        S.bailout = null;
        note('قبلت الإنقاذ المالي بشرط التقشف', 'mid');
        return { ok: true, msg: 'الإنقاذ: +' + bo.amt + ' مليار مقابل شعبية -' + bo.pop + ' وتقشف' };
      }
      case 'court': {
        var od = outletDef(iso);
        if (!od) return { ok: false, msg: 'لا توجد منصة بهذا الاسم' };
        if (S.res.budget < 5) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 5;
        var oo = null;
        outlets().forEach(function (o) { if (o.id === iso) oo = o; });
        oo.st = clamp(oo.st + 25, -100, 100);
        outlets().forEach(function (o) {
          if (o.id !== iso && outletDef(o.id) && outletDef(o.id).aud !== od.aud) o.st = clamp(o.st - 8, -100, 100);
        });
        note('استضفت ' + od.n, 'good');
        return { ok: true, msg: 'استضفت ' + od.n + ' — موقفها معك، ومنصة منافسة غضبت' };
      }
      case 'sack': {
        if (!S.cab || !S.cab[iso]) return { ok: false, msg: 'لا يوجد وزير بهذا الاسم' };
        var mw = S.cab[iso];
        if (!spend(1)) return noOrders();
        mw.lv = Math.max(1, mw.lv - 1);
        mw.loy = 50; mw.scan = 0;
        var hit = S.corrupt > 40 ? 3 : -3;
        S.res.popularity = clamp(S.res.popularity + hit, 0, 100);
        Object.keys(S.cab).forEach(function (k) { if (k !== iso) S.cab[k].loy = clamp(S.cab[k].loy - 7, 0, 100); });
        note('أقالة ' + MNAME[iso], hit > 0 ? 'good' : 'bad');
        return { ok: true, msg: 'أقلت ' + MNAME[iso] + ' — شعبية ' + (hit > 0 ? '+' : '') + hit + ' وولاء الباقين -7' };
      }
      case 'coalition': {
        if (!S.elec || !S.elec.offer) return { ok: false, msg: 'لا يوجد عرض ائتلاف' };
        var fo = S.elec.offer;
        if (fo.id !== iso) return { ok: false, msg: 'هذا ليس العرض المطروح' };
        if (S.res.budget < fo.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + fo.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= fo.cost;
        S.res.popularity = clamp(S.res.popularity - Math.round(fo.pop / 3), 0, 100);
        S.elec.coal = fo.id;
        S.elec.majority = true;
        S.elec.won = (S.elec.won || 0) + 1;
        S.unrest = clamp(S.unrest - 5, 0, 100);
        S.elec.offer = null;
        note('شكّلت حكومة ائتلافية', 'good');
        return { ok: true, msg: 'ائتلاف مع ' + partyName(fo.id) + ' — ' + fo.cost + ' مليار وتنازلات' };
      }
      case 'openvote': {
        if (!S.d.org || !S.d.org[iso]) return { ok: false, msg: 'لست عضواً في هذه الكتلة' };
        if (!spend(1)) return noOrders();
        openVote(iso);
        return { ok: true, msg: 'فتحت تصويتاً في الكتلة' };
      }
      case 'lobby': {
        if (!S.vote) return { ok: false, msg: 'لا يوجد تصويت مفتوح' };
        var mm = null;
        S.vote.members.forEach(function (m) { if (m.iso === iso) mm = m; });
        if (!mm) return { ok: false, msg: 'ليست عضواً في هذه الكتلة' };
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        var p = 0.35 + rel(iso) / 260 + S.spy.level * 0.05;
        if (Math.random() < p) {
          mm.lean = clamp(mm.lean + 1, -2, 2);
          mm.courted++;
          return { ok: true, msg: 'استملت ' + nm + ' — موقفه الآن ' + (mm.lean > 0 ? 'معك' : mm.lean < 0 ? 'ضدك' : 'متردد') };
        }
        return { ok: true, msg: nm + ' أخذ المال ولم يلتزم بشيء' };
      }
      case 'castvote': {
        if (!S.vote || S.vote.result) return { ok: false, msg: 'لا يوجد تصويت جاهز' };
        if (!spend(1)) return noOrders();
        var tl = voteTally();
        var res = S.vote.res;
        S.vote.result = tl.pass ? 'pass' : 'fail';
        var mlist = S.vote.members.map(function (m) { return m.iso; });
        if (res === 'condemn') {
          if (tl.pass) {
            S.res.popularity = clamp(S.res.popularity - 5, 0, 100);
            S.sanction = (S.sanction || 0) + 1;
            mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) - 6, -100, 100); });
            note('أصدرت الكتلة قرار إدانة ضدك', 'bad');
            return { ok: true, msg: 'القرار مرّ: إدانة — شعبية -5 وعقوبات +1' };
          }
          S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
          mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) + 2, -100, 100); });
          note('فشل قرار الإدانة ضدك', 'good');
          return { ok: true, msg: 'سقط القرار — شعبية +3' };
        }
        if (tl.pass) {
          S.res.budget += 8;
          mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) + 4, -100, 100); });
          note('الكتلة أقرّت قرار دعم', 'good');
          return { ok: true, msg: 'القرار مرّ: دعم — +8 مليار وعلاقات +4' };
        }
        return { ok: true, msg: 'سقط قرار الدعم — لا شيء هذه المرة' };
      }
      case 'negotiate': {
        var gi2 = parseInt(iso, 10), gp2 = S.groups[gi2];
        if (!gp2) return { ok: false, msg: 'لا يوجد تنظيم بهذا الرقم' };
        var dc = 8 + Math.round(gp2.s * 0.25);
        if (S.res.budget < dc) return { ok: false, msg: 'الميزانية لا تكفي (' + dc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= dc;
        gp2.mood = clamp(gp2.mood + 35, 0, 100);
        gp2.s = clamp(gp2.s - 10, 0, 100);
        S.unrest = clamp(S.unrest - 3, 0, 100);
        note('تفاوض مع ' + gp2.n, 'mid');
        return { ok: true, msg: 'اتفاق مع ' + gp2.n + ': قوّتهم -10 وسخط -3 مقابل ' + dc + ' مليار' };
      }
      case 'refuse': {
        var gi3 = parseInt(iso, 10), gp3 = S.groups[gi3];
        if (!gp3) return { ok: false, msg: 'لا يوجد تنظيم بهذا الرقم' };
        gp3.mood = clamp(gp3.mood - 25, 0, 100);
        gp3.s = clamp(gp3.s + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.unrest = clamp(S.unrest + 1.5, 0, 100);
        note('رفضت مطالب ' + gp3.n, 'mid');
        return { ok: true, msg: 'رفضت مطالب ' + gp3.n + ' — قوّتهم +6 وشعبيتك +2' };
      }
      case 'signctr': {
        var off = null;
        (S.ctrOffers || []).forEach(function (o) { if (o.iso === iso) off = o; });
        if (!off) return { ok: false, msg: 'لا يوجد عرض تجاري من هذه الدولة' };
        if (!spend(1)) return noOrders();
        S.ctr = S.ctr || [];
        S.ctr.push({ id: 'c' + S.turn + '_' + iso + '_' + off.g, iso: off.iso, g: off.g, q: off.q,
          p: off.p, left: off.months, pen: off.pen });
        S.ctrOffers = (S.ctrOffers || []).filter(function (o) { return o !== off; });
        S.rel[iso] = clamp(rel(iso) + 4, -100, 100);
        note('عقد تجاري مع ' + nm + ': ' + off.gn, 'good');
        return { ok: true, msg: 'عقد ' + off.gn + ' مع ' + nm + ' — ' + off.months + ' شهر' };
      }
      case 'breakctr': {
        var cc = null;
        (S.ctr || []).forEach(function (x) { if (x.id === iso) cc = x; });
        if (!cc) return { ok: false, msg: 'لا يوجد عقد بهذا الرقم' };
        S.res.budget -= cc.pen * 2;
        S.rel[cc.iso] = clamp(rel(cc.iso) - 12, -100, 100);
        S.ctr = S.ctr.filter(function (x) { return x !== cc; });
        note('فسخت عقداً تجارياً مع ' + nameOf(cc.iso), 'bad');
        return { ok: true, msg: 'فسخت العقد — غرامة ' + (cc.pen * 2) + ' مليار والعلاقة -12' };
      }
      case 'pact':
        if (S.d.pact[iso]) return { ok: false, msg: 'الميثاق موقّع بالفعل' };
        if (S.res.budget < COST.pact) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.pact;
        S.d.pact[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 13, -100, 100);
        note('وقّعت ميثاق عدم اعتداء مع ' + nm, 'good');
        return { ok: true, msg: 'ميثاق عدم اعتداء مع ' + nm + ' — العلاقة +13' };
      case 'alliance':
        if (S.d.ally[iso]) return { ok: false, msg: 'تحالف قائم بالفعل' };
        if (rel(iso) < 45) return { ok: false, msg: 'العلاقة أقل من 45 — قرّبها أولاً' };
        if (S.res.budget < COST.alliance) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.alliance;
        S.d.ally[iso] = true; S.d.pact[iso] = true; S.d.embassy[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 18, -100, 100);
        note('تحالف استراتيجي مع ' + nm, 'good');
        return { ok: true, msg: 'تحالف مع ' + nm + ' — العلاقة +18' };
      case 'unvote':
        if (S.res.budget < COST.unvote) return { ok: false, msg: 'الميزانية لا تكفي (2 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.unvote;
        S.rel[iso] = clamp(rel(iso) + 5, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        note('صوّتت مصر لصالح ' + nm + ' في الأمم المتحدة', 'good');
        return { ok: true, msg: 'تصويت الأمم المتحدة لصالح ' + nm + ' — العلاقة +5' };
      case 'aid': {
        if (S.res.budget < COST.aid) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.aid;
        var ag = S.d.ally[iso] ? 16 : 12;
        S.rel[iso] = clamp(rel(iso) + ag, -100, 100);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.d.aid[iso] = (S.d.aid[iso] || 0) + 1;
        if (S.d.sanction[iso] && rel(iso) > 45) delete S.d.sanction[iso];
        note('مساعدات مصرية لـ' + nm, 'good');
        return { ok: true, msg: 'مساعدات 6 مليار لـ' + nm + ' — العلاقة +' + ag };
      }
      case 'blockade': {
        if (S.d.blockade[iso]) {
          if (!spend(1)) return noOrders();
          delete S.d.blockade[iso];
          S.rel[iso] = clamp(rel(iso) + 4, -100, 100);
          note('رفعت الحصار البحري عن ' + nm, 'good');
          return { ok: true, msg: 'رُفع الحصار عن ' + nm };
        }
        if ((S.mil.navy || 0) < 1) return { ok: false, msg: 'تحتاج وحدة بحرية واحدة على الأقل' };
        if (S.res.budget < COST.blockade) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        if (!spend(2)) return noOrders();
        S.res.budget -= COST.blockade;
        S.d.blockade[iso] = true;
        S.rel[iso] = clamp(rel(iso) - 18, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        if (Math.random() < 0.65) S.d.sanction[iso] = true;
        note('حصار بحري على ' + nm, 'bad');
        return { ok: true, msg: 'حصار بحري على ' + nm + ' — قوته -15%، العلاقة -18' + (S.d.sanction[iso] ? '، وردّ بعقوبات عليك' : '') };
      }
      case 'joinorg': {
        var org = null;
        ORGS.forEach(function (o) { if (o.id === iso) org = o; });
        if (!org) return { ok: false, msg: 'منظمة غير معروفة' };
        if (S.d.org[org.id]) return { ok: false, msg: 'عضو بالفعل في ' + org.name };
        if (S.res.budget < org.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + org.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= org.cost;
        S.d.org[org.id] = true;
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp(S.rel[k] + org.rel, -100, 100); });
        note('انضمت مصر إلى ' + org.name, 'good');
        return { ok: true, msg: 'انضمام إلى ' + org.name + ' — العلاقة +' + org.rel + ' مع الجميع' };
      }
      case 'embargo':
        if (S.d.embargo[iso]) {
          if (!spend(1)) return noOrders();
          delete S.d.embargo[iso];
          S.rel[iso] = clamp(rel(iso) + 5, -100, 100);
          note('رفعت الحظر عن ' + nm, 'good');
          return { ok: true, msg: 'رُفع الحظر عن ' + nm };
        }
        if (!spend(1)) return noOrders();
        S.d.embargo[iso] = true;
        S.rel[iso] = clamp(rel(iso) - 22, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        note('فرضت حظراً تجارياً على ' + nm, 'bad');
        return { ok: true, msg: 'حظر تجاري على ' + nm + ' — الشعبية +2، العلاقة -22' };
      case 'war': {
        if (S.d.war[iso]) return { ok: false, msg: 'أنت في حرب مع ' + nm + ' بالفعل' };
        if (cfOf(iso) > 0) return { ok: false, msg: 'هدنة سارية مع ' + nm + ' — ' + cfOf(iso) + ' شهر' };
        if (!spend(2)) return noOrders();
        var me = strength(S.me) * terrainMod(iso), them = strength(iso) * 1.22;
        var p = me / (me + them);
        var win = Math.random() < clamp(p * 1.08, 0.08, 0.93);
        var lines = [];
        lines.push('أرض ' + nm + ': ' + TERNAME[terrainOf(iso)]);
        if (win) {
          var W = applyWin(iso, nm);
          var gain = W.gain;
          S.res.budget += gain;
          S.res.popularity = clamp(S.res.popularity + W.pop, 0, 100);
          S.res.army = Math.max(40, S.res.army * 0.92);
          S.res.industry = clamp(S.res.industry - 2 + W.industry, 0, 100);
          S.rel[iso] = clamp(rel(iso) + W.rel, -100, 100);
          if (W.regime) note('سقط نظام ' + nm + ' بعد الحرب', 'good');
          note('انتصار عسكري على ' + nm, 'good');
          var cw = casualties(0.06), cm = moraleHit(-6);
          lines.push('انتصار على ' + nm + ': الميزانية +' + gain + ' مليار، الشعبية +7، خسائر ' + cw + ' وحدة، الروح ' + cm);
        } else {
          S.res.army = Math.max(40, S.res.army * 0.80);
          S.res.popularity = clamp(S.res.popularity - 13, 0, 100);
          S.res.budget -= 8;
          S.rel[iso] = clamp(rel(iso) - 30, -100, 100);
          note('هزيمة عسكرية أمام ' + nm, 'bad');
          var cl = casualties(0.18), cm2 = moraleHit(-14);
          lines.push('هزيمة أمام ' + nm + ': الجيش -20%، الشعبية -13، الميزانية -8، خسائر ' + cl + ' وحدة، الروح ' + cm2);
        }
        // العالم يتفاعل
        Object.keys(S.rel).forEach(function (k) {
          if (k !== iso) S.rel[k] = clamp(S.rel[k] - (win ? 5 : 3), -100, 100);
        });
        S.d.war[iso] = true;
        return { ok: true, msg: lines.join(' — '), war: win };
      }
      case 'wargoal': {
        if (!WGOALS[val]) return { ok: false, msg: '' };
        if (!S.goal) S.goal = {};
        S.goal[iso] = val;
        return { ok: true, msg: 'هدف الحرب مع ' + nm + ': ' + WGOALS[val] };
      }
      case 'mediate': {
        if (!S.d.war[iso]) return { ok: false, msg: 'لا حرب مع ' + nm };
        if (!spend(2)) return noOrders();
        delete S.d.war[iso];
        if (S.warM) delete S.warM[iso];
        if (!S.cf) S.cf = {};
        S.cf[iso] = 6;
        S.rel[iso] = clamp(rel(iso) + 8, -100, 100);
        note('وساطة دولية أنهت الحرب مع ' + nm, 'good');
        return { ok: true, msg: 'وساطة: انتهت الحرب وهدنة ٦ أشهر' };
      }
      case 'peace':
        if (!S.d.war[iso]) return { ok: false, msg: 'لا حرب مع ' + nm };
        if (!spend(1)) return noOrders();
        delete S.d.war[iso];
        if (!S.cf) S.cf = {};
        S.cf[iso] = 3;
        if (S.warM) delete S.warM[iso];
        S.rel[iso] = clamp(rel(iso) + 10, -100, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        note('وقف إطلاق نار مع ' + nm, 'good');
        return { ok: true, msg: 'وقف إطلاق نار مع ' + nm };
      case 'buy':
      case 'sell': {
        var g = null;
        D.GOODS.forEach(function (x) { if (x.id === iso) g = x; });
        if (!g) return { ok: false, msg: '' };
        var price = S.prices[g.id];
        if (a === 'buy') {
          var cost = Math.round(price * 0.055 * 10) / 10;
          if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
          if (S.res[g.res] >= 100) return { ok: false, msg: 'المخزون ممتلئ' };
          S.res.budget -= cost;
          S.res[g.res] = clamp(S.res[g.res] + g.amt, 0, 100);
          return { ok: true, msg: 'اشتريت ' + g.name + ' — ' + LBL[g.res] + ' +' + g.amt + ' (' + cost + ' مليار)' };
        } else {
          if (S.res[g.res] < g.amt) return { ok: false, msg: 'المخزون لا يكفي للبيع' };
          var gain = Math.round(price * 0.045 * 10) / 10;
          S.res[g.res] = clamp(S.res[g.res] - g.amt, 0, 100);
          S.res.budget += gain;
          return { ok: true, msg: 'بعت ' + g.name + ' — الميزانية +' + gain + ' مليار' };
        }
      }
      case 'upgrade': {
        var m = null;
        D.MIN.forEach(function (x) { if (x.id === iso) m = x; });
        if (!m) return { ok: false, msg: '' };
        var lv = S.min[m.id];
        if (lv >= 3) return { ok: false, msg: 'وصلت لأعلى مستوى' };
        var c2 = m.cost + (lv - 1) * 4;
        if (S.res.budget < c2) return { ok: false, msg: 'الميزانية لا تكفي (' + c2 + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= c2;
        S.min[m.id] = lv + 1;
        note('ترقية وزارة ' + m.name + ' للمستوى ' + (lv + 1), 'good');
        return { ok: true, msg: m.name + ' أصبحت المستوى ' + (lv + 1) };
      }
      case 'speech':
        if (S.res.budget < COST.speech) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.speech;
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        return { ok: true, msg: 'خطاب للشعب — الشعبية +3' };
      case 'media':
        if (S.res.budget < COST.media) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.media;
        S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
        return { ok: true, msg: 'حملة إعلامية — الشعبية +6' };
      case 'subsidy':
        if (S.res.budget < COST.subsidy) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.subsidy;
        S.res.food = clamp(S.res.food + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        return { ok: true, msg: 'دعم الغذاء — الغذاء +6، الشعبية +2' };
      case 'salaries':
        if (S.res.budget < COST.salaries) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.salaries;
        S.res.popularity = clamp(S.res.popularity + 7, 0, 100);
        return { ok: true, msg: 'زيادة الرواتب — الشعبية +7' };
      case 'aid': {
        if (rel(iso) < 55) return { ok: false, msg: 'العلاقة أقل من 55 — لن يقدّم ' + nm + ' مساعدة' };
        if (!spend(1)) return noOrders();
        var base = stats(iso).budget;
        var amount = Math.round(clamp(base * 0.03, 4, 30));
        S.res.budget += amount;
        S.rel[iso] = clamp(rel(iso) - 6, -100, 100);
        note('مساعدات من ' + nm + ': +' + amount + ' مليار', 'good');
        return { ok: true, msg: 'مساعدات من ' + nm + ' — الميزانية +' + amount + ' مليار' };
      }
      case 'tax': {
        var lvl = parseInt(iso, 10);
        if (lvl === (S.taxRate || 1)) return { ok: false, msg: 'هذا هو معدل الضرائب الحالي' };
        if (!spend(1)) return noOrders();
        S.taxRate = lvl;
        note('تغيير معدل الضرائب إلى ' + ['منخفض', 'متوسط', 'مرتفع'][lvl], 'mid');
        return { ok: true, msg: 'الضرائب الآن ' + ['منخفضة (دخل أقل، شعبية أعلى)', 'متوسطة', 'مرتفعة (دخل أعلى، شعبية أقل)'][lvl] };
      }
      case 'borrow': {
        if (!spend(1)) return noOrders();
        var amt = 25;
        S.res.budget += amt;
        S.debt += amt * 1.1;
        S.loanRate = Math.min(0.03, (S.loanRate || 0.012) + 0.001);
        note('اقترضت ' + amt + ' مليار بفائدة ' + Math.round(S.loanRate * 1000) / 10 + '%', 'mid');
        return { ok: true, msg: 'اقترضت ' + amt + ' مليار — الدين ' + S.debt.toFixed(1) + ' وفائدته ارتفعت' };
      }
      case 'buyunit': {
        var BUY = { inf: 11, arm: 22, air: 40, navy: 46 };
        var bk = iso;
        if (!BUY[bk]) return { ok: false, msg: '' };
        if (S.res.budget < BUY[bk]) return { ok: false, msg: 'الميزانية لا تكفي (' + BUY[bk] + ' مليار)' };
        S.res.budget -= BUY[bk];
        S.mil[bk] = (S.mil[bk] || 0) + 1;
        S.morale = S.morale || { inf: 70, arm: 70, air: 70, navy: 70 };
        S.morale[bk] = clamp(S.morale[bk] + 4, 0, 100);
        note('شراء وحدة من سوق السلاح', 'mid');
        return { ok: true, msg: 'اشتريت وحدة — الشراء الفوري أغلى من التدريب لكنه لا يستهلك قوة بشرية' };
      }
      case 'arms-up': {
        if (!spend(1)) return noOrders();
        var lv = S.arms || 1;
        if (lv >= 3) return { ok: false, msg: 'المصنع في أعلى مستوى' };
        var cost = 14 + lv * 6;
        if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        S.res.budget -= cost;
        S.arms = lv + 1;
        note('ترقية مصنع الدفاع المحلي إلى المستوى ' + S.arms, 'good');
        return { ok: true, msg: 'المصنع الآن المستوى ' + S.arms + ' — دخل شهري أعلى' };
      }
      case 'reconcile': {
        if (!S.civil) return { ok: false, msg: 'لا حرب أهلية' };
        if (!spend(1)) return noOrders();
        if (S.res.budget < 20) return { ok: false, msg: 'الميزانية لا تكفي (20 مليار)' };
        S.res.budget -= 20;
        S.civil = false;
        S.unrest = clamp(S.unrest - 28, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
        note('مصالحة وطنية: انتهت الحرب الأهلية', 'good');
        return { ok: true, msg: 'المصالحة نجحت — السخط نزل 28 والشعبية +6' };
      }
      case 'anticorrupt': {
        if (!spend(1)) return noOrders();
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي لحملة بهذا الحجم' };
        S.res.budget -= 10;
        S.corrupt = Math.max(0, (S.corrupt == null ? 22 : S.corrupt) - 14);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        note('حملة ضد الفساد: الفساد نزل إلى ' + Math.round(S.corrupt) + '%', 'good');
        return { ok: true, msg: 'الفساد الآن ' + Math.round(S.corrupt) + '%' };
      }
      case 'regulate': {
        if (!spend(1)) return noOrders();
        S.black = Math.max(0, (S.black == null ? 18 : S.black) - 12);
        S.res.budget += 4;
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        note('تقنين السوق السوداء: دخل 4B وشعبية -3', 'mid');
        return { ok: true, msg: 'السوق السوداء الآن ' + Math.round(S.black) + '%' };
      }
      case 'repay': {
        if (!spend(1)) return noOrders();
        var pay = Math.min(15, S.debt, S.res.budget);
        if (pay < 1) return { ok: false, msg: 'الميزانية لا تكفي للسداد' };
        S.res.budget -= pay;
        S.debt -= pay;
        S.loanRate = Math.max(0.008, (S.loanRate || 0.012) - 0.0006);
        note('سدّدت ' + pay.toFixed(1) + ' مليار من الدين', 'good');
        return { ok: true, msg: 'سدّدت ' + pay.toFixed(1) + ' مليار — الدين ' + S.debt.toFixed(1) };
      }
      case 'spy':
      case 'sabotage':
      case 'incite': {
        if (!iso) return { ok: false, msg: '' };
        var cost = a === 'spy' ? 4 : (a === 'sabotage' ? 7 : 6);
        if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cost;
        var base = a === 'spy' ? 0.62 : (a === 'sabotage' ? 0.46 : 0.52);
        var chance = clamp(base + S.spy.level * 0.06, 0.15, 0.9);
        var hit = Math.random() < chance;
        var detect = Math.random() < (0.30 - S.spy.level * 0.04);
        var out = [];
        if (hit) {
          if (a === 'spy') {
            S.intel = S.intel || {};
            S.intel[iso] = { army: Math.round(strength(iso)), budget: Math.round(stats(iso).budget), at: S.turn };
            out.push('حصلت على ملف استخباراتي عن ' + nm);
          } else if (a === 'sabotage') {
            S.rel[iso] = clamp(rel(iso) - 6, -100, 100);
            out.push('تخريب ناجح في ' + nm + ': صناعتهم تراجعت هذا الشهر');
            S.sabotaged = iso;
          } else {
            S.rel[iso] = clamp(rel(iso) - 4, -100, 100);
            S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
            out.push('حملة إثارة نجحت داخل ' + nm);
          }
        } else {
          out.push('فشلت العملية في ' + nm);
        }
        if (detect) {
          S.rel[iso] = clamp(rel(iso) - 14, -100, 100);
          S.spy.level = Math.max(1, S.spy.level - 1);
          out.push('انكشفت العملية: العلاقة -14 وشبكة التجسس تراجعت');
          note('انكشاف عملية سرية في ' + nm, 'bad');
        }
        note(out.join(' — '), hit ? 'mid' : 'bad');
        return { ok: true, msg: out.join(' — ') };
      }
      case 'treaty': {
        if (!S.treaty) S.treaty = {};
        if (S.treaty[iso]) return { ok: false, msg: 'لديك معاهدة مع ' + nm + ' بالفعل' };
        if (!TNAME[val]) return { ok: false, msg: '' };
        var tc = treatyCost(iso);
        if (S.res.budget < tc) return { ok: false, msg: 'الميزانية لا تكفي (' + tc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= tc;
        S.treaty[iso] = { kind: val, left: 24, renews: 0 };
        S.rel[iso] = clamp(rel(iso) + 12, -100, 100);
        return { ok: true, msg: 'معاهدة ' + TNAME[val] + ' مع ' + nm + ' لمدة ٢٤ شهراً' };
      }
      case 'renew': {
        if (!S.treaty || !S.treaty[iso]) return { ok: false, msg: 'لا معاهدة مع ' + nm };
        var rc = treatyCost(iso);
        if (S.res.budget < rc) return { ok: false, msg: 'التجديد يحتاج ' + rc + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= rc;
        S.treaty[iso].renews++;
        S.treaty[iso].left = 24;
        return { ok: true, msg: 'جدّدت المعاهدة مع ' + nm + ' — التجديد القادم أغلى' };
      }
      case 'projstart': {
        var pid = val || iso;
        var pd = projDef(pid);
        if (!pd) return { ok: false, msg: '' };
        if (!S.proj) S.proj = {};
        if (S.proj[pd.id]) return { ok: false, msg: 'المشروع قائم بالفعل' };
        var first = Math.round(pd.c / pd.st);
        if (S.res.budget < first) return { ok: false, msg: 'المرحلة الأولى تحتاج ' + first + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= first;
        S.proj[pd.id] = { stage: 1, over: 0 };
        return { ok: true, msg: 'بدأت ' + pd.n + ' — المرحلة ١ من ' + pd.st };
      }
      case 'projfund': {
        var pid2 = val || iso;
        if (!S.proj || !S.proj[pid2]) return { ok: false, msg: 'المشروع غير قائم' };
        var pj = projDef(pid2), cur2 = S.proj[pid2];
        var cost2 = projStageCost(pid2);
        if (S.res.budget < cost2) return { ok: false, msg: 'المرحلة تحتاج ' + cost2 + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cost2;
        cur2.stage++;
        if (cur2.stage >= pj.st) {
          delete S.proj[pid2];
          S.res[pj.eff] = clamp((S.res[pj.eff] || 50) + 8, 0, 100);
          S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
          note('اكتمل ' + pj.n, 'good');
          return { ok: true, msg: 'اكتمل ' + pj.n + ': +8 ' + pj.eff + ' وشعبية +4' };
        }
        return { ok: true, msg: pj.n + ': المرحلة ' + cur2.stage + ' من ' + pj.st };
      }
      case 'tsanction': {
        if (!S.d.tsanc) S.d.tsanc = {};
        if (!TSEC[val]) return { ok: false, msg: '' };
        if (S.d.tsanc[iso] === val) { delete S.d.tsanc[iso]; return { ok: true, msg: 'رفعت عقوبات ' + TSEC[val] + ' عن ' + nm }; }
        if (!spend(1)) return noOrders();
        S.d.tsanc[iso] = val;
        S.rel[iso] = clamp(rel(iso) - 8, -100, 100);
        return { ok: true, msg: 'عقوبات على قطاع ' + TSEC[val] + ' في ' + nm + ' — العلاقة -8' };
      }
      case 'print': {
        if (!S.prints) S.prints = [];
        if (!spend(1)) return noOrders();
        S.res.budget += 8;
        S.ind.infl = clamp(S.ind.infl + 1.6, 0, 60);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.prints.push({ at: (S.turn || 0) + 12, amt: 8 });
        return { ok: true, msg: 'طبع ٨ مليارات الآن — الفاتورة بعد سنة' };
      }
      case 'bondissue': {
        if (bondTotal() >= 120) return { ok: false, msg: 'حجم السندات القائم مرتفع جداً' };
        if (!spend(1)) return noOrders();
        var amt = 20;
        var coup = Math.round((0.008 + (100 - (S.rating || 50)) / 100 * 0.010) * amt * 100) / 100;
        if (!S.bonds) S.bonds = [];
        S.bonds.push({ amt: amt, coupon: coup, left: 24 });
        S.res.budget += amt;
        note('إصدار سندات بقيمة ' + amt + ' مليار', 'mid');
        return { ok: true, msg: 'إصدار سندات: +' + amt + ' مليار، قسط شهري ' + coup + ' لمدة ٢٤ شهراً' };
      }
      case 'fundput': {
        if (!S.fund) S.fund = { bal: 0 };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 10;
        S.fund.bal += 10;
        return { ok: true, msg: 'أودعت ١٠ مليار — رصيد الصندوق ' + S.fund.bal.toFixed(1) };
      }
      case 'fundtake': {
        if (!S.fund) S.fund = { bal: 0 };
        if (S.fund.bal < 10) return { ok: false, msg: 'رصيد الصندوق أقل من ١٠' };
        if (!spend(1)) return noOrders();
        S.fund.bal -= 10;
        S.res.budget += 10;
        return { ok: true, msg: 'سحبت ١٠ مليار — رصيد الصندوق ' + S.fund.bal.toFixed(1) };
      }
      case 'comply': {
        var t0 = sancTier();
        if (!t0) return { ok: false, msg: 'لا عقوبات عليك' };
        if (!spend(1)) return noOrders();
        S.sanction = Math.max(0, (S.sanction || 0) - 2);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        var nt = sancTier();
        return { ok: true, msg: 'خطوة امتثال: العقوبات الآن ' + SANCN[nt] + ' (' + (S.sanction || 0) + ' من ٢٠) — شعبية -3' };
      }
      case 'devalue': {
        if (!S.cur) S.cur = { rate: 100 };
        if (curRate() <= 55) return { ok: false, msg: 'العملة منخفضة جداً بالفعل' };
        if (!spend(1)) return noOrders();
        S.cur.rate = clamp(S.cur.rate - 10, 40, 160);
        S.ind.infl = clamp(S.ind.infl + 1.2, 0, 60);
        S.res.budget += 6;
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        return { ok: true, msg: 'خفضت العملة إلى ' + Math.round(curRate()) + ': +6 مليار الآن، تضخم أعلى' };
      }
      case 'cintel': {
        if (!S.spy) S.spy = { level: 1 };
        if (spyDef() >= 4) return { ok: false, msg: 'مكافحة التجسس في أعلى مستوى' };
        var cc = 8 + spyDef() * 5;
        if (S.res.budget < cc) return { ok: false, msg: 'الميزانية لا تكفي (' + cc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cc;
        S.spy.def = spyDef() + 1;
        note('رفع مكافحة التجسس للمستوى ' + S.spy.def, 'good');
        return { ok: true, msg: 'مكافحة التجسس الآن المستوى ' + S.spy.def };
      }
      case 'intel-up': {
        if (S.spy.level >= 5) return { ok: false, msg: 'شبكة التجسس في أعلى مستوى' };
        var ic = 10 + S.spy.level * 6;
        if (S.res.budget < ic) return { ok: false, msg: 'الميزانية لا تكفي (' + ic + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ic;
        S.spy.level++;
        note('توسيع شبكة التجسس للمستوى ' + S.spy.level, 'good');
        return { ok: true, msg: 'شبكة التجسس الآن المستوى ' + S.spy.level };
      }
      case 'nuke': {
        var stage = S.nuke.stage;
        var costs = [22, 34, 48];
        if (stage >= 3) return { ok: false, msg: 'البرنامج النووي مكتمل — الردع قائم' };
        var nc = costs[stage];
        if (S.res.budget < nc) return { ok: false, msg: 'الميزانية لا تكفي (' + nc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= nc;
        S.nuke.stage++;
        var names = ['مفاعل بحثي', 'تخصيب وقدرة تصنيع', 'تجربة وردع نووي'];
        note('البرنامج النووي: ' + names[stage], 'mid');
        if (S.nuke.stage === 3) {
          S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
          Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp(S.rel[k] - 8, -100, 100); });
          S.sanction = clamp(S.sanction + 6, 0, 20);
          S.nuke.exposed = true;
          note('التجربة النووية انكشفت — عقوبات دولية ودخل أقل', 'bad');
        }
        return { ok: true, msg: 'البرنامج النووي: ' + names[stage] + (S.nuke.stage === 3 ? ' — الردع تحقق مع عقوبات' : '') };
      }
      case 'recruit': {
        var ut = iso;
        var UC = { inf: { cost: 6, months: 1, mp: 12 }, arm: { cost: 14, months: 2, mp: 18 },
          air: { cost: 26, months: 3, mp: 10 }, navy: { cost: 30, months: 3, mp: 12 } };
        var u = UC[ut];
        if (!u) return { ok: false, msg: '' };
        if (S.manpower < u.mp) return { ok: false, msg: 'القوة البشرية لا تكفي (تحتاج ' + u.mp + ' ألف)' };
        if (S.res.budget < u.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + u.cost + ' مليار)' };
        if (S.train.length >= 3) return { ok: false, msg: 'طابور التدريب ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= u.cost;
        S.manpower -= u.mp;
        S.train.push({ t: ut, left: u.months });
        var UN = { inf: 'مشاة', arm: 'مدرعات', air: 'طيران', navy: 'بحرية' };
        note('بدأ تدريب ' + UN[ut] + ' — ' + u.months + ' شهر', 'mid');
        return { ok: true, msg: 'تدريب ' + UN[ut] + ' بدأ، ينتهي بعد ' + u.months + ' شهر' };
      }
      case 'unit-up': {
        var ut2 = iso;
        if (!S.upg[ut2]) return { ok: false, msg: '' };
        if (S.upg[ut2] >= 3) return { ok: false, msg: 'الوحدة في أعلى مستوى' };
        var uc = 10 + S.upg[ut2] * 8;
        if (S.res.budget < uc) return { ok: false, msg: 'الميزانية لا تكفي (' + uc + ' مليار)' };
        if (S.train.length >= 3) return { ok: false, msg: 'طابور التدريب ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= uc;
        var umo = 1 + S.upg[ut2];
        S.train.push({ t: ut2, left: umo, up: true });
        note('بدأت ترقية وحدة — ' + umo + ' شهر', 'mid');
        return { ok: true, msg: 'الترقية بدأت، تنتهي بعد ' + umo + ' شهر' };
      }
      case 'supply': {
        var kind = iso;
        if (S.res.budget < 5) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (S.supply[kind] >= 100) return { ok: false, msg: 'المخزون ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 5;
        S.supply[kind] = clamp(S.supply[kind] + 22, 0, 100);
        return { ok: true, msg: (kind === 'fuel' ? 'وقود' : 'ذخيرة') + ' +22' };
      }
      case 'hire': {
        var post = iso, mpo = MINP[post];
        if (!mpo || !S.cab[post]) return { ok: false, msg: '' };
        var lv = S.cab[post].lv;
        if (lv >= 4) return { ok: false, msg: mpo.n + ' في أعلى مستوى' };
        var hc = 9 + lv * 7;
        if (S.res.budget < hc) return { ok: false, msg: 'الميزانية لا تكفي (' + hc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= hc;
        S.cab[post].lv = lv + 1;
        S.cab[post].tr = ri(0, TRAITS.length - 1);
        S.cab[post].loy = ri(60, 90);
        note('تعيين ' + mpo.n + ' المستوى ' + (lv + 1), 'good');
        return { ok: true, msg: mpo.n + ' الآن المستوى ' + (lv + 1) + ' — ' + TRAITS[S.cab[post].tr] };
      }
      case 'build': {
        var bk = iso, bp = BUILD[bk];
        if (!bp) return { ok: false, msg: '' };
        if (S.build.length >= 2) return { ok: false, msg: 'طابور الإنشاء ممتلئ (مشروعان)' };
        if (S.res.budget < bp.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + bp.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= bp.cost;
        S.build.push({ k: bk, left: bp.months });
        note('بدأ إنشاء ' + bp.n + ' — ' + bp.months + ' شهر', 'mid');
        return { ok: true, msg: 'إنشاء ' + bp.n + ' بدأ، ينتهي بعد ' + bp.months + ' شهر' };
      }
      case 'dec': {
        var pair = String(iso).split(':');
        var di = parseInt(pair[0], 10), oi = parseInt(pair[1], 10);
        var did = S.decs[di], dec = null;
        DECS.forEach(function (d) { if (d.id === did) dec = d; });
        if (!dec || !dec.opts[oi]) return { ok: false, msg: 'القرار لم يعد متاحاً' };
        var opt = dec.opts[oi];
        if (opt.cost && S.res.budget < opt.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + opt.cost + ' مليار)' };
        if (opt.cost) S.res.budget -= opt.cost;
        applyFx(opt.fx);
        S.decs.splice(di, 1);
        note(dec.t + ' — ' + opt.n, 'mid');
        return { ok: true, msg: dec.t + ': ' + opt.n };
      }
      case 'tv': {
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 6;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.5);
        S.media.spin = (S.media.spin || 0) + 0.6;
        applyFx({ pop: 3, unrest: -2 });
        note('حملة تلفزيونية — الشعبية +3', 'good');
        return { ok: true, msg: 'حملة تلفزيونية: الشعبية +3 والاضطراب -2' };
      }
      case 'social': {
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.25);
        S.media.spin = (S.media.spin || 0) + 0.35;
        applyFx({ pop: 1.5, unrest: -0.5 });
        note('حملة على السوشيال ميديا', 'good');
        return { ok: true, msg: 'حملة رقمية: الشعبية +1.5' };
      }
      case 'press': {
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 4;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.25);
        applyFx({ sec: 4, pop: -1, unrest: 2 });
        note('سيطرة على الصحافة — أمن +4 وشعبية -1', 'mid');
        return { ok: true, msg: 'الأمن +4 • الشعبية -1 • الاضطراب +2' };
      }
      case 'trial': {
        if (!spend(1)) return noOrders();
        var who = pick(['وزير سابق', 'مسؤول جمارك', 'مدير شركة حكومية']);
        applyFx({ corrupt: -6, pop: 2, unrest: 1 });
        S.cab.fin.loy = clamp(S.cab.fin.loy - 8, 20, 98);
        note('محاكمة ' + who + ' — الفساد -6', 'good');
        return { ok: true, msg: 'محاكمة ' + who + ': الفساد -6 والشعبية +2' };
      }
      case 'justice': {
        if (S.courts.lvl >= 4) return { ok: false, msg: 'الإصلاح القضائي وصل أقصاه' };
        var jc = 12 + (S.courts.lvl - 1) * 8;
        if (S.res.budget < jc) return { ok: false, msg: 'الميزانية لا تكفي (' + jc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= jc;
        S.courts.lvl++;
        applyFx({ corrupt: -3, sec: 3 });
        note('إصلاح قضائي — المستوى ' + S.courts.lvl, 'good');
        return { ok: true, msg: 'القضاء المستوى ' + S.courts.lvl + ' — الفساد يتراجع كل شهر' };
      }
      case 'research': {
        var tt = null;
        TECHS.forEach(function (x) { if (x.id === iso) tt = x; });
        if (!tt) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(tt.id) >= 0) return { ok: false, msg: 'التقنية مكتملة' };
        var okPre = true;
        tt.pre.forEach(function (p) { if (S.tech.done.indexOf(p) < 0) okPre = false; });
        if (!okPre) return { ok: false, msg: 'تحتاج تقنية سابقة أولاً' };
        if (S.tech.pts < tt.c) return { ok: false, msg: 'نقاط البحث لا تكفي (' + tt.c + ')' };
        S.tech.pts = Math.round((S.tech.pts - tt.c) * 10) / 10;
        S.tech.done.push(tt.id);
        if (tt.id === 'cyber') applyFx({ sec: 6 });
        if (tt.id === 'space') applyFx({ pop: 4 });
        note('بحث مكتمل: ' + tt.n, 'good');
        return { ok: true, msg: tt.n + ' — ' + tt.d };
      }
      case 'advunit': {
        var au = null;
        ADVU.forEach(function (x) { if (x.k === iso) au = x; });
        if (!au) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(au.tech) < 0) {
          var tn = '';
          TECHS.forEach(function (x) { if (x.id === au.tech) tn = x.n; });
          return { ok: false, msg: 'مقفلة: تحتاج تقنية ' + tn };
        }
        if (S.res.budget < au.c) return { ok: false, msg: 'الميزانية لا تكفي (' + au.c + ' مليار)' };
        if ((S.manpower || 0) < au.mp) return { ok: false, msg: 'القوة البشرية لا تكفي' };
        S.res.budget -= au.c; S.manpower -= au.mp;
        S.adv[au.k] = (S.adv[au.k] || 0) + 1;
        note('تشكيل جديد: ' + au.n, 'good');
        return { ok: true, msg: au.n + ' انضمت للجيش (' + au.c + ' مليار)' };
      }
      case 'bldg': {
        var bb = null;
        BLDG.forEach(function (x) { if (x.k === iso) bb = x; });
        if (!bb) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(bb.tech) < 0) {
          var bn = '';
          TECHS.forEach(function (x) { if (x.id === bb.tech) bn = x.n; });
          return { ok: false, msg: 'مقفلة: تحتاج تقنية ' + bn };
        }
        if (S.bld[bb.k]) return { ok: false, msg: 'مبنية بالفعل' };
        if (S.res.budget < bb.c) return { ok: false, msg: 'الميزانية لا تكفي (' + bb.c + ' مليار)' };
        S.res.budget -= bb.c; S.bld[bb.k] = 1;
        note('منشأة جديدة: ' + bb.n, 'good');
        return { ok: true, msg: bb.n + ' دخلت الخدمة — ' + bb.d };
      }
      case 'tourinv': {
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.tour.lvl = Math.min(5, (S.tour.lvl || 0) + 1);
        S.tour.soft = clamp((S.tour.soft || 10) + 3, 0, 100);
        note('استثمار سياحي — مستوى ' + S.tour.lvl, 'mid');
        return { ok: true, msg: 'قطاع سياحي مستوى ' + S.tour.lvl + ' — العائد يزيد مع الاستقرار' };
      }
      case 'hostev': {
        if (S.res.budget < 15) return { ok: false, msg: 'الميزانية لا تكفي (15 مليار)' };
        S.res.budget -= 15;
        S.tour.soft = clamp((S.tour.soft || 10) + 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) + 2, 0, 100); });
        note('استضافة حدث عالمي — صورة وقوة ناعمة', 'good');
        return { ok: true, msg: 'استضافة حدث: قوة ناعمة +8 وشعبية +4' };
      }
      case 'spacestage': {
        var sc = [20, 35, 55][S.space.stage] || 999;
        if (S.space.stage >= 3) return { ok: false, msg: 'البرنامج الفضائي مكتمل' };
        if (S.res.budget < sc) return { ok: false, msg: 'الميزانية لا تكفي (' + sc + ' مليار)' };
        S.res.budget -= sc;
        S.space.stage++;
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.tour.soft = clamp((S.tour.soft || 10) + 4, 0, 100);
        if (S.space.stage >= 3) { note('أقمار صناعية — معلومات استخبارية أفضل', 'good'); }
        else note('برنامج فضائي — المرحلة ' + S.space.stage + ' من ٣', 'mid');
        return { ok: true, msg: 'المرحلة ' + S.space.stage + ' من ٣' + (S.space.stage >= 3 ? ' — الأقمار تفتح معلومات أفضل' : '') };
      }
      case 'cyberdef': {
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        S.res.budget -= 6;
        S.cyber.def = Math.min(5, (S.cyber.def || 1) + 1);
        note('رفع ميزانية الدفاع السيبراني إلى ' + S.cyber.def, 'mid');
        return { ok: true, msg: 'دفاع سيبراني مستوى ' + S.cyber.def };
      }
      case 'terrsec': {
        if (!S.terr) return { ok: false, msg: 'لا حادث قائم' };
        S.res.security = clamp((S.res.security || 55) + 8, 0, 100);
        S.lib = clamp((S.lib || 60) - 6, 0, 100);
        S.unrest = clamp(S.unrest + 2, 0, 100);
        S.terr = null;
        note('إجراءات أمنية مشددة بعد حادث', 'mid');
        return { ok: true, msg: 'أمن +8 وحريات -6' };
      }
      case 'terrlib': {
        if (!S.terr) return { ok: false, msg: 'لا حادث قائم' };
        S.lib = clamp((S.lib || 60) + 6, 0, 100);
        S.res.security = clamp((S.res.security || 55) - 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.terr = null;
        note('حماية الحريات المدنية بعد الحادث', 'good');
        return { ok: true, msg: 'حريات +6 وأمن -4 وشعبية +2' };
      }
      case 'leakack': {
        if (!S.leak) return { ok: false, msg: 'لا تسريب قائم' };
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.leak = null;
        note('اعتراف بالتسريب — صدق يكلّف قليلاً ويكسب احتراماً', 'mid');
        return { ok: true, msg: 'اعتراف: شعبية -3 واضطراب -2' };
      }
      case 'leakdeny': {
        if (!S.leak) return { ok: false, msg: 'لا تسريب قائم' };
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.ownRec = (S.ownRec || 0) + 1;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.leak = null;
        note('نفي التسريب — الشارع يشك والسجل يتسخ', 'bad');
        return { ok: true, msg: 'نفي: شعبية -1 واضطراب +3 وسجل أسوأ' };
      }
      case 'reshuffle': {
        if (!S.cab[iso]) return { ok: false, msg: 'وزارة غير معروفة' };
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        var cb2 = S.cab[iso], eff0 = minEff(iso);
        S.res.budget -= 6;
        cb2.nm = pick(MINNAMES); cb2.tr = ri(0, TRAITS.length - 1); cb2.loy = clamp(ri(58, 84), 0, 100); cb2.scan = 0;
        Object.keys(S.cab).forEach(function (k2) { if (k2 !== iso) S.cab[k2].loy = clamp(S.cab[k2].loy - 3, 0, 100); });
        S.unrest = clamp(S.unrest + 1, 0, 100);
        var eff1 = minEff(iso);
        note('تعديل وزاري في ' + MINP[iso].n, 'mid');
        return { ok: true, msg: 'وزير جديد — الكفاءة ' + Math.round(eff0 * 100) + '٪ إلى ' + Math.round(eff1 * 100) + '٪' };
      }
      case 'regrefuse': case 'regdeal': case 'regcrack': {
        if (!S.regEvent) return { ok: false, msg: 'لا مطالب إقليمية قائمة' };
        var rk2 = S.regEvent.k, ro2 = S.reg[rk2], rn2 = regName(rk2);
        if (a === 'regdeal') {
          if (S.res.budget < 12) return { ok: false, msg: 'الميزانية لا تكفي (12 مليار)' };
          S.res.budget -= 12;
          ro2.un = clamp(ro2.un - 26, 0, 100); ro2.aut = (ro2.aut || 0) + 1; ro2.ap = clamp(ro2.ap + 8, 0, 100);
          S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
          S.regEvent = null;
          note('اتفاق حكم ذاتي مع ' + rn2, 'mid');
          return { ok: true, msg: 'اتفاق: 12 مليار وحكم ذاتي 1 وسخط -26 وشعبية -3' };
        }
        if (a === 'regcrack') {
          if (S.res.budget < 7) return { ok: false, msg: 'الميزانية لا تكفي (7 مليار)' };
          S.res.budget -= 7;
          ro2.un = clamp(ro2.un - 16, 0, 100); ro2.ap = clamp(ro2.ap - 4, 0, 100);
          S.lib = clamp((S.lib || 60) - 6, 0, 100);
          S.regEvent = null;
          note('قوة أمنية في ' + rn2, 'bad');
          return { ok: true, msg: 'ضبط: 7 مليار وسخط -16 وحريات -6' };
        }
        ro2.un = clamp(ro2.un + 12, 0, 100); ro2.ap = clamp(ro2.ap - 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.regEvent = null;
        note('رفضت مطالب ' + rn2, 'bad');
        return { ok: true, msg: 'رفض: سخط +12 وشعبية +2' };
      }
      case 'secforce': case 'secdeal': case 'secallow': {
        if (!S.secess) return { ok: false, msg: 'لا أزمة انفصال' };
        var sk2 = S.secess.k, so2 = S.reg[sk2], sn2 = regName(sk2);
        if (a === 'secforce') {
          if (S.res.army < 60) return { ok: false, msg: 'الجيش أضعف من فرض السيطرة' };
          S.res.army = Math.max(40, S.res.army * 0.92);
          S.unrest = clamp(S.unrest + 10, 0, 100);
          S.lib = clamp((S.lib || 60) - 5, 0, 100);
          Object.keys(S.rel).forEach(function (x2) { S.rel[x2] = clamp(S.rel[x2] - 6, -100, 100); });
          so2.un = clamp(so2.un - 25, 0, 100); so2.ap = clamp(so2.ap - 10, 0, 100);
          S.secess = null;
          note('أعيدت السيطرة على ' + sn2 + ' بالقوة', 'bad');
          return { ok: true, msg: 'سيطرة: جيش -8٪ واضطراب +10 وعلاقات -6' };
        }
        if (a === 'secdeal') {
          if (S.res.budget < 20) return { ok: false, msg: 'الميزانية لا تكفي (20 مليار)' };
          S.res.budget -= 20;
          so2.aut = (so2.aut || 0) + 2; so2.un = clamp(so2.un - 34, 0, 100); so2.ap = clamp(so2.ap + 10, 0, 100);
          S.res.popularity = clamp(S.res.popularity - 6, 0, 100);
          S.secess = null;
          note('تسوية حكم ذاتي موسّع في ' + sn2, 'mid');
          return { ok: true, msg: 'تسوية: 20 مليار وحكم ذاتي 2 وشعبية -6' };
        }
        if (!S.lost) S.lost = [];
        S.lost.push(sk2); so2.aut = 0; S.secess = null;
        S.res.popularity = clamp(S.res.popularity - 12, 0, 100);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        note('انفصل ' + sn2 + ' — خسارة إقليم', 'bad');
        return { ok: true, msg: 'قبلت الانفصال: شعبية -12 واضطراب +6' };
      }
      case 'cmpick': {
        S.cmpIso = iso || null;
        return { ok: true, msg: 'المقارنة مع ' + (iso ? nameOf(iso) : 'لا أحد') };
      }
      case 'slot1': case 'slot2': case 'slot3': {
        var si = +a.slice(4), mt = saveSlot(si);
        if (!mt) return { ok: false, msg: 'تعذر الحفظ في الخانة' };
        return { ok: true, msg: 'حفظت في الخانة ' + si + ' — ' + D.MONTHS[(mt.m - 1) % 12] + ' ' + mt.y };
      }
      case 'slotload1': case 'slotload2': case 'slotload3': {
        var li = +a.slice(8);
        if (!loadSlot(li)) return { ok: false, msg: 'الخانة فارغة' };
        return { ok: true, msg: 'حمّلت الخانة ' + li };
      }
      case 'slotclear1': case 'slotclear2': case 'slotclear3': {
        var ci = +a.slice(9);
        clearSlot(ci);
        return { ok: true, msg: 'مسحت الخانة ' + ci };
      }
      case 'inboxread': {
        inboxRead(); save();
        return { ok: true, msg: 'قُرئ كل الوارد' };
      }
      case 'epilock': {
        if (!S.epi) return { ok: false, msg: 'لا وباء قائم' };
        S.epi.lock = 1;
        S.epi.months = Math.max(1, (S.epi.months || 3) - 1);
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        note('إغلاق عام لاحتواء الوباء', 'mid');
        return { ok: true, msg: 'إغلاق: يحتوي الوباء أسرع لكنه يغضب الناس ويبطئ الاقتصاد' };
      }
      case 'epiopen': {
        if (!S.epi) return { ok: false, msg: 'لا وباء قائم' };
        S.epi.lock = 0;
        S.epi.months = (S.epi.months || 3) + 1;
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        note('استمرار الحياة الطبيعية مع الوباء', 'mid');
        return { ok: true, msg: 'بلا إغلاق: الاقتصاد يستمر والوباء يطول' };
      }
      case 'drainback': {
        if ((S.drain || 0) <= 0) return { ok: false, msg: 'لا هجرة كفاءات قائمة' };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        S.res.budget -= 10;
        S.drain = Math.max(0, (S.drain || 0) - 2);
        S.tech.pts = (S.tech.pts || 0) + 10;
        note('برنامج استعادة الكفاءات', 'good');
        return { ok: true, msg: 'استعادة كفاءات — 10 مليار و+10 نقاط بحث' };
      }
      case 'shortfix': {
        if (!S.short) return { ok: false, msg: 'لا نقص قائم' };
        var sk = S.short.k;
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        if (sk === 'food') S.res.food = clamp(S.res.food + 14, 0, 100);
        else S.res.energy = clamp(S.res.energy + 14, 0, 100);
        S.prices[sk === 'food' ? 'wheat' : 'oil'] = Math.round((S.prices[sk === 'food' ? 'wheat' : 'oil'] || 100) + 8);
        S.short = null;
        note('استيراد عاجل لسد النقص — الأسعار ترتفع لاحقاً', 'mid');
        return { ok: true, msg: 'استيراد عاجل — 8 مليار، والسعر يرتفع 8 لاحقاً' };
      }
      case 'shortration': {
        if (!S.short) return { ok: false, msg: 'لا نقص قائم' };
        var rk = S.short.k;
        if (rk === 'food') S.res.food = clamp(S.res.food + 7, 0, 100);
        else S.res.energy = clamp(S.res.energy + 7, 0, 100);
        S.unrest = clamp(S.unrest + 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.short = null;
        note('تقنين — طوابير لكن بلا كلفة مالية', 'mid');
        return { ok: true, msg: 'تقنين — اضطراب +4 وشعبية -2' };
      }
      case 'outfix': {
        if (!S.outage) return { ok: false, msg: 'لا انقطاعات قائمة' };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        S.res.budget -= 10;
        var ok2 = S.outage.k;
        if (ok2 === 'power') { S.infra.power = Math.min(5, (S.infra.power || 1) + 1); S.res.energy = clamp(S.res.energy + 6, 0, 100); }
        else { S.infra.water = Math.min(5, (S.infra.water || 1) + 1); S.res.water = clamp((S.res.water || 58) + 8, 0, 100); }
        S.outage = null;
        note('إصلاح عاجل للشبكات', 'good');
        return { ok: true, msg: 'إصلاح عاجل — مستوى الشبكة يرتفع' };
      }
      case 'eduvest': {
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.edu.inv = (S.edu.inv || 0) + 1;
        S.edu.lit = clamp((S.edu.lit || 55) + 1.5, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        note('استثمار في التعليم والقراءة', 'mid');
        return { ok: true, msg: 'تعليم: القراءة +1.5 — الأثر يظهر بعد سنوات' };
      }
      case 'blocjoin': {
        var bk = null;
        BLOCS.forEach(function (b) { if (b.k === iso) bk = b; });
        if (!bk) return { ok: false, msg: '' };
        if (S.blocs[bk.k]) return { ok: false, msg: 'عضو بالفعل' };
        if (S.res.budget < bk.fee * 3) return { ok: false, msg: 'تحتاج ' + (bk.fee * 3) + ' مليار للانضمام (ثلاثة أشهر رسوم)' };
        S.blocs[bk.k] = 1;
        note('انضمام إلى ' + bk.n, 'good');
        return { ok: true, msg: bk.n + ' — رسوم ' + bk.fee + ' مليار شهرياً' };
      }
      case 'blocleave': {
        var bl = null;
        BLOCS.forEach(function (b) { if (b.k === iso) bl = b; });
        if (!bl || !S.blocs[bl.k]) return { ok: false, msg: 'لست عضواً' };
        delete S.blocs[bl.k];
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) - 1, 0, 100); });
        note('انسحاب من ' + bl.n, 'bad');
        return { ok: true, msg: 'انسحبت من ' + bl.n + ' — العلاقات -1' };
      }
      case 'trialgo': {
        if (!S.trial) return { ok: false, msg: 'لا ملف قضائي مفتوح' };
        var tr0 = S.trial;
        var courts = (S.courts && S.courts.lvl) || 1;
        var ch = 0.26 + courts * 0.09 + (tr0.ev || 1) * 0.08 - (S.ownRec || 0) * 0.06;
        ch = clamp(ch, 0.1, 0.9);
        var conv = Math.random() < ch;
        if (conv) {
          S.res.popularity = clamp(S.res.popularity + 5, 0, 100);
          S.unrest = clamp(S.unrest - 3, 0, 100);
          S.res.budget += 4;
          if (S.cab && S.cab[tr0.key]) { S.cab[tr0.key].loy = clamp((S.cab[tr0.key].loy || 60) - 10, 0, 100); S.cab[tr0.key].nm = pick(MINNAMES); }
          note('إدانة ' + tr0.nm + ' في ' + tr0.ch, 'good');
        } else {
          S.res.popularity = clamp(S.res.popularity - 4, 0, 100);
          S.unrest = clamp(S.unrest + 2, 0, 100);
          note('براءة ' + tr0.nm + ' — الجدل يتصاعد', 'bad');
        }
        S.trial = null;
        return { ok: true, msg: (conv ? 'إدانة' : 'براءة') + ' — فرصة الإدانة كانت ' + Math.round(ch * 100) + '%' };
      }
      case 'trialshelve': {
        if (!S.trial) return { ok: false, msg: 'لا ملف قضائي مفتوح' };
        var tn = S.trial.nm;
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.ownRec = (S.ownRec || 0) + 1;
        S.trial = null;
        note('حفظ ملف ' + tn + ' — سجل الحكومة يتسخ', 'bad');
        return { ok: true, msg: 'حُفظ الملف — شعبية -2 وسجل أسوأ (يضعف المحاكمات القادمة)' };
      }
      case 'amnesty': {
        if ((S.amnestyCool || 0) > 0) return { ok: false, msg: 'لا عفو جديد قبل ' + S.amnestyCool + ' شهر' };
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        S.unrest = clamp(S.unrest - 6, 0, 100);
        S.res.security = clamp((S.res.security || 55) - 5, 0, 100);
        S.amnestyCool = 12;
        note('عفو عام — الشارع يهدأ والأجهزة تتذمر', 'mid');
        return { ok: true, msg: 'عفو عام: شعبية +4 واضطراب -6 وأمن -5' };
      }
      case 'incde': {
        if (!S.inc) return { ok: false, msg: 'لا حادثة قائمة' };
        var ii = S.inc.iso;
        S.rel[ii] = clamp((S.rel[ii] || 50) + 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.inc = null;
        note('تهدئة حادثة الحدود مع ' + ii, 'good');
        return { ok: true, msg: 'تهدئة — العلاقات +8 وشعبية -2' };
      }
      case 'incpush': {
        if (!S.inc) return { ok: false, msg: 'لا حادثة قائمة' };
        var ij = S.inc.iso;
        S.rel[ij] = clamp((S.rel[ij] || 50) - 10, 0, 100);
        S.res.security = clamp((S.res.security || 55) + 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.inc.step = (S.inc.step || 1) + 1;
        if (S.inc.step > 3) {
          S.unrest = clamp(S.unrest + 8, 0, 100);
          S.res.budget -= 6;
          if (!S.d.war) S.d.war = {};
          if (Math.random() < 0.45) { S.d.war[ij] = 1; note('تصاعد إلى مواجهة مسلحة مع ' + ij, 'bad'); }
          else note('اشتباك حدودي محدود مع ' + ij, 'bad');
          S.inc = null;
          return { ok: true, msg: 'تصاعد إلى اشتباك — اضطراب +8 وكلفة 6 مليار' };
        }
        note('تصعيد حادثة الحدود مع ' + ij + ' (مرحلة ' + S.inc.step + ')', 'bad');
        return { ok: true, msg: 'تصعيد إلى المرحلة ' + S.inc.step + ' من ٣' };
      }
      case 'calljoin': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        var cj = S.call;
        if (!S.d.war) S.d.war = {};
        S.d.war[cj.target] = 1;
        S.rel[cj.iso] = clamp((S.rel[cj.iso] || 50) + 15, 0, 100);
        S.unrest = clamp(S.unrest + 5, 0, 100);
        S.call = null;
        note('استجبت لنداء الحلف مع ' + cj.iso, 'mid');
        return { ok: true, msg: 'دخلت الحرب مع الحلف — علاقات +15 واضطراب +5' };
      }
      case 'callsend': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        var cs = S.call;
        S.res.budget -= 6;
        S.rel[cs.iso] = clamp((S.rel[cs.iso] || 50) + 6, 0, 100);
        S.call = null;
        note('أرسلت دعماً مادياً للحليف ' + cs.iso, 'mid');
        return { ok: true, msg: 'دعم مادي فقط — 6 مليار وعلاقات +6' };
      }
      case 'callrefuse': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        var cr = S.call;
        S.rel[cr.iso] = clamp((S.rel[cr.iso] || 50) - 20, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        if (S.d.ally && S.d.ally[cr.iso] && Math.random() < 0.4) delete S.d.ally[cr.iso];
        S.call = null;
        note('رفضت نداء الحليف ' + cr.iso, 'bad');
        return { ok: true, msg: 'رفضت النداء — علاقات -20 وخطر فقدان الحلف' };
      }
      case 'sancmode': {
        var modes = ['comply', 'relief', 'detour'];
        if (modes.indexOf(iso) < 0) return { ok: false, msg: '' };
        S.sanc.mode = iso;
        S.sanc.risk = 0;
        var mmsg = iso === 'comply' ? 'امتثال كامل — العقوبات تخف تدريجياً'
          : iso === 'relief' ? 'طلب إعفاء إنساني — تخفيف جزئي'
          : 'التفاف تجاري عبر وسطاء — تخفيف أسرع مع خطر كشف';
        note('سياسة العقوبات: ' + mmsg, 'mid');
        return { ok: true, msg: mmsg };
      }
      case 'bmcrack': {
        var gain = Math.round(6 + (S.black || 0) * 0.12);
        S.res.budget += gain;
        S.black = clamp((S.black || 0) - 18, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        S.bm.back = 3;
        note('حملة على السوق السوداء — ' + gain + ' مليار', 'mid');
        return { ok: true, msg: 'ضبطت ' + gain + ' مليار — شعبية -3 وكلفة لاحقة ٣ أشهر' };
      }
      case 'refhost': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        S.unrest = clamp(S.unrest + 1, 0, 100);
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) + 3, 0, 100); });
        S.refg.n = Math.round(S.refg.n * 0.55);
        note('استقبال ودمج النازحين', 'good');
        return { ok: true, msg: 'استقبلت ودمجت — الكلفة 8 مليار، العلاقات +3' };
      }
      case 'refcamp': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        S.res.budget -= 4;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.refg.n = Math.round(S.refg.n * 0.8);
        note('مخيمات مؤقتة للنازحين', 'mid');
        return { ok: true, msg: 'مخيمات مؤقتة — 4 مليار، اضطراب +3' };
      }
      case 'refclose': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        S.refg.from && (S.rel[S.refg.from] = clamp((S.rel[S.refg.from] || 50) - 6, 0, 100));
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        S.refg.n = Math.round(S.refg.n * 0.35);
        note('إغلاق الحدود أمام النازحين', 'bad');
        return { ok: true, msg: 'أُغلقت الحدود — العلاقات -6' };
      }
      case 'futbuy': {
        var fk = iso;
        if (!S.cyc || !S.cyc[fk]) return { ok: false, msg: '' };
        var margin = 2;
        if (S.res.budget < margin) return { ok: false, msg: 'الميزانية لا تكفي (' + margin + ' مليار للعقد)' };
        S.res.budget -= margin;
        S.fut.push({ k: fk, entry: S.prices[fk] || 100, left: 3 });
        note('عقد سلعي: ' + fk + ' عند ' + Math.round(S.prices[fk] || 100), 'mid');
        return { ok: true, msg: 'عقد على ' + fk + ' بسعر ' + Math.round(S.prices[fk] || 100) + ' — يسدد بعد ٣ أشهر' };
      }
      case 'futclose': {
        var ck = iso, n = 0, gain = 0;
        S.fut = (S.fut || []).filter(function (f) {
          if (f.k !== ck) return true;
          n++;
          gain += Math.round((((S.prices[ck] || 100) - f.entry) / 100) * 12 * 10) / 10;
          return false;
        });
        if (!n) return { ok: false, msg: 'لا عقود على هذه السلعة' };
        S.res.budget += gain;
        note('إغلاق عقود ' + ck + ': ' + (gain >= 0 ? '+' : '') + gain + ' مليار', gain >= 0 ? 'good' : 'bad');
        return { ok: true, msg: (gain >= 0 ? 'ربح ' : 'خسارة ') + Math.abs(gain) + ' مليار على ' + n + ' عقد' };
      }
      case 'visitstart': {
        var vi = iso;
        if (D.C[vi] === undefined) return { ok: false, msg: '' };
        if (vi === S.me) return { ok: false, msg: 'لا زيارة داخلية' };
        var last = (S.visits && S.visits[vi] != null) ? S.visits[vi] : -99;
        if (S.turn - last < 12) return { ok: false, msg: 'آخر زيارة كانت قبل ' + (S.turn - last) + ' شهر' };
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        S.visit = { iso: vi };
        note('زيارة دولة إلى ' + (S.rel[vi] != null ? '' : '') + vi, 'mid');
        return { ok: true, msg: 'زيارة إلى ' + vi + ' — صورة مشتركة وأجندة' };
      }
      case 'visitsign': {
        if (!S.visit) return { ok: false, msg: 'لا زيارة قائمة' };
        var vj = S.visit.iso;
        var rel0 = S.rel[vj] || 50;
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.rel[vj] = clamp(rel0 + 3, 0, 100);
        var out = '';
        if (iso === 'trade') {
          var gain = Math.round((6 + rel0 * 0.06) * 10) / 10;
          S.res.budget += gain;
          out = 'اتفاق تجاري — +' + gain + ' مليار';
        } else if (iso === 'pact') {
          if (!S.d.pact) S.d.pact = {};
          S.d.pact[vj] = 1;
          S.rel[vj] = clamp(S.rel[vj] + 10, 0, 100);
          out = 'مذكرة تفاهم أمني — العلاقات +13';
        } else if (iso === 'culture') {
          S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
          out = 'اتفاق ثقافي — شعبية +3';
        } else {
          return { ok: false, msg: '' };
        }
        S.visits[vj] = S.turn;
        S.visit = null;
        note('زيارة دولة: ' + out, 'good');
        return { ok: true, msg: out };
      }
      case 'pcstart': {
        if (S.pc) return { ok: false, msg: 'المؤتمر قائم بالفعل' };
        if (!spend(1)) return noOrders();
        var idx = [];
        while (idx.length < 3) {
          var r = ri(0, PRESSQ.length - 1);
          if (idx.indexOf(r) < 0) idx.push(r);
        }
        S.pc = { qs: idx, at: 0, log: [] };
        note('مؤتمر صحفي — ثلاثة أسئلة', 'mid');
        return { ok: true, msg: 'بدأ المؤتمر: ٣ أسئلة' };
      }
      case 'pcans': {
        if (!S.pc) return { ok: false, msg: 'لا مؤتمر قائم' };
        var qq = PRESSQ[S.pc.qs[S.pc.at]];
        var oi = parseInt(iso, 10);
        var op = qq && qq.opts[oi];
        if (!op) return { ok: false, msg: '' };
        if (op.cost && S.res.budget < op.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + op.cost + ' مليار)' };
        if (op.cost) S.res.budget -= op.cost;
        var f = op.fx || {};
        ['youth', 'army', 'biz', 'clergy'].forEach(function (g) {
          if (f[g]) S.fac[g] = clamp((S.fac[g] || 50) + f[g], 0, 100);
        });
        if (f.pop) S.res.popularity = clamp(S.res.popularity + f.pop, 0, 100);
        if (f.unrest) S.unrest = clamp(S.unrest + f.unrest, 0, 100);
        if (f.sec) S.res.security = clamp((S.res.security || 55) + f.sec, 0, 100);
        S.pc.at++;
        S.pc.log.push(op.t);
        if (S.pc.at >= 3) {
          S.pc = null;
          note('انتهى المؤتمر الصحفي', 'good');
          return { ok: true, msg: 'انتهى المؤتمر — ثلاثة أجوبة' };
        }
        return { ok: true, msg: 'السؤال ' + S.pc.at + ' من ٣' };
      }
      case 'refq': {
        if ((S.ref.cool || 0) > 0) return { ok: false, msg: 'لا استفتاء قبل ' + S.ref.cool + ' شهر' };
        var po = policyOf(iso);
        if (!po) return { ok: false, msg: '' };
        S.ref.q = po.k;
        return { ok: true, msg: 'السياسة المطروحة: ' + po.n };
      }
      case 'refcamp': {
        var lv = parseInt(iso, 10) || 0;
        var cost = lv === 2 ? 12 : lv === 1 ? 6 : 0;
        if (cost > (S.ref.camp || 0) && S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        if (cost > (S.ref.camp || 0)) S.res.budget -= (cost - (S.ref.camp || 0));
        S.ref.camp = cost;
        return { ok: true, msg: cost ? 'حملة بـ' + cost + ' مليار' : 'بدون حملة' };
      }
      case 'refhold': {
        if (!S.ref.q) return { ok: false, msg: 'اختر سياسة أولاً' };
        if ((S.ref.cool || 0) > 0) return { ok: false, msg: 'لا استفتاء قبل ' + S.ref.cool + ' شهر' };
        var pq = policyOf(S.ref.q);
        var camp = S.ref.camp || 0;
        var chance = 0.34 + S.res.popularity / 220 + camp * 0.012 - S.unrest / 320 + (S.ideo === 'dem' ? 0.05 : 0);
        chance = clamp(chance, 0.08, 0.92);
        var won = Math.random() < chance;
        if (won) {
          S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
          S.unrest = clamp(S.unrest - 6, 0, 100);
          if (pq.k === 'const') S.maxOrders = (S.maxOrders || 3) + 1;
          if (pq.k === 'subsidy') S.sub = (S.sub || 0) + 1;
          if (pq.k === 'peace') {
            Object.keys(S.rel).forEach(function (k) { if (S.rel[k] > 0 && S.rel[k] < 100) S.rel[k] = clamp(S.rel[k] + 8, 0, 100); });
            S.unrest = clamp(S.unrest - 4, 0, 100);
          }
          if (pq.k === 'powers') { S.maxOrders = (S.maxOrders || 3) + 1; S.res.popularity = clamp(S.res.popularity + 2, 0, 100); }
          note('نجح الاستفتاء: ' + pq.n, 'good');
        } else {
          S.res.popularity = clamp(S.res.popularity - 8, 0, 100);
          S.unrest = clamp(S.unrest + 8, 0, 100);
          note('رفض الشارع الاستفتاء: ' + pq.n, 'bad');
        }
        S.ref = { q: null, camp: 0, cool: 6 };
        return { ok: true, msg: (won ? 'نجح' : 'رُفض') + ' — ' + Math.round(chance * 100) + '% كانت فرصة النجاح' };
      }
      case 'pmeet': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var dm = demandOf(S.protest.k);
        if (!dm) return { ok: false, msg: '' };
        if (S.res.budget < dm.c) return { ok: false, msg: 'الميزانية لا تكفي (' + dm.c + ' مليار)' };
        S.res.budget -= dm.c;
        S.unrest = clamp(S.unrest - 10, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        if (dm.k === 'prices') S.res.food = clamp(S.res.food + 4, 0, 100);
        if (dm.k === 'jobs') S.res.industry = clamp(S.res.industry + 1.5, 0, 100);
        if (dm.k === 'corrupt') S.courts = { lvl: Math.min(5, (S.courts ? S.courts.lvl : 1) + 1) };
        S.protest = null;
        note('استجبت للمطلب: ' + dm.n, 'good');
        return { ok: true, msg: dm.n + ' — ' + dm.d + ' (' + dm.c + ' مليار)' };
      }
      case 'pignore': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var dm2 = demandOf(S.protest.k);
        S.protest.sev = Math.min(3, (S.protest.sev || 1) + 1);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 5, 0, 100);
        note('تجاهلت المطلب: ' + (dm2 ? dm2.n : ''), 'bad');
        return { ok: true, msg: 'الموجة تتصاعد • اضطراب +6 • شعبية -5' };
      }
      case 'pcrack': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var sev = S.protest.sev || 1;
        S.unrest = clamp(S.unrest - 14, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 8, 0, 100);
        if (S.coup) S.coup.risk = clamp(S.coup.risk + 4, 0, 100);
        if (sev >= 3 && Math.random() < 0.3) {
          S.unrest = clamp(S.unrest + 18, 0, 100);
          note('فض الاعتصام بالقوة أشعل الشارع', 'bad');
          return { ok: true, msg: 'فضّ عنيف: اضطراب +18 • شعبية -8' };
        }
        S.protest = null;
        note('فض الاعتصام بالقوة', 'bad');
        return { ok: true, msg: 'فضّ الاعتصام • اضطراب -14 • شعبية -8' };
      }
      case 'couppay': {
        if (S.res.budget < 12) return { ok: false, msg: 'الميزانية لا تكفي (12 مليار)' };
        S.res.budget -= 12;
        S.coup.risk = clamp(S.coup.risk - 22, 0, 100);
        ['inf', 'arm', 'air', 'navy'].forEach(function (k) { S.morale[k] = clamp((S.morale[k] || 70) + 6, 0, 100); });
        note('مكافآت للضباط — التوتر هدأ', 'mid');
        return { ok: true, msg: 'خطر الانقلاب -22 • الروح +6' };
      }
      case 'couppurge': {
        S.coup.risk = clamp(S.coup.risk - 28, 0, 100);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 4, 0, 100);
        S.morale.arm = clamp((S.morale.arm || 70) - 8, 0, 100);
        note('تصفية قيادات عسكرية', 'bad');
        return { ok: true, msg: 'خطر الانقلاب -28 • اضطراب +6 • شعبية -4' };
      }
      case 'coupmeet': {
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        S.res.budget -= 4;
        S.coup.risk = clamp(S.coup.risk - 12, 0, 100);
        S.morale.arm = clamp((S.morale.arm || 70) + 3, 0, 100);
        note('اجتماع مع القيادة العسكرية', 'mid');
        return { ok: true, msg: 'خطر الانقلاب -12' };
      }
      case 'ideo': {
        if (S.ideo) return { ok: false, msg: 'المسار السياسي محدد بالفعل' };
        var ido = null;
        IDEOS.forEach(function (x) { if (x.k === iso) ido = x; });
        if (!ido) return { ok: false, msg: '' };
        S.ideo = ido.k; S.ideoRisk = 0; S.ideoT = 0;
        if (ido.k === 'strong') { S.maxOrders = (S.maxOrders || 3) + 1; S.orders = S.maxOrders; }
        if (ido.k === 'relig') S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        if (ido.k === 'dem') S.unrest = clamp(S.unrest - 4, 0, 100);
        note('النظام السياسي: ' + ido.n, 'good');
        return { ok: true, msg: ido.n + ' — ' + ido.pw };
      }
      case 'infraup': {
        var ik = iso, ip = INFRA[ik];
        if (!ip) return { ok: false, msg: '' };
        var ilv = S.infra[ik] || 1;
        if (ilv >= 5) return { ok: false, msg: 'وصلت أقصى مستوى' };
        var ic = ip.c[ilv - 1];
        if (S.res.budget < ic) return { ok: false, msg: 'الميزانية لا تكفي (' + ic + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ic;
        S.infra[ik] = ilv + 1;
        if (ik === 'water') S.water = clamp((S.water || 50) + 4, 0, 100);
        if (ik === 'roads') S.res.industry = clamp(S.res.industry + 2, 0, 100);
        if (ik === 'power') S.res.energy = clamp(S.res.energy + 2, 0, 100);
        note(ip.n + ' المستوى ' + (ilv + 1), 'good');
        return { ok: true, msg: ip.n + ' الآن المستوى ' + (ilv + 1) };
      }
      case 'settheme': {
        S.set.theme = (iso === 'day') ? 'day' : 'night';
        return { ok: true, msg: S.set.theme === 'day' ? 'الوضع النهاري' : 'الوضع الليلي' };
      }
      case 'setsize': {
        if (['s', 'm', 'l'].indexOf(iso) < 0) return { ok: false, msg: '' };
        S.set.size = iso;
        return { ok: true, msg: 'حجم النص: ' + ({ s: 'صغير', m: 'متوسط', l: 'كبير' })[iso] };
      }
      case 'setsound': {
        S.set.sound = S.set.sound ? 0 : 1;
        return { ok: true, msg: 'الصوت ' + (S.set.sound ? 'مفعّل' : 'مكتوم') };
      }
      case 'sethaptics': {
        S.set.haptics = S.set.haptics ? 0 : 1;
        return { ok: true, msg: 'الاهتزاز ' + (S.set.haptics ? 'مفعّل' : 'مغلق') };
      }
      case 'setmotion': {
        S.set.motion = S.set.motion ? 0 : 1;
        return { ok: true, msg: 'الحركة ' + (S.set.motion ? 'مفعّلة' : 'مغلقة') };
      }
      case 'setspeed': {
        var sp = parseInt(iso, 10);
        if ([1, 2, 4].indexOf(sp) < 0) return { ok: false, msg: '' };
        S.set.speed = sp;
        return { ok: true, msg: 'سرعة الوقت ' + sp + 'x' };
      }
      case 'autoplay': {
        S.set.auto = S.set.auto ? 0 : 1;
        return { ok: true, msg: S.set.auto ? 'تشغيل تلقائي ' + S.set.speed + 'x' : 'إيقاف التشغيل التلقائي' };
      }
      case 'import': {
        var idx = parseInt(iso, 10);
        var of = S.offers && S.offers[idx];
        if (!of) return { ok: false, msg: 'العرض لم يعد متاحاً' };
        if (S.res.budget < of.p) return { ok: false, msg: 'الميزانية لا تكفي (' + of.p + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= of.p;
        if (of.unit) S.mil[of.unit] = (S.mil[of.unit] || 0) + 1;
        else S.res[of.res] = clamp(S.res[of.res] + of.q, 0, 100);
        S.offers.splice(idx, 1);
        note('استوردت ' + of.q + ' من ' + of.n + ' بـ ' + of.p + ' مليار', 'good');
        return { ok: true, msg: 'استيراد ' + of.n + ': +' + of.q + ' مقابل ' + of.p + ' مليار' };
      }
      case 'crackdown': {
        if (S.res.budget < 7) return { ok: false, msg: 'الميزانية لا تكفي (7 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 7;
        S.unrest = clamp(S.unrest - 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        note('حملة أمنية: الاضطراب -8 والشعبية -3', 'mid');
        return { ok: true, msg: 'الاضطراب -8 • الشعبية -3' };
      }
      case 'heat': {
        S.heat = !S.heat;
        save();
        return { ok: true, msg: S.heat ? 'خريطة الولاء مفعّلة' : 'خريطة الولاء متوقفة' };
      }
      case 'suppress': {
        var gi = parseInt(iso, 10);
        var gp = S.groups[gi];
        if (!gp) return { ok: false, msg: 'لا يوجد تنظيم مسلح بهذا الاسم' };
        var gcost = 8 + Math.round(gp.s * 0.2);
        if (S.res.budget < gcost) return { ok: false, msg: 'الميزانية لا تكفي (' + gcost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= gcost;
        var gpw = clamp(strength(S.me) / (strength(S.me) + gp.s * 2.2), 0.25, 0.9);
        if (Math.random() < gpw) {
          S.groups.splice(gi, 1);
          S.unrest = clamp(S.unrest - 4, 0, 100);
          S.fac.army = clamp(S.fac.army + 3, 0, 100);
          note('نجحت عملية أمنية ضد ' + gp.n, 'good');
          return { ok: true, msg: 'تم القضاء على ' + gp.n + ' — الاضطراب -4' };
        }
        S.unrest = clamp(S.unrest + 2, 0, 100);
        S.fac.army = clamp(S.fac.army - 2, 0, 100);
        note('فشلت عملية ضد ' + gp.n, 'bad');
        return { ok: true, msg: 'فشلت العملية — الاضطراب +2' };
      }
      case 'blackmarket': {
        if (S.black >= 2) return { ok: false, msg: 'السوق السوداء في أقصى حجمها' };
        if (!S.sanction) return { ok: false, msg: 'لا توجد عقوبات لتجاوزها' };
        if (!spend(1)) return noOrders();
        S.black++;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.fac.biz = clamp(S.fac.biz + 4, 0, 100);
        note('وسّعت السوق السوداء — دخل أعلى واضطراب أكبر', 'mid');
        return { ok: true, msg: 'السوق السوداء المستوى ' + S.black };
      }
      case 'newgame':
        reset(iso);
        return { ok: true, msg: 'لعبة جديدة' };
    }
    return r;
  }
  function noOrders() { return { ok: false, msg: 'لا توجد نقاط أوامر — أنهِ الشهر أولاً' }; }

  /* ------------------------------ نهاية الشهر ------------------------------ */
  /* ================= 53: الأرض في الحرب ================= */
  var TERRAIN = {};
  (function () {
    var m = ['IR', 'TR', 'AF', 'PK', 'CH', 'AT', 'GE', 'AM', 'NP', 'PE', 'BO', 'EC', 'CO', 'MX', 'ET', 'KE', 'MA', 'DZ', 'IQ', 'SY', 'LB', 'GR', 'IT', 'ES', 'JP', 'KR', 'CN', 'IN', 'MM', 'TH', 'VN', 'CL', 'AR', 'YE', 'OM'];
    m.forEach(function (k) { TERRAIN[k] = 'mountain'; });
    ['SA', 'AE', 'KW', 'QA', 'LY', 'SD', 'MR', 'NE', 'TD', 'EG', 'DZ', 'JO', 'IQ', 'SY', 'OM', 'YE', 'MN', 'AU', 'NA', 'BW'].forEach(function (k) {
      if (!TERRAIN[k]) TERRAIN[k] = 'desert';
    });
  })();
  var TERNAME = { mountain: 'جبال', desert: 'صحراء', plain: 'سهول' };
  function terrainOf(iso) { return TERRAIN[iso] || 'plain'; }
  function terrainMod(iso) {
    var t = terrainOf(iso);
    return t === 'mountain' ? 0.78 : t === 'desert' ? 0.88 : 1.0;
  }

  /* ================= 54: خطوط الإمداد ================= */
  function logisticsTick(g7) {
    if (!S.warM) S.warM = {};
    var wars = Object.keys(S.d.war).filter(function (k) { return S.d.war[k]; });
    if (!wars.length) { S.warM = {}; S.logi = 0; return; }
    var paid = S.logi || 0;
    var cost = 0;
    wars.forEach(function (iso) {
      S.warM[iso] = (S.warM[iso] || 0) + 1;
      cost += 1.2 + S.warM[iso] * 0.45;
    });
    if (paid >= 1) {
      S.res.budget -= cost;
      S.logi = Math.max(0, paid - 1);
      g7.push('إمداد الجيش: -' + cost.toFixed(1) + ' مليار • الروح مستقرة');
    } else {
      ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
        S.morale[k] = clamp(S.morale[k] - (1.4 + wars.length * 0.6), 0, 100);
      });
      S.res.army = Math.max(40, S.res.army - 1.2);
      g7.push('الجيش بلا إمداد: الروح تنزل والقوة تتآكل');
    }
    return cost;
  }

  /* ================= 55: أهداف الحرب وشروط الصلح ================= */
  var WGOALS = { land: 'أرض ومكاسب', regime: 'تغيير النظام', punish: 'تأديب فقط' };
  var WGOALDESC = {
    land: 'مكاسب اقتصادية أكبر، لكن العلاقات تنهار',
    regime: 'شعبية أعلى عند النصر، وخسائر أقل في العلاقات',
    punish: 'شعبية سريعة وعلاقات تتضرر أقل، بلا مكاسب'
  };
  function goalOf(iso) { return (S.goal && S.goal[iso]) || 'land'; }
  function applyWin(iso, nm) {
    var g = goalOf(iso), out = {};
    if (g === 'land') {
      out.gain = Math.round(8 + strength(iso) / 45);
      out.industry = 2;
      out.pop = 6;
      out.rel = -45;
    } else if (g === 'regime') {
      out.gain = Math.round(4 + strength(iso) / 90);
      out.industry = 0;
      out.pop = 11;
      out.rel = -22;
      out.regime = true;
    } else {
      out.gain = Math.round(3 + strength(iso) / 120);
      out.industry = -1;
      out.pop = 9;
      out.rel = -14;
    }
    return out;
  }

  /* ================= 56: الهدنة والوساطة ================= */
  function cfOf(iso) { return (S.cf && S.cf[iso]) || 0; }
  function cfTick() {
    if (!S.cf) return;
    Object.keys(S.cf).forEach(function (k) {
      S.cf[k] = Math.max(0, S.cf[k] - 1);
      if (!S.cf[k]) delete S.cf[k];
    });
  }

  /* ================= 57: قائمة الاستخبارات ================= */
  function spyDef() { return (S.spy && S.spy.def) || 0; }
  function spyOdds(iso) {
    var base = 0.52;
    var ch = clamp(base + ((S.spy && S.spy.level) || 1) * 0.06, 0.15, 0.9);
    var det = clamp(0.30 - ((S.spy && S.spy.level) || 1) * 0.04 - spyDef() * 0.02, 0.05, 0.5);
    return { hit: Math.round(ch * 100), det: Math.round(det * 100) };
  }
  function counterTick(g) {
    if (!S.spy) S.spy = { level: 1 };
    var risk = Math.max(0, 0.16 - spyDef() * 0.035);
    if (Math.random() < risk) {
      S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
      S.res.budget -= 1.5;
      g.push('عملية معادية انكشفت متأخرة: شعبية -2 وميزانية -1.5');
      note('اختراق أمني: تسريب محدود', 'bad');
    }
  }

  /* ================= 58: السلم النووي ================= */
  var NUC = [
    { n: 'مفاعل بحثي' },
    { n: 'تخصيب وقدرة تصنيع' },
    { n: 'ردع نووي' }
  ];
  function nucStep() { return (S.nuke && S.nuke.stage) || 0; }
  function nucTick(g) {
    if (!S.nuc) return;
    var st = nucStep();
    if (st < 3) return;
    S.unrest = clamp((S.unrest || 0) + 0.8, 0, 100);
    if (st >= 3 && Math.random() < 0.5) {
      var k = Object.keys(S.rel);
      for (var i = 0; i < 3; i++) {
        var j = k[Math.floor(Math.random() * k.length)];
        S.rel[j] = clamp(S.rel[j] - 1, -100, 100);
      }
      g.push('قلق دولي من برنامجك النووي: علاقات تتراجع');
    }
  }

  /* ================= 59: عقوبات موجهة بالقطاع ================= */
  var TSEC = { energy: 'طاقة', industry: 'صناعة', food: 'غذاء' };
  function tsancOf(iso) { return (S.d.tsanc && S.d.tsanc[iso]) || null; }
  function tsancPenalty(iso) {
    var t = tsancOf(iso);
    if (!t) return null;
    return t === 'energy' ? { army: -0.12 } : t === 'industry' ? { industry: -14 } : { popularity: -9 };
  }

  /* ================= 59b: درجات العقوبات عليك ================= */
  var SANCN = ['لا عقوبات', 'عقوبات محدودة', 'عقوبات واسعة', 'عقوبات شاملة'];
  function sancTier() {
    var n = S.sanction || 0;
    return n <= 0 ? 0 : (n <= 3 ? 1 : (n <= 7 ? 2 : 3));
  }
  var SANCDRAIN = [0, 0.8, 1.8, 3.2];
  function sancTick(g) {
    var t = sancTier();
    if (!t) return;
    var drain = SANCDRAIN[t];
    S.res.budget -= drain;
    S.ind.infl = clamp(S.ind.infl + [0, 0.15, 0.35, 0.6][t], 0, 60);
    g.push('عقوبات ' + SANCN[t] + ': -' + drain.toFixed(1) + ' مليار وضغط على الأسعار');
    if (S.turn % 6 === 0) S.sanction = Math.max(0, S.sanction - 1);
  }

  /* ================= 60: العملة ================= */
  function curRate() { if (!S.cur) S.cur = { rate: 100 }; return S.cur.rate; }
  function curTick(g) {
    if (!S.cur) S.cur = { rate: 100 };
window.DATA = (function () {
  var ICONS = {
    coin: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4v9.2M9.6 9.7h3.6a1.9 1.9 0 010 3.8H9.6"/>',
    heart: '<path d="M12 20s-7-4.3-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.7-7 9-7 9z"/>',
    star: '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
    user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c1.2-3.4 3.9-5 7-5s5.8 1.6 7 5"/>',
    people: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.9-2.9 3-4.3 5.5-4.3s4.6 1.4 5.5 4.3"/><circle cx="17" cy="9" r="2.4"/><path d="M15 14.6c2.2.1 3.9 1.4 4.6 4"/>',
    shield: '<path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z"/>',
    box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    boot: '<path d="M6 4h5v8l6 2c2 .7 3 2.2 3 4.2V20H6z"/>',
    book: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    chat: '<path d="M4 6h16v9H10l-6 4z"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/>',
    gem: '<path d="M12 3l7 6-7 12-7-12z"/><path d="M5 9h14"/>',
    pin: '<path d="M12 21s6-6.2 6-11a6 6 0 10-12 0c0 4.8 6 11 6 11z"/><circle cx="12" cy="10" r="2.3"/>',
    play: '<path d="M8 5l11 7-11 7z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    ff: '<path d="M4 5l8 7-8 7zM13 5l8 7-8 7z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>',
    news: '<path d="M4 5h13v14H4z"/><path d="M17 9h3v8a2 2 0 01-2 2"/>',
    build: '<path d="M4 20V9l6-4v15M10 20V11l6-3v12M16 20v-8l4 2v6"/><path d="M3 20h18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>',
    gift: '<path d="M4 10h16v10H4z"/><path d="M3 10h18M12 10v10"/><path d="M12 10c-1.5-4-6-4.4-6-1.6 0 1.6 3 1.6 6 1.6zM12 10c1.5-4 6-4.4 6-1.6 0 1.6-3 1.6-6 1.6z"/>',
    info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4M12 7.8h.01"/>',
    pie: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12V3.5M12 12l7 5"/>',
    warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.4M12 17.2h.01"/>',
    wheat: '<path d="M12 21V8"/><path d="M12 9c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4zM12 9c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4z"/><path d="M12 14c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4zM12 14c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4z"/>',
    sugar: '<path d="M7 9h10v10H7z"/><path d="M7 9l3-4h10l-3 4M17 9l-3-4"/>',
    apple: '<path d="M12 8c-4 0-6 2.6-6 6s2.4 6 6 6 6-2.6 6-6-2-6-6-6z"/><path d="M12 8c0-2 1-3.4 3-4"/>',
    carrot: '<path d="M6 20l9-9 3 3-9 9z"/><path d="M15 11l-2-2c2-3 4-4 6-3 1 2 0 4-4 5z"/>',
    meat: '<path d="M14 4c3.3 0 6 2.7 6 6 0 2.4-1.4 4.4-3.4 5.4L11 21l-2-2 5.4-5.6C13.4 12.4 12 10.4 12 8c0-2.2 0-4 2-4z"/><circle cx="16" cy="8" r="1.6"/>',
    cotton: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="5.6" r="2.4"/><circle cx="17.6" cy="10" r="2.4"/><circle cx="15.4" cy="17.4" r="2.4"/><circle cx="8.6" cy="17.4" r="2.4"/><circle cx="6.4" cy="10" r="2.4"/>',
    bolt: '<path d="M13 2.5L5.5 13.5H11l-1.4 8 8.4-11.5H12z"/>',
    handshake: '<path d="M3 12l3-3 4 4 3-3 4 4 3-3"/><path d="M6 9V7h4l2 2 2-2h4v2"/>',
    flag: '<path d="M6 21V4"/><path d="M6 5h11l-2 4 2 4H6z"/>',
    peace: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 12l5.5 5.5M12 12L6.5 17.5"/>',
    sword: '<path d="M5 19l9-9M14 4h6v6l-8 8-4-4z"/><path d="M4 20l2-2"/>',
    scale: '<path d="M12 4v16M6 20h12"/><path d="M12 7l-6 2 3 5 3-7zM12 7l6 2-3 5-3-7z"/>',
    school: '<path d="M3 9l9-4 9 4-9 4z"/><path d="M6 11v6c0 1 2.7 2 6 2s6-1 6-2v-6"/>',
    bank: '<path d="M3 10l9-6 9 6z"/><path d="M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/>',
    flask: '<path d="M9 3h6v4l4 12H5L9 7z"/><path d="M7 15h10"/>',
    law: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5M8 13h8M8 17h5"/>'
  };
  function ico(n, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || '') + '</svg>';
  }

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var VIEW = { CN: 'ap', JP: 'ap', ID: 'ap', AU: 'ap', ZA: 'af', BR: 'am', MX: 'am', US: 'am', CA: 'am' };
  var PLAY = ['EG', 'SA', 'TR', 'IR', 'IN', 'CN', 'JP', 'RU', 'DE', 'FR', 'GB', 'IT', 'NG', 'ZA', 'BR', 'MX', 'US', 'CA', 'AU', 'ID'];

  /* pop: مليون نسمة | army: ألف جندي | budget: مليار دولار | food/energy/industry/popularity: 0-100 | rel: العلاقة مع مصر */
  var C = {
    EG: { pop: 114.5, army: 440, budget: 62, food: 68, energy: 55, industry: 44, popularity: 66, rel: 100, debt: 92 },
    SA: { pop: 36.9, army: 260, budget: 320, food: 40, energy: 92, industry: 58, popularity: 60, rel: 62, debt: 60 },
    TR: { pop: 85.6, army: 355, budget: 210, food: 62, energy: 48, industry: 66, popularity: 52, rel: 38, debt: 180 },
    IR: { pop: 89.2, army: 610, budget: 95, food: 58, energy: 78, industry: 48, popularity: 45, rel: 22, debt: 45 },
    IN: { pop: 1430, army: 1450, budget: 780, food: 70, energy: 60, industry: 62, popularity: 58, rel: 44, debt: 620 },
    CN: { pop: 1410, army: 2035, budget: 3800, food: 78, energy: 72, industry: 88, popularity: 62, rel: 40, debt: 1450 },
    JP: { pop: 124, army: 247, budget: 900, food: 45, energy: 52, industry: 92, popularity: 66, rel: 58, debt: 900 },
    RU: { pop: 144, army: 1150, budget: 480, food: 66, energy: 96, industry: 62, popularity: 50, rel: 30, debt: 120 },
    DE: { pop: 84, army: 183, budget: 900, food: 70, energy: 58, industry: 94, popularity: 60, rel: 55, debt: 640 },
    FR: { pop: 68, army: 205, budget: 700, food: 68, energy: 60, industry: 90, popularity: 55, rel: 52, debt: 780 },
    GB: { pop: 68, army: 190, budget: 800, food: 62, energy: 58, industry: 88, popularity: 52, rel: 50, debt: 820 },
    IT: { pop: 59, army: 165, budget: 480, food: 60, energy: 50, industry: 82, popularity: 48, rel: 48, debt: 900 },
    NG: { pop: 223, army: 223, budget: 90, food: 42, energy: 55, industry: 40, popularity: 40, rel: 42, debt: 70 },
    ZA: { pop: 60, army: 75, budget: 110, food: 48, energy: 46, industry: 52, popularity: 44, rel: 45, debt: 80 },
    BR: { pop: 216, army: 360, budget: 420, food: 66, energy: 62, industry: 58, popularity: 46, rel: 40, debt: 520 },
    MX: { pop: 129, army: 277, budget: 380, food: 58, energy: 56, industry: 62, popularity: 45, rel: 42, debt: 340 },
    US: { pop: 340, army: 1330, budget: 6000, food: 80, energy: 84, industry: 96, popularity: 55, rel: 35, debt: 2600 },
    CA: { pop: 39, army: 70, budget: 480, food: 78, energy: 82, industry: 80, popularity: 62, rel: 55, debt: 180 },
    AU: { pop: 26, army: 60, budget: 420, food: 76, energy: 80, industry: 72, popularity: 62, rel: 54, debt: 150 },
    ID: { pop: 280, army: 400, budget: 300, food: 62, energy: 66, industry: 54, popularity: 50, rel: 47, debt: 180 },
    DZ: { pop: 45.6, army: 150, budget: 200, food: 52, energy: 88, industry: 50, popularity: 48, rel: 58 },
    MA: { pop: 37.5, army: 200, budget: 140, food: 58, energy: 45, industry: 52, popularity: 50, rel: 60 },
    TN: { pop: 12.2, army: 40, budget: 45, food: 55, energy: 42, industry: 44, popularity: 45, rel: 55 },
    LY: { pop: 7, army: 30, budget: 40, food: 40, energy: 88, industry: 38, popularity: 40, rel: 52 },
    SD: { pop: 48.1, army: 120, budget: 35, food: 45, energy: 50, industry: 30, popularity: 35, rel: 66 },
    JO: { pop: 11.3, army: 100, budget: 50, food: 42, energy: 40, industry: 45, popularity: 50, rel: 62 },
    LB: { pop: 5.5, army: 60, budget: 25, food: 38, energy: 38, industry: 40, popularity: 35, rel: 45 },
    SY: { pop: 22, army: 170, budget: 20, food: 35, energy: 30, industry: 28, popularity: 30, rel: 25 },
    IQ: { pop: 44.5, army: 200, budget: 250, food: 40, energy: 92, industry: 38, popularity: 40, rel: 35 },
    YE: { pop: 33.7, army: 70, budget: 15, food: 28, energy: 25, industry: 20, popularity: 28, rel: 40 },
    KW: { pop: 4.3, army: 25, budget: 160, food: 45, energy: 95, industry: 55, popularity: 55, rel: 60 },
    QA: { pop: 2.7, army: 20, budget: 220, food: 40, energy: 96, industry: 60, popularity: 55, rel: 58 },
    AE: { pop: 9.5, army: 65, budget: 500, food: 50, energy: 92, industry: 70, popularity: 60, rel: 66 },
    OM: { pop: 4.6, army: 45, budget: 110, food: 50, energy: 80, industry: 52, popularity: 55, rel: 60 },
    IL: { pop: 9.8, army: 170, budget: 520, food: 60, energy: 55, industry: 85, popularity: 50, rel: 15 },
    PS: { pop: 5.4, army: 20, budget: 15, food: 35, energy: 30, industry: 25, popularity: 35, rel: 20 },
    PK: { pop: 240, army: 650, budget: 340, food: 48, energy: 50, industry: 42, popularity: 40, rel: 50 },
    AF: { pop: 41, army: 60, budget: 15, food: 30, energy: 25, industry: 20, popularity: 25, rel: 30 },
    KZ: { pop: 19.6, army: 110, budget: 220, food: 55, energy: 88, industry: 50, popularity: 50, rel: 48 },
    GR: { pop: 10.4, army: 140, budget: 240, food: 60, energy: 50, industry: 60, popularity: 50, rel: 52 },
    CY: { pop: 1.3, army: 12, budget: 30, food: 55, energy: 45, industry: 55, popularity: 55, rel: 55 },
    ES: { pop: 48, army: 130, budget: 1400, food: 66, energy: 55, industry: 80, popularity: 55, rel: 52 },
    PT: { pop: 10.4, army: 30, budget: 250, food: 62, energy: 50, industry: 70, popularity: 55, rel: 52 },
    MR: { pop: 4.9, army: 25, budget: 10, food: 35, energy: 60, industry: 25, popularity: 35, rel: 50 },
    ET: { pop: 126, army: 160, budget: 150, food: 40, energy: 45, industry: 30, popularity: 35, rel: 55 },
    KE: { pop: 55, army: 50, budget: 110, food: 42, energy: 48, industry: 40, popularity: 42, rel: 52 },
    SO: { pop: 18, army: 20, budget: 10, food: 25, energy: 25, industry: 15, popularity: 25, rel: 40 },
    SS: { pop: 11, army: 40, budget: 8, food: 30, energy: 50, industry: 15, popularity: 28, rel: 45 },
    TD: { pop: 18, army: 35, budget: 12, food: 28, energy: 40, industry: 15, popularity: 26, rel: 42 },
    NE: { pop: 26, army: 15, budget: 14, food: 25, energy: 35, industry: 14, popularity: 25, rel: 45 },
    ML: { pop: 23, army: 20, budget: 20, food: 30, energy: 35, industry: 20, popularity: 28, rel: 48 },
    SN: { pop: 18, army: 25, budget: 28, food: 38, energy: 42, industry: 28, popularity: 40, rel: 52 },
    GH: { pop: 34, army: 30, budget: 75, food: 45, energy: 50, industry: 38, popularity: 44, rel: 50 },
    CM: { pop: 28, army: 40, budget: 45, food: 42, energy: 45, industry: 32, popularity: 38, rel: 48 },
    UG: { pop: 48, army: 50, budget: 45, food: 44, energy: 45, industry: 30, popularity: 38, rel: 50 },
    ER: { pop: 3.7, army: 25, budget: 8, food: 26, energy: 30, industry: 18, popularity: 30, rel: 42 },
    DJ: { pop: 1.1, army: 10, budget: 5, food: 24, energy: 30, industry: 18, popularity: 32, rel: 45 },
    EH: { pop: 0.6, army: 8, budget: 2, food: 20, energy: 20, industry: 10, popularity: 25, rel: 40 },
    XK: { pop: 1.8, army: 10, budget: 10, food: 45, energy: 40, industry: 35, popularity: 45, rel: 50 },
    BA: { pop: 3.2, army: 15, budget: 25, food: 55, energy: 45, industry: 45, popularity: 48, rel: 52 },
    AL: { pop: 2.8, army: 10, budget: 20, food: 52, energy: 45, industry: 42, popularity: 48, rel: 55 },
    ME: { pop: 0.6, army: 2, budget: 6, food: 50, energy: 45, industry: 40, popularity: 50, rel: 52 },
    MK: { pop: 1.8, army: 10, budget: 14, food: 50, energy: 42, industry: 40, popularity: 48, rel: 52 },
    RS: { pop: 6.6, army: 30, budget: 65, food: 55, energy: 48, industry: 48, popularity: 48, rel: 52 },
    HR: { pop: 3.8, army: 20, budget: 70, food: 58, energy: 48, industry: 55, popularity: 52, rel: 54 },
    SI: { pop: 2.1, army: 8, budget: 60, food: 60, energy: 50, industry: 60, popularity: 55, rel: 55 },
    SK: { pop: 5.4, army: 20, budget: 110, food: 58, energy: 50, industry: 62, popularity: 52, rel: 52 },
    CZ: { pop: 10.9, army: 30, budget: 280, food: 60, energy: 52, industry: 70, popularity: 55, rel: 54 },
    PL: { pop: 37, army: 120, budget: 700, food: 62, energy: 52, industry: 72, popularity: 52, rel: 55 },
    HU: { pop: 9.6, army: 40, budget: 180, food: 58, energy: 48, industry: 65, popularity: 50, rel: 54 },
    RO: { pop: 19, army: 80, budget: 300, food: 60, energy: 50, industry: 60, popularity: 48, rel: 55 },
    BG: { pop: 6.4, army: 40, budget: 90, food: 58, energy: 50, industry: 55, popularity: 48, rel: 54 },
    UA: { pop: 36, army: 700, budget: 180, food: 55, energy: 55, industry: 50, popularity: 40, rel: 40 },
    BY: { pop: 9.2, army: 60, budget: 70, food: 52, energy: 55, industry: 55, popularity: 40, rel: 42 },
    LT: { pop: 2.8, army: 20, budget: 70, food: 58, energy: 50, industry: 60, popularity: 52, rel: 54 },
    LV: { pop: 1.9, army: 15, budget: 45, food: 58, energy: 48, industry: 55, popularity: 52, rel: 54 },
    EE: { pop: 1.4, army: 7, budget: 40, food: 58, energy: 48, industry: 58, popularity: 54, rel: 54 },
    MD: { pop: 2.5, army: 10, budget: 15, food: 50, energy: 42, industry: 40, popularity: 45, rel: 50 },
    GE: { pop: 3.7, army: 25, budget: 25, food: 50, energy: 45, industry: 42, popularity: 45, rel: 50 },
    AM: { pop: 3, army: 45, budget: 20, food: 48, energy: 42, industry: 40, popularity: 42, rel: 48 },
    AZ: { pop: 10.1, army: 70, budget: 70, food: 55, energy: 85, industry: 50, popularity: 48, rel: 50 },
    TM: { pop: 6.4, army: 40, budget: 55, food: 45, energy: 90, industry: 45, popularity: 45, rel: 48 },
    UZ: { pop: 35, army: 60, budget: 90, food: 50, energy: 60, industry: 45, popularity: 45, rel: 50 },
    TJ: { pop: 10, army: 15, budget: 12, food: 40, energy: 45, industry: 30, popularity: 40, rel: 50 },
    KG: { pop: 7, army: 15, budget: 12, food: 42, energy: 45, industry: 30, popularity: 42, rel: 50 },
    IE: { pop: 5.3, army: 9, budget: 550, food: 62, energy: 50, industry: 85, popularity: 58, rel: 54 },
    NL: { pop: 17.9, army: 35, budget: 1000, food: 68, energy: 52, industry: 88, popularity: 58, rel: 55 },
    BE: { pop: 11.8, army: 25, budget: 620, food: 66, energy: 52, industry: 82, popularity: 56, rel: 54 },
    CH: { pop: 8.9, army: 21, budget: 800, food: 62, energy: 55, industry: 90, popularity: 60, rel: 56 },
    AT: { pop: 9.1, army: 23, budget: 500, food: 62, energy: 52, industry: 82, popularity: 58, rel: 55 },
    LU: { pop: 0.7, army: 1, budget: 90, food: 60, energy: 50, industry: 80, popularity: 58, rel: 54 },
    IS: { pop: 0.4, army: 0.6, budget: 30, food: 50, energy: 45, industry: 65, popularity: 58, rel: 54 }
  };

  /* good: رصيد الخزينة | food/energy/industry: مؤشرات | army: ألف جندي | popularity: % */
  var GOODS = [
    { id: 'wheat', name: 'القمح', icon: 'wheat', res: 'food', amt: 7, base: 100 },
    { id: 'oil', name: 'النفط', icon: 'bolt', res: 'energy', amt: 7, base: 100 },
    { id: 'goods', name: 'السلع المصنعة', icon: 'build', res: 'industry', amt: 6, base: 100 }
  ];

  var MIN = [
    { id: 'trade', name: 'التجارة', icon: 'coin', eff: '+0.9 مليار دخل كل شهر لكل مستوى', cost: 8 },
    { id: 'production', name: 'الإنتاج الزراعي', icon: 'wheat', eff: '+0.8 الغذاء كل شهر لكل مستوى', cost: 7 },
    { id: 'taxes', name: 'الضرائب', icon: 'scale', eff: '+1.3 مليار كل شهر، -0.7 شعبية', cost: 6 },
    { id: 'bank', name: 'البنك المركزي', icon: 'bank', eff: '+0.5% نمو في الميزانية كل شهر', cost: 9 },
    { id: 'laws', name: 'القوانين', icon: 'law', eff: '+0.7 شعبية كل شهر، -0.6 مليار', cost: 6 },
    { id: 'edu', name: 'التعليم', icon: 'school', eff: '+0.4 الصناعة كل شهر لكل مستوى', cost: 8 },
    { id: 'infra', name: 'البنية التحتية', icon: 'build', eff: '+0.6 الطاقة كل شهر لكل مستوى', cost: 8 },
    { id: 'science', name: 'العلوم', icon: 'flask', eff: '+0.5 الجيش و+0.3 الصناعة كل شهر', cost: 10 }
  ];

  /* أحداث شهرية عشوائية: res = تعديل الموارد، rel = تعديل العلاقات، pop = شعبية */
  var EVENTS = [
    { h: 'موجة جفاف تضرب الدلتا', d: 'قلة الأمطار قللت محصول القمح هذا الشهر.', res: { food: -9 }, pop: -3, tone: 'bad' },
    { h: 'ارتفاع أسعار النفط عالمياً', d: 'فاتورة الطاقة ارتفعت على كل القطاعات.', res: { energy: -7, budget: -3 }, tone: 'bad' },
    { h: 'مظاهرات في العاصمة', d: 'احتجاجات على غلاء المعيشة خرجت في عدة مدن.', res: { budget: -2 }, pop: -6, tone: 'bad' },
    { h: 'اكتشاف حقل غاز جديد', d: 'شركة وطنية أعلنت عن حقل غاز كبير في البحر المتوسط.', res: { energy: 12, budget: 4 }, pop: 3, tone: 'good' },
    { h: 'قرض من صندوق النقد', d: 'اتفاق جديد ضخ سيولة سريعة في الخزينة بشروط صعبة.', res: { budget: 14 }, pop: -5, tone: 'mid' },
    { h: 'فوز المنتخب بكأس أفريقيا', d: 'الشوارع امتلأت بالاحتفالات بعد الفوز.', pop: 7, res: { budget: 1 }, tone: 'good' },
    { h: 'هجوم على موقع حدودي', d: 'اشتباكات على الحدود الغربية كلّفت الجيش خسائر.', res: { army: -6 }, pop: -2, tone: 'bad' },
    { h: 'استثمار أجنبي جديد', d: 'مصنع جديد افتُتح في المنطقة الصناعية.', res: { industry: 8, budget: 3 }, tone: 'good' },
    { h: 'إعصار في السويس', d: 'أضرار في الميناء والطرق أوقفت حركة الشحن أياماً.', res: { industry: -5, budget: -4 }, tone: 'bad' },
    { h: 'اتفاق تجاري جديد', d: 'اتفاقية تبادل تجاري مع دولة كبرى رفعت الصادرات.', res: { budget: 5 }, rel: 6, tone: 'good' },
    { h: 'أزمة سكن في المدن الكبرى', d: 'ارتفاع الإيجارات أشعل غضب الشباب.', pop: -4, tone: 'bad' },
    { h: 'تخرج دفعة جديدة من الكلية الحربية', d: 'ضباط جدد انضموا لصفوف الجيش.', res: { army: 7 }, tone: 'good' },
    { h: 'انهيار في البورصة', d: 'هبوط حاد في الأسهم أضر بالثقة والاستثمار.', res: { budget: -6, industry: -4 }, tone: 'bad' },
    { h: 'منحة تعليمية من الاتحاد الأوروبي', d: 'برنامج تبادل طلابي جديد مع جامعات أوروبا.', res: { industry: 2 }, pop: 3, rel: 3, tone: 'good' },
    { h: 'أزمة كهرباء', d: 'قطع التيار في المحافظات أثار موجة غضب.', res: { energy: -9 }, pop: -5, tone: 'bad' },
    { h: 'محصول قمح قياسي', d: 'إنتاج هذا الموسم تجاوز كل التوقعات.', res: { food: 10 }, tone: 'good' },
    { h: 'حريق في مصنع كبير', d: 'خسائر في خط إنتاج كامل.', res: { industry: -6 }, pop: -2, tone: 'bad' },
    { h: 'دعم خليجي للاقتصاد', d: 'وديعة جديدة في البنك المركزي من حلفاء الخليج.', res: { budget: 9 }, rel: 5, tone: 'good' },
    { h: 'احتجاجات على الأسعار', d: 'رفع الدعم عن بعض السلع أغضب الشارع.', pop: -7, res: { budget: 2 }, tone: 'bad' },
    { h: 'اكتشاف أثري يجذب السياحة', d: 'مقبرة فرعونية جديدة جذبت السياح والإيرادات.', res: { budget: 6 }, pop: 4, tone: 'good' },
    { h: 'موجة حر قياسية', d: 'الطلب على الطاقة بلغ أقصى مستوياته.', res: { energy: -6 }, pop: -2, tone: 'bad' },
    { h: 'برنامج توظيف للشباب', d: 'آلاف الوظائف الجديدة في القطاع الخاص.', pop: 5, res: { industry: 3, budget: -2 }, tone: 'good' },
    { h: 'أزمة دبلوماسية مع جار', d: 'تصريحات متبادلة رفعت التوتر على الحدود.', rel: -7, pop: 1, tone: 'bad' },
    { h: 'افتتاح طريق سريع جديد', d: 'الطريق الجديد وصل المدن الصناعية بالمرافئ.', res: { industry: 4, energy: 2 }, tone: 'good' }
  ];

  return { ICONS: ICONS, ico: ico, MONTHS: MONTHS, PLAY: PLAY, VIEW: VIEW, C: C, GOODS: GOODS, MIN: MIN, EVENTS: EVENTS };
})();

/* محرّك اللعبة: الحالة، الأوامر، نهاية الشهر */
window.G = (function () {
  var D = window.DATA, MD = window.MAPDATA;
  var SAVE_KEY = 'dawla.save.v1';
  var S = null;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ri(a, b) { return Math.floor(rnd(a, b + 1)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function nameOf(iso) {
    var m = MD.meta && MD.meta[iso];
    if (m && m.name) return m.name;
    return iso;
  }
  function fallback(iso) {
    var h = 0;
    for (var i = 0; i < iso.length; i++) h = (h * 31 + iso.charCodeAt(i)) % 9973;
    return {
      pop: 2 + (h % 40), army: 8 + (h % 90), budget: 8 + (h % 160),
      food: 35 + (h % 40), energy: 30 + (h % 45), industry: 25 + (h % 45),
      popularity: 35 + (h % 30), rel: 35 + (h % 25)
    };
  }
  function stats(iso) {
    var c = D.C[iso] || fallback(iso);
    if (c.debt == null) {
      var h = 0;
      for (var i = 0; i < iso.length; i++) h = (h * 17 + iso.charCodeAt(i)) % 97;
      c.debt = Math.round(c.budget * (0.5 + h / 60));
    }
    if (S && S.me && iso !== S.me) {
      var pen = (S.d && S.d.tsanc && S.d.tsanc[iso]) || null;
      if (pen) {
        if (pen === 'industry') c = Object.assign({}, c, { industry: Math.max(5, (c.industry || 40) - 14) });
        else if (pen === 'food') c = Object.assign({}, c, { popularity: Math.max(5, (c.popularity || 50) - 9) });
      }
    }
    return c;
  }
  function rel(iso) { return (iso in S.rel) ? S.rel[iso] : stats(iso).rel; }
  function casualties(frac) {
    var lost = 0;
    ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
      var have = S.mil[k] || 0;
      var l = Math.min(have, Math.round(have * frac + (have > 0 ? 0.4 : 0)));
      S.mil[k] = have - l;
      lost += l;
    });
    return lost;
  }
  function moraleHit(d) {
    if (!S.morale) S.morale = { inf: 70, arm: 70, air: 70, navy: 70 };
    ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
      S.morale[k] = clamp(S.morale[k] + d, 0, 100);
    });
    return Math.round(avgMorale()) + '%';
  }
  function avgMorale() {
    var m = S.morale || { inf: 70, arm: 70, air: 70, navy: 70 };
    return (m.inf + m.arm + m.air + m.navy) / 4;
  }
  function strength(iso) {
    var c = iso === S.me
      ? { army: S.res.army * (0.78 + ((S.supply.fuel + S.supply.ammo) / 400)) * (1 - S.unrest / 260) * (0.82 + avgMorale() / 390) * (S.civil ? 0.72 : 1),
          industry: S.res.industry, popularity: S.res.popularity }
      : stats(iso);
    var v = c.army * (0.60 + c.industry / 200) * (0.70 + c.popularity / 150);
    if (iso === S.me && S.adv) {
      var ap = 0;
      ADVU.forEach(function (x) { ap += (S.adv[x.k] || 0) * (x.p || 1); });
      v *= 1 + Math.min(0.35, ap * 0.02);
    }
    if (iso === S.me && nucStep() >= 3) v *= 1.15;
    if (iso !== S.me && S.d && S.d.blockade && S.d.blockade[iso]) v *= 0.85;
    if (iso !== S.me && S.d && S.d.tsanc && S.d.tsanc[iso] === 'energy') v *= 0.88;
    return v;
  }
  function flag(iso) { return (window.FLAGS && window.FLAGS[iso.toUpperCase()]) || ''; }

  function newGame(pick) {
    var me = pick || 'EG';
    var rels = {};
    D.PLAY.concat(['DZ', 'MA', 'TN', 'LY', 'SD', 'JO', 'LB', 'SY', 'IQ', 'YE', 'KW', 'QA', 'AE',
      'OM', 'IL', 'PS', 'PK', 'AF', 'KZ', 'GR', 'CY', 'ES', 'PT', 'MR', 'ET', 'KE', 'SO', 'SS',
      'TD', 'NE', 'ML', 'SN', 'GH', 'CM', 'UG', 'ER', 'DJ', 'EH']).forEach(function (iso) {
      if (iso !== me) rels[iso] = stats(iso).rel;
    });
    var c = stats(me);
    S = {
      v: 1, me: me, m: 1, y: 2027, orders: 3, maxOrders: 3, turn: 0,
      res: { budget: c.budget, food: c.food, energy: c.energy, industry: c.industry, army: c.army, popularity: c.popularity },
      pop: c.pop,
      debt: c.debt,
      taxRate: 1,
      loanRate: 0.012,
      rel: rels,
      d: { embassy: {}, pact: {}, ally: {}, embargo: {}, war: {}, aid: {}, org: {}, sanction: {}, blockade: {} },
      min: { trade: 1, production: 1, taxes: 1, bank: 1, laws: 1, edu: 1, infra: 1, science: 1 },
      prices: { wheat: 100, oil: 100, goods: 100 },
      mil: { inf: 6, arm: 2, air: 1, navy: 1 },
      upg: { inf: 1, arm: 1, air: 1, navy: 1 },
      adv: {}, bld: {},
      ideo: null, ideoRisk: 0, ideoT: 0,
      coup: { risk: 0, warn: 0 },
      protest: null,
      ref: { q: null, camp: 0, cool: 0 },
      pc: null,
      visit: null, visits: {},
      trial: null, ownRec: 0, amnestyCool: 0,
      blocs: {},
      short: null, outage: null, edu: { lit: 58, inv: 0 },
      epi: null, drain: 0,
      tour: { lvl: 0, soft: 10 }, space: { stage: 0 }, cyber: { def: 1, hit: 0 }, lib: 60, leak: null, terr: null,
      inc: null, call: null, sanc: { mode: null, risk: 0 }, bm: { back: 0 },
      refg: null,
      cyc: { oil: { ph: 0.4, amp: 24 }, wheat: { ph: 2.0, amp: 18 }, goods: { ph: 3.4, amp: 15 } },
      phist: { oil: [100], wheat: [100], goods: [100] }, fut: [],
      train: [],
      manpower: 120,
      supply: { fuel: 65, ammo: 65 },
      spy: { level: 1 },
      nuke: { stage: 0, exposed: false },
      sanction: 0,
      unrest: 12,
      cab: { fin: { lv: 1, tr: 0, loy: 70 }, def: { lv: 1, tr: 1, loy: 68 }, int: { lv: 1, tr: 2, loy: 72 }, frn: { lv: 1, tr: 3, loy: 66 } },
      build: [], offers: [], heat: false, shares: { def: 25, edu: 25, hea: 25, inf: 25 }, corrupt: 22, black: 18, arms: 1, morale: { inf: 70, arm: 70, air: 70, navy: 70 }, civil: false,
      water: 58, stock: { food: 45, fuel: 40 },
      fac: { youth: 55, army: 62, biz: 50, clergy: 48 },
      groups: [], black: 0,
      opp: { name: OPPNAMES[0], power: 22, tr: 0 },
      ach: [], elec: { at: 48, won: 0, last: null }, crisis: null, calm: 0,
      ind: { unemp: 12, infl: 9, sec: 55, appr: 50 }, decs: [], media: { lvl: 0, spin: 0 }, courts: { lvl: 1 },
      tech: { pts: 0, done: [] }, infra: { roads: 1, power: 1, water: 1, net: 1 }, era: 0, rank: 0, rankTop: [], goals: [], endgame: null,
      set: { theme: 'night', size: 'm', sound: 0, haptics: 1, motion: 1, speed: 1, auto: 0 },
      hist: [{ m: 1, y: 2027, b: Math.round(c.budget * 10) / 10, p: Math.round(c.pop * 10) / 10, pop: Math.round(c.popularity) }], log: [],
      news: [], reports: [], last: null
    };
    S.regEvent = null; S.secess = null; S.lost = []; S.cmpIso = null;
    S.endgameShown = false; S.legacy = null;
    applyTrait(me);
    initRegions();
    save();
    return S;
  }

  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      var o = JSON.parse(raw);
      if (!o || o.v !== 1 || !o.res) return false;
      S = o;
      if (!S.news) S.news = [];
      if (!S.reports) S.reports = [];
      if (!S.cab) S.cab = { fin: { lv: 1, tr: 0, loy: 70 }, def: { lv: 1, tr: 1, loy: 68 }, int: { lv: 1, tr: 2, loy: 72 }, frn: { lv: 1, tr: 3, loy: 66 } };
      Object.keys(S.cab).forEach(function (kk) { if (S.cab[kk].loy == null) S.cab[kk].loy = ri(60, 80); });
      if (!S.build) S.build = [];
      if (!S.offers) S.offers = [];
      if (S.unrest == null) S.unrest = 12;
      if (S.water == null) S.water = 58;
      if (!S.stock) S.stock = { food: 45, fuel: 40 };
      if (!S.fac) S.fac = { youth: 55, army: 62, biz: 50, clergy: 48 };
      if (!S.groups) S.groups = [];
      if (S.black == null) S.black = 0;
      if (!S.mil) S.mil = { inf: 6, arm: 2, air: 1, navy: 1 };
      if (!S.upg) S.upg = { inf: 1, arm: 1, air: 1, navy: 1 };
      if (!S.train) S.train = [];
      if (S.manpower == null) S.manpower = 120;
      if (!S.supply) S.supply = { fuel: 65, ammo: 65 };
      if (!S.spy) S.spy = { level: 1 };
      if (!S.nuke) S.nuke = { stage: 0, exposed: false };
      if (S.sanction == null) S.sanction = 0;
      if (!S.intel) S.intel = {};
      if (!S.me) S.me = 'EG';
      if (!S.d) S.d = { embassy: {}, pact: {}, ally: {}, embargo: {}, war: {} };
      if (!S.d.aid) S.d.aid = {};
      if (!S.d.org) S.d.org = {};
      if (!S.d.sanction) S.d.sanction = {};
      if (!S.d.blockade) S.d.blockade = {};
      if (!S.prices) S.prices = { wheat: 100, oil: 100, goods: 100 };
      if (!S.ach) S.ach = [];
      if (!S.opp) S.opp = { name: pick(OPPNAMES), power: 22, tr: ri(0, 4) };
      if (!S.elec) S.elec = { at: S.turn + 48, won: 0, last: null };
      if (S.crisis === undefined) S.crisis = null;
      if (S.calm == null) S.calm = 0;
      if (!S.ind) S.ind = { unemp: 12, infl: 9, sec: 55, appr: 50 };
      if (!S.decs) S.decs = [];
      if (!S.media) S.media = { lvl: 0, spin: 0 };
      if (!S.courts) S.courts = { lvl: 1 };
      if (!S.tech) S.tech = { pts: 0, done: [] };
      if (!S.adv) S.adv = {};
      if (!S.bld) S.bld = {};
      if (S.ideo === undefined) S.ideo = null;
      if (!S.coup) S.coup = { risk: 0, warn: 0 };
      if (S.protest === undefined) S.protest = null;
      if (!S.ref) S.ref = { q: null, camp: 0, cool: 0 };
      if (!S.trait) S.trait = traitOf(S.me);
      if (S.pc === undefined) S.pc = null;
      if (S.visit === undefined) S.visit = null;
      if (!S.visits) S.visits = {};
      if (!S.cyc) S.cyc = { oil: { ph: 0.4, amp: 24 }, wheat: { ph: 2.0, amp: 18 }, goods: { ph: 3.4, amp: 15 } };
      if (!S.phist) S.phist = { oil: [S.prices.oil || 100], wheat: [S.prices.wheat || 100], goods: [S.prices.goods || 100] };
      if (!S.fut) S.fut = [];
      if (S.refg === undefined) S.refg = null;
      if (S.inc === undefined) S.inc = null;
      if (S.call === undefined) S.call = null;
      if (!S.sanc) S.sanc = { mode: null, risk: 0 };
      if (!S.bm) S.bm = { back: 0 };
      if (S.trial === undefined) S.trial = null;
      if (S.ownRec === undefined) S.ownRec = 0;
      if (S.amnestyCool === undefined) S.amnestyCool = 0;
      if (!S.blocs) S.blocs = {};
      if (S.short === undefined) S.short = null;
      if (S.outage === undefined) S.outage = null;
      if (!S.edu) S.edu = { lit: 58, inv: 0 };
      if (S.epi === undefined) S.epi = null;
      if (S.drain === undefined) S.drain = 0;
      if (!S.tour) S.tour = { lvl: 0, soft: 10 };
      if (!S.space) S.space = { stage: 0 };
      if (!S.cyber) S.cyber = { def: 1, hit: 0 };
      if (S.lib === undefined) S.lib = 60;
      if (S.leak === undefined) S.leak = null;
      if (S.terr === undefined) S.terr = null;
      if (S.ideoRisk === undefined) S.ideoRisk = 0;
      if (!S.infra) S.infra = { roads: 1, power: 1, water: 1, net: 1 };
      if (S.era == null) S.era = 0;
      if (!S.rankTop) S.rankTop = [];
      if (!S.goals) S.goals = [];
      if (S.endgame === undefined) S.endgame = null;
      if (!S.set) S.set = { theme: 'night', size: 'm', sound: 0, haptics: 1, motion: 1, speed: 1, auto: 0 };
      if (!S.set.theme) S.set.theme = 'night';
      if (!S.set.size) S.set.size = 'm';
      if (S.set.speed == null) S.set.speed = 1;
      if (S.set.auto == null) S.set.auto = 0;
      if (!S.hist) S.hist = [];
      if (!S.log) S.log = [];
      Object.keys(S.cab).forEach(function (kk) { if (!S.cab[kk].nm) S.cab[kk].nm = pick(MINNAMES); });
      if (!S.min) S.min = { trade: 1, production: 1, taxes: 1, bank: 1, laws: 1, edu: 1, infra: 1, science: 1 };
      if (!S.rel) S.rel = {};
      if (!S.reg) { try { initRegions(); } catch (eR) { S.reg = null; } }
      if (S.regEvent === undefined) S.regEvent = null;
      if (S.secess === undefined) S.secess = null;
      if (!S.lost) S.lost = [];
      if (S.cmpIso === undefined) S.cmpIso = null;
      if (S.endgameShown === undefined) S.endgameShown = false;
      if (S.legacy === undefined) S.legacy = null;
      if (S.news && S.news.length) {
        S.news.forEach(function (nn) { if (nn.id == null) nn.id = ++NEWSID; if (nn.rd == null) nn.rd = true; if (nn.p == null) nn.p = prioOf(nn.t || '', nn.tone); });
      }
      return true;
    } catch (e) { return false; }
  }
  function state() { return S; }
  function reset(iso) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} newGame(iso); }

  function spend(n) {
    if (S.orders < n) return false;
    S.orders -= n;
    return true;
  }
  var NEWSID = 1;
  function prioOf(t, tone) {
    if (/حرب|انقلاب|انفصال|أزمة|استقالة|تسريب|احتجاج|انهيار|هجوم|عقوبات|مجاعة|انفصل/.test(t)) return 3;
    if (tone === 'bad' || tone === 'good') return 2;
    return 1;
  }
  function note(t, tone) {
    S.news.unshift({ id: ++NEWSID, m: S.m, y: S.y, t: t, tone: tone || 'mid', rd: false, p: prioOf(t, tone) });
    if (S.news.length > 60) S.news.length = 60;
  }

  /* ------------------------------ الأوامر ------------------------------ */
  var LBL = { food: 'الغذاء', energy: 'الطاقة', industry: 'الصناعة', budget: 'الميزانية', army: 'الجيش', popularity: 'الشعبية' };
  var COST = { embassy: 3, pact: 5, alliance: 10, unvote: 2, aid: 6, speech: 2, media: 6, subsidy: 8, salaries: 12, blockade: 4 };
  var ORGS = [
    { id: 'arab', name: 'الجامعة العربية', cost: 6, rel: 3 },
    { id: 'au', name: 'الاتحاد الأفريقي', cost: 5, rel: 2 },
    { id: 'brics', name: 'بريكس', cost: 12, rel: 4 }
  ];

  var BUILD = {
    factory: { n: 'مصنع', cost: 18, months: 3, d: 'الصناعة +6' },
    plant: { n: 'محطة طاقة', cost: 16, months: 2, d: 'الطاقة +8' },
    road: { n: 'طريق سريع', cost: 12, months: 2, d: 'الصناعة +3 والطاقة +2' },
    hospital: { n: 'مستشفى', cost: 14, months: 2, d: 'الشعبية +5' },
    housing: { n: 'إسكان', cost: 15, months: 3, d: 'الشعبية +4 والاضطراب -3' },
    port: { n: 'ميناء', cost: 22, months: 3, d: 'الصناعة +4 والدخل +1 مليار' },
    airport: { n: 'مطار', cost: 20, months: 3, d: 'الشعبية +3 والصناعة +2' },
    dam: { n: 'السد العالي الجديد', cost: 45, months: 8, d: 'الطاقة +14 والغذاء +8 والمياه +12' },
    metro: { n: 'مترو العاصمة', cost: 38, months: 7, d: 'الصناعة +6 والشعبية +6 والاضطراب -5' },
    city: { n: 'مدينة اقتصادية', cost: 55, months: 9, d: 'الصناعة +9 والدخل +3 مليار والشعبية +4' }
  };
  var MINP = {
    fin: { n: 'وزير المالية', d: 'دخل +0.35 مليار لكل مستوى' },
    def: { n: 'وزير الدفاع', d: 'نفقات الجيش -0.12 مليار لكل مستوى' },
    int: { n: 'وزير الداخلية', d: 'الاضطراب -0.55 كل شهر لكل مستوى' },
    frn: { n: 'وزير الخارجية', d: 'العلاقات تتحسن كل شهر' }
  };
  var TRAITS = ['خبير اقتصادي', 'رجل صارم', 'دبلوماسي', 'تكنوقراط', 'شعبي', 'هادئ'];

  /* ===== batch 6: أحداث، أزمات، شخصيات، انتخابات، أوسمة ===== */
  var MINNAMES = ['كريم عبد العزيز', 'هشام الشاذلي', 'سامي درويش', 'أمين رفعت', 'طارق لطفي',
    'مروان صبري', 'علاء الشريف', 'باسم قنديل', 'رامي الجندي', 'عادل منصور'];
  var OPPNAMES = ['فؤاد الشامي', 'نبيل حجازي', 'رأفت السيد', 'ماهر فتحي', 'سليم عبد الله'];
  var OPPTR = ['إصلاحي', 'شعبوي', 'إسلامي', 'ليبرالي', 'قومي'];
  var CRISES = [
    { id: 'oil', n: 'أزمة نفط عالمية', d: 'إمدادات النفط تنخفض والأسعار تقفز', g: 'oil', mul: 1.35, months: 4 },
    { id: 'wheat', n: 'أزمة قمح عالمية', d: 'جفاف يضرب المصدرين ويرفع سعر القمح', g: 'wheat', mul: 1.40, months: 5 },
    { id: 'rec', n: 'ركود عالمي', d: 'الطلب العالمي يهبط وأسعار السلع تتراجع', g: 'goods', mul: 0.75, months: 6 },
    { id: 'ship', n: 'أزمة شحن', d: 'طرق التجارة تتعطل وتغلو السلع', g: 'goods', mul: 1.30, months: 3 }
  ];
  var ACHS = [
    { id: 'rich', n: 'خزينة ذهبية', d: 'ميزانية فوق 250 مليار', f: function () { return S.res.budget > 250; } },
    { id: 'heart', n: 'قلب الشعب', d: 'شعبية فوق 80', f: function () { return S.res.popularity > 80; } },
    { id: 'host', n: 'جيش عظيم', d: 'الجيش فوق 250 ألفاً', f: function () { return S.res.army > 250; } },
    { id: 'diplo', n: 'ثقل دبلوماسي', d: 'ثلاثة تحالفات', f: function () { return Object.keys(S.d.ally).filter(function (k) { return S.d.ally[k]; }).length >= 3; } },
    { id: 'nuke', n: 'القوة النووية', d: 'إكمال الردع النووي', f: function () { return S.nuke && S.nuke.stage >= 3; } },
    { id: 'calm', n: 'سنة هادئة', d: 'سنة كاملة بلا حرب', f: function () { return (S.calm || 0) >= 12; } },
    { id: 'elec', n: 'تفويض شعبي', d: 'الفوز في انتخابات', f: function () { return S.elec && S.elec.won > 0; } }
  ];

  /* ===== batch 7: قرارات، مؤشرات، إعلام، قضاء ===== */
  var DECS = [
    { id: 'wage', t: 'رفع الحد الأدنى للأجور', d: 'النقابات تضغط قبل مؤتمرها السنوي، وأصحاب المصانع يحذرون من التكلفة.', opts: [
      { n: 'وافق (8 مليار)', cost: 8, fx: { pop: 5, unrest: -4, infl: 2 } },
      { n: 'ارفض', fx: { pop: -3, unrest: 2 } }] },
    { id: 'bread', t: 'دعم رغيف الخبز', d: 'سعر القمح ارتفع والمخابز تهدد بالإغلاق.', opts: [
      { n: 'دعم كامل (10 مليار)', cost: 10, fx: { food: 6, pop: 4, infl: 1 } },
      { n: 'دعم جزئي (5 مليار)', cost: 5, fx: { food: 3, pop: 1 } },
      { n: 'لا دعم', fx: { pop: -4, unrest: 3 } }] },
    { id: 'strike', t: 'إضراب عمال المصانع', d: 'عمال أكبر مصنع أوقفوا الخطوط وطالبوا بزيادة الأجور.', opts: [
      { n: 'استجب للمطالب (4 مليار)', cost: 4, fx: { pop: 3, unrest: -5, industry: -1 } },
      { n: 'أرسل الأمن', fx: { unrest: 4, pop: -2, sec: 3 } }] },
    { id: 'press', t: 'قانون تنظيم الصحافة', d: 'مشروع قانون يوسع صلاحيات الرقابة على الصحف.', opts: [
      { n: 'أقرّه', fx: { sec: 4, pop: -3, unrest: 2 } },
      { n: 'ارفضه', fx: { pop: 2, sec: -1 } }] },
    { id: 'judge', t: 'قاضٍ جديد للمحكمة العليا', d: 'مقعد شاغر في المحكمة العليا والقرار بيدك.', opts: [
      { n: 'قاضٍ إصلاحي (6 مليار)', cost: 6, fx: { corrupt: -5, pop: 2 } },
      { n: 'قاضٍ موالٍ', fx: { corrupt: 3, sec: 2, pop: -1 } }] },
    { id: 'flood', t: 'فيضان في الدلتا', d: 'مياه الفيضان غمرت قرى ومحاصيل في الشمال.', opts: [
      { n: 'إغاثة عاجلة (7 مليار)', cost: 7, fx: { pop: 4, unrest: -3, food: -1 } },
      { n: 'تجاهل', fx: { pop: -5, unrest: 4, food: -3 } }] }
  ];

  function applyFx(fx) {
    if (!fx) return;
    Object.keys(fx).forEach(function (k) {
      var v = fx[k];
      if (k === 'budget') S.res.budget += v;
      else if (k === 'corrupt') S.corrupt = clamp((S.corrupt == null ? 22 : S.corrupt) + v, 0, 100);
      else if (k === 'infl') S.ind.infl = clamp(S.ind.infl + v, 0, 60);
      else if (k === 'unemp') S.ind.unemp = clamp(S.ind.unemp + v, 1, 45);
      else if (k === 'sec') S.ind.sec = clamp(S.ind.sec + v, 0, 100);
      else if (k === 'unrest') S.unrest = clamp(S.unrest + v, 0, 100);
      else if (k === 'pop') S.res.popularity = clamp(S.res.popularity + v, 0, 100);
      else if (S.res[k] != null) S.res[k] = clamp(S.res[k] + v, 0, 100);
    });
  }

  /* ===== batch 8: شجرة بحث، بنية تحتية، عصور، ترتيب عالمي، أهداف ===== */
  var TECHS = [
    { id: 'agri', n: 'الزراعة الذكية', c: 60, pre: [], d: '+0.3 غذاء شهرياً' },
    { id: 'solar', n: 'الطاقة الشمسية', c: 70, pre: [], d: '+0.3 طاقة شهرياً' },
    { id: 'cyber', n: 'الأمن السيبراني', c: 90, pre: [], d: '+6 أمن' },
    { id: 'auto', n: 'التصنيع الآلي', c: 120, pre: ['solar'], d: '+0.4 صناعة و+0.5 مليار شهرياً' },
    { id: 'pharma', n: 'صناعة الدواء', c: 110, pre: ['agri'], d: '+0.3 شعبية شهرياً' },
    { id: 'missile', n: 'صواريخ دقيقة', c: 150, pre: ['auto'], d: '+8% قوة الجيش' },
    { id: 'ai', n: 'الذكاء الاصطناعي', c: 200, pre: ['cyber', 'auto'], d: '+1 مليار و+0.3 صناعة شهرياً' },
    { id: 'space', n: 'برنامج فضائي', c: 260, pre: ['ai'], d: '+4 شعبية وهيبة عالمية' }
  ];
  // d69 · item 65: research unlocks named units and buildings
  var ADVU = [
    { k: 'drone', n: 'مسيّرات هجومية', tech: 'cyber', c: 4, mp: 18, p: 2, d: 'وحدة استطلاع وضرب بعيد' },
    { k: 'rocket', n: 'لواء صواريخ', tech: 'missile', c: 7, mp: 30, p: 3, d: 'ردع بعيد المدى' },
    { k: 'orbit', n: 'وحدة فضاء عسكرية', tech: 'space', c: 9, mp: 20, p: 3, d: 'مراقبة ومعلومات' }
  ];
  var BLDG = [
    { k: 'solarplant', n: 'محطة شمسية', tech: 'solar', c: 8, d: '+0.6 طاقة شهرياً' },
    { k: 'drugs', n: 'مصنع أدوية', tech: 'pharma', c: 10, d: '+0.5 صحة شهرياً' },
    { k: 'datacenter', n: 'مركز بيانات', tech: 'ai', c: 14, d: '+0.8 مليار شهرياً' }
  ];
  // d69 · item 66: ideology path
  var IDEOS = [
    { k: 'dem', n: 'ديمقراطية', ic: 'scale', pw: '+0.5 شعبية و-1 اضطراب شهرياً', rk: 'انتخابات كل ٢٤ شهراً: تحت ٥٠٪ شعبية تخسر الحكومة' },
    { k: 'strong', n: 'قبضة قوية', ic: 'sword', pw: 'أمر إضافي كل شهر، وقمع أرخص', rk: 'خطر انقلاب يرتفع كلما هبطت روح الجيش' },
    { k: 'relig', n: 'دينية', ic: 'book', pw: '+0.6 شعبية و-1.2 اضطراب شهرياً', rk: 'انقسام اجتماعي، والبحث أبطأ بـ٢٥٪' }
  ];
  // d69 · item 68: protest waves with named demands
  var DEMANDS = [
    { k: 'prices', n: 'خفض الأسعار', c: 10, d: 'دعم أسعار الغذاء' },
    { k: 'jobs', n: 'وظائف للشباب', c: 14, d: 'برنامج توظيف' },
    { k: 'wages', n: 'رفع الأجور', c: 12, d: 'زيادة الرواتب' },
    { k: 'corrupt', n: 'محاسبة الفساد', c: 6, d: 'لجان محاسبة' },
    { k: 'services', n: 'إصلاح الخدمات', c: 9, d: 'خدمات ومرافق' },
    { k: 'freedom', n: 'حرية التعبير', c: 4, d: 'توسيع الحريات' }
  ];
  function demandOf(k) { var r = null; DEMANDS.forEach(function (x) { if (x.k === k) r = x; }); return r; }
  // d69 · item 69: referendum to settle a contested policy
  var POLICIES = [
    { k: 'const', n: 'تعديل الدستور', d: '+1 أمر شهرياً وشرعية أعلى', rk: 'معارضة تقول إنه تفصيل على المقاعد' },
    { k: 'subsidy', n: 'رفع الدعم تدريجياً', d: '+1.5 مليار شهرياً', rk: 'الشارع يرفض رفع الأسعار' },
    { k: 'peace', n: 'اتفاق سلام إقليمي', d: 'علاقات أفضل مع الجيران و-4 اضطراب', rk: 'المتشددون يرفضون التنازلات' },
    { k: 'powers', n: 'توسيع صلاحيات الحكومة', d: '+1 أمر و+0.3 هيبة', rk: 'المعارضة تصفه بالانقلاب على الدستور' }
  ];
  function policyOf(k) { var r = null; POLICIES.forEach(function (x) { if (x.k === k) r = x; }); return r; }
  // d69 · item 70: press conferences — three questions, three answers
  var PRESSQ = [
    { q: 'الأسعار ترتفع. هل ستخفضها؟', opts: [
      { t: 'حزمة دعم فورية', fx: { youth: 5, biz: -3, pop: 2, unrest: -3 }, cost: 6 },
      { t: 'الأسعار يحددها السوق', fx: { biz: 4, youth: -4, pop: -1 }, cost: 0 },
      { t: 'ندرس الأمر بعناية', fx: { pop: -1 }, cost: 0 }
    ] },
    { q: 'هل ستشدّد القبضة الأمنية؟', opts: [
      { t: 'حملة أمنية شاملة', fx: { army: 4, youth: -3, clergy: -2, sec: 4, pop: -1 }, cost: 4 },
      { t: 'القانون يكفي', fx: { youth: 3, army: -2, pop: 1 }, cost: 0 }
    ] },
    { q: 'الشباب يطالبون بالتعليم. ماذا تعرض؟', opts: [
      { t: 'استثمار في التعليم', fx: { youth: 5, biz: -1, pop: 2 }, cost: 8 },
      { t: 'لا زيادة في الإنفاق', fx: { biz: 3, youth: -4, pop: -1 }, cost: 0 }
    ] },
    { q: 'كيف تصف علاقتك بالجيش؟', opts: [
      { t: 'الجيش درع الوطن', fx: { army: 5, youth: -1, pop: 1 }, cost: 0 },
      { t: 'الجيش تحت القانون', fx: { army: -3, youth: 3, clergy: 1, pop: 1 }, cost: 0 }
    ] },
    { q: 'ما موقفك من دور الدين في المجتمع؟', opts: [
      { t: 'الدين أساس الهوية', fx: { clergy: 5, youth: -2, pop: 1 }, cost: 0 },
      { t: 'الدولة مدنية للجميع', fx: { clergy: -4, youth: 4, biz: 1 }, cost: 0 }
    ] },
    { q: 'رجال الأعمال يشتكون من الضرائب.', opts: [
      { t: 'تخفيض ضريبي', fx: { biz: 5, pop: -1 }, cost: 5 },
      { t: 'الضرائب تبقى', fx: { biz: -3, youth: 2, pop: 1 }, cost: 0 }
    ] }
  ];
  // d69 · item 72: national traits per country
  var TRAITS = {
    oil: { n: 'دولة نفطية', d: 'طاقة +12 وميزانية +2', fx: { energy: 12, budget: 2 } },
    agri: { n: 'أرض زراعية', d: 'غذاء +12 وميزانية +1', fx: { food: 12, budget: 1 } },
    industry: { n: 'قاعدة صناعية', d: 'صناعة +10', fx: { industry: 10 } },
    trade: { n: 'مركز تجاري', d: 'ميزانية +3 وعلاقات +6', fx: { budget: 3, rel: 6 } },
    tourism: { n: 'مقصد سياحي', d: 'شعبية +4 وميزانية +1', fx: { pop: 4, budget: 1 } },
    strait: { n: 'موقع استراتيجي', d: 'أمن +6 وعلاقات +4', fx: { sec: 6, rel: 4 } },
    tech: { n: 'قوة تقنية', d: 'نقاط بحث +40', fx: { tech: 40 } },
    manpower: { n: 'قوة بشرية', d: 'قوة بشرية +40', fx: { mp: 40 } }
  };
  var CTRAIT = {
    EG: 'strait', SA: 'oil', AE: 'trade', KW: 'oil', QA: 'oil', OM: 'oil', DZ: 'oil', LY: 'oil', NG: 'oil', IQ: 'oil',
    IR: 'oil', AZ: 'oil', KZ: 'oil', RU: 'oil', NO: 'oil', VE: 'oil',
    BR: 'agri', AR: 'agri', UA: 'agri', ET: 'agri', SD: 'agri', PK: 'manpower', IN: 'manpower', ID: 'manpower',
    US: 'tech', CN: 'industry', DE: 'industry', JP: 'tech', KR: 'tech', CH: 'tech', GB: 'trade', NL: 'trade',
    SG: 'trade', TR: 'trade', MA: 'tourism', TN: 'tourism', GR: 'tourism', ES: 'tourism', IT: 'tourism',
    FR: 'tourism', TH: 'tourism', ZA: 'industry', MX: 'industry', PL: 'industry', VN: 'industry'
  };
  function traitOf(iso) {
    if (CTRAIT[iso]) return CTRAIT[iso];
    var c = stats(iso);
    if ((c.energy || 0) >= 70) return 'oil';
    if ((c.food || 0) >= 65) return 'agri';
    if ((c.industry || 0) >= 62) return 'industry';
    if ((c.budget || 0) >= 120) return 'trade';
    if ((c.pop || 0) >= 90) return 'manpower';
    return 'tourism';
  }
  function applyTrait(iso) {
    var k = traitOf(iso), t = TRAITS[k];
    if (!t) return;
    S.trait = k;
    var f = t.fx || {};
    if (f.energy) S.res.energy = clamp(S.res.energy + f.energy, 0, 100);
    if (f.food) S.res.food = clamp(S.res.food + f.food, 0, 100);
    if (f.industry) S.res.industry = clamp(S.res.industry + f.industry, 0, 100);
    if (f.budget) S.res.budget += f.budget;
    if (f.pop) S.res.popularity = clamp(S.res.popularity + f.pop, 0, 100);
    if (f.sec) S.res.security = clamp((S.res.security || 55) + f.sec, 0, 100);
    if (f.tech) S.tech.pts = (S.tech.pts || 0) + f.tech;
    if (f.mp) S.manpower = (S.manpower || 0) + f.mp;
    if (f.rel) Object.keys(S.rel).forEach(function (k2) { S.rel[k2] = clamp((S.rel[k2] || 50) + f.rel, 0, 100); });
  }
  // d69 · item 73: world events calendar 2027-2040
  var WORLD = [
    { y: 2027, m: 6, n: 'ركود عالمي خفيف', d: 'الطلب يهبط والميزانيات تضيق', fx: { budget: -3, oil: -10, goods: -8 } },
    { y: 2027, m: 11, n: 'قمة مناخية', d: 'ضغط على الدول المنتجة للنفط', fx: { rel: 3, oil: -6 } },
    { y: 2028, m: 3, n: 'قفزة في أسعار النفط', d: 'المنتجون يربحون والمستوردون يدفعون', fx: { oil: 22 } },
    { y: 2028, m: 9, n: 'أزمة شحن في الممرات', d: 'كلفة الاستيراد ترتفع', fx: { goods: 14, budget: -2 } },
    { y: 2029, m: 2, n: 'اتفاق تجاري إقليمي', d: 'العلاقات تتحسن والتجارة تنشط', fx: { rel: 6, budget: 2 } },
    { y: 2029, m: 8, n: 'موجة جفاف إقليمية', d: 'الغذاء يغلو', fx: { wheat: 18, food: -4 } },
    { y: 2030, m: 1, n: 'بطولة عالمية للرياضة', d: 'هيبة وصورة إيجابية', fx: { pop: 3, rel: 3 } },
    { y: 2030, m: 7, n: 'طفرة تقنية عالمية', d: 'الاستثمار في البحث يتسارع', fx: { tech: 30, budget: 2 } },
    { y: 2031, m: 4, n: 'أزمة ديون عالمية', d: 'الاقتراض يغلو', fx: { budget: -4 } },
    { y: 2032, m: 5, n: 'ارتفاع أسعار الغذاء', d: 'ضغط على الشارع', fx: { wheat: 20, unrest: 4 } },
    { y: 2033, m: 3, n: 'معاهدة أمن إقليمي', d: 'التوتر يهبط', fx: { rel: 5, sec: 5 } },
    { y: 2034, m: 10, n: 'انهيار سعري في السلع', d: 'المصدرون يخسرون', fx: { oil: -18, goods: -10 } },
    { y: 2035, m: 6, n: 'موجة حرارة قياسية', d: 'الطاقة والغذاء تحت ضغط', fx: { energy: -4, food: -5, unrest: 3 } },
    { y: 2036, m: 2, n: 'تحالف اقتصادي جديد', d: 'فرص تصدير أوسع', fx: { rel: 4, budget: 3 } },
    { y: 2037, m: 9, n: 'أزمة سيولة عالمية', d: 'الميزانية تضيق', fx: { budget: -5 } },
    { y: 2038, m: 4, n: 'صدمة طاقة', d: 'الطاقة تتبدل بين الرابح والخاسر', fx: { oil: 26, energy: 3 } },
    { y: 2039, m: 1, n: 'اتفاق مناخي ملزم', d: 'كلفة انتقال الطاقة', fx: { budget: -3, rel: 4 } },
    { y: 2040, m: 5, n: 'قمة عالمية كبرى', d: 'فرصة لصورة دولية', fx: { pop: 4, rel: 5 } }
  ];
  function worldEventsFor(y, m) { return WORLD.filter(function (e) { return e.y === y && e.m === m; }); }
  // d69 · item 82: regional blocs with real perks
  var BLOCS = [
    { k: 'arab', n: 'التحالف العربي', fee: 2, d: 'تجارة حرة: عائد شهري يزيد مع قوة العلاقات', p: 'trade' },
    { k: 'afr', n: 'التجمع الأفريقي الاقتصادي', fee: 1.5, d: 'بحث مشترك: +6 نقاط بحث شهرياً', p: 'tech' },
    { k: 'med', n: 'شراكة المتوسط', fee: 2.5, d: 'دفاع متبادل: أمن +4 شهرياً ودعم أثناء الحرب', p: 'def' }
  ];
  var INFRA = {
    roads: { n: 'الطرق', d: '+0.25 صناعة شهرياً لكل مستوى', c: [14, 26, 40, 56] },
    power: { n: 'الكهرباء', d: '+0.3 طاقة شهرياً لكل مستوى', c: [16, 28, 42, 58] },
    water: { n: 'المياه', d: '+4 مياه فوراً لكل مستوى', c: [12, 24, 36, 52] },
    net: { n: 'الاتصالات', d: '+0.2 مليار دخل شهرياً لكل مستوى', c: [18, 30, 44, 60] }
  };
  var ERAS = [
    { n: 'دولة ناشئة', d: 0 }, { n: 'دولة صناعية', d: 60 }, { n: 'قوة إقليمية', d: 110 },
    { n: 'قوة عالمية', d: 180 }, { n: 'قوة عظمى', d: 260 }
  ];
  var GOALS = [
    { id: 'econ', n: 'اقتصاد كبير', d: 'الميزانية 400 مليار', f: function () { return S.res.budget >= 400; } },
    { id: 'mil', n: 'جيش كبير', d: 'الجيش 400 ألفاً', f: function () { return S.res.army >= 400; } },
    { id: 'tech', n: 'دولة تقنية', d: 'خمس تقنيات مكتملة', f: function () { return S.tech.done.length >= 5; } },
    { id: 'diplo', n: 'تحالفات', d: 'خمسة تحالفات', f: function () { return Object.keys(S.d.ally).filter(function (k) { return S.d.ally[k]; }).length >= 5; } },
    { id: 'era', n: 'قوة عالمية', d: 'الوصول إلى العصر الرابع', f: function () { return (S.era || 0) >= 3; } }
  ];

  function act(a, iso, val) {
    var r = { ok: false, msg: '' };
    var nm = iso ? nameOf(iso) : '';
    switch (a) {
      case 'embassy':
        if (S.d.embassy[iso]) return { ok: false, msg: 'السفارة مفتوحة بالفعل' };
        if (S.res.budget < COST.embassy) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.embassy;
        S.d.embassy[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 9, -100, 100);
        note('افتتحت سفارة في ' + nm, 'good');
        return { ok: true, msg: 'تم افتتاح سفارة في ' + nm + ' — العلاقة +9' };
      case 'logistics': {
        var wc = Object.keys(S.d.war).filter(function (k) { return S.d.war[k]; }).length;
        if (!wc) return { ok: false, msg: 'لا حرب قائمة' };
        if (!spend(1)) return noOrders();
        S.logi = (S.logi || 0) + 1;
        return { ok: true, msg: 'عقدت صفقة إمداد — الشهر القادم بلا تآكل' };
      }
      case 'buildline': {
        var ln = null;
        LINES.forEach(function (x) { if (x.id === iso) ln = x; });
        if (!ln) return { ok: false, msg: 'لا يوجد خط بهذا الاسم' };
        if (!S.lines) S.lines = [];
        if (S.lines.indexOf(iso) >= 0) return { ok: false, msg: 'الخط قائم بالفعل' };
        if (S.res.budget < ln.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + ln.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ln.cost;
        S.lines.push(iso);
        note('أنشأت ' + ln.n, 'good');
        return { ok: true, msg: ln.n + ' — يعمل إن توفر ' + ln.d };
      }
      case 'bailout': {
        if (!S.bailout) return { ok: false, msg: 'لا يوجد عرض إنقاذ' };
        var bo = S.bailout;
        S.res.budget += bo.amt;
        S.res.popularity = clamp(S.res.popularity - bo.pop, 0, 100);
        S.unrest = clamp(S.unrest + bo.unr, 0, 100);
        S.rating = clamp(S.rating + 14, 0, 100);
        S.austerity = 1;
        S.bailout = null;
        note('قبلت الإنقاذ المالي بشرط التقشف', 'mid');
        return { ok: true, msg: 'الإنقاذ: +' + bo.amt + ' مليار مقابل شعبية -' + bo.pop + ' وتقشف' };
      }
      case 'court': {
        var od = outletDef(iso);
        if (!od) return { ok: false, msg: 'لا توجد منصة بهذا الاسم' };
        if (S.res.budget < 5) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 5;
        var oo = null;
        outlets().forEach(function (o) { if (o.id === iso) oo = o; });
        oo.st = clamp(oo.st + 25, -100, 100);
        outlets().forEach(function (o) {
          if (o.id !== iso && outletDef(o.id) && outletDef(o.id).aud !== od.aud) o.st = clamp(o.st - 8, -100, 100);
        });
        note('استضفت ' + od.n, 'good');
        return { ok: true, msg: 'استضفت ' + od.n + ' — موقفها معك، ومنصة منافسة غضبت' };
      }
      case 'sack': {
        if (!S.cab || !S.cab[iso]) return { ok: false, msg: 'لا يوجد وزير بهذا الاسم' };
        var mw = S.cab[iso];
        if (!spend(1)) return noOrders();
        mw.lv = Math.max(1, mw.lv - 1);
        mw.loy = 50; mw.scan = 0;
        var hit = S.corrupt > 40 ? 3 : -3;
        S.res.popularity = clamp(S.res.popularity + hit, 0, 100);
        Object.keys(S.cab).forEach(function (k) { if (k !== iso) S.cab[k].loy = clamp(S.cab[k].loy - 7, 0, 100); });
        note('أقالة ' + MNAME[iso], hit > 0 ? 'good' : 'bad');
        return { ok: true, msg: 'أقلت ' + MNAME[iso] + ' — شعبية ' + (hit > 0 ? '+' : '') + hit + ' وولاء الباقين -7' };
      }
      case 'coalition': {
        if (!S.elec || !S.elec.offer) return { ok: false, msg: 'لا يوجد عرض ائتلاف' };
        var fo = S.elec.offer;
        if (fo.id !== iso) return { ok: false, msg: 'هذا ليس العرض المطروح' };
        if (S.res.budget < fo.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + fo.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= fo.cost;
        S.res.popularity = clamp(S.res.popularity - Math.round(fo.pop / 3), 0, 100);
        S.elec.coal = fo.id;
        S.elec.majority = true;
        S.elec.won = (S.elec.won || 0) + 1;
        S.unrest = clamp(S.unrest - 5, 0, 100);
        S.elec.offer = null;
        note('شكّلت حكومة ائتلافية', 'good');
        return { ok: true, msg: 'ائتلاف مع ' + partyName(fo.id) + ' — ' + fo.cost + ' مليار وتنازلات' };
      }
      case 'openvote': {
        if (!S.d.org || !S.d.org[iso]) return { ok: false, msg: 'لست عضواً في هذه الكتلة' };
        if (!spend(1)) return noOrders();
        openVote(iso);
        return { ok: true, msg: 'فتحت تصويتاً في الكتلة' };
      }
      case 'lobby': {
        if (!S.vote) return { ok: false, msg: 'لا يوجد تصويت مفتوح' };
        var mm = null;
        S.vote.members.forEach(function (m) { if (m.iso === iso) mm = m; });
        if (!mm) return { ok: false, msg: 'ليست عضواً في هذه الكتلة' };
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        var p = 0.35 + rel(iso) / 260 + S.spy.level * 0.05;
        if (Math.random() < p) {
          mm.lean = clamp(mm.lean + 1, -2, 2);
          mm.courted++;
          return { ok: true, msg: 'استملت ' + nm + ' — موقفه الآن ' + (mm.lean > 0 ? 'معك' : mm.lean < 0 ? 'ضدك' : 'متردد') };
        }
        return { ok: true, msg: nm + ' أخذ المال ولم يلتزم بشيء' };
      }
      case 'castvote': {
        if (!S.vote || S.vote.result) return { ok: false, msg: 'لا يوجد تصويت جاهز' };
        if (!spend(1)) return noOrders();
        var tl = voteTally();
        var res = S.vote.res;
        S.vote.result = tl.pass ? 'pass' : 'fail';
        var mlist = S.vote.members.map(function (m) { return m.iso; });
        if (res === 'condemn') {
          if (tl.pass) {
            S.res.popularity = clamp(S.res.popularity - 5, 0, 100);
            S.sanction = (S.sanction || 0) + 1;
            mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) - 6, -100, 100); });
            note('أصدرت الكتلة قرار إدانة ضدك', 'bad');
            return { ok: true, msg: 'القرار مرّ: إدانة — شعبية -5 وعقوبات +1' };
          }
          S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
          mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) + 2, -100, 100); });
          note('فشل قرار الإدانة ضدك', 'good');
          return { ok: true, msg: 'سقط القرار — شعبية +3' };
        }
        if (tl.pass) {
          S.res.budget += 8;
          mlist.forEach(function (i) { S.rel[i] = clamp(rel(i) + 4, -100, 100); });
          note('الكتلة أقرّت قرار دعم', 'good');
          return { ok: true, msg: 'القرار مرّ: دعم — +8 مليار وعلاقات +4' };
        }
        return { ok: true, msg: 'سقط قرار الدعم — لا شيء هذه المرة' };
      }
      case 'negotiate': {
        var gi2 = parseInt(iso, 10), gp2 = S.groups[gi2];
        if (!gp2) return { ok: false, msg: 'لا يوجد تنظيم بهذا الرقم' };
        var dc = 8 + Math.round(gp2.s * 0.25);
        if (S.res.budget < dc) return { ok: false, msg: 'الميزانية لا تكفي (' + dc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= dc;
        gp2.mood = clamp(gp2.mood + 35, 0, 100);
        gp2.s = clamp(gp2.s - 10, 0, 100);
        S.unrest = clamp(S.unrest - 3, 0, 100);
        note('تفاوض مع ' + gp2.n, 'mid');
        return { ok: true, msg: 'اتفاق مع ' + gp2.n + ': قوّتهم -10 وسخط -3 مقابل ' + dc + ' مليار' };
      }
      case 'refuse': {
        var gi3 = parseInt(iso, 10), gp3 = S.groups[gi3];
        if (!gp3) return { ok: false, msg: 'لا يوجد تنظيم بهذا الرقم' };
        gp3.mood = clamp(gp3.mood - 25, 0, 100);
        gp3.s = clamp(gp3.s + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.unrest = clamp(S.unrest + 1.5, 0, 100);
        note('رفضت مطالب ' + gp3.n, 'mid');
        return { ok: true, msg: 'رفضت مطالب ' + gp3.n + ' — قوّتهم +6 وشعبيتك +2' };
      }
      case 'signctr': {
        var off = null;
        (S.ctrOffers || []).forEach(function (o) { if (o.iso === iso) off = o; });
        if (!off) return { ok: false, msg: 'لا يوجد عرض تجاري من هذه الدولة' };
        if (!spend(1)) return noOrders();
        S.ctr = S.ctr || [];
        S.ctr.push({ id: 'c' + S.turn + '_' + iso + '_' + off.g, iso: off.iso, g: off.g, q: off.q,
          p: off.p, left: off.months, pen: off.pen });
        S.ctrOffers = (S.ctrOffers || []).filter(function (o) { return o !== off; });
        S.rel[iso] = clamp(rel(iso) + 4, -100, 100);
        note('عقد تجاري مع ' + nm + ': ' + off.gn, 'good');
        return { ok: true, msg: 'عقد ' + off.gn + ' مع ' + nm + ' — ' + off.months + ' شهر' };
      }
      case 'breakctr': {
        var cc = null;
        (S.ctr || []).forEach(function (x) { if (x.id === iso) cc = x; });
        if (!cc) return { ok: false, msg: 'لا يوجد عقد بهذا الرقم' };
        S.res.budget -= cc.pen * 2;
        S.rel[cc.iso] = clamp(rel(cc.iso) - 12, -100, 100);
        S.ctr = S.ctr.filter(function (x) { return x !== cc; });
        note('فسخت عقداً تجارياً مع ' + nameOf(cc.iso), 'bad');
        return { ok: true, msg: 'فسخت العقد — غرامة ' + (cc.pen * 2) + ' مليار والعلاقة -12' };
      }
      case 'pact':
        if (S.d.pact[iso]) return { ok: false, msg: 'الميثاق موقّع بالفعل' };
        if (S.res.budget < COST.pact) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.pact;
        S.d.pact[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 13, -100, 100);
        note('وقّعت ميثاق عدم اعتداء مع ' + nm, 'good');
        return { ok: true, msg: 'ميثاق عدم اعتداء مع ' + nm + ' — العلاقة +13' };
      case 'alliance':
        if (S.d.ally[iso]) return { ok: false, msg: 'تحالف قائم بالفعل' };
        if (rel(iso) < 45) return { ok: false, msg: 'العلاقة أقل من 45 — قرّبها أولاً' };
        if (S.res.budget < COST.alliance) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.alliance;
        S.d.ally[iso] = true; S.d.pact[iso] = true; S.d.embassy[iso] = true;
        S.rel[iso] = clamp(rel(iso) + 18, -100, 100);
        note('تحالف استراتيجي مع ' + nm, 'good');
        return { ok: true, msg: 'تحالف مع ' + nm + ' — العلاقة +18' };
      case 'unvote':
        if (S.res.budget < COST.unvote) return { ok: false, msg: 'الميزانية لا تكفي (2 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.unvote;
        S.rel[iso] = clamp(rel(iso) + 5, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        note('صوّتت مصر لصالح ' + nm + ' في الأمم المتحدة', 'good');
        return { ok: true, msg: 'تصويت الأمم المتحدة لصالح ' + nm + ' — العلاقة +5' };
      case 'aid': {
        if (S.res.budget < COST.aid) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.aid;
        var ag = S.d.ally[iso] ? 16 : 12;
        S.rel[iso] = clamp(rel(iso) + ag, -100, 100);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.d.aid[iso] = (S.d.aid[iso] || 0) + 1;
        if (S.d.sanction[iso] && rel(iso) > 45) delete S.d.sanction[iso];
        note('مساعدات مصرية لـ' + nm, 'good');
        return { ok: true, msg: 'مساعدات 6 مليار لـ' + nm + ' — العلاقة +' + ag };
      }
      case 'blockade': {
        if (S.d.blockade[iso]) {
          if (!spend(1)) return noOrders();
          delete S.d.blockade[iso];
          S.rel[iso] = clamp(rel(iso) + 4, -100, 100);
          note('رفعت الحصار البحري عن ' + nm, 'good');
          return { ok: true, msg: 'رُفع الحصار عن ' + nm };
        }
        if ((S.mil.navy || 0) < 1) return { ok: false, msg: 'تحتاج وحدة بحرية واحدة على الأقل' };
        if (S.res.budget < COST.blockade) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        if (!spend(2)) return noOrders();
        S.res.budget -= COST.blockade;
        S.d.blockade[iso] = true;
        S.rel[iso] = clamp(rel(iso) - 18, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        if (Math.random() < 0.65) S.d.sanction[iso] = true;
        note('حصار بحري على ' + nm, 'bad');
        return { ok: true, msg: 'حصار بحري على ' + nm + ' — قوته -15%، العلاقة -18' + (S.d.sanction[iso] ? '، وردّ بعقوبات عليك' : '') };
      }
      case 'joinorg': {
        var org = null;
        ORGS.forEach(function (o) { if (o.id === iso) org = o; });
        if (!org) return { ok: false, msg: 'منظمة غير معروفة' };
        if (S.d.org[org.id]) return { ok: false, msg: 'عضو بالفعل في ' + org.name };
        if (S.res.budget < org.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + org.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= org.cost;
        S.d.org[org.id] = true;
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp(S.rel[k] + org.rel, -100, 100); });
        note('انضمت مصر إلى ' + org.name, 'good');
        return { ok: true, msg: 'انضمام إلى ' + org.name + ' — العلاقة +' + org.rel + ' مع الجميع' };
      }
      case 'embargo':
        if (S.d.embargo[iso]) {
          if (!spend(1)) return noOrders();
          delete S.d.embargo[iso];
          S.rel[iso] = clamp(rel(iso) + 5, -100, 100);
          note('رفعت الحظر عن ' + nm, 'good');
          return { ok: true, msg: 'رُفع الحظر عن ' + nm };
        }
        if (!spend(1)) return noOrders();
        S.d.embargo[iso] = true;
        S.rel[iso] = clamp(rel(iso) - 22, -100, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        note('فرضت حظراً تجارياً على ' + nm, 'bad');
        return { ok: true, msg: 'حظر تجاري على ' + nm + ' — الشعبية +2، العلاقة -22' };
      case 'war': {
        if (S.d.war[iso]) return { ok: false, msg: 'أنت في حرب مع ' + nm + ' بالفعل' };
        if (cfOf(iso) > 0) return { ok: false, msg: 'هدنة سارية مع ' + nm + ' — ' + cfOf(iso) + ' شهر' };
        if (!spend(2)) return noOrders();
        var me = strength(S.me) * terrainMod(iso), them = strength(iso) * 1.22;
        var p = me / (me + them);
        var win = Math.random() < clamp(p * 1.08, 0.08, 0.93);
        var lines = [];
        lines.push('أرض ' + nm + ': ' + TERNAME[terrainOf(iso)]);
        if (win) {
          var W = applyWin(iso, nm);
          var gain = W.gain;
          S.res.budget += gain;
          S.res.popularity = clamp(S.res.popularity + W.pop, 0, 100);
          S.res.army = Math.max(40, S.res.army * 0.92);
          S.res.industry = clamp(S.res.industry - 2 + W.industry, 0, 100);
          S.rel[iso] = clamp(rel(iso) + W.rel, -100, 100);
          if (W.regime) note('سقط نظام ' + nm + ' بعد الحرب', 'good');
          note('انتصار عسكري على ' + nm, 'good');
          var cw = casualties(0.06), cm = moraleHit(-6);
          lines.push('انتصار على ' + nm + ': الميزانية +' + gain + ' مليار، الشعبية +7، خسائر ' + cw + ' وحدة، الروح ' + cm);
        } else {
          S.res.army = Math.max(40, S.res.army * 0.80);
          S.res.popularity = clamp(S.res.popularity - 13, 0, 100);
          S.res.budget -= 8;
          S.rel[iso] = clamp(rel(iso) - 30, -100, 100);
          note('هزيمة عسكرية أمام ' + nm, 'bad');
          var cl = casualties(0.18), cm2 = moraleHit(-14);
          lines.push('هزيمة أمام ' + nm + ': الجيش -20%، الشعبية -13، الميزانية -8، خسائر ' + cl + ' وحدة، الروح ' + cm2);
        }
        // العالم يتفاعل
        Object.keys(S.rel).forEach(function (k) {
          if (k !== iso) S.rel[k] = clamp(S.rel[k] - (win ? 5 : 3), -100, 100);
        });
        S.d.war[iso] = true;
        return { ok: true, msg: lines.join(' — '), war: win };
      }
      case 'wargoal': {
        if (!WGOALS[val]) return { ok: false, msg: '' };
        if (!S.goal) S.goal = {};
        S.goal[iso] = val;
        return { ok: true, msg: 'هدف الحرب مع ' + nm + ': ' + WGOALS[val] };
      }
      case 'mediate': {
        if (!S.d.war[iso]) return { ok: false, msg: 'لا حرب مع ' + nm };
        if (!spend(2)) return noOrders();
        delete S.d.war[iso];
        if (S.warM) delete S.warM[iso];
        if (!S.cf) S.cf = {};
        S.cf[iso] = 6;
        S.rel[iso] = clamp(rel(iso) + 8, -100, 100);
        note('وساطة دولية أنهت الحرب مع ' + nm, 'good');
        return { ok: true, msg: 'وساطة: انتهت الحرب وهدنة ٦ أشهر' };
      }
      case 'peace':
        if (!S.d.war[iso]) return { ok: false, msg: 'لا حرب مع ' + nm };
        if (!spend(1)) return noOrders();
        delete S.d.war[iso];
        if (!S.cf) S.cf = {};
        S.cf[iso] = 3;
        if (S.warM) delete S.warM[iso];
        S.rel[iso] = clamp(rel(iso) + 10, -100, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        note('وقف إطلاق نار مع ' + nm, 'good');
        return { ok: true, msg: 'وقف إطلاق نار مع ' + nm };
      case 'buy':
      case 'sell': {
        var g = null;
        D.GOODS.forEach(function (x) { if (x.id === iso) g = x; });
        if (!g) return { ok: false, msg: '' };
        var price = S.prices[g.id];
        if (a === 'buy') {
          var cost = Math.round(price * 0.055 * 10) / 10;
          if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
          if (S.res[g.res] >= 100) return { ok: false, msg: 'المخزون ممتلئ' };
          S.res.budget -= cost;
          S.res[g.res] = clamp(S.res[g.res] + g.amt, 0, 100);
          return { ok: true, msg: 'اشتريت ' + g.name + ' — ' + LBL[g.res] + ' +' + g.amt + ' (' + cost + ' مليار)' };
        } else {
          if (S.res[g.res] < g.amt) return { ok: false, msg: 'المخزون لا يكفي للبيع' };
          var gain = Math.round(price * 0.045 * 10) / 10;
          S.res[g.res] = clamp(S.res[g.res] - g.amt, 0, 100);
          S.res.budget += gain;
          return { ok: true, msg: 'بعت ' + g.name + ' — الميزانية +' + gain + ' مليار' };
        }
      }
      case 'upgrade': {
        var m = null;
        D.MIN.forEach(function (x) { if (x.id === iso) m = x; });
        if (!m) return { ok: false, msg: '' };
        var lv = S.min[m.id];
        if (lv >= 3) return { ok: false, msg: 'وصلت لأعلى مستوى' };
        var c2 = m.cost + (lv - 1) * 4;
        if (S.res.budget < c2) return { ok: false, msg: 'الميزانية لا تكفي (' + c2 + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= c2;
        S.min[m.id] = lv + 1;
        note('ترقية وزارة ' + m.name + ' للمستوى ' + (lv + 1), 'good');
        return { ok: true, msg: m.name + ' أصبحت المستوى ' + (lv + 1) };
      }
      case 'speech':
        if (S.res.budget < COST.speech) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.speech;
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        return { ok: true, msg: 'خطاب للشعب — الشعبية +3' };
      case 'media':
        if (S.res.budget < COST.media) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.media;
        S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
        return { ok: true, msg: 'حملة إعلامية — الشعبية +6' };
      case 'subsidy':
        if (S.res.budget < COST.subsidy) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.subsidy;
        S.res.food = clamp(S.res.food + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        return { ok: true, msg: 'دعم الغذاء — الغذاء +6، الشعبية +2' };
      case 'salaries':
        if (S.res.budget < COST.salaries) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= COST.salaries;
        S.res.popularity = clamp(S.res.popularity + 7, 0, 100);
        return { ok: true, msg: 'زيادة الرواتب — الشعبية +7' };
      case 'aid': {
        if (rel(iso) < 55) return { ok: false, msg: 'العلاقة أقل من 55 — لن يقدّم ' + nm + ' مساعدة' };
        if (!spend(1)) return noOrders();
        var base = stats(iso).budget;
        var amount = Math.round(clamp(base * 0.03, 4, 30));
        S.res.budget += amount;
        S.rel[iso] = clamp(rel(iso) - 6, -100, 100);
        note('مساعدات من ' + nm + ': +' + amount + ' مليار', 'good');
        return { ok: true, msg: 'مساعدات من ' + nm + ' — الميزانية +' + amount + ' مليار' };
      }
      case 'tax': {
        var lvl = parseInt(iso, 10);
        if (lvl === (S.taxRate || 1)) return { ok: false, msg: 'هذا هو معدل الضرائب الحالي' };
        if (!spend(1)) return noOrders();
        S.taxRate = lvl;
        note('تغيير معدل الضرائب إلى ' + ['منخفض', 'متوسط', 'مرتفع'][lvl], 'mid');
        return { ok: true, msg: 'الضرائب الآن ' + ['منخفضة (دخل أقل، شعبية أعلى)', 'متوسطة', 'مرتفعة (دخل أعلى، شعبية أقل)'][lvl] };
      }
      case 'borrow': {
        if (!spend(1)) return noOrders();
        var amt = 25;
        S.res.budget += amt;
        S.debt += amt * 1.1;
        S.loanRate = Math.min(0.03, (S.loanRate || 0.012) + 0.001);
        note('اقترضت ' + amt + ' مليار بفائدة ' + Math.round(S.loanRate * 1000) / 10 + '%', 'mid');
        return { ok: true, msg: 'اقترضت ' + amt + ' مليار — الدين ' + S.debt.toFixed(1) + ' وفائدته ارتفعت' };
      }
      case 'buyunit': {
        var BUY = { inf: 11, arm: 22, air: 40, navy: 46 };
        var bk = iso;
        if (!BUY[bk]) return { ok: false, msg: '' };
        if (S.res.budget < BUY[bk]) return { ok: false, msg: 'الميزانية لا تكفي (' + BUY[bk] + ' مليار)' };
        S.res.budget -= BUY[bk];
        S.mil[bk] = (S.mil[bk] || 0) + 1;
        S.morale = S.morale || { inf: 70, arm: 70, air: 70, navy: 70 };
        S.morale[bk] = clamp(S.morale[bk] + 4, 0, 100);
        note('شراء وحدة من سوق السلاح', 'mid');
        return { ok: true, msg: 'اشتريت وحدة — الشراء الفوري أغلى من التدريب لكنه لا يستهلك قوة بشرية' };
      }
      case 'arms-up': {
        if (!spend(1)) return noOrders();
        var lv = S.arms || 1;
        if (lv >= 3) return { ok: false, msg: 'المصنع في أعلى مستوى' };
        var cost = 14 + lv * 6;
        if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        S.res.budget -= cost;
        S.arms = lv + 1;
        note('ترقية مصنع الدفاع المحلي إلى المستوى ' + S.arms, 'good');
        return { ok: true, msg: 'المصنع الآن المستوى ' + S.arms + ' — دخل شهري أعلى' };
      }
      case 'reconcile': {
        if (!S.civil) return { ok: false, msg: 'لا حرب أهلية' };
        if (!spend(1)) return noOrders();
        if (S.res.budget < 20) return { ok: false, msg: 'الميزانية لا تكفي (20 مليار)' };
        S.res.budget -= 20;
        S.civil = false;
        S.unrest = clamp(S.unrest - 28, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
        note('مصالحة وطنية: انتهت الحرب الأهلية', 'good');
        return { ok: true, msg: 'المصالحة نجحت — السخط نزل 28 والشعبية +6' };
      }
      case 'anticorrupt': {
        if (!spend(1)) return noOrders();
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي لحملة بهذا الحجم' };
        S.res.budget -= 10;
        S.corrupt = Math.max(0, (S.corrupt == null ? 22 : S.corrupt) - 14);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        note('حملة ضد الفساد: الفساد نزل إلى ' + Math.round(S.corrupt) + '%', 'good');
        return { ok: true, msg: 'الفساد الآن ' + Math.round(S.corrupt) + '%' };
      }
      case 'regulate': {
        if (!spend(1)) return noOrders();
        S.black = Math.max(0, (S.black == null ? 18 : S.black) - 12);
        S.res.budget += 4;
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        note('تقنين السوق السوداء: دخل 4B وشعبية -3', 'mid');
        return { ok: true, msg: 'السوق السوداء الآن ' + Math.round(S.black) + '%' };
      }
      case 'repay': {
        if (!spend(1)) return noOrders();
        var pay = Math.min(15, S.debt, S.res.budget);
        if (pay < 1) return { ok: false, msg: 'الميزانية لا تكفي للسداد' };
        S.res.budget -= pay;
        S.debt -= pay;
        S.loanRate = Math.max(0.008, (S.loanRate || 0.012) - 0.0006);
        note('سدّدت ' + pay.toFixed(1) + ' مليار من الدين', 'good');
        return { ok: true, msg: 'سدّدت ' + pay.toFixed(1) + ' مليار — الدين ' + S.debt.toFixed(1) };
      }
      case 'spy':
      case 'sabotage':
      case 'incite': {
        if (!iso) return { ok: false, msg: '' };
        var cost = a === 'spy' ? 4 : (a === 'sabotage' ? 7 : 6);
        if (S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cost;
        var base = a === 'spy' ? 0.62 : (a === 'sabotage' ? 0.46 : 0.52);
        var chance = clamp(base + S.spy.level * 0.06, 0.15, 0.9);
        var hit = Math.random() < chance;
        var detect = Math.random() < (0.30 - S.spy.level * 0.04);
        var out = [];
        if (hit) {
          if (a === 'spy') {
            S.intel = S.intel || {};
            S.intel[iso] = { army: Math.round(strength(iso)), budget: Math.round(stats(iso).budget), at: S.turn };
            out.push('حصلت على ملف استخباراتي عن ' + nm);
          } else if (a === 'sabotage') {
            S.rel[iso] = clamp(rel(iso) - 6, -100, 100);
            out.push('تخريب ناجح في ' + nm + ': صناعتهم تراجعت هذا الشهر');
            S.sabotaged = iso;
          } else {
            S.rel[iso] = clamp(rel(iso) - 4, -100, 100);
            S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
            out.push('حملة إثارة نجحت داخل ' + nm);
          }
        } else {
          out.push('فشلت العملية في ' + nm);
        }
        if (detect) {
          S.rel[iso] = clamp(rel(iso) - 14, -100, 100);
          S.spy.level = Math.max(1, S.spy.level - 1);
          out.push('انكشفت العملية: العلاقة -14 وشبكة التجسس تراجعت');
          note('انكشاف عملية سرية في ' + nm, 'bad');
        }
        note(out.join(' — '), hit ? 'mid' : 'bad');
        return { ok: true, msg: out.join(' — ') };
      }
      case 'treaty': {
        if (!S.treaty) S.treaty = {};
        if (S.treaty[iso]) return { ok: false, msg: 'لديك معاهدة مع ' + nm + ' بالفعل' };
        if (!TNAME[val]) return { ok: false, msg: '' };
        var tc = treatyCost(iso);
        if (S.res.budget < tc) return { ok: false, msg: 'الميزانية لا تكفي (' + tc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= tc;
        S.treaty[iso] = { kind: val, left: 24, renews: 0 };
        S.rel[iso] = clamp(rel(iso) + 12, -100, 100);
        return { ok: true, msg: 'معاهدة ' + TNAME[val] + ' مع ' + nm + ' لمدة ٢٤ شهراً' };
      }
      case 'renew': {
        if (!S.treaty || !S.treaty[iso]) return { ok: false, msg: 'لا معاهدة مع ' + nm };
        var rc = treatyCost(iso);
        if (S.res.budget < rc) return { ok: false, msg: 'التجديد يحتاج ' + rc + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= rc;
        S.treaty[iso].renews++;
        S.treaty[iso].left = 24;
        return { ok: true, msg: 'جدّدت المعاهدة مع ' + nm + ' — التجديد القادم أغلى' };
      }
      case 'projstart': {
        var pid = val || iso;
        var pd = projDef(pid);
        if (!pd) return { ok: false, msg: '' };
        if (!S.proj) S.proj = {};
        if (S.proj[pd.id]) return { ok: false, msg: 'المشروع قائم بالفعل' };
        var first = Math.round(pd.c / pd.st);
        if (S.res.budget < first) return { ok: false, msg: 'المرحلة الأولى تحتاج ' + first + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= first;
        S.proj[pd.id] = { stage: 1, over: 0 };
        return { ok: true, msg: 'بدأت ' + pd.n + ' — المرحلة ١ من ' + pd.st };
      }
      case 'projfund': {
        var pid2 = val || iso;
        if (!S.proj || !S.proj[pid2]) return { ok: false, msg: 'المشروع غير قائم' };
        var pj = projDef(pid2), cur2 = S.proj[pid2];
        var cost2 = projStageCost(pid2);
        if (S.res.budget < cost2) return { ok: false, msg: 'المرحلة تحتاج ' + cost2 + ' مليار' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cost2;
        cur2.stage++;
        if (cur2.stage >= pj.st) {
          delete S.proj[pid2];
          S.res[pj.eff] = clamp((S.res[pj.eff] || 50) + 8, 0, 100);
          S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
          note('اكتمل ' + pj.n, 'good');
          return { ok: true, msg: 'اكتمل ' + pj.n + ': +8 ' + pj.eff + ' وشعبية +4' };
        }
        return { ok: true, msg: pj.n + ': المرحلة ' + cur2.stage + ' من ' + pj.st };
      }
      case 'tsanction': {
        if (!S.d.tsanc) S.d.tsanc = {};
        if (!TSEC[val]) return { ok: false, msg: '' };
        if (S.d.tsanc[iso] === val) { delete S.d.tsanc[iso]; return { ok: true, msg: 'رفعت عقوبات ' + TSEC[val] + ' عن ' + nm }; }
        if (!spend(1)) return noOrders();
        S.d.tsanc[iso] = val;
        S.rel[iso] = clamp(rel(iso) - 8, -100, 100);
        return { ok: true, msg: 'عقوبات على قطاع ' + TSEC[val] + ' في ' + nm + ' — العلاقة -8' };
      }
      case 'print': {
        if (!S.prints) S.prints = [];
        if (!spend(1)) return noOrders();
        S.res.budget += 8;
        S.ind.infl = clamp(S.ind.infl + 1.6, 0, 60);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.prints.push({ at: (S.turn || 0) + 12, amt: 8 });
        return { ok: true, msg: 'طبع ٨ مليارات الآن — الفاتورة بعد سنة' };
      }
      case 'bondissue': {
        if (bondTotal() >= 120) return { ok: false, msg: 'حجم السندات القائم مرتفع جداً' };
        if (!spend(1)) return noOrders();
        var amt = 20;
        var coup = Math.round((0.008 + (100 - (S.rating || 50)) / 100 * 0.010) * amt * 100) / 100;
        if (!S.bonds) S.bonds = [];
        S.bonds.push({ amt: amt, coupon: coup, left: 24 });
        S.res.budget += amt;
        note('إصدار سندات بقيمة ' + amt + ' مليار', 'mid');
        return { ok: true, msg: 'إصدار سندات: +' + amt + ' مليار، قسط شهري ' + coup + ' لمدة ٢٤ شهراً' };
      }
      case 'fundput': {
        if (!S.fund) S.fund = { bal: 0 };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 10;
        S.fund.bal += 10;
        return { ok: true, msg: 'أودعت ١٠ مليار — رصيد الصندوق ' + S.fund.bal.toFixed(1) };
      }
      case 'fundtake': {
        if (!S.fund) S.fund = { bal: 0 };
        if (S.fund.bal < 10) return { ok: false, msg: 'رصيد الصندوق أقل من ١٠' };
        if (!spend(1)) return noOrders();
        S.fund.bal -= 10;
        S.res.budget += 10;
        return { ok: true, msg: 'سحبت ١٠ مليار — رصيد الصندوق ' + S.fund.bal.toFixed(1) };
      }
      case 'comply': {
        var t0 = sancTier();
        if (!t0) return { ok: false, msg: 'لا عقوبات عليك' };
        if (!spend(1)) return noOrders();
        S.sanction = Math.max(0, (S.sanction || 0) - 2);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        var nt = sancTier();
        return { ok: true, msg: 'خطوة امتثال: العقوبات الآن ' + SANCN[nt] + ' (' + (S.sanction || 0) + ' من ٢٠) — شعبية -3' };
      }
      case 'devalue': {
        if (!S.cur) S.cur = { rate: 100 };
        if (curRate() <= 55) return { ok: false, msg: 'العملة منخفضة جداً بالفعل' };
        if (!spend(1)) return noOrders();
        S.cur.rate = clamp(S.cur.rate - 10, 40, 160);
        S.ind.infl = clamp(S.ind.infl + 1.2, 0, 60);
        S.res.budget += 6;
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        return { ok: true, msg: 'خفضت العملة إلى ' + Math.round(curRate()) + ': +6 مليار الآن، تضخم أعلى' };
      }
      case 'cintel': {
        if (!S.spy) S.spy = { level: 1 };
        if (spyDef() >= 4) return { ok: false, msg: 'مكافحة التجسس في أعلى مستوى' };
        var cc = 8 + spyDef() * 5;
        if (S.res.budget < cc) return { ok: false, msg: 'الميزانية لا تكفي (' + cc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= cc;
        S.spy.def = spyDef() + 1;
        note('رفع مكافحة التجسس للمستوى ' + S.spy.def, 'good');
        return { ok: true, msg: 'مكافحة التجسس الآن المستوى ' + S.spy.def };
      }
      case 'intel-up': {
        if (S.spy.level >= 5) return { ok: false, msg: 'شبكة التجسس في أعلى مستوى' };
        var ic = 10 + S.spy.level * 6;
        if (S.res.budget < ic) return { ok: false, msg: 'الميزانية لا تكفي (' + ic + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ic;
        S.spy.level++;
        note('توسيع شبكة التجسس للمستوى ' + S.spy.level, 'good');
        return { ok: true, msg: 'شبكة التجسس الآن المستوى ' + S.spy.level };
      }
      case 'nuke': {
        var stage = S.nuke.stage;
        var costs = [22, 34, 48];
        if (stage >= 3) return { ok: false, msg: 'البرنامج النووي مكتمل — الردع قائم' };
        var nc = costs[stage];
        if (S.res.budget < nc) return { ok: false, msg: 'الميزانية لا تكفي (' + nc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= nc;
        S.nuke.stage++;
        var names = ['مفاعل بحثي', 'تخصيب وقدرة تصنيع', 'تجربة وردع نووي'];
        note('البرنامج النووي: ' + names[stage], 'mid');
        if (S.nuke.stage === 3) {
          S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
          Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp(S.rel[k] - 8, -100, 100); });
          S.sanction = clamp(S.sanction + 6, 0, 20);
          S.nuke.exposed = true;
          note('التجربة النووية انكشفت — عقوبات دولية ودخل أقل', 'bad');
        }
        return { ok: true, msg: 'البرنامج النووي: ' + names[stage] + (S.nuke.stage === 3 ? ' — الردع تحقق مع عقوبات' : '') };
      }
      case 'recruit': {
        var ut = iso;
        var UC = { inf: { cost: 6, months: 1, mp: 12 }, arm: { cost: 14, months: 2, mp: 18 },
          air: { cost: 26, months: 3, mp: 10 }, navy: { cost: 30, months: 3, mp: 12 } };
        var u = UC[ut];
        if (!u) return { ok: false, msg: '' };
        if (S.manpower < u.mp) return { ok: false, msg: 'القوة البشرية لا تكفي (تحتاج ' + u.mp + ' ألف)' };
        if (S.res.budget < u.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + u.cost + ' مليار)' };
        if (S.train.length >= 3) return { ok: false, msg: 'طابور التدريب ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= u.cost;
        S.manpower -= u.mp;
        S.train.push({ t: ut, left: u.months });
        var UN = { inf: 'مشاة', arm: 'مدرعات', air: 'طيران', navy: 'بحرية' };
        note('بدأ تدريب ' + UN[ut] + ' — ' + u.months + ' شهر', 'mid');
        return { ok: true, msg: 'تدريب ' + UN[ut] + ' بدأ، ينتهي بعد ' + u.months + ' شهر' };
      }
      case 'unit-up': {
        var ut2 = iso;
        if (!S.upg[ut2]) return { ok: false, msg: '' };
        if (S.upg[ut2] >= 3) return { ok: false, msg: 'الوحدة في أعلى مستوى' };
        var uc = 10 + S.upg[ut2] * 8;
        if (S.res.budget < uc) return { ok: false, msg: 'الميزانية لا تكفي (' + uc + ' مليار)' };
        if (S.train.length >= 3) return { ok: false, msg: 'طابور التدريب ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= uc;
        var umo = 1 + S.upg[ut2];
        S.train.push({ t: ut2, left: umo, up: true });
        note('بدأت ترقية وحدة — ' + umo + ' شهر', 'mid');
        return { ok: true, msg: 'الترقية بدأت، تنتهي بعد ' + umo + ' شهر' };
      }
      case 'supply': {
        var kind = iso;
        if (S.res.budget < 5) return { ok: false, msg: 'الميزانية لا تكفي (5 مليار)' };
        if (S.supply[kind] >= 100) return { ok: false, msg: 'المخزون ممتلئ' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 5;
        S.supply[kind] = clamp(S.supply[kind] + 22, 0, 100);
        return { ok: true, msg: (kind === 'fuel' ? 'وقود' : 'ذخيرة') + ' +22' };
      }
      case 'hire': {
        var post = iso, mpo = MINP[post];
        if (!mpo || !S.cab[post]) return { ok: false, msg: '' };
        var lv = S.cab[post].lv;
        if (lv >= 4) return { ok: false, msg: mpo.n + ' في أعلى مستوى' };
        var hc = 9 + lv * 7;
        if (S.res.budget < hc) return { ok: false, msg: 'الميزانية لا تكفي (' + hc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= hc;
        S.cab[post].lv = lv + 1;
        S.cab[post].tr = ri(0, TRAITS.length - 1);
        S.cab[post].loy = ri(60, 90);
        note('تعيين ' + mpo.n + ' المستوى ' + (lv + 1), 'good');
        return { ok: true, msg: mpo.n + ' الآن المستوى ' + (lv + 1) + ' — ' + TRAITS[S.cab[post].tr] };
      }
      case 'build': {
        var bk = iso, bp = BUILD[bk];
        if (!bp) return { ok: false, msg: '' };
        if (S.build.length >= 2) return { ok: false, msg: 'طابور الإنشاء ممتلئ (مشروعان)' };
        if (S.res.budget < bp.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + bp.cost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= bp.cost;
        S.build.push({ k: bk, left: bp.months });
        note('بدأ إنشاء ' + bp.n + ' — ' + bp.months + ' شهر', 'mid');
        return { ok: true, msg: 'إنشاء ' + bp.n + ' بدأ، ينتهي بعد ' + bp.months + ' شهر' };
      }
      case 'dec': {
        var pair = String(iso).split(':');
        var di = parseInt(pair[0], 10), oi = parseInt(pair[1], 10);
        var did = S.decs[di], dec = null;
        DECS.forEach(function (d) { if (d.id === did) dec = d; });
        if (!dec || !dec.opts[oi]) return { ok: false, msg: 'القرار لم يعد متاحاً' };
        var opt = dec.opts[oi];
        if (opt.cost && S.res.budget < opt.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + opt.cost + ' مليار)' };
        if (opt.cost) S.res.budget -= opt.cost;
        applyFx(opt.fx);
        S.decs.splice(di, 1);
        note(dec.t + ' — ' + opt.n, 'mid');
        return { ok: true, msg: dec.t + ': ' + opt.n };
      }
      case 'tv': {
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 6;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.5);
        S.media.spin = (S.media.spin || 0) + 0.6;
        applyFx({ pop: 3, unrest: -2 });
        note('حملة تلفزيونية — الشعبية +3', 'good');
        return { ok: true, msg: 'حملة تلفزيونية: الشعبية +3 والاضطراب -2' };
      }
      case 'social': {
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.25);
        S.media.spin = (S.media.spin || 0) + 0.35;
        applyFx({ pop: 1.5, unrest: -0.5 });
        note('حملة على السوشيال ميديا', 'good');
        return { ok: true, msg: 'حملة رقمية: الشعبية +1.5' };
      }
      case 'press': {
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 4;
        S.media.lvl = Math.min(4, (S.media.lvl || 0) + 0.25);
        applyFx({ sec: 4, pop: -1, unrest: 2 });
        note('سيطرة على الصحافة — أمن +4 وشعبية -1', 'mid');
        return { ok: true, msg: 'الأمن +4 • الشعبية -1 • الاضطراب +2' };
      }
      case 'trial': {
        if (!spend(1)) return noOrders();
        var who = pick(['وزير سابق', 'مسؤول جمارك', 'مدير شركة حكومية']);
        applyFx({ corrupt: -6, pop: 2, unrest: 1 });
        S.cab.fin.loy = clamp(S.cab.fin.loy - 8, 20, 98);
        note('محاكمة ' + who + ' — الفساد -6', 'good');
        return { ok: true, msg: 'محاكمة ' + who + ': الفساد -6 والشعبية +2' };
      }
      case 'justice': {
        if (S.courts.lvl >= 4) return { ok: false, msg: 'الإصلاح القضائي وصل أقصاه' };
        var jc = 12 + (S.courts.lvl - 1) * 8;
        if (S.res.budget < jc) return { ok: false, msg: 'الميزانية لا تكفي (' + jc + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= jc;
        S.courts.lvl++;
        applyFx({ corrupt: -3, sec: 3 });
        note('إصلاح قضائي — المستوى ' + S.courts.lvl, 'good');
        return { ok: true, msg: 'القضاء المستوى ' + S.courts.lvl + ' — الفساد يتراجع كل شهر' };
      }
      case 'research': {
        var tt = null;
        TECHS.forEach(function (x) { if (x.id === iso) tt = x; });
        if (!tt) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(tt.id) >= 0) return { ok: false, msg: 'التقنية مكتملة' };
        var okPre = true;
        tt.pre.forEach(function (p) { if (S.tech.done.indexOf(p) < 0) okPre = false; });
        if (!okPre) return { ok: false, msg: 'تحتاج تقنية سابقة أولاً' };
        if (S.tech.pts < tt.c) return { ok: false, msg: 'نقاط البحث لا تكفي (' + tt.c + ')' };
        S.tech.pts = Math.round((S.tech.pts - tt.c) * 10) / 10;
        S.tech.done.push(tt.id);
        if (tt.id === 'cyber') applyFx({ sec: 6 });
        if (tt.id === 'space') applyFx({ pop: 4 });
        note('بحث مكتمل: ' + tt.n, 'good');
        return { ok: true, msg: tt.n + ' — ' + tt.d };
      }
      case 'advunit': {
        var au = null;
        ADVU.forEach(function (x) { if (x.k === iso) au = x; });
        if (!au) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(au.tech) < 0) {
          var tn = '';
          TECHS.forEach(function (x) { if (x.id === au.tech) tn = x.n; });
          return { ok: false, msg: 'مقفلة: تحتاج تقنية ' + tn };
        }
        if (S.res.budget < au.c) return { ok: false, msg: 'الميزانية لا تكفي (' + au.c + ' مليار)' };
        if ((S.manpower || 0) < au.mp) return { ok: false, msg: 'القوة البشرية لا تكفي' };
        S.res.budget -= au.c; S.manpower -= au.mp;
        S.adv[au.k] = (S.adv[au.k] || 0) + 1;
        note('تشكيل جديد: ' + au.n, 'good');
        return { ok: true, msg: au.n + ' انضمت للجيش (' + au.c + ' مليار)' };
      }
      case 'bldg': {
        var bb = null;
        BLDG.forEach(function (x) { if (x.k === iso) bb = x; });
        if (!bb) return { ok: false, msg: '' };
        if (S.tech.done.indexOf(bb.tech) < 0) {
          var bn = '';
          TECHS.forEach(function (x) { if (x.id === bb.tech) bn = x.n; });
          return { ok: false, msg: 'مقفلة: تحتاج تقنية ' + bn };
        }
        if (S.bld[bb.k]) return { ok: false, msg: 'مبنية بالفعل' };
        if (S.res.budget < bb.c) return { ok: false, msg: 'الميزانية لا تكفي (' + bb.c + ' مليار)' };
        S.res.budget -= bb.c; S.bld[bb.k] = 1;
        note('منشأة جديدة: ' + bb.n, 'good');
        return { ok: true, msg: bb.n + ' دخلت الخدمة — ' + bb.d };
      }
      case 'tourinv': {
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.tour.lvl = Math.min(5, (S.tour.lvl || 0) + 1);
        S.tour.soft = clamp((S.tour.soft || 10) + 3, 0, 100);
        note('استثمار سياحي — مستوى ' + S.tour.lvl, 'mid');
        return { ok: true, msg: 'قطاع سياحي مستوى ' + S.tour.lvl + ' — العائد يزيد مع الاستقرار' };
      }
      case 'hostev': {
        if (S.res.budget < 15) return { ok: false, msg: 'الميزانية لا تكفي (15 مليار)' };
        S.res.budget -= 15;
        S.tour.soft = clamp((S.tour.soft || 10) + 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) + 2, 0, 100); });
        note('استضافة حدث عالمي — صورة وقوة ناعمة', 'good');
        return { ok: true, msg: 'استضافة حدث: قوة ناعمة +8 وشعبية +4' };
      }
      case 'spacestage': {
        var sc = [20, 35, 55][S.space.stage] || 999;
        if (S.space.stage >= 3) return { ok: false, msg: 'البرنامج الفضائي مكتمل' };
        if (S.res.budget < sc) return { ok: false, msg: 'الميزانية لا تكفي (' + sc + ' مليار)' };
        S.res.budget -= sc;
        S.space.stage++;
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.tour.soft = clamp((S.tour.soft || 10) + 4, 0, 100);
        if (S.space.stage >= 3) { note('أقمار صناعية — معلومات استخبارية أفضل', 'good'); }
        else note('برنامج فضائي — المرحلة ' + S.space.stage + ' من ٣', 'mid');
        return { ok: true, msg: 'المرحلة ' + S.space.stage + ' من ٣' + (S.space.stage >= 3 ? ' — الأقمار تفتح معلومات أفضل' : '') };
      }
      case 'cyberdef': {
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        S.res.budget -= 6;
        S.cyber.def = Math.min(5, (S.cyber.def || 1) + 1);
        note('رفع ميزانية الدفاع السيبراني إلى ' + S.cyber.def, 'mid');
        return { ok: true, msg: 'دفاع سيبراني مستوى ' + S.cyber.def };
      }
      case 'terrsec': {
        if (!S.terr) return { ok: false, msg: 'لا حادث قائم' };
        S.res.security = clamp((S.res.security || 55) + 8, 0, 100);
        S.lib = clamp((S.lib || 60) - 6, 0, 100);
        S.unrest = clamp(S.unrest + 2, 0, 100);
        S.terr = null;
        note('إجراءات أمنية مشددة بعد حادث', 'mid');
        return { ok: true, msg: 'أمن +8 وحريات -6' };
      }
      case 'terrlib': {
        if (!S.terr) return { ok: false, msg: 'لا حادث قائم' };
        S.lib = clamp((S.lib || 60) + 6, 0, 100);
        S.res.security = clamp((S.res.security || 55) - 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.terr = null;
        note('حماية الحريات المدنية بعد الحادث', 'good');
        return { ok: true, msg: 'حريات +6 وأمن -4 وشعبية +2' };
      }
      case 'leakack': {
        if (!S.leak) return { ok: false, msg: 'لا تسريب قائم' };
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.leak = null;
        note('اعتراف بالتسريب — صدق يكلّف قليلاً ويكسب احتراماً', 'mid');
        return { ok: true, msg: 'اعتراف: شعبية -3 واضطراب -2' };
      }
      case 'leakdeny': {
        if (!S.leak) return { ok: false, msg: 'لا تسريب قائم' };
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        S.ownRec = (S.ownRec || 0) + 1;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.leak = null;
        note('نفي التسريب — الشارع يشك والسجل يتسخ', 'bad');
        return { ok: true, msg: 'نفي: شعبية -1 واضطراب +3 وسجل أسوأ' };
      }
      case 'reshuffle': {
        if (!S.cab[iso]) return { ok: false, msg: 'وزارة غير معروفة' };
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        if (!spend(1)) return noOrders();
        var cb2 = S.cab[iso], eff0 = minEff(iso);
        S.res.budget -= 6;
        cb2.nm = pick(MINNAMES); cb2.tr = ri(0, TRAITS.length - 1); cb2.loy = clamp(ri(58, 84), 0, 100); cb2.scan = 0;
        Object.keys(S.cab).forEach(function (k2) { if (k2 !== iso) S.cab[k2].loy = clamp(S.cab[k2].loy - 3, 0, 100); });
        S.unrest = clamp(S.unrest + 1, 0, 100);
        var eff1 = minEff(iso);
        note('تعديل وزاري في ' + MINP[iso].n, 'mid');
        return { ok: true, msg: 'وزير جديد — الكفاءة ' + Math.round(eff0 * 100) + '٪ إلى ' + Math.round(eff1 * 100) + '٪' };
      }
      case 'regrefuse': case 'regdeal': case 'regcrack': {
        if (!S.regEvent) return { ok: false, msg: 'لا مطالب إقليمية قائمة' };
        var rk2 = S.regEvent.k, ro2 = S.reg[rk2], rn2 = regName(rk2);
        if (a === 'regdeal') {
          if (S.res.budget < 12) return { ok: false, msg: 'الميزانية لا تكفي (12 مليار)' };
          S.res.budget -= 12;
          ro2.un = clamp(ro2.un - 26, 0, 100); ro2.aut = (ro2.aut || 0) + 1; ro2.ap = clamp(ro2.ap + 8, 0, 100);
          S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
          S.regEvent = null;
          note('اتفاق حكم ذاتي مع ' + rn2, 'mid');
          return { ok: true, msg: 'اتفاق: 12 مليار وحكم ذاتي 1 وسخط -26 وشعبية -3' };
        }
        if (a === 'regcrack') {
          if (S.res.budget < 7) return { ok: false, msg: 'الميزانية لا تكفي (7 مليار)' };
          S.res.budget -= 7;
          ro2.un = clamp(ro2.un - 16, 0, 100); ro2.ap = clamp(ro2.ap - 4, 0, 100);
          S.lib = clamp((S.lib || 60) - 6, 0, 100);
          S.regEvent = null;
          note('قوة أمنية في ' + rn2, 'bad');
          return { ok: true, msg: 'ضبط: 7 مليار وسخط -16 وحريات -6' };
        }
        ro2.un = clamp(ro2.un + 12, 0, 100); ro2.ap = clamp(ro2.ap - 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.regEvent = null;
        note('رفضت مطالب ' + rn2, 'bad');
        return { ok: true, msg: 'رفض: سخط +12 وشعبية +2' };
      }
      case 'secforce': case 'secdeal': case 'secallow': {
        if (!S.secess) return { ok: false, msg: 'لا أزمة انفصال' };
        var sk2 = S.secess.k, so2 = S.reg[sk2], sn2 = regName(sk2);
        if (a === 'secforce') {
          if (S.res.army < 60) return { ok: false, msg: 'الجيش أضعف من فرض السيطرة' };
          S.res.army = Math.max(40, S.res.army * 0.92);
          S.unrest = clamp(S.unrest + 10, 0, 100);
          S.lib = clamp((S.lib || 60) - 5, 0, 100);
          Object.keys(S.rel).forEach(function (x2) { S.rel[x2] = clamp(S.rel[x2] - 6, -100, 100); });
          so2.un = clamp(so2.un - 25, 0, 100); so2.ap = clamp(so2.ap - 10, 0, 100);
          S.secess = null;
          note('أعيدت السيطرة على ' + sn2 + ' بالقوة', 'bad');
          return { ok: true, msg: 'سيطرة: جيش -8٪ واضطراب +10 وعلاقات -6' };
        }
        if (a === 'secdeal') {
          if (S.res.budget < 20) return { ok: false, msg: 'الميزانية لا تكفي (20 مليار)' };
          S.res.budget -= 20;
          so2.aut = (so2.aut || 0) + 2; so2.un = clamp(so2.un - 34, 0, 100); so2.ap = clamp(so2.ap + 10, 0, 100);
          S.res.popularity = clamp(S.res.popularity - 6, 0, 100);
          S.secess = null;
          note('تسوية حكم ذاتي موسّع في ' + sn2, 'mid');
          return { ok: true, msg: 'تسوية: 20 مليار وحكم ذاتي 2 وشعبية -6' };
        }
        if (!S.lost) S.lost = [];
        S.lost.push(sk2); so2.aut = 0; S.secess = null;
        S.res.popularity = clamp(S.res.popularity - 12, 0, 100);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        note('انفصل ' + sn2 + ' — خسارة إقليم', 'bad');
        return { ok: true, msg: 'قبلت الانفصال: شعبية -12 واضطراب +6' };
      }
      case 'cmpick': {
        S.cmpIso = iso || null;
        return { ok: true, msg: 'المقارنة مع ' + (iso ? nameOf(iso) : 'لا أحد') };
      }
      case 'slot1': case 'slot2': case 'slot3': {
        var si = +a.slice(4), mt = saveSlot(si);
        if (!mt) return { ok: false, msg: 'تعذر الحفظ في الخانة' };
        return { ok: true, msg: 'حفظت في الخانة ' + si + ' — ' + D.MONTHS[(mt.m - 1) % 12] + ' ' + mt.y };
      }
      case 'slotload1': case 'slotload2': case 'slotload3': {
        var li = +a.slice(8);
        if (!loadSlot(li)) return { ok: false, msg: 'الخانة فارغة' };
        return { ok: true, msg: 'حمّلت الخانة ' + li };
      }
      case 'slotclear1': case 'slotclear2': case 'slotclear3': {
        var ci = +a.slice(9);
        clearSlot(ci);
        return { ok: true, msg: 'مسحت الخانة ' + ci };
      }
      case 'inboxread': {
        inboxRead(); save();
        return { ok: true, msg: 'قُرئ كل الوارد' };
      }
      case 'epilock': {
        if (!S.epi) return { ok: false, msg: 'لا وباء قائم' };
        S.epi.lock = 1;
        S.epi.months = Math.max(1, (S.epi.months || 3) - 1);
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        note('إغلاق عام لاحتواء الوباء', 'mid');
        return { ok: true, msg: 'إغلاق: يحتوي الوباء أسرع لكنه يغضب الناس ويبطئ الاقتصاد' };
      }
      case 'epiopen': {
        if (!S.epi) return { ok: false, msg: 'لا وباء قائم' };
        S.epi.lock = 0;
        S.epi.months = (S.epi.months || 3) + 1;
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        note('استمرار الحياة الطبيعية مع الوباء', 'mid');
        return { ok: true, msg: 'بلا إغلاق: الاقتصاد يستمر والوباء يطول' };
      }
      case 'drainback': {
        if ((S.drain || 0) <= 0) return { ok: false, msg: 'لا هجرة كفاءات قائمة' };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        S.res.budget -= 10;
        S.drain = Math.max(0, (S.drain || 0) - 2);
        S.tech.pts = (S.tech.pts || 0) + 10;
        note('برنامج استعادة الكفاءات', 'good');
        return { ok: true, msg: 'استعادة كفاءات — 10 مليار و+10 نقاط بحث' };
      }
      case 'shortfix': {
        if (!S.short) return { ok: false, msg: 'لا نقص قائم' };
        var sk = S.short.k;
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        if (sk === 'food') S.res.food = clamp(S.res.food + 14, 0, 100);
        else S.res.energy = clamp(S.res.energy + 14, 0, 100);
        S.prices[sk === 'food' ? 'wheat' : 'oil'] = Math.round((S.prices[sk === 'food' ? 'wheat' : 'oil'] || 100) + 8);
        S.short = null;
        note('استيراد عاجل لسد النقص — الأسعار ترتفع لاحقاً', 'mid');
        return { ok: true, msg: 'استيراد عاجل — 8 مليار، والسعر يرتفع 8 لاحقاً' };
      }
      case 'shortration': {
        if (!S.short) return { ok: false, msg: 'لا نقص قائم' };
        var rk = S.short.k;
        if (rk === 'food') S.res.food = clamp(S.res.food + 7, 0, 100);
        else S.res.energy = clamp(S.res.energy + 7, 0, 100);
        S.unrest = clamp(S.unrest + 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.short = null;
        note('تقنين — طوابير لكن بلا كلفة مالية', 'mid');
        return { ok: true, msg: 'تقنين — اضطراب +4 وشعبية -2' };
      }
      case 'outfix': {
        if (!S.outage) return { ok: false, msg: 'لا انقطاعات قائمة' };
        if (S.res.budget < 10) return { ok: false, msg: 'الميزانية لا تكفي (10 مليار)' };
        S.res.budget -= 10;
        var ok2 = S.outage.k;
        if (ok2 === 'power') { S.infra.power = Math.min(5, (S.infra.power || 1) + 1); S.res.energy = clamp(S.res.energy + 6, 0, 100); }
        else { S.infra.water = Math.min(5, (S.infra.water || 1) + 1); S.res.water = clamp((S.res.water || 58) + 8, 0, 100); }
        S.outage = null;
        note('إصلاح عاجل للشبكات', 'good');
        return { ok: true, msg: 'إصلاح عاجل — مستوى الشبكة يرتفع' };
      }
      case 'eduvest': {
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.edu.inv = (S.edu.inv || 0) + 1;
        S.edu.lit = clamp((S.edu.lit || 55) + 1.5, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
        note('استثمار في التعليم والقراءة', 'mid');
        return { ok: true, msg: 'تعليم: القراءة +1.5 — الأثر يظهر بعد سنوات' };
      }
      case 'blocjoin': {
        var bk = null;
        BLOCS.forEach(function (b) { if (b.k === iso) bk = b; });
        if (!bk) return { ok: false, msg: '' };
        if (S.blocs[bk.k]) return { ok: false, msg: 'عضو بالفعل' };
        if (S.res.budget < bk.fee * 3) return { ok: false, msg: 'تحتاج ' + (bk.fee * 3) + ' مليار للانضمام (ثلاثة أشهر رسوم)' };
        S.blocs[bk.k] = 1;
        note('انضمام إلى ' + bk.n, 'good');
        return { ok: true, msg: bk.n + ' — رسوم ' + bk.fee + ' مليار شهرياً' };
      }
      case 'blocleave': {
        var bl = null;
        BLOCS.forEach(function (b) { if (b.k === iso) bl = b; });
        if (!bl || !S.blocs[bl.k]) return { ok: false, msg: 'لست عضواً' };
        delete S.blocs[bl.k];
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) - 1, 0, 100); });
        note('انسحاب من ' + bl.n, 'bad');
        return { ok: true, msg: 'انسحبت من ' + bl.n + ' — العلاقات -1' };
      }
      case 'trialgo': {
        if (!S.trial) return { ok: false, msg: 'لا ملف قضائي مفتوح' };
        var tr0 = S.trial;
        var courts = (S.courts && S.courts.lvl) || 1;
        var ch = 0.26 + courts * 0.09 + (tr0.ev || 1) * 0.08 - (S.ownRec || 0) * 0.06;
        ch = clamp(ch, 0.1, 0.9);
        var conv = Math.random() < ch;
        if (conv) {
          S.res.popularity = clamp(S.res.popularity + 5, 0, 100);
          S.unrest = clamp(S.unrest - 3, 0, 100);
          S.res.budget += 4;
          if (S.cab && S.cab[tr0.key]) { S.cab[tr0.key].loy = clamp((S.cab[tr0.key].loy || 60) - 10, 0, 100); S.cab[tr0.key].nm = pick(MINNAMES); }
          note('إدانة ' + tr0.nm + ' في ' + tr0.ch, 'good');
        } else {
          S.res.popularity = clamp(S.res.popularity - 4, 0, 100);
          S.unrest = clamp(S.unrest + 2, 0, 100);
          note('براءة ' + tr0.nm + ' — الجدل يتصاعد', 'bad');
        }
        S.trial = null;
        return { ok: true, msg: (conv ? 'إدانة' : 'براءة') + ' — فرصة الإدانة كانت ' + Math.round(ch * 100) + '%' };
      }
      case 'trialshelve': {
        if (!S.trial) return { ok: false, msg: 'لا ملف قضائي مفتوح' };
        var tn = S.trial.nm;
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.ownRec = (S.ownRec || 0) + 1;
        S.trial = null;
        note('حفظ ملف ' + tn + ' — سجل الحكومة يتسخ', 'bad');
        return { ok: true, msg: 'حُفظ الملف — شعبية -2 وسجل أسوأ (يضعف المحاكمات القادمة)' };
      }
      case 'amnesty': {
        if ((S.amnestyCool || 0) > 0) return { ok: false, msg: 'لا عفو جديد قبل ' + S.amnestyCool + ' شهر' };
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        S.unrest = clamp(S.unrest - 6, 0, 100);
        S.res.security = clamp((S.res.security || 55) - 5, 0, 100);
        S.amnestyCool = 12;
        note('عفو عام — الشارع يهدأ والأجهزة تتذمر', 'mid');
        return { ok: true, msg: 'عفو عام: شعبية +4 واضطراب -6 وأمن -5' };
      }
      case 'incde': {
        if (!S.inc) return { ok: false, msg: 'لا حادثة قائمة' };
        var ii = S.inc.iso;
        S.rel[ii] = clamp((S.rel[ii] || 50) + 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.inc = null;
        note('تهدئة حادثة الحدود مع ' + ii, 'good');
        return { ok: true, msg: 'تهدئة — العلاقات +8 وشعبية -2' };
      }
      case 'incpush': {
        if (!S.inc) return { ok: false, msg: 'لا حادثة قائمة' };
        var ij = S.inc.iso;
        S.rel[ij] = clamp((S.rel[ij] || 50) - 10, 0, 100);
        S.res.security = clamp((S.res.security || 55) + 4, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.inc.step = (S.inc.step || 1) + 1;
        if (S.inc.step > 3) {
          S.unrest = clamp(S.unrest + 8, 0, 100);
          S.res.budget -= 6;
          if (!S.d.war) S.d.war = {};
          if (Math.random() < 0.45) { S.d.war[ij] = 1; note('تصاعد إلى مواجهة مسلحة مع ' + ij, 'bad'); }
          else note('اشتباك حدودي محدود مع ' + ij, 'bad');
          S.inc = null;
          return { ok: true, msg: 'تصاعد إلى اشتباك — اضطراب +8 وكلفة 6 مليار' };
        }
        note('تصعيد حادثة الحدود مع ' + ij + ' (مرحلة ' + S.inc.step + ')', 'bad');
        return { ok: true, msg: 'تصعيد إلى المرحلة ' + S.inc.step + ' من ٣' };
      }
      case 'calljoin': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        var cj = S.call;
        if (!S.d.war) S.d.war = {};
        S.d.war[cj.target] = 1;
        S.rel[cj.iso] = clamp((S.rel[cj.iso] || 50) + 15, 0, 100);
        S.unrest = clamp(S.unrest + 5, 0, 100);
        S.call = null;
        note('استجبت لنداء الحلف مع ' + cj.iso, 'mid');
        return { ok: true, msg: 'دخلت الحرب مع الحلف — علاقات +15 واضطراب +5' };
      }
      case 'callsend': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        if (S.res.budget < 6) return { ok: false, msg: 'الميزانية لا تكفي (6 مليار)' };
        var cs = S.call;
        S.res.budget -= 6;
        S.rel[cs.iso] = clamp((S.rel[cs.iso] || 50) + 6, 0, 100);
        S.call = null;
        note('أرسلت دعماً مادياً للحليف ' + cs.iso, 'mid');
        return { ok: true, msg: 'دعم مادي فقط — 6 مليار وعلاقات +6' };
      }
      case 'callrefuse': {
        if (!S.call) return { ok: false, msg: 'لا نداء قائم' };
        var cr = S.call;
        S.rel[cr.iso] = clamp((S.rel[cr.iso] || 50) - 20, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        if (S.d.ally && S.d.ally[cr.iso] && Math.random() < 0.4) delete S.d.ally[cr.iso];
        S.call = null;
        note('رفضت نداء الحليف ' + cr.iso, 'bad');
        return { ok: true, msg: 'رفضت النداء — علاقات -20 وخطر فقدان الحلف' };
      }
      case 'sancmode': {
        var modes = ['comply', 'relief', 'detour'];
        if (modes.indexOf(iso) < 0) return { ok: false, msg: '' };
        S.sanc.mode = iso;
        S.sanc.risk = 0;
        var mmsg = iso === 'comply' ? 'امتثال كامل — العقوبات تخف تدريجياً'
          : iso === 'relief' ? 'طلب إعفاء إنساني — تخفيف جزئي'
          : 'التفاف تجاري عبر وسطاء — تخفيف أسرع مع خطر كشف';
        note('سياسة العقوبات: ' + mmsg, 'mid');
        return { ok: true, msg: mmsg };
      }
      case 'bmcrack': {
        var gain = Math.round(6 + (S.black || 0) * 0.12);
        S.res.budget += gain;
        S.black = clamp((S.black || 0) - 18, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        S.bm.back = 3;
        note('حملة على السوق السوداء — ' + gain + ' مليار', 'mid');
        return { ok: true, msg: 'ضبطت ' + gain + ' مليار — شعبية -3 وكلفة لاحقة ٣ أشهر' };
      }
      case 'refhost': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        if (S.res.budget < 8) return { ok: false, msg: 'الميزانية لا تكفي (8 مليار)' };
        S.res.budget -= 8;
        S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
        S.unrest = clamp(S.unrest + 1, 0, 100);
        Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) + 3, 0, 100); });
        S.refg.n = Math.round(S.refg.n * 0.55);
        note('استقبال ودمج النازحين', 'good');
        return { ok: true, msg: 'استقبلت ودمجت — الكلفة 8 مليار، العلاقات +3' };
      }
      case 'refcamp': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        S.res.budget -= 4;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.refg.n = Math.round(S.refg.n * 0.8);
        note('مخيمات مؤقتة للنازحين', 'mid');
        return { ok: true, msg: 'مخيمات مؤقتة — 4 مليار، اضطراب +3' };
      }
      case 'refclose': {
        if (!S.refg) return { ok: false, msg: 'لا نزوح قائم' };
        S.refg.from && (S.rel[S.refg.from] = clamp((S.rel[S.refg.from] || 50) - 6, 0, 100));
        S.unrest = clamp(S.unrest - 2, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 1, 0, 100);
        S.refg.n = Math.round(S.refg.n * 0.35);
        note('إغلاق الحدود أمام النازحين', 'bad');
        return { ok: true, msg: 'أُغلقت الحدود — العلاقات -6' };
      }
      case 'futbuy': {
        var fk = iso;
        if (!S.cyc || !S.cyc[fk]) return { ok: false, msg: '' };
        var margin = 2;
        if (S.res.budget < margin) return { ok: false, msg: 'الميزانية لا تكفي (' + margin + ' مليار للعقد)' };
        S.res.budget -= margin;
        S.fut.push({ k: fk, entry: S.prices[fk] || 100, left: 3 });
        note('عقد سلعي: ' + fk + ' عند ' + Math.round(S.prices[fk] || 100), 'mid');
        return { ok: true, msg: 'عقد على ' + fk + ' بسعر ' + Math.round(S.prices[fk] || 100) + ' — يسدد بعد ٣ أشهر' };
      }
      case 'futclose': {
        var ck = iso, n = 0, gain = 0;
        S.fut = (S.fut || []).filter(function (f) {
          if (f.k !== ck) return true;
          n++;
          gain += Math.round((((S.prices[ck] || 100) - f.entry) / 100) * 12 * 10) / 10;
          return false;
        });
        if (!n) return { ok: false, msg: 'لا عقود على هذه السلعة' };
        S.res.budget += gain;
        note('إغلاق عقود ' + ck + ': ' + (gain >= 0 ? '+' : '') + gain + ' مليار', gain >= 0 ? 'good' : 'bad');
        return { ok: true, msg: (gain >= 0 ? 'ربح ' : 'خسارة ') + Math.abs(gain) + ' مليار على ' + n + ' عقد' };
      }
      case 'visitstart': {
        var vi = iso;
        if (D.C[vi] === undefined) return { ok: false, msg: '' };
        if (vi === S.me) return { ok: false, msg: 'لا زيارة داخلية' };
        var last = (S.visits && S.visits[vi] != null) ? S.visits[vi] : -99;
        if (S.turn - last < 12) return { ok: false, msg: 'آخر زيارة كانت قبل ' + (S.turn - last) + ' شهر' };
        if (S.res.budget < 3) return { ok: false, msg: 'الميزانية لا تكفي (3 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 3;
        S.visit = { iso: vi };
        note('زيارة دولة إلى ' + (S.rel[vi] != null ? '' : '') + vi, 'mid');
        return { ok: true, msg: 'زيارة إلى ' + vi + ' — صورة مشتركة وأجندة' };
      }
      case 'visitsign': {
        if (!S.visit) return { ok: false, msg: 'لا زيارة قائمة' };
        var vj = S.visit.iso;
        var rel0 = S.rel[vj] || 50;
        S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        S.rel[vj] = clamp(rel0 + 3, 0, 100);
        var out = '';
        if (iso === 'trade') {
          var gain = Math.round((6 + rel0 * 0.06) * 10) / 10;
          S.res.budget += gain;
          out = 'اتفاق تجاري — +' + gain + ' مليار';
        } else if (iso === 'pact') {
          if (!S.d.pact) S.d.pact = {};
          S.d.pact[vj] = 1;
          S.rel[vj] = clamp(S.rel[vj] + 10, 0, 100);
          out = 'مذكرة تفاهم أمني — العلاقات +13';
        } else if (iso === 'culture') {
          S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
          out = 'اتفاق ثقافي — شعبية +3';
        } else {
          return { ok: false, msg: '' };
        }
        S.visits[vj] = S.turn;
        S.visit = null;
        note('زيارة دولة: ' + out, 'good');
        return { ok: true, msg: out };
      }
      case 'pcstart': {
        if (S.pc) return { ok: false, msg: 'المؤتمر قائم بالفعل' };
        if (!spend(1)) return noOrders();
        var idx = [];
        while (idx.length < 3) {
          var r = ri(0, PRESSQ.length - 1);
          if (idx.indexOf(r) < 0) idx.push(r);
        }
        S.pc = { qs: idx, at: 0, log: [] };
        note('مؤتمر صحفي — ثلاثة أسئلة', 'mid');
        return { ok: true, msg: 'بدأ المؤتمر: ٣ أسئلة' };
      }
      case 'pcans': {
        if (!S.pc) return { ok: false, msg: 'لا مؤتمر قائم' };
        var qq = PRESSQ[S.pc.qs[S.pc.at]];
        var oi = parseInt(iso, 10);
        var op = qq && qq.opts[oi];
        if (!op) return { ok: false, msg: '' };
        if (op.cost && S.res.budget < op.cost) return { ok: false, msg: 'الميزانية لا تكفي (' + op.cost + ' مليار)' };
        if (op.cost) S.res.budget -= op.cost;
        var f = op.fx || {};
        ['youth', 'army', 'biz', 'clergy'].forEach(function (g) {
          if (f[g]) S.fac[g] = clamp((S.fac[g] || 50) + f[g], 0, 100);
        });
        if (f.pop) S.res.popularity = clamp(S.res.popularity + f.pop, 0, 100);
        if (f.unrest) S.unrest = clamp(S.unrest + f.unrest, 0, 100);
        if (f.sec) S.res.security = clamp((S.res.security || 55) + f.sec, 0, 100);
        S.pc.at++;
        S.pc.log.push(op.t);
        if (S.pc.at >= 3) {
          S.pc = null;
          note('انتهى المؤتمر الصحفي', 'good');
          return { ok: true, msg: 'انتهى المؤتمر — ثلاثة أجوبة' };
        }
        return { ok: true, msg: 'السؤال ' + S.pc.at + ' من ٣' };
      }
      case 'refq': {
        if ((S.ref.cool || 0) > 0) return { ok: false, msg: 'لا استفتاء قبل ' + S.ref.cool + ' شهر' };
        var po = policyOf(iso);
        if (!po) return { ok: false, msg: '' };
        S.ref.q = po.k;
        return { ok: true, msg: 'السياسة المطروحة: ' + po.n };
      }
      case 'refcamp': {
        var lv = parseInt(iso, 10) || 0;
        var cost = lv === 2 ? 12 : lv === 1 ? 6 : 0;
        if (cost > (S.ref.camp || 0) && S.res.budget < cost) return { ok: false, msg: 'الميزانية لا تكفي (' + cost + ' مليار)' };
        if (cost > (S.ref.camp || 0)) S.res.budget -= (cost - (S.ref.camp || 0));
        S.ref.camp = cost;
        return { ok: true, msg: cost ? 'حملة بـ' + cost + ' مليار' : 'بدون حملة' };
      }
      case 'refhold': {
        if (!S.ref.q) return { ok: false, msg: 'اختر سياسة أولاً' };
        if ((S.ref.cool || 0) > 0) return { ok: false, msg: 'لا استفتاء قبل ' + S.ref.cool + ' شهر' };
        var pq = policyOf(S.ref.q);
        var camp = S.ref.camp || 0;
        var chance = 0.34 + S.res.popularity / 220 + camp * 0.012 - S.unrest / 320 + (S.ideo === 'dem' ? 0.05 : 0);
        chance = clamp(chance, 0.08, 0.92);
        var won = Math.random() < chance;
        if (won) {
          S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
          S.unrest = clamp(S.unrest - 6, 0, 100);
          if (pq.k === 'const') S.maxOrders = (S.maxOrders || 3) + 1;
          if (pq.k === 'subsidy') S.sub = (S.sub || 0) + 1;
          if (pq.k === 'peace') {
            Object.keys(S.rel).forEach(function (k) { if (S.rel[k] > 0 && S.rel[k] < 100) S.rel[k] = clamp(S.rel[k] + 8, 0, 100); });
            S.unrest = clamp(S.unrest - 4, 0, 100);
          }
          if (pq.k === 'powers') { S.maxOrders = (S.maxOrders || 3) + 1; S.res.popularity = clamp(S.res.popularity + 2, 0, 100); }
          note('نجح الاستفتاء: ' + pq.n, 'good');
        } else {
          S.res.popularity = clamp(S.res.popularity - 8, 0, 100);
          S.unrest = clamp(S.unrest + 8, 0, 100);
          note('رفض الشارع الاستفتاء: ' + pq.n, 'bad');
        }
        S.ref = { q: null, camp: 0, cool: 6 };
        return { ok: true, msg: (won ? 'نجح' : 'رُفض') + ' — ' + Math.round(chance * 100) + '% كانت فرصة النجاح' };
      }
      case 'pmeet': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var dm = demandOf(S.protest.k);
        if (!dm) return { ok: false, msg: '' };
        if (S.res.budget < dm.c) return { ok: false, msg: 'الميزانية لا تكفي (' + dm.c + ' مليار)' };
        S.res.budget -= dm.c;
        S.unrest = clamp(S.unrest - 10, 0, 100);
        S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
        if (dm.k === 'prices') S.res.food = clamp(S.res.food + 4, 0, 100);
        if (dm.k === 'jobs') S.res.industry = clamp(S.res.industry + 1.5, 0, 100);
        if (dm.k === 'corrupt') S.courts = { lvl: Math.min(5, (S.courts ? S.courts.lvl : 1) + 1) };
        S.protest = null;
        note('استجبت للمطلب: ' + dm.n, 'good');
        return { ok: true, msg: dm.n + ' — ' + dm.d + ' (' + dm.c + ' مليار)' };
      }
      case 'pignore': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var dm2 = demandOf(S.protest.k);
        S.protest.sev = Math.min(3, (S.protest.sev || 1) + 1);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 5, 0, 100);
        note('تجاهلت المطلب: ' + (dm2 ? dm2.n : ''), 'bad');
        return { ok: true, msg: 'الموجة تتصاعد • اضطراب +6 • شعبية -5' };
      }
      case 'pcrack': {
        if (!S.protest) return { ok: false, msg: 'لا موجة قائمة' };
        var sev = S.protest.sev || 1;
        S.unrest = clamp(S.unrest - 14, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 8, 0, 100);
        if (S.coup) S.coup.risk = clamp(S.coup.risk + 4, 0, 100);
        if (sev >= 3 && Math.random() < 0.3) {
          S.unrest = clamp(S.unrest + 18, 0, 100);
          note('فض الاعتصام بالقوة أشعل الشارع', 'bad');
          return { ok: true, msg: 'فضّ عنيف: اضطراب +18 • شعبية -8' };
        }
        S.protest = null;
        note('فض الاعتصام بالقوة', 'bad');
        return { ok: true, msg: 'فضّ الاعتصام • اضطراب -14 • شعبية -8' };
      }
      case 'couppay': {
        if (S.res.budget < 12) return { ok: false, msg: 'الميزانية لا تكفي (12 مليار)' };
        S.res.budget -= 12;
        S.coup.risk = clamp(S.coup.risk - 22, 0, 100);
        ['inf', 'arm', 'air', 'navy'].forEach(function (k) { S.morale[k] = clamp((S.morale[k] || 70) + 6, 0, 100); });
        note('مكافآت للضباط — التوتر هدأ', 'mid');
        return { ok: true, msg: 'خطر الانقلاب -22 • الروح +6' };
      }
      case 'couppurge': {
        S.coup.risk = clamp(S.coup.risk - 28, 0, 100);
        S.unrest = clamp(S.unrest + 6, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 4, 0, 100);
        S.morale.arm = clamp((S.morale.arm || 70) - 8, 0, 100);
        note('تصفية قيادات عسكرية', 'bad');
        return { ok: true, msg: 'خطر الانقلاب -28 • اضطراب +6 • شعبية -4' };
      }
      case 'coupmeet': {
        if (S.res.budget < 4) return { ok: false, msg: 'الميزانية لا تكفي (4 مليار)' };
        S.res.budget -= 4;
        S.coup.risk = clamp(S.coup.risk - 12, 0, 100);
        S.morale.arm = clamp((S.morale.arm || 70) + 3, 0, 100);
        note('اجتماع مع القيادة العسكرية', 'mid');
        return { ok: true, msg: 'خطر الانقلاب -12' };
      }
      case 'ideo': {
        if (S.ideo) return { ok: false, msg: 'المسار السياسي محدد بالفعل' };
        var ido = null;
        IDEOS.forEach(function (x) { if (x.k === iso) ido = x; });
        if (!ido) return { ok: false, msg: '' };
        S.ideo = ido.k; S.ideoRisk = 0; S.ideoT = 0;
        if (ido.k === 'strong') { S.maxOrders = (S.maxOrders || 3) + 1; S.orders = S.maxOrders; }
        if (ido.k === 'relig') S.res.popularity = clamp(S.res.popularity + 2, 0, 100);
        if (ido.k === 'dem') S.unrest = clamp(S.unrest - 4, 0, 100);
        note('النظام السياسي: ' + ido.n, 'good');
        return { ok: true, msg: ido.n + ' — ' + ido.pw };
      }
      case 'infraup': {
        var ik = iso, ip = INFRA[ik];
        if (!ip) return { ok: false, msg: '' };
        var ilv = S.infra[ik] || 1;
        if (ilv >= 5) return { ok: false, msg: 'وصلت أقصى مستوى' };
        var ic = ip.c[ilv - 1];
        if (S.res.budget < ic) return { ok: false, msg: 'الميزانية لا تكفي (' + ic + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= ic;
        S.infra[ik] = ilv + 1;
        if (ik === 'water') S.water = clamp((S.water || 50) + 4, 0, 100);
        if (ik === 'roads') S.res.industry = clamp(S.res.industry + 2, 0, 100);
        if (ik === 'power') S.res.energy = clamp(S.res.energy + 2, 0, 100);
        note(ip.n + ' المستوى ' + (ilv + 1), 'good');
        return { ok: true, msg: ip.n + ' الآن المستوى ' + (ilv + 1) };
      }
      case 'settheme': {
        S.set.theme = (iso === 'day') ? 'day' : 'night';
        return { ok: true, msg: S.set.theme === 'day' ? 'الوضع النهاري' : 'الوضع الليلي' };
      }
      case 'setsize': {
        if (['s', 'm', 'l'].indexOf(iso) < 0) return { ok: false, msg: '' };
        S.set.size = iso;
        return { ok: true, msg: 'حجم النص: ' + ({ s: 'صغير', m: 'متوسط', l: 'كبير' })[iso] };
      }
      case 'setsound': {
        S.set.sound = S.set.sound ? 0 : 1;
        return { ok: true, msg: 'الصوت ' + (S.set.sound ? 'مفعّل' : 'مكتوم') };
      }
      case 'sethaptics': {
        S.set.haptics = S.set.haptics ? 0 : 1;
        return { ok: true, msg: 'الاهتزاز ' + (S.set.haptics ? 'مفعّل' : 'مغلق') };
      }
      case 'setmotion': {
        S.set.motion = S.set.motion ? 0 : 1;
        return { ok: true, msg: 'الحركة ' + (S.set.motion ? 'مفعّلة' : 'مغلقة') };
      }
      case 'setspeed': {
        var sp = parseInt(iso, 10);
        if ([1, 2, 4].indexOf(sp) < 0) return { ok: false, msg: '' };
        S.set.speed = sp;
        return { ok: true, msg: 'سرعة الوقت ' + sp + 'x' };
      }
      case 'autoplay': {
        S.set.auto = S.set.auto ? 0 : 1;
        return { ok: true, msg: S.set.auto ? 'تشغيل تلقائي ' + S.set.speed + 'x' : 'إيقاف التشغيل التلقائي' };
      }
      case 'import': {
        var idx = parseInt(iso, 10);
        var of = S.offers && S.offers[idx];
        if (!of) return { ok: false, msg: 'العرض لم يعد متاحاً' };
        if (S.res.budget < of.p) return { ok: false, msg: 'الميزانية لا تكفي (' + of.p + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= of.p;
        if (of.unit) S.mil[of.unit] = (S.mil[of.unit] || 0) + 1;
        else S.res[of.res] = clamp(S.res[of.res] + of.q, 0, 100);
        S.offers.splice(idx, 1);
        note('استوردت ' + of.q + ' من ' + of.n + ' بـ ' + of.p + ' مليار', 'good');
        return { ok: true, msg: 'استيراد ' + of.n + ': +' + of.q + ' مقابل ' + of.p + ' مليار' };
      }
      case 'crackdown': {
        if (S.res.budget < 7) return { ok: false, msg: 'الميزانية لا تكفي (7 مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= 7;
        S.unrest = clamp(S.unrest - 8, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        note('حملة أمنية: الاضطراب -8 والشعبية -3', 'mid');
        return { ok: true, msg: 'الاضطراب -8 • الشعبية -3' };
      }
      case 'heat': {
        S.heat = !S.heat;
        save();
        return { ok: true, msg: S.heat ? 'خريطة الولاء مفعّلة' : 'خريطة الولاء متوقفة' };
      }
      case 'suppress': {
        var gi = parseInt(iso, 10);
        var gp = S.groups[gi];
        if (!gp) return { ok: false, msg: 'لا يوجد تنظيم مسلح بهذا الاسم' };
        var gcost = 8 + Math.round(gp.s * 0.2);
        if (S.res.budget < gcost) return { ok: false, msg: 'الميزانية لا تكفي (' + gcost + ' مليار)' };
        if (!spend(1)) return noOrders();
        S.res.budget -= gcost;
        var gpw = clamp(strength(S.me) / (strength(S.me) + gp.s * 2.2), 0.25, 0.9);
        if (Math.random() < gpw) {
          S.groups.splice(gi, 1);
          S.unrest = clamp(S.unrest - 4, 0, 100);
          S.fac.army = clamp(S.fac.army + 3, 0, 100);
          note('نجحت عملية أمنية ضد ' + gp.n, 'good');
          return { ok: true, msg: 'تم القضاء على ' + gp.n + ' — الاضطراب -4' };
        }
        S.unrest = clamp(S.unrest + 2, 0, 100);
        S.fac.army = clamp(S.fac.army - 2, 0, 100);
        note('فشلت عملية ضد ' + gp.n, 'bad');
        return { ok: true, msg: 'فشلت العملية — الاضطراب +2' };
      }
      case 'blackmarket': {
        if (S.black >= 2) return { ok: false, msg: 'السوق السوداء في أقصى حجمها' };
        if (!S.sanction) return { ok: false, msg: 'لا توجد عقوبات لتجاوزها' };
        if (!spend(1)) return noOrders();
        S.black++;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.fac.biz = clamp(S.fac.biz + 4, 0, 100);
        note('وسّعت السوق السوداء — دخل أعلى واضطراب أكبر', 'mid');
        return { ok: true, msg: 'السوق السوداء المستوى ' + S.black };
      }
      case 'newgame':
        reset(iso);
        return { ok: true, msg: 'لعبة جديدة' };
    }
    return r;
  }
  function noOrders() { return { ok: false, msg: 'لا توجد نقاط أوامر — أنهِ الشهر أولاً' }; }

  /* ------------------------------ نهاية الشهر ------------------------------ */
  /* ================= 53: الأرض في الحرب ================= */
  var TERRAIN = {};
  (function () {
    var m = ['IR', 'TR', 'AF', 'PK', 'CH', 'AT', 'GE', 'AM', 'NP', 'PE', 'BO', 'EC', 'CO', 'MX', 'ET', 'KE', 'MA', 'DZ', 'IQ', 'SY', 'LB', 'GR', 'IT', 'ES', 'JP', 'KR', 'CN', 'IN', 'MM', 'TH', 'VN', 'CL', 'AR', 'YE', 'OM'];
    m.forEach(function (k) { TERRAIN[k] = 'mountain'; });
    ['SA', 'AE', 'KW', 'QA', 'LY', 'SD', 'MR', 'NE', 'TD', 'EG', 'DZ', 'JO', 'IQ', 'SY', 'OM', 'YE', 'MN', 'AU', 'NA', 'BW'].forEach(function (k) {
      if (!TERRAIN[k]) TERRAIN[k] = 'desert';
    });
  })();
  var TERNAME = { mountain: 'جبال', desert: 'صحراء', plain: 'سهول' };
  function terrainOf(iso) { return TERRAIN[iso] || 'plain'; }
  function terrainMod(iso) {
    var t = terrainOf(iso);
    return t === 'mountain' ? 0.78 : t === 'desert' ? 0.88 : 1.0;
  }

  /* ================= 54: خطوط الإمداد ================= */
  function logisticsTick(g7) {
    if (!S.warM) S.warM = {};
    var wars = Object.keys(S.d.war).filter(function (k) { return S.d.war[k]; });
    if (!wars.length) { S.warM = {}; S.logi = 0; return; }
    var paid = S.logi || 0;
    var cost = 0;
    wars.forEach(function (iso) {
      S.warM[iso] = (S.warM[iso] || 0) + 1;
      cost += 1.2 + S.warM[iso] * 0.45;
    });
    if (paid >= 1) {
      S.res.budget -= cost;
      S.logi = Math.max(0, paid - 1);
      g7.push('إمداد الجيش: -' + cost.toFixed(1) + ' مليار • الروح مستقرة');
    } else {
      ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
        S.morale[k] = clamp(S.morale[k] - (1.4 + wars.length * 0.6), 0, 100);
      });
      S.res.army = Math.max(40, S.res.army - 1.2);
      g7.push('الجيش بلا إمداد: الروح تنزل والقوة تتآكل');
    }
    return cost;
  }

  /* ================= 55: أهداف الحرب وشروط الصلح ================= */
  var WGOALS = { land: 'أرض ومكاسب', regime: 'تغيير النظام', punish: 'تأديب فقط' };
  var WGOALDESC = {
    land: 'مكاسب اقتصادية أكبر، لكن العلاقات تنهار',
    regime: 'شعبية أعلى عند النصر، وخسائر أقل في العلاقات',
    punish: 'شعبية سريعة وعلاقات تتضرر أقل، بلا مكاسب'
  };
  function goalOf(iso) { return (S.goal && S.goal[iso]) || 'land'; }
  function applyWin(iso, nm) {
    var g = goalOf(iso), out = {};
    if (g === 'land') {
      out.gain = Math.round(8 + strength(iso) / 45);
      out.industry = 2;
      out.pop = 6;
      out.rel = -45;
    } else if (g === 'regime') {
      out.gain = Math.round(4 + strength(iso) / 90);
      out.industry = 0;
      out.pop = 11;
      out.rel = -22;
      out.regime = true;
    } else {
      out.gain = Math.round(3 + strength(iso) / 120);
      out.industry = -1;
      out.pop = 9;
      out.rel = -14;
    }
    return out;
  }

  /* ================= 56: الهدنة والوساطة ================= */
  function cfOf(iso) { return (S.cf && S.cf[iso]) || 0; }
  function cfTick() {
    if (!S.cf) return;
    Object.keys(S.cf).forEach(function (k) {
      S.cf[k] = Math.max(0, S.cf[k] - 1);
      if (!S.cf[k]) delete S.cf[k];
    });
  }

  /* ================= 57: قائمة الاستخبارات ================= */
  function spyDef() { return (S.spy && S.spy.def) || 0; }
  function spyOdds(iso) {
    var base = 0.52;
    var ch = clamp(base + ((S.spy && S.spy.level) || 1) * 0.06, 0.15, 0.9);
    var det = clamp(0.30 - ((S.spy && S.spy.level) || 1) * 0.04 - spyDef() * 0.02, 0.05, 0.5);
    return { hit: Math.round(ch * 100), det: Math.round(det * 100) };
  }
  function counterTick(g) {
    if (!S.spy) S.spy = { level: 1 };
    var risk = Math.max(0, 0.16 - spyDef() * 0.035);
    if (Math.random() < risk) {
      S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
      S.res.budget -= 1.5;
      g.push('عملية معادية انكشفت متأخرة: شعبية -2 وميزانية -1.5');
      note('اختراق أمني: تسريب محدود', 'bad');
    }
  }

  /* ================= 58: السلم النووي ================= */
  var NUC = [
    { n: 'مفاعل بحثي' },
    { n: 'تخصيب وقدرة تصنيع' },
    { n: 'ردع نووي' }
  ];
  function nucStep() { return (S.nuke && S.nuke.stage) || 0; }
  function nucTick(g) {
    if (!S.nuc) return;
    var st = nucStep();
    if (st < 3) return;
    S.unrest = clamp((S.unrest || 0) + 0.8, 0, 100);
    if (st >= 3 && Math.random() < 0.5) {
      var k = Object.keys(S.rel);
      for (var i = 0; i < 3; i++) {
        var j = k[Math.floor(Math.random() * k.length)];
        S.rel[j] = clamp(S.rel[j] - 1, -100, 100);
      }
      g.push('قلق دولي من برنامجك النووي: علاقات تتراجع');
    }
  }

  /* ================= 59: عقوبات موجهة بالقطاع ================= */
  var TSEC = { energy: 'طاقة', industry: 'صناعة', food: 'غذاء' };
  function tsancOf(iso) { return (S.d.tsanc && S.d.tsanc[iso]) || null; }
  function tsancPenalty(iso) {
    var t = tsancOf(iso);
    if (!t) return null;
    return t === 'energy' ? { army: -0.12 } : t === 'industry' ? { industry: -14 } : { popularity: -9 };
  }

  /* ================= 59b: درجات العقوبات عليك ================= */
  var SANCN = ['لا عقوبات', 'عقوبات محدودة', 'عقوبات واسعة', 'عقوبات شاملة'];
  function sancTier() {
    var n = S.sanction || 0;
    return n <= 0 ? 0 : (n <= 3 ? 1 : (n <= 7 ? 2 : 3));
  }
  var SANCDRAIN = [0, 0.8, 1.8, 3.2];
  function sancTick(g) {
    var t = sancTier();
    if (!t) return;
    var drain = SANCDRAIN[t];
    S.res.budget -= drain;
    S.ind.infl = clamp(S.ind.infl + [0, 0.15, 0.35, 0.6][t], 0, 60);
    g.push('عقوبات ' + SANCN[t] + ': -' + drain.toFixed(1) + ' مليار وضغط على الأسعار');
    if (S.turn % 6 === 0) S.sanction = Math.max(0, S.sanction - 1);
  }

  /* ================= 60: العملة ================= */
  function curRate() { if (!S.cur) S.cur = { rate: 100 }; return S.cur.rate; }
  function curTick(g) {
    if (!S.cur) S.cur = { rate: 100 };
    var drift = (S.ind.infl - 8) * 0.06 + sancTier() * 0.35;
    S.cur.rate = clamp(S.cur.rate - drift, 40, 160);
    var fx = (curRate() - 100) * 0.02;
    S.res.budget += fx;
    if (Math.abs(drift) > 0.6) {
      g.push('العملة ' + Math.round(curRate()) + ' من ١٠٠ • ' + (drift > 0 ? 'ضغط نزولي' : 'تحسّن'));
    }
  }

  /* ================= 61: السندات ================= */
  function bondTotal() {
    return (S.bonds || []).reduce(function (a, b) { return a + b.amt; }, 0);
  }
  function bondTick(g) {
    if (!S.bonds || !S.bonds.length) return;
    var pay = 0;
    S.bonds.forEach(function (b) { pay += b.coupon; });
    S.res.budget -= pay;
    S.bonds.forEach(function (b) { b.left--; });
    var keep = S.bonds.filter(function (b) { return b.left > 0; });
    var done = S.bonds.length - keep.length;
    S.bonds = keep;
    g.push('قسط سندات: -' + pay.toFixed(1) + ' مليار' + (done ? ' • استحقاق ' + done + ' إصدار' : ''));
  }

  /* ================= 62: صندوق الثروة ================= */
  function fundBal() { return (S.fund && S.fund.bal) || 0; }
  function fundTick(g) {
    if (!S.fund) S.fund = { bal: 0 };
    if (S.fund.bal <= 0) return;
    var oil = (S.prices && S.prices.oil) || 100;
    var rate = 0.0035 * (oil / 100) * (1 + ((S.rating || 50) - 50) / 200);
    var gain = S.fund.bal * rate;
    S.fund.bal += gain;
    g.push('عائد الصندوق: +' + gain.toFixed(2) + ' مليار (الرصيد ' + S.fund.bal.toFixed(1) + ')');
  }

  /* ================= 63: معاهدات تنتهي وتجديد أغلى ================= */
  var TNAME = { trade: 'تجارية', defense: 'دفاعية' };
  function treatyOf(iso) { return (S.treaty && S.treaty[iso]) || null; }
  function treatyCost(iso) {
    var t = treatyOf(iso);
    return Math.round(6 * Math.pow(1.5, t ? t.renews : 0));
  }
  function treatyTick(g) {
    if (!S.treaty) return;
    Object.keys(S.treaty).forEach(function (k) {
      var t = S.treaty[k];
      t.left--;
      if (t.left === 1) {
        g.push('معاهدة ' + TNAME[t.kind] + ' مع ' + nameOf(k) + ' تنتهي الشهر القادم — التجديد ' + treatyCost(k) + ' مليار');
      }
      if (t.left <= 0) {
        delete S.treaty[k];
        S.rel[k] = clamp((S.rel[k] || 0) - 5, -100, 100);
        g.push('انتهت معاهدة مع ' + nameOf(k) + ': العلاقة -5');
        return;
      }
      if (t.kind === 'trade') S.res.budget += 0.6;
      else S.res.popularity = clamp(S.res.popularity + 0.2, 0, 100);
    });
  }

  /* ================= 64: مشاريع كبرى بمراحل وتجاوزات ================= */
  var PROJ = [
    { id: 'port', n: 'ميناء عملاق', c: 18, st: 3, eff: 'industry' },
    { id: 'rail', n: 'شبكة سكك حديد', c: 24, st: 4, eff: 'infra' },
    { id: 'desal', n: 'محطات تحلية', c: 14, st: 3, eff: 'water' }
  ];
  function projDef(id) { return PROJ.filter(function (p) { return p.id === id; })[0]; }
  function projActive() { return S.proj || {}; }
  function projStageCost(id) {
    var p = projDef(id), cur = projActive()[id];
    if (!p || !cur) return 0;
    return Math.round((p.c / p.st) * (1 + (cur.over || 0)));
  }
  function projTick(g) {
    if (!S.proj) return;
    Object.keys(S.proj).forEach(function (k) {
      var cur = S.proj[k];
      if (cur.stage >= projDef(k).st) return;
      if (Math.random() < 0.12) {
        cur.over = (cur.over || 0) + 0.15;
        g.push('تجاوز في ' + projDef(k).n + ': الكلفة ترتفع ١٥٪');
      }
    });
  }

  /* ================= 50: التصنيف الائتماني ================= */
  var RATINGS = [
    { n: 'AAA', min: 88 }, { n: 'AA', min: 78 }, { n: 'A', min: 68 }, { n: 'BBB', min: 56 },
    { n: 'BB', min: 44 }, { n: 'B', min: 30 }, { n: 'CCC', min: 0 }
  ];
  function ratingName(v) {
    for (var i = 0; i < RATINGS.length; i++) if (v >= RATINGS[i].min) return RATINGS[i].n;
    return 'CCC';
  }
  function ratingTick(g6) {
    if (S.rating == null) S.rating = 62;
    var wars = Object.keys(S.d.war).length;
    var load = S.debt / Math.max(20, S.debt + Math.abs(S.res.budget) + 20);
    var d = (S.res.budget > 5 ? 0.9 : S.res.budget > 0 ? 0.2 : -1.4) - load * 7 - wars * 1.6
      - (S.unrest > 60 ? 1.1 : 0) - (S.corrupt > 50 ? 0.6 : 0) + rnd(-0.9, 0.9);
    S.rating = clamp(S.rating + d, 0, 100);
    S.loanRate = Math.round((0.007 + (100 - S.rating) / 100 * 0.032) * 1000) / 1000;
    g6.push('التصنيف ' + ratingName(S.rating) + ' (' + Math.round(S.rating) + ') • فائدة الدين ' +
      (S.loanRate * 100).toFixed(1) + '٪ شهرياً');
    if (S.rating < 33 && !S.bailout && Math.random() < 0.28) {
      S.bailout = { amt: Math.round(Math.max(20, S.debt * 0.35)), pop: 8, unr: 6 };
      note('عرض إنقاذ مالي من صندوق النقد', 'mid');
      g6.push('صندوق النقد يعرض إنقاذاً بشرط تقشف');
    }
  }

  /* ================= 51: السلاسل الصناعية ================= */
  var LINES = [
    { id: 'steel', n: 'مصنع الصلب', need: ['energy'], cost: 22, ind: 3, inc: 1.2, d: 'يحتاج كهرباء' },
    { id: 'textile', n: 'مصنع النسيج', need: ['goods', 'energy'], cost: 16, ind: 2, inc: 0.8, d: 'يحتاج سلعاً وكهرباء' },
    { id: 'food', n: 'مصنع التعبئة', need: ['food'], cost: 14, ind: 1.5, inc: 0.9, d: 'يحتاج غذاءً' },
    { id: 'chips', n: 'مصنع الإلكترونيات', need: ['energy', 'goods'], cost: 30, ind: 4, inc: 1.8, d: 'يحتاج كهرباء وسلعاً' }
  ];
  function lineOK(l) {
    for (var i = 0; i < l.need.length; i++) {
      if (l.need[i] === 'energy' && S.res.energy < 35) return 'كهرباء';
      if (l.need[i] === 'goods' && S.res.industry < 35) return 'سلع';
      if (l.need[i] === 'food' && S.res.food < 35) return 'غذاء';
    }
    return null;
  }
  function linesTick(g6) {
    if (!S.lines) S.lines = [];
    var inc = 0, idle = [];
    S.lines.forEach(function (id) {
      var l = null;
      LINES.forEach(function (x) { if (x.id === id) l = x; });
      if (!l) return;
      var miss = lineOK(l);
      if (miss) { idle.push(l.n + ' (نقص ' + miss + ')'); return; }
      inc += l.inc;
      S.res.industry = clamp(S.res.industry + l.ind * 0.08, 0, 100);
    });
    if (inc) { S.res.budget += inc; g6.push('الخطوط الصناعية: +' + inc.toFixed(1) + ' مليار'); }
    if (idle.length) g6.push('خطوط متوقفة: ' + idle.join(' • '));
    return { inc: inc, idle: idle };
  }

  /* ================= 52: الهجرة ================= */
  function migTick(g6) {
    if (S.skill == null) S.skill = 50;
    var push = (S.ind.unemp > 14 ? 1 : 0) + Object.keys(S.d.war).length * 1.5 + (S.unrest > 55 ? 1 : 0);
    var pull = (S.res.popularity > 58 ? 1 : 0) + (S.res.industry > 55 ? 1 : 0) + (S.res.budget > 60 ? 0.6 : 0);
    var net = pull - push + rnd(-0.4, 0.4);
    var dp = Math.round(net * 0.16 * 10) / 10;
    S.pop = Math.max(1, Math.round((S.pop + dp) * 10) / 10);
    S.skill = clamp(S.skill + (net > 0 ? 0.8 : -0.6) * Math.min(2, Math.abs(net)), 0, 100);
    if (net < -0.9) g6.push('هجرة للخارج: -' + Math.abs(dp) + ' مليون • المهارات تنزل');
    else if (net > 0.9) g6.push('هجرة للداخل: +' + dp + ' مليون • المهارات ترتفع');
    return { net: net, dp: dp };
  }

  /* ================= 47: المنصات الإعلامية ================= */
  var OUTLETS = [
    { id: 'tv', n: 'التلفزيون الرسمي', aud: 'army', reach: 70, line: 'خط وطني حذر' },
    { id: 'net', n: 'منصة الحدث', aud: 'youth', reach: 62, line: 'سريع، غاضب، يحب الفضائح' },
    { id: 'press', n: 'صحيفة الوفد', aud: 'biz', reach: 46, line: 'اقتصادية، لا تعادي من يدفع' },
    { id: 'radio', n: 'إذاعة صوت الشعب', aud: 'clergy', reach: 38, line: 'محافظة، تتابع الأخلاق العامة' }
  ];
  var ANAME = { youth: 'الشباب', army: 'الجيش', biz: 'التجار', clergy: 'رجال الدين' };
  function outlets() {
    if (!S.outlets) {
      S.outlets = OUTLETS.map(function (o) { return { id: o.id, st: 0, reach: o.reach }; });
    }
    return S.outlets;
  }
  function outletDef(id) {
    var d = null;
    OUTLETS.forEach(function (o) { if (o.id === id) d = o; });
    return d;
  }
  function mediaTick(g6) {
    var os = outlets();
    var popD = 0;
    os.forEach(function (o) {
      var d = outletDef(o.id);
      if (!d) return;
      popD += o.reach * o.st / 2400;
      S.fac[d.aud] = clamp(S.fac[d.aud] + o.st / 90, 0, 100);
      o.st = Math.round(clamp(o.st * 0.94, -100, 100));
      o.reach = clamp(o.reach + (o.st > 40 ? 0.5 : o.st < -40 ? -0.5 : 0), 20, 100);
    });
    S.res.popularity = clamp(S.res.popularity + popD, 0, 100);
    if (Math.abs(popD) > 0.4) {
      g6.push('الإعلام: ' + (popD > 0 ? '+' : '') + popD.toFixed(1) + ' شعبية هذا الشهر');
    }
    return popD;
  }

  /* ================= 48: ولاء الوزراء والفضائح ================= */
  var MNAME = { fin: 'وزير المالية', def: 'وزير الدفاع', int: 'وزير الداخلية', frn: 'وزير الخارجية' };
  function cabTick(g7) {
    var out = [];
    if (!S.cab) return out;
    Object.keys(S.cab).forEach(function (k) {
      var m = S.cab[k];
      if (m.loy == null) m.loy = 65;
      var drift = 0.6;
      if (S.res.budget < 5) drift -= 1.6;
      if (S.corrupt > 45) drift -= 0.8;
      if (Object.keys(S.d.war).length) drift -= 0.7;
      if (S.res.popularity > 60) drift += 0.6;
      m.loy = clamp(m.loy + drift + rnd(-1.2, 1.2), 0, 100);
      if (m.scan > 0) m.scan--;
      if (!m.scan && S.corrupt > 35 && Math.random() < (S.corrupt - 30) / 700) {
        m.scan = 4;
        m.loy = clamp(m.loy - 12, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
        out.push('فضيحة في وزارة ' + MNAME[k] + ' — شعبية -2');
        note('فضيحة وزارية: ' + MNAME[k], 'bad');
      }
      if (m.loy < 28 && Math.random() < 0.25) {
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        S.unrest = clamp(S.unrest + 2, 0, 100);
        out.push(MNAME[k] + ' سرّب وثائق — شعبية -3');
        note('تسريب من ' + MNAME[k], 'bad');
      }
      if (m.loy < 12 && Math.random() < 0.3) {
        m.lv = Math.max(1, m.lv - 1);
        m.loy = 55;
        m.tr = (m.tr + 1) % 4;
        out.push(MNAME[k] + ' استقال — خسرت مستوى');
        note('استقالة ' + MNAME[k], 'bad');
      }
    });
    out.forEach(function (x) { g7.push(x); });
    return out;
  }

  /* ================= 49: انتخابات بالحزب والمقاعد ================= */
  var PARTIES = [
    { id: 'rule', n: 'حزب السلطة', c: '#e8c15a' },
    { id: 'ref', n: 'حزب الإصلاح', c: '#4fb3a4' },
    { id: 'lab', n: 'حزب العمل', c: '#c0563f' },
    { id: 'nah', n: 'حزب النهضة', c: '#8f7bd8' }
  ];
  function partyName(id) {
    var n = id;
    PARTIES.forEach(function (p) { if (p.id === id) n = p.n; });
    return n;
  }
  function parties() {
    if (!S.parties) S.parties = PARTIES.map(function (p) { return { id: p.id, sup: p.id === 'rule' ? 38 : 20 }; });
    return S.parties;
  }
  function runElection(g6) {
    parties();
    var pop = S.res.popularity, opp = S.opp.power;
    var raw = {
      rule: Math.max(4, 14 + pop * 0.62 - opp * 0.22),
      ref: Math.max(3, 9 + opp * 0.55),
      lab: Math.max(3, 7 + S.ind.unemp * 0.9 + S.unrest * 0.12),
      nah: Math.max(3, 7 + S.fac.clergy * 0.16)
    };
    var tot = 0;
    Object.keys(raw).forEach(function (k) { tot += raw[k]; });
    var seats = {}, sum = 0;
    Object.keys(raw).forEach(function (k) { seats[k] = Math.round(raw[k] / tot * 100); sum += seats[k]; });
    var lead = Object.keys(seats).sort(function (a, b) { return seats[b] - seats[a]; })[0];
    seats[lead] += 100 - sum;
    S.parties.forEach(function (p) { p.sup = seats[p.id] || 0; });
    S.elec.seats = seats;
    S.elec.at = S.turn + 48;
    S.elec.last = { y: S.y };
    var mine = seats.rule;
    S.elec.coal = null;
    S.elec.offer = null;
    if (mine >= 51) {
      S.elec.majority = true;
      S.elec.won = (S.elec.won || 0) + 1;
      S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
      S.unrest = clamp(S.unrest - 6, 0, 100);
      note('أغلبية مطلقة — تفويض جديد', 'good');
      g6.push('انتخابات: ' + mine + ' مقعداً — أغلبية');
    } else {
      S.elec.majority = false;
      var partner = Object.keys(seats).filter(function (k) { return k !== 'rule'; })
        .sort(function (a, b) { return seats[b] - seats[a]; })[0];
      var need = 51 - mine;
      var cost = Math.round(4 + seats[partner] * 0.35);
      var price = Math.round(clamp(10 + opp * 0.25 + seats[partner] * 0.3, 8, 45));
      S.elec.offer = { id: partner, need: need, cost: cost, pop: price };
      g6.push('انتخابات: ' + mine + ' مقعداً — تحتاج ائتلافاً (' + need + ' مقعداً)');
      note('لا أغلبية — ائتلاف مطلوب', 'mid');
    }
    var regs = [];
    try {
      regList().forEach(function (r) {
        var w = { rule: raw.rule * (0.6 + r.ap / 100), ref: raw.ref * (1.4 - r.ap / 100),
          lab: raw.lab * (0.8 + r.un / 80), nah: raw.nah * (0.9 + (100 - r.un) / 200) };
        var tt = 0;
        Object.keys(w).forEach(function (k4) { tt += w[k4]; });
        var top = Object.keys(w).sort(function (x4, y4) { return w[y4] - w[x4]; })[0];
        regs.push({ k: r.k, n: r.n, top: top, pct: Math.round(w[top] / tt * 100) });
      });
    } catch (eRN) {}
    S.elec.night = { regions: regs, seats: seats, mine: mine, majority: !!S.elec.majority, won: S.elec.won || 0, shown: false, y: S.y };
  }

  /* ================= 45: تصويت الكتل ================= */
  var ORG_MEMBERS = {
    arab: ['SA', 'AE', 'KW', 'QA', 'JO', 'IQ', 'SY', 'DZ', 'LY', 'SD', 'MA', 'TN', 'OM', 'LB'],
    au: ['DZ', 'LY', 'SD', 'ET', 'NG', 'ZA', 'KE', 'TN', 'MA', 'GH', 'CM', 'UG'],
    brics: ['CN', 'RU', 'IN', 'BR', 'ZA']
  };
  var BIG = ['SA', 'AE', 'DZ', 'LY', 'SD', 'ET', 'NG', 'ZA', 'CN', 'RU', 'IN', 'BR', 'IQ'];
  function orgMembers(orgId) {
    return (ORG_MEMBERS[orgId] || []).filter(function (i) { return i !== S.me; });
  }
  function leanOf(iso) {
    var r = rel(iso);
    return r > 55 ? 2 : r > 35 ? 1 : r > -5 ? 0 : -2;
  }
  function openVote(orgId) {
    S.vote = {
      org: orgId, turn: S.turn, result: null,
      res: (Object.keys(S.d.war).length || S.sanction) ? 'condemn' : 'support',
      members: orgMembers(orgId).map(function (iso) {
        return { iso: iso, w: BIG.indexOf(iso) >= 0 ? 2 : 1, lean: leanOf(iso), courted: 0 };
      })
    };
    return S.vote;
  }
  function voteTally() {
    if (!S.vote) return null;
    var yes = 0, no = 0, ab = 0, tot = 0;
    S.vote.members.forEach(function (m) {
      tot += m.w;
      if (m.lean > 0) yes += m.w; else if (m.lean < 0) no += m.w; else ab += m.w;
    });
    return { yes: yes, no: no, ab: ab, tot: tot, pass: yes > no };
  }

  /* ================= 46: التنظيمات المسلحة ================= */
  var GNAMES = ['حركة الفجر الصاعد', 'جبهة الدلتا المسلحة', 'كتائب الصعيد', 'جماعة أنصار الحدود',
    'ميليشيا الواحات', 'تنظيم الساحل الغربي', 'حركة شباب الغضب', 'جيش التحرير المحلي'];
  var GLEADS = ['أبو أنس', 'سيف الدين', 'حمزة القاضي', 'مروان الأسمر', 'ياسين الشرقاوي',
    'عبد الله الحاج', 'سالم التونسي', 'كريم الفيومي'];
  var GDEM = [
    { id: 'pay', n: 'دفعة مالية شهرية', cost: 12 },
    { id: 'release', n: 'إطلاق سراح معتقلين', cost: 6 },
    { id: 'power', n: 'مقاعد في الحكومة', cost: 0 },
    { id: 'land', n: 'حكم ذاتي في مناطقهم', cost: 0 }
  ];
  function spawnGroup(why) {
    var used = S.groups.map(function (g) { return g.n; });
    var pool = GNAMES.filter(function (n) { return used.indexOf(n) < 0; });
    if (!pool.length) pool = GNAMES;
    var nm = pick(pool), ld = pick(GLEADS), dm = pick(GDEM);
    var g = { n: nm, lead: ld, s: ri(20, 42), dem: dm.id, demn: dm.n, mood: 35, since: S.turn,
      why: why || 'السخط', acted: 0 };
    S.groups.push(g);
    return g;
  }
  function groupTick() {
    var out = [];
    if (!S.groups) S.groups = [];
    S.groups.forEach(function (g) {
      if (g.lead == null) {
        g.lead = pick(GLEADS); g.dem = pick(GDEM).id;
        GDEM.forEach(function (d) { if (d.id === g.dem) g.demn = d.n; });
        g.mood = 35; g.since = S.turn; g.acted = 0;
      }
      if (!g.mood) g.mood = 35;
      g.s = clamp(g.s + (S.unrest > 55 ? 2.2 : 0.6) + (g.mood < 30 ? 1.4 : -0.4) + rnd(-1, 1), 0, 100);
      if (g.mood >= 65) g.s = clamp(g.s - 1.2, 0, 100);
      g.mood = clamp(g.mood - 0.8, 0, 100);
      if (g.s > 62 && S.turn - (g.acted || 0) > 4) {
        g.acted = S.turn;
        var dmg = Math.round(g.s * 0.08 * 10) / 10;
        S.res.budget -= dmg;
        S.unrest = clamp(S.unrest + 2.5, 0, 100);
        out.push(g.n + ' نفّذت عملية: خسائر ' + dmg + ' مليار وسخط +2.5');
        note(g.n + ' تشنّ عملية', 'bad');
      }
    });
    return out;
  }

  /* ================= 42: رؤساء المنافسين ================= */
  var LEADERS = {
    SA: 'خالد بن سلمان', TR: 'مراد يلدز', IR: 'علي رضا فتحي', US: 'روبرت هارتمان', RU: 'فيكتور سوكولوف',
    CN: 'لي جيان', DE: 'أنيا شتراوس', FR: 'إيميل بيكار', GB: 'ريتشارد هيل', IL: 'دافيد باروخ',
    DZ: 'يوسف بن علي', LY: 'عمر الفيتوري', SD: 'الطيب حسن', AE: 'منصور الفلاسي', KW: 'فهد الصباح',
    QA: 'جاسم آل ثاني', JO: 'سمير الحداد', IQ: 'حيدر الربيعي', SY: 'فادي نصار', MA: 'ليلى بن كيران',
    TN: 'أمين الطرابلسي', IN: 'راجيف نائير', PK: 'شاهين بلوش', ET: 'آبي تكله', NG: 'تشينيدو أوكيكه',
    ZA: 'ثاندو ماسيكو', BR: 'لوسيو فاريلا', JP: 'كيتو هاسيغاوا', IT: 'ماركو ريتشي', GR: 'نيكوس باباس',
    ES: 'كارمن روخاس', NL: 'يفا دي فريس', CH: 'لوكا بومان'
  };
  var TEMPER = [
    { id: 'hawk', n: 'صقر', d: 'يرد بقوة على أي إشارة ضعف' },
    { id: 'dove', n: 'حمامة', d: 'يفضّل التفاوض على المواجهة' },
    { id: 'trader', n: 'تاجر', d: 'يبيع موقفه للثمن المناسب' },
    { id: 'volatile', n: 'متقلب', d: 'قراراته لا تُتوقع' }
  ];
  var MAJORS = ['SA', 'TR', 'IR', 'US', 'RU', 'CN', 'DE', 'FR', 'GB', 'IL', 'DZ', 'LY', 'SD', 'AE',
    'KW', 'QA', 'JO', 'IQ', 'SY', 'MA', 'TN', 'IN', 'PK', 'ET', 'NG', 'ZA', 'BR', 'JP', 'IT', 'GR', 'ES'];
  function lh(iso) { var h = 0; for (var i = 0; i < iso.length; i++) h = (h * 31 + iso.charCodeAt(i)) % 9973; return h; }
  function leaderOf(iso) {
    if (!S.ld) S.ld = {};
    if (!S.ld[iso]) {
      var h = lh(iso);
      S.ld[iso] = { n: LEADERS[iso] || ('رئيس ' + nameOf(iso)), t: h % 4, mood: 0,
        mem: { war: 0, aid: 0, emb: 0, snub: 0 }, last: S.turn, act: '', actAt: -9 };
    }
    return S.ld[iso];
  }
  function leaderTick() {
    var out = [];
    MAJORS.forEach(function (iso) {
      if (iso === S.me) return;
      var L = leaderOf(iso);
      if (S.d.war[iso]) L.mem.war = 3;
      if (S.d.aid[iso]) L.mem.aid = 2;
      if (S.d.embargo[iso]) L.mem.emb = 2;
      Object.keys(L.mem).forEach(function (k) { if (L.mem[k] > 0 && Math.random() < 0.2) L.mem[k]--; });
      if ((S.turn - L.last) < (3 + (lh(iso) % 4))) return;
      L.last = S.turn;
      var r = rel(iso), T = TEMPER[L.t], roll = Math.random(), act;
      if (L.mem.war > 0 && r < 15) act = 'threat';
      else if (T.id === 'hawk') act = r < 25 ? 'threat' : (roll < 0.45 ? 'demand' : 'warm');
      else if (T.id === 'dove') act = r > 60 ? 'warm' : (roll < 0.6 ? 'warm' : 'demand');
      else if (T.id === 'trader') act = (S.res.budget > 40 && roll < 0.5) ? 'demand' : 'warm';
      else act = roll < 0.34 ? 'threat' : (roll < 0.67 ? 'warm' : 'snub');
      var nm = nameOf(iso), line, tone = 'mid', d = 0;
      if (act === 'warm') {
        d = ri(5, 9); if (L.mem.aid) d += 3;
        line = L.n + ' يمدّ يده: مبعوث يريد تهدئة مع ' + nm + ' (+' + d + ')';
        tone = 'good';
      } else if (act === 'demand') {
        d = -1;
        line = L.n + ' يطلب دعماً مالياً معلناً من ' + nm + ' مقابل تهدئة مؤقتة';
      } else if (act === 'threat') {
        d = -ri(5, 10); if (L.mem.emb) d -= 3;
        line = L.n + ' يهدّد علناً بسبب موقفك من ' + nm + ' (' + d + ')';
        tone = 'bad';
      } else {
        d = -ri(3, 6);
        line = L.n + ' يرفض استقبال سفيرك في ' + nm + ' (' + d + ')';
        tone = 'bad';
      }
      S.rel[iso] = clamp(rel(iso) + d, -100, 100);
      L.mood = clamp((L.mood || 0) + d * 2, -100, 100);
      L.act = line; L.actAt = S.turn;
      out.push({ iso: iso, name: L.n, act: act, line: line, tone: tone });
    });
    return out;
  }

  /* ================= 44: عقود التجارة ================= */
  function ctrTick() {
    var out = [], broke = [];
    if (!S.ctr) S.ctr = [];
    S.ctr.forEach(function (c) {
      var g = null;
      D.GOODS.forEach(function (x) { if (x.id === c.g) g = x; });
      if (!g) { c.left = 0; return; }
      if (S.res[g.res] >= 8) {
        S.res[g.res] = clamp(S.res[g.res] - 3, 0, 100);
        var pay = Math.round(c.q * c.p * 0.1 * 10) / 10;
        S.res.budget += pay;
        c.left--;
        S.rel[c.iso] = clamp(rel(c.iso) + 1, -100, 100);
        out.push({ t: 'عقد ' + g.name + ' مع ' + nameOf(c.iso), v: '+' + pay.toFixed(1) + ' مليار', tone: 'up',
          r: 'متبقي ' + c.left + ' شهر' });
      } else {
        S.res.budget -= c.pen;
        S.rel[c.iso] = clamp(rel(c.iso) - 7, -100, 100);
        broke.push('تعثّر عقد ' + g.name + ' مع ' + nameOf(c.iso) + ': غرامة ' + c.pen + ' مليار وثقة مفقودة');
        note('تعثّر عقد تجاري مع ' + nameOf(c.iso), 'bad');
        c.left = 0;
      }
    });
    S.ctr = S.ctr.filter(function (c) { return c.left > 0; });
    S.ctrOffers = [];
    var cands = Object.keys(S.rel).filter(function (i) { return rel(i) >= 0 && !S.d.war[i]; });
    for (var k = 0; k < 2 && cands.length; k++) {
      var iso = pick(cands), g2 = pick(D.GOODS);
      S.ctrOffers.push({ iso: iso, g: g2.id, gn: g2.name, q: ri(6, 14),
        p: Math.round(rnd(1.2, 2.6) * 10) / 10, months: ri(4, 9), pen: ri(3, 9) });
    }
    return { delivered: out, broke: broke };
  }

  function endMonth() {
    var lines = [];
    var m = S.min;
    var minSum = 0;
    Object.keys(m).forEach(function (k) { minSum += m[k]; });

    var taxMul = [0.6, 1.0, 1.55][S.taxRate || 1];
    var income = 4.0 + S.res.industry * 0.055 + m.trade * 0.9 + m.taxes * 1.3 * taxMul - m.laws * 0.6;
    var expense = S.res.army * 0.0055 + 1.6 + (minSum - 8) * 0.25;
    var emb = Object.keys(S.d.embargo).length;
    var wars = Object.keys(S.d.war).length;
    income -= emb * 1.6;
    expense += wars * 2.2;
    var sh = S.shares || { def: 25, edu: 25, hea: 25, inf: 25 };
    income += (sh.inf - 25) * 0.035;
    if (S.corrupt == null) S.corrupt = 22;
    if (S.black == null) S.black = 18;
    income -= S.corrupt * 0.035;
    income += (S.arms || 1) * 0.85;
    if (S.civil) income *= 0.7;
    income += S.black * 0.022;
    var interest = S.debt * (S.loanRate || 0.012);
    expense += interest;
    income += S.cab.fin.lv * 0.35 * (S.cab.fin.loy / 100);
    expense -= S.cab.def.lv * 0.12 * (S.cab.def.loy / 100);
    income -= S.unrest * 0.05;
    var net = income - expense;
    var before = S.res.budget;
    var growth = before * (m.bank * 0.005);
    S.res.budget = before + growth + net;
    var econAfter = S.res.budget;

    var fD = (1.4 + m.production * 0.8) - (1.5 + S.pop / 120) - wars * 0.5;
    var eD = (1.2 + m.infra * 0.6) - (1.4 + S.res.industry * 0.012);
    var iD = 0.5 + m.edu * 0.4 + m.science * 0.3 - (S.res.energy < 35 ? 1.2 : 0);
    var aD = 0.6 + m.science * 0.5 + (net > 0 ? 0.3 : -0.4);

    S.res.popularity = clamp(S.res.popularity, 0, 100);
    S.unrest = clamp(S.unrest, 0, 100);
    var popB = S.res.popularity;
    var pD = (S.res.food - 50) * 0.05 + (S.res.energy - 50) * 0.035 +
      (net > 1 ? 0.5 : (net < 0 ? -0.9 : 0)) + m.laws * 0.7 - m.taxes * 0.7 - wars * 1.2 +
      (S.taxRate === 2 ? -1.3 : (S.taxRate === 0 ? 0.8 : 0)) - S.unrest * 0.02 + rnd(-1.2, 1.2);

    aD += (sh.def - 25) * 0.025;
    iD += (sh.edu - 25) * 0.025;
    pD += (sh.hea - 25) * 0.035;
    S.res.food = clamp(S.res.food + fD, 0, 100);
    S.res.energy = clamp(S.res.energy + eD, 0, 100);
    S.res.industry = clamp(S.res.industry + iD, 0, 100);
    S.res.army = Math.max(40, S.res.army + aD);
    S.res.popularity = clamp(S.res.popularity + pD, 0, 100);
    var uD = 0.5 + (S.res.food < 40 ? 1.2 : 0) + (S.res.energy < 40 ? 1.0 : 0) + wars * 0.7 +
      (S.taxRate === 2 ? 1.2 : 0) - (S.taxRate === 0 ? 0.8 : 0) - S.cab.int.lv * 0.55 -
      (S.res.popularity > 65 ? 0.5 : 0) - S.cab.int.lv * 0.25 * (S.cab.int.loy / 100) + rnd(-0.6, 0.6);
    if (!S.morale) S.morale = { inf: 70, arm: 70, air: 70, navy: 70 };
    var supOk = (S.supply.fuel + S.supply.ammo) / 2;
    ['inf', 'arm', 'air', 'navy'].forEach(function (k) {
      S.morale[k] = clamp(S.morale[k] + (supOk > 55 ? 1.2 : -2.4) - (S.civil ? 2 : 0), 0, 100);
    });
    if (!S.civil && S.res.popularity < 20 && S.unrest > 65 && Math.random() < 0.4) {
      S.civil = true;
      S.res.army = Math.max(40, S.res.army * 0.65);
      S.unrest = 92;
      S.res.popularity = clamp(S.res.popularity - 8, 0, 100);
      note('حرب أهلية: الجيش انقسم والسخط بلغ 92', 'bad');
      lines.push('حرب أهلية — الجيش -35%، السخط 92');
    }
    if (S.civil) S.unrest = clamp(S.unrest + 1.4, 0, 100);
    S.corrupt = clamp(S.corrupt + (S.min.taxes * 0.25) - (S.min.laws * 0.3) - 0.2 + rnd(-0.5, 0.5), 0, 100);
    S.black = clamp(S.black + (S.res.food < 45 ? 0.9 : 0.2) + (S.taxRate === 2 ? 0.8 : 0) - 0.15, 0, 100);
    S.unrest = clamp(S.unrest + uD, 0, 100);
    S.res.budget = Math.max(-50, S.res.budget);

    if (net < 0) S.debt += -net * 0.6;
    lines.push({ t: 'الميزانية', v: (net >= 0 ? '+' : '') + net.toFixed(1) + ' مليار', tone: net >= 0 ? 'up' : 'dn',
      r: 'دخل ' + income.toFixed(1) + ' ناقص مصروف ' + expense.toFixed(1) + ' (منه ' + interest.toFixed(1) + ' فوائد دين)' });
    lines.push({ t: 'الغذاء', v: (fD >= 0 ? '+' : '') + fD.toFixed(1), tone: fD >= 0 ? 'up' : 'dn',
      r: 'إنتاج ' + (1.4 + m.production * 0.8).toFixed(1) + ' مقابل استهلاك ' + (1.5 + S.pop / 120).toFixed(1) });
    lines.push({ t: 'الطاقة', v: (eD >= 0 ? '+' : '') + eD.toFixed(1), tone: eD >= 0 ? 'up' : 'dn',
      r: 'إنتاج ' + (1.2 + m.infra * 0.6).toFixed(1) + ' مقابل استهلاك ' + (1.4 + S.res.industry * 0.012).toFixed(1) });
    lines.push({ t: 'الصناعة', v: (iD >= 0 ? '+' : '') + iD.toFixed(1), tone: iD >= 0 ? 'up' : 'dn',
      r: (S.res.energy < 35 ? 'نقص الطاقة أوقف جزءاً من الإنتاج' : 'تعليم وعلوم واستثمار') });
    lines.push({ t: 'الجيش', v: (aD >= 0 ? '+' : '') + aD.toFixed(1) + ' ألف', tone: aD >= 0 ? 'up' : 'dn',
      r: net > 0 ? 'ميزانية الدفاع تكفي للتجنيد' : 'الميزانية لا تكفي للتجنيد' });
    lines.push({ t: 'الشعبية', v: (pD >= 0 ? '+' : '') + pD.toFixed(1), tone: pD >= 0 ? 'up' : 'dn',
      r: 'غذاء ' + Math.round(S.res.food) + ' • طاقة ' + Math.round(S.res.energy) + ' • ضرائب ' + (m.taxes * 0.7).toFixed(1) + '−' });
    if (net < 0) lines.push({ t: 'الدين', v: '+' + (-net * 0.6).toFixed(1) + ' مليار', tone: 'dn', r: 'اقترضت لتغطية العجز' });

    /* تفاعل الدول */
    var reactions = [];
    Object.keys(S.rel).forEach(function (iso) {
      var d = rnd(-2.5, 2.5) + S.cab.frn.lv * 0.25 * (S.cab.frn.loy / 100);
      if (S.d.ally[iso]) d += 1;
      if (S.d.embargo[iso]) d -= 3;
      if (S.d.war[iso]) d -= 5;
      S.rel[iso] = clamp(S.rel[iso] + d, -100, 100);
    });
    var isoList = Object.keys(S.rel);
    if (isoList.length) {
      var hot = isoList[Math.floor(Math.random() * isoList.length)];
      if (rel(hot) < 30) {
        var loss = Math.round(rnd(1, 3) * 10) / 10;
        S.res.budget -= loss;
        reactions.push(nameOf(hot) + ' فرضت رسوماً جمركية عليك: ' + loss + ' مليار');
        note(reactions[0], 'bad');
      } else if (rel(hot) > 65) {
        var gain2 = Math.round(rnd(1.5, 4) * 10) / 10;
        S.res.budget += gain2;
        reactions.push(nameOf(hot) + ' وسّعت التبادل التجاري معك: +' + gain2 + ' مليار');
        note(reactions[0], 'good');
      } else {
        reactions.push(nameOf(hot) + ' رفضت طلبك لتوسيع التعاون العسكري');
        S.rel[hot] = clamp(rel(hot) - 2, -100, 100);
        note(reactions[0], 'mid');
      }
    }


    /* تحالفات ومنظمات ومساعدات وعقوبات */
    Object.keys(S.d.ally).forEach(function (iso) {
      if (S.d.ally[iso] && rel(iso) > 60 && Math.random() < 0.3) {
        var gft = Math.round(rnd(2, 5) * 10) / 10;
        S.res.budget += gft;
        reactions.push(nameOf(iso) + ' أرسلت منحة ' + gft + ' مليار');
        note(nameOf(iso) + ' أرسلت منحة ' + gft + ' مليار', 'good');
      }
    });
    var dues = 0;
    if (S.d.org.arab) dues += 1;
    if (S.d.org.au) dues += 0.8;
    if (S.d.org.brics) dues += 1.5;
    if (dues > 0) {
      S.res.budget -= dues;
      S.res.popularity = clamp(S.res.popularity + 0.6, 0, 100);
    }
    Object.keys(S.d.sanction).forEach(function (iso) {
      if (!S.d.sanction[iso]) return;
      S.res.budget -= 1.2;
      reactions.push('عقوبات ' + nameOf(iso) + ' عليك: -1.2 مليار هذا الشهر');
    });

    var aiDelta = S.res.budget - econAfter;

    /* أسعار السوق */
    D.GOODS.forEach(function (g) {
      S.prices[g.id] = Math.round(clamp(S.prices[g.id] * rnd(0.90, 1.10), 55, 175));
    });

    /* الحدث العشوائي */
    var ev = pick(D.EVENTS);
    if (ev.res) Object.keys(ev.res).forEach(function (k) {
      if (k === 'budget') S.res.budget += ev.res[k];
      else S.res[k] = clamp(S.res[k] + ev.res[k], 0, 100);
    });
    if (ev.pop) S.res.popularity = clamp(S.res.popularity + ev.pop, 0, 100);
    if (ev.rel) {
      var t = isoList[Math.floor(Math.random() * isoList.length)];
      S.rel[t] = clamp(rel(t) + ev.rel, -100, 100);
    }
    note(ev.h, ev.tone);
    var evDelta = S.res.budget - econAfter - aiDelta;
    var totalB = S.res.budget - before;
    lines[0].v = (totalB >= 0 ? '+' : '') + totalB.toFixed(1) + ' مليار';
    lines[0].tone = totalB >= 0 ? 'up' : 'dn';
    lines[0].r = 'دخل ' + income.toFixed(1) + ' − مصروف ' + expense.toFixed(1) + ' (فوائد ' + interest.toFixed(1) + ')' +
      ' • نمو البنك ' + (growth >= 0 ? '+' : '') + growth.toFixed(1) +
      (Math.abs(aiDelta) > 0.05 ? ' • ردود فعل ' + (aiDelta >= 0 ? '+' : '') + aiDelta.toFixed(1) : '') +
      (Math.abs(evDelta) > 0.05 ? ' • الحدث ' + (evDelta >= 0 ? '+' : '') + evDelta.toFixed(1) : '');

    /* batch 3: training queue, supply, sanctions, cabinet, construction, unrest */
    var g3 = [];
    var g3b = 0;
    g3.push('الاضطراب ' + (uD >= 0 ? '+' : '') + uD.toFixed(1) + ' → ' + Math.round(S.unrest));
    if (S.unrest > 70 && Math.random() < 0.35) {
      S.res.budget -= 6; g3b -= 6;
      S.res.popularity = clamp(S.res.popularity - 5, 0, 100);
      g3.push('اضطرابات شعبية: -6 مليار و-5 شعبية');
    }
    if (S.build && S.build.length) {
      for (var bi = S.build.length - 1; bi >= 0; bi--) {
        S.build[bi].left--;
        if (S.build[bi].left <= 0) {
          var prk = S.build[bi].k, bp2 = BUILD[prk];
          if (prk === 'factory') S.res.industry = clamp(S.res.industry + 6, 0, 100);
          if (prk === 'plant') S.res.energy = clamp(S.res.energy + 8, 0, 100);
          if (prk === 'road') { S.res.industry = clamp(S.res.industry + 3, 0, 100); S.res.energy = clamp(S.res.energy + 2, 0, 100); }
          if (prk === 'hospital') S.res.popularity = clamp(S.res.popularity + 5, 0, 100);
          if (prk === 'housing') { S.res.popularity = clamp(S.res.popularity + 4, 0, 100); S.unrest = clamp(S.unrest - 3, 0, 100); }
          if (prk === 'port') { S.res.industry = clamp(S.res.industry + 4, 0, 100); S.res.budget += 1; }
          if (prk === 'airport') { S.res.popularity = clamp(S.res.popularity + 3, 0, 100); S.res.industry = clamp(S.res.industry + 2, 0, 100); }
          if (prk === 'dam') {
            S.res.energy = clamp(S.res.energy + 14, 0, 100);
            S.res.food = clamp(S.res.food + 8, 0, 100);
            S.water = clamp((S.water || 50) + 12, 0, 100);
            S.res.popularity = clamp(S.res.popularity + 3, 0, 100);
          }
          if (prk === 'metro') {
            S.res.industry = clamp(S.res.industry + 6, 0, 100);
            S.res.popularity = clamp(S.res.popularity + 6, 0, 100);
            S.unrest = clamp(S.unrest - 5, 0, 100);
          }
          if (prk === 'city') {
            S.res.industry = clamp(S.res.industry + 9, 0, 100);
            S.res.budget += 3;
            S.res.popularity = clamp(S.res.popularity + 4, 0, 100);
          }
          g3.push('اكتمل ' + bp2.n + ' — ' + bp2.d);
          S.build.splice(bi, 1);
        }
      }
    }
    if (S.train && S.train.length) {
      for (var ti = S.train.length - 1; ti >= 0; ti--) {
        S.train[ti].left--;
        if (S.train[ti].left <= 0) {
          var ut = S.train[ti].t;
          var UN2 = { inf: 'مشاة', arm: 'مدرعات', air: 'طيران', navy: 'بحرية' };
          if (S.train[ti].up) {
            S.upg[ut] = Math.min(3, (S.upg[ut] || 1) + 1);
            g3.push('اكتملت ترقية ' + UN2[ut] + ' إلى المستوى ' + S.upg[ut]);
          } else {
            S.mil[ut] = (S.mil[ut] || 0) + 1;
            g3.push('اكتمل تدريب ' + UN2[ut] + ' — الوحدات الآن ' + S.mil[ut]);
          }
          S.train.splice(ti, 1);
        }
      }
    }
    var units = (S.mil.inf || 0) + (S.mil.arm || 0) * 2 + (S.mil.air || 0) * 2 + (S.mil.navy || 0) * 2;
    S.supply.fuel = clamp(S.supply.fuel - units * 0.5, 0, 100);
    S.supply.ammo = clamp(S.supply.ammo - units * 0.4, 0, 100);
    if (S.supply.fuel < 30 || S.supply.ammo < 30) {
      S.res.army = Math.max(40, S.res.army * 0.97);
      g3.push('نقص الإمداد أضعف الوحدات');
    }
    if (S.sanction) {
      var sc = S.sanction * 0.8;
      S.res.budget -= sc; g3b -= sc;
      g3.push('عقوبات دولية: -' + sc.toFixed(1) + ' مليار');
    }
    S.manpower = clamp(S.manpower + 2, 0, 400);
    Object.keys(S.cab).forEach(function (kk) {
      var mv = (S.unrest > 60 ? -1.6 : 0.4) + rnd(-1, 1);
      S.cab[kk].loy = clamp(S.cab[kk].loy + mv, 20, 98);
    });
    S.manpower = clamp(S.manpower + 2, 0, 400);
    /* batch 4: water, stockpile, factions, armed groups, black market */
    var wD = (1.6 + S.min.infra * 0.5) - (1.5 + S.pop / 140 + S.res.industry * 0.008);
    S.water = clamp(S.water + wD, 0, 100);
    if (S.water < 30) { S.res.industry = clamp(S.res.industry - 2, 0, 100); g3.push('نقص المياه خفّض الصناعة 2'); }
    if (S.res.food > 60) { S.stock.food = clamp(S.stock.food + (S.res.food - 60) * 0.08, 0, 100); }
    else if (S.res.food < 40 && S.stock.food > 0) {
      var tk = Math.min(S.stock.food, 4);
      S.stock.food -= tk;
      S.res.food = clamp(S.res.food + tk * 0.8, 0, 100);
      g3.push('سحبت ' + tk.toFixed(1) + ' من المخزون الغذائي');
    }
    S.stock.food = clamp(S.stock.food * 0.97, 0, 100);
    S.stock.fuel = clamp(S.stock.fuel * 0.97, 0, 100);
    var fx = S.fac;
    fx.youth = clamp(fx.youth + (S.unrest > 50 ? -1.5 : 0.5) + (S.min.edu - 1) * 0.4 + rnd(-1, 1), 0, 100);
    fx.army = clamp(fx.army + (net > 0 ? 0.6 : -1.2) + (S.cab.def.lv - 1) * 0.5 + rnd(-1, 1), 0, 100);
    fx.biz = clamp(fx.biz + (S.taxRate === 2 ? -1.6 : (S.taxRate === 0 ? 0.9 : 0)) + (S.min.trade - 1) * 0.5 + rnd(-1, 1), 0, 100);
    fx.clergy = clamp(fx.clergy + (S.min.laws - 1) * 0.5 + (S.res.popularity > 60 ? 0.4 : -0.3) + rnd(-1, 1), 0, 100);
    if (S.unrest > 60 && S.groups.length < 3 && Math.random() < 0.3) {
      var gn = spawnGroup('السخط');
      g3.push('ظهرت ' + gn.n + ' بقيادة ' + gn.lead + ' — تطالب بـ' + gn.demn);
      note('ظهور ' + gn.n, 'bad');
    }
    if (S.groups.length) {
      var gcost2 = 0;
      S.groups.forEach(function (g) { gcost2 += g.s * 0.02; });
      S.res.budget -= gcost2; g3b -= gcost2;
      S.unrest = clamp(S.unrest + S.groups.length * 0.3, 0, 100);
      g3.push('التنظيمات المسلحة كلفتك ' + gcost2.toFixed(1) + ' مليار');
    }
    if (S.sanction) {
      var bm = S.sanction * 0.3 * (1 + S.black * 0.5);
      S.res.budget += bm;
      g3.push('السوق السوداء عوّضت ' + bm.toFixed(1) + ' مليار');
    }
    var totalB2 = S.res.budget - before;
    lines[0].v = (totalB2 >= 0 ? '+' : '') + totalB2.toFixed(1) + ' مليار';
    lines[0].tone = totalB2 >= 0 ? 'up' : 'dn';
    if (Math.abs(g3b) > 0.05) lines[0].r += ' • جيش وعقوبات ' + (g3b >= 0 ? '+' : '') + g3b.toFixed(1);

    /* ===== batch 6 ===== */
    var g6 = [];
    if (!S.opp) S.opp = { name: pick(OPPNAMES), power: 22, tr: ri(0, 4) };
    if (!S.ach) S.ach = [];
    if (!S.elec) S.elec = { at: S.turn + 48, won: 0, last: null };
    /* أزمة عالمية تحرك الأسعار */
    if (S.crisis && S.crisis.left > 0) {
      S.crisis.left--;
      S.prices[S.crisis.g] = Math.round(clamp(S.prices[S.crisis.g] * (1 + (S.crisis.mul - 1) * 0.35), 40, 260));
      g6.push('أزمة: ' + S.crisis.n + ' — سعر ' + S.crisis.g + ' ' + S.prices[S.crisis.g] + ' (' + S.crisis.left + ' شهر)');
      if (S.crisis.left <= 0) { note('انتهت ' + S.crisis.n, 'good'); S.crisis = null; }
    } else if (Math.random() < 0.12) {
      var crz = pick(CRISES);
      S.crisis = { id: crz.id, n: crz.n, d: crz.d, g: crz.g, mul: crz.mul, left: crz.months };
      S.prices[crz.g] = Math.round(clamp(S.prices[crz.g] * crz.mul, 40, 260));
      note(crz.n + ' — ' + crz.d, 'bad');
      g6.push(crz.n + ': ' + crz.d);
    }
    /* صفات الوزراء تعمل فعلاً */
    Object.keys(S.cab).forEach(function (kk) {
      var tr = S.cab[kk].tr, w = 0.35 + S.cab[kk].lv * 0.15;
      if (tr === 0) { S.res.budget += 0.6 * w; }
      else if (tr === 1) { S.unrest = clamp(S.unrest - 0.9 * w, 0, 100); }
      else if (tr === 2) { S.rel[isoList[0]] = clamp(rel(isoList[0]) + 0.4 * w, -100, 100); }
      else if (tr === 3) { S.res.industry = clamp(S.res.industry + 0.35 * w, 0, 100); }
      else if (tr === 4) { S.res.popularity = clamp(S.res.popularity + 0.4 * w, 0, 100); }
      else { S.unrest = clamp(S.unrest - 0.5 * w, 0, 100); }
    });
    /* المعارضة */
    var od = (S.res.popularity < 45 ? 2.2 : -1.4) + (S.unrest > 55 ? 1.6 : -0.6) +
      (S.res.food < 40 ? 1.2 : 0) + rnd(-0.8, 0.8);
    S.opp.power = clamp(S.opp.power + od, 0, 100);
    S.res.budget -= S.opp.power * 0.012;
    g6.push('المعارضة (' + S.opp.name + ') ' + Math.round(S.opp.power) + '%');
    /* انتخابات كل 48 شهراً — بالحزب والمقاعد (بند 49) */
    if (S.turn >= S.elec.at) {
      try { runElection(g6); } catch (eE) { S.elec.at = S.turn + 48; }
    }
    if (S.elec && S.elec.offer && !S.elec.coal && S.turn - (S.elec.last ? 0 : 0) > 0) {
      var of2 = S.elec.offer;
      if (S.turn >= S.elec.at - 47 + 3) {
        S.elec.offer = null;
        S.elec.won = 0;
        S.res.popularity = clamp(S.res.popularity - 10, 0, 100);
        S.unrest = clamp(S.unrest + 10, 0, 100);
        S.opp.power = clamp(S.opp.power + 8, 0, 100);
        note('فشل تشكيل الحكومة — معارضة أقوى', 'bad');
        g6.push('لم يُشكَّل ائتلاف — خسارة سياسية');
      }
    }
    try { mediaTick(g6); } catch (eM) {}
    try { ratingTick(g6); } catch (eR) {}
    try { linesTick(g6); } catch (eI) {}
    try { migTick(g6); } catch (eMg) {}
    try { logisticsTick(g7); } catch (eLg) {}
    try { cfTick(); } catch (eCf) {}
    try { counterTick(g7); } catch (eCt) {}
    try { nucTick(g7); } catch (eNu) {}
    try { sancTick(g7); } catch (eSa) {}
    try { curTick(g7); } catch (eCu) {}
    try {
      if (S.prints && S.prints.length) {
        var due = S.prints.filter(function (p) { return p.at <= S.turn; });
        if (due.length) {
          S.prints = S.prints.filter(function (p) { return p.at > S.turn; });
          S.ind.infl = clamp(S.ind.infl + 0.9 * due.length, 0, 60);
          S.res.popularity = clamp(S.res.popularity - 3 * due.length, 0, 100);
          g7.push('فاتورة طبع النقود: تضخم أعلى وشعبية -' + (3 * due.length));
        }
      }
    } catch (ePr) {}
    try {
      if (S.d.tsanc) Object.keys(S.d.tsanc).forEach(function (k) {
        S.rel[k] = clamp((S.rel[k] || 0) - 1, -100, 100);
      });
    } catch (eTs) {}
    try { treatyTick(g7); } catch (eTr) {}
    try { projTick(g7); } catch (ePj) {}
    try { bondTick(g7); } catch (eBo) {}
    try { fundTick(g7); } catch (eFu) {}
    try { cabTick(g7); } catch (eB) {}
    /* مظاهرات */
    if (S.unrest > 55 && Math.random() < (S.unrest - 45) / 120) {
      var pl = Math.round(3 + S.opp.power * 0.06);
      S.res.budget -= pl;
      S.res.popularity = clamp(S.res.popularity - 2, 0, 100);
      S.unrest = clamp(S.unrest + 2, 0, 100);
      note('مظاهرات في العاصمة — ' + pl + ' مليار خسائر', 'bad');
      g6.push('مظاهرات: -' + pl + ' مليار');
    }
    if (S.unrest >= 88 && !S.civil && Math.random() < 0.25) {
      S.civil = true;
      note('انفلات أمني — حرب أهلية', 'bad');
      g6.push('حرب أهلية!');
    }
    /* الأوسمة */
    S.calm = (Object.keys(S.d.war).filter(function (k) { return S.d.war[k]; }).length ? 0 : (S.calm || 0) + 1);
    ACHS.forEach(function (a) {
      if (S.ach.indexOf(a.id) >= 0) return;
      if (a.f()) { S.ach.push(a.id); note('وسام: ' + a.n, 'good'); g6.push('وسام جديد: ' + a.n); }
    });

    /* ===== batch 7: مؤشرات، فساد، إعلام، قرارات ===== */
    var g7 = [];
    if (!S.ind) S.ind = { unemp: 12, infl: 9, sec: 55, appr: 50 };
    if (!S.media) S.media = { lvl: 0, spin: 0 };
    if (!S.courts) S.courts = { lvl: 1 };
    if (!S.decs) S.decs = [];
    var inflN = 6 + (S.res.budget < 0 ? 5 : 0) + S.black * 0.07 + (S.taxRate === 2 ? 3 : 0) +
      S.prices.goods * 0.012 + rnd(-1, 1);
    var unempN = 17 - S.res.industry * 0.11 + (S.civil ? 9 : 0) + wars * 0.5 + rnd(-0.8, 0.8);
    var secN = 100 - S.unrest * 0.85 - wars * 6 + S.courts.lvl * 3 + (S.media.lvl > 0 ? 2 : 0);
    S.ind.infl = clamp(S.ind.infl * 0.55 + inflN * 0.45, 0, 60);
    S.ind.unemp = clamp(S.ind.unemp * 0.7 + unempN * 0.3, 1, 45);
    S.ind.sec = clamp(S.ind.sec * 0.6 + secN * 0.4, 0, 100);
    S.ind.appr = clamp(S.res.popularity * 0.7 + S.ind.sec * 0.3 - S.ind.infl * 0.4, 0, 100);
    S.corrupt = clamp((S.corrupt == null ? 22 : S.corrupt) + 0.3 - S.courts.lvl * 0.4 + rnd(-0.4, 0.4), 0, 100);
    if (S.media.spin > 0) {
      S.res.popularity = clamp(S.res.popularity + S.media.spin * 0.2, 0, 100);
      S.media.spin = Math.max(0, S.media.spin - 0.15);
    }
    g7.push('بطالة ' + S.ind.unemp.toFixed(1) + '% • تضخم ' + S.ind.infl.toFixed(1) + '%' +
      ' • أمن ' + Math.round(S.ind.sec) + ' • قبول ' + Math.round(S.ind.appr) + ' • فساد ' + Math.round(S.corrupt) + '%');
    /* قرارات رئاسية جديدة */
    if (S.decs.length < 3) {
      var avail = DECS.filter(function (d) { return S.decs.indexOf(d.id) < 0; });
      while (S.decs.length < 3 && avail.length) {
        var dd = avail.splice(ri(0, avail.length - 1), 1)[0];
        S.decs.push(dd.id);
      }
    }
    if (S.decs.length) g7.push('قرارات تنتظرك: ' + S.decs.length);

    /* ===== batch 8 ===== */
    var g8 = [];
    if (!S.tech) S.tech = { pts: 0, done: [] };
    if (!S.infra) S.infra = { roads: 1, power: 1, water: 1, net: 1 };
    if (!S.goals) S.goals = [];
    var pts = 2 + S.min.science * 1.5 + S.min.edu * 0.8 + S.res.industry * 0.05 +
      (S.tech.done.indexOf('ai') >= 0 ? 1 : 0);
    S.tech.pts = Math.round((S.tech.pts + pts) * 10) / 10;
    if (S.ideo === 'relig') S.tech.pts = Math.round((S.tech.pts - pts * 0.25) * 10) / 10;
    if (S.tech.done.indexOf('agri') >= 0) S.res.food = clamp(S.res.food + 0.3, 0, 100);
    if (S.tech.done.indexOf('solar') >= 0) S.res.energy = clamp(S.res.energy + 0.3, 0, 100);
    if (S.tech.done.indexOf('auto') >= 0) { S.res.industry = clamp(S.res.industry + 0.4, 0, 100); S.res.budget += 0.5; }
    if (S.tech.done.indexOf('pharma') >= 0) S.res.popularity = clamp(S.res.popularity + 0.3, 0, 100);
    if (S.tech.done.indexOf('ai') >= 0) { S.res.budget += 1; S.res.industry = clamp(S.res.industry + 0.3, 0, 100); }
    if (S.bld && S.bld.solarplant) S.res.energy = clamp(S.res.energy + 0.6, 0, 100);
    if (S.bld && S.bld.drugs) S.res.health = clamp(S.res.health + 0.5, 0, 100);
    if (S.bld && S.bld.datacenter) S.res.budget += 0.8;
    /* المسار السياسي */
    if (S.ideo) {
      S.ideoT = (S.ideoT || 0) + 1;
      if (S.ideo === 'dem') {
        S.res.popularity = clamp(S.res.popularity + 0.5, 0, 100);
        S.unrest = clamp(S.unrest - 1, 0, 100);
        if (S.ideoT % 24 === 0) {
          if (S.res.popularity >= 50) {
            S.res.popularity = clamp(S.res.popularity + 5, 0, 100);
            note('فوز في الانتخابات — تفويض جديد', 'good'); g6.push('انتخابات: فوز');
          } else {
            S.res.popularity = clamp(S.res.popularity - 12, 0, 100);
            S.unrest = clamp(S.unrest + 10, 0, 100);
            note('خسارة الانتخابات — حكومة ضعيفة', 'bad'); g6.push('انتخابات: خسارة');
          }
        }
      } else if (S.ideo === 'strong') {
        S.res.popularity = clamp(S.res.popularity - 0.3, 0, 100);
        var imr = avgMorale();
        S.ideoRisk = clamp((S.ideoRisk || 0) + (imr < 55 ? 4 : -2) + (S.unrest > 50 ? 2 : 0), 0, 100);
        if (S.ideoRisk > 70 && Math.random() < 0.5) {
          S.res.budget -= 15;
          S.unrest = clamp(S.unrest + 8, 0, 100);
          ['inf', 'arm', 'air', 'navy'].forEach(function (uk) { S.morale[uk] = clamp((S.morale[uk] || 70) - 10, 0, 100); });
          note('محاولة انقلاب — أُحبطت', 'bad'); g6.push('انقلاب: -15 مليار');
          S.ideoRisk = 30;
        }
      } else if (S.ideo === 'relig') {
        S.res.popularity = clamp(S.res.popularity + 0.6, 0, 100);
        S.unrest = clamp(S.unrest - 1.2, 0, 100);
        S.ideoRisk = clamp((S.ideoRisk || 0) + (S.min.edu > 60 ? 2 : -1), 0, 100);
        if (S.ideoRisk > 70) {
          S.unrest = clamp(S.unrest + 10, 0, 100);
          S.res.popularity = clamp(S.res.popularity - 6, 0, 100);
          note('انقسام اجتماعي حاد', 'bad'); g6.push('انقسام اجتماعي');
          S.ideoRisk = 35;
        }
      }
    }
    /* خطر الانقلاب — item 67 */
    if (!S.coup) S.coup = { risk: 0, warn: 0 };
    var cmr = avgMorale();
    var cdrift = 0;
    if (cmr < 55) cdrift += (55 - cmr) * 0.5;
    if (S.unrest > 45) cdrift += (S.unrest - 45) * 0.25;
    if (S.res.popularity < 35) cdrift += (35 - S.res.popularity) * 0.3;
    if (S.ideo === 'strong') cdrift += 2;
    if (S.d && S.d.war && Object.keys(S.d.war).length) cdrift += 1;
    if (cmr > 70 && S.unrest < 35) cdrift -= 4;
    S.coup.risk = clamp(S.coup.risk + cdrift, 0, 100);
    if (S.coup.risk >= 30 && S.coup.warn < 1) { S.coup.warn = 1; note('مؤشرات انقلاب: ضباط غير راضين', 'bad'); g6.push('تحذير: مؤشرات انقلاب'); }
    if (S.coup.risk >= 55 && S.coup.warn < 2) { S.coup.warn = 2; note('تحذير ثانٍ: تحركات في الوحدات', 'bad'); g6.push('تحذير: تحركات عسكرية'); }
    if (S.coup.risk >= 75 && Math.random() < 0.35) {
      var cwin = S.coup.risk > 88 && cmr < 50;
      if (cwin) {
        S.coup.risk = 100;
        S.coup.done = 1;
        S.unrest = clamp(S.unrest + 20, 0, 100);
        S.res.popularity = clamp(S.res.popularity - 20, 0, 100);
        S.res.budget -= 25;
        note('انقلاب ناجح — الحكومة سقطت', 'bad'); g6.push('انقلاب ناجح!');
      } else {
        S.coup.risk = 35; S.coup.warn = 1;
        S.res.budget -= 18;
        S.unrest = clamp(S.unrest + 12, 0, 100);
        ['inf', 'arm', 'air', 'navy'].forEach(function (k) { S.morale[k] = clamp((S.morale[k] || 70) - 12, 0, 100); });
        note('محاولة انقلاب — أُحبطت', 'bad'); g6.push('انقلاب: -18 مليار');
      }
    }
    if (S.coup.risk < 20 && S.coup.warn) S.coup.warn = 0;
    if (S.ref && S.ref.cool > 0) S.ref.cool--;
    if (S.sub) S.res.budget += 1.5 * S.sub;
    if (S.amnestyCool > 0) S.amnestyCool--;
    /* 88-92: سياحة، فضاء، سيبراني، إرهاب، تسريبات */
    if (S.tour) {
      var stab = (S.res.popularity + (100 - S.unrest)) / 200;
      S.res.budget += (S.tour.lvl || 0) * (0.35 + stab * 0.5);
      S.tour.soft = clamp((S.tour.soft || 10) + ((S.res.popularity > 60 && S.unrest < 35) ? 1 : -0.5), 0, 100);
      if (S.space && S.space.stage >= 3) S.tour.soft = clamp(S.tour.soft + 0.5, 0, 100);
    }
    if (S.cyber) {
      var atk = Math.random() < (0.06 + (5 - (S.cyber.def || 1)) * 0.02);
      if (atk) {
        S.cyber.hit = (S.cyber.hit || 0) + 1;
        S.res.budget -= 4;
        S.unrest = clamp(S.unrest + 3, 0, 100);
        S.res.security = clamp((S.res.security || 55) - 4, 0, 100);
        note('اختراق سيبراني لأنظمة الدولة', 'bad'); g6.push('اختراق سيبراني');
      }
    }
    if (!S.terr && S.res.security < 45 && Math.random() < 0.08) {
      S.terr = { sev: 1 };
      S.unrest = clamp(S.unrest + 5, 0, 100);
      note('حادث أمني — قرار مطلوب', 'bad'); g6.push('حادث أمني');
    }
    if (!S.leak && Math.random() < 0.05) {
      var LK = ['قرار سري عن الصفقات', 'محضر اجتماع مغلق', 'تقرير داخلي عن الأداء', 'مراسلات عن تعيين'];
      S.leak = { n: LK[ri(0, LK.length - 1)] };
      note('تسريب إعلامي: ' + S.leak.n, 'bad'); g6.push('تسريب');
    }
    /* 86-87: وباء وهجرة كفاءات */
    if (!S.epi && Math.random() < 0.05) {
      S.epi = { sev: 1, months: 3, lock: 0 };
      note('تفشٍ وبائي — يحتاج قراراً', 'bad'); g6.push('وباء');
    }
    if (S.epi) {
      var epHit = S.epi.lock ? 0.12 : 0.28;
      S.pop = Math.round((S.pop * (1 - epHit / 100)) * 10) / 10;
      S.res.budget -= S.epi.lock ? 3 : 2;
      S.res.health = clamp((S.res.health || 55) - (S.epi.lock ? 1 : 2), 0, 100);
      if (S.epi.lock) S.res.industry = clamp(S.res.industry - 1.5, 0, 100);
      S.epi.months = (S.epi.months || 3) - 1;
      g6.push('وباء: ' + (S.epi.lock ? 'إغلاق' : 'بلا إغلاق'));
      if (S.epi.months <= 0) { note('انحسر الوباء', 'good'); S.epi = null; }
    }
    var unemp = (S.ind && S.ind.unemp) || 12;
    if (unemp > 16 && S.res.industry < 45) S.drain = Math.min(8, (S.drain || 0) + 1);
    else if (S.drain > 0 && Math.random() < 0.3) S.drain = Math.max(0, S.drain - 1);
    if (S.drain > 0) {
      S.tech.pts = (S.tech.pts || 0) - S.drain * 0.8;
      S.res.industry = clamp(S.res.industry - S.drain * 0.1, 0, 100);
      g6.push('هجرة كفاءات: ' + S.drain);
    }
    /* 83-85: نقص، انقطاعات، تعليم */
    if (!S.short && (S.res.food < 35 || S.res.energy < 35) && Math.random() < 0.6) {
      S.short = { k: S.res.food < 35 ? 'food' : 'fuel', sev: 1 };
      note('نقص حاد: ' + (S.short.k === 'food' ? 'طوابير الخبز' : 'طوابير الوقود'), 'bad');
      g6.push('نقص: ' + (S.short.k === 'food' ? 'غذاء' : 'وقود'));
    }
    if (S.short) {
      S.unrest = clamp(S.unrest + 2, 0, 100);
      S.res.popularity = clamp(S.res.popularity - 1.5, 0, 100);
      g6.push('نقص قائم: ' + (S.short.k === 'food' ? 'غذاء' : 'وقود'));
    }
    var infraP = (S.infra && S.infra.power) || 1, infraW = (S.infra && S.infra.water) || 1;
    if (!S.outage && ((S.res.energy < 30 && infraP < 3) || ((S.res.water || 58) < 35 && infraW < 3))) {
      var okk = (S.res.energy < 30 && infraP < 3) ? 'power' : 'water';
      S.outage = { k: okk, months: 0 };
      note('انقطاعات: ' + (okk === 'power' ? 'كهرباء' : 'مياه'), 'bad');
      g6.push('انقطاع: ' + (okk === 'power' ? 'كهرباء' : 'مياه'));
    }
    if (S.outage) {
      S.outage.months = (S.outage.months || 0) + 1;
      S.unrest = clamp(S.unrest + 2, 0, 100);
      S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
      g6.push('انقطاعات مستمرة (' + S.outage.months + ' شهر)');
      if (S.outage.months >= 4 && Math.random() < 0.4) {
        S.res.popularity = clamp(S.res.popularity - 3, 0, 100);
        note('غضب شعبي من الانقطاعات', 'bad');
      }
    }
    if (S.edu) {
      S.tech.pts = (S.tech.pts || 0) + (S.edu.lit || 55) * 0.03;
      S.res.industry = clamp(S.res.industry + (S.edu.lit || 55) * 0.004, 0, 100);
    }
    if (S.blocs) {
      BLOCS.forEach(function (b) {
        if (!S.blocs[b.k]) return;
        S.res.budget -= b.fee;
        if (b.p === 'trade') {
          var avgRel = 0, nk = 0;
          Object.keys(S.rel).forEach(function (k) { avgRel += S.rel[k] || 50; nk++; });
          S.res.budget += 0.8 + (avgRel / Math.max(1, nk)) * 0.02;
        }
        if (b.p === 'tech') S.tech.pts = (S.tech.pts || 0) + 6;
        if (b.p === 'def') {
          S.res.security = clamp((S.res.security || 55) + 4, 0, 100);
          if (Object.keys(S.d.war || {}).length) S.unrest = clamp(S.unrest - 1, 0, 100);
        }
      });
    }
    if (!S.trial && Math.random() < 0.09) {
      var CHR = ['اختلاس في عقود', 'تضارب مصالح', 'رشوة في ترسية', 'إهدار مال عام'];
      var ck = ['fin', 'def', 'int', 'frn'][ri(0, 3)];
      var cm = (S.cab && S.cab[ck]) ? S.cab[ck] : null;
      S.trial = { key: ck, nm: (cm && cm.nm) || pick(MINNAMES), ch: CHR[ri(0, 3)], ev: ri(1, 3) };
      note('ملف فساد مفتوح ضد ' + S.trial.nm, 'bad'); g6.push('ملف فساد: ' + S.trial.nm);
    }
    /* 76-79: أحداث الحدود، نداء الحلف، سياسة العقوبات، السوق السوداء */
    if (!S.inc && Math.random() < 0.1) {
      var cands = Object.keys(S.rel).filter(function (k) { return (S.rel[k] || 0) < 45 && k !== S.me; });
      if (cands.length) {
        var ci = cands[ri(0, cands.length - 1)];
        S.inc = { iso: ci, step: 1 };
        note('حادثة حدودية مع ' + ci, 'bad'); g6.push('حادثة حدود: ' + ci);
      }
    }
    if (!S.call && S.d && S.d.ally && Math.random() < 0.08) {
      var aks = Object.keys(S.d.ally).filter(function (k) { return S.d.ally[k]; });
      if (aks.length) {
        var ak = aks[ri(0, aks.length - 1)];
        var others = Object.keys(S.rel).filter(function (k) { return k !== ak && k !== S.me; });
        S.call = { iso: ak, target: others[ri(0, others.length - 1)] };
        note('الحليف ' + ak + ' يطلب الدعم', 'mid'); g6.push('نداء حلف: ' + ak);
      }
    }
    if (S.sanc && S.sanc.mode) {
      if (S.sanc.mode === 'comply') S.sanction = Math.max(0, (S.sanction || 0) - 1);
      if (S.sanc.mode === 'relief') { S.sanction = Math.max(0, (S.sanction || 0) - 0.5); S.res.popularity = clamp(S.res.popularity + 0.2, 0, 100); }
      if (S.sanc.mode === 'detour') {
        S.sanction = Math.max(0, (S.sanction || 0) - 1);
        S.res.budget += 1.5;
        S.sanc.risk = clamp((S.sanc.risk || 0) + 12, 0, 100);
        if (S.sanc.risk >= 60) {
          S.sanction = (S.sanction || 0) + 2;
          S.sanc.risk = 0;
          S.sanc.mode = null;
          Object.keys(S.rel).forEach(function (k) { S.rel[k] = clamp((S.rel[k] || 50) - 4, 0, 100); });
          note('كُشف الالتفاف التجاري — عقوبات أشد', 'bad'); g6.push('كشف التفاف: عقوبات +2');
        }
      }
    }
    if (S.bm && S.bm.back > 0) {
      S.bm.back--;
      S.res.popularity = clamp(S.res.popularity - 1, 0, 100);
      S.black = clamp((S.black || 0) + 4, 0, 100);
      g6.push('كلفة الحملة الأمنية');
    }
    /* نزوح من حرب مجاورة — item 75 */
    if (!S.refg) {
      var warKs = Object.keys(S.d.war || {}).filter(function (k) { return S.d.war[k]; });
      if (warKs.length && Math.random() < 0.3) {
        var wf = warKs[ri(0, warKs.length - 1)];
        S.refg = { from: wf, n: ri(80, 380) };
        note('نزوح من الحرب في ' + wf + ': ' + S.refg.n + ' ألف', 'bad');
        g6.push('نزوح: ' + S.refg.n + ' ألف');
      }
    } else {
      S.res.budget -= Math.round((S.refg.n / 400) * 10) / 10;
      S.unrest = clamp(S.unrest + 0.4, 0, 100);
      g6.push('نزوح قائم: ' + S.refg.n + ' ألف');
      if (S.refg.n < 40) { note('انتهت أزمة النزوح', 'good'); S.refg = null; }
    }
    /* دورات السلع — item 74 */
    ['oil', 'wheat', 'goods'].forEach(function (ck2) {
      var cy = S.cyc[ck2] || { ph: 0, amp: 15 };
      cy.ph = (cy.ph || 0) + 0.42;
      S.cyc[ck2] = cy;
      var base = 100 + Math.sin(cy.ph) * (cy.amp || 15);
      var noise = (Math.random() - 0.5) * 6;
      var drift = ((S.prices[ck2] || 100) - base) * 0.35;
      S.prices[ck2] = Math.max(45, Math.round((base + noise - drift) * 10) / 10);
      if (!S.phist[ck2]) S.phist[ck2] = [];
      S.phist[ck2].push(S.prices[ck2]);
      if (S.phist[ck2].length > 24) S.phist[ck2].shift();
    });
    if (S.fut && S.fut.length) {
      S.fut.forEach(function (f) { f.left--; });
      var still = [];
      S.fut.forEach(function (f) {
        if (f.left <= 0) {
          var g2 = Math.round((((S.prices[f.k] || 100) - f.entry) / 100) * 12 * 10) / 10;
          S.res.budget += g2;
          note('تسوية عقد ' + f.k + ': ' + (g2 >= 0 ? '+' : '') + g2 + ' مليار', g2 >= 0 ? 'good' : 'bad');
          g6.push('عقود: ' + (g2 >= 0 ? '+' : '') + g2 + ' مليار');
        } else still.push(f);
      });
      S.fut = still;
    }
    /* تقويم العالم — item 73 */
    var wev = worldEventsFor(S.y, S.m);
    wev.forEach(function (e) {
      var f = e.fx || {};
      if (f.oil) S.prices.oil = Math.max(40, Math.round((S.prices.oil || 100) + f.oil));
      if (f.wheat) S.prices.wheat = Math.max(40, Math.round((S.prices.wheat || 100) + f.wheat));
      if (f.goods) S.prices.goods = Math.max(40, Math.round((S.prices.goods || 100) + f.goods));
      if (f.budget) S.res.budget += f.budget;
      if (f.pop) S.res.popularity = clamp(S.res.popularity + f.pop, 0, 100);
      if (f.unrest) S.unrest = clamp(S.unrest + f.unrest, 0, 100);
      if (f.food) S.res.food = clamp(S.res.food + f.food, 0, 100);
      if (f.energy) S.res.energy = clamp(S.res.energy + f.energy, 0, 100);
      if (f.sec) S.res.security = clamp((S.res.security || 55) + f.sec, 0, 100);
      if (f.tech) S.tech.pts = (S.tech.pts || 0) + f.tech;
      if (f.rel) Object.keys(S.rel).forEach(function (k3) { S.rel[k3] = clamp((S.rel[k3] || 50) + f.rel, 0, 100); });
      note('حدث عالمي: ' + e.n + ' — ' + e.d, f.budget < 0 || f.unrest > 0 ? 'bad' : 'mid');
      g6.push('عالمي: ' + e.n);
    });
    /* موجات الاحتجاج — item 68 */
    if (!S.protest && S.unrest > 40 && Math.random() < (S.unrest - 32) / 100) {
      var dm3 = DEMANDS[ri(0, DEMANDS.length - 1)];
      S.protest = { k: dm3.k, sev: 1, left: 3 };
      note('موجة احتجاجات: ' + dm3.n, 'bad'); g6.push('احتجاجات: ' + dm3.n);
    } else if (S.protest) {
      S.protest.left = (S.protest.left || 3) - 1;
      S.protest.sev = Math.min(3, (S.protest.sev || 1) + (S.unrest > 55 ? 1 : 0));
      S.unrest = clamp(S.unrest + S.protest.sev, 0, 100);
      S.res.popularity = clamp(S.res.popularity - S.protest.sev, 0, 100);
      var dm4 = demandOf(S.protest.k);
      g6.push('احتجاجات: ' + (dm4 ? dm4.n : '') + ' (شدّة ' + S.protest.sev + ')');
      if (S.protest.left <= 0) { note('الموجة خفت من نفسها', 'mid'); S.protest = null; }
    }
    try { regTick(g6); } catch (eRG) {}
    S.res.industry = clamp(S.res.industry + (S.infra.roads - 1) * 0.25, 0, 100);
    S.res.energy = clamp(S.res.energy + (S.infra.power - 1) * 0.3, 0, 100);
    S.res.budget += (S.infra.net - 1) * 0.2;
    var d8 = S.res.budget / 10 + S.res.industry + S.res.army / 25 + S.tech.done.length * 8 +
      (S.infra.roads + S.infra.power + S.infra.water + S.infra.net) * 3;
    var eraN = 0;
    ERAS.forEach(function (e, i) { if (d8 >= e.d) eraN = i; });
    if (eraN > (S.era || 0)) {
      S.era = eraN;
      note('عصر جديد: ' + ERAS[eraN].n, 'good');
      g8.push('ترقية العصر: ' + ERAS[eraN].n);
    }
    var myScore = S.res.budget / 10 + S.res.industry + S.res.army / 25 + S.pop * 2 +
      S.tech.done.length * 6 + (S.era || 0) * 12;
    var rows8 = [];
    var seen8 = {};
    var pool8 = null;
    try {
      pool8 = [].slice.call(document.querySelectorAll('#maplayer path.c')).map(function (p) {
        return p.getAttribute('data-iso');
      }).filter(function (x) { return !!x; });
    } catch (e) { pool8 = null; }
    if (!pool8 || !pool8.length) pool8 = Object.keys(D.C || {});
    pool8.concat(Object.keys(S.rel)).forEach(function (iso) {
      if (iso === S.me || seen8[iso]) return;
      seen8[iso] = 1;
      var st = stats(iso);
      if (!st) return;
      rows8.push({ i: iso, s: (st.budget || 0) / 10 + (st.industry || 0) + (st.army || 0) / 25 + (st.pop || 20) * 2 });
    });
    rows8.sort(function (a, b) { return b.s - a.s; });
    var rk = 1;
    rows8.forEach(function (r) { if (r.s > myScore) rk++; });
    S.rank = rk;
    S.rankN = rows8.length + 1;
    S.rankTop = rows8.slice(0, 7).map(function (r) { return { i: r.i, s: Math.round(r.s) }; });
    g8.push('الترتيب العالمي #' + rk + ' • ' + ERAS[S.era || 0].n + ' • تقنيات ' + S.tech.done.length + '/' + TECHS.length +
      ' • نقاط بحث ' + Math.round(S.tech.pts));
    GOALS.forEach(function (gl) {
      if (S.goals.indexOf(gl.id) >= 0) return;
      if (gl.f()) {
        S.goals.push(gl.id);
        note('هدف محقق: ' + gl.n, 'good');
        g8.push('هدف محقق: ' + gl.n);
      }
    });
    if (S.y >= 2040 && !S.endgame) {
      S.endgame = S.y;
      note('انتهت الحقبة 2027-2040 — تقرير الحكم النهائي', 'good');
      g8.push('نهاية الحقبة: ' + S.goals.length + ' من ' + GOALS.length + ' أهداف');
    }

    var grpActs = [];
    try { grpActs = groupTick(); } catch (eG) {}
    grpActs.forEach(function (x) { g7.push(x); });
    var ldActs = [], ctrRep = { delivered: [], broke: [] };
    try { ldActs = leaderTick(); } catch (eL) {}
    try { ctrRep = ctrTick(); } catch (eC) {}
    ctrRep.delivered.forEach(function (d) { lines.push(d); });
    ctrRep.broke.forEach(function (b) { g7.push(b); });
    ldActs.forEach(function (a) { reactions.push(a.line); });

    var rep = {
      m: S.m, y: S.y, lines: lines, reactions: reactions, g3: g3, g6: g6, g7: g7, g8: g8,
      leaders: ldActs, ctr: ctrRep.delivered,
      era: S.era || 0, rank: S.rank || 0,
      ind: { unemp: S.ind.unemp, infl: S.ind.infl, sec: S.ind.sec, appr: S.ind.appr },
      decs: S.decs.slice(),
      crisis: S.crisis ? { n: S.crisis.n, left: S.crisis.left } : null,
      opp: Math.round(S.opp.power), ach: S.ach.slice(0),
      event: { h: ev.h, d: ev.d, tone: ev.tone },
      budgetBefore: before, budgetAfter: S.res.budget
    };
    S.reports.unshift(rep);
    if (S.reports.length > 24) S.reports.length = 24;
    S.last = rep;

    S.m++; S.turn++;
    if (S.m > 12) { S.m = 1; S.y++; }
    S.orders = S.maxOrders;
    S.offers = [];
    var GDS = [{ k: 'wheat', n: 'قمح', res: 'food', q: 12 },
      { k: 'oil', n: 'نفط', res: 'energy', q: 12 },
      { k: 'goods', n: 'سلع', res: 'industry', q: 8 }];
    var nof = ri(1, 2);
    for (var oi = 0; oi < nof; oi++) {
      if (oi === 0 && Math.random() < 0.4) {
        var WP = [{ u: 'air', n: 'طائرات مقاتلة' }, { u: 'arm', n: 'مدرعات' }, { u: 'navy', n: 'قطعة بحرية' }];
        var wp = WP[ri(0, 2)];
        S.offers.push({ k: 'w', n: wp.n, unit: wp.u, q: 1, p: Math.round(rnd(22, 34) * 10) / 10 });
      } else {
        var gd = GDS[ri(0, 2)];
        S.offers.push({ k: gd.k, n: gd.n, res: gd.res, q: gd.q + ri(-2, 3), p: Math.round(rnd(5, 14) * 10) / 10 });
      }
    }
    S.pop = Math.round((S.pop + S.pop * 0.0009) * 10) / 10;
    if (!S.hist) S.hist = [];
    S.hist.push({ m: rep.m, y: rep.y, b: Math.round(S.res.budget * 10) / 10, p: Math.round(S.pop * 10) / 10, pop: Math.round(S.res.popularity) });
    if (S.hist.length > 36) S.hist.shift();
    save();
    return rep;
  }

  /* ================= 95/96: المناطق ================= */
  var REGIONS = [
    { k: 'cap', n: 'العاصمة', dev: 72 }, { k: 'north', n: 'الشمال', dev: 54 },
    { k: 'south', n: 'الجنوب', dev: 47 }, { k: 'east', n: 'الشرق', dev: 52 },
    { k: 'west', n: 'الغرب', dev: 56 }, { k: 'front', n: 'الأطراف', dev: 37 }
  ];
  function initRegions() {
    S.reg = {};
    REGIONS.forEach(function (r) {
      S.reg[r.k] = {
        ap: clamp(S.res.popularity + (r.dev - 55) * 0.35 + rnd(-5, 5), 0, 100),
        un: clamp(6 + (55 - r.dev) * 0.28 + rnd(-3, 5), 0, 100),
        dev: r.dev, aut: 0
      };
    });
    if (!S.lost) S.lost = [];
  }
  function regName(k) {
    var n = k;
    REGIONS.forEach(function (r) { if (r.k === k) n = r.n; });
    return n;
  }
  function regList() {
    if (!S.reg) initRegions();
    return REGIONS.filter(function (r) { return (S.lost || []).indexOf(r.k) < 0; }).map(function (r) {
      var o = S.reg[r.k];
      return { k: r.k, n: r.n, ap: o.ap, un: o.un, dev: o.dev, aut: o.aut || 0 };
    });
  }
  function regAvg() {
    var l = regList(), t = 0;
    if (!l.length) return S.res.popularity;
    l.forEach(function (x) { t += x.ap; });
    return t / l.length;
  }
  function regTick(g) {
    if (!S.reg) initRegions();
    var nat = S.res.popularity;
    REGIONS.forEach(function (r) {
      if ((S.lost || []).indexOf(r.k) >= 0) return;
      var o = S.reg[r.k];
      var target = nat + (o.dev - 55) * 0.5 - o.un * 0.22 + (o.aut || 0) * 1.5;
      o.ap = clamp(o.ap + (target - o.ap) * 0.3 + rnd(-1.5, 1.5), 0, 100);
      o.dev = clamp(o.dev + (S.res.industry - 50) * 0.03 + ((o.aut || 0) ? 0.2 : 0) + rnd(-0.3, 0.3), 0, 100);
      var uD = (o.ap < 35 ? 1.7 : -0.7) + (S.unrest > 55 ? 0.9 : 0) + (S.res.food < 40 ? 0.6 : 0) - (o.aut || 0) * 0.4;
      o.un = clamp(o.un + uD + rnd(-0.4, 0.4), 0, 100);
      if (o.un > 62 && !S.regEvent && Math.random() < 0.3) {
        S.regEvent = { k: r.k, kind: 'autonomy' };
        note('مطالب حكم ذاتي في ' + r.n, 'bad');
        if (g) g.push('مطالب حكم ذاتي: ' + r.n);
      }
    });
    S.res.popularity = clamp(S.res.popularity + (regAvg() - S.res.popularity) * 0.12, 0, 100);
    var hot = regList().filter(function (x) { return x.un > 78 && x.ap < 32; })[0];
    if (hot && !S.secess && Math.random() < 0.45) {
      S.secess = { k: hot.k, months: 0 };
      note('أزمة انفصال في ' + hot.n, 'bad');
      if (g) g.push('أزمة انفصال: ' + hot.n);
    }
    if (S.secess) {
      S.secess.months = (S.secess.months || 0) + 1;
      S.unrest = clamp(S.unrest + 2, 0, 100);
      if (S.secess.months > 3) {
        var lk = S.secess.k;
        if (!S.lost) S.lost = [];
        S.lost.push(lk);
        S.reg[lk].aut = 0;
        S.secess = null;
        S.res.popularity = clamp(S.res.popularity - 10, 0, 100);
        note('انفصل ' + regName(lk) + ' بعد ثلاث سنوات من الأزمة', 'bad');
        if (g) g.push('انفصال فعلي: ' + regName(lk));
      }
    }
  }
  function minEff(k) {
    var c = S.cab[k];
    if (!c) return 1;
    var bonus = [0.08, -0.05, 0.12, 0.02, -0.08, 0.06][c.tr % 6] || 0;
    return clamp(0.35 + c.lv * 0.14 + (c.loy / 100) * 0.45 + bonus, 0.2, 1.4);
  }
  /* ================= 97: خانات الحفظ ================= */
  function saveSlot(i) {
    try {
      var meta = { y: S.y, m: S.m, iso: S.me, pop: Math.round(S.res.popularity), turn: S.turn,
        at: Date.now(), rank: S.rank || 0, name: nameOf(S.me), budget: Math.round(S.res.budget) };
      localStorage.setItem('dawla.slot' + i, JSON.stringify({ meta: meta, data: S }));
      return meta;
    } catch (e) { return null; }
  }
  function slotInfo(i) {
    try {
      var raw = localStorage.getItem('dawla.slot' + i);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return o && o.meta ? o.meta : null;
    } catch (e) { return null; }
  }
  function loadSlot(i) {
    try {
      var raw = localStorage.getItem('dawla.slot' + i);
      if (!raw) return false;
      var o = JSON.parse(raw);
      if (!o || !o.data || !o.data.res) return false;
      S = o.data;
      if (!S.news) S.news = [];
      save();
      return true;
    } catch (e) { return false; }
  }
  function clearSlot(i) { try { localStorage.removeItem('dawla.slot' + i); } catch (e) {} }
  /* ================= 98: البريد الوارد ================= */
  function inbox() { return (S.news || []).slice(0, 60); }
  function inboxUnread() { return (S.news || []).filter(function (n) { return !n.rd; }).length; }
  function inboxRead() { (S.news || []).forEach(function (n) { n.rd = true; }); }
  /* ================= 100: تقرير الحكم والإرث ================= */
  function gradeOf(v) { return v >= 80 ? 'ممتاز' : v >= 65 ? 'جيد جداً' : v >= 50 ? 'جيد' : v >= 35 ? 'مقبول' : 'ضعيف'; }
  function legacyReport() {
    var rels = Object.keys(S.rel).map(function (k) { return S.rel[k]; });
    var avg = rels.length ? rels.reduce(function (a, b) { return a + b; }, 0) / rels.length : 50;
    var eco = clamp(30 + S.res.industry * 0.45 + S.res.budget * 0.06 - S.debt * 0.02, 0, 100);
    var sec = clamp(S.res.army / 25 + (100 - S.unrest) * 0.45 - (S.civil ? 25 : 0), 0, 100);
    var dip = clamp(avg * 0.7 + Object.keys(S.d.ally).length * 4 + Object.keys(S.blocs || {}).length * 5, 0, 100);
    var soc = clamp(S.res.popularity * 0.55 + (S.edu ? S.edu.lit : 58) * 0.25 + (S.lib || 60) * 0.2, 0, 100);
    var score = Math.round(eco * 0.3 + sec * 0.25 + dip * 0.2 + soc * 0.25);
    var title = score >= 85 ? 'رئيس بنى دولة' : score >= 70 ? 'حكم رشيد' : score >= 55 ? 'عهد متذبذب'
      : score >= 40 ? 'سنوات صعبة' : 'حقبة من الانهيار';
    return {
      eco: Math.round(eco), sec: Math.round(sec), dip: Math.round(dip), soc: Math.round(soc),
      score: score, title: title,
      g: { eco: gradeOf(eco), sec: gradeOf(sec), dip: gradeOf(dip), soc: gradeOf(soc) },
      years: '2027 إلى ' + S.y, country: nameOf(S.me), pop: Math.round(S.res.popularity),
      rank: S.rank || 0, goals: (S.goals || []).length, goalsAll: GOALS.length, ach: (S.ach || []).length
    };
  }

  return {
    newGame: newGame, load: load, save: save, reset: reset, state: state,
    act: act, endMonth: endMonth, nameOf: nameOf, stats: stats, rel: rel,
    strength: strength, flag: flag, clamp: clamp, BUILD: BUILD, MINP: MINP, TRAITS: TRAITS,
    ACHS: ACHS, CRISES: CRISES, OPPTR: OPPTR, DECS: DECS, TECHS: TECHS, ADVU: ADVU, BLDG: BLDG, IDEOS: IDEOS, DEMANDS: DEMANDS, demandOf: demandOf, POLICIES: POLICIES, policyOf: policyOf, PRESSQ: PRESSQ, BLOCS: BLOCS, TRAITS: TRAITS, traitOf: traitOf, WORLD: WORLD, worldEventsFor: worldEventsFor, INFRA: INFRA, ERAS: ERAS, GOALS: GOALS,
    TEMPER: TEMPER, MAJORS: MAJORS, leaderOf: leaderOf, GOODS: D.GOODS,
    ORG_MEMBERS: ORG_MEMBERS, orgMembers: orgMembers, openVote: openVote, voteTally: voteTally, GDEM: GDEM,
    OUTLETS: OUTLETS, outlets: outlets, outletDef: outletDef, ANAME: ANAME, MNAME: MNAME,
    PARTIES: PARTIES, parties: parties, RATINGS: RATINGS, ratingName: ratingName, LINES: LINES,
    TERNAME: TERNAME, terrainOf: terrainOf, TERRAIN: TERRAIN,
    WGOALS: WGOALS, WGOALDESC: WGOALDESC, goalOf: goalOf, cfOf: cfOf,
    NUC: NUC, nucStep: nucStep, spyDef: spyDef, spyOdds: spyOdds,
    SANCN: SANCN, sancTier: sancTier, curRate: curRate, bondTotal: bondTotal, fundBal: fundBal,
    TSEC: TSEC, tsancOf: tsancOf, TNAME: TNAME, treatyOf: treatyOf, treatyCost: treatyCost,
    PROJ: PROJ, projActive: projActive, projStageCost: projStageCost,
    REGIONS: REGIONS, regList: regList, regAvg: regAvg, regName: regName, minEff: minEff,
    saveSlot: saveSlot, slotInfo: slotInfo, loadSlot: loadSlot, clearSlot: clearSlot,
    inbox: inbox, inboxUnread: inboxUnread, inboxRead: inboxRead,
    legacyReport: legacyReport, gradeOf: gradeOf
  };
})();
