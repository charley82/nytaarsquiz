// Musik og lyde på TV'et. Alt i mappen lyd/ er lavet til denne quiz.
var Sound = (function () {
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, out, buf = {}, want = null, now = null, wanted = {}, mute = false, live = 0;
  var LOOPS = { fest: 33.1034, svar: 34.2857, vinder: 30.4762 };       // længde i sekunder
  var LEVEL = { fest: .34, svar: .26, vinder: .4 };                    // musikkens styrke
  var HITS = ['brag1', 'brag2', 'brag3', 'floejt', 'trommer', 'fanfare', 'rigtigt', 'plads'];
  if (AC) { try { ctx = new AC(); out = ctx.createGain(); out.gain.value = .7; var lim = ctx.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; lim.attack.value = .003; out.connect(lim); lim.connect(ctx.destination); } catch (e) { ctx = null; } }
  function load(n) {
    if (!ctx) return;
    fetch('lyd/' + n + '.mp3').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (a) {
      ctx.decodeAudioData(a, function (b) { buf[n] = b; if (n === want) play(); }, function () {});
    }).catch(function () { setTimeout(function () { load(n); }, 5000); });
  }
  Object.keys(LOOPS).concat(HITS).forEach(load);
  function on() { return !!ctx && ctx.state === 'running'; }
  function fade(x, s) { x.g.gain.cancelScheduledValues(ctx.currentTime); x.g.gain.setTargetAtTime(0, ctx.currentTime, s / 3); x.src.stop(ctx.currentTime + s * 2); }
  function play() {
    if (!on() || (now && now.n === want && now.id === wanted.id)) return;
    if (now) { fade(now, .5); now = null; }
    if (!want || !buf[want]) return;
    var s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf[want]; s.loop = true; s.loopStart = .5; s.loopEnd = .5 + LOOPS[want];
    g.gain.value = 0; g.gain.setTargetAtTime(LEVEL[want], ctx.currentTime, .15);
    s.connect(g); g.connect(out); s.start(0, .5); now = { n: want, id: wanted.id, src: s, g: g };
  }
  return {
    on: on, possible: !!ctx,
    unlock: function () { if (ctx && ctx.state !== 'running') { var p = ctx.resume(); if (p && p.then) p.then(play).catch(function () {}); } },
    // id: samme nummer med nyt id starter forfra
    music: function (n, id) { want = n; wanted.id = id || ''; if (ctx) play(); },
    mute: function (m) { if (!ctx || mute === !!m) return; mute = !!m; out.gain.setTargetAtTime(mute ? 0 : .7, ctx.currentTime, .1); },
    // o: v = styrke, pan = -1..1, rate = tonehøjde, at = sekunder fra nu
    hit: function (n, o) {
      if (!on() || !buf[n] || live > 9) return null;
      o = o || {}; var s = ctx.createBufferSource(), g = ctx.createGain(), last = g;
      s.buffer = buf[n]; s.playbackRate.value = o.rate || 1; g.gain.value = o.v == null ? .8 : o.v; s.connect(g);
      if (ctx.createStereoPanner && o.pan) { var p = ctx.createStereoPanner(); p.pan.value = o.pan; g.connect(p); last = p; }
      last.connect(out); live++; s.onended = function () { live--; };
      s.start(ctx.currentTime + (o.at || 0)); return { src: s, g: g };
    },
    stop: function (h) { if (h) try { fade(h, .15); } catch (e) {} }
  };
})();
