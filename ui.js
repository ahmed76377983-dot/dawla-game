/* الواجهة: الشريط، الخريطة، بطاقة الدولة، اللوحات */
window.UI = (function () {
  var D = window.DATA, MD = window.MAPDATA, G = window.G, ico = D.ico;
  var stage, ui, svgEl, cardEl, sheetEl, toastEl, pauseEl;
  var curPanel = null, curCard = null, pendingWar = null, scale = 1, cardPos = null, mapwrap = null;

  var AVATAR = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#6d7c59"/><stop offset="1" stop-color="#26301e"/></linearGradient>' +
    '<linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525e3f"/><stop offset="1" stop-color="#2b3323"/></linearGradient>' +
    '<radialGradient id="hd" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stop-color="#a9835f"/><stop offset="0.55" stop-color="#7d5c41"/><stop offset="1" stop-color="#3d2c1f"/></radialGradient></defs>' +
    '<rect width="100" height="100" fill="url(#bg)"/>' +
    '<path d="M2 100c3-20 21-28 48-28s45 8 48 28z" fill="url(#un)"/>' +
    '<path d="M42 60h16v13H42z" fill="#5c4534"/>' +
    '<ellipse cx="50" cy="43" rx="17.5" ry="20.5" fill="url(#hd)"/>' +
    '<path d="M31.5 40c0-12.5 8-20.5 18.5-20.5S68.5 27.5 68.5 40c-5.5-6.5-11-9-18.5-9s-13 2.5-18.5 9z" fill="#2f3726"/>' +
    '<path d="M29.5 41.5h41l-3-5.5h-35z" fill="#1f2619"/>' +
    '<path d="M33 46c10-3 24-3 34 0v-6H33z" fill="#000" opacity=".22"/>' +
    '<path d="M35 67c4.5-3 9.5-4.5 15-4.5s10.5 1.5 15 4.5" stroke="#93a06f" stroke-width="1.5" fill="none" opacity=".75"/>' +
    '<path d="M50 63v9" stroke="#8d7b4d" stroke-width="1.6"/>' +
    '<circle cx="43" cy="79" r="1.7" fill="#c8a44e"/><circle cx="50" cy="81.5" r="1.7" fill="#c8a44e"/><circle cx="57" cy="79" r="1.7" fill="#c8a44e"/></svg>';

  var BOTTOMS = [
    { id: 'stats', icon: 'pie', style: 'left:6px;bottom:186px;width:96px;height:96px', label: 'الإحصائيات' },
    { id: 'war', icon: 'warn', style: 'left:96px;bottom:176px;width:86px;height:86px', label: 'الحرب' },
    { id: 'menu', icon: 'menu', style: 'left:14px;bottom:26px;width:104px;height:104px', label: 'القائمة' },
    { id: 'trade', icon: 'boot', style: 'left:128px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التجارة' },
    { id: 'reports', icon: 'book', style: 'left:230px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التقارير' },
    { id: 'diplo', icon: 'chat', style: 'left:332px;bottom:42px;width:84px;height:84px', cls: 'sm', label: 'الدبلوماسية' },
    { id: 'pop', icon: 'smile', style: 'left:876px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الشعبية' },
    { id: 'embargo', icon: 'gem', style: 'left:974px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الحظر' },
    { id: 'countries', icon: 'pin', style: 'right:352px;bottom:34px;width:88px;height:88px', cls: 'sm', label: 'الدول' },
    { id: 'pause', icon: 'pause', style: 'right:150px;bottom:196px;width:88px;height:88px', label: 'إيقاف' },
    { id: 'endmonth', icon: 'ff', style: 'right:26px;bottom:196px;width:88px;height:88px', label: 'إنهاء الشهر', pulse: true },
    { id: 'play', icon: 'play', style: 'right:150px;bottom:96px;width:96px;height:96px', label: 'متابعة' },
    { id: 'ministries', icon: 'build', style: 'right:26px;bottom:96px;width:96px;height:96px', label: 'الوزارات' }
  ];

  var STRIP = [
    { icon: 'wheat', label: 'الغذاء', key: 'food' },
    { icon: 'bolt', label: 'الطاقة', key: 'energy' },
    { icon: 'build', label: 'الصناعة', key: 'industry' },
    { icon: 'coin', label: 'الميزانية', key: 'budget' },
    { icon: 'heart', label: 'الشعبية', key: 'popularity' },
    { icon: 'shield', label: 'الجيش', key: 'army' }
  ];

  function grp(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtB(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'T'; return (Math.abs(n) >= 100 ? grp(Math.round(n)) : n.toFixed(1)) + 'B'; }
  function fmtK(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'M'; return grp(Math.round(n)) + 'k'; }
  function num(n) { return grp(Math.round(n)); }
  function monthName(m) { return D.MONTHS[(m - 1) % 12]; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ------------------------------- بناء الشريط ------------------------------- */
  function hashIso(iso) { var h = 0; for (var i = 0; i < iso.length; i++) h = (h * 53 + iso.charCodeAt(i)) % 360; return h; }

  function portrait(iso, size) {
    var hue = hashIso(iso);
    var c1 = 'hsl(' + hue + ',32%,34%)', c2 = 'hsl(' + ((hue + 40) % 360) + ',38%,16%)';
    var skin = ['#a9835f', '#8d6a4a', '#c39b74'][hue % 3];
    var s = size || 44;
    return '<svg class="portrait" width="' + s + '" height="' + s + '" viewBox="0 0 100 100">' +
      '<defs><linearGradient id="pb' + hue + '" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<radialGradient id="ph' + hue + '" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="' + skin + '"/>' +
      '<stop offset="1" stop-color="#3a2a1e"/></radialGradient></defs>' +
      '<rect width="100" height="100" fill="url(#pb' + hue + ')"/>' +
      '<circle cx="50" cy="40" r="21" fill="url(#ph' + hue + ')"/>' +
      '<path d="M18 100 q32 -34 64 0 z" fill="#2b2b2b"/>' +
      '<path d="M44 100 q6 -26 12 0 z" fill="#d4af5a" opacity=".85"/>' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#d4af5a" stroke-width="3" opacity=".75"/></svg>';
  }

  function landmark(iso) {
    var shapes = {
      EG: '<path d="M6 34 L26 8 L46 34 Z M40 34 L56 16 L72 34 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      SA: '<rect x="30" y="6" width="14" height="34" fill="#5b4a2c"/><rect x="26" y="18" width="22" height="6" fill="#5b4a2c"/><rect x="52" y="14" width="10" height="26" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      TR: '<circle cx="40" cy="24" r="12" fill="#5b4a2c"/><rect x="60" y="4" width="7" height="36" fill="#5b4a2c"/><path d="M60 10 L67 4 L67 12 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      AE: '<path d="M40 40 L46 6 L52 40 Z" fill="#5b4a2c"/><rect x="60" y="16" width="12" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      IQ: '<path d="M20 40 q10 -30 22 -14 q10 12 22 -6 l6 20 z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>'
    };
    var d = shapes[iso] || '<rect x="14" y="20" width="14" height="20" fill="#5b4a2c"/><rect x="34" y="12" width="12" height="28" fill="#5b4a2c"/><rect x="52" y="24" width="16" height="16" fill="#5b4a2c"/><rect x="74" y="16" width="10" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>';
    return '<svg class="lmark" viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="34" opacity=".22">' + d + '</svg>';
  }

  function evtIcon(tone) {
    var c = tone === 'bad' ? '#b04a3a' : (tone === 'good' ? '#7a9a5a' : '#c8a24a');
    if (tone === 'bad') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 26 L11 12 L18 26 Z" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="22" cy="9" r="4" fill="none" stroke="' + c + '" stroke-width="2"/><path d="M22 4 v-2 M27 9 h2" stroke="' + c + '" stroke-width="2"/></svg>';
    if (tone === 'good') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 l7 8 l13 -16" fill="none" stroke="' + c + '" stroke-width="3"/></svg>';
    return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M3 18 l8 -6 l6 4 l10 -8" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="11" cy="12" r="2.4" fill="' + c + '"/><circle cx="19" cy="16" r="2.4" fill="' + c + '"/></svg>';
  }

  function achList() {
    var S = G.state();
    var wars = Object.keys(S.d.war).length, allies = Object.keys(S.d.ally).length;
    var list = [
      ['أول شهر', 'أنهيت شهراً كاملاً', S.reports.length >= 1],
      ['سنة حكم', 'عشرة أشهر في السلطة', S.turn >= 10],
      ['جيش كبير', 'الجيش 600 ألف', S.res.army >= 600],
      ['محبوب', 'الشعبية 80%', S.res.popularity >= 80],
      ['بلا دين', 'سدّدت الدين', S.debt <= 0],
      ['ردع نووي', 'أكملت البرنامج النووي', S.nuke.stage >= 3],
      ['حليف', 'تحالف مع دولة', allies >= 1],
      ['جاسوس', 'شبكة تجسس المستوى 3', S.spy.level >= 3],
      ['ثروة', 'الميزانية 150 مليار', S.res.budget >= 150],
      ['استقرار', 'الاضطراب أقل من 10', S.unrest < 10],
      ['حرب', 'خضت حرباً', wars >= 1],
      ['تعمير', 'مشروع قيد الإنشاء', (S.build || []).length >= 1]
    ];
    return list;
  }

  function bootScreen() {
    var tips = ['الشعبية تتحرك بالغذاء والطاقة قبل أي شيء.',
      'نقطة أمر واحدة في الشهر تستاهل أكثر من غيرها.',
      'الإمداد ينقص كل شهر — اشترِ وقوداً قبل الحرب.',
      'شبكة التجسس تكشف أرقام الخصوم.',
      'الاضطراب فوق 70 يولّد تنظيمات مسلحة.'];
    var ov = document.createElement('div');
    ov.id = 'boot';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 40%,#1d3350,#0b1420 70%);color:#ece0c6;font-family:inherit';
    ov.innerHTML = '<div style="font-size:34px;font-weight:900;color:#d4af5a;letter-spacing:2px">دولة</div>' +
      '<div style="width:280px;height:10px;border:2px solid #d4af5a;border-radius:6px;overflow:hidden;background:#0b1420">' +
      '<i id="bootbar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#8a6c22,#d4af5a);transition:width 1s linear"></i></div>' +
      '<div id="boottip" style="font-size:14px;opacity:.85;max-width:340px;text-align:center">' + tips[Math.floor(Math.random() * tips.length)] + '</div>';
    document.body.appendChild(ov);
    setTimeout(fitBoot, 30); setTimeout(fitBoot, 600); setTimeout(fitBoot, 1800);
    setTimeout(function () { var b = document.getElementById('bootbar'); if (b) b.style.width = '100%'; }, 60);
    setTimeout(function () { startScreen(ov); }, 1150);
  }

  function startScreen(ov) {
    var seen = false;
    try { seen = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
    var cur = (G.state() && G.state().me) || 'EG';
    var sel = cur;
    var bm = document.querySelector('.basemap');
    var mapUrl = bm ? getComputedStyle(bm).backgroundImage : 'none';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;display:block;color:#ece0c6;font-family:inherit;' +
      'background:linear-gradient(180deg,rgba(7,14,24,.80) 0%,rgba(9,18,30,.90) 60%,rgba(6,11,19,.97) 100%),' + mapUrl + ' center/cover no-repeat,#08111c';
    var css = '<style>' +
      '#boot .wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px 12px 20px;box-sizing:border-box}' +
      '#boot .ttl{font-size:clamp(40px,min(8vw,9vh),66px);font-weight:900;line-height:1;color:#e2bd62;letter-spacing:3px;text-shadow:0 2px 0 #6d531a,0 6px 26px rgba(212,175,90,.35)}' +
      '#boot .orn{display:flex;align-items:center;gap:10px;width:min(360px,70vw)}' +
      '#boot .orn i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#b8902f,transparent)}' +
      '#boot .orn b{width:9px;height:9px;transform:rotate(45deg);background:#d4af5a;display:block}' +
      '#boot .fl{font-size:clamp(14px,2.2vw,18px);color:#cdbf9f;text-align:center;max-width:520px;line-height:1.7}' +
      '#boot .grid{display:grid;grid-template-columns:repeat(7,auto);gap:12px 12px;justify-content:center;margin-top:6px;padding-top:12px}' +
      '@media (max-width:820px){#boot .grid{grid-template-columns:repeat(5,auto);gap:10px 8px}}@media (max-width:560px){#boot .grid{grid-template-columns:repeat(4,auto)}}' +
      '#boot .sw{filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));transition:transform .18s ease,filter .18s ease}' +
      '#boot .sw.on{transform:translateY(-10px) scale(1.07);filter:drop-shadow(0 0 14px rgba(226,189,98,.55)) drop-shadow(0 10px 12px rgba(0,0,0,.5))}' +
      '#boot .sh{display:block;width:var(--w);height:calc(var(--w)*1.24);padding:0;border:0;cursor:pointer;font-family:inherit;color:inherit;' +
      'clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);background:linear-gradient(180deg,#7b6430,#3d3320 70%,#2a2415)}' +
      '#boot .sw.on .sh{background:linear-gradient(180deg,#f3dc95,#d4af5a 45%,#8a6c22)}' +
      '#boot .sh .in{position:absolute;inset:3px;clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);' +
      'background:linear-gradient(180deg,#1a2c45,#0e1a2c 75%,#0a1320);display:flex;flex-direction:column;align-items:center;padding-top:calc(var(--w)*.13);gap:calc(var(--w)*.07);box-sizing:border-box}' +
      '#boot .sw.on .sh .in{background:linear-gradient(180deg,#2a4166,#15253d 75%,#0e1a2c)}' +
      '#boot .sh{position:relative}' +
      '#boot .sh img{width:calc(var(--w)*.5);height:calc(var(--w)*.5);border-radius:50%;object-fit:cover;border:2px solid #8a6c22;box-shadow:0 2px 6px rgba(0,0,0,.5)}' +
      '#boot .sw.on .sh img{border-color:#f0dca0}' +
      '#boot .sh span{font-size:calc(var(--w)*.15);font-weight:800;color:#a9b4c2;white-space:nowrap}' +
      '#boot .sw.on .sh span{color:#f3dc95}' +
      '#boot .info{min-height:24px;font-size:14px;color:#b9ad8e;text-align:center}' +
      '#boot .info b{color:#e2bd62}' +
      '#boot .go{margin-top:2px;background:linear-gradient(180deg,#f3dc95,#d4af5a 55%,#a07c26);border:2px solid #fff0c0;border-radius:12px;padding:12px 44px;font-weight:900;color:#2b2118;font-family:inherit;font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 18px rgba(212,175,90,.25)}' +
      '#boot{--w:clamp(64px,min(9.6vw,13vh),104px)}' +
      '</style>';
    function infoFor(iso) {
      var c = G.stats ? G.stats(iso) : (D.C[iso] || {});
      var st = (G.state() && G.state().me === iso) ? null : null;
      return '<b>' + G.nameOf(iso) + '</b> · سكان ' + Math.round(c.pop) + ' مليون · جيش ' + Math.round(c.army) + ' ألف · ميزانية ' + Math.round(c.budget) + ' مليار';
    }
    function shield(iso) {
      var on = iso === sel;
      return '<div class="sw' + (on ? ' on' : '') + '" data-sw="' + iso + '"><button class="sh" data-boot="' + iso + '" aria-label="' + G.nameOf(iso) + '">' +
        '<div class="in"><img src="' + G.flag(iso) + '" alt=""><span>' + G.nameOf(iso) + '</span></div></button></div>';
    }
    ov.innerHTML = css + '<div class="wrap">' +
      '<div class="ttl">دولة</div>' +
      '<div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="fl">يناير 2027. الخزينة في يدك، والشعب يراقب كل قرار.<br>اختر الدولة التي ستحكمها.</div>' +
      '<div class="grid">' + D.PLAY.map(shield).join('') + '</div>' +
      '<div class="info" id="bootinfo">' + infoFor(sel) + '</div>' +
      '<button class="go" data-boot="go">ابدأ الحكم</button></div>';
    ov.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-boot]') : null;
      if (!b) return;
      var v = b.getAttribute('data-boot');
      if (v === 'go') {
        if (sel !== cur) {
          G.reset(sel);
          try { sessionStorage.setItem('dawla.skipboot', '1'); } catch (e2) {}
          location.reload();
          return;
        }
        ov.remove();
        if (!seen) setTimeout(function () { showTour(0); }, 300);
        return;
      }
      if (D.PLAY.indexOf(v) < 0) return;
      sel = v;
      var all = ov.querySelectorAll('.sw');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i].getAttribute('data-sw') === v);
      document.getElementById('bootinfo').innerHTML = infoFor(v);
    });
    fitBoot();
    setTimeout(fitBoot, 120);
  }

  function chrome() {
    var h = '';
    h += '<header class="topbar"></header>';
    h += '<div class="ava-wrap"><div class="ava">' + AVATAR + '</div></div>';
    h += '<div class="vip"><b id="v-lvl">المستوى 1</b><div class="lvl"><i id="v-lvlbar" style="width:33%"></i></div></div>';
    h += '<div class="gemdot">' + ico('gem') + '</div>';
    h += '<div class="res">' +
      '<div class="resi">' + ico('coin', 'coin') + '<span id="v-budget">0</span><span class="delta" id="d-budget"></span></div>' +
      '<div class="resi">' + ico('heart', 'heart') + '<span id="v-pop">0</span><span class="delta" id="d-pop"></span></div>' +
      '<div class="resi">' + ico('star', 'star') + '<span id="v-orders">3/3</span></div>' +
      '</div>';
    h += '<div class="topright-btns"><button class="tb" data-panel="stats">' + ico('coin') + '</button>' +
      '<button class="tb blue" id="btn-help">' + ico('info') + '</button></div>';
    h += '<div class="cflag" style="background-image:url(' + G.flag(G.state().me) + ')"></div>';
    h += '<div class="stats">' +
      '<div class="chip">' + ico('people') + '<b id="v-people">0</b><em id="d-people"></em></div>' +
      '<div class="chip">' + ico('shield') + '<b id="v-army">0</b><em id="d-army"></em></div>' +
      '</div>';
    h += '<div class="strip" id="strip"></div>';
    h += '<button class="btn gift" data-panel="aid">' + ico('gift') + '</button>';
    h += '<button class="btn newsbtn" data-panel="news">' + ico('news') + '</button>';
    BOTTOMS.forEach(function (b) {
      h += '<button class="btn ' + (b.cls || '') + (b.pulse ? ' pulse' : '') + '" data-panel="' + b.id + '" ' +
        'style="' + b.style + '">' + ico(b.icon) + '<span class="lbl">' + b.label + '</span></button>';
    });
    h += '<div class="dateplate"><b id="v-date">01.01.2027</b><span id="v-month">الشهر 1</span></div>';
    ui.innerHTML = h;

    var st = '';
    STRIP.forEach(function (s) {
      st += '<span class="pitem" id="strip-' + s.key + '">' + ico(s.icon, 'pi ' + s.icon) +
        '<b>' + s.label + '</b><i id="sv-' + s.key + '">0</i></span>';
    });
    document.getElementById('strip').innerHTML = st;
  }

  /* ------------------------------- تحديث القيم ------------------------------- */
  var PREV = {};
  function numval(t) { return parseFloat(String(t).replace(/[^0-9.-]/g, '')) || 0; }
  function flash(id, txt, el) {
    if (PREV[id] === undefined) { PREV[id] = txt; return; }
    if (PREV[id] === txt) return;
    var up = numval(txt) >= numval(PREV[id]);
    PREV[id] = txt;
    if (!el) return;
    el.classList.remove('flash-up', 'flash-dn');
    void el.offsetWidth;
    el.classList.add(up ? 'flash-up' : 'flash-dn');
    setTimeout(function () { el.classList.remove('flash-up', 'flash-dn'); }, 800);
  }

  function refresh() {
    var S = G.state();
    var eb = document.getElementById('v-budget'), ep = document.getElementById('v-pop');
    eb.textContent = fmtB(S.res.budget); flash('budget', fmtB(S.res.budget), eb);
    ep.textContent = num(S.res.popularity); flash('pop', num(S.res.popularity), ep);
    document.getElementById('v-orders').textContent = S.orders + '/' + S.maxOrders;
    document.getElementById('v-people').textContent = S.pop.toFixed(1) + 'M';
    document.getElementById('v-army').textContent = fmtK(S.res.army);
    document.getElementById('v-date').textContent = '01.' + pad(S.m) + '.' + S.y;
    document.getElementById('v-month').textContent = 'الشهر ' + (S.turn + 1);
    var lvl = 1 + Math.floor(S.turn / 3);
    document.getElementById('v-lvl').textContent = 'المستوى ' + lvl;
    document.getElementById('v-lvlbar').style.width = (25 + (S.turn % 3) * 25) + '%';

    var db = document.getElementById('d-budget'), dp = document.getElementById('d-pop');
    db.textContent = ''; dp.textContent = '';
    if (S.last && S.last.lines) {
      var bl = S.last.lines[0], pl = S.last.lines[5];
      if (bl) { db.textContent = bl.v; db.className = 'delta' + (bl.tone === 'dn' ? ' down' : ''); }
      if (pl) { dp.textContent = pl.v; dp.className = 'delta' + (pl.tone === 'dn' ? ' down' : ''); }
    }
    document.getElementById('d-people').textContent = '+' + Math.round(S.pop * 0.009 * 10) / 10;
    document.getElementById('d-army').textContent = S.last ? (S.last.lines[4] ? S.last.lines[4].v : '') : '';

    STRIP.forEach(function (s) {
      var v = S.res[s.key];
      var el = document.getElementById('sv-' + s.key);
      var txt = s.key === 'budget' ? fmtB(v) : (s.key === 'army' ? fmtK(v) : num(v));
      el.textContent = txt;
      var p = document.getElementById('strip-' + s.key);
      if (s.key === 'budget' || s.key === 'army') { p.classList.remove('low'); return; }
      if (v < 30) p.classList.add('low'); else p.classList.remove('low');
    });
    // الخريطة: تمييز الأعداء والحلفاء
    if (svgEl) {
      var paths = svgEl.querySelectorAll('path.c');
      for (var i = 0; i < paths.length; i++) {
        var iso = paths[i].getAttribute('data-iso');
        paths[i].classList.toggle('hostile', !!S.d.war[iso]);
        paths[i].classList.toggle('sel', curCard === iso);
        if (S.heat) {
          var hv = iso === S.me ? (100 - S.unrest) : (S.rel[iso] == null ? 50 : S.rel[iso]);
          paths[i].style.fill = hv >= 60 ? 'rgba(126,178,98,0.55)' : (hv >= 35 ? 'rgba(226,186,80,0.55)' : 'rgba(190,78,62,0.55)');
        } else if (paths[i].style.fill) {
          paths[i].style.fill = '';
        }
      }
    }
  }


  /* ------------------------------- تحريك وتكبير الخريطة ------------------------------- */
  var mz = { x: 0, y: 0, k: 1 }, ptrs = {}, pinch = null, dragMoved = false;

  function applyMap() {
    if (!mapwrap) return;
    mapwrap.style.transform = 'translate(' + mz.x.toFixed(1) + 'px,' + mz.y.toFixed(1) + 'px) scale(' + mz.k.toFixed(3) + ')';
    if (mapwrap.__k !== mz.k) { mapwrap.__k = mz.k; scaleLabels(mz.k); }
  }


  /* اظهار الاسماء تدريجيا: البلد والجار والكبار اولا، والبقية مع التكبير */
  var dctx = null;
  function declutter(k) {
    if (!svgEl) return;
    var me = G.state().me, i, j;
    var near = (window.NEAR && window.NEAR[me]) || [];
    var rk = window.RANK || {};
    var dk = svgEl.__defK || k;
    var relax = Math.max(0, k / dk - 1);
    var maxRank = Math.min(6, 2 + Math.floor(relax * 6));
    var cx = (960 - mz.x) / mz.k, cy = (540 - mz.y) / mz.k;
    var hw = (960 / mz.k) * 0.22, hh = (540 / mz.k) * 0.22;
    function rankOf(iso) {
      if (iso === me) return -1;
      if (near.indexOf(iso) >= 0) return 0;
      return rk[iso] || 6;
    }
    function allowed(iso, x, y) {
      if (iso === me || near.indexOf(iso) >= 0) return true;
      if ((rk[iso] || 6) <= maxRank) return true;
      return Math.abs(x - cx) < hw && Math.abs(y - cy) < hh;
    }

    /* الأسماء: اسم واحد لكل دولة — الدولة الحالية وجيرانها والقوى الكبرى، والباقي عند التقريب أو التحريك */
    var ts = svgEl.querySelectorAll('text.lh, text.lt');
    var byIso = {}, order = [];
    for (i = 0; i < ts.length; i++) {
      var t = ts[i];
      var iso = t.getAttribute('data-iso') || '';
      var f = t.__f !== undefined ? t.__f : (parseFloat(t.getAttribute('font-size')) || 12);
      var x = parseFloat(t.getAttribute('x')), y = parseFloat(t.getAttribute('y'));
      if (isNaN(x) || isNaN(y)) continue;
      var isLt = /\blt\b/.test(t.getAttribute('class') || '');
      var sc = (isLt ? 1000 : 0) + f;
      var cur = byIso[iso];
      if (!cur) { byIso[iso] = { t: t, f: f, x: x, y: y, sc: sc }; order.push(iso); }
      else if (sc > cur.sc) { cur.t.style.display = 'none'; byIso[iso] = { t: t, f: f, x: x, y: y, sc: sc }; }
      else { t.style.display = 'none'; }
    }
    var list = [];
    for (i = 0; i < order.length; i++) {
      var L0 = byIso[order[i]];
      var fm = L0.f / Math.max(0.4, k);
      list.push({ t: L0.t, iso: order[i], x: L0.x, y: L0.y, p: rankOf(order[i]),
        w: fm * 0.62 * (L0.t.textContent || '').length, h: fm * 1.18 });
    }
    list.sort(function (a, b) { return a.p - b.p; });
    var placed = [];
    for (i = 0; i < list.length; i++) {
      var L = list[i], ok = allowed(L.iso, L.x, L.y);
      for (j = 0; j < placed.length && ok; j++) {
        var P = placed[j];
        if (Math.abs(L.x - P.x) < (L.w + P.w) / 2 + 1.5 &&
            Math.abs(L.y - P.y) < (L.h + P.h) / 2 + 1.2) ok = false;
      }
      L.t.style.display = ok ? '' : 'none';
      if (ok) placed.push(L);
    }

    /* أعلام: علم واحد لكل دولة، ولا يتقارب علمان أكثر من حجم العلم */
    var gs = svgEl.querySelectorAll('g[data-iso]');
    var cl = [];
    for (i = 0; i < gs.length; i++) {
      var g = gs[i], gi = g.getAttribute('data-iso') || '';
      var im = g.querySelector('image');
      if (!im) continue;
      cl.push({ g: g, iso: gi,
        x: (parseFloat(im.getAttribute('x')) || 0) + 12,
        y: (parseFloat(im.getAttribute('y')) || 0) + 12,
        p: rankOf(gi) });
    }
    cl.sort(function (a, b) { return a.p - b.p; });
    var cp = [];
    for (i = 0; i < cl.length; i++) {
      var C = cl[i], ok2 = allowed(C.iso, C.x, C.y);
      for (j = 0; j < cp.length && ok2; j++) {
        var Q = cp[j];
        if (Math.abs(C.x - Q.x) < 25 && Math.abs(C.y - Q.y) < 25) ok2 = false;
      }
      C.g.style.display = ok2 ? '' : 'none';
      if (ok2) cp.push(C);
    }
  }

  /* حجم اسم الدولة ثابت على الشاشة: يُحسب مرة من مساحة الدولة، ولا يتغير مع تكبير الكاميرا */
  function scaleLabels(k) {
    if (!svgEl) return;
    var s = window.innerWidth / 1920;
    var tx = svgEl.querySelectorAll('text.lh, text.lt');
    if (svgEl.__medF === undefined) {
      var arr = [], i;
      for (i = 0; i < tx.length; i++) arr.push(parseFloat(tx[i].getAttribute('font-size')) || 0);
      arr.sort(function (a, b) { return a - b; });
      svgEl.__medF = arr.length ? arr[Math.floor(arr.length / 2)] : 0;
    }
    declutter(k);
    var fac = (svgEl.__medF * s >= 8) ? 1 : (svgEl.__medF * s > 0 ? 12 / (svgEl.__medF * s) : 1);
    fac = Math.max(1, Math.min(3, fac));
    for (var j = 0; j < tx.length; j++) {
      var el = tx[j];
      if (el.__f === undefined) el.__f = parseFloat(el.getAttribute('font-size')) || 0;
      var px = el.__f * s * fac;
      if (fac > 1) px = Math.min(24, px);
      el.setAttribute('font-size', (px / (k * s)).toFixed(2));
    }
  }
  function clampMap() {
    mz.k = Math.min(4.5, Math.max(1, mz.k));
    if (mz.k <= 1.001) { mz.k = 1; mz.x = 0; mz.y = 0; return; }
    mz.x = Math.min(0, Math.max(1920 - 1920 * mz.k, mz.x));
    mz.y = Math.min(0, Math.max(1080 - 1080 * mz.k, mz.y));
  }
  function zoomAt(px, py, nk) {
    nk = Math.min(4.5, Math.max(1, nk));
    mz.x = px - (px - mz.x) * (nk / mz.k);
    mz.y = py - (py - mz.y) * (nk / mz.k);
    mz.k = nk;
    clampMap(); applyMap();
  }
  function bindMap() {
    function pt(e) { var r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; }
    mapwrap.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      dragMoved = false;
      var ks = Object.keys(ptrs);
      if (ks.length === 2) {
        var a = ptrs[ks[0]], b = ptrs[ks[1]];
        var m = pt({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: mz.k, mx: m.x, my: m.y, x: mz.x, y: mz.y };
      }
      try { mapwrap.setPointerCapture(e.pointerId); } catch (err) {}
    });
    mapwrap.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      var prev = ptrs[e.pointerId];
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ks = Object.keys(ptrs);
      if (ks.length >= 2 && pinch) {
        var a = ptrs[ks[0]], b = ptrs[ks[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        mz.k = pinch.k; mz.x = pinch.x; mz.y = pinch.y;
        zoomAt(pinch.mx, pinch.my, pinch.k * (d / Math.max(1, pinch.d)));
        dragMoved = true;
      } else if (ks.length === 1) {
        var dx = (e.clientX - prev.x) / scale, dy = (e.clientY - prev.y) / scale;
        if (Math.abs(dx) + Math.abs(dy) > 1.2) dragMoved = true;
        if (mz.k > 1) { mz.x += dx; mz.y += dy; clampMap(); applyMap(); }
      }
    });
    function up(e) { delete ptrs[e.pointerId]; if (Object.keys(ptrs).length < 2) pinch = null; }
    mapwrap.addEventListener('pointerup', up);
    mapwrap.addEventListener('pointercancel', up);
    mapwrap.addEventListener('pointerleave', up);
    mapwrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      var p = pt(e);
      zoomAt(p.x, p.y, mz.k * (e.deltaY < 0 ? 1.14 : 0.88));
    }, { passive: false });
    mapwrap.addEventListener('dblclick', function (e) { e.preventDefault(); mz.k = 1; mz.x = 0; mz.y = 0; applyMap(); });
  }

  /* ------------------------------- الخريطة ------------------------------- */
  var VW = window.MAPVIEWS = window.MAPVIEWS || {};
  (function () {
    var m = window.MAPMETA || {};
    Object.keys(m).forEach(function (i) { if (!MD.meta[i]) MD.meta[i] = m[i]; });
  })();
  function loadView(vk, cb) {
    if (VW[vk]) { cb(); return; }
    var sc = document.createElement('script');
    sc.src = (window.VIEWFILES && window.VIEWFILES[vk]) || ('view-' + vk + '.js');
    sc.onload = cb;
    sc.onerror = function () { VW[vk] = { svg: MD.svg, img: '' }; cb(); };
    document.head.appendChild(sc);
  }
  function viewFor(iso) { return 'eu'; }
  function flagFix(svg) {
    return svg.replace(/assets\/flags\/([a-z]{2})\.png/g, function (m, i) { return G.flag(i) || m; });
  }
  function applyBasemap() {
    var vk = viewFor(G.state().me), bm = document.querySelector('.basemap');
    if (!bm) return;
    var img = vk === 'eu' ? (window.EUMAP || '') : (VW[vk] && VW[vk].img) || '';
    bm.style.backgroundImage = img ? "url('" + img + "')" : 'none';
  }
  function renderMapSvg() {
    var me = G.state().me, vk = viewFor(me), svg = MD.svg;
    if (vk !== 'eu' && !VW[vk]) { loadView(vk, renderMapSvg); return; }
    if (vk !== 'eu' && VW[vk]) svg = VW[vk].svg;
    applyBasemap();
    svg = flagFix(svg).replace(/class="c (me|pl)"/g, 'class="c pl"');
    svg = svg.replace(/class="c" data-iso="([A-Z]{2})"/g, function (m, i) { return D.PLAY.indexOf(i) >= 0 ? 'class="c pl" data-iso="' + i + '"' : m; });
    svg = svg.replace('class="c pl" data-iso="' + me + '"', 'class="c me" data-iso="' + me + '"');
    svgEl.innerHTML = svg;
    svgEl.__medF = undefined;
    scaleLabels(mz.k);
    frameHome(Math.max(620, Math.round(1920 * window.innerHeight / window.innerWidth)));
  }
  function buildMap() {
    renderMapSvg();
    svgEl.addEventListener('click', function (e) {
      if (dragMoved) { dragMoved = false; return; }
      var p = e.target.closest('path.c');
      if (!p) { closeCard(); return; }
      var iso = p.getAttribute('data-iso');
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale;
      openCard(iso, x, y);
    });
  }

  /* ------------------------------- بطاقة الدولة ------------------------------- */
  function kv(k, v) { return '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>'; }

  function openCard(iso, x, y) {
    curCard = iso;
    if (x === undefined || x === null) { if (cardPos) { x = cardPos[0]; y = cardPos[1]; } else { x = 700; y = 560; } }
    else cardPos = [x, y];
    var S = G.state();
    var c = iso === S.me
      ? { pop: S.pop, army: S.res.army, budget: S.res.budget, food: S.res.food, energy: S.res.energy, industry: S.res.industry, popularity: S.res.popularity }
      : G.stats(iso);
    var r = iso === S.me ? 100 : G.rel(iso);
    var nm = G.nameOf(iso);
    var h = '<div class="ch" style="position:relative;overflow:hidden">' + landmark(iso) +
      '<img src="' + G.flag(iso) + '">' + portrait(iso, 34) +
      '<span class="nm">' + nm + '</span>' +
      '<button class="cls" data-close="card">×</button></div>';
    var file = iso === S.me ? null : (S.intel && S.intel[iso]);
    var approx = iso !== S.me && !file && S.spy && S.spy.level >= 3;
    function hid(v, fmt) {
      if (iso === S.me || file) return fmt(v);
      if (approx) return '~' + fmt(Math.round(v / 10) * 10);
      return '؟';
    }
    h += '<div class="grid">' +
      kv('السكان', hid(c.pop, function (v) { return v >= 100 ? Math.round(v) + 'M' : v.toFixed(1) + 'M'; })) +
      kv('الجيش', hid(c.army, fmtK)) +
      kv('الميزانية', hid(c.budget, fmtB)) +
      kv('الدين', hid(c.debt || 0, fmtB)) +
      kv('الغذاء', hid(c.food, num)) +
      kv('الطاقة', hid(c.energy, num)) +
      kv('الصناعة', hid(c.industry, num)) +
      '</div>';
    if (iso !== S.me && !file) {
      h += '<div class="note">' + (approx ? 'أرقام تقريبية من شبكة التجسس.' : 'الأرقام مخفية — أرسل عملية تجسس لكشفها.') + '</div>';
    }
    h += '<div class="rel"><div class="lb"><span>العلاقة مع مصر</span><span>' + num(r) + '</span></div>' +
      '<div class="bar"><i class="' + (r < 35 ? 'bad' : '') + '" style="width:' + Math.abs(r) + '%"></i></div></div>';
    if (iso === S.me) {
      h += '<div class="note">هذه دولتك. اختر دولة أخرى من الخريطة للتعامل معها.</div>';
    } else {
      var st = [];
      if (S.d.ally[iso]) st.push('<span class="tag">حليف</span>');
      if (S.d.pact[iso] && !S.d.ally[iso]) st.push('<span class="tag mid">ميثاق</span>');
      if (S.d.embargo[iso]) st.push('<span class="tag bad">حظر</span>');
      if (S.d.war[iso]) st.push('<span class="tag bad">حرب</span>');
      if (st.length) h += '<div class="note">' + st.join(' ') + '</div>';
      h += '<div class="acts">' +
        '<button data-a="embassy" data-iso="' + iso + '"' + (S.d.embassy[iso] ? ' disabled' : '') + '>' + (S.d.embassy[iso] ? 'سفارة ✓' : 'سفارة 3B') + '</button>' +
        '<button data-a="pact" data-iso="' + iso + '"' + (S.d.pact[iso] ? ' disabled' : '') + '>' + (S.d.pact[iso] ? 'ميثاق ✓' : 'ميثاق 5B') + '</button>' +
        '<button data-a="alliance" data-iso="' + iso + '"' + (S.d.ally[iso] ? ' disabled' : '') + '>' + (S.d.ally[iso] ? 'تحالف ✓' : 'تحالف 10B') + '</button>' +
        '<button data-a="embargo" data-iso="' + iso + '">' + (S.d.embargo[iso] ? 'رفع الحظر' : 'حظر') + '</button>' +
        '<button class="danger" data-a="war" data-iso="' + iso + '">' + (S.d.war[iso] ? 'وقف النار' : 'حرب') + '</button>' +
        '<button data-a="aid" data-iso="' + iso + '">طلب مساعدة</button>' +
        '</div>';
    }
    cardEl.innerHTML = h;
    cardEl.style.display = 'block';
    var w = 420, hh = cardEl.offsetHeight || 430;
    var cx = Math.max(12, Math.min(1920 - w - 12, x + 26));
    var cy = Math.max(122, Math.min(1080 - hh - 14, y - hh / 2));
    cardEl.style.left = cx + 'px';
    cardEl.style.top = cy + 'px';
    refresh();
  }
  function closeCard() {
    curCard = null; cardEl.style.display = 'none'; cardEl.innerHTML = '';
    refresh();
  }

  /* ------------------------------- اللوحات ------------------------------- */
  function sheet(title, sub, body, opts) {
    var S = G.state();
    var h = '<div class="hd"><button class="back" data-close="sheet">&#8594;</button><span class="t">' + title + '</span>' +
      (sub ? '<span class="sub">' + sub + '</span>' : '') +
      '<span class="ord">' + ico('star') + ' نقاط الأوامر: ' + S.orders + '/' + S.maxOrders + '</span>' +
      '<button class="cls" data-close="sheet">×</button></div>' +
      '<div class="bd">' + body + '</div>';
    sheetEl.innerHTML = h;
    sheetEl.classList.add('opening');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { sheetEl.classList.remove('opening'); });
    });
    var btns = document.querySelectorAll('#ui .btn[data-panel]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-panel') === curPanel);
    }
    sheetEl.style.display = 'flex';
    sheetEl.classList.toggle('wide', !!(opts && opts.wide));
  }
  function closeSheet() {
    curPanel = null; sheetEl.style.display = 'none'; sheetEl.innerHTML = '';
    var bs = document.querySelectorAll('#ui .btn[data-panel]');
    for (var i = 0; i < bs.length; i++) bs[i].classList.remove('active');
  }

  function relBar(r) {
    return '<div class="bar"><i class="' + (r < 35 ? 'bad' : '') + '" style="width:' + Math.abs(r) + '%"></i></div>';
  }

  var PANELS = {};

  PANELS.diplo = function () {
    var S = G.state();
    var list = ['SA', 'TR', 'IR', 'DZ', 'LY', 'SD', 'JO', 'AE', 'KW', 'QA', 'IQ', 'SY', 'MA', 'TN',
      'US', 'RU', 'CN', 'DE', 'FR', 'GB', 'IN', 'PK', 'ET', 'NG', 'ZA', 'BR', 'JP', 'IT', 'GR', 'IL'];
    var home = G.state().me;
    list = list.filter(function (v, i, a) { return a.indexOf(v) === i && v !== home; });
    list.sort(function (a, b) { return G.rel(b) - G.rel(a); });
    var body = '<div class="hint">كل أمر يكلّف نقطة أمر واحدة. العلاقة تفتح التحالفات وتغلق الحروب.</div>';
    list.forEach(function (iso) {
      var r = G.rel(iso);
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">العلاقة ' + num(r) + '</div></div>' +
        relBar(r) + '<div class="sp">' +
        '<button class="b" data-a="embassy" data-iso="' + iso + '"' + (S.d.embassy[iso] ? ' disabled' : '') + '>' + (S.d.embassy[iso] ? 'سفارة ✓' : 'سفارة') + '</button>' +
        '<button class="b" data-a="pact" data-iso="' + iso + '"' + (S.d.pact[iso] ? ' disabled' : '') + '>' + (S.d.pact[iso] ? 'ميثاق ✓' : 'ميثاق') + '</button>' +
        '<button class="b" data-a="alliance" data-iso="' + iso + '"' + (S.d.ally[iso] ? ' disabled' : '') + '>' + (S.d.ally[iso] ? 'تحالف ✓' : 'تحالف') + '</button>' +
        '<button class="b ghost" data-a="unvote" data-iso="' + iso + '">تصويت</button>' +
        '</div></div>';
    });
    sheet('الدبلوماسية', 'سفارات، مواثيق، تحالفات', body);
  };

  PANELS.trade = function () {
    var S = G.state();
    var body = '<div class="hint">الأسعار تتغيّر كل شهر. الشراء والبيع لا يكلّفان نقاط أوامر.</div>';
    body += '<div class="grid3">';
    D.GOODS.forEach(function (g) {
      var price = S.prices[g.id];
      var buy = Math.round(price * 0.055 * 10) / 10;
      var sell = Math.round(price * 0.045 * 10) / 10;
      body += '<div class="box"><h4>' + ico(g.icon) + ' ' + g.name + '</h4>' +
        '<div class="big">' + price + '</div><div class="s">مؤشر السعر • المخزون ' + num(S.res[g.res]) + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<button class="b" data-a="buy" data-iso="' + g.id + '">اشترِ (' + buy + 'B)</button>' +
        '<button class="b ghost" data-a="sell" data-iso="' + g.id + '">بِع (+' + sell + 'B)</button>' +
        '</div></div>';
    });
    body += '</div>';
    body += '<div class="box"><h4>حالة السوق</h4><div class="s">' +
      'الميزانية: ' + fmtB(S.res.budget) + ' • الغذاء: ' + num(S.res.food) +
      ' • الطاقة: ' + num(S.res.energy) + ' • الصناعة: ' + num(S.res.industry) + '</div></div>';
    sheet('التجارة', 'شراء وبيع بسعر الشهر', body);
  };

  PANELS.war = function () {
    var S = G.state();
    var mine = G.strength(G.state().me);
    var list = ['IL', 'IR', 'TR', 'LY', 'SD', 'ET', 'SY', 'IQ', 'SA', 'DZ', 'GR', 'PK', 'RU', 'US', 'CN', 'FR', 'GB', 'DE', 'IN', 'NG'];
    var body = '<div class="hint">الحرب تكلّف نقطتين. النتيجة تعتمد على قوة الجيش والصناعة والشعبية.</div>';
    list.forEach(function (iso) {
      if (iso === G.state().me) return;
      var th = G.strength(iso) * 1.22;
      var p = Math.round(mine / (mine + th) * 100);
      var ongoing = !!S.d.war[iso];
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">جيش ' + fmtK(G.stats(iso).army) + '</div></div>' +
        '<div class="m">فرصك ' + p + '%</div>' +
        '<div class="bar"><i class="' + (p < 45 ? 'bad' : 'gold') + '" style="width:' + p + '%"></i></div>' +
        '<div class="sp">' + (ongoing
          ? '<span class="tag bad">حرب</span><button class="b" data-a="peace" data-iso="' + iso + '">وقف النار</button>'
          : (pendingWar === iso
            ? '<button class="b danger" data-a="war" data-iso="' + iso + '">تأكيد الحرب</button><button class="b ghost" data-a="cancelwar">إلغاء</button>'
            : '<button class="b danger" data-a="askwar" data-iso="' + iso + '">أعلن الحرب</button>')) +
        '</div></div>';
    });
    sheet('الحرب', 'قارن القوة قبل أن تتحرك', body);
  };

  PANELS.ministries = function () {
    var S = G.state();
    var body = '<div class="hint">قرارات اقتصادية تكلّف نقطة أمر، ثم ترقيات الوزارات.</div>';
    body += '<div class="grid2">';
    body += '<div class="box"><h4>' + ico('scale') + ' معدل الضرائب</h4>' +
      '<div class="s">دخل أعلى مقابل شعبية أقل. الحالي: ' + ['منخفض', 'متوسط', 'مرتفع'][S.taxRate || 1] + '</div>' +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      [0, 1, 2].map(function (i) {
        return '<button class="b ' + ((S.taxRate || 1) === i ? 'on' : 'ghost') + '" data-a="tax" data-iso="' + i + '">' +
          ['منخفض', 'متوسط', 'مرتفع'][i] + '</button>';
window.UI = (function () {
  var D = window.DATA, MD = window.MAPDATA, G = window.G, ico = D.ico;
  var stage, ui, svgEl, cardEl, sheetEl, toastEl, pauseEl;
  var curPanel = null, curCard = null, pendingWar = null, scale = 1, cardPos = null, mapwrap = null;

  var AVATAR = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#6d7c59"/><stop offset="1" stop-color="#26301e"/></linearGradient>' +
    '<linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525e3f"/><stop offset="1" stop-color="#2b3323"/></linearGradient>' +
    '<radialGradient id="hd" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stop-color="#a9835f"/><stop offset="0.55" stop-color="#7d5c41"/><stop offset="1" stop-color="#3d2c1f"/></radialGradient></defs>' +
    '<rect width="100" height="100" fill="url(#bg)"/>' +
    '<path d="M2 100c3-20 21-28 48-28s45 8 48 28z" fill="url(#un)"/>' +
    '<path d="M42 60h16v13H42z" fill="#5c4534"/>' +
    '<ellipse cx="50" cy="43" rx="17.5" ry="20.5" fill="url(#hd)"/>' +
    '<path d="M31.5 40c0-12.5 8-20.5 18.5-20.5S68.5 27.5 68.5 40c-5.5-6.5-11-9-18.5-9s-13 2.5-18.5 9z" fill="#2f3726"/>' +
    '<path d="M29.5 41.5h41l-3-5.5h-35z" fill="#1f2619"/>' +
    '<path d="M33 46c10-3 24-3 34 0v-6H33z" fill="#000" opacity=".22"/>' +
    '<path d="M35 67c4.5-3 9.5-4.5 15-4.5s10.5 1.5 15 4.5" stroke="#93a06f" stroke-width="1.5" fill="none" opacity=".75"/>' +
    '<path d="M50 63v9" stroke="#8d7b4d" stroke-width="1.6"/>' +
    '<circle cx="43" cy="79" r="1.7" fill="#c8a44e"/><circle cx="50" cy="81.5" r="1.7" fill="#c8a44e"/><circle cx="57" cy="79" r="1.7" fill="#c8a44e"/></svg>';

  var BOTTOMS = [
    { id: 'stats', icon: 'pie', style: 'left:6px;bottom:186px;width:96px;height:96px', label: 'الإحصائيات' },
    { id: 'war', icon: 'warn', style: 'left:96px;bottom:176px;width:86px;height:86px', label: 'الحرب' },
    { id: 'menu', icon: 'menu', style: 'left:14px;bottom:26px;width:104px;height:104px', label: 'القائمة' },
    { id: 'trade', icon: 'boot', style: 'left:128px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التجارة' },
    { id: 'reports', icon: 'book', style: 'left:230px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التقارير' },
    { id: 'diplo', icon: 'chat', style: 'left:332px;bottom:42px;width:84px;height:84px', cls: 'sm', label: 'الدبلوماسية' },
    { id: 'pop', icon: 'smile', style: 'left:876px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الشعبية' },
    { id: 'embargo', icon: 'gem', style: 'left:974px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الحظر' },
    { id: 'countries', icon: 'pin', style: 'right:352px;bottom:34px;width:88px;height:88px', cls: 'sm', label: 'الدول' },
    { id: 'pause', icon: 'pause', style: 'right:150px;bottom:196px;width:88px;height:88px', label: 'إيقاف' },
    { id: 'endmonth', icon: 'ff', style: 'right:26px;bottom:196px;width:88px;height:88px', label: 'إنهاء الشهر', pulse: true },
    { id: 'play', icon: 'play', style: 'right:150px;bottom:96px;width:96px;height:96px', label: 'متابعة' },
    { id: 'ministries', icon: 'build', style: 'right:26px;bottom:96px;width:96px;height:96px', label: 'الوزارات' }
  ];

  var STRIP = [
    { icon: 'wheat', label: 'الغذاء', key: 'food' },
    { icon: 'bolt', label: 'الطاقة', key: 'energy' },
    { icon: 'build', label: 'الصناعة', key: 'industry' },
    { icon: 'coin', label: 'الميزانية', key: 'budget' },
    { icon: 'heart', label: 'الشعبية', key: 'popularity' },
    { icon: 'shield', label: 'الجيش', key: 'army' }
  ];

  function grp(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtB(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'T'; return (Math.abs(n) >= 100 ? grp(Math.round(n)) : n.toFixed(1)) + 'B'; }
  function fmtK(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'M'; return grp(Math.round(n)) + 'k'; }
  function num(n) { return grp(Math.round(n)); }
  function monthName(m) { return D.MONTHS[(m - 1) % 12]; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ------------------------------- بناء الشريط ------------------------------- */
  function hashIso(iso) { var h = 0; for (var i = 0; i < iso.length; i++) h = (h * 53 + iso.charCodeAt(i)) % 360; return h; }

  function portrait(iso, size) {
    var hue = hashIso(iso);
    var c1 = 'hsl(' + hue + ',32%,34%)', c2 = 'hsl(' + ((hue + 40) % 360) + ',38%,16%)';
    var skin = ['#a9835f', '#8d6a4a', '#c39b74'][hue % 3];
    var s = size || 44;
    return '<svg class="portrait" width="' + s + '" height="' + s + '" viewBox="0 0 100 100">' +
      '<defs><linearGradient id="pb' + hue + '" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<radialGradient id="ph' + hue + '" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="' + skin + '"/>' +
      '<stop offset="1" stop-color="#3a2a1e"/></radialGradient></defs>' +
      '<rect width="100" height="100" fill="url(#pb' + hue + ')"/>' +
      '<circle cx="50" cy="40" r="21" fill="url(#ph' + hue + ')"/>' +
      '<path d="M18 100 q32 -34 64 0 z" fill="#2b2b2b"/>' +
      '<path d="M44 100 q6 -26 12 0 z" fill="#d4af5a" opacity=".85"/>' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#d4af5a" stroke-width="3" opacity=".75"/></svg>';
  }

  function landmark(iso) {
    var shapes = {
      EG: '<path d="M6 34 L26 8 L46 34 Z M40 34 L56 16 L72 34 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      SA: '<rect x="30" y="6" width="14" height="34" fill="#5b4a2c"/><rect x="26" y="18" width="22" height="6" fill="#5b4a2c"/><rect x="52" y="14" width="10" height="26" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      TR: '<circle cx="40" cy="24" r="12" fill="#5b4a2c"/><rect x="60" y="4" width="7" height="36" fill="#5b4a2c"/><path d="M60 10 L67 4 L67 12 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      AE: '<path d="M40 40 L46 6 L52 40 Z" fill="#5b4a2c"/><rect x="60" y="16" width="12" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      IQ: '<path d="M20 40 q10 -30 22 -14 q10 12 22 -6 l6 20 z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>'
    };
    var d = shapes[iso] || '<rect x="14" y="20" width="14" height="20" fill="#5b4a2c"/><rect x="34" y="12" width="12" height="28" fill="#5b4a2c"/><rect x="52" y="24" width="16" height="16" fill="#5b4a2c"/><rect x="74" y="16" width="10" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>';
    return '<svg class="lmark" viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="34" opacity=".22">' + d + '</svg>';
  }

  function evtIcon(tone) {
    var c = tone === 'bad' ? '#b04a3a' : (tone === 'good' ? '#7a9a5a' : '#c8a24a');
    if (tone === 'bad') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 26 L11 12 L18 26 Z" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="22" cy="9" r="4" fill="none" stroke="' + c + '" stroke-width="2"/><path d="M22 4 v-2 M27 9 h2" stroke="' + c + '" stroke-width="2"/></svg>';
    if (tone === 'good') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 l7 8 l13 -16" fill="none" stroke="' + c + '" stroke-width="3"/></svg>';
    return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M3 18 l8 -6 l6 4 l10 -8" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="11" cy="12" r="2.4" fill="' + c + '"/><circle cx="19" cy="16" r="2.4" fill="' + c + '"/></svg>';
  }

  function achList() {
    var S = G.state();
    var wars = Object.keys(S.d.war).length, allies = Object.keys(S.d.ally).length;
    var list = [
      ['أول شهر', 'أنهيت شهراً كاملاً', S.reports.length >= 1],
      ['سنة حكم', 'عشرة أشهر في السلطة', S.turn >= 10],
      ['جيش كبير', 'الجيش 600 ألف', S.res.army >= 600],
      ['محبوب', 'الشعبية 80%', S.res.popularity >= 80],
      ['بلا دين', 'سدّدت الدين', S.debt <= 0],
      ['ردع نووي', 'أكملت البرنامج النووي', S.nuke.stage >= 3],
      ['حليف', 'تحالف مع دولة', allies >= 1],
      ['جاسوس', 'شبكة تجسس المستوى 3', S.spy.level >= 3],
      ['ثروة', 'الميزانية 150 مليار', S.res.budget >= 150],
      ['استقرار', 'الاضطراب أقل من 10', S.unrest < 10],
      ['حرب', 'خضت حرباً', wars >= 1],
      ['تعمير', 'مشروع قيد الإنشاء', (S.build || []).length >= 1]
    ];
    return list;
  }

  function bootScreen() {
    var tips = ['الشعبية تتحرك بالغذاء والطاقة قبل أي شيء.',
      'نقطة أمر واحدة في الشهر تستاهل أكثر من غيرها.',
      'الإمداد ينقص كل شهر — اشترِ وقوداً قبل الحرب.',
      'شبكة التجسس تكشف أرقام الخصوم.',
      'الاضطراب فوق 70 يولّد تنظيمات مسلحة.'];
    var ov = document.createElement('div');
    ov.id = 'boot';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 40%,#1d3350,#0b1420 70%);color:#ece0c6;font-family:inherit';
    ov.innerHTML = '<div style="font-size:34px;font-weight:900;color:#d4af5a;letter-spacing:2px">دولة</div>' +
      '<div style="width:280px;height:10px;border:2px solid #d4af5a;border-radius:6px;overflow:hidden;background:#0b1420">' +
      '<i id="bootbar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#8a6c22,#d4af5a);transition:width 1s linear"></i></div>' +
      '<div id="boottip" style="font-size:14px;opacity:.85;max-width:340px;text-align:center">' + tips[Math.floor(Math.random() * tips.length)] + '</div>';
    document.body.appendChild(ov);
    setTimeout(fitBoot, 30); setTimeout(fitBoot, 600); setTimeout(fitBoot, 1800);
    setTimeout(function () { var b = document.getElementById('bootbar'); if (b) b.style.width = '100%'; }, 60);
    setTimeout(function () { startScreen(ov); }, 1150);
  }

  function startScreen(ov) {
    var seen = false;
    try { seen = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
    var cur = (G.state() && G.state().me) || 'EG';
    var sel = cur;
    var bm = document.querySelector('.basemap');
    var mapUrl = bm ? getComputedStyle(bm).backgroundImage : 'none';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;display:block;color:#ece0c6;font-family:inherit;' +
      'background:linear-gradient(180deg,rgba(7,14,24,.80) 0%,rgba(9,18,30,.90) 60%,rgba(6,11,19,.97) 100%),' + mapUrl + ' center/cover no-repeat,#08111c';
    var css = '<style>' +
      '#boot .wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px 12px 20px;box-sizing:border-box}' +
      '#boot .ttl{font-size:clamp(40px,min(8vw,9vh),66px);font-weight:900;line-height:1;color:#e2bd62;letter-spacing:3px;text-shadow:0 2px 0 #6d531a,0 6px 26px rgba(212,175,90,.35)}' +
      '#boot .orn{display:flex;align-items:center;gap:10px;width:min(360px,70vw)}' +
      '#boot .orn i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#b8902f,transparent)}' +
      '#boot .orn b{width:9px;height:9px;transform:rotate(45deg);background:#d4af5a;display:block}' +
      '#boot .fl{font-size:clamp(14px,2.2vw,18px);color:#cdbf9f;text-align:center;max-width:520px;line-height:1.7}' +
      '#boot .grid{display:grid;grid-template-columns:repeat(7,auto);gap:12px 12px;justify-content:center;margin-top:6px;padding-top:12px}' +
      '@media (max-width:820px){#boot .grid{grid-template-columns:repeat(5,auto);gap:10px 8px}}@media (max-width:560px){#boot .grid{grid-template-columns:repeat(4,auto)}}' +
      '#boot .sw{filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));transition:transform .18s ease,filter .18s ease}' +
      '#boot .sw.on{transform:translateY(-10px) scale(1.07);filter:drop-shadow(0 0 14px rgba(226,189,98,.55)) drop-shadow(0 10px 12px rgba(0,0,0,.5))}' +
      '#boot .sh{display:block;width:var(--w);height:calc(var(--w)*1.24);padding:0;border:0;cursor:pointer;font-family:inherit;color:inherit;' +
      'clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);background:linear-gradient(180deg,#7b6430,#3d3320 70%,#2a2415)}' +
      '#boot .sw.on .sh{background:linear-gradient(180deg,#f3dc95,#d4af5a 45%,#8a6c22)}' +
      '#boot .sh .in{position:absolute;inset:3px;clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);' +
      'background:linear-gradient(180deg,#1a2c45,#0e1a2c 75%,#0a1320);display:flex;flex-direction:column;align-items:center;padding-top:calc(var(--w)*.13);gap:calc(var(--w)*.07);box-sizing:border-box}' +
      '#boot .sw.on .sh .in{background:linear-gradient(180deg,#2a4166,#15253d 75%,#0e1a2c)}' +
      '#boot .sh{position:relative}' +
      '#boot .sh img{width:calc(var(--w)*.5);height:calc(var(--w)*.5);border-radius:50%;object-fit:cover;border:2px solid #8a6c22;box-shadow:0 2px 6px rgba(0,0,0,.5)}' +
      '#boot .sw.on .sh img{border-color:#f0dca0}' +
      '#boot .sh span{font-size:calc(var(--w)*.15);font-weight:800;color:#a9b4c2;white-space:nowrap}' +
      '#boot .sw.on .sh span{color:#f3dc95}' +
      '#boot .info{min-height:24px;font-size:14px;color:#b9ad8e;text-align:center}' +
      '#boot .info b{color:#e2bd62}' +
      '#boot .go{margin-top:2px;background:linear-gradient(180deg,#f3dc95,#d4af5a 55%,#a07c26);border:2px solid #fff0c0;border-radius:12px;padding:12px 44px;font-weight:900;color:#2b2118;font-family:inherit;font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 18px rgba(212,175,90,.25)}' +
      '#boot{--w:clamp(64px,min(9.6vw,13vh),104px)}' +
      '</style>';
    function infoFor(iso) {
      var c = G.stats ? G.stats(iso) : (D.C[iso] || {});
      var st = (G.state() && G.state().me === iso) ? null : null;
      return '<b>' + G.nameOf(iso) + '</b> · سكان ' + Math.round(c.pop) + ' مليون · جيش ' + Math.round(c.army) + ' ألف · ميزانية ' + Math.round(c.budget) + ' مليار';
    }
    function shield(iso) {
      var on = iso === sel;
      return '<div class="sw' + (on ? ' on' : '') + '" data-sw="' + iso + '"><button class="sh" data-boot="' + iso + '" aria-label="' + G.nameOf(iso) + '">' +
        '<div class="in"><img src="' + G.flag(iso) + '" alt=""><span>' + G.nameOf(iso) + '</span></div></button></div>';
    }
    ov.innerHTML = css + '<div class="wrap">' +
      '<div class="ttl">دولة</div>' +
      '<div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="fl">يناير 2027. الخزينة في يدك، والشعب يراقب كل قرار.<br>اختر الدولة التي ستحكمها.</div>' +
      '<div class="grid">' + D.PLAY.map(shield).join('') + '</div>' +
      '<div class="info" id="bootinfo">' + infoFor(sel) + '</div>' +
      '<button class="go" data-boot="go">ابدأ الحكم</button></div>';
    ov.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-boot]') : null;
      if (!b) return;
      var v = b.getAttribute('data-boot');
      if (v === 'go') {
        if (sel !== cur) {
          G.reset(sel);
          try { sessionStorage.setItem('dawla.skipboot', '1'); } catch (e2) {}
          location.reload();
          return;
        }
        ov.remove();
        if (!seen) setTimeout(function () { showTour(0); }, 300);
        return;
      }
      if (D.PLAY.indexOf(v) < 0) return;
      sel = v;
      var all = ov.querySelectorAll('.sw');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i].getAttribute('data-sw') === v);
      document.getElementById('bootinfo').innerHTML = infoFor(v);
    });
    fitBoot();
    setTimeout(fitBoot, 120);
  }

  function chrome() {
    var h = '';
    h += '<header class="topbar"></header>';
    h += '<div class="ava-wrap"><div class="ava">' + AVATAR + '</div></div>';
    h += '<div class="vip"><b id="v-lvl">المستوى 1</b><div class="lvl"><i id="v-lvlbar" style="width:33%"></i></div></div>';
    h += '<div class="gemdot">' + ico('gem') + '</div>';
    h += '<div class="res">' +
      '<div class="resi">' + ico('coin', 'coin') + '<span id="v-budget">0</span><span class="delta" id="d-budget"></span></div>' +
      '<div class="resi">' + ico('heart', 'heart') + '<span id="v-pop">0</span><span class="delta" id="d-pop"></span></div>' +
      '<div class="resi">' + ico('star', 'star') + '<span id="v-orders">3/3</span></div>' +
      '</div>';
    h += '<div class="topright-btns"><button class="tb" data-panel="stats">' + ico('coin') + '</button>' +
      '<button class="tb blue" id="btn-help">' + ico('info') + '</button></div>';
    h += '<div class="cflag" style="background-image:url(' + G.flag(G.state().me) + ')"></div>';
    h += '<div class="stats">' +
      '<div class="chip">' + ico('people') + '<b id="v-people">0</b><em id="d-people"></em></div>' +
      '<div class="chip">' + ico('shield') + '<b id="v-army">0</b><em id="d-army"></em></div>' +
      '</div>';
    h += '<div class="strip" id="strip"></div>';
    h += '<button class="btn gift" data-panel="aid">' + ico('gift') + '</button>';
    h += '<button class="btn newsbtn" data-panel="news">' + ico('news') + '</button>';
    BOTTOMS.forEach(function (b) {
      h += '<button class="btn ' + (b.cls || '') + (b.pulse ? ' pulse' : '') + '" data-panel="' + b.id + '" ' +
        'style="' + b.style + '">' + ico(b.icon) + '<span class="lbl">' + b.label + '</span></button>';
    });
    h += '<div class="dateplate"><b id="v-date">01.01.2027</b><span id="v-month">الشهر 1</span></div>';
    ui.innerHTML = h;

    var st = '';
    STRIP.forEach(function (s) {
      st += '<span class="pitem" id="strip-' + s.key + '">' + ico(s.icon, 'pi ' + s.icon) +
        '<b>' + s.label + '</b><i id="sv-' + s.key + '">0</i></span>';
    });
    document.getElementById('strip').innerHTML = st;
  }

  /* ------------------------------- تحديث القيم ------------------------------- */
  var PREV = {};
  function numval(t) { return parseFloat(String(t).replace(/[^0-9.-]/g, '')) || 0; }
  function flash(id, txt, el) {
    if (PREV[id] === undefined) { PREV[id] = txt; return; }
    if (PREV[id] === txt) return;
    var up = numval(txt) >= numval(PREV[id]);
    PREV[id] = txt;
    if (!el) return;
    el.classList.remove('flash-up', 'flash-dn');
    void el.offsetWidth;
    el.classList.add(up ? 'flash-up' : 'flash-dn');
    setTimeout(function () { el.classList.remove('flash-up', 'flash-dn'); }, 800);
  }

  function refresh() {
    var S = G.state();
    var eb = document.getElementById('v-budget'), ep = document.getElementById('v-pop');
    eb.textContent = fmtB(S.res.budget); flash('budget', fmtB(S.res.budget), eb);
    ep.textContent = num(S.res.popularity); flash('pop', num(S.res.popularity), ep);
    document.getElementById('v-orders').textContent = S.orders + '/' + S.maxOrders;
    document.getElementById('v-people').textContent = S.pop.toFixed(1) + 'M';
    document.getElementById('v-army').textContent = fmtK(S.res.army);
    document.getElementById('v-date').textContent = '01.' + pad(S.m) + '.' + S.y;
    document.getElementById('v-month').textContent = 'الشهر ' + (S.turn + 1);
    var lvl = 1 + Math.floor(S.turn / 3);
    document.getElementById('v-lvl').textContent = 'المستوى ' + lvl;
    document.getElementById('v-lvlbar').style.width = (25 + (S.turn % 3) * 25) + '%';

    var db = document.getElementById('d-budget'), dp = document.getElementById('d-pop');
    db.textContent = ''; dp.textContent = '';
    if (S.last && S.last.lines) {
      var bl = S.last.lines[0], pl = S.last.lines[5];
      if (bl) { db.textContent = bl.v; db.className = 'delta' + (bl.tone === 'dn' ? ' down' : ''); }
      if (pl) { dp.textContent = pl.v; dp.className = 'delta' + (pl.tone === 'dn' ? ' down' : ''); }
    }
    document.getElementById('d-people').textContent = '+' + Math.round(S.pop * 0.009 * 10) / 10;
    document.getElementById('d-army').textContent = S.last ? (S.last.lines[4] ? S.last.lines[4].v : '') : '';

    STRIP.forEach(function (s) {
      var v = S.res[s.key];
      var el = document.getElementById('sv-' + s.key);
      var txt = s.key === 'budget' ? fmtB(v) : (s.key === 'army' ? fmtK(v) : num(v));
      el.textContent = txt;
      var p = document.getElementById('strip-' + s.key);
      if (s.key === 'budget' || s.key === 'army') { p.classList.remove('low'); return; }
      if (v < 30) p.classList.add('low'); else p.classList.remove('low');
    });
    // الخريطة: تمييز الأعداء والحلفاء
    if (svgEl) {
      var paths = svgEl.querySelectorAll('path.c');
      for (var i = 0; i < paths.length; i++) {
        var iso = paths[i].getAttribute('data-iso');
        paths[i].classList.toggle('hostile', !!S.d.war[iso]);
        paths[i].classList.toggle('sel', curCard === iso);
        if (S.heat) {
          var hv = iso === S.me ? (100 - S.unrest) : (S.rel[iso] == null ? 50 : S.rel[iso]);
          paths[i].style.fill = hv >= 60 ? 'rgba(126,178,98,0.55)' : (hv >= 35 ? 'rgba(226,186,80,0.55)' : 'rgba(190,78,62,0.55)');
        } else if (paths[i].style.fill) {
          paths[i].style.fill = '';
        }
      }
    }
  }


  /* ------------------------------- تحريك وتكبير الخريطة ------------------------------- */
  var mz = { x: 0, y: 0, k: 1 }, ptrs = {}, pinch = null, dragMoved = false;

  function applyMap() {
    if (!mapwrap) return;
    mapwrap.style.transform = 'translate(' + mz.x.toFixed(1) + 'px,' + mz.y.toFixed(1) + 'px) scale(' + mz.k.toFixed(3) + ')';
    if (mapwrap.__k !== mz.k) { mapwrap.__k = mz.k; scaleLabels(mz.k); }
  }


  /* اظهار الاسماء تدريجيا: البلد والجار والكبار اولا، والبقية مع التكبير */
  var dctx = null;
  function declutter(k) {
    if (!svgEl) return;
    var i, j;
    var s = window.innerWidth / 1920;
    var FS = window.FSZ || {};

    /* لا أعلام على الخريطة */
    var gs = svgEl.querySelectorAll('g[data-iso]');
    for (i = 0; i < gs.length; i++) gs[i].style.display = 'none';

    /* اسم واحد لكل دولة، وحجمه يتبع مساحة الدولة */
    var ts = svgEl.querySelectorAll('text.lh, text.lt');
    var byIso = {}, order = [];
    for (i = 0; i < ts.length; i++) {
      var t = ts[i];
      var iso = t.getAttribute('data-iso') || '';
      var isLt = /\blt\b/.test(t.getAttribute('class') || '');
      var x = parseFloat(t.getAttribute('x')), y = parseFloat(t.getAttribute('y'));
      if (isNaN(x) || isNaN(y)) continue;
      var cur = byIso[iso];
window.UI = (function () {
  var D = window.DATA, MD = window.MAPDATA, G = window.G, ico = D.ico;
  var stage, ui, svgEl, cardEl, sheetEl, toastEl, pauseEl;
  var curPanel = null, curCard = null, pendingWar = null, scale = 1, cardPos = null, mapwrap = null;

  var AVATAR = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#6d7c59"/><stop offset="1" stop-color="#26301e"/></linearGradient>' +
    '<linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525e3f"/><stop offset="1" stop-color="#2b3323"/></linearGradient>' +
    '<radialGradient id="hd" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stop-color="#a9835f"/><stop offset="0.55" stop-color="#7d5c41"/><stop offset="1" stop-color="#3d2c1f"/></radialGradient></defs>' +
    '<rect width="100" height="100" fill="url(#bg)"/>' +
    '<path d="M2 100c3-20 21-28 48-28s45 8 48 28z" fill="url(#un)"/>' +
    '<path d="M42 60h16v13H42z" fill="#5c4534"/>' +
    '<ellipse cx="50" cy="43" rx="17.5" ry="20.5" fill="url(#hd)"/>' +
    '<path d="M31.5 40c0-12.5 8-20.5 18.5-20.5S68.5 27.5 68.5 40c-5.5-6.5-11-9-18.5-9s-13 2.5-18.5 9z" fill="#2f3726"/>' +
    '<path d="M29.5 41.5h41l-3-5.5h-35z" fill="#1f2619"/>' +
    '<path d="M33 46c10-3 24-3 34 0v-6H33z" fill="#000" opacity=".22"/>' +
    '<path d="M35 67c4.5-3 9.5-4.5 15-4.5s10.5 1.5 15 4.5" stroke="#93a06f" stroke-width="1.5" fill="none" opacity=".75"/>' +
    '<path d="M50 63v9" stroke="#8d7b4d" stroke-width="1.6"/>' +
    '<circle cx="43" cy="79" r="1.7" fill="#c8a44e"/><circle cx="50" cy="81.5" r="1.7" fill="#c8a44e"/><circle cx="57" cy="79" r="1.7" fill="#c8a44e"/></svg>';

  var BOTTOMS = [
    { id: 'stats', icon: 'pie', style: 'left:6px;bottom:186px;width:96px;height:96px', label: 'الإحصائيات' },
    { id: 'war', icon: 'warn', style: 'left:96px;bottom:176px;width:86px;height:86px', label: 'الحرب' },
    { id: 'menu', icon: 'menu', style: 'left:14px;bottom:26px;width:104px;height:104px', label: 'القائمة' },
    { id: 'trade', icon: 'boot', style: 'left:128px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التجارة' },
    { id: 'reports', icon: 'book', style: 'left:230px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التقارير' },
    { id: 'diplo', icon: 'chat', style: 'left:332px;bottom:42px;width:84px;height:84px', cls: 'sm', label: 'الدبلوماسية' },
    { id: 'pop', icon: 'smile', style: 'left:876px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الشعبية' },
    { id: 'embargo', icon: 'gem', style: 'left:974px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الحظر' },
    { id: 'countries', icon: 'pin', style: 'right:352px;bottom:34px;width:88px;height:88px', cls: 'sm', label: 'الدول' },
    { id: 'pause', icon: 'pause', style: 'right:150px;bottom:196px;width:88px;height:88px', label: 'إيقاف' },
    { id: 'endmonth', icon: 'ff', style: 'right:26px;bottom:196px;width:88px;height:88px', label: 'إنهاء الشهر', pulse: true },
    { id: 'play', icon: 'play', style: 'right:150px;bottom:96px;width:96px;height:96px', label: 'متابعة' },
    { id: 'ministries', icon: 'build', style: 'right:26px;bottom:96px;width:96px;height:96px', label: 'الوزارات' }
  ];

  var STRIP = [
    { icon: 'wheat', label: 'الغذاء', key: 'food' },
    { icon: 'bolt', label: 'الطاقة', key: 'energy' },
    { icon: 'build', label: 'الصناعة', key: 'industry' },
    { icon: 'coin', label: 'الميزانية', key: 'budget' },
    { icon: 'heart', label: 'الشعبية', key: 'popularity' },
    { icon: 'shield', label: 'الجيش', key: 'army' }
  ];

  function grp(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtB(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'T'; return (Math.abs(n) >= 100 ? grp(Math.round(n)) : n.toFixed(1)) + 'B'; }
  function fmtK(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'M'; return grp(Math.round(n)) + 'k'; }
  function num(n) { return grp(Math.round(n)); }
  function monthName(m) { return D.MONTHS[(m - 1) % 12]; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ------------------------------- بناء الشريط ------------------------------- */
  function hashIso(iso) { var h = 0; for (var i = 0; i < iso.length; i++) h = (h * 53 + iso.charCodeAt(i)) % 360; return h; }

  function portrait(iso, size) {
    var hue = hashIso(iso);
    var c1 = 'hsl(' + hue + ',32%,34%)', c2 = 'hsl(' + ((hue + 40) % 360) + ',38%,16%)';
    var skin = ['#a9835f', '#8d6a4a', '#c39b74'][hue % 3];
    var s = size || 44;
    return '<svg class="portrait" width="' + s + '" height="' + s + '" viewBox="0 0 100 100">' +
      '<defs><linearGradient id="pb' + hue + '" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<radialGradient id="ph' + hue + '" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="' + skin + '"/>' +
      '<stop offset="1" stop-color="#3a2a1e"/></radialGradient></defs>' +
      '<rect width="100" height="100" fill="url(#pb' + hue + ')"/>' +
      '<circle cx="50" cy="40" r="21" fill="url(#ph' + hue + ')"/>' +
      '<path d="M18 100 q32 -34 64 0 z" fill="#2b2b2b"/>' +
      '<path d="M44 100 q6 -26 12 0 z" fill="#d4af5a" opacity=".85"/>' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#d4af5a" stroke-width="3" opacity=".75"/></svg>';
  }

  function landmark(iso) {
    var shapes = {
      EG: '<path d="M6 34 L26 8 L46 34 Z M40 34 L56 16 L72 34 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      SA: '<rect x="30" y="6" width="14" height="34" fill="#5b4a2c"/><rect x="26" y="18" width="22" height="6" fill="#5b4a2c"/><rect x="52" y="14" width="10" height="26" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      TR: '<circle cx="40" cy="24" r="12" fill="#5b4a2c"/><rect x="60" y="4" width="7" height="36" fill="#5b4a2c"/><path d="M60 10 L67 4 L67 12 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      AE: '<path d="M40 40 L46 6 L52 40 Z" fill="#5b4a2c"/><rect x="60" y="16" width="12" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      IQ: '<path d="M20 40 q10 -30 22 -14 q10 12 22 -6 l6 20 z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>'
    };
    var d = shapes[iso] || '<rect x="14" y="20" width="14" height="20" fill="#5b4a2c"/><rect x="34" y="12" width="12" height="28" fill="#5b4a2c"/><rect x="52" y="24" width="16" height="16" fill="#5b4a2c"/><rect x="74" y="16" width="10" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>';
    return '<svg class="lmark" viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="34" opacity=".22">' + d + '</svg>';
  }

  function evtIcon(tone) {
    var c = tone === 'bad' ? '#b04a3a' : (tone === 'good' ? '#7a9a5a' : '#c8a24a');
    if (tone === 'bad') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 26 L11 12 L18 26 Z" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="22" cy="9" r="4" fill="none" stroke="' + c + '" stroke-width="2"/><path d="M22 4 v-2 M27 9 h2" stroke="' + c + '" stroke-width="2"/></svg>';
    if (tone === 'good') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 l7 8 l13 -16" fill="none" stroke="' + c + '" stroke-width="3"/></svg>';
    return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M3 18 l8 -6 l6 4 l10 -8" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="11" cy="12" r="2.4" fill="' + c + '"/><circle cx="19" cy="16" r="2.4" fill="' + c + '"/></svg>';
  }

  function achList() {
    var S = G.state();
    var wars = Object.keys(S.d.war).length, allies = Object.keys(S.d.ally).length;
    var list = [
      ['أول شهر', 'أنهيت شهراً كاملاً', S.reports.length >= 1],
      ['سنة حكم', 'عشرة أشهر في السلطة', S.turn >= 10],
      ['جيش كبير', 'الجيش 600 ألف', S.res.army >= 600],
      ['محبوب', 'الشعبية 80%', S.res.popularity >= 80],
      ['بلا دين', 'سدّدت الدين', S.debt <= 0],
      ['ردع نووي', 'أكملت البرنامج النووي', S.nuke.stage >= 3],
      ['حليف', 'تحالف مع دولة', allies >= 1],
      ['جاسوس', 'شبكة تجسس المستوى 3', S.spy.level >= 3],
      ['ثروة', 'الميزانية 150 مليار', S.res.budget >= 150],
      ['استقرار', 'الاضطراب أقل من 10', S.unrest < 10],
      ['حرب', 'خضت حرباً', wars >= 1],
      ['تعمير', 'مشروع قيد الإنشاء', (S.build || []).length >= 1]
    ];
    return list;
  }

  function bootScreen() {
    var tips = ['الشعبية تتحرك بالغذاء والطاقة قبل أي شيء.',
      'نقطة أمر واحدة في الشهر تستاهل أكثر من غيرها.',
      'الإمداد ينقص كل شهر — اشترِ وقوداً قبل الحرب.',
      'شبكة التجسس تكشف أرقام الخصوم.',
      'الاضطراب فوق 70 يولّد تنظيمات مسلحة.'];
    var ov = document.createElement('div');
    ov.id = 'boot';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 40%,#1d3350,#0b1420 70%);color:#ece0c6;font-family:inherit';
    ov.innerHTML = '<div style="font-size:34px;font-weight:900;color:#d4af5a;letter-spacing:2px">دولة</div>' +
      '<div style="width:280px;height:10px;border:2px solid #d4af5a;border-radius:6px;overflow:hidden;background:#0b1420">' +
      '<i id="bootbar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#8a6c22,#d4af5a);transition:width 1s linear"></i></div>' +
      '<div id="boottip" style="font-size:14px;opacity:.85;max-width:340px;text-align:center">' + tips[Math.floor(Math.random() * tips.length)] + '</div>';
    document.body.appendChild(ov);
    setTimeout(fitBoot, 30); setTimeout(fitBoot, 600); setTimeout(fitBoot, 1800);
    setTimeout(function () { var b = document.getElementById('bootbar'); if (b) b.style.width = '100%'; }, 60);
    setTimeout(function () { startScreen(ov); }, 1150);
  }

  function startScreen(ov) {
    var seen = false;
    try { seen = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
    var cur = (G.state() && G.state().me) || 'EG';
    var sel = cur;
    var bm = document.querySelector('.basemap');
    var mapUrl = bm ? getComputedStyle(bm).backgroundImage : 'none';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;display:block;color:#ece0c6;font-family:inherit;' +
      'background:linear-gradient(180deg,rgba(7,14,24,.80) 0%,rgba(9,18,30,.90) 60%,rgba(6,11,19,.97) 100%),' + mapUrl + ' center/cover no-repeat,#08111c';
    var css = '<style>' +
      '#boot .wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px 12px 20px;box-sizing:border-box}' +
      '#boot .ttl{font-size:clamp(40px,min(8vw,9vh),66px);font-weight:900;line-height:1;color:#e2bd62;letter-spacing:3px;text-shadow:0 2px 0 #6d531a,0 6px 26px rgba(212,175,90,.35)}' +
      '#boot .orn{display:flex;align-items:center;gap:10px;width:min(360px,70vw)}' +
      '#boot .orn i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#b8902f,transparent)}' +
      '#boot .orn b{width:9px;height:9px;transform:rotate(45deg);background:#d4af5a;display:block}' +
      '#boot .fl{font-size:clamp(14px,2.2vw,18px);color:#cdbf9f;text-align:center;max-width:520px;line-height:1.7}' +
      '#boot .grid{display:grid;grid-template-columns:repeat(7,auto);gap:12px 12px;justify-content:center;margin-top:6px;padding-top:12px}' +
      '@media (max-width:820px){#boot .grid{grid-template-columns:repeat(5,auto);gap:10px 8px}}@media (max-width:560px){#boot .grid{grid-template-columns:repeat(4,auto)}}' +
      '#boot .sw{filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));transition:transform .18s ease,filter .18s ease}' +
      '#boot .sw.on{transform:translateY(-10px) scale(1.07);filter:drop-shadow(0 0 14px rgba(226,189,98,.55)) drop-shadow(0 10px 12px rgba(0,0,0,.5))}' +
      '#boot .sh{display:block;width:var(--w);height:calc(var(--w)*1.24);padding:0;border:0;cursor:pointer;font-family:inherit;color:inherit;' +
      'clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);background:linear-gradient(180deg,#7b6430,#3d3320 70%,#2a2415)}' +
      '#boot .sw.on .sh{background:linear-gradient(180deg,#f3dc95,#d4af5a 45%,#8a6c22)}' +
      '#boot .sh .in{position:absolute;inset:3px;clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);' +
      'background:linear-gradient(180deg,#1a2c45,#0e1a2c 75%,#0a1320);display:flex;flex-direction:column;align-items:center;padding-top:calc(var(--w)*.13);gap:calc(var(--w)*.07);box-sizing:border-box}' +
      '#boot .sw.on .sh .in{background:linear-gradient(180deg,#2a4166,#15253d 75%,#0e1a2c)}' +
      '#boot .sh{position:relative}' +
      '#boot .sh img{width:calc(var(--w)*.5);height:calc(var(--w)*.5);border-radius:50%;object-fit:cover;border:2px solid #8a6c22;box-shadow:0 2px 6px rgba(0,0,0,.5)}' +
      '#boot .sw.on .sh img{border-color:#f0dca0}' +
      '#boot .sh span{font-size:calc(var(--w)*.15);font-weight:800;color:#a9b4c2;white-space:nowrap}' +
      '#boot .sw.on .sh span{color:#f3dc95}' +
      '#boot .info{min-height:24px;font-size:14px;color:#b9ad8e;text-align:center}' +
      '#boot .info b{color:#e2bd62}' +
      '#boot .go{margin-top:2px;background:linear-gradient(180deg,#f3dc95,#d4af5a 55%,#a07c26);border:2px solid #fff0c0;border-radius:12px;padding:12px 44px;font-weight:900;color:#2b2118;font-family:inherit;font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 18px rgba(212,175,90,.25)}' +
      '#boot{--w:clamp(64px,min(9.6vw,13vh),104px)}' +
      '</style>';
    function infoFor(iso) {
      var c = G.stats ? G.stats(iso) : (D.C[iso] || {});
      var st = (G.state() && G.state().me === iso) ? null : null;
      return '<b>' + G.nameOf(iso) + '</b> · سكان ' + Math.round(c.pop) + ' مليون · جيش ' + Math.round(c.army) + ' ألف · ميزانية ' + Math.round(c.budget) + ' مليار';
    }
    function shield(iso) {
window.UI = (function () {
  var D = window.DATA, MD = window.MAPDATA, G = window.G, ico = D.ico;
  var stage, ui, svgEl, cardEl, sheetEl, toastEl, pauseEl;
  var curPanel = null, curCard = null, pendingWar = null, scale = 1, cardPos = null, mapwrap = null;

  var AVATAR = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#6d7c59"/><stop offset="1" stop-color="#26301e"/></linearGradient>' +
    '<linearGradient id="un" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525e3f"/><stop offset="1" stop-color="#2b3323"/></linearGradient>' +
    '<radialGradient id="hd" cx="0.38" cy="0.32" r="0.85"><stop offset="0" stop-color="#a9835f"/><stop offset="0.55" stop-color="#7d5c41"/><stop offset="1" stop-color="#3d2c1f"/></radialGradient></defs>' +
    '<rect width="100" height="100" fill="url(#bg)"/>' +
    '<path d="M2 100c3-20 21-28 48-28s45 8 48 28z" fill="url(#un)"/>' +
    '<path d="M42 60h16v13H42z" fill="#5c4534"/>' +
    '<ellipse cx="50" cy="43" rx="17.5" ry="20.5" fill="url(#hd)"/>' +
    '<path d="M31.5 40c0-12.5 8-20.5 18.5-20.5S68.5 27.5 68.5 40c-5.5-6.5-11-9-18.5-9s-13 2.5-18.5 9z" fill="#2f3726"/>' +
    '<path d="M29.5 41.5h41l-3-5.5h-35z" fill="#1f2619"/>' +
    '<path d="M33 46c10-3 24-3 34 0v-6H33z" fill="#000" opacity=".22"/>' +
    '<path d="M35 67c4.5-3 9.5-4.5 15-4.5s10.5 1.5 15 4.5" stroke="#93a06f" stroke-width="1.5" fill="none" opacity=".75"/>' +
    '<path d="M50 63v9" stroke="#8d7b4d" stroke-width="1.6"/>' +
    '<circle cx="43" cy="79" r="1.7" fill="#c8a44e"/><circle cx="50" cy="81.5" r="1.7" fill="#c8a44e"/><circle cx="57" cy="79" r="1.7" fill="#c8a44e"/></svg>';

  var BOTTOMS = [
    { id: 'stats', icon: 'pie', style: 'left:6px;bottom:186px;width:96px;height:96px', label: 'الإحصائيات' },
    { id: 'war', icon: 'warn', style: 'left:96px;bottom:176px;width:86px;height:86px', label: 'الحرب' },
    { id: 'menu', icon: 'menu', style: 'left:14px;bottom:26px;width:104px;height:104px', label: 'القائمة' },
    { id: 'trade', icon: 'boot', style: 'left:128px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التجارة' },
    { id: 'reports', icon: 'book', style: 'left:230px;bottom:34px;width:94px;height:94px', cls: 'sm', label: 'التقارير' },
    { id: 'diplo', icon: 'chat', style: 'left:332px;bottom:42px;width:84px;height:84px', cls: 'sm', label: 'الدبلوماسية' },
    { id: 'pop', icon: 'smile', style: 'left:876px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الشعبية' },
    { id: 'embargo', icon: 'gem', style: 'left:974px;bottom:24px;width:88px;height:88px', cls: 'sm', label: 'الحظر' },
    { id: 'countries', icon: 'pin', style: 'right:352px;bottom:34px;width:88px;height:88px', cls: 'sm', label: 'الدول' },
    { id: 'pause', icon: 'pause', style: 'right:150px;bottom:196px;width:88px;height:88px', label: 'إيقاف' },
    { id: 'endmonth', icon: 'ff', style: 'right:26px;bottom:196px;width:88px;height:88px', label: 'إنهاء الشهر', pulse: true },
    { id: 'play', icon: 'play', style: 'right:150px;bottom:96px;width:96px;height:96px', label: 'متابعة' },
    { id: 'ministries', icon: 'build', style: 'right:26px;bottom:96px;width:96px;height:96px', label: 'الوزارات' }
  ];

  var STRIP = [
    { icon: 'wheat', label: 'الغذاء', key: 'food' },
    { icon: 'bolt', label: 'الطاقة', key: 'energy' },
    { icon: 'build', label: 'الصناعة', key: 'industry' },
    { icon: 'coin', label: 'الميزانية', key: 'budget' },
    { icon: 'heart', label: 'الشعبية', key: 'popularity' },
    { icon: 'shield', label: 'الجيش', key: 'army' }
  ];

  function grp(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtB(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'T'; return (Math.abs(n) >= 100 ? grp(Math.round(n)) : n.toFixed(1)) + 'B'; }
  function fmtK(n) { if (n >= 1000) return (n / 1000).toFixed(2) + 'M'; return grp(Math.round(n)) + 'k'; }
  function num(n) { return grp(Math.round(n)); }
  function monthName(m) { return D.MONTHS[(m - 1) % 12]; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ------------------------------- بناء الشريط ------------------------------- */
  function hashIso(iso) { var h = 0; for (var i = 0; i < iso.length; i++) h = (h * 53 + iso.charCodeAt(i)) % 360; return h; }

  function portrait(iso, size) {
    var hue = hashIso(iso);
    var c1 = 'hsl(' + hue + ',32%,34%)', c2 = 'hsl(' + ((hue + 40) % 360) + ',38%,16%)';
    var skin = ['#a9835f', '#8d6a4a', '#c39b74'][hue % 3];
    var s = size || 44;
    return '<svg class="portrait" width="' + s + '" height="' + s + '" viewBox="0 0 100 100">' +
      '<defs><linearGradient id="pb' + hue + '" x1="0" y1="0" x2="0.4" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<radialGradient id="ph' + hue + '" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="' + skin + '"/>' +
      '<stop offset="1" stop-color="#3a2a1e"/></radialGradient></defs>' +
      '<rect width="100" height="100" fill="url(#pb' + hue + ')"/>' +
      '<circle cx="50" cy="40" r="21" fill="url(#ph' + hue + ')"/>' +
      '<path d="M18 100 q32 -34 64 0 z" fill="#2b2b2b"/>' +
      '<path d="M44 100 q6 -26 12 0 z" fill="#d4af5a" opacity=".85"/>' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="#d4af5a" stroke-width="3" opacity=".75"/></svg>';
  }

  function landmark(iso) {
    var shapes = {
      EG: '<path d="M6 34 L26 8 L46 34 Z M40 34 L56 16 L72 34 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      SA: '<rect x="30" y="6" width="14" height="34" fill="#5b4a2c"/><rect x="26" y="18" width="22" height="6" fill="#5b4a2c"/><rect x="52" y="14" width="10" height="26" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      TR: '<circle cx="40" cy="24" r="12" fill="#5b4a2c"/><rect x="60" y="4" width="7" height="36" fill="#5b4a2c"/><path d="M60 10 L67 4 L67 12 Z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      AE: '<path d="M40 40 L46 6 L52 40 Z" fill="#5b4a2c"/><rect x="60" y="16" width="12" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>',
      IQ: '<path d="M20 40 q10 -30 22 -14 q10 12 22 -6 l6 20 z" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>'
    };
    var d = shapes[iso] || '<rect x="14" y="20" width="14" height="20" fill="#5b4a2c"/><rect x="34" y="12" width="12" height="28" fill="#5b4a2c"/><rect x="52" y="24" width="16" height="16" fill="#5b4a2c"/><rect x="74" y="16" width="10" height="24" fill="#5b4a2c"/><rect x="0" y="34" width="100" height="6" fill="#5b4a2c"/>';
    return '<svg class="lmark" viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="34" opacity=".22">' + d + '</svg>';
  }

  function evtIcon(tone) {
    var c = tone === 'bad' ? '#b04a3a' : (tone === 'good' ? '#7a9a5a' : '#c8a24a');
    if (tone === 'bad') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 26 L11 12 L18 26 Z" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="22" cy="9" r="4" fill="none" stroke="' + c + '" stroke-width="2"/><path d="M22 4 v-2 M27 9 h2" stroke="' + c + '" stroke-width="2"/></svg>';
    if (tone === 'good') return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M5 15 l7 8 l13 -16" fill="none" stroke="' + c + '" stroke-width="3"/></svg>';
    return '<svg width="30" height="30" viewBox="0 0 30 30"><path d="M3 18 l8 -6 l6 4 l10 -8" fill="none" stroke="' + c + '" stroke-width="2"/><circle cx="11" cy="12" r="2.4" fill="' + c + '"/><circle cx="19" cy="16" r="2.4" fill="' + c + '"/></svg>';
  }

  function achList() {
    var S = G.state();
    var wars = Object.keys(S.d.war).length, allies = Object.keys(S.d.ally).length;
    var list = [
      ['أول شهر', 'أنهيت شهراً كاملاً', S.reports.length >= 1],
      ['سنة حكم', 'عشرة أشهر في السلطة', S.turn >= 10],
      ['جيش كبير', 'الجيش 600 ألف', S.res.army >= 600],
      ['محبوب', 'الشعبية 80%', S.res.popularity >= 80],
      ['بلا دين', 'سدّدت الدين', S.debt <= 0],
      ['ردع نووي', 'أكملت البرنامج النووي', S.nuke.stage >= 3],
      ['حليف', 'تحالف مع دولة', allies >= 1],
      ['جاسوس', 'شبكة تجسس المستوى 3', S.spy.level >= 3],
      ['ثروة', 'الميزانية 150 مليار', S.res.budget >= 150],
      ['استقرار', 'الاضطراب أقل من 10', S.unrest < 10],
      ['حرب', 'خضت حرباً', wars >= 1],
      ['تعمير', 'مشروع قيد الإنشاء', (S.build || []).length >= 1]
    ];
    return list;
  }

  function bootScreen() {
    var tips = ['الشعبية تتحرك بالغذاء والطاقة قبل أي شيء.',
      'نقطة أمر واحدة في الشهر تستاهل أكثر من غيرها.',
      'الإمداد ينقص كل شهر — اشترِ وقوداً قبل الحرب.',
      'شبكة التجسس تكشف أرقام الخصوم.',
      'الاضطراب فوق 70 يولّد تنظيمات مسلحة.'];
    var ov = document.createElement('div');
    ov.id = 'boot';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 40%,#1d3350,#0b1420 70%);color:#ece0c6;font-family:inherit';
    ov.innerHTML = '<div style="font-size:34px;font-weight:900;color:#d4af5a;letter-spacing:2px">دولة</div>' +
      '<div style="width:280px;height:10px;border:2px solid #d4af5a;border-radius:6px;overflow:hidden;background:#0b1420">' +
      '<i id="bootbar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#8a6c22,#d4af5a);transition:width 1s linear"></i></div>' +
      '<div id="boottip" style="font-size:14px;opacity:.85;max-width:340px;text-align:center">' + tips[Math.floor(Math.random() * tips.length)] + '</div>';
    document.body.appendChild(ov);
    setTimeout(fitBoot, 30); setTimeout(fitBoot, 600); setTimeout(fitBoot, 1800);
    setTimeout(function () { var b = document.getElementById('bootbar'); if (b) b.style.width = '100%'; }, 60);
    setTimeout(function () { startScreen(ov); }, 1150);
  }

  function startScreen(ov) {
    var seen = false;
    try { seen = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
    var cur = (G.state() && G.state().me) || 'EG';
    var sel = cur;
    var bm = document.querySelector('.basemap');
    var mapUrl = bm ? getComputedStyle(bm).backgroundImage : 'none';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;display:block;color:#ece0c6;font-family:inherit;' +
      'background:linear-gradient(180deg,rgba(7,14,24,.80) 0%,rgba(9,18,30,.90) 60%,rgba(6,11,19,.97) 100%),' + mapUrl + ' center/cover no-repeat,#08111c';
    var css = '<style>' +
      '#boot .wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px 12px 20px;box-sizing:border-box}' +
      '#boot .ttl{font-size:clamp(40px,min(8vw,9vh),66px);font-weight:900;line-height:1;color:#e2bd62;letter-spacing:3px;text-shadow:0 2px 0 #6d531a,0 6px 26px rgba(212,175,90,.35)}' +
      '#boot .orn{display:flex;align-items:center;gap:10px;width:min(360px,70vw)}' +
      '#boot .orn i{flex:1;height:2px;background:linear-gradient(90deg,transparent,#b8902f,transparent)}' +
      '#boot .orn b{width:9px;height:9px;transform:rotate(45deg);background:#d4af5a;display:block}' +
      '#boot .fl{font-size:clamp(14px,2.2vw,18px);color:#cdbf9f;text-align:center;max-width:520px;line-height:1.7}' +
      '#boot .grid{display:grid;grid-template-columns:repeat(7,auto);gap:12px 12px;justify-content:center;margin-top:6px;padding-top:12px}' +
      '@media (max-width:820px){#boot .grid{grid-template-columns:repeat(5,auto);gap:10px 8px}}@media (max-width:560px){#boot .grid{grid-template-columns:repeat(4,auto)}}' +
      '#boot .sw{filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));transition:transform .18s ease,filter .18s ease}' +
      '#boot .sw.on{transform:translateY(-10px) scale(1.07);filter:drop-shadow(0 0 14px rgba(226,189,98,.55)) drop-shadow(0 10px 12px rgba(0,0,0,.5))}' +
      '#boot .sh{display:block;width:var(--w);height:calc(var(--w)*1.24);padding:0;border:0;cursor:pointer;font-family:inherit;color:inherit;' +
      'clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);background:linear-gradient(180deg,#7b6430,#3d3320 70%,#2a2415)}' +
      '#boot .sw.on .sh{background:linear-gradient(180deg,#f3dc95,#d4af5a 45%,#8a6c22)}' +
      '#boot .sh .in{position:absolute;inset:3px;clip-path:polygon(0 0,100% 0,100% 70%,50% 100%,0 70%);' +
      'background:linear-gradient(180deg,#1a2c45,#0e1a2c 75%,#0a1320);display:flex;flex-direction:column;align-items:center;padding-top:calc(var(--w)*.13);gap:calc(var(--w)*.07);box-sizing:border-box}' +
      '#boot .sw.on .sh .in{background:linear-gradient(180deg,#2a4166,#15253d 75%,#0e1a2c)}' +
      '#boot .sh{position:relative}' +
      '#boot .sh img{width:calc(var(--w)*.5);height:calc(var(--w)*.5);border-radius:50%;object-fit:cover;border:2px solid #8a6c22;box-shadow:0 2px 6px rgba(0,0,0,.5)}' +
      '#boot .sw.on .sh img{border-color:#f0dca0}' +
      '#boot .sh span{font-size:calc(var(--w)*.15);font-weight:800;color:#a9b4c2;white-space:nowrap}' +
      '#boot .sw.on .sh span{color:#f3dc95}' +
      '#boot .info{min-height:24px;font-size:14px;color:#b9ad8e;text-align:center}' +
      '#boot .info b{color:#e2bd62}' +
      '#boot .go{margin-top:2px;background:linear-gradient(180deg,#f3dc95,#d4af5a 55%,#a07c26);border:2px solid #fff0c0;border-radius:12px;padding:12px 44px;font-weight:900;color:#2b2118;font-family:inherit;font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 18px rgba(212,175,90,.25)}' +
      '#boot{--w:clamp(64px,min(9.6vw,13vh),104px)}' +
      '</style>';
    function infoFor(iso) {
      var c = G.stats ? G.stats(iso) : (D.C[iso] || {});
      var st = (G.state() && G.state().me === iso) ? null : null;
      return '<b>' + G.nameOf(iso) + '</b> · سكان ' + Math.round(c.pop) + ' مليون · جيش ' + Math.round(c.army) + ' ألف · ميزانية ' + Math.round(c.budget) + ' مليار';
    }
    function shield(iso) {
      var on = iso === sel;
      return '<div class="sw' + (on ? ' on' : '') + '" data-sw="' + iso + '"><button class="sh" data-boot="' + iso + '" aria-label="' + G.nameOf(iso) + '">' +
        '<div class="in"><img src="' + G.flag(iso) + '" alt=""><span>' + G.nameOf(iso) + '</span></div></button></div>';
    }
    ov.innerHTML = css + '<div class="wrap">' +
      '<div class="ttl">دولة</div>' +
      '<div class="orn"><i></i><b></b><i></i></div>' +
      '<div class="fl">يناير 2027. الخزينة في يدك، والشعب يراقب كل قرار.<br>اختر الدولة التي ستحكمها.</div>' +
      '<div class="grid">' + D.PLAY.map(shield).join('') + '</div>' +
      '<div class="info" id="bootinfo">' + infoFor(sel) + '</div>' +
      '<button class="go" data-boot="go">ابدأ الحكم</button></div>';
    ov.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-boot]') : null;
      if (!b) return;
      var v = b.getAttribute('data-boot');
      if (v === 'go') {
        if (sel !== cur) {
          G.reset(sel);
          try { sessionStorage.setItem('dawla.skipboot', '1'); } catch (e2) {}
          location.reload();
          return;
        }
        ov.remove();
        if (!seen) setTimeout(function () { showTour(0); }, 300);
        return;
      }
      if (D.PLAY.indexOf(v) < 0) return;
      sel = v;
      var all = ov.querySelectorAll('.sw');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i].getAttribute('data-sw') === v);
      document.getElementById('bootinfo').innerHTML = infoFor(v);
    });
    fitBoot();
    setTimeout(fitBoot, 120);
  }

  function chrome() {
    var h = '';
    h += '<header class="topbar"></header>';
    h += '<div class="ava-wrap"><div class="ava">' + AVATAR + '</div></div>';
    h += '<div class="vip"><b id="v-lvl">المستوى 1</b><div class="lvl"><i id="v-lvlbar" style="width:33%"></i></div></div>';
    h += '<div class="gemdot">' + ico('gem') + '</div>';
    h += '<div class="res">' +
      '<div class="resi">' + ico('coin', 'coin') + '<span id="v-budget">0</span><span class="delta" id="d-budget"></span></div>' +
      '<div class="resi">' + ico('heart', 'heart') + '<span id="v-pop">0</span><span class="delta" id="d-pop"></span></div>' +
      '<div class="resi">' + ico('star', 'star') + '<span id="v-orders">3/3</span></div>' +
      '</div>';
    h += '<div class="topright-btns"><button class="tb" data-panel="stats">' + ico('coin') + '</button>' +
      '<button class="tb blue" id="btn-help">' + ico('info') + '</button></div>';
    h += '<div class="cflag" style="background-image:url(' + G.flag(G.state().me) + ')"></div>';
    h += '<div class="stats">' +
      '<div class="chip">' + ico('people') + '<b id="v-people">0</b><em id="d-people"></em></div>' +
      '<div class="chip">' + ico('shield') + '<b id="v-army">0</b><em id="d-army"></em></div>' +
      '</div>';
    h += '<div class="strip" id="strip"></div>';
    h += '<button class="btn gift" data-panel="aid">' + ico('gift') + '</button>';
    h += '<button class="btn newsbtn" data-panel="news">' + ico('news') + '</button>';
    BOTTOMS.forEach(function (b) {
      h += '<button class="btn ' + (b.cls || '') + (b.pulse ? ' pulse' : '') + '" data-panel="' + b.id + '" ' +
        'style="' + b.style + '">' + ico(b.icon) + '<span class="lbl">' + b.label + '</span></button>';
    });
    h += '<div class="dateplate"><b id="v-date">01.01.2027</b><span id="v-month">الشهر 1</span></div>';
    ui.innerHTML = h;

    var st = '';
    STRIP.forEach(function (s) {
      st += '<span class="pitem" id="strip-' + s.key + '">' + ico(s.icon, 'pi ' + s.icon) +
        '<b>' + s.label + '</b><i id="sv-' + s.key + '">0</i></span>';
    });
    document.getElementById('strip').innerHTML = st;
  }

  /* ------------------------------- تحديث القيم ------------------------------- */
  var PREV = {};
  function numval(t) { return parseFloat(String(t).replace(/[^0-9.-]/g, '')) || 0; }
  function flash(id, txt, el) {
    if (PREV[id] === undefined) { PREV[id] = txt; return; }
    if (PREV[id] === txt) return;
    var up = numval(txt) >= numval(PREV[id]);
    PREV[id] = txt;
    if (!el) return;
    el.classList.remove('flash-up', 'flash-dn');
    void el.offsetWidth;
    el.classList.add(up ? 'flash-up' : 'flash-dn');
    setTimeout(function () { el.classList.remove('flash-up', 'flash-dn'); }, 800);
  }

  function refresh() {
    var S = G.state();
    var eb = document.getElementById('v-budget'), ep = document.getElementById('v-pop');
    eb.textContent = fmtB(S.res.budget); flash('budget', fmtB(S.res.budget), eb);
    ep.textContent = num(S.res.popularity); flash('pop', num(S.res.popularity), ep);
    document.getElementById('v-orders').textContent = S.orders + '/' + S.maxOrders;
    document.getElementById('v-people').textContent = S.pop.toFixed(1) + 'M';
    document.getElementById('v-army').textContent = fmtK(S.res.army);
    document.getElementById('v-date').textContent = '01.' + pad(S.m) + '.' + S.y;
    document.getElementById('v-month').textContent = 'الشهر ' + (S.turn + 1);
    var lvl = 1 + Math.floor(S.turn / 3);
    document.getElementById('v-lvl').textContent = 'المستوى ' + lvl;
    document.getElementById('v-lvlbar').style.width = (25 + (S.turn % 3) * 25) + '%';

    var db = document.getElementById('d-budget'), dp = document.getElementById('d-pop');
    db.textContent = ''; dp.textContent = '';
    if (S.last && S.last.lines) {
      var bl = S.last.lines[0], pl = S.last.lines[5];
      if (bl) { db.textContent = bl.v; db.className = 'delta' + (bl.tone === 'dn' ? ' down' : ''); }
      if (pl) { dp.textContent = pl.v; dp.className = 'delta' + (pl.tone === 'dn' ? ' down' : ''); }
    }
    document.getElementById('d-people').textContent = '+' + Math.round(S.pop * 0.009 * 10) / 10;
    document.getElementById('d-army').textContent = S.last ? (S.last.lines[4] ? S.last.lines[4].v : '') : '';

    STRIP.forEach(function (s) {
      var v = S.res[s.key];
      var el = document.getElementById('sv-' + s.key);
      var txt = s.key === 'budget' ? fmtB(v) : (s.key === 'army' ? fmtK(v) : num(v));
      el.textContent = txt;
      var p = document.getElementById('strip-' + s.key);
      if (s.key === 'budget' || s.key === 'army') { p.classList.remove('low'); return; }
      if (v < 30) p.classList.add('low'); else p.classList.remove('low');
    });
    // الخريطة: تمييز الأعداء والحلفاء
    if (svgEl) {
      var paths = svgEl.querySelectorAll('path.c');
      for (var i = 0; i < paths.length; i++) {
        var iso = paths[i].getAttribute('data-iso');
        paths[i].classList.toggle('hostile', !!S.d.war[iso]);
        paths[i].classList.toggle('sel', curCard === iso);
        if (S.heat) {
          var hv = iso === S.me ? (100 - S.unrest) : (S.rel[iso] == null ? 50 : S.rel[iso]);
          paths[i].style.fill = hv >= 60 ? 'rgba(126,178,98,0.55)' : (hv >= 35 ? 'rgba(226,186,80,0.55)' : 'rgba(190,78,62,0.55)');
        } else if (paths[i].style.fill) {
          paths[i].style.fill = '';
        }
      }
    }
  }


  /* ------------------------------- تحريك وتكبير الخريطة ------------------------------- */
  var mz = { x: 0, y: 0, k: 1 }, ptrs = {}, pinch = null, dragMoved = false;

  function applyMap() {
    if (!mapwrap) return;
    mapwrap.style.transform = 'translate(' + mz.x.toFixed(1) + 'px,' + mz.y.toFixed(1) + 'px) scale(' + mz.k.toFixed(3) + ')';
    if (mapwrap.__k !== mz.k) { mapwrap.__k = mz.k; scaleLabels(mz.k); }
  }


  /* اظهار الاسماء تدريجيا: البلد والجار والكبار اولا، والبقية مع التكبير */
  var dctx = null;
  function declutter(k) {
    if (!svgEl) return;
    var i, j;
    var s = window.innerWidth / 1920;
    var FS = window.FSZ || {};

    /* لا أعلام على الخريطة */
    var gs = svgEl.querySelectorAll('g[data-iso]');
    for (i = 0; i < gs.length; i++) gs[i].style.display = 'none';

    /* اسم واحد لكل دولة، وحجمه يتبع مساحة الدولة */
    var ts = svgEl.querySelectorAll('text.lh, text.lt');
    var byIso = {}, order = [];
    for (i = 0; i < ts.length; i++) {
      var t = ts[i];
      var iso = t.getAttribute('data-iso') || '';
      var isLt = /\blt\b/.test(t.getAttribute('class') || '');
      var x = parseFloat(t.getAttribute('x')), y = parseFloat(t.getAttribute('y'));
      if (isNaN(x) || isNaN(y)) continue;
      var cur = byIso[iso];
      if (!cur) { byIso[iso] = { t: t, lt: isLt, x: x, y: y }; order.push(iso); }
      else if (isLt && !cur.lt) { cur.t.style.display = 'none'; byIso[iso] = { t: t, lt: true, x: x, y: y }; }
      else { t.style.display = 'none'; }
    }
    var list = [];
    for (i = 0; i < order.length; i++) {
      var L0 = byIso[order[i]];
      var fs = FS[order[i]] || 10.5;
      var fm = fs / Math.max(0.4, k * s);
      list.push({ t: L0.t, iso: order[i], x: L0.x, y: L0.y, fs: fs,
        w: fm * 0.60 * (L0.t.textContent || '').length, h: fm * 1.12 });
    }
    list.sort(function (a, b) { return b.fs - a.fs; });
    var placed = [];
    for (i = 0; i < list.length; i++) {
      var L = list[i], ok = true;
      for (j = 0; j < placed.length && ok; j++) {
        var P = placed[j];
        if (Math.abs(L.x - P.x) < (L.w + P.w) / 2 + 0.8 &&
            Math.abs(L.y - P.y) < (L.h + P.h) / 2 + 0.6) ok = false;
      }
      L.t.style.display = ok ? '' : 'none';
      if (ok) { L.t.__fsz = L.fs; placed.push(L); }
    }
  }

  /* حجم اسم الدولة ثابت على الشاشة: يُحسب مرة من مساحة الدولة، ولا يتغير مع تكبير الكاميرا */
  function scaleLabels(k) {
    if (!svgEl) return;
    var s = window.innerWidth / 1920;
    var tx = svgEl.querySelectorAll('text.lh, text.lt');
    if (svgEl.__medF === undefined) {
      var arr = [], i;
      for (i = 0; i < tx.length; i++) arr.push(parseFloat(tx[i].getAttribute('font-size')) || 0);
      arr.sort(function (a, b) { return a - b; });
      svgEl.__medF = arr.length ? arr[Math.floor(arr.length / 2)] : 0;
    }
    declutter(k);
    var fac = (svgEl.__medF * s >= 8) ? 1 : (svgEl.__medF * s > 0 ? 12 / (svgEl.__medF * s) : 1);
    fac = Math.max(1, Math.min(3, fac));
    for (var j = 0; j < tx.length; j++) {
      var el = tx[j];
      if (el.__f === undefined) el.__f = parseFloat(el.getAttribute('font-size')) || 0;
      if (el.__fsz) { el.setAttribute('font-size', (el.__fsz / (k * s)).toFixed(2)); continue; }
      var px = el.__f * s * fac;
      if (fac > 1) px = Math.min(24, px);
      el.setAttribute('font-size', (px / (k * s)).toFixed(2));
    }
  }
  function clampMap() {
    mz.k = Math.min(4.5, Math.max(1, mz.k));
    if (mz.k <= 1.001) { mz.k = 1; mz.x = 0; mz.y = 0; return; }
    mz.x = Math.min(0, Math.max(1920 - 1920 * mz.k, mz.x));
    mz.y = Math.min(0, Math.max(1080 - 1080 * mz.k, mz.y));
  }
  function zoomAt(px, py, nk) {
    nk = Math.min(4.5, Math.max(1, nk));
    mz.x = px - (px - mz.x) * (nk / mz.k);
    mz.y = py - (py - mz.y) * (nk / mz.k);
    mz.k = nk;
    clampMap(); applyMap();
  }
  function bindMap() {
    function pt(e) { var r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; }
    mapwrap.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      dragMoved = false;
      var ks = Object.keys(ptrs);
      if (ks.length === 2) {
        var a = ptrs[ks[0]], b = ptrs[ks[1]];
        var m = pt({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: mz.k, mx: m.x, my: m.y, x: mz.x, y: mz.y };
      }
      try { mapwrap.setPointerCapture(e.pointerId); } catch (err) {}
    });
    mapwrap.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      var prev = ptrs[e.pointerId];
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ks = Object.keys(ptrs);
      if (ks.length >= 2 && pinch) {
        var a = ptrs[ks[0]], b = ptrs[ks[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        mz.k = pinch.k; mz.x = pinch.x; mz.y = pinch.y;
        zoomAt(pinch.mx, pinch.my, pinch.k * (d / Math.max(1, pinch.d)));
        dragMoved = true;
      } else if (ks.length === 1) {
        var dx = (e.clientX - prev.x) / scale, dy = (e.clientY - prev.y) / scale;
        if (Math.abs(dx) + Math.abs(dy) > 1.2) dragMoved = true;
        if (mz.k > 1) { mz.x += dx; mz.y += dy; clampMap(); applyMap(); }
      }
    });
    function up(e) { delete ptrs[e.pointerId]; if (Object.keys(ptrs).length < 2) pinch = null; }
    mapwrap.addEventListener('pointerup', up);
    mapwrap.addEventListener('pointercancel', up);
    mapwrap.addEventListener('pointerleave', up);
    mapwrap.addEventListener('wheel', function (e) {
      e.preventDefault();
      var p = pt(e);
      zoomAt(p.x, p.y, mz.k * (e.deltaY < 0 ? 1.14 : 0.88));
    }, { passive: false });
    mapwrap.addEventListener('dblclick', function (e) { e.preventDefault(); mz.k = 1; mz.x = 0; mz.y = 0; applyMap(); });
  }

  /* ------------------------------- الخريطة ------------------------------- */
  var VW = window.MAPVIEWS = window.MAPVIEWS || {};
  (function () {
    var m = window.MAPMETA || {};
    Object.keys(m).forEach(function (i) { if (!MD.meta[i]) MD.meta[i] = m[i]; });
  })();
  function loadView(vk, cb) {
    if (VW[vk]) { cb(); return; }
    var sc = document.createElement('script');
    sc.src = (window.VIEWFILES && window.VIEWFILES[vk]) || ('view-' + vk + '.js');
    sc.onload = cb;
    sc.onerror = function () { VW[vk] = { svg: MD.svg, img: '' }; cb(); };
    document.head.appendChild(sc);
  }
  function viewFor(iso) { return 'eu'; }
  function flagFix(svg) {
    return svg.replace(/assets\/flags\/([a-z]{2})\.png/g, function (m, i) { return G.flag(i) || m; });
  }
  function applyBasemap() {
    var vk = viewFor(G.state().me), bm = document.querySelector('.basemap');
    if (!bm) return;
    var img = vk === 'eu' ? (window.EUMAP || '') : (VW[vk] && VW[vk].img) || '';
    bm.style.backgroundImage = img ? "url('" + img + "')" : 'none';
  }
  function renderMapSvg() {
    var me = G.state().me, vk = viewFor(me), svg = MD.svg;
    if (vk !== 'eu' && !VW[vk]) { loadView(vk, renderMapSvg); return; }
    if (vk !== 'eu' && VW[vk]) svg = VW[vk].svg;
    applyBasemap();
    svg = flagFix(svg).replace(/class="c (me|pl)"/g, 'class="c pl"');
    svg = svg.replace(/class="c" data-iso="([A-Z]{2})"/g, function (m, i) { return D.PLAY.indexOf(i) >= 0 ? 'class="c pl" data-iso="' + i + '"' : m; });
    svg = svg.replace('class="c pl" data-iso="' + me + '"', 'class="c me" data-iso="' + me + '"');
    svgEl.innerHTML = svg;
    svgEl.__medF = undefined;
    scaleLabels(mz.k);
    frameHome(Math.max(620, Math.round(1920 * window.innerHeight / window.innerWidth)));
  }
  function buildMap() {
    renderMapSvg();
    svgEl.addEventListener('click', function (e) {
      if (dragMoved) { dragMoved = false; return; }
      var p = e.target.closest('path.c');
      if (!p) { closeCard(); return; }
      var iso = p.getAttribute('data-iso');
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / scale, y = (e.clientY - r.top) / scale;
      openCard(iso, x, y);
    });
  }

  /* ------------------------------- بطاقة الدولة ------------------------------- */
  function kv(k, v) { return '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>'; }

  function openCard(iso, x, y) {
    curCard = iso;
    if (x === undefined || x === null) { if (cardPos) { x = cardPos[0]; y = cardPos[1]; } else { x = 700; y = 560; } }
    else cardPos = [x, y];
    var S = G.state();
    var c = iso === S.me
      ? { pop: S.pop, army: S.res.army, budget: S.res.budget, food: S.res.food, energy: S.res.energy, industry: S.res.industry, popularity: S.res.popularity }
      : G.stats(iso);
    var r = iso === S.me ? 100 : G.rel(iso);
    var nm = G.nameOf(iso);
    var h = '<div class="ch" style="position:relative;overflow:hidden">' + landmark(iso) +
      '<img src="' + G.flag(iso) + '">' + portrait(iso, 34) +
      '<span class="nm">' + nm + '</span>' +
      '<button class="cls" data-close="card">×</button></div>';
    var file = iso === S.me ? null : (S.intel && S.intel[iso]);
    var approx = iso !== S.me && !file && S.spy && S.spy.level >= 3;
    function hid(v, fmt) {
      if (iso === S.me || file) return fmt(v);
      if (approx) return '~' + fmt(Math.round(v / 10) * 10);
      return '؟';
    }
    h += '<div class="grid">' +
      kv('السكان', hid(c.pop, function (v) { return v >= 100 ? Math.round(v) + 'M' : v.toFixed(1) + 'M'; })) +
      kv('الجيش', hid(c.army, fmtK)) +
      kv('الميزانية', hid(c.budget, fmtB)) +
      kv('الدين', hid(c.debt || 0, fmtB)) +
      kv('الغذاء', hid(c.food, num)) +
      kv('الطاقة', hid(c.energy, num)) +
      kv('الصناعة', hid(c.industry, num)) +
      '</div>';
    if (iso !== S.me && !file) {
      h += '<div class="note">' + (approx ? 'أرقام تقريبية من شبكة التجسس.' : 'الأرقام مخفية — أرسل عملية تجسس لكشفها.') + '</div>';
    }
    h += '<div class="rel"><div class="lb"><span>العلاقة مع مصر</span><span>' + num(r) + '</span></div>' +
      '<div class="bar"><i class="' + (r < 35 ? 'bad' : '') + '" style="width:' + Math.abs(r) + '%"></i></div></div>';
    if (iso === S.me) {
      h += '<div class="note">هذه دولتك. اختر دولة أخرى من الخريطة للتعامل معها.</div>';
    } else {
      var st = [];
      if (S.d.ally[iso]) st.push('<span class="tag">حليف</span>');
      if (S.d.pact[iso] && !S.d.ally[iso]) st.push('<span class="tag mid">ميثاق</span>');
      if (S.d.embargo[iso]) st.push('<span class="tag bad">حظر</span>');
      if (S.d.war[iso]) st.push('<span class="tag bad">حرب</span>');
      if (st.length) h += '<div class="note">' + st.join(' ') + '</div>';
      h += '<div class="acts">' +
        '<button data-a="embassy" data-iso="' + iso + '"' + (S.d.embassy[iso] ? ' disabled' : '') + '>' + (S.d.embassy[iso] ? 'سفارة ✓' : 'سفارة 3B') + '</button>' +
        '<button data-a="pact" data-iso="' + iso + '"' + (S.d.pact[iso] ? ' disabled' : '') + '>' + (S.d.pact[iso] ? 'ميثاق ✓' : 'ميثاق 5B') + '</button>' +
        '<button data-a="alliance" data-iso="' + iso + '"' + (S.d.ally[iso] ? ' disabled' : '') + '>' + (S.d.ally[iso] ? 'تحالف ✓' : 'تحالف 10B') + '</button>' +
        '<button data-a="embargo" data-iso="' + iso + '">' + (S.d.embargo[iso] ? 'رفع الحظر' : 'حظر') + '</button>' +
        '<button class="danger" data-a="war" data-iso="' + iso + '">' + (S.d.war[iso] ? 'وقف النار' : 'حرب') + '</button>' +
        '<button data-a="aid" data-iso="' + iso + '">طلب مساعدة</button>' +
        '</div>';
    }
    cardEl.innerHTML = h;
    cardEl.style.display = 'block';
    var w = 420, hh = cardEl.offsetHeight || 430;
    var cx = Math.max(12, Math.min(1920 - w - 12, x + 26));
    var cy = Math.max(122, Math.min(1080 - hh - 14, y - hh / 2));
    cardEl.style.left = cx + 'px';
    cardEl.style.top = cy + 'px';
    refresh();
  }
  function closeCard() {
    curCard = null; cardEl.style.display = 'none'; cardEl.innerHTML = '';
    refresh();
  }

  /* ------------------------------- اللوحات ------------------------------- */
  function sheet(title, sub, body, opts) {
    var S = G.state();
    var h = '<div class="hd"><button class="back" data-close="sheet">&#8594;</button><span class="t">' + title + '</span>' +
      (sub ? '<span class="sub">' + sub + '</span>' : '') +
      '<span class="ord">' + ico('star') + ' نقاط الأوامر: ' + S.orders + '/' + S.maxOrders + '</span>' +
      '<button class="cls" data-close="sheet">×</button></div>' +
      '<div class="bd">' + body + '</div>';
    sheetEl.innerHTML = h;
    sheetEl.classList.add('opening');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { sheetEl.classList.remove('opening'); });
    });
    var btns = document.querySelectorAll('#ui .btn[data-panel]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-panel') === curPanel);
    }
    sheetEl.style.display = 'flex';
    sheetEl.classList.toggle('wide', !!(opts && opts.wide));
  }
  function closeSheet() {
    curPanel = null; sheetEl.style.display = 'none'; sheetEl.innerHTML = '';
    var bs = document.querySelectorAll('#ui .btn[data-panel]');
    for (var i = 0; i < bs.length; i++) bs[i].classList.remove('active');
  }

  function relBar(r) {
    return '<div class="bar"><i class="' + (r < 35 ? 'bad' : '') + '" style="width:' + Math.abs(r) + '%"></i></div>';
  }

  var PANELS = {};

  PANELS.diplo = function () {
    var S = G.state();
    var list = ['SA', 'TR', 'IR', 'DZ', 'LY', 'SD', 'JO', 'AE', 'KW', 'QA', 'IQ', 'SY', 'MA', 'TN',
      'US', 'RU', 'CN', 'DE', 'FR', 'GB', 'IN', 'PK', 'ET', 'NG', 'ZA', 'BR', 'JP', 'IT', 'GR', 'IL'];
    var home = G.state().me;
    list = list.filter(function (v, i, a) { return a.indexOf(v) === i && v !== home; });
    list.sort(function (a, b) { return G.rel(b) - G.rel(a); });
    var body = '<div class="hint">كل أمر يكلّف نقطة أمر واحدة. العلاقة تفتح التحالفات وتغلق الحروب.</div>';
    list.forEach(function (iso) {
      var r = G.rel(iso);
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">العلاقة ' + num(r) + '</div></div>' +
        relBar(r) + '<div class="sp">' +
        '<button class="b" data-a="embassy" data-iso="' + iso + '"' + (S.d.embassy[iso] ? ' disabled' : '') + '>' + (S.d.embassy[iso] ? 'سفارة ✓' : 'سفارة') + '</button>' +
        '<button class="b" data-a="pact" data-iso="' + iso + '"' + (S.d.pact[iso] ? ' disabled' : '') + '>' + (S.d.pact[iso] ? 'ميثاق ✓' : 'ميثاق') + '</button>' +
        '<button class="b" data-a="alliance" data-iso="' + iso + '"' + (S.d.ally[iso] ? ' disabled' : '') + '>' + (S.d.ally[iso] ? 'تحالف ✓' : 'تحالف') + '</button>' +
        '<button class="b ghost" data-a="unvote" data-iso="' + iso + '">تصويت</button>' +
        '</div></div>';
    });
    sheet('الدبلوماسية', 'سفارات، مواثيق، تحالفات', body);
  };

  PANELS.trade = function () {
    var S = G.state();
    var body = '<div class="hint">الأسعار تتغيّر كل شهر. الشراء والبيع لا يكلّفان نقاط أوامر.</div>';
    body += '<div class="grid3">';
    D.GOODS.forEach(function (g) {
      var price = S.prices[g.id];
      var buy = Math.round(price * 0.055 * 10) / 10;
      var sell = Math.round(price * 0.045 * 10) / 10;
      body += '<div class="box"><h4>' + ico(g.icon) + ' ' + g.name + '</h4>' +
        '<div class="big">' + price + '</div><div class="s">مؤشر السعر • المخزون ' + num(S.res[g.res]) + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<button class="b" data-a="buy" data-iso="' + g.id + '">اشترِ (' + buy + 'B)</button>' +
        '<button class="b ghost" data-a="sell" data-iso="' + g.id + '">بِع (+' + sell + 'B)</button>' +
        '</div></div>';
    });
    body += '</div>';
    body += '<div class="box"><h4>حالة السوق</h4><div class="s">' +
      'الميزانية: ' + fmtB(S.res.budget) + ' • الغذاء: ' + num(S.res.food) +
      ' • الطاقة: ' + num(S.res.energy) + ' • الصناعة: ' + num(S.res.industry) + '</div></div>';
    sheet('التجارة', 'شراء وبيع بسعر الشهر', body);
  };

  PANELS.war = function () {
    var S = G.state();
    var mine = G.strength(G.state().me);
    var list = ['IL', 'IR', 'TR', 'LY', 'SD', 'ET', 'SY', 'IQ', 'SA', 'DZ', 'GR', 'PK', 'RU', 'US', 'CN', 'FR', 'GB', 'DE', 'IN', 'NG'];
    var body = '<div class="hint">الحرب تكلّف نقطتين. النتيجة تعتمد على قوة الجيش والصناعة والشعبية.</div>';
    list.forEach(function (iso) {
      if (iso === G.state().me) return;
      var th = G.strength(iso) * 1.22;
      var p = Math.round(mine / (mine + th) * 100);
      var ongoing = !!S.d.war[iso];
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">جيش ' + fmtK(G.stats(iso).army) + '</div></div>' +
        '<div class="m">فرصك ' + p + '%</div>' +
        '<div class="bar"><i class="' + (p < 45 ? 'bad' : 'gold') + '" style="width:' + p + '%"></i></div>' +
        '<div class="sp">' + (ongoing
          ? '<span class="tag bad">حرب</span><button class="b" data-a="peace" data-iso="' + iso + '">وقف النار</button>'
          : (pendingWar === iso
            ? '<button class="b danger" data-a="war" data-iso="' + iso + '">تأكيد الحرب</button><button class="b ghost" data-a="cancelwar">إلغاء</button>'
            : '<button class="b danger" data-a="askwar" data-iso="' + iso + '">أعلن الحرب</button>')) +
        '</div></div>';
    });
    sheet('الحرب', 'قارن القوة قبل أن تتحرك', body);
  };

  PANELS.ministries = function () {
    var S = G.state();
    var body = '<div class="hint">قرارات اقتصادية تكلّف نقطة أمر، ثم ترقيات الوزارات.</div>';
    body += '<div class="grid2">';
    body += '<div class="box"><h4>' + ico('scale') + ' معدل الضرائب</h4>' +
      '<div class="s">دخل أعلى مقابل شعبية أقل. الحالي: ' + ['منخفض', 'متوسط', 'مرتفع'][S.taxRate || 1] + '</div>' +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      [0, 1, 2].map(function (i) {
        return '<button class="b ' + ((S.taxRate || 1) === i ? 'on' : 'ghost') + '" data-a="tax" data-iso="' + i + '">' +
          ['منخفض', 'متوسط', 'مرتفع'][i] + '</button>';
      }).join('') + '</div></div>';
    body += '<div class="box"><h4>' + ico('bank') + ' البنك المركزي</h4>' +
      '<div class="s">الدين ' + fmtB(S.debt) + ' • الفائدة ' + (Math.round((S.loanRate || 0.012) * 1000) / 10) + '% شهرياً</div>' +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      '<button class="b" data-a="borrow">اقترض 25B</button>' +
      '<button class="b ghost" data-a="repay">سدّد 15B</button></div></div>';
    body += '</div><div class="grid2" style="margin-top:10px">';
    D.MIN.forEach(function (m) {
      var lv = S.min[m.id];
      var cost = m.cost + (lv - 1) * 4;
      body += '<div class="box"><h4>' + ico(m.icon) + ' ' + m.name + '</h4>' +
        '<div class="s">' + m.eff + '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-top:8px">' +
        '<span class="tag">المستوى ' + lv + '/3</span>' +
        (lv >= 3 ? '<span class="tag mid">مكتمل</span>'
          : '<button class="b" data-a="upgrade" data-iso="' + m.id + '">ترقية (' + cost + 'B)</button>') +
        '</div></div>';
    });
    body += '</div>';
    sheet('الوزارات', 'استثمار طويل المدى', body);
  };

  PANELS.reports = function () {
    var S = G.state();
    var body = '';
    if (!S.reports.length) body = '<div class="hint">لا توجد تقارير بعد — أنهِ الشهر لتظهر أولى التقارير.</div>';
    S.reports.slice(0, 8).forEach(function (r) {
      body += '<div class="evt"><div class="h">' + monthName(r.m) + ' ' + r.y + '</div>' +
        '<div class="d">' + r.event.h + ' — ' + r.event.d + '</div>' +
        '<div class="deltas">' + r.lines.map(function (l) {
          return '<span class="' + l.tone + '">' + l.t + ' ' + l.v + '</span>';
        }).join('') + '</div></div>';
    });
    sheet('التقارير', 'ما حدث في الدولة شهراً بشهر', body);
  };

  PANELS.stats = function () {
    var S = G.state();
    var m = S.min;
    var income = 4.0 + S.res.industry * 0.055 + m.trade * 0.9 + m.taxes * 1.3 - m.laws * 0.6 - Object.keys(S.d.embargo).length * 1.6;
    var expense = S.res.army * 0.0055 + 1.6 + (Object.keys(m).reduce(function (a, k) { return a + m[k]; }, 0) - 8) * 0.25 + Object.keys(S.d.war).length * 2.2;
    var body = '<div class="grid3">' +
      '<div class="box"><h4>الميزانية</h4><div class="big">' + fmtB(S.res.budget) + '</div><div class="s">دخل ' + income.toFixed(1) + ' • مصروف ' + expense.toFixed(1) + '</div></div>' +
      '<div class="box"><h4>الغذاء</h4><div class="big">' + num(S.res.food) + '</div><div class="s">إنتاج ' + (1.4 + m.production * 0.8).toFixed(1) + ' / استهلاك ' + (1.5 + S.pop / 120).toFixed(1) + '</div></div>' +
      '<div class="box"><h4>الطاقة</h4><div class="big">' + num(S.res.energy) + '</div><div class="s">إنتاج ' + (1.2 + m.infra * 0.6).toFixed(1) + '</div></div>' +
      '<div class="box"><h4>الصناعة</h4><div class="big">' + num(S.res.industry) + '</div><div class="s">نمو ' + (0.5 + m.edu * 0.4 + m.science * 0.3).toFixed(1) + '/شهر</div></div>' +
      '<div class="box"><h4>الجيش</h4><div class="big">' + fmtK(S.res.army) + '</div><div class="s">قوة قتالية ' + Math.round(G.strength(G.state().me)) + '</div></div>' +
      '<div class="box"><h4>الشعبية</h4><div class="big">' + num(S.res.popularity) + '%</div><div class="s">السكان ' + S.pop.toFixed(1) + 'M</div></div>' +
      '<div class="box"><h4>المياه</h4><div class="big">' + num(S.water) + '</div><div class="s">نقصها يخفّض الصناعة</div></div>' +
      '<div class="box"><h4>المخزون</h4><div class="big">' + num(S.stock.food) + '</div><div class="s">غذاء مخزن • وقود ' + num(S.stock.fuel) + ' • يتلف 3% شهرياً</div></div>' +
      '<div class="box"><h4>الاضطراب</h4><div class="big">' + Math.round(S.unrest) + '</div><div class="s">الوقود ' + Math.round(S.supply.fuel) + ' • الذخيرة ' + Math.round(S.supply.ammo) + '</div></div>' +
      '<div class="box"><h4>الدين العام</h4><div class="big">' + fmtB(S.debt) + '</div><div class="s">فوائد ' + (S.debt * 0.012).toFixed(1) + ' مليار شهرياً</div></div>' +
      '</div>';
    var allies = Object.keys(S.d.ally), emb = Object.keys(S.d.embargo), wars = Object.keys(S.d.war);
    body += '<div class="grid2">' +
      '<div class="box"><h4>حلفاء</h4><div class="s">' + (allies.length ? allies.map(G.nameOf).join('، ') : 'لا يوجد') + '</div></div>' +
      '<div class="box"><h4>حظر تجاري</h4><div class="s">' + (emb.length ? emb.map(G.nameOf).join('، ') : 'لا يوجد') + '</div></div>' +
      '<div class="box"><h4>حروب مفتوحة</h4><div class="s">' + (wars.length ? wars.map(G.nameOf).join('، ') : 'لا يوجد') + '</div></div>' +
      '<div class="box"><h4>الوحدة</h4><div class="s">الجنيه المصري • يناير 2027</div></div>' +
      '</div>';
    body += '<div class="box"><h4>خريطة الولاء</h4>' +
      '<div class="s">أخضر ولاء عالٍ، أصفر متوسط، أحمر منخفض. لمصر يُحسب من الاضطراب، وللباقي من العلاقة.</div>' +
      '<div style="margin-top:8px"><button class="b" data-a="heat">' + (S.heat ? 'أوقف الخريطة' : 'اعرض الخريطة') + '</button></div></div>';
    sheet('الإحصائيات', 'صورة كاملة عن الدولة', body);
  };

  PANELS.pop = function () {
    var body = '<div class="hint">الشعبية تتحكم في استقرار الحكم. كل إجراء يكلّف نقطة أمر.</div>';
    var items = [
      ['speech', 'smile', 'خطاب للشعب', 'كلمة متلفزة في وقت الذروة', '2B • شعبية +3'],
      ['media', 'news', 'حملة إعلامية', 'إعلانات في التلفزيون والصحف', '6B • شعبية +6'],
      ['subsidy', 'wheat', 'دعم الغذاء', 'خفض أسعار السلع الأساسية', '8B • غذاء +6، شعبية +2'],
      ['salaries', 'people', 'زيادة الرواتب', 'رفع أجور القطاع العام', '12B • شعبية +7']
    ];
    items.forEach(function (it) {
      body += '<div class="row"><div class="nm">' + ico(it[1]) + ' ' + it[2] + '</div>' +
        '<div class="m">' + it[3] + '</div><div class="sp">' +
        '<span class="tag mid">' + it[4] + '</span>' +
        '<button class="b" data-a="' + it[0] + '">تنفيذ</button></div></div>';
    });
    sheet('الشعبية', 'الشارع يحكم أيضاً', body);
  };

  PANELS.embargo = function () {
    var S = G.state();
    var body = '<div class="hint">الحظر يضرّ اقتصاد الخصم لكنه يكلّفك 1.6 مليار من الدخل كل شهر ويسقط العلاقة 22.</div>';
    var list = ['IL', 'IR', 'TR', 'SY', 'LY', 'ET', 'SD', 'SA', 'DZ', 'GR', 'PK', 'RU', 'US', 'CN', 'DE', 'FR', 'GB', 'IN', 'NG', 'BR'];
    list.forEach(function (iso) {
      if (iso === G.state().me) return;
      var on = !!S.d.embargo[iso];
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">العلاقة ' + num(G.rel(iso)) + '</div></div>' +
        relBar(G.rel(iso)) +
        '<div class="sp">' + (on ? '<span class="tag bad">محظور</span>' : '') +
        '<button class="b ' + (on ? 'on' : '') + '" data-a="embargo" data-iso="' + iso + '">' + (on ? 'رفع الحظر' : 'فرض حظر') + '</button>' +
        '</div></div>';
    });
    sheet('الحظر التجاري', 'سلاح اقتصادي', body);
  };

  PANELS.countries = function () {
    var S = G.state();
    var body = '<div class="hint">اختر دولة لعرض بطاقتها أو التعامل معها.</div>';
    var list = Object.keys(MD.meta).sort(function (a, b) {
      return G.nameOf(a).localeCompare(G.nameOf(b), 'ar');
    });
    list.forEach(function (iso) {
      var c = G.stats(iso);
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">سكان ' +
        (c.pop >= 100 ? Math.round(c.pop) + 'M' : c.pop.toFixed(1) + 'M') + '</div></div>' +
        '<div class="m">' + (iso === G.state().me ? 'دولتك' : 'العلاقة ' + num(G.rel(iso))) + '</div>' +
        '<div class="sp"><button class="b ghost" data-open="' + iso + '">عرض</button></div></div>';
    });
    sheet('الدول', 'كل دولة على الخريطة', body);
  };

  PANELS.news = function () {
    var S = G.state();
    var body = '';
    if (!S.news.length) body = '<div class="hint">لا أخبار بعد.</div>';
    S.news.slice(0, 30).forEach(function (n) {
      body += '<div class="row">' + evtIcon(n.tone) + '<div class="m">' + monthName(n.m) + ' ' + n.y + '</div>' +
        '<div class="nm" style="min-width:0;font-weight:700">' + n.t + '</div>' +
        '<div class="sp"><span class="tag ' + (n.tone === 'bad' ? 'bad' : (n.tone === 'good' ? '' : 'mid')) + '">' +
        (n.tone === 'bad' ? 'سلبي' : (n.tone === 'good' ? 'إيجابي' : 'محايد')) + '</span></div></div>';
    });
    sheet('الأخبار', 'سجل ما حدث', body);
  };

  PANELS.aid = function () {
    var S = G.state();
    var list = Object.keys(S.rel).filter(function (iso) { return G.rel(iso) >= 55; })
      .sort(function (a, b) { return G.stats(b).budget - G.stats(a).budget; });
    var body = '<div class="hint">الدول التي علاقتها 55 أو أكثر قد تقدّم مساعدات. تكلّف نقطة أمر وتخفض العلاقة 6.</div>';
    if (!list.length) body += '<div class="row"><div class="nm">لا توجد دولة قريبة بما يكفي</div></div>';
    list.forEach(function (iso) {
      var amt = Math.round(Math.max(4, Math.min(30, G.stats(iso).budget * 0.03)));
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">العلاقة ' + num(G.rel(iso)) + '</div></div>' +
        '<div class="sp"><span class="tag mid">حتى ' + amt + ' مليار</span>' +
        '<button class="b" data-a="aid" data-iso="' + iso + '">اطلب</button></div></div>';
    });
    sheet('المساعدات', 'اطلب دعماً من الحلفاء', body);
  };

  PANELS.menu = function () {
    var body = '<div class="grid2">' +
      '<div class="box"><h4>لعبة جديدة</h4><div class="s">تبدأ من يناير 2027 وتمسح الحفظ الحالي.</div>' +
      '<div style="margin-top:8px"><button class="b danger" data-a="newgame">ابدأ من جديد</button></div></div>' +
      '<div class="box"><h4>الحفظ</h4><div class="s">اللعبة تحفظ نفسها تلقائياً بعد كل أمر وكل شهر.</div>' +
      '<div style="margin-top:8px"><button class="b ghost" data-a="save">احفظ الآن</button></div></div>' +
      '<div class="box"><h4>الأزرار</h4><div class="s">زر المعلومات في الأعلى يظهر أسماء الأزرار على الخريطة.</div></div>' +
      '<div class="box"><h4>الجيش</h4><div class="s">وحدات وتدريب وإمداد.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="army">افتح الجيش</button></div></div>' +
      '<div class="box"><h4>الاستخبارات</h4><div class="s">تجسس وتخريب وإثارة.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="intel">افتح الاستخبارات</button></div></div>' +
      '<div class="box"><h4>البرنامج النووي</h4><div class="s">مفاعل وتجربة وردع.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="nuke">افتح البرنامج</button></div></div>' +
      '<div class="box"><h4>مجلس الوزراء</h4><div class="s">وزراء وصفات واضطراب.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="cabinet">افتح المجلس</button></div></div>' +
      '<div class="box"><h4>الإنشاءات</h4><div class="s">مشاريع تأخذ شهوراً.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="build">افتح الإنشاءات</button></div></div>' +
      '<div class="box"><h4>الواردات</h4><div class="s">عروض استيراد شهرية.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="imports">افتح الواردات</button></div></div>' +
      '<div class="box"><h4>المجتمع</h4><div class="s">فئات وتنظيمات مسلحة وسوق سوداء.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="society">افتح المجتمع</button></div></div>' +
      '<div class="box"><h4>الإنجازات</h4><div class="s">أوسمة مقفولة ومفتوحة.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="ach">افتح الإنجازات</button></div></div>' +
      '<div class="box"><h4>الجريدة</h4><div class="s">عدد شهري بعناوين وأعمدة.</div>' +
      '<div style="margin-top:8px"><button class="b" data-panel="paper">افتح الجريدة</button></div></div>' +
      '<div class="box"><h4>عن اللعبة</h4><div class="s">دولة — نسخة أولى قابلة للعب. تعمل بدون إنترنت.</div></div>' +
      '</div>';
    sheet('القائمة', '', body);
  };

  PANELS.army = function () {
    var S = G.state();
    var UC = { inf: ['مشاة', 6, 1, 12], arm: ['مدرعات', 14, 2, 18], air: ['طيران', 26, 3, 10], navy: ['بحرية', 30, 3, 12] };
    var body = '<div class="hint">التدريب يستهلك قوة بشرية ويأخذ شهوراً. الإمداد ينقص كل شهر؛ نقصه يضعف الوحدات.</div>';
    body += '<div class="grid2">';
    Object.keys(UC).forEach(function (k) {
      var u = UC[k];
      body += '<div class="box"><h4>' + u[0] + '</h4>' +
        '<div class="big">' + (S.mil[k] || 0) + ' <span style="font-size:15px">وحدة</span></div>' +
        '<div class="s">المستوى ' + (S.upg[k] || 1) + ' • تدريب ' + u[2] + ' شهر • ' + u[3] + ' ألف مقاتل</div>' +
        '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<button class="b" data-a="recruit" data-iso="' + k + '">جنّد (' + u[1] + 'B)</button>' +
        '<button class="b ghost" data-a="unit-up" data-iso="' + k + '">ترقية (' + (1 + (S.upg[k] || 1)) + ' شهر)</button>' +
        '</div></div>';
    });
    body += '</div>';
    var q = (S.train && S.train.length)
      ? S.train.map(function (t) {
          var un = { inf: 'مشاة', arm: 'مدرعات', air: 'طيران', navy: 'بحرية' }[t.t];
          return '<span class="tag mid">' + (t.up ? 'ترقية ' : '') + un + ' • ' + t.left + ' شهر</span>';
        }).join(' ')
      : '<span class="m">لا شيء قيد التدريب</span>';
    body += '<div class="box"><h4>طابور التدريب</h4><div class="s">' + q + '</div></div>';
    body += '<div class="grid2">' +
      '<div class="box"><h4>الوقود</h4><div class="big">' + num(S.supply.fuel) + '</div>' +
      '<div class="bar"><i class="gold" style="width:' + num(S.supply.fuel) + '%"></i></div>' +
      '<div style="margin-top:8px"><button class="b" data-a="supply" data-iso="fuel">اشترِ وقوداً (5B)</button></div></div>' +
      '<div class="box"><h4>الذخيرة</h4><div class="big">' + num(S.supply.ammo) + '</div>' +
      '<div class="bar"><i class="gold" style="width:' + num(S.supply.ammo) + '%"></i></div>' +
      '<div style="margin-top:8px"><button class="b" data-a="supply" data-iso="ammo">اشترِ ذخيرة (5B)</button></div></div>' +
      '</div>';
    body += '<div class="box"><h4>القوة البشرية</h4><div class="s">' + num(S.manpower) + ' ألف متاح للتجنيد • الجيش الحالي ' + fmtK(S.res.army) + '</div></div>';
    sheet('الجيش', 'وحدات وتدريب وإمداد', body);
  };

  PANELS.intel = function () {
    var S = G.state();
    var body = '<div class="hint">كل عملية تكلّف نقطة أمر ومبلغاً، ولها نسبة نجاح وخطر انكشاف.</div>';
    body += '<div class="box"><h4>شبكة التجسس — المستوى ' + S.spy.level + '</h4>' +
      '<div class="s">كل مستوى يرفع نسبة النجاح ويقلل خطر الانكشاف.</div>' +
      '<div style="margin-top:8px"><button class="b" data-a="intel-up">توسيع الشبكة</button></div></div>';
    var list = ['SA', 'TR', 'IR', 'DZ', 'LY', 'SD', 'IL', 'AE'];
    list.forEach(function (iso) {
      var f = S.intel && S.intel[iso];
      var info = f
        ? ('جيش ' + f.army + ' • ميزانية ' + f.budget + 'B • الشهر ' + (f.at + 1))
        : 'لا يوجد ملف — أرسل عملية تجسس';
      body += '<div class="row"><img class="fg" src="' + G.flag(iso) + '">' +
        '<div><div class="nm">' + G.nameOf(iso) + '</div><div class="m">' + info + '</div></div>' +
        '<div class="sp">' +
        '<button class="b" data-a="spy" data-iso="' + iso + '">تجسس</button>' +
        '<button class="b ghost" data-a="sabotage" data-iso="' + iso + '">تخريب</button>' +
        '<button class="b ghost" data-a="incite" data-iso="' + iso + '">إثارة</button>' +
        '</div></div>';
    });
    sheet('الاستخبارات', 'تجسس وتخريب وإثارة', body);
  };

  PANELS.nuke = function () {
    var S = G.state();
    var st = S.nuke.stage;
    var names = ['لا شيء', 'مفاعل بحثي', 'تخصيب وقدرة تصنيع', 'ردع نووي'];
    var body = '<div class="hint">ثلاث مراحل. المرحلة الأخيرة تعطي ردعاً لكنها تنكشف وتجلب عقوبات.</div>';
    body += '<div class="box"><h4>المرحلة الحالية: ' + names[st] + '</h4>' +
      '<div class="s">' + (st >= 3 ? 'الردع قائم. العقوبات المفروضة تخفض دخلك شهرياً.' : 'المرحلة التالية تكلّف ' + [22, 34, 48][st] + ' مليار.') + '</div>' +
      (st < 3 ? '<div style="margin-top:8px"><button class="b" data-a="nuke">ابدأ المرحلة التالية</button></div>' : '') +
      '</div>';
    if (S.sanction) body += '<div class="evt"><div class="h">عقوبات دولية</div><div class="d">خصم شهري ' + (S.sanction * 0.8).toFixed(1) + ' مليار من الميزانية.</div></div>';
    sheet('البرنامج النووي', 'مفاعل، تجربة، ردع', body);
  };

  PANELS.cabinet = function () {
    var S = G.state();
    body = '<div class="hint">كل وزير يرفع مستوى بأمر ومبلغ، ولكل وزير صفة. الأثر يظهر في تقرير آخر الشهر.</div>';
    body += '<div class="grid2">';
    ['fin', 'def', 'int', 'frn'].forEach(function (k) {
      var p = G.MINP[k], c = S.cab[k];
      body += '<div class="box"><h4>' + p.n + '</h4>' +
        '<div class="big">المستوى ' + c.lv + '</div>' +
        '<div class="s">' + G.TRAITS[c.tr] + ' • ' + p.d + '</div>' +
        '<div class="s">الولاء ' + Math.round(c.loy) + '%</div>' +
        '<div class="bar"><i class="' + (c.loy < 45 ? 'bad' : '') + '" style="width:' + Math.round(c.loy) + '%"></i></div>' +
        '<div style="margin-top:8px">' + (c.lv >= 4 ? '<span class="m">أعلى مستوى</span>' :
          '<button class="b" data-a="hire" data-iso="' + k + '">ترقية (' + (9 + c.lv * 7) + 'B)</button>') + '</div></div>';
    });
    body += '</div>';
    body += '<div class="box"><h4>الاضطراب الشعبي</h4><div class="big">' + Math.round(S.unrest) + '</div>' +
      '<div class="bar"><i class="gold" style="width:' + Math.round(S.unrest) + '%"></i></div>' +
      '<div class="s">فوق 70 تظهر اضطرابات تكلّف ميزانية وشعبية. الحملة الأمنية تخفضه 8 مقابل 7 مليار و-3 شعبية.</div>' +
      '<div style="margin-top:8px;display:flex;gap:8px"><button class="b ghost" data-a="crackdown">حملة أمنية (7B)</button>' +
      '<button class="b ghost" data-a="heat">خريطة الولاء</button></div></div>';
    sheet('مجلس الوزراء', 'وزراء وصفات واضطراب', body);
  };

  PANELS.build = function () {
    var S = G.state();
    var q = (S.build && S.build.length) ? S.build.map(function (b) {
      return '<span class="tag mid">' + G.BUILD[b.k].n + ' • ' + b.left + ' شهر</span>';
    }).join(' ') : '<span class="m">لا شيء قيد الإنشاء</span>';
    var body = '<div class="hint">مشروعان في نفس الوقت. الإنجاز يضيف للموارد فوراً في تقرير الشهر.</div>';
    body += '<div class="box"><h4>طابور الإنشاء</h4><div class="s">' + q + '</div></div><div class="grid2">';
    Object.keys(G.BUILD).forEach(function (k) {
      var p = G.BUILD[k];
      body += '<div class="box"><h4>' + p.n + '</h4><div class="s">' + p.d + ' • ' + p.months + ' شهر</div>' +
        '<div style="margin-top:8px"><button class="b" data-a="build" data-iso="' + k + '">ابدأ (' + p.cost + 'B)</button></div></div>';
    });
    body += '</div>';
    sheet('الإنشاءات', 'مشاريع تأخذ شهوراً', body);
  };

  PANELS.imports = function () {
    var S = G.state();
    var body = '<div class="hint">عروض تتغير كل شهر. القبول يكلّف نقطة أمر ومبلغاً ويضيف للمخزون فوراً.</div>';
    if (!S.offers || !S.offers.length) {
      body += '<div class="box"><div class="s">لا توجد عروض هذا الشهر.</div></div>';
    }
    (S.offers || []).forEach(function (o, i) {
      var what = o.unit ? '+1 وحدة' : '+' + o.q;
      body += '<div class="row"><div><div class="nm">' + o.n + '</div><div class="m">' + what + ' مقابل ' + o.p + ' مليار • العرض ينتهي آخر الشهر</div></div>' +
        '<div class="sp"><button class="b" data-a="import" data-iso="' + i + '">استورد</button></div></div>';
    });
    sheet('الواردات', 'عروض هذا الشهر', body);
  };

  PANELS.society = function () {
    var S = G.state();
    var F = [['youth', 'الشباب'], ['army', 'الجيش'],
      ['biz', 'التجار'], ['clergy', 'رجال الدين']];
    var body = '<div class="hint">كل فئة لها مزاجها المستقل. السخط العالي يولّد تنظيمات مسلحة.</div><div class="grid2">';
    F.forEach(function (f) {
      var v = Math.round(S.fac[f[0]]);
      body += '<div class="box"><h4>' + f[1] + '</h4><div class="big">' + v + '%</div>' +
        '<div class="bar"><i class="' + (v < 40 ? 'bad' : '') + '" style="width:' + v + '%"></i></div></div>';
    });
    body += '</div>';
    body += '<div class="box"><h4>التنظيمات المسلحة</h4>';
    if (!S.groups.length) body += '<div class="s">لا يوجد تنظيم نشط الآن.</div>';
    S.groups.forEach(function (g, i) {
      body += '<div class="row"><div><div class="nm">' + g.n + '</div><div class="m">القوة ' + g.s + ' • تكلفة شهرية ' + (g.s * 0.02).toFixed(1) + ' مليار</div></div>' +
        '<div class="sp"><button class="b" data-a="suppress" data-iso="' + i + '">عملية (8B+)</button></div></div>';
    });
    body += '</div>';
    body += '<div class="box"><h4>السوق السوداء</h4>' +
      '<div class="s">المستوى ' + S.black + ' من 2 • ' +
      (S.sanction ? 'تعوّض ' + (S.sanction * 0.3 * (1 + S.black * 0.5)).toFixed(1) + ' مليار شهرياً' : 'لا تعمل بدون عقوبات') + '</div>' +
      '<div style="margin-top:8px"><button class="b ' + (S.black >= 2 ? 'ghost' : '') + '" data-a="blackmarket">وسّع السوق</button></div></div>';
    sheet('المجتمع', 'فئات وتنظيمات وسوق سوداء', body);
  };

  PANELS.ach = function () {
    var list = achList();
    var got = list.filter(function (a) { return a[2]; }).length;
    var body = '<div class="hint">' + got + ' من ' + list.length + ' أوسمة مفتوحة.</div><div class="grid2">';
    list.forEach(function (a) {
      var on = a[2];
      body += '<div class="box" style="display:flex;gap:10px;align-items:center">' +
        '<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="16" r="11" fill="' + (on ? '#d4af5a' : '#5a5648') + '" stroke="' + (on ? '#8a6c22' : '#3d3a30') + '" stroke-width="2"/>' +
        '<path d="M14 26 l-4 10 l10 -5 l10 5 l-4 -10" fill="' + (on ? '#c19a3e' : '#4a473c') + '"/></svg>' +
        '<div><div class="nm">' + a[0] + '</div><div class="m">' + a[1] + '</div></div></div>';
    });
    body += '</div>';
    sheet('الإنجازات', 'أوسمة الحكم', body);
  };

  PANELS.paper = function () {
    var S = G.state();
    var r = S.last;
    if (!r) { sheet('الجريدة', '', '<div class="hint">لا تقرير بعد — أنهِ الشهر أولاً.</div>'); return; }
    var body = '<div style="background:#f4ecd8;color:#2b2118;border:1px solid #c9b98f;padding:14px;border-radius:6px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px double #2b2118;padding-bottom:6px">' +
      '<span style="font-weight:900;font-size:26px;letter-spacing:1px">جريدة الدولة</span>' +
      '<span style="font-size:13px">' + monthName(r.m) + ' ' + r.y + ' • العدد ' + (S.turn + 1) + '</span></div>' +
      '<div style="font-weight:900;font-size:22px;margin:10px 0 6px">' + r.event.h + '</div>' +
      '<div style="font-size:14px;line-height:1.6;column-count:2;column-gap:18px">' +
      r.event.d + ' ' +
      (r.lines || []).map(function (l) { return l.t + ': ' + l.v + '. '; }).join('') +
      ((r.g3 && r.g3.length) ? ' ' + r.g3.join('. ') + '.' : '') +
      '</div>' +
      '<div style="border-top:1px solid #c9b98f;margin-top:10px;padding-top:6px;font-size:12px;display:flex;justify-content:space-between">' +
      '<span>الخزينة ' + fmtB(r.budgetAfter) + '</span><span>الشعبية ' + Math.round(S.res.popularity) + '%</span>' +
      '<span>الاضطراب ' + Math.round(S.unrest) + '</span></div></div>';
    sheet('الجريدة', 'عدد هذا الشهر', body);
  };

  function openPanel(id) {
    if (id === 'pause') { togglePause(true); return; }
    if (id === 'play') { if (pauseEl.style.display === 'block') togglePause(false); else toast('اختر دولة من الخريطة، أو أنهِ الشهر'); return; }
    if (id === 'endmonth') { doEndMonth(); return; }
    curPanel = id;
    pendingWar = null;
    PANELS[id]();
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-panel]') : null;
    if (!b || !sheetEl.contains(b)) return;
    e.preventDefault(); e.stopPropagation();
    openPanel(b.getAttribute('data-panel'));
  }, true);

  function rerender() { if (curPanel && PANELS[curPanel]) PANELS[curPanel](); }

  /* ------------------------------- نهاية الشهر ------------------------------- */
  function doEndMonth() {
    var rep = G.endMonth();
    curPanel = null;
    var h = '<div class="hd"><span class="t">تقرير ' + monthName(rep.m) + ' ' + rep.y + '</span>' +
      '<span class="sub">شهر انتهى</span><span class="ord">' + ico('star') + ' ' + G.state().orders + '/3 نقاط جديدة</span>' +
      '<button class="cls" data-close="sheet">×</button></div><div class="bd">';
    h += '<div class="evt" style="display:flex;gap:10px;align-items:flex-start">' + evtIcon(rep.event.tone) +
      '<div><div class="h">' + rep.event.h + '</div><div class="d">' + rep.event.d + '</div></div></div>';
    h += '<div class="grid3">';
    rep.lines.forEach(function (l) {
      h += '<div class="box"><h4>' + l.t + '</h4><div class="big ' + l.tone + '">' + l.v + '</div>' +
        (l.r ? '<div class="s">' + l.r + '</div>' : '') + '</div>';
    });
    h += '</div>';
    if (rep.reactions && rep.reactions.length) {
      h += '<div class="box"><h4>ردود فعل العالم</h4><div class="s">' + rep.reactions.join('<br>') + '</div></div>';
    }
    if (rep.g3 && rep.g3.length) {
      h += '<div class="box"><h4>الجيش والاستخبارات</h4><div class="s">' + rep.g3.join('<br>') + '</div></div>';
    }
    h += '<div class="box"><h4>الخزينة</h4><div class="s">كانت ' + fmtB(rep.budgetBefore) +
      ' — أصبحت ' + fmtB(rep.budgetAfter) + '</div></div>';
    h += '<div style="text-align:center;margin-top:6px"><button class="b" data-close="sheet" style="font-size:18px;padding:10px 40px">تم</button></div>';
    h += '</div>';
    sheetEl.innerHTML = h;
    sheetEl.style.display = 'flex';
    refresh();
    toast('انتهى ' + monthName(rep.m) + ' — ' + rep.event.h, 'التقرير', function () { openPanel('reports'); });
  }

  /* ------------------------------- مساعدات ------------------------------- */
  var toastT = null;
  function toast(msg, actionLabel, actionFn) {
    toastEl.innerHTML = '';
    var sp = document.createElement('span');
    sp.textContent = msg;
    toastEl.appendChild(sp);
    if (actionLabel) {
      var ab = document.createElement('button');
      ab.className = 'toast-act';
      ab.textContent = actionLabel;
      ab.addEventListener('click', function () {
        if (actionFn) actionFn();
        toastEl.classList.remove('on');
      });
      toastEl.appendChild(ab);
    }
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }
  function togglePause(on) {
    pauseEl.style.display = on ? 'grid' : 'none';
  }

  function handleAction(a, iso) {
    if (a === 'save') { G.save(); toast('تم الحفظ'); return; }
    if (a === 'askwar') { pendingWar = iso; rerender(); return; }
    if (a === 'cancelwar') { pendingWar = null; rerender(); return; }
    var res = G.act(a, iso);
    if (res.msg) toast(res.msg);
    if (res.ok) {
      G.save();
      if (a === 'newgame') { closeSheet(); closeCard(); refresh(); return; }
      refresh();
      rerender();
      if (curCard) openCard(curCard);
    }
  }


  /* ------------------------------- الجولة التعريفية ------------------------------- */
  var TOUR = [
    { r: [8, 4, 1904, 184], h: 'موارد الدولة', d: 'فوق: الميزانية والشعبية ونقاط الأوامر. تحت الشريط: الغذاء والطاقة والصناعة والجيش. عندك 3 نقاط أوامر كل شهر.' },
    { r: [240, 220, 1440, 560], h: 'الخريطة', d: 'اضغط أي دولة تظهر بطاقتها ببياناتها وعلاقتها بمصر. بإصبعين تكبّر وتصغّر، وبإصبع واحد تحرّك الخريطة.' },
    { r: [1360, 716, 552, 356], h: 'إنهاء الشهر', d: 'الزر ⏩ يحسب الشهر ويعرض التقرير: إيه اللي دخل وإيه اللي خرج وليه. باقي الأزرار الذهبية: الدبلوماسية والتجارة والوزارات والحرب والحظر.' }
  ];
  var tourEl = null, tourI = 0;
  function showTour(i) {
    if (!tourEl) return;
    tourI = i;
    var t = TOUR[i], r = t.r;
    tourEl.style.display = 'block';
    var sp = tourEl.querySelector('.spot');
    sp.style.left = r[0] + 'px'; sp.style.top = r[1] + 'px';
    sp.style.width = r[2] + 'px'; sp.style.height = r[3] + 'px';
    var tip = tourEl.querySelector('.tip');
    var tx = Math.max(24, Math.min(1920 - 484, r[0] + r[2] / 2 - 230));
    var ty = r[1] + r[3] + 20;
    if (ty > 1080 - 250) ty = Math.max(20, r[1] - 250);
    tip.style.left = tx + 'px'; tip.style.top = ty + 'px';
    tip.querySelector('h3').textContent = t.h;
    tip.querySelector('p').textContent = t.d;
    tip.querySelector('.st').textContent = (i + 1) + ' / ' + TOUR.length;
    tip.querySelector('[data-tour=next]').textContent = (i === TOUR.length - 1) ? 'ابدأ اللعب' : 'التالي';
  }
  function endTour() {
    if (tourEl) tourEl.style.display = 'none';
    try { localStorage.setItem('dawla.seen', '1'); } catch (e) {}
  }

  /* ------------------------------- التهيئة ------------------------------- */
  function fitBoot() {
    var ov = document.getElementById('boot');
    if (!ov) return;
    var wrap = ov.querySelector('.wrap');
    if (!wrap) return;
    wrap.style.transform = 'none';
    ov.style.overflow = 'auto';
    var avail = window.innerHeight, need = wrap.scrollHeight;
    if (!need || need <= avail + 2) return;
    var r = Math.max(0.40, avail / need);
    wrap.style.transformOrigin = '50% 0';
    wrap.style.transform = 'scale(' + r.toFixed(3) + ')';
    ov.style.overflow = 'hidden';
  }

  /* توسيط دولة اللاعب (واسمها) داخل الشريط المرئي على الشاشات الأفقية */
  function frameHome(sh) {
    if (!mapwrap) return;
    mapwrap.style.height = '1080px';
    mapwrap.style.bottom = 'auto';
    var full = sh >= 1070;
    var bandTop, bandBot, bandMid;
    if (full) {
      mapwrap.style.top = '0px';
      mapwrap.style.height = '';
      mapwrap.style.bottom = '0px';
      bandTop = 0; bandBot = 1080;
    } else {
      bandTop = 116; bandBot = sh;
    }
    bandMid = (bandTop + bandBot) / 2;
    var me = G.state().me, ax = null, top = null, bot = null, fs = 0;
    var lb = svgEl.querySelector('text.lh[data-iso="' + me + '"]');
    var fl = svgEl.querySelector('image.fl[data-iso="' + me + '"]');
    if (fl) {
      ax = parseFloat(fl.getAttribute('x')) + parseFloat(fl.getAttribute('width')) / 2;
      top = parseFloat(fl.getAttribute('y'));
      bot = top + parseFloat(fl.getAttribute('height'));
    }
    if (lb) {
      ax = parseFloat(lb.getAttribute('x')) || ax;
      fs = (lb.__f !== undefined ? lb.__f : (parseFloat(lb.getAttribute('font-size')) || 0));
      if (top === null) { top = parseFloat(lb.getAttribute('y')); bot = top; }
      else { bot = Math.max(bot, parseFloat(lb.getAttribute('y')) || bot); }
    }
    if (top === null || isNaN(top)) {
      var p = svgEl.querySelector('path.c[data-iso="' + me + '"]');
      if (p && p.getBBox) { var bb = p.getBBox(); top = bb.y; bot = bb.y + bb.height; ax = bb.x + bb.width / 2; }
    }
    if (top === null || isNaN(top)) { mapwrap.style.top = bandTop + 'px'; return; }
    var midY = (top + (isNaN(bot) || bot === null ? top : bot)) / 2;
    var s = window.innerWidth / 1920, k = 1;
    if (fs > 0 && s > 0) k = Math.max(1, Math.min(3, 16 / (fs * s)));
    if (k > 1.05) {
      if (!full) mapwrap.style.top = bandTop + 'px';
      mz.k = k;
      mz.x = 960 - (ax || 960) * k;
      mz.y = bandMid - midY * k;
      clampMap();
      svgEl.__defK = mz.k;
      applyMap();
      return;
    }
    mz.k = 1; mz.x = 0; mz.y = 0;
    svgEl.__defK = 1;
    applyMap();
    scaleLabels(1);
    if (full) { mapwrap.style.top = '0px'; return; }
    var T = Math.round(bandMid - midY);
    mapwrap.style.top = Math.max(bandBot - 1080, Math.min(bandTop, T)) + 'px';
  }

  function fit() {
    var w = window.innerWidth, h = window.innerHeight;
    var s = w / 1920;
    var sh = Math.max(620, Math.round(1920 * h / w));
    scale = s;
    stage.style.width = '1920px';
    stage.style.height = sh + 'px';
    stage.style.left = '0';
    stage.style.top = '0';
    stage.style.transformOrigin = '0 0';
    stage.style.transform = 'scale(' + s + ')';
    if (mapwrap) {
      mapwrap.style.left = '0px';
      mapwrap.style.right = '0px';
      frameHome(sh);
    }
    var rot = document.getElementById('rotate');
    if (rot) rot.style.display = (h > w * 1.03 && w < 900) ? 'flex' : 'none';
    fitBoot();
  }

  function init() {
    stage = document.getElementById('stage');
    ui = document.getElementById('ui');
    svgEl = document.getElementById('maplayer');
    cardEl = document.getElementById('card');
    sheetEl = document.getElementById('sheet');
    toastEl = document.getElementById('toast');
    pauseEl = document.getElementById('pause');
    tourEl = document.getElementById('tour');
    mapwrap = document.getElementById('mapwrap');

    if (!G.load()) G.newGame();
    var vk0 = viewFor(G.state().me);
    if (vk0 !== 'eu' && !VW[vk0]) { loadView(vk0, init); return; }
    applyBasemap();
    var skipBoot = false;
    try { skipBoot = sessionStorage.getItem('dawla.skipboot') === '1'; sessionStorage.removeItem('dawla.skipboot'); } catch (e) {}
    if (skipBoot) {
      var seen0 = false;
      try { seen0 = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
      if (!seen0) setTimeout(function () { showTour(0); }, 500);
    } else if (!/shot=|heat=1|mo=1|me=/.test(location.hash || '')) bootScreen();
    chrome();
    buildMap();
    bindMap();
    fit();
    window.addEventListener('resize', fit);

    document.addEventListener('click', function (e) {
      var t = e.target;
      var closeBtn = t.closest('[data-close]');
      if (closeBtn) {
        if (closeBtn.getAttribute('data-close') === 'card') closeCard();
        else closeSheet();
        return;
      }
      var tn = t.closest('[data-tour]');
      if (tn) {
        var a2 = tn.getAttribute('data-tour');
        if (a2 === 'next') { if (tourI + 1 < TOUR.length) showTour(tourI + 1); else endTour(); }
        else endTour();
        return;
      }
      var pan = t.closest('[data-panel]');
      if (pan) { openPanel(pan.getAttribute('data-panel')); return; }
      var open = t.closest('[data-open]');
      if (open) { closeSheet(); openCard(open.getAttribute('data-open'), 760, 540); return; }
      var ab = t.closest('[data-a]');
      if (ab && !ab.disabled) { handleAction(ab.getAttribute('data-a'), ab.getAttribute('data-iso')); return; }
      var help = t.closest('#btn-help');
      if (help) { document.body.classList.toggle('showlbl'); toast('أسماء الأزرار ' + (document.body.classList.contains('showlbl') ? 'ظاهرة' : 'مخفية')); }
    });
    document.getElementById('pause').addEventListener('click', function (e) {
      if (e.target.closest('button')) togglePause(false);
    });

    refresh();

    // أدوات التقاط الصور (تطوير فقط): #shot=card-SA / #shot=panel-trade
    var seen = false;
    try { seen = localStorage.getItem('dawla.seen') === '1'; } catch (e) {}
    if (!seen && !document.getElementById('boot') && (location.hash || '').indexOf('shot') < 0) setTimeout(function () { showTour(0); }, 700);

    var mm = /me=([A-Z]{2})/.exec(location.hash || '');
    if (mm && G.state().me !== mm[1]) { G.reset(mm[1]); renderMapSvg(); refresh(); chrome(); refresh(); }
    var m = /shot=([a-z]+)-?([A-Z]{2}|[a-z]+)?/.exec(location.hash || '');
    if (/heat=1/.test(location.hash || '')) { var Sh = G.state(); Sh.heat = true; refresh(); }
    if (m) {
      var kind = m[1], arg = m[2];
      setTimeout(function () {
        endTour();
        if (/mo=1/.test(location.hash || '')) doEndMonth();
        if (kind === 'card' && arg) openCard(arg, 700, 560);
        else if (kind === 'panel' && arg) openPanel(arg);
        else if (kind === 'report') doEndMonth();
      }, 300);
    }
  }

  return { init: init, refresh: refresh, openCard: openCard, openPanel: openPanel, toast: toast };
})();

document.addEventListener('DOMContentLoaded', function () { window.UI.init(); });

/* ===== batch 1 interactions: cream confirm (24), long-press number (20) ===== */
(function () {
  function ready(f) {
    if (document.readyState !== 'loading') f();
    else document.addEventListener('DOMContentLoaded', f);
  }
  function cream(title, text, yesLabel, noLabel, onYes) {
    var w = document.createElement('div');
    w.className = 'cfm';
    w.innerHTML = '<div class="cfm-in"><div class="cfm-hd">' + title + '</div>' +
      '<div class="cfm-bd">' + text + '</div>' +
      '<div class="cfm-ft"><button class="b ok">' + yesLabel + '</button>' +
      '<button class="b danger no">' + noLabel + '</button></div></div>';
    document.getElementById('stage').appendChild(w);
    function close() { if (w.parentNode) w.parentNode.removeChild(w); }
    w.querySelector('.ok').addEventListener('click', function () { close(); onYes(); });
    w.querySelector('.no').addEventListener('click', close);
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    return w;
  }
  ready(function () {
    var NAMES = { war: 'اعلان حرب', embargo: 'حظر تجاري', newgame: 'لعبة جديدة' };
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-a]') : null;
      if (!b || b.getAttribute('data-ok') === '1') return;
      var a = b.getAttribute('data-a');
      if (a !== 'war' && a !== 'embargo' && a !== 'newgame') return;
      var S = window.G.state();
      if (a === 'war' && S.d.war[b.getAttribute('data-iso')]) return;
      if (a === 'embargo' && S.d.embargo[b.getAttribute('data-iso')]) return;
      e.preventDefault(); e.stopPropagation();
      var iso = b.getAttribute('data-iso');
      var nm = iso ? window.G.nameOf(iso) : '';
      cream(NAMES[a] || 'تأكيد', nm ? ('هل تريد ' + NAMES[a] + ' مع ' + nm + '؟') : 'هل أنت متأكد؟',
        'تأكيد', 'رفض', function () { b.setAttribute('data-ok', '1'); b.click(); });
    }, true);

    var HOLD = 520, timer = null;
    var IDX = { budget: 0, food: 1, energy: 2, industry: 3, army: 4, pop: 5 };
    var TITLES = {
      budget: 'من أين جاءت الميزانية', food: 'من أين جاء الغذاء',
      energy: 'من أين جاءت الطاقة', industry: 'كيف تحركت الصناعة',
      army: 'كيف تغيّر الجيش', pop: 'لماذا تغيّرت الشعبية'
    };
    function detail(kind) {
      var S = window.G.state(), rep = S.last;
      var body = 'لا يوجد تقرير بعد - أنه شهرا أولا.';
      if (rep && rep.lines) {
        var ln = rep.lines[IDX[kind] === undefined ? 0 : IDX[kind]];
        if (ln) body = '<b>' + ln.v + '</b><br>' + ln.r;
      }
      cream(TITLES[kind] || 'التفصيل', body, 'تمام', 'إغلاق', function () {});
    }
    function bind(el, kind) {
      if (!el) return;
      el.style.touchAction = 'none';
      el.addEventListener('pointerdown', function () {
        timer = setTimeout(function () { detail(kind); }, HOLD);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        el.addEventListener(ev, function () { clearTimeout(timer); });
      });
    }
    bind(document.getElementById('v-budget'), 'budget');
    bind(document.getElementById('v-pop'), 'pop');
    bind(document.getElementById('strip-food'), 'food');
    bind(document.getElementById('strip-energy'), 'energy');
    bind(document.getElementById('strip-industry'), 'industry');
    bind(document.getElementById('strip-army'), 'army');
    bind(document.getElementById('strip-budget'), 'budget');
    bind(document.getElementById('strip-popularity'), 'pop');
  });
})();

