// Quizmotoren. Kører kun på værtens side og bestemmer alt.
function createHost(keys, onChange) {
  var me = Math.random().toString(36).slice(2, 10), claim = Date.now();
  var H = null, passive = false, ready = false, liveTick = 0, lastTick = 0, autoAt = 0;
  var pending = {}, remote = null;

  function quiz() { return QUIZZES.filter(function (z) { return H && z.id === H.quiz; })[0] || QUIZZES[0]; }
  function list() { return quiz().list; }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  function fresh(players) {
    return { g: uid(), sid: uid(), v: 0, phase: 'lobby', qi: -1, startAt: 0, endsAt: 0, revealAt: 0, players: players || {}, out: [], ans: {}, skip: [] };
  }
  // Ens blanding hver gang for samme spil, så en genindlæsning ikke flytter svarene.
  function order(qi) {
    var h = 7, s = H.sid + ':' + qi, o = [0, 1, 2, 3], i, j, t;
    for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    for (i = 3; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; j = (h >>> 16) % (i + 1); t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }
  function right(qi) { return order(qi).indexOf(0); }
  function points(a, qi) {
    if (!a || a.c !== right(qi)) return 0;
    var left = 1 - Math.max(0, Math.min(1, a.ms / (CFG.seconds * 1000)));
    return Math.round(CFG.minPoints + (CFG.maxPoints - CFG.minPoints) * left);
  }
  function ids() { return Object.keys(H.players); }
  function total(pid, upTo) {
    var s = 0;
    for (var q = 0; q <= upTo; q++) if (H.skip.indexOf(q) < 0) s += points((H.ans[q] || {})[pid], q);
    return s;
  }
  function ranks(upTo) {
    var t = {}, r = {};
    ids().forEach(function (p) { t[p] = total(p, upTo); });
    ids().forEach(function (p) { r[p] = 1 + ids().filter(function (o) { return t[o] > t[p]; }).length; });
    return { t: t, r: r };
  }
  function closed() { return H.phase === 'question' ? H.qi - 1 : H.qi; }

  function publicState() {
    var upTo = closed(), now = ranks(upTo), was = ranks(upTo - 1), an = H.ans[H.qi] || {}, open = H.phase === 'question';
    var s = { v: H.v, h: me, g: H.g, sid: H.sid, phase: H.phase, title: quiz().name, qi: H.qi, n: list().length, startAt: H.startAt, endsAt: H.endsAt, out: H.out, mute: !!H.mute,
      players: ids().map(function (p) {
        var a = an[p], o = { id: p, n: H.players[p].n, a: H.players[p].a, s: now.t[p], r: now.r[p] };
        if (H.qi >= 0) { o.pr = was.r[p]; o.has = !!a; }
        if (!open && H.qi >= 0) { o.d = now.t[p] - was.t[p]; o.c = a ? a.c : -1; o.ms = a ? a.ms : 0; }
        return o;
      }).sort(function (a, b) { return b.s - a.s || a.n.localeCompare(b.n, 'da'); }) };
    if (H.qi >= 0) {
      var q = list()[H.qi], o = order(H.qi);
      s.q = { k: q.k, q: q.q, a: o.map(function (i) { return q.a[i]; }) };
      if (!open) { s.right = right(H.qi); s.q.f = q.f; s.last = H.qi === list().length - 1; }
    }
    return s;
  }
  var bus = Quiz.connect(['s', 't', 'h', 'p/+', 'a/+/+/+'], function (t, text) {
    var x = t.split('/'), m;
    if (t === 't' || t === 's') {
      m = Quiz.unseal(text); if (!m) return;
      if (t === 't') {
        if (m.h === me) { liveTick = Date.now(); return; }
        if (m.claim > claim && !passive) { passive = true; emit(); }
      }
    } else if (t === 'h') {
      m = Quiz.unhide(text, keys); if (m && m.g && (!remote || m.v > remote.v)) remote = m;
      if (passive && m && m.g && m.v > H.v) { H = m; emit(); }
    } else {
      if (!text) return;
      try { m = JSON.parse(text); } catch (e) { return; }
      if (!ready) { pending[t] = text; return; }
      if (x[0] === 'p') join(x[1], m); else if (x[0] === 'a') answer(x[1], +x[2], x[3], m);
    }
  }, function () { onChange(api); });

  function join(pid, m) {
    if (passive || H.out.indexOf(pid) >= 0 || typeof m.n !== 'string') return;
    if (m.g && m.g !== H.g) return;
    var n = m.n.replace(/\s+/g, ' ').trim().slice(0, 14), a = String(m.a || '🎉').slice(0, 8);
    if (!n || (!H.players[pid] && ids().length >= 40)) return;
    var o = H.players[pid];
    if (o && o.n === n && o.a === a) return;
    H.players[pid] = { n: n, a: a }; save();
  }
  function answer(sid, qi, pid, m) {
    if (passive || sid !== H.sid || qi !== H.qi || !H.players[pid]) return;
    if (!(m.c >= 0 && m.c <= 3) || !(m.ms >= 0 && m.ms <= CFG.seconds * 1000 + 500)) return;
    // Lidt nåde til svar, der var undervejs, da tiden gik.
    if (H.phase !== 'question' && !(H.phase === 'reveal' && Date.now() - H.revealAt < 4000)) return;
    var A = H.ans[qi] || (H.ans[qi] = {});
    if (A[pid]) return;
    A[pid] = { c: m.c, ms: Math.round(m.ms) }; save();
  }

  function emit() { onChange(api); }
  function publish() {
    bus.pub('s', Quiz.seal(publicState(), keys), true);
    bus.pub('h', Quiz.hide(H, keys), true);
  }
  function save() { H.v = Math.max(H.v + 1, Date.now()); Quiz.store('host', H); publish(); emit(); }

  function ask(qi) {
    H.qi = qi; H.phase = 'question'; H.ans[qi] = {};
    H.startAt = Date.now() + quiz().read * 1000; H.endsAt = H.startAt + CFG.seconds * 1000; save();
  }
  function reveal() { H.phase = 'reveal'; H.revealAt = Date.now(); autoAt = Date.now(); save(); }
  function isLast() { return H.qi >= list().length - 1; }

  function loop() {
    if (!ready || passive) return;
    var now = Date.now();
    if (now - lastTick > 1900) {
      bus.pub('t', Quiz.seal({ t: now, h: me, claim: claim }, keys), false); lastTick = now;
      if (Math.floor(now / 10000) !== Math.floor((now - 2000) / 10000)) publish();
    }
    if (H.phase === 'question') {
      var n = ids().length, k = Object.keys(H.ans[H.qi] || {}).length;
      // Slut kun runden, når forbindelsen er frisk. Ellers kan svar mangle.
      var fresh = Quiz.demo || now - liveTick < 4500;
      if (n && k >= n && now > H.startAt + 500) { reveal(); }
      else if (now > H.endsAt + 1200 && fresh) reveal();
    } else if (H.phase === 'reveal' && !isLast() && now - H.revealAt > CFG.revealSeconds * 1000) {
      H.phase = 'score'; autoAt = now; save();
    }
  }

  var api = {
    get H() { return H; }, get passive() { return passive; }, get ready() { return ready; },
    up: function () { return bus.up(); },
    pub: function () { return publicState(); },
    isLast: isLast,
    next: function () {
      if (!ready || passive || Date.now() - autoAt < 800) return;
      if (H.phase === 'lobby') { if (ids().length) ask(0); }
      else if (H.phase === 'question') reveal();
      else if (H.phase === 'reveal') { H.phase = isLast() ? 'final' : 'score'; save(); }
      else if (H.phase === 'score') ask(H.qi + 1);
      autoAt = Date.now();
    },
    skip: function () {
      if (passive || H.phase !== 'question') return;
      H.skip.push(H.qi);
      if (isLast()) { H.phase = 'final'; save(); } else ask(H.qi + 1);
    },
    // Slut før tid: vis podiet med de point, der er nu.
    finish: function () {
      if (!ready || passive || H.phase === 'final' || H.qi < 0) return;
      if (H.phase === 'question') H.skip.push(H.qi);
      H.phase = 'final'; save();
    },
    // Kun til prøveudgaven: hop til slutscenen med opdigtede svar.
    demoEnd: function () {
      if (!Quiz.demo || !ready) return;
      H.sid = uid();
      for (var q = 0; q < list().length; q++) { H.ans[q] = {}; ids().forEach(function (p) { H.ans[q][p] = { c: Math.random() < .65 ? right(q) : (right(q) + 1) % 4, ms: 2000 + Math.random() * 18000 }; }); }
      H.skip = []; H.qi = list().length - 1; H.phase = 'final'; save();
    },
    kick: function (pid) { delete H.players[pid]; H.out.push(pid); bus.pub('p/' + pid, '', true); save(); },
    again: function () {
      clearAnswers();
      var g = H.g, out = H.out, p = H.players; var mu = H.mute, z = H.quiz; H = fresh(p); H.mute = mu; H.quiz = z; H.g = g; H.out = out; save();
    },
    wipe: function () { clearAnswers(); ids().forEach(function (p) { bus.pub('p/' + p, '', true); }); var mu = H.mute, z = H.quiz; H = fresh(); H.mute = mu; H.quiz = z; save(); },
    quiz: quiz, list: list,
    // Quizzen kan kun skiftes i lobbyen, før første spørgsmål.
    choose: function (id) { if (!ready || passive || H.phase !== 'lobby') return; H.quiz = id; save(); },
    sound: function () { if (!ready || passive) return; H.mute = !H.mute; save(); },
    take: function () { claim = Date.now(); passive = false; if (remote && remote.v > H.v) H = remote; lastTick = 0; save(); }
  };
  function clearAnswers() {
    Object.keys(H.ans).forEach(function (q) { Object.keys(H.ans[q]).forEach(function (p) { bus.pub('a/' + H.sid + '/' + q + '/' + p, '', true); }); });
  }

  // Vent kort på et gemt spil, så en ny telefon eller pc kan fortsætte det.
  var began = Date.now();
  var boot = setInterval(function () {
    var waited = Date.now() - began;
    if (!Quiz.demo && !(bus.up() && waited > 2500) && waited < 9000) return;
    clearInterval(boot);
    var local = Quiz.store('host');
    H = local && local.g ? local : null;
    if (remote && (!H || remote.v > H.v)) H = remote;
    if (!H) H = fresh();
    ready = true;
    Object.keys(pending).forEach(function (t) {
      var x = t.split('/'), m = JSON.parse(pending[t]);
      if (x[0] === 'p') join(x[1], m); else answer(x[1], +x[2], x[3], m);
    });
    save();
    setInterval(loop, 200);
  }, 150);
  return api;
}
