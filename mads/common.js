// Fælles kode: forbindelse, signering og små hjælpere.
// Skrevet i ældre JavaScript, så også TV-browsere kan være med.
var Quiz = (function () {
  var demo = /^demo:/.test(window.name) && window.parent !== window;
  var DEMO_PUB = 'RusABPg5VqxLLndXhP8Ta7K2qpOKR0OYuJlr0A978HE=';
  var base = 'nytaarsquiz/' + CFG.room + '/';
  var enc = new TextEncoder(), dec = new TextDecoder();

  function b64(u) { var s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function unb64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  var pub = unb64(demo ? DEMO_PUB : CFG.hostPublicKey);

  function hostKeys(secret) {
    var seed = nacl.hash(enc.encode(secret.trim().toLowerCase())).slice(0, 32);
    var pair = nacl.sign.keyPair.fromSeed(seed);
    return { ok: b64(pair.publicKey) === b64(pub), sign: pair.secretKey, box: nacl.hash(seed).slice(0, 32) };
  }
  // Kun beskeder underskrevet med værtens hemmelige nøgle bliver godtaget.
  function seal(obj, keys) {
    var m = JSON.stringify(obj);
    return JSON.stringify({ m: m, s: b64(nacl.sign.detached(enc.encode(m), keys.sign)) });
  }
  function unseal(str) {
    try {
      var o = JSON.parse(str);
      return nacl.sign.detached.verify(enc.encode(o.m), unb64(o.s), pub) ? JSON.parse(o.m) : null;
    } catch (e) { return null; }
  }
  function hide(obj, keys) {
    var n = nacl.randomBytes(24);
    return JSON.stringify({ n: b64(n), c: b64(nacl.secretbox(enc.encode(JSON.stringify(obj)), n, keys.box)) });
  }
  function unhide(str, keys) {
    try { var o = JSON.parse(str); return JSON.parse(dec.decode(nacl.secretbox.open(unb64(o.c), unb64(o.n), keys.box))); }
    catch (e) { return null; }
  }

  // --- Forbindelse -------------------------------------------------------
  function connect(topics, onMsg, onStatus) {
    var mine = {}, clients = [], hiddenAt = 0, last = null;
    function status() {
      var up = demo || clients.some(function (c) { return c && c.connected; });
      if (up !== last) { last = up; if (onStatus) onStatus(up); }
    }
    function handle(topic, text) {
      if (topic.indexOf(base) !== 0) return;
      onMsg(topic.slice(base.length), text);
    }
    if (demo) {
      window.addEventListener('message', function (e) {
        if (e.source === window.parent && e.data && e.data.quiz === 'msg') handle(e.data.topic, e.data.text);
      });
      window.parent.postMessage({ quiz: 'sub' }, '*');
      setTimeout(status, 0);
      return {
        up: function () { return true; },
        pub: function (t, text, retain) { window.parent.postMessage({ quiz: 'pub', topic: base + t, text: text, retain: !!retain }, '*'); }
      };
    }
    function open(i) {
      var c = mqtt.connect(CFG.brokers[i], {
        clientId: 'nq' + Math.random().toString(36).slice(2, 12), keepalive: 20,
        reconnectPeriod: 2000, connectTimeout: 8000, clean: true
      });
      clients[i] = c;
      c.on('connect', function () {
        c.subscribe(topics.map(function (t) { return base + t; }), { qos: 1 });
        Object.keys(mine).forEach(function (t) { c.publish(base + t, mine[t], { qos: 1, retain: true }); });
        status();
      });
      c.on('message', function (t, p) { handle(t, p.toString()); });
      c.on('close', status);
      c.on('error', function () {});
    }
    CFG.brokers.forEach(function (_, i) { open(i); });
    setTimeout(status, 2500);
    // En telefon, der har sovet, har ofte en død forbindelse. Start forfra.
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (hiddenAt && Date.now() - hiddenAt > 4000) clients.forEach(function (c, i) { c.end(true); open(i); });
    });
    return {
      up: function () { return !!last; },
      pub: function (t, text, retain) {
        if (retain) mine[t] = text;
        clients.forEach(function (c) { if (c.connected) c.publish(base + t, text, { qos: retain ? 1 : 0, retain: !!retain }); });
      }
    };
  }

  // Følger værtens tilstand og ur. Alle enheder tæller ned efter samme ur.
  function follow(topics, onState, onStatus) {
    var rev = 0, off = [], who = null, api = { state: null }, began = Date.now(), seen = 0;
    // Er værtens side åben lige nu? Den sender et livstegn hvert andet sekund.
    api.host = function () { return Date.now() - Math.max(seen, began) < 9000; };
    api.now = function () { return Date.now() - (off.length ? Math.min.apply(null, off) : 0); };
    api.bus = connect(['s', 't'].concat(topics || []), function (t, text) {
      if (t === 't') {
        var k = unseal(text); if (!k) return;
        seen = Date.now();
        if (k.h !== who) { who = k.h; off = []; }
        off.push(Date.now() - k.t); if (off.length > 12) off.shift();
      } else if (t === 's') {
        var s = unseal(text); if (!s || s.v <= rev) return;
        rev = s.v; api.state = s; onState(s);
      }
    }, onStatus);
    return api;
  }

  // --- Hjælpere ----------------------------------------------------------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function store(k, v) {
    k = (demo ? window.name : 'nq') + ':' + CFG.room + ':' + k;
    try {
      if (v === undefined) return demo ? null : JSON.parse(localStorage.getItem(k));
      if (!demo) localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function stayAwake() {
    function ask() { if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').catch(function () {}); }
    document.addEventListener('visibilitychange', ask);
    document.addEventListener('click', ask, { once: true });
    ask();
  }
  function link(page) { return location.href.replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + page; }
  function pts(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.'); }

  // Uret: hvert sekund er et minut. Viseren går fra halv tolv til midnat.
  function clockSvg() {
    var t = '';
    for (var i = 0; i < 60; i++) {
      var big = i % 5 === 0;
      t += '<line x1="100" y1="' + (big ? 13 : 13) + '" x2="100" y2="' + (big ? 26 : 18) + '" stroke="#072b2f" stroke-width="' + (big ? 5 : 2) + '" transform="rotate(' + i * 6 + ' 100 100)"/>';
    }
    return '<svg viewBox="0 0 200 200" class="clock" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="#072b2f"/><circle cx="100" cy="100" r="92" fill="#fff6e6"/>' +
      '<path class="wedge" fill="#ff7a66"/>' + t +
      '<line class="hh" x1="100" y1="108" x2="100" y2="56" stroke="#072b2f" stroke-width="9" stroke-linecap="round"/>' +
      '<line class="mh" x1="100" y1="112" x2="100" y2="30" stroke="#072b2f" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="100" cy="100" r="9" fill="#072b2f"/></svg>';
  }
  function setClock(el, left) { // left: 1 = fuld tid, 0 = midnat
    var svg = el.querySelector('.clock'); if (!svg) return;
    var a = 360 - 180 * left, r = a * Math.PI / 180;
    svg.querySelector('.mh').setAttribute('transform', 'rotate(' + a + ' 100 100)');
    svg.querySelector('.hh').setAttribute('transform', 'rotate(' + (360 - 15 * left) + ' 100 100)');
    svg.querySelector('.wedge').setAttribute('d', left <= 0 ? '' :
      'M100 100 L' + (100 + 74 * Math.sin(r)) + ' ' + (100 - 74 * Math.cos(r)) + ' A74 74 0 0 1 100 26 Z');
  }

  return { demo: demo, hostKeys: hostKeys, seal: seal, unseal: unseal, hide: hide, unhide: unhide, connect: connect, follow: follow,
    esc: esc, store: store, stayAwake: stayAwake, link: link, pts: pts, clockSvg: clockSvg, setClock: setClock, L: ['A', 'B', 'C', 'D'] };
})();