/* ===== batch 1 item 22: long-press a country -> radial quick menu ===== */
(function () {
  function ready(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }
  ready(function () {
    var layer = document.getElementById('maplayer');
    if (!layer) return;
    var timer = null, sx = 0, sy = 0, open = null;
    var ACTS = [
      { a: 'embassy', label: 'سفارة' },
      { a: 'unvote', label: 'تصويت' },
      { a: 'aid', label: 'مساعدة' },
      { a: 'embargo', label: 'حظر' },
      { a: 'war', label: 'حرب' }
    ];
    function closeMenu() { if (open && open.parentNode) open.parentNode.removeChild(open); open = null; }
    function radial(iso, x, y) {
      closeMenu();
      var w = document.createElement('div');
      w.className = 'radial';
      var st = document.getElementById('stage').getBoundingClientRect();
      var scale = st.width / 1920;
      var cx = (x - st.left) / scale, cy = (y - st.top) / scale;
      w.style.left = cx + 'px'; w.style.top = cy + 'px';
      var html = '<div class="radial-t">' + window.G.nameOf(iso) + '</div>';
      ACTS.forEach(function (it, i) {
        var ang = (-90 + i * (360 / ACTS.length)) * Math.PI / 180;
        var rx = Math.cos(ang) * 112, ry = Math.sin(ang) * 112;
        html += '<button class="radial-b" data-q="' + it.a + '" style="left:' + rx + 'px;top:' + ry + 'px">' + it.label + '</button>';
      });
      html += '<button class="radial-x">x</button>';
      w.innerHTML = html;
      document.getElementById('stage').appendChild(w);
      open = w;
      w.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        if (b.className.indexOf('radial-x') >= 0) { closeMenu(); return; }
        var a = b.getAttribute('data-q');
        var res = window.G.act(a, iso);
        if (window.UI && window.UI.toast) window.UI.toast(res.msg || '');
        if (window.UI && window.UI.refresh) window.UI.refresh();
        closeMenu();
      });
      setTimeout(function () { document.addEventListener('pointerdown', closeMenu, { once: true }); }, 60);
    }
    layer.addEventListener('pointerdown', function (e) {
      var p = e.target.closest ? e.target.closest('path.c') : null;
      if (!p) return;
      var iso = p.getAttribute('data-iso');
      sx = e.clientX; sy = e.clientY;
      timer = setTimeout(function () { radial(iso, e.clientX, e.clientY); }, 520);
    });
    layer.addEventListener('pointermove', function (e) {
      if (timer && (Math.abs(e.clientX - sx) > 12 || Math.abs(e.clientY - sy) > 12)) { clearTimeout(timer); timer = null; }
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      layer.addEventListener(ev, function () { if (timer) { clearTimeout(timer); timer = null; } });
    });
  });
})();
