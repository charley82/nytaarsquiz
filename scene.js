// Baggrunden: en nytårsfest set bagfra, mens alle kigger op på fyrværkeriet.
// 4 børn og 7 voksne, ligesom til festen. body.calm lader gæsterne dukke sig,
// så spørgsmål og stilling står tydeligt.
var Scene = (function () {
  var SKIN = ['#f3c7a2', '#e0a77e', '#f7d3b5', '#c98a62'];
  // x, størrelse, hår, langt hår, trøje, hat, i hånden, side
  var P = [
    [95, 1.12, '#3b2417', 0, '#e2574a', '#ffc94a', 'glass', 1], [285, .98, '#d9a441', 1, '#3f7fb5', '#f7a8d0', 'spark', -1],
    [440, .68, '#6b3f22', 0, '#ffc94a', '#ff7a66', 'spark', 1], [610, 1.16, '#1f1a1a', 0, '#5b3a6e', '#8fd0ff', 'glass', -1],
    [790, 1.0, '#a3482a', 1, '#d9557f', '#ffc94a', 'glass', 1], [945, .66, '#e3b65b', 1, '#8fd0ff', '#f7a8d0', 'horn', -1],
    [1080, .72, '#2c1d14', 0, '#e2574a', '#8fd0ff', 'spark', 1], [1250, 1.14, '#8a8378', 0, '#2f6f73', '#ff7a66', 'glass', 1],
    [1440, .99, '#4a2a1a', 1, '#ffb23e', '#8fd0ff', 'spark', -1], [1600, .64, '#c9853f', 0, '#5b9e6f', '#ffc94a', 'horn', 1],
    [1775, 1.1, '#2a1c18', 1, '#b8405e', '#f7a8d0', 'glass', -1]];
  function person(p, i) {
    var skin = SKIN[i % 4], h = p[2], s = p[7], t = '<g transform="translate(' + p[0] + ' 1080) scale(' + p[1] + ')"><g class="bob" style="animation-delay:-' + (i * .37 % 2.2).toFixed(2) + 's">';
    var hx = 104 * s, hy = -330;
    var prop = { glass: '<path d="M' + (hx - 9) + ' ' + (hy - 78) + 'h18l-3 46a6 6 0 0 1-12 0z" fill="#ffe08a" stroke="#fff6e6" stroke-width="3"/><path d="M' + hx + ' ' + (hy - 28) + 'v32" stroke="#fff6e6" stroke-width="4"/>',
      spark: '<path d="M' + hx + ' ' + hy + 'v-62" stroke="#c9c2b4" stroke-width="4"/>' + star(hx, hy - 66, 34),
      horn: '<path d="M' + hx + ' ' + (hy + 4) + 'l' + 34 * s + ' -64 l' + 22 * s + ' 14z" fill="#f7a8d0"/>' }[p[6]];
    t += prop + '<path d="M' + 58 * s + ' -128L' + hx + ' ' + hy + '" stroke="' + p[4] + '" stroke-width="38" stroke-linecap="round"/><circle cx="' + hx + '" cy="' + (hy - 4) + '" r="18" fill="' + skin + '"/>';
    t += '<path d="M-86 60V-92c0-46 34-66 86-66s86 20 86 66V60z" fill="' + p[4] + '"/><path d="M-17 -186h34v36a17 12 0 0 1-34 0z" fill="' + skin + '"/><circle cx="-49" cy="-218" r="10" fill="' + skin + '"/><circle cx="49" cy="-218" r="10" fill="' + skin + '"/>';
    t += '<ellipse cx="0" cy="-222" rx="48" ry="52" fill="' + h + '"/>' + (p[3] ? '<path d="M-48 -222c-6 60-14 84-4 112 30 14 74 14 104 0 10-28 2-52-4-112z" fill="' + h + '"/>' : '');
    t += '<path d="M-35 -254L4 -352L37 -252Q0 -238-35 -254z" fill="' + p[5] + '"/><path d="M-22 -286Q2 -276 28 -283M-10 -316Q4 -310 17 -314" stroke="#fff6e6" stroke-width="7" fill="none"/><circle cx="4" cy="-354" r="13" fill="#fff6e6"/>';
    return t + '</g></g>';
  }
  function star(x, y, r) {
    var t = '<g class="tw" stroke="#ffe08a" stroke-width="4" stroke-linecap="round">';
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = r * (i % 2 ? .65 : 1); t += '<path d="M' + (x + 7 * Math.cos(a)).toFixed(1) + ' ' + (y + 7 * Math.sin(a)).toFixed(1) + 'L' + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1) + '"/>'; }
    return t + '</g>';
  }
  function burst(x, y, r, c) {
    var t = '<g stroke="' + c + '" stroke-width="5" stroke-linecap="round" opacity=".75">';
    for (var i = 0; i < 18; i++) { var a = i * Math.PI / 9, q = i % 2 ? .72 : 1; t += '<path d="M' + (x + r * .38 * q * Math.cos(a)).toFixed(0) + ' ' + (y + r * .38 * q * Math.sin(a)).toFixed(0) + 'L' + (x + r * q * Math.cos(a)).toFixed(0) + ' ' + (y + r * q * Math.sin(a)).toFixed(0) + '"/>'; }
    return t + '</g>';
  }
  function town() {
    var h = [[-20, 150, 170], [130, 110, 230], [240, 170, 150], [410, 120, 215], [530, 150, 165], [820, 140, 190], [960, 110, 240], [1070, 180, 160], [1250, 120, 225], [1370, 160, 170], [1530, 110, 235], [1640, 160, 180], [1800, 150, 215]], t = '', w = '';
    h.forEach(function (b, i) {
      var y = 880 - b[2]; t += 'M' + b[0] + ' 1090V' + y + 'l' + b[1] / 2 + ' -' + (46 + i % 3 * 16) + 'l' + b[1] / 2 + ' ' + (46 + i % 3 * 16) + 'V1090z';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++) if ((i * 5 + r * 3 + c * 2) % 4) w += 'M' + (b[0] + b[1] * (.22 + c * .36)).toFixed(0) + ' ' + (y + 22 + r * 50) + 'h24v28h-24z';
    });
    return '<path d="' + t + 'M690 1090V520h110V1090zM680 520L745 370L810 520z" fill="#062a2e"/><path d="' + w + '" fill="#ffc94a" opacity=".8"/>' +
      '<circle cx="745" cy="585" r="40" fill="#fff6e6"/><path d="M745 588V558M745 588L738 566" stroke="#072b2f" stroke-width="6" stroke-linecap="round"/>';
  }
  function lights() {
    var t = '', b = '', c = ['#ffc94a', '#ff7a66', '#f7a8d0', '#8fd0ff'];
    [[-20, 660], [640, 1300], [1280, 1960]].forEach(function (s, k) {
      t += 'M' + s[0] + ' -6Q' + (s[0] + s[1]) / 2 + ' 116 ' + s[1] + ' -6';
      for (var i = 1; i < 9; i++) { var u = i / 9, x = s[0] + (s[1] - s[0]) * u, y = -6 + 2 * u * (1 - u) * 122; b += '<circle cx="' + x.toFixed(0) + '" cy="' + (y + 13).toFixed(0) + '" r="10" fill="' + c[(i + k) % 4] + '"/>'; }
    });
    return '<path d="' + t + '" fill="none" stroke="#062a2e" stroke-width="5"/>' + b;
  }
  // Discokuglen og de lyspletter, den kaster rundt i stuen.
  function dots() {
    var t = '', c = ['#fff6e6', '#ffc94a', '#8fd0ff', '#f7a8d0'];
    for (var i = 0; i < 70; i++) { var a = i * 2.4, q = 60 + Math.sqrt(i / 70) * 430; t += '<ellipse cx="' + (500 + q * Math.cos(a)).toFixed(0) + '" cy="' + (500 + q * Math.sin(a)).toFixed(0) + '" rx="' + (3 + i % 4) + '" ry="' + (2 + i % 3) + '" fill="' + c[i % 4] + '" opacity=".4"/>'; }
    return '<svg viewBox="0 0 1000 1000" style="position:absolute">' + t + '</svg>';
  }
  function ball() {
    var t = '<path d="M75 0V22" stroke="#fff6e6" stroke-width="3"/><circle cx="75" cy="92" r="70" fill="#3b4657"/>', c = ['#fff6e6', '#8fd0ff', '#c5d2e6', '#f7a8d0', '#93a4bd', '#ffc94a', '#dfe7f3'];
    for (var y = -4; y <= 4; y++) { var w = Math.sqrt(1 - Math.pow(y / 4.8, 2)) * 68, n = 9;
      for (var x = 0; x < n; x++) { var a = -Math.PI / 2 + Math.PI * x / n, b = a + Math.PI / n, x1 = 75 + w * Math.sin(a), x2 = 75 + w * Math.sin(b); t += '<rect x="' + (x1 + 1).toFixed(1) + '" y="' + (92 + y * 14 - 6) + '" width="' + Math.max(1, x2 - x1 - 2).toFixed(1) + '" height="12" fill="' + c[(x * 3 + (y + 4) * 5) % 7] + '"/>'; } }
    return '<svg class="b" viewBox="0 0 150 170">' + t + '</svg>';
  }
  var css = '#scene,#scene svg,#scene canvas,#scene i{position:fixed;left:0;top:0;width:100%;height:100%}#scene{z-index:-1;pointer-events:none}' +
    '#scene i{background:#0b3d42;opacity:0;transition:opacity .8s,background-color .6s}.calm #scene i{opacity:.86}.show #scene i{opacity:1;background:var(--bg)}.show #scene canvas,.fest #scene canvas{z-index:2}' +
    '#disco{position:fixed;left:0;top:0;width:100%;height:100%;overflow:hidden;opacity:0;transition:opacity .5s;z-index:1}.show #disco{opacity:1}' +
    '#disco .r{position:absolute;left:50%;top:7vh;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;background:repeating-conic-gradient(rgba(255,255,255,.1) 0 9deg,transparent 9deg 18deg)}' +
    '#disco .d{position:absolute;left:50%;top:7vh;width:200vmax;height:200vmax;margin:-100vmax 0 0 -100vmax}' +
    '.show #disco .r{animation:spin 90s linear infinite}.show #disco .d{animation:spin 50s linear infinite reverse}@keyframes spin{to{transform:rotate(360deg)}}' +
    '#disco svg.b{left:50%;top:0;width:15vh;height:17vh;margin-left:-7.5vh}@media(orientation:portrait){#disco svg.b{display:none}}' +
    '#crowd{transform-origin:960px 1080px;transition:transform .9s cubic-bezier(.5,0,.3,1)}.calm #crowd{transform:translateY(520px)}' +
    '@media(orientation:portrait){#crowd{transform:scale(.66)}}' +
    '.bob{animation:bob 2.2s ease-in-out infinite}.calm .bob,.calm .tw{animation:none}@keyframes bob{50%{transform:translateY(-12px)}}' +
    '.tw{animation:tw .5s steps(2) infinite}@keyframes tw{50%{opacity:.45}}';
  var cv, g, sparks = [], rockets = [], next = 0, still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var COL = ['#ffc94a', '#ff7a66', '#f7a8d0', '#8fd0ff', '#fff6e6'];
  function frame() {
    requestAnimationFrame(frame);
    frame.n = !frame.n; if (frame.n) return; // halv fart er rigeligt til et TV
    var W = cv.width, H = cv.height, calm = document.body.classList.contains('calm'), now = Date.now();
    if (calm && !sparks.length && !rockets.length) return;
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    if (!calm && now > next) { next = now + (fest ? 170 + Math.random() * 330 : 700 + Math.random() * 1500); if (api.onRocket) api.onRocket(); rockets.push({ x: W * (.06 + Math.random() * .88), y: H * .8, to: H * (.08 + Math.random() * (fest ? .42 : .3)), c: COL[Math.floor(Math.random() * 5)] }); }
    rockets = rockets.filter(function (r) {
      r.y -= H * .017; g.fillStyle = '#ffe08a'; g.fillRect(r.x, r.y, 3, 6);
      if (r.y > r.to) return true;
      if (api.onBurst) api.onBurst(r.x / W * 2 - 1);
      if (sparks.length > 620) return false;
      var n = fest ? 52 : 34, v = (fest ? 4.4 : 3) + Math.random() * (fest ? 4 : 2.2);
      for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, q = v * (i % 2 ? .6 : 1); sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, l: 1, c: i % 2 ? '#fff6e6' : r.c }); }
      return false;
    });
    sparks = sparks.filter(function (p) {
      p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .045; p.l -= .021;
      if (p.l <= 0) return false;
      g.globalAlpha = p.l; g.fillStyle = p.c; g.fillRect(p.x, p.y, 3.4, 3.4); g.globalAlpha = 1; return true;
    });
    if (calm && !sparks.length) g.clearRect(0, 0, W, H);
  }
  // Pokaler: guld, sølv og bronze
  function cup(rank) {
    var c = [['#ffc94a', '#fff0b8', '#d9921a'], ['#d3dde6', '#ffffff', '#8b9cab'], ['#e09a5e', '#ffd3a8', '#a45a24']][Math.min(rank, 3) - 1];
    return '<g><path d="M26 16H4c0 26 8 40 28 42M94 16h22c0 26-8 40-28 42" fill="none" stroke="' + c[2] + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M22 4h76c0 44-10 72-32 78v14h-12V82C32 76 22 48 22 4z" fill="' + c[0] + '"/><path d="M32 12h12c0 26 3 44 12 58-16-8-24-30-24-58z" fill="' + c[1] + '"/><rect x="17" y="0" width="86" height="10" rx="5" fill="' + c[1] + '"/>' +
      '<path d="M66 22l5 11 12 1-9 8 3 12-11-6-10 6 2-12-9-8 12-1z" fill="' + c[2] + '"/><path d="M40 96h40l6 16H34z" fill="' + c[2] + '"/></g>';
  }
  // En vinder, der løfter sin pokal over hovedet
  function winner(emoji, rank, shirt) {
    return '<svg class="win" viewBox="0 0 240 300"><path d="M48 300v-46c0-34 28-50 72-50s72 16 72 50v46z" fill="' + shirt + '"/><path d="M62 236L40 152L92 104M178 236L200 152L148 104" fill="none" stroke="' + shirt + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="92" cy="103" r="14" fill="#f3c7a2"/><circle cx="148" cy="103" r="14" fill="#f3c7a2"/><g transform="translate(60 0)">' + cup(rank) + '</g><circle cx="120" cy="170" r="45" fill="#fff6e6"/><text x="120" y="190" font-size="56" text-anchor="middle">' + emoji + '</text></svg>';
  }
  var fest = false;
  var api = {
    cup: function (rank) { return '<svg class="cup" viewBox="0 0 120 114" aria-hidden="true">' + cup(rank) + '</svg>'; },
    winner: winner,
    // Slutscenen: tæt og stort fyrværkeri foran byen.
    finale: function (on) { fest = !!on; document.body.classList.toggle('fest', fest); },
    calm: function (on) { document.body.classList.toggle('calm', !!on); },
    // Farven for spørgsmål nr. qi. -1 slukker showet.
    show: function (qi) {
      var c = document.body.classList; c.toggle('show', qi >= 0);
      for (var i = 0; i < 5; i++) c.toggle('show' + i, qi >= 0 && qi % 5 === i);
    },
    boom: function () {
      if (still || !cv) return;
      for (var k = 0; k < 5; k++) setTimeout(function () {
        rockets.push({ x: cv.width * (.08 + Math.random() * .84), y: cv.height * .45, to: cv.height * (.42 - Math.random() * .3), c: COL[Math.floor(Math.random() * 5)] });
      }, k * 260);
    },
    mount: function () {
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      var d = document.createElement('div'); d.id = 'scene'; d.setAttribute('aria-hidden', 'true');
      var svg = '<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice">';
      d.innerHTML = svg + '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062a2e"/><stop offset=".55" stop-color="#0b3d42"/><stop offset=".85" stop-color="#2b6a68"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#sky)"/>' +
        (still ? burst(1660, 210, 130, '#ff7a66') + burst(1010, 160, 95, '#8fd0ff') + burst(190, 230, 105, '#f7a8d0') : '') + '</svg><canvas></canvas>' +
        svg + town() + lights() + '<g id="crowd">' + P.map(person).join('') + '</g></svg><i></i><div id="disco"><div class="r"></div><div class="d">' + dots() + '</div>' + ball() + '</div>';
      document.body.insertBefore(d, document.body.firstChild);
      cv = d.querySelector('canvas'); g = cv.getContext('2d');
      function size() { var r = innerWidth / Math.max(innerHeight, 1); cv.height = 540; cv.width = Math.round(540 * r); }
      size(); addEventListener('resize', size);
      if (!still) requestAnimationFrame(frame);
    }
  };
  return api;
})();
