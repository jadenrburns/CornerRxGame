  /* ======================================================================
     v42 extras (spliced into game.js by build.sh at the @EXT marker):
     sound, streak rewards, shift review, "why not" notes, memory checks,
     flashcards + medals + goldfish, share card, and the new visitors
     ====================================================================== */

  /* ---- sound: tiny synthesized effects, no files ---- */
  const SFX = (function () {
    let ctx = null;
    const SND = {
      ok: [[660, 0, .09, 'triangle', .2], [990, .08, .16, 'triangle', .2]],
      bad: [[190, 0, .22, 'sawtooth', .12], [140, .16, .3, 'sawtooth', .12]],
      coin: [[1200, .12, .05, 'square', .05], [1600, .17, .12, 'square', .05]],
      streak: [[523, 0, .1, 'triangle', .18], [659, .09, .1, 'triangle', .18], [784, .18, .1, 'triangle', .18], [1047, .27, .25, 'triangle', .2]],
      unlock: [[784, 0, .12, 'sine', .22], [988, .12, .12, 'sine', .22], [1319, .24, .12, 'sine', .22], [1568, .36, .4, 'sine', .22]],
      bell: [[1320, 0, .08, 'sine', .1], [990, .1, .2, 'sine', .1]],
      ring: [[880, 0, .12, 'square', .05], [660, .14, .12, 'square', .05], [880, .4, .12, 'square', .05], [660, .54, .12, 'square', .05]],
      huh: [[420, 0, .12, 'sine', .18], [360, .1, .14, 'sine', .18], [300, .22, .22, 'sine', .18]],
      flip: [[500, 0, .05, 'triangle', .13], [750, .04, .07, 'triangle', .13]],
      got: [[600, 0, .08, 'triangle', .18], [900, .08, .14, 'triangle', .18]],
      shift: [[523, 0, .12, 'triangle', .2], [659, .12, .12, 'triangle', .2], [784, .24, .12, 'triangle', .2], [659, .36, .1, 'triangle', .2], [784, .46, .1, 'triangle', .2], [1047, .56, .4, 'triangle', .22]],
      siren: [[700, 0, .18, 'square', .05], [900, .18, .18, 'square', .05], [700, .36, .18, 'square', .05]],
      thud: [[110, 0, .14, 'sine', .3], [80, .1, .2, 'sine', .25]]
    };
    function ac() {
      if (ctx === null) { try { const C = window.AudioContext || window.webkitAudioContext; ctx = C ? new C() : false; } catch (e) { ctx = false; } }
      if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } }
      return ctx;
    }
    return {
      play: function (n) {
        if (S.sfx === false) return;
        try {
          const a = ac(); if (!a) return; const t = a.currentTime;
          (SND[n] || []).forEach(function (s) {
            const o = a.createOscillator(), g = a.createGain(), t0 = t + s[1];
            o.type = s[3]; o.frequency.value = s[0];
            g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(s[4], t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + s[2]);
            o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + s[2] + 0.03);
          });
        } catch (e) { /* ignore */ }
      }
    };
  })();


  /* ---- music: lofi tapes for the counter radio, made with WebAudio (no audio files). MUS_TAPES holds the music for each tape id in SHOP_TAPES (shop.js). Plays only while the Tape radio is placed and Music is on; starts after the first tap or key; pauses when the tab is hidden ---- */
  const MUS_TAPES = {
    t1: { bpm: 76, ch: [{ b: 48, n: [60, 64, 67, 71, 74] }, { b: 45, n: [57, 60, 64, 67, 71] }, { b: 50, n: [62, 65, 69, 72, 76] }, { b: 43, n: [59, 62, 65, 69, 71] }], pen: [67, 69, 72, 74, 76, 79, 81, 84], kick: [0, 5], snare: 4, sw: 0.14, mel: 0.5, lp: 4200 },
    t2: { bpm: 84, ch: [{ b: 45, n: [57, 60, 64, 67, 71] }, { b: 38, n: [62, 65, 69, 72, 76] }, { b: 43, n: [59, 62, 65, 69, 76] }, { b: 48, n: [59, 64, 67, 71, 74] }], pen: [69, 72, 74, 76, 79, 81, 84, 88], kick: [0, 5], snare: 4, sw: 0.12, mel: 0.6, lp: 3800, rel: 2.2, pad: 0.03, arp: [0, 2, 1, 3, 2, 4, 3, 1] },
    t3: { bpm: 92, ch: [{ b: 50, n: [62, 65, 69, 72, 76] }, { b: 43, n: [59, 62, 64, 65, 69] }, { b: 48, n: [64, 67, 71, 74, 79] }, { b: 45, n: [61, 64, 67, 69, 73] }], pen: [72, 74, 76, 79, 81, 84, 86, 88], kick: [0, 3, 6], snare: 4, sw: 0.26, mel: 0.6, lp: 4800, rel: 1.4, stab: [2, 3, 6], pad: 0.02 },
    t4: { bpm: 80, ch: [{ b: 41, n: [60, 64, 67, 69, 72] }, { b: 40, n: [59, 62, 66, 67, 71] }, { b: 38, n: [60, 65, 69, 72, 76] }, { b: 43, n: [59, 64, 65, 69, 74] }], pen: [67, 69, 72, 74, 76, 79], kick: [0, 5], snare: 4, sw: 0.18, mel: 0, lp: 3400, rel: 2.4, pad: 0.035, arp: [0, 1, 2, 1, 3, 2, 1, 0], voice: { vowel: 'aah', vol: 0.07, ph: [[0, 72, 3], [3, 76, 2], [5, 74, 3], [8, 71, 4], [13, 74, 3], [16, 69, 3], [19, 72, 2], [21, 74, 3], [24, 74, 4], [29, 71, 3]] } },
    t5: { bpm: 88, ch: [{ b: 41, n: [57, 60, 64, 65, 69] }, { b: 43, n: [59, 62, 64, 67, 69] }, { b: 40, n: [59, 62, 64, 67, 71] }, { b: 45, n: [57, 60, 64, 67, 72] }], pen: [69, 72, 74, 76, 77, 81, 84, 86], kick: [0, 4], snare: 2, sw: 0.12, mel: 0.55, lp: 5200 }
  };
  MUS_TAPES.t6 = Object.assign({}, MUS_TAPES.t2, { bpm: 70, ch: [{ b: 45, n: [57, 60, 64, 67, 71] }, { b: 41, n: [57, 60, 65, 69, 72] }, { b: 48, n: [60, 64, 67, 71, 74] }, { b: 43, n: [59, 62, 67, 69, 74] }], mel: 0.5, lp: 3200 });
  MUS_TAPES.t7 = Object.assign({}, MUS_TAPES.t5, { bpm: 96, ch: [{ b: 48, n: [60, 64, 67, 71, 74] }, { b: 45, n: [57, 60, 64, 67, 71] }, { b: 41, n: [60, 65, 69, 72, 76] }, { b: 43, n: [59, 62, 67, 69, 74] }] });
  const MUS = (() => {
    let a = null, bus = null, lp = null, nz = null, timer = null, nextT = 0, step = 0, bar = 0, mi = 2, started = false, ready = false, active = false;
    const tp = () => MUS_TAPES[(S.store || {}).tape] || MUS_TAPES.t1, sp = () => 60 / tp().bpm / 2, mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const radioOwned = () => ((S.store || {}).deco || []).indexOf('radio') >= 0;
    function init() {
      if (ready) return !!a;
      ready = true;
      try {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
        a = new C(); bus = a.createGain(); bus.gain.value = 0;
        lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
        const dl = a.createDelay(1); dl.delayTime.value = 0.4; const fb = a.createGain(); fb.gain.value = 0.28; const wet = a.createGain(); wet.gain.value = 0.22;
        bus.connect(lp); lp.connect(a.destination); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(a.destination);
        nz = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      } catch (err) { a = null; }
      return !!a;
    }
    function tone(t, f, dur, type, vol, cut, atk, rel) {
      const o = a.createOscillator(), g = a.createGain(), fl = a.createBiquadFilter();
      o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = cut;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);
      o.connect(fl); fl.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + rel + 0.05);
    }
    function hit(t, dur, vol, type, freq) {
      const s = a.createBufferSource(), g = a.createGain(), fl = a.createBiquadFilter();
      s.buffer = nz; fl.type = type; fl.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(fl); fl.connect(g); g.connect(bus); s.start(t); s.stop(t + dur + 0.02);
    }
    function kick(t) {
      const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(0.34, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.3);
    }
    function voice(t, m, dur, V) {
      const f = mf(m), mix = a.createGain(), fl = a.createBiquadFilter(), env = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(), dl = a.createGain();
      const fm = V.vowel === 'ooh' ? [[350, 6, 1], [800, 8, 0.4]] : [[730, 7, 1], [1090, 9, 0.6]];
      [-7, 7].forEach(dt => { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; lg.connect(o.detune); o.connect(mix); o.start(t); o.stop(t + dur + 0.9); });
      lfo.frequency.value = 5.1; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(9, t + 0.5); lfo.connect(lg); lfo.start(t); lfo.stop(t + dur + 0.9);
      fl.type = 'lowpass'; fl.frequency.value = 2600; mix.connect(fl);
      fm.forEach(q => { const bp = a.createBiquadFilter(), g = a.createGain(); bp.type = 'bandpass'; bp.frequency.value = q[0]; bp.Q.value = q[1]; g.gain.value = q[2]; fl.connect(bp); bp.connect(g); g.connect(env); });
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(V.vol, t + 0.14); env.gain.setValueAtTime(V.vol, t + Math.max(0.15, dur - 0.1)); env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.7);
      env.connect(bus);
    }
    function play(s, t) {
      const P = tp(), SP = sp(), c = P.ch[bar % 4], tt = t + ((s % 2) ? SP * P.sw : 0);
      if (s === 0) {
        c.n.forEach((m, i) => tone(t + i * 0.012, mf(m), SP * 7, 'triangle', 0.028, 1500, 0.08, P.rel || 1.4));
        if (P.pad) c.n.slice(0, 3).forEach(m => tone(t, mf(m - 12), SP * 8, 'sine', P.pad, 900, 0.5, 1.2));
        tone(t, mf(c.b), SP * 3.4, 'sine', 0.2, 600, 0.02, 0.35);
      }
      if (s === 5) tone(tt, mf(c.b + 12), SP * 1.6, 'sine', 0.12, 700, 0.02, 0.25);
      if (s === 0 || s === 3 || s === 6) { const m = c.n[(bar + s) % c.n.length] + 12; tone(tt, mf(m), SP * 1.2, 'triangle', 0.05, 2400, 0.008, 0.5); }
      if (s === 2 || s === 5 || s === 7) {
        if (Math.random() < P.mel) { mi = Math.max(0, Math.min(P.pen.length - 1, mi + (Math.random() < 0.5 ? -1 : 1) * (1 + (Math.random() < 0.3 ? 1 : 0)))); tone(tt, mf(P.pen[mi]), SP * 1.6, 'sine', 0.06, 3200, 0.01, 0.9); }
      }
      if (P.voice) P.voice.ph.forEach(n => { if (n[0] === (bar % 4) * 8 + s) voice(tt, n[1], SP * n[2], P.voice); });
      if (P.arp) tone(tt, mf(c.n[P.arp[s]] + 12), SP * 2.4, 'triangle', 0.034, 2600, 0.01, 1.1);
      if (P.stab && P.stab.indexOf(s) >= 0) c.n.slice(1).forEach((m, i) => tone(tt + i * 0.008, mf(m), SP * 0.9, 'triangle', 0.03, 2200, 0.005, 0.35));
      if (P.kick.indexOf(s) >= 0) kick(t);
      if (s === P.snare) hit(t, 0.16, 0.07, 'bandpass', 1900);
      if (s % 2) hit(tt, 0.05, 0.035, 'highpass', 7000);
    }
    function pump() {
      if (!a || !started || !active) return;
      if (nextT < a.currentTime) nextT = a.currentTime + 0.06;
      while (nextT < a.currentTime + 1.6) { play(step, nextT); nextT += sp(); step++; if (step === 8) { step = 0; bar++; } }
    }
    function fade(v) { if (!a) return; const t = a.currentTime; bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(v, t + 1.2); }
    function want() { return S.music !== false && radioOwned() && !document.hidden; }
    function spin() { try { if (World.ok && World.setRadio) World.setRadio(S.music !== false && radioOwned()); } catch (err) { /* cosmetic */ } }
    function sync() {
      spin();
      if (want()) {
        if (!init()) return;
        if (a.state === 'suspended') { try { a.resume(); } catch (err) { /* ignore */ } }
        lp.frequency.value = tp().lp; active = true;
        if (!started) { started = true; nextT = a.currentTime + 0.1; step = 0; timer = setInterval(pump, 250); }
        pump(); fade(0.16);
      } else if (started) { active = false; fade(0); }
    }
    function tape() { step = 0; bar = 0; mi = 2; if (a) nextT = a.currentTime + 0.15; sync(); }
    function owned() { return SHOP_TAPES.filter(t => !t[2] || shopOwn(t[0])).map(t => t[0]); }
    function tap() {
      if (!radioOwned()) return;
      const l = owned(), cur = (S.store.tape || 't1');
      if (S.music === false) { S.music = true; toast('Radio on: ' + tapeName(cur) + '.'); }
      else if (l.length < 2) { S.music = false; toast('Radio off.'); }
      else { const i = l.indexOf(cur), nx = l[(i + 1) % l.length]; S.store.tape = nx; toast('Tape in: ' + tapeName(nx) + '.'); tape(); }
      save(); musLabel(); sync(); SFX.play('ok');
    }
    function tapeName(id) { const t = SHOP_TAPES.find(x => x[0] === id); return t ? t[1] : id; }
    function arm() {
      const go = () => { document.removeEventListener('pointerdown', go, true); document.removeEventListener('keydown', go, true); sync(); };
      document.addEventListener('pointerdown', go, true); document.addEventListener('keydown', go, true);
      document.addEventListener('visibilitychange', sync);
    }
    return { sync: sync, arm: arm, tape: tape, tap: tap, owned: owned, radio: radioOwned, playing: () => active };
  })();
  function musLabel() {
    const on = S.music !== false, l = $('#muslab'), b = $('#musbtn'), has = ((S.store || {}).deco || []).indexOf('radio') >= 0;
    if (l) l.textContent = 'Radio: ' + (on ? 'on' : 'off');
    if (b) { b.setAttribute('aria-pressed', String(on)); b.style.display = has ? '' : 'none'; }
  }

  /* ---- streak coin: a round badge with the number; from a streak of 10 it turns gold with an orange rim and a flame crown that grows with every right answer ---- */
  const SFX_ST = { cv: null, ctx: null, n: 0, shown: -1, pulse: 0, sparks: [], acc: 0, last: 0, run: false };
  function streakFx(n) {
    const S2 = SFX_ST, st = document.getElementById('streakstat');
    if (!SFX_ST.cv) { SFX_ST.cv = document.createElement('canvas'); SFX_ST.cv.className = 'sfxcv'; SFX_ST.cv.setAttribute('aria-hidden', 'true'); SFX_ST.ctx = SFX_ST.cv.getContext('2d'); }
    // renderStats rebuilds the badge each time, so the canvas moves into the fresh one
    if (st) { if (n >= 10) { if (SFX_ST.cv.parentNode !== st) st.insertBefore(SFX_ST.cv, st.firstChild); st.classList.add('lit'); } else { st.classList.remove('lit'); st.style.boxShadow = ''; if (SFX_ST.cv.parentNode) SFX_ST.cv.parentNode.removeChild(SFX_ST.cv); } }
    if (n > S2.n && S2.shown >= 0) S2.pulse = 1;
    S2.n = n; S2.shown = n;
    if (n >= 10 && !S2.run) { S2.run = true; S2.last = performance.now(); requestAnimationFrame(sfxFrame); }
  }
  function sfxFl(t, i) { return 0.5 + 0.5 * (Math.sin(t * 3.1 + i * 12.9898) * 0.5 + Math.sin(t * 5.3 + i * 78.233) * 0.3 + Math.sin(t * 8.7 + i * 37.719) * 0.2); }
  function sfxLobe(ctx, x, y, ang, w, h, curl) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const bx = -Math.sin(ang) * 0.85 * h, by = (1 - Math.cos(ang)) * 0.85 * h, tipx = curl * h * 0.3 + bx, tw = w * 0.55, tyo = by;
    ctx.beginPath(); ctx.moveTo(-w, w * 1.6); ctx.lineTo(-w, 0);
    ctx.bezierCurveTo(-w * 1.1 + bx * 0.25, -h * 0.45 + by * 0.35, -tw + tipx * 0.55, -h * 0.7 + tyo * 0.75, tipx - tw * 0.3, -h * 0.92 + tyo);
    ctx.quadraticCurveTo(tipx, -h * 1.05 + tyo, tipx + tw * 0.3, -h * 0.92 + tyo);
    ctx.bezierCurveTo(tw + tipx * 0.55, -h * 0.7 + tyo * 0.75, w * 1.1 + bx * 0.25, -h * 0.45 + by * 0.35, w, 0);
    ctx.lineTo(w, w * 1.6); ctx.closePath(); ctx.restore();
  }
  function sfxCrown(ctx, b, n, baseH, baseW, tm, scale, fill, stroke, lw, seed, k) {
    const items = [];
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0.5 : i / (n - 1), a = -Math.PI * 0.5 + (u - 0.5) * 2.15, mid = 1 - Math.abs(u - 0.5) * 1.35;
      const f1 = sfxFl(tm * 1.4, i + 1 + seed), h = baseH * (0.42 + 0.78 * mid) * (0.72 + 0.4 * f1) * scale, w = baseW * (0.8 + 0.3 * sfxFl(tm * 1.9, i + 9 + seed)) * (0.75 + 0.25 * scale);
      const px = b.cx + Math.cos(a) * (b.r - 5 * k), py = b.cy + Math.sin(a) * (b.r - 5 * k), curl = (Math.sin(tm * 2.4 + i * 1.9) + (u - 0.5) * 1.2) * 0.5;
      items.push([px, py, a + Math.PI / 2 + curl * 0.06, w, h, curl]);
    }
    if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = stroke; items.forEach(o => { sfxLobe(ctx, o[0], o[1], o[2], o[3], o[4], o[5]); ctx.stroke(); }); }
    items.forEach(o => { const g = ctx.createLinearGradient(o[0], o[1], o[0] + Math.cos(o[2] - Math.PI / 2) * o[4], o[1] + Math.sin(o[2] - Math.PI / 2) * o[4]); g.addColorStop(0, fill[1]); g.addColorStop(1, fill[0]); ctx.fillStyle = g; sfxLobe(ctx, o[0], o[1], o[2], o[3], o[4], o[5]); ctx.fill(); });
  }
  function sfxFrame(now) {
    const S2 = SFX_ST, cv = S2.cv, st = document.getElementById('streakstat');
    if (S2.n < 10 || !st || cv.parentNode !== st) { S2.run = false; S2.sparks.length = 0; return; }
    requestAnimationFrame(sfxFrame);
    const dt = Math.min(0.05, (now - S2.last) / 1000 || 0.016); S2.last = now;
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, tm = now / 1000 * (reduce ? 0.35 : 1);
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = S2.ctx; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const sr = st.getBoundingClientRect(), cr = cv.getBoundingClientRect(), r = sr.width / 2, k = r / 32;
    const b = { cx: sr.left - cr.left + r, cy: sr.top - cr.top + sr.height / 2, r: r };
    const t = Math.min(1, (S2.n - 10) / 30); S2.pulse = Math.max(0, S2.pulse - dt * 2.2);
    const nn = Math.round(3 + 2 * t) | 1, grow = 1 + S2.pulse * 0.3, baseH = (26 + 74 * Math.pow(t, 0.85)) * grow * k, baseW = (15 + 6 * t) * k;
    const gl = ctx.createRadialGradient(b.cx, b.cy - r * 0.4, 4 * k, b.cx, b.cy - r * 0.4, r * 2.2 + baseH * 0.8);
    gl.addColorStop(0, 'rgba(255,150,40,' + (0.22 + 0.28 * t) + ')'); gl.addColorStop(1, 'rgba(255,100,0,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath();
    const ty = b.cy - r * 0.55;
    ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, ty); ctx.lineTo(b.cx + r + 10 * k, ty); ctx.lineTo(b.cx + r + k, b.cy); ctx.lineTo(b.cx - r - k, b.cy); ctx.lineTo(b.cx - r - 10 * k, ty); ctx.lineTo(0, ty); ctx.closePath();
    ctx.moveTo(b.cx + r + k, b.cy); ctx.arc(b.cx, b.cy, r + k, 0, Math.PI * 2); ctx.clip();
    sfxCrown(ctx, b, nn, baseH, baseW, tm, 1, ['#F0501A', '#F58A2E'], '#F58A2E', 7 * k, 0, k);
    sfxCrown(ctx, b, nn, baseH, baseW, tm + 3, 0.68, ['#FF9F2A', '#FFB74A'], null, 0, 20, k);
    sfxCrown(ctx, b, Math.max(1, nn - 2), baseH, baseW, tm + 6, 0.36, ['#FFC933', '#FFE27A'], null, 0, 40, k);
    ctx.restore();
    S2.acc += (0.3 + 1.8 * t) * dt * (reduce ? 0.4 : 1) * (1 + S2.pulse * 2);
    while (S2.acc >= 1) { S2.acc -= 1; const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6; S2.sparks.push({ x: b.cx + Math.cos(a) * r * 0.9, y: b.cy - baseH * 0.7 * (0.6 + Math.random() * 0.6) - r * 0.4, vx: (Math.random() - 0.5) * 26 * k, vy: -(45 + 70 * t) * (0.7 + Math.random() * 0.6) * k, age: 0, life: 0.8 + Math.random() * 0.8, s: (2.2 + 2.2 * t + Math.random() * 1.3) * k, ph: Math.random() * 6.28 }); }
    for (let i = S2.sparks.length - 1; i >= 0; i--) {
      const sp = S2.sparks[i]; sp.age += dt; if (sp.age >= sp.life || sp.y < -10) { S2.sparks.splice(i, 1); continue; }
      sp.x += (sp.vx + Math.sin(sp.age * 7 + sp.ph) * 20 * k) * dt; sp.y += sp.vy * dt; sp.vy *= (1 - dt * 0.35);
      const q = sp.age / sp.life, s = sp.s * (1 - q * 0.55);
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(Math.atan2(sp.vx, -sp.vy) * 0.8); ctx.globalAlpha = Math.min(1, (1 - q) * 1.6);
      ctx.beginPath(); ctx.moveTo(0, -2.1 * s); ctx.bezierCurveTo(0.35 * s, -1.1 * s, s, -0.6 * s, s, 0.25 * s); ctx.bezierCurveTo(s, 0.95 * s, 0.5 * s, 1.25 * s, 0, 1.25 * s); ctx.bezierCurveTo(-0.5 * s, 1.25 * s, -s, 0.95 * s, -s, 0.25 * s); ctx.bezierCurveTo(-s, -0.6 * s, -0.35 * s, -1.1 * s, 0, -2.1 * s); ctx.closePath();
      const g = ctx.createLinearGradient(0, -2.1 * s, 0, 1.25 * s); g.addColorStop(0, '#FF8A2B'); g.addColorStop(0.55, '#FFB02E'); g.addColorStop(1, '#FFE27A'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    }
    st.style.boxShadow = '0 0 ' + (8 + 22 * t + S2.pulse * 8).toFixed(0) + 'px rgba(255,138,43,.7)';
  }
  function sfxLabel() {
    const on = S.sfx !== false, l = $('#sfxlab'), b = $('#sfxbtn');
    if (l) l.textContent = 'Sound: ' + (on ? 'on' : 'off');
    if (b) b.setAttribute('aria-pressed', String(on));
  }

  /* ---- streak rewards: a bonus every 5 in a row, a hint every 10 ---- */
  function streakGift(pay) {
    if (S.streak < 5 || S.streak % 5) return '';
    const big = S.streak % 10 === 0, bonus = Math.max(15, Math.round(pay * (big ? 5 : 3)));
    S.cash += bonus; S.earned += bonus;
    if (big) pwAdd('hint', 1);
    SFX.play('streak');
    return '<p class="gift streak"><b>' + S.streak + ' in a row!</b> Streak bonus ' + money(bonus) + (big ? ' plus 1 hint pill' : '') + '.</p>';
  }

  /* ---- "why not": explain the wrong answer that was picked ---- */
  let DRUGIDX = null;
  function drugIndex() {
    if (DRUGIDX) return DRUGIDX;
    const m = {}, add = (k, d) => { k = String(k || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (k && !m[k]) m[k] = d; };
    DRUGS.forEach(d => { String(d.g).split(/,\s*/).forEach(x => add(x, d)); add(d.g, d); brandList(d.b).forEach(x => add(x, d)); });
    DRUGIDX = m; return m;
  }
  function whyNot(text) {
    const t = String(text || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!t) return '';
    const ix = drugIndex(); let d = ix[t];
    if (!d) { const w = t.split(' ')[0]; if (w.length > 4) d = ix[w]; }
    const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; const c = s.slice(0, n), sp = c.lastIndexOf(' '); return c.slice(0, sp > n * 0.6 ? sp : n) + '…'; };
    if (d) {
      const bl = brandList(d.b), cls = clip(String(d.c || '').replace(/\n/g, ' '), 80);
      const same = t === d.g.toLowerCase() ? '' : ' (' + d.g + ')';
      const first = (String(d.m || '').match(/^.*?[.;](?=\s|$)/) || [''])[0];
      return esc(text) + same + ' is ' + (cls ? (/^[aeiou]/i.test(cls) ? 'an ' : 'a ') + esc(cls) : 'a different drug') + (bl.length && t === d.g.toLowerCase() ? ', brand ' + esc(bl[bl.length - 1]) : '') + '. ' + (first.length >= 40 ? esc(clip(first, 170)) : '');
    }
    const cl = DRUGS.filter(x => String(x.c || '').replace(/\s+/g, ' ').trim().toLowerCase() === t);
    if (cl.length) return esc(text) + ' is the class of ' + esc(cl.slice(0, 3).map(x => x.g).join(', ')) + '.';
    return '';
  }

  /* ---- memory checks (spaced repetition that never blocks early mastery) ---- */
  const IV = [1, 3, 7, 14, 30]; // days until a mastered question is worth asking again
  /* SM-2 spaced repetition. Each answer gets a 0-5 grade from correctness and the player's confidence; the interval grows by the ease factor. */
  const CONF_NAMES = { guess: 'Guess', sure: 'Pretty sure', certain: 'Certain' };
  function srGrade(ok, conf) { return ok ? (conf === 'guess' ? 3 : conf === 'certain' ? 5 : 4) : (conf === 'certain' ? 0 : conf === 'guess' ? 2 : 1); }
  function srSeed(m) { if (m.n === undefined && m.seen > 0) { m.n = m.box >= 2 ? 2 : m.box >= 1 ? 1 : 0; m.d = m.n === 2 ? 6 : m.n === 1 ? 1 : 0; } return m; } // older saves: start SM-2 from the existing box
  function srUpdate(m, ok, conf) {
    m.lt = Date.now();
    const q = srGrade(ok, conf);
    const early = q >= 3 && m.n > 0 && m.due > Date.now(); // an extra right answer before the review date is practice, not a longer interval
    if (early) { if (conf) { const c = S.cf = S.cf || {}; const o = c[conf] = c[conf] || { n: 0, ok: 0 }; o.n++; o.ok++; } m.cw = 0; return; }
    if (m.n === undefined) { m.n = 0; m.d = 0; }
    if (!m.ef) m.ef = 2.5;
    if (q >= 3) { m.n++; m.d = m.n === 1 ? 1 : m.n === 2 ? 6 : Math.round((m.d || 6) * m.ef); } else { m.n = 0; m.d = 1; }
    m.ef = Math.max(1.3, +(m.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)).toFixed(3));
    m.due = Date.now() + m.d * 864e5;
    if (ok) m.cw = 0; else if (conf === 'certain') m.cw = 1;
    if (conf) { const c = S.cf = S.cf || {}; const o = c[conf] = c[conf] || { n: 0, ok: 0 }; o.n++; if (ok) o.ok++; }
  }
  function reviewDue(m) { if (!m || m.box < 2) return false; if (m.due !== undefined) return m.due <= Date.now(); return !!(m.t && (Date.now() - m.t) >= IV[Math.min(IV.length - 1, m.iv || 0)] * 864e5); }
  const fmtDays = (d) => d < 1.5 ? 'tomorrow' : d < 14 ? Math.round(d) + ' days' : d < 60 ? Math.round(d / 7) + ' weeks' : Math.round(d / 30) + ' months';
  function calibNote() {
    const c = S.cf || {}, t = (c.guess ? c.guess.n : 0) + (c.sure ? c.sure.n : 0) + (c.certain ? c.certain.n : 0);
    if (t < 5) return '';
    const pc = (k) => c[k] && c[k].n ? Math.round(c[k].ok / c[k].n * 100) + '% (' + c[k].n + ')' : 'none yet';
    let cw = 0; for (const k in S.mastery) if (BYKEY[k] && S.mastery[k].cw) cw++;
    return '<p class="note"><b>Your confidence check:</b> right when you said Certain: ' + pc('certain') + ' &middot; Pretty sure: ' + pc('sure') + ' &middot; Guess: ' + pc('guess') + '.' + (cw ? ' ' + cw + ' question' + (cw === 1 ? '' : 's') + ' you were certain about but missed. Those return first.' : '') + '</p>';
  }
  // due for the daily review: SM-2 date has arrived (older saves: the old memory-check ladder)
  function srDue(m) { return !!(m && m.seen > 0 && (m.due !== undefined ? m.due <= Date.now() : reviewDue(m))); }
  function dueCount() { let n = 0; for (const k in S.mastery) if (BYKEY[k] && srDue(S.mastery[k])) n++; return n; }
  function nextDueText() { let t = 0; for (const k in S.mastery) { const m = S.mastery[k]; if (BYKEY[k] && m && m.due > Date.now() && (!t || m.due < t)) t = m.due; } return t ? fmtDays((t - Date.now()) / 864e5) : ''; }
  const askedToday = (k) => { const m = S.mastery[k]; return !!(m && m.lt && new Date(m.lt).toDateString() === new Date().toDateString()); }; // repeats on the same day skip the confidence prompt
  const srOn = () => S.set.mode === 'mixed' || S.set.mode === 'review';

  /* ---- shifts: every 10 patients you get a report with what you missed ---- */
  const SHIFT_LEN = 10;
  let shiftLog = [], shiftRes = null;
  function shiftState() { if (!S.shift) S.shift = { n: 0, ok: 0, earned: 0, best: 0 }; return S.shift; }
  function shiftNote(q, ok, pay, picked) {
    const sh = shiftState(); sh.n++; if (ok) sh.ok++; sh.earned += pay; sh.best = Math.max(sh.best, S.streak);
    if (q && q.c && !q.gen) { sh.cs = sh.cs || {}; sh.cs[q.c] = (sh.cs[q.c] || 0) + 1; }
    if (!S.shiftProg) shiftSnap();
    if (!ok) shiftLog.push({ q: q, picked: picked });
  }
  const shiftDue = () => shiftState().n >= SHIFT_LEN;
  /* topic progress in the shift report: the same fraction the Topics bars show (masteryByCat), compared with where it stood at the end of the last shift (S.shiftProg) */
  function shiftSnap() { const ms = masteryByCat(), o = {}; Object.keys(ms).forEach(c => { if (ms[c].n) o[c] = +(ms[c].s / ms[c].n).toFixed(4); }); S.shiftProg = o; return o; }
  function openShift() {
    const sh = shiftState(), acc = sh.n ? sh.ok / sh.n : 0;
    let bonus = 0;
    if (acc >= 0.8) { bonus = Math.round(sh.earned * 0.25); S.cash += bonus; S.earned += bonus; S.rep = Math.min(100, S.rep + 3); }
    S.shifts = (S.shifts || 0) + 1;
    const was = S.shiftProg || {}, now = shiftSnap();
    const prog = Object.keys(sh.cs || {}).filter(c => now[c] !== undefined).sort((a, b) => sh.cs[b] - sh.cs[a]).slice(0, 8).map(c => ({ c: c, n: sh.cs[c], from: was[c] !== undefined ? was[c] : now[c], to: now[c] }));
    shiftRes = { n: sh.n, ok: sh.ok, earned: sh.earned, best: sh.best, bonus: bonus, acc: acc, miss: shiftLog.slice(), num: S.shifts, prog: prog, played: false };
    S.shift = { n: 0, ok: 0, earned: 0, best: 0 }; shiftLog = [];
    save(); renderStats(); SFX.play('shift');
    qExpand(); view = 'shift'; renderPanel(); const p = $('#qpanel'); if (p) p.scrollTop = 0;
    shiftAnim();
  }
  const shPct = f => Math.round(f * 100);
  function shiftProgHTML(r) {
    if (!r.prog || !r.prog.length) return '';
    const rows = r.prog.map((p, i) => {
      const w = r.played ? p.to : p.from, d = shPct(p.to) - shPct(p.from);
      return '<li data-i="' + i + '"><div class="shpt"><b>' + esc(CHIP[p.c] || CATNAME[p.c] || p.c) + '</b><small>' + p.n + ' answered</small><span class="shpv"><em>' + shPct(w) + '%</em><span class="shdl ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'same') + (r.played ? ' on' : '') + '">' + (d > 0 ? '+' + d : d < 0 ? d : 'no change') + (d ? '%' : '') + '</span></span></div><span class="shbar" role="img" aria-label="' + shPct(p.to) + '% progress"><i style="width:' + Math.round(w * 1000) / 10 + '%"></i><u style="left:' + Math.round(p.from * 1000) / 10 + '%"></u></span></li>';
    }).join('');
    return '<h4 class="shh">Topic progress</h4><ul class="shprog" id="shprog">' + rows + '</ul>';
  }
  /* each bar zooms from where it stood after the last shift to where it is now (staggered, fast then easing in); the numbers count along */
  function shiftAnim() {
    const r = shiftRes; if (!r || !r.prog || !r.prog.length || r.played) return;
    r.played = true;
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, DUR = 1500;
    r.prog.forEach((p, i) => {
      const li = document.querySelector('#shprog [data-i="' + i + '"]'); if (!li) return;
      const bar = li.querySelector('.shbar i'), em = li.querySelector('.shpv em'), pill = li.querySelector('.shdl');
      const fin = () => { bar.style.width = Math.round(p.to * 1000) / 10 + '%'; em.textContent = shPct(p.to) + '%'; pill.classList.add('on'); };
      if (reduce) { fin(); return; }
      setTimeout(() => {
        bar.style.width = Math.round(p.to * 1000) / 10 + '%'; li.classList.add('go');
        const t0 = performance.now(), a = shPct(p.from), b = shPct(p.to);
        const tick = (t) => { const u = Math.min(1, (t - t0) / DUR), k = 1 - Math.pow(1 - u, 4); em.textContent = Math.round(a + (b - a) * k) + '%'; if (u < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        setTimeout(() => { fin(); li.classList.remove('go'); }, DUR + 40);
      }, 450 + i * 260);
    });
  }
  function shiftHTML() {
    const r = shiftRes; if (!r) return '';
    const pct = Math.round(r.acc * 100), grade = pct === 100 ? 'Perfect shift!' : pct >= 80 ? 'Great shift!' : pct >= 60 ? 'Solid shift' : 'Rough shift. Review time!';
    const miss = r.miss.map(x => {
      const q = x.q, right = q.ms ? q.as.join(' · ') : q.a;
      const why = x.picked ? whyNot(x.picked) : '';
      return '<li><b>' + esc(q.q) + '</b><span class="shans">Answer: ' + esc(right) + '</span>' + (x.picked ? '<span class="shwr">You picked: ' + esc(x.picked) + '</span>' : '<span class="shwr">Time ran out</span>') + (why ? '<span class="shwhy">' + why + '</span>' : '') + (q.rows ? '' : q.e ? '<span class="shwhy"><b>Why:</b> ' + esc(q.e) + '</span>' : '') + '</li>';
    }).join('');
    const nonGen = r.miss.filter(x => !x.q.gen).length;
    return '<div class="pane shiftpane"><h3>Shift ' + r.num + ' report</h3><p class="sub">' + esc(grade) + '</p>' +
      '<div class="shgrid"><div><b>' + r.ok + '/' + r.n + '</b><small>correct</small></div><div><b>' + pct + '%</b><small>accuracy</small></div><div><b>' + money(r.earned) + '</b><small>earned</small></div><div><b>' + r.best + '</b><small>best streak</small></div></div>' +
      (r.bonus ? '<p class="gift"><b>Shift bonus:</b> +' + money(r.bonus) + ' for 80%+ accuracy, and reputation +3.</p>' : '<p class="gift sad">Score 80% or better next shift for a bonus.</p>') +
      shiftProgHTML(r) +
      (r.miss.length ? '<h4 class="shh">Missed this shift</h4><ol class="shmiss">' + miss + '</ol>' : '<p class="note">Nothing missed. Keep it up!</p>') +
      '<div class="btnrow">' + (nonGen ? '<button type="button" class="btn" data-act="shift-retry">Quiz me on these soon</button>' : '') + '<button type="button" class="btn go" data-act="shift-next">Start next shift</button></div></div>';
  }
  function shiftNext(retryMissed) {
    if (retryMissed && shiftRes) shiftRes.miss.forEach((x, i) => { if (!x.q.gen) { const j = retry.findIndex(r => r.k === x.q.k); if (j >= 0) retry.splice(j, 1); retry.push({ k: x.q.k, due: S.served + 1 + i }); } });
    shiftRes = null; view = 'q'; newCard();
  }

  /* ---- daily goals: three goals a day, new ones at local midnight. Finishing all three keeps a day streak going. ---- */
  const DG = {
    right: { t: n => 'Answer ' + n + ' questions correctly', lo: 10, hi: 18, ic: '✅' },
    streak: { t: n => 'Reach a streak of ' + n, lo: 4, hi: 8, ic: '🔥' },
    fresh: { t: n => 'Meet ' + n + ' questions you have never seen', lo: 3, hi: 6, ic: '✨' },
    week: { t: n => 'Get ' + n + ' weekly drug questions right', lo: 5, hi: 9, ic: '📅' },
    hard: { t: n => 'Get ' + n + ' level 3 questions right', lo: 2, hi: 4, ic: '🧠' },
    recall: { t: () => 'Help a Recall patient', lo: 1, hi: 1, ic: '↩️' },
    regular: { t: () => 'Help one of your regulars', lo: 1, hi: 1, ic: '⭐' }
  };
  const dayStr = (off) => { const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function dailyRng(seedStr) { let h = 1779033703 ^ seedStr.length; for (let i = 0; i < seedStr.length; i++) { h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function dailyState() {
    const t = todayStr(), old = S.daily;
    if (old && old.d === t) return old;
    const R = dailyRng('rx' + t), ids = ['right', 'streak', 'fresh', 'week', 'hard'];
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    const special = [];
    if ((S.recall || []).length) special.push('recall');
    if (Object.keys(S.reg || {}).length) special.push('regular');
    const pickIds = (special.length ? [special[Math.floor(R() * special.length)]] : []).concat(ids).slice(0, 3);
    S.daily = { d: t, g: pickIds.map(id => { const c = DG[id], need = c.lo + Math.floor(R() * (c.hi - c.lo + 1)); return { id: id, need: need, n: 0, done: false }; }), paid: false, streak: old ? old.streak || 0 : 0, last: old ? old.last || '' : '' };
    save(); return S.daily;
  }
  const dayStreak = () => { const s = S.daily; if (!s || !s.last) return 0; return s.last === todayStr() || s.last === dayStr(-1) ? s.streak : 0; };
  /* income level = what an average right answer pays now (base x shelf, franchise, buffs); a daily goal pays 6 of those, so it grows with progression */
  const incomeLevel = () => 16 * (1 + 0.25 * S.up.shelf) * franchiseMult() * buffPay();
  const dailyPay = () => Math.max(100, Math.round(6 * incomeLevel() * (1 + Math.min(5, dayStreak()) * 0.1)));
  function dailyTick(ev) {
    const st = dailyState(); let fresh = 0;
    st.g.forEach(g => {
      if (g.done) return;
      if (g.id === 'right' && ev.ok) g.n++;
      else if (g.id === 'streak' && ev.ok) g.n = Math.max(g.n, S.streak);
      else if (g.id === 'fresh' && ev.unseen) g.n++;
      else if (g.id === 'week' && ev.ok && isTop(ev.q)) g.n++;
      else if (g.id === 'hard' && ev.ok && ev.q.d === 3) g.n++;
      else if (g.id === 'recall' && ev.ok && ev.recall) g.n++;
      else if (g.id === 'regular' && ev.ok && ev.regular) g.n++;
      if (g.n >= g.need) { g.n = g.need; g.done = true; fresh++; const pay = dailyPay(); S.cash += pay; S.earned += pay; toast('Daily goal done: ' + DG[g.id].t(g.need) + '. +' + money(pay)); }
    });
    if (!st.paid && st.g.every(g => g.done)) {
      st.paid = true;
      st.streak = st.last === dayStr(-1) ? (st.streak || 0) + 1 : 1; st.last = todayStr();
      const bonus = 2 * dailyPay(), kind = pick(['hint', 'second', 'binder']);
      S.cash += bonus; S.earned += bonus; pwAdd(kind, 1);
      showUnlock({ emoji: '🎯', title: 'Daily goals complete!', sub: money(bonus) + ' bonus and a free ' + PW[kind].name + '. Day streak: ' + st.streak + '.' });
    }
    if (fresh) { save(); renderStats(); }
    dailyBadge();
  }
  function dailyBadge() { const b = $('#dailybadge'); if (!b) return; const st = dailyState(); b.textContent = st.g.filter(g => g.done).length + '/' + st.g.length; }
  function dailyHTML() {
    const st = dailyState(), ds = dayStreak(), pay = dailyPay(), done = st.g.filter(g => g.done).length;
    const rows = st.g.map(g => { const c = DG[g.id], pct = Math.round(100 * g.n / g.need); return `<li class="${g.done ? 'done' : ''}"><span class="dgic" aria-hidden="true">${g.done ? '✔️' : c.ic}</span><div><b>${esc(c.t(g.need))}</b><div class="dgbar" role="progressbar" aria-valuemin="0" aria-valuemax="${g.need}" aria-valuenow="${g.n}"><i style="width:${pct}%"></i></div></div><small>${g.n}/${g.need}<br>${g.done ? 'paid' : '+' + money(pay)}</small></li>`; }).join('');
    return `<div class="pane dailypane"><h3>Daily goals</h3><p class="sub">${done === st.g.length ? 'All done for today. New goals tomorrow.' : 'Three goals a day. New ones appear at midnight.'}</p>
      <div class="dgstreak"><b>${ds}</b><span>day streak</span><small>${st.paid ? 'Today counted.' : ds ? 'Finish all three today to keep it.' : 'Finish all three to start a streak.'}</small></div>
      <ol class="dglist">${rows}</ol>
      <div class="grp"><b>Patients who come back</b><p class="note">${(S.recall || []).length ? 'Recall: ' + S.recall.length + ' patient' + (S.recall.length === 1 ? '' : 's') + ' will return with a question you missed.' : 'Recall: miss a question and that patient may come back a day later with it.'}</p><p class="note">${Object.keys(S.reg || {}).length ? 'Regulars (' + Object.keys(S.reg).length + '): ' + Object.values(S.reg).map(g => esc(g.name) + (g.visits ? ' x' + g.visits : '')).join(', ') + '.' : 'Regulars: master every question in a week to unlock one and add a jar to the mastery shelf.'}</p></div>
      <p class="note">Each goal pays ${money(pay)}. Finishing all three pays ${money(2 * pay)} more and a free power-up. A longer day streak raises the payout (up to +50%).</p>
      <div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button></div></div>`;
  }


  /* ---- study quests (v196): short stories with study steps and a reward; data in questdata.js ---- */
  const QSTEP = {
    right: { t: n => 'Answer ' + n + ' questions correctly', ic: '✅' }, streak: { t: n => 'Reach a streak of ' + n + ' in a row', ic: '🔥' },
    fresh: { t: n => 'Meet ' + n + ' questions you have never seen', ic: '✨' }, hard: { t: n => 'Get ' + n + ' level 3 questions right', ic: '🧠' },
    lab: { t: n => 'Solve ' + n + ' problems at the compounding bench', ic: '⚗️' }, mic: { t: n => 'Place ' + n + ' bugs or drugs correctly in the microbe lab', ic: '🦠' },
    days: { t: n => 'Study on ' + n + ' different days (5 right answers each day)', ic: '📆' }
  };
  function qState() { if (!S.quest) S.quest = { on: {}, done: {}, seen: [] }; S.quest.on = S.quest.on || {}; S.quest.done = S.quest.done || {}; S.quest.seen = S.quest.seen || []; return S.quest; }
  const questById = id => QUESTS.find(q => q.id === id);
  /* secret quests: one is offered at a time and the offer rotates every 14 days; nothing about locked quests is shown */
  function questOffer() {
    const st = qState(), n = QUESTS.length, w = Math.floor(Date.now() / (14 * 864e5));
    for (let k = 0; k < n; k++) { const q = QUESTS[(w + k) % n]; if (!st.done[q.id] && !st.on[q.id] && (S.correct || 0) >= q.gate) return q.id; }
    return null;
  }
  const questOpen = q => questOffer() === q.id;
  function questAccept(id) {
    const q = questById(id), st = qState(); if (!q || !questOpen(q)) return;
    st.on[id] = { i: 0, n: 0, b: S.micOK || 0, dd: {} }; save(); questBadge(); if (view === 'quests') renderPanel();
    toast('Quest started: ' + q.name + '.');
  }
  function questGrant(r) {
    const st = S.store;
    if (r.k === 'gear' || r.k === 'pet') { const g = gearById(r.id); if (!g) return; if (g.src === 'shop') { if (st.own.indexOf(g.id) < 0) st.own.push(g.id); } else gearGrant(g, false); }
    else if (r.k === 'deco') { if (st.own.indexOf(r.id) < 0) st.own.push(r.id); if (st.deco.indexOf(r.id) < 0) { st.deco.push(r.id); applyShop(); } }
    else if (r.k === 'tape') { if (st.own.indexOf(r.id) < 0) st.own.push(r.id); if (st.deco.indexOf('radio') >= 0) { st.tape = r.id; S.music = true; try { MUS.tape(); } catch (e) { /* ignore */ } } }
    else if (r.k === 'uni') { if (st.own.indexOf(r.id) < 0) st.own.push(r.id); }
    else if (r.k === 'buff') { S.qbuff = S.qbuff || {}; Object.keys(r.b).forEach(k => { S.qbuff[k] = (S.qbuff[k] || 0) + r.b[k]; }); }
  }
  function questFinish(q) {
    const st = qState(); delete st.on[q.id]; st.done[q.id] = Date.now();
    q.rw.forEach(questGrant);
    const pay = Math.round(evtPay(30)); S.cash += pay; S.earned += pay;
    SFX.play('unlock'); showUnlock({ emoji: q.e, title: 'Quest complete: ' + q.name, sub: q.outro + ' Reward: ' + q.rwText + '. +' + money(pay) + '.' });
    save(); renderStats(); questBadge(); if (view === 'quests' || view === 'create') renderPanel();
  }
  function questTick(ev) {
    const st = qState(); let ch = false;
    QUESTS.forEach(q => { if (questOpen(q) && st.seen.indexOf(q.id) < 0) { st.seen.push(q.id); ch = true; if (S.tutDone !== false && (S.served || 0) > 3) toast('A strange note was left on the counter. Check the Quests menu.'); } });
    QUESTS.forEach(q => {
      const s = st.on[q.id]; if (!s) return;
      for (let guard = 0; guard < 6 && st.on[q.id]; guard++) {
        const sp = q.steps[s.i], need = sp.n;
        if (ev && ev.ok) {
          if (sp.k === 'right') s.n++;
          else if (sp.k === 'streak') s.n = Math.max(s.n, S.streak);
          else if (sp.k === 'hard' && ev.q && ev.q.d === 3) s.n++;
          else if (sp.k === 'lab' && ev.lab) s.n++;
          else if (sp.k === 'days') { const d = dayStr(); s.dd[d] = (s.dd[d] || 0) + 1; s.n = Object.keys(s.dd).filter(k => s.dd[k] >= 5).length; }
        }
        if (ev && sp.k === 'fresh' && ev.unseen) s.n++;
        if (sp.k === 'mic') s.n = Math.max(0, (S.micOK || 0) - (s.b || 0));
        if (s.n !== undefined && ch === false && ev === null) { /* poll only */ }
        if (s.n >= need) {
          ch = true; s.i++; s.n = 0; s.b = S.micOK || 0; s.dd = {}; ev = ev ? { ok: false, unseen: false, q: ev.q } : ev;
          if (s.i >= q.steps.length) { questFinish(q); break; }
          toast('Quest step done: ' + QSTEP[sp.k].t(need) + '. Next step is in the Quests menu.');
        } else { ch = ch || false; break; }
      }
    });
    if (ch) { save(); questBadge(); if (view === 'quests') renderPanel(); }
    else if (ev) questBadge();
  }
  function questBadge() { const b = $('#questbadge'); if (!b) return; const st = qState(), open = QUESTS.filter(questOpen).length, act = Object.keys(st.on).length; b.textContent = open ? 'new' : act ? act + ' active' : ''; b.hidden = !b.textContent; const btn = b.closest('button'); if (btn) btn.hidden = !(open || act || Object.keys(st.done).length || st.seen.length); }
  function questHTML() {
    const st = qState(), done = Object.keys(st.done).length;
    const stepLi = (q, s, j) => { const sp = q.steps[j], past = j < s.i, now = j === s.i, n = past ? sp.n : now ? s.n : 0; return `<li class="${past ? 'done' : ''}"><span class="dgic" aria-hidden="true">${past ? '✔️' : QSTEP[sp.k].ic}</span><div><b>${esc(QSTEP[sp.k].t(sp.n))}</b><div class="dgbar" role="progressbar" aria-valuemin="0" aria-valuemax="${sp.n}" aria-valuenow="${n}"><i style="width:${Math.round(100 * n / sp.n)}%"></i></div></div><small>${n}/${sp.n}</small></li>`; };
    const card = q => {
      const s = st.on[q.id], fin = st.done[q.id], open = questOpen(q);
      let body;
      if (fin) body = `<p class="note">Finished. ${esc(q.outro)}</p><p class="qrew">Reward kept: ${esc(q.rwText)}</p>`;
      else if (s) body = `<ol class="dglist">${q.steps.map((_, j) => stepLi(q, s, j)).join('')}</ol><p class="qrew">Reward: ${esc(q.rwText)}</p>`;
      else if (open) body = `<p class="note">${esc(q.intro)}</p><p class="qrew">Reward: ${esc(q.rwText)}</p><div class="btnrow"><button type="button" class="btn go" data-act="quest-go" data-v="${q.id}">Start quest</button></div>`;
      else return '';
      return `<section class="qcard${fin ? ' done' : s ? ' on' : open ? ' open' : ' lock'}"><h4><span aria-hidden="true">${fin ? '✔️' : open || s ? q.e : '🔒'}</span> ${esc(q.name)}</h4>${body}</section>`;
    };
    const order = QUESTS.slice().sort((a, b) => (st.on[b.id] ? 1 : 0) - (st.on[a.id] ? 1 : 0) || (questOpen(b) ? 1 : 0) - (questOpen(a) ? 1 : 0) || (st.done[a.id] ? 1 : 0) - (st.done[b.id] ? 1 : 0));
    return `<div class="pane questpane"><h3>Quests</h3><p class="sub">${done} quest${done === 1 ? '' : 's'} finished. Quests turn up now and then. Finishing one unlocks something for your pharmacy or your character.</p>${order.map(card).join('') || '<p class="note">Nothing right now. Keep studying and check back.</p>'}<div class="btnrow"><button type="button" class="btn go" data-act="back">Back to counter</button></div></div>`;
  }

  /* ---- recall patients and regulars ----
     Recall: a patient whose question you missed comes back about a day later, looking the same, with that exact question.
     Regular: mastering a week unlocks a regular who stops by with questions from that week. Both ignore your topic filters on purpose, and the card says so. */
  const RC_DELAY = 864e5, RC_MAX = 10;
  const RC_LINES = ['Hi again! I came in a while back and the answer did not stick. Can we go over it?', 'Remember me? I still have the same question from last time.', 'I am back. I wrote the question on my hand so I would not forget it.'];
  const RG_LINES = ['Just my usual visit. Quick one for you:', 'You know me. Same pharmacy, same questions:', 'Hello again! I brought a question from our favorite topic:'];
  const REG_NAMES = ['Mrs. Okafor', 'Big Mike', 'Dolores', 'Mr. Tran', 'Priya', 'Coach Hale', 'Ms. Dubois', 'Gus', 'Nadia', 'Pops Reyes', 'Lena', 'Rafi', 'Auntie Bea', 'Mr. Kowalski', 'Jun', 'Sister Agnes', 'Teddy', 'Ms. Ibarra', 'Walt', 'Zainab', 'Captain Lou', 'Mrs. Park', 'Dex', 'Granny Mae'];
  let spOut = {}, forceSp = null;
  const spReady = () => !focusOn() && !learning() && !labOn() && S.served - (S.lastSp || 0) >= 4;
  function specialRoll() {
    if (forceSp) return null;
    if (!spReady()) return null;
    const now = Date.now(), due = (S.recall || []).filter(r => r.due <= now && BYKEY[r.k] && !spOut['r' + r.k]);
    if (due.length && Math.random() < 0.6) { const r = due[0]; spOut['r' + r.k] = 1; S.lastSp = S.served; return { kind: 'recall', k: r.k, seed: r.seed, body: r.body || 'normal' }; }
    const regs = Object.keys(S.reg || {}).filter(n => !spOut['g' + n]);
    if (regs.length && Math.random() < 0.16) { const g = S.reg[regs[Math.floor(Math.random() * regs.length)]]; spOut['g' + g.n] = 1; S.lastSp = S.served; return { kind: 'regular', n: g.n, seed: g.seed, body: g.body || 'normal' }; }
    return null;
  }
  const regQ = (g) => { const qs = TOPQ.filter(q => q.wk === g.n && !wkTypeOff(q) && q.k !== lastKey); return qs.length ? qs[Math.floor(Math.random() * qs.length)] : null; };
  /* resolve a roll to { kind, r|g, q }, or null when the card can't be used */
  function spResolve(info, blocked) {
    if (blocked) return null;
    if (info.recall) { const r = (S.recall || []).find(x => x.k === info.recall); return r && BYKEY[r.k] ? { kind: 'recall', r: r, q: BYKEY[r.k] } : null; }
    if (info.regular) { const g = (S.reg || {})[info.regular], q = g && regQ(g); return q ? { kind: 'regular', g: g, q: q } : null; }
    return null;
  }
  function spApply(sp) {
    if (sp.kind === 'recall') { cur.recall = sp.r; cur.name = sp.r.name || cur.name; cur.flavor = pick(RC_LINES); }
    else { cur.regular = sp.g; cur.name = sp.g.name; cur.flavor = pick(RG_LINES); }
  }
  function recallAdd(q) {
    if (!cur || cur.recall || cur.karen || cur.sweaty || cur.elder || cur.evt || cur.lab || cur.visit || q.gen || q.c === 'HIM') return;
    S.recall = S.recall || [];
    if (S.recall.some(r => r.k === q.k) || S.served < 12) return;
    S.recall.push({ k: q.k, seed: cur.seed, body: cur.body || 'normal', name: cur.name, due: Date.now() + RC_DELAY * (1 + Math.random() * 0.5), tries: 0, at: Date.now() });
    while (S.recall.length > RC_MAX) S.recall.shift();
  }
  function recallDone(ok) {
    const r = cur.recall; if (!r) return;
    const i = S.recall.indexOf(r);
    if (ok) { if (i >= 0) S.recall.splice(i, 1); S.recallOK = (S.recallOK || 0) + 1; }
    else { r.tries = (r.tries || 0) + 1; if (r.tries >= 2 && i >= 0) S.recall.splice(i, 1); else r.due = Date.now() + RC_DELAY; }
  }
  function regularDone(ok) { const g = cur.regular; if (!g) return; g.visits = (g.visits || 0) + 1; if (ok) g.ok = (g.ok || 0) + 1; }
  const courseColor = (w) => w.n > 200 ? '#E8647C' : w.n > 100 ? '#F2B01E' : w.t === 'PHAR 444' ? '#8E6BD8' : '#2FB5A5';
  const masteryList = () => WEEKS.concat(P3WEEKS, P1WEEKS).filter(w => (S.reg || {})[w.n]).map(w => ({ n: w.n, c: courseColor(w) }));
  function checkRegulars() {
    S.reg = S.reg || {}; let fresh = 0;
    WEEKS.concat(P3WEEKS, P1WEEKS).forEach(w => {
      if (S.reg[w.n]) return;
      const p = weekProg(w.n); if (!(p.total > 0 && p.done >= p.total)) return;
      const body = w.n % 5 === 0 ? 'jacked' : w.n % 7 === 0 ? 'obese' : 'normal', name = REG_NAMES[(w.n * 7) % REG_NAMES.length];
      S.reg[w.n] = { n: w.n, name: name, seed: 7000 + w.n * 137, body: body, visits: 0, ok: 0, at: Date.now() };
      fresh++;
      showUnlock({ emoji: '⭐', title: 'New regular: ' + name, sub: 'You mastered ' + w.d + ' · ' + w.topic + '. A jar joined the mastery shelf, and ' + name + ' will stop by with questions from that week.' });
    });
    if (fresh) { if (World.ok && World.setMastery) World.setMastery(masteryList()); save(); }
  }
  const dayWord = (t) => { const d = Math.max(0, Math.round((Date.now() - t) / 864e5)); return d <= 0 ? 'earlier today' : d === 1 ? 'yesterday' : d + ' days ago'; };
  function spBanner() {
    if (cur.recall) return `<div class="spbanner recall" role="note"><b>↩ RECALL PATIENT</b><span>You missed this ${esc(dayWord(cur.recall.at))}. It can be from any topic.</span></div>`;
    if (cur.regular) { const g = cur.regular, w = wkOfN(g.n); return `<div class="spbanner regular" role="note"><b>★ REGULAR</b><span>${esc(g.name)} · from a week you mastered${w ? ': ' + esc(w.topic) : ''}. It may not match your topic filters.</span></div>`; }
    return '';
  }

  /* ---- flashcards: flip, rate yourself, earn medals and a goldfish ---- */
  const FC_CATS = [['fb', 'Brand & generic', '🏷️'], ['fc', 'Drug classes', '🧪'], ['fm', 'How drugs work', '⚙️'], ['fi', 'What they treat', '🎯'], ['fn', 'Counseling', '💬']];
  const FC_GOALS = [10, 30, 60], FC_NAME = {}; FC_CATS.forEach(c => { FC_NAME[c[0]] = c[1]; });
  let FCDECK = null; const fcs = { cat: 'all', card: null, flip: false };
  function fcDeck() {
    if (FCDECK) return FCDECK;
    const out = [], clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
    const cutS = (t, n) => { t = clean(t); if (t.length <= n) return t; const c = t.slice(0, n), sp = c.lastIndexOf(' '); return c.slice(0, sp > n * 0.6 ? sp : n) + '…'; };
    DRUGS.forEach(d => {
      const name = clean(d.g), bl = brandList(d.b), br = brandPick(d), mk = (c, f, b) => out.push({ c: c, k: 'fc|' + c + '|' + d.id, w: d.w, f: f, b: b });
      if (br && br.toLowerCase() !== name.toLowerCase()) { if (d.id % 2 === 0) mk('fb', 'Which brand names go with ' + name + '?', bl.join(', ')); else mk('fb', 'Brand: ' + br + '. Which drug is it?', name); }
      if (clean(d.c)) mk('fc', 'What class is ' + name + '?', cutS(d.c, 120));
      if (clean(d.m).length >= 40 && !/^n\/a/i.test(d.m)) mk('fm', 'How does ' + name + ' work?', cutS(d.m, 280));
      if (d.i && d.i.length) mk('fi', 'What is ' + name + ' used for?', d.i.slice(0, 5).map(clean).join(' • '));
      if (clean(d.cn).length >= 20) mk('fn', 'What should you tell a patient starting ' + name + '?', cutS(d.cn, 320));
      if (clean(d.lo)) mk('fd', 'Starting dose of ' + name + '?', cutS(d.lo, 100) + (clean(d.ty) ? ' · typical: ' + cutS(d.ty, 80) : ''));
    });
    FCDECK = out; return out;
  }
  function fcPool(cat) {
    const t = todayStr(), deck = fcDeck();
    const open = (c) => { const wk = WK[c.w]; return !wk || wk2Open(wk); };
    let pool = deck.filter(c => (cat === 'all' || c.c === cat) && open(c));
    if (!pool.length) { const w0 = WEEKS.length ? WEEKS[0].n : 0; pool = deck.filter(c => (cat === 'all' || c.c === cat) && c.w === w0); }
    return pool;
  }
  const fcState = () => { if (!S.flash) S.flash = {}; if (!S.flashAw) S.flashAw = []; return S.flash; };
  function fcMastered(cat) { const f = fcState(); let n = 0; fcDeck().forEach(c => { if (c.c === cat && f[c.k] && f[c.k].b >= 2) n++; }); return n; }
  function fcNext() {
    const pool = fcPool(fcs.cat), f = fcState();
    if (!pool.length) { fcs.card = null; return; }
    const items = pool.map(c => { const m = f[c.k], b = m ? m.b : -1; return [c, c === fcs.card && pool.length > 1 ? 0 : (b < 0 ? 4 : [7, 3.5, 0.5, 0.1][b])]; });
    let r = Math.random() * items.reduce((a, x) => a + x[1], 0) || 0, ch = items[0][0];
    for (const it of items) { r -= it[1]; if (r <= 0 && it[1] > 0) { ch = it[0]; break; } }
    fcs.card = ch; fcs.flip = false;
  }
  function fcRate(got) {
    const c = fcs.card; if (!c || !fcs.flip) return;
    const f = fcState(), m = f[c.k] || { b: 0, s: 0, t: 0 };
    m.s++; m.b = got ? Math.min(3, m.b + 1) : 0; m.t = Date.now(); f[c.k] = m;
    S.flashN = (S.flashN || 0) + 1; SFX.play(got ? 'got' : 'bad');
    save(); fcCheck(false); fcNext(); renderPanel();
  }
  const FC_PET = { id: 'fish', name: 'Goldfish', emoji: '🐠', n: 3 };
  const fcPetProgress = () => FC_CATS.filter(c => (S.flashAw || []).indexOf(c[0] + ':0') >= 0).length;
  function fcCheck(silent) {
    fcState(); const fresh = [];
    FC_CATS.forEach(c => { const n = fcMastered(c[0]); FC_GOALS.forEach((g, t) => { const id = c[0] + ':' + t; if (n >= g && S.flashAw.indexOf(id) < 0) { S.flashAw.push(id); fresh.push({ c: c, t: t, g: g }); } }); });
    let pet = false;
    if (S.awards.pets.indexOf('fish') < 0 && fcPetProgress() >= FC_PET.n) { S.awards.pets.push('fish'); pet = true; }
    if (!fresh.length && !pet) return;
    save();
    if (silent) { World.setAwards(worldAwards()); return; }
    fresh.forEach(f => showUnlock({ emoji: MEDAL[f.t], title: f.c[1] + ' flashcard medal', sub: TIER[f.t] + ' · ' + f.g + ' cards mastered' }));
    if (pet) {
      pend.pets.add('fish'); World.setAwards(worldAwards());
      showUnlock({ emoji: FC_PET.emoji, title: 'New pet: Goldfish', sub: 'Its tank sits by the left wall', target: { kind: 'fish' }, land: () => { pend.pets.delete('fish'); World.setAwards(worldAwards()); World.unlockPet('fish'); if (view === 'awards' || view === 'flash') renderPanel(); } });
    }
  }
  function fcHTML() {
    if (!fcs.card) fcNext();
    const c = fcs.card, chips = [['all', 'All']].concat(FC_CATS.map(x => [x[0], x[1]])).map(x => '<button type="button" class="chip' + (fcs.cat === x[0] ? ' on' : '') + '" data-act="fc-cat" data-v="' + x[0] + '" aria-pressed="' + (fcs.cat === x[0]) + '">' + esc(x[1]) + '</button>').join('');
    const card = c ? '<button type="button" class="fcard' + (fcs.flip ? ' flipped' : '') + '" data-act="fc-flip" aria-label="' + (fcs.flip ? 'Answer shown' : 'Tap to flip') + '"><small>' + esc(FC_NAME[c.c]) + '</small><b>' + esc(c.f) + '</b>' + (fcs.flip ? '<span class="fcans">' + esc(c.b) + '</span>' : '<em>Tap to flip</em>') + '</button>' +
      (fcs.flip ? '<div class="btnrow fcrate"><button type="button" class="btn" data-act="fc-no">Not yet</button><button type="button" class="btn go" data-act="fc-got">Got it</button></div>' : '') : '<p class="note">No cards are open yet.</p>';
    const rows = FC_CATS.map(cat => {
      const n = fcMastered(cat[0]), next = FC_GOALS.find(g => n < g), top = FC_GOALS[FC_GOALS.length - 1];
      const tiers = FC_GOALS.map((g, t) => (S.flashAw || []).indexOf(cat[0] + ':' + t) >= 0 ? '<span class="tier on">' + MEDAL[t] + ' ' + TIER[t] + '</span>' : '<span class="tier">🔒 ' + g + ' cards</span>').join('');
      return '<div class="aw"><div class="awh"><b>' + cat[2] + ' ' + esc(cat[1]) + '</b><span>' + n + ' mastered</span></div><div class="awbar"><i style="width:' + Math.min(100, Math.round(100 * n / (next || top))) + '%"></i></div><div class="awt">' + tiers + '</div></div>';
    }).join('');
    const have = S.awards.pets.indexOf('fish') >= 0;
    return '<div class="pane"><h3>Flashcards</h3><p class="sub">Flip a card, then rate yourself. Two "Got it" in a row masters a card. Medals are earned for each kind of card, and medals in three kinds bring home a goldfish.</p>' +
      '<div class="chips fcchips">' + chips + '</div>' + card +
      '<div class="aw"><div class="awh"><b>' + FC_PET.emoji + ' Goldfish</b><span>' + (have ? 'swimming in its tank' : fcPetProgress() + '/' + FC_PET.n + ' kinds with a medal') + '</span></div><div class="awbar"><i style="width:' + (have ? 100 : Math.round(100 * fcPetProgress() / FC_PET.n)) + '%"></i></div></div>' + rows + '</div>';
  }

  /* ---- share card: a picture of your results ---- */
  let shareURL = '', shareBlob = null;
  function countMastered() { let n = 0; for (const k in S.mastery) if (BYKEY[k] && S.mastery[k].box >= 2) n++; return n; }
  function shareCanvas() {
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), F = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0E9A8E'); bg.addColorStop(1, '#073F3B'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(120 + i * 190, 80 + (i % 2) * 40, 90, 0, 7); g.fill(); }
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    g.textBaseline = 'alphabetic'; g.textAlign = 'center';
    g.fillStyle = '#FFFFFF'; g.font = '800 70px ' + F; let name = shopName(), fs = 70; while (g.measureText(name).width > 900 && fs > 30) { fs -= 4; g.font = '800 ' + fs + 'px ' + F; } g.fillText(name, W / 2, 130);
    g.fillStyle = '#F1A20E'; g.font = '700 38px ' + F; g.fillText(RANKS[rankIdx()][1] + ' · ' + tierName(), W / 2, 190);
    const tot = S.correct + S.wrong, acc = tot ? Math.round(100 * S.correct / tot) : 0;
    const stats = [[S.served, 'patients served'], [acc + '%', 'accuracy'], [S.best, 'best streak'], [countMastered(), 'questions mastered'], [weeksMastered(), 'weeks mastered'], [(S.flashN || 0), 'flashcards flipped']];
    stats.forEach((s, i) => {
      const x = 60 + (i % 3) * 330, y = 240 + Math.floor(i / 3) * 190;
      g.fillStyle = 'rgba(255,255,255,.12)'; rr(x, y, 300, 160, 24); g.fill();
      g.fillStyle = '#FFFFFF'; g.font = '800 62px ' + F; g.fillText(String(s[0]), x + 150, y + 90);
      g.fillStyle = '#BFE9E3'; g.font = '600 26px ' + F; g.fillText(s[1], x + 150, y + 130);
    });
    g.textAlign = 'left'; g.fillStyle = '#FFFFFF'; g.font = '800 40px ' + F; g.fillText('Mastery by topic', 60, 680);
    AW_CATS.forEach((c, i) => {
      const m = catMastery(c), pct = m.total ? Math.min(1, m.done / m.total) : 0, y = 720 + i * 52;
      g.fillStyle = '#E3F7F4'; g.font = '600 26px ' + F; g.fillText(CATNAME[c], 60, y + 28);
      g.fillStyle = 'rgba(255,255,255,.18)'; rr(360, y + 8, 540, 26, 13); g.fill();
      if (pct > 0) { g.fillStyle = '#2CCDBB'; rr(360, y + 8, Math.max(26, 540 * pct), 26, 13); g.fill(); }
      g.fillStyle = '#FFFFFF'; g.font = '700 24px ' + F; g.fillText(Math.round(pct * 100) + '%', 920, y + 29);
    });
    g.textAlign = 'center';
    const acc2 = ACCS.slice(0, S.acc || 0).map(a => a[1]).join(' '), pets = S.awards.pets.map(k => { const d = PET_DEFS.find(p => p.id === k); return d ? d.emoji : k === 'fish' ? FC_PET.emoji : ''; }).join(' ');
    const medals = (S.awards.frames.length + (S.flashAw || []).length);
    g.fillStyle = '#F1A20E'; g.font = '700 32px ' + F; g.fillText('Medals and frames earned: ' + medals, W / 2, 1230);
    g.font = '52px ' + F; g.fillStyle = '#FFFFFF'; g.fillText((pets || '') + (pets && acc2 ? '   ' : '') + (acc2 || ''), W / 2, 1295);
    g.fillStyle = 'rgba(255,255,255,.6)'; g.font = '600 24px ' + F; g.fillText('Corner Rx study game · ' + new Date().toLocaleDateString(), W / 2, 1335);
    return cv;
  }
  function makeShare() {
    const cv = shareCanvas();
    cv.toBlob(function (b) {
      if (!b) { toast('Could not make the picture on this device.'); return; }
      if (shareURL) { try { URL.revokeObjectURL(shareURL); } catch (e) { /* ignore */ } }
      shareBlob = b; shareURL = URL.createObjectURL(b);
      if (view === 'awards') renderPanel();
      setTimeout(() => { const el = $('#sharepv'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
    }, 'image/png');
  }
  function shareSend() {
    try {
      const f = new File([shareBlob], 'corner-rx-results.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: 'My Corner Rx results' }).catch(() => { }); return; }
    } catch (e) { /* fall through */ }
    toast('Sharing is not available here. Use Save image instead.');
  }
  function shareHTML() {
    return '<div class="aw sharebox" id="sharebox"><div class="awh"><b>📸 Share my results</b></div><p class="note">Make a picture of your pharmacy stats to send to classmates.</p>' +
      '<div class="btnrow"><button type="button" class="btn go" data-act="share">' + (shareURL ? 'Refresh picture' : 'Make results card') + '</button>' +
      (shareURL ? (navigator.canShare ? '<button type="button" class="btn" data-act="share-send">Share</button>' : '') + '<a class="btn" href="' + shareURL + '" download="corner-rx-results.png">Save image</a>' : '') + '</div>' +
      (shareURL ? '<img id="sharepv" class="sharepv" src="' + shareURL + '" alt="Your Corner Rx results card">' : '') + '</div>';
  }

  /* ---- new visitors: health inspector, mumbling patient, wholesaler delivery ---- */
  const EV_NAME = { inspector: ['Inspector Hale', 'Ms. Brandt (State Board)', 'Mr. Voss, Inspector'], driver: ['Dale (wholesaler)', 'Rosa (driver)', 'Tomás (delivery)'] };
  let forceEvt = null;
  function eventRoll() {
    if (forceEvt) { const k = forceEvt; forceEvt = null; return k; }
    if (focusOn() || learning()) return null;
    if (S.evCd > 0) { S.evCd--; return null; }
    if (S.served < 10) return null;
    /* the health inspector (v170) and the delivery driver (v174) no longer visit; dev buttons and forceEvt still work */
    return null;
  }
  function evQ(o) { o.k = hash('EV|' + o.q); o.c = 'SIG'; BYKEY[o.k] = o; return o; }
  const LAWQS = () => BANK.filter(q => q.c === 'SIG' && !/^(What does|Interpret)/.test(q.q));
  const LASA = [
    ['Hydro-something, for my allergies and itching.', 'Hydroxyzine', ['Hydralazine', 'Hydroxyurea', 'Hydrocodone'], 'Hydroxyzine is an antihistamine used for itching and anxiety. Hydralazine treats blood pressure, hydroxyurea is for cancer or sickle cell disease, and hydrocodone is for pain. Tall man lettering: hydrOXYzine and hydrALAzine.'],
    ['Cel-something. My doctor wants me off the pain pills, it is for my arthritis.', 'Celebrex', ['Celexa', 'Cerebyx', 'Zyprexa'], 'Celebrex (celecoxib) is an NSAID for arthritis pain. Celexa is an SSRI, Cerebyx is an IV seizure drug, and Zyprexa is an antipsychotic.'],
    ['Clon-something, to calm my blood pressure.', 'Clonidine', ['Clonazepam', 'Clomiphene', 'Clozapine'], 'Clonidine is an alpha-2 agonist for blood pressure. Clonazepam is a benzodiazepine, clomiphene is a fertility drug, and clozapine is an antipsychotic.'],
    ['It is the Lam-something for my seizures.', 'Lamictal', ['Lamisil', 'Lomotil', 'Lanoxin'], 'Lamictal (lamotrigine) treats seizures and bipolar disorder. Lamisil is for fungal infections, Lomotil for diarrhea, and Lanoxin for heart failure and atrial fibrillation.'],
    ['My toenail fungus pill, the Lam-something.', 'Lamisil', ['Lamictal', 'Lomotil', 'Lanoxin'], 'Lamisil (terbinafine) treats fungal nail infections. Lamictal is an anticonvulsant, so mixing them up is a real safety risk.'],
    ['Metf-something? For my sugar.', 'Metformin', ['Metronidazole', 'Methotrexate', 'Metoprolol'], 'Metformin treats type 2 diabetes. Metronidazole is an antibiotic, methotrexate is for cancer and autoimmune disease, and metoprolol is a beta blocker.'],
    ['Pred-something. A short burst for my asthma flare, tablets.', 'Prednisone', ['Prednisolone', 'Pravastatin', 'Prazosin'], 'Prednisone is the oral steroid tablet. Prednisolone is the active form, often a liquid. Tall man lettering: predniSONE and prednisoLONE.'],
    ['Bup-something. To help me quit smoking.', 'Bupropion', ['Buspirone', 'Buprenorphine', 'Bumetanide'], 'Bupropion (Zyban) helps with smoking cessation. Buspirone treats anxiety, buprenorphine treats opioid dependence, and bumetanide is a diuretic.'],
    ['Gli-something, it is the sugar pill I take with breakfast.', 'Glipizide', ['Glyburide', 'Glimepiride', 'Glycopyrrolate'], 'Careful: glipizide and glyburide are both sulfonylureas with similar names. Check the dose and the prescriber note. Glycopyrrolate is an anticholinergic.'],
    ['It is Xan-something, for my anxiety.', 'Xanax', ['Zantac', 'Zyrtec', 'Zocor'], 'Xanax (alprazolam) is a benzodiazepine. Zantac was ranitidine, Zyrtec is an antihistamine, and Zocor is a statin.'],
    ['Zyr-something, for my seasonal allergies.', 'Zyrtec', ['Zyprexa', 'Zantac', 'Xanax'], 'Zyrtec (cetirizine) treats allergies. Zyprexa (olanzapine) is an antipsychotic, a classic look-alike mix-up.'],
    ['Lorazepam or alprazolam... I take the one that starts with A, for panic.', 'Alprazolam', ['Lorazepam', 'Clonazepam', 'Diazepam'], 'This one is by the first letter A. Alprazolam (Xanax) is a C-IV benzodiazepine, like lorazepam (Ativan), clonazepam (Klonopin) and diazepam (Valium). Always confirm the strength.'],
    ['Tol-something for my overactive bladder.', 'Tolterodine', ['Tolazamide', 'Tolmetin', 'Tolvaptan'], 'Tolterodine (Detrol) is an antimuscarinic for overactive bladder. Tolazamide is a sulfonylurea, tolmetin an NSAID, and tolvaptan treats hyponatremia.'],
    ['Nor-something for blood pressure, the Nor-vask.', 'Norvasc', ['Navane', 'Nolvadex', 'Noroxin'], 'Norvasc (amlodipine) is a calcium channel blocker. Navane is an antipsychotic, Nolvadex is tamoxifen, and Noroxin is an antibiotic.']
  ];
  const DELIV_STORE = ['Refrigerator (36 to 46 °F)', 'Freezer (-13 to 5 °F)', 'Room temperature (68 to 77 °F)', 'Locked controlled-substance cabinet'];
  const DELIV = [
    ['unopened Lantus (insulin glargine) pens', 0, 'Unopened insulin is refrigerated. In-use pens can stay at room temperature for up to 28 days.'],
    ['oxycodone 5 mg tablets (C-II)', 3, 'C-II drugs go in a securely locked cabinet or safe (or dispersed among stock), and each C-II order is checked against the DEA Form 222 or CSOS record.'],
    ['Varivax (varicella vaccine)', 1, 'Varivax is stored frozen. MMR, flu and Tdap vaccines go in the refrigerator.'],
    ['Humira (adalimumab) pens', 0, 'Biologic pens are refrigerated. Patients can keep them at room temperature for a short, limited time.'],
    ['amoxicillin powder for oral suspension, before mixing', 2, 'The dry powder is stored at room temperature. After it is mixed, the suspension is refrigerated and discarded after 14 days.'],
    ['latanoprost eye drops, unopened bottles', 0, 'Unopened latanoprost is refrigerated. Once open, patients can keep the bottle at room temperature for about 6 weeks.'],
    ['nitroglycerin sublingual tablets', 2, 'Nitroglycerin SL stays at room temperature in its original glass bottle, tightly closed.'],
    ['hydrocodone/acetaminophen tablets (C-II)', 3, 'Hydrocodone combinations are C-II, so they need locked storage and a Form 222 or CSOS record when received.'],
    ['EpiPen (epinephrine) auto-injectors', 2, 'Epinephrine auto-injectors are kept at room temperature, away from light. Do not refrigerate.'],
    ['Victoza (liraglutide) pens, unopened', 0, 'Unopened GLP-1 pens are refrigerated. After first use they can be kept at room temperature or the fridge for a limited time.'],
    ['Tdap vaccine syringes', 0, 'Most vaccines are refrigerated at 2 to 8 °C, with temperature logs checked every day.'],
    ['methylphenidate (Ritalin) tablets (C-II)', 3, 'Stimulants such as methylphenidate are C-II and go in the locked cabinet.'],
    ['Fluzone flu vaccine', 0, 'Flu vaccines are refrigerated, and never frozen.'],
    ['metformin tablets', 2, 'Most oral tablets, like metformin, are kept at controlled room temperature in a dry place.'],
    ['insulin lispro (Humalog) vials, unopened', 0, 'Unopened insulin vials are refrigerated.']
  ];
  /* build the question for a visitor */
  function evQuestion(kind, carry) {
    if (kind === 'inspector') {
      const pool = LAWQS().filter(q => !carry || carry.used.indexOf(q.k) < 0); return pick(pool.length ? pool : LAWQS());
    }
    const x = pick(DELIV), a = DELIV_STORE[x[1]];
    return evQ({ d: 1, q: 'The wholesaler tote holds ' + x[0] + '. Where does it go?', a: a, w: DELIV_STORE.filter((s, i) => i !== x[1]), e: x[2], t: 'Delivery check' });
  }
  const EV_FLAVOR = {
    inspector: ['*clicks pen* Let us look at your records.', '*peers over the clipboard* Routine inspection.', 'State Board. Please answer the following.'],
    driver: ['*sets a tote on the counter* Delivery! Sign here.', 'Wholesaler delivery. Where should I leave these?', '*wheels in a cart* Cold chain items too.']
  };
  const EV_LABEL = { inspector: 'HEALTH INSPECTOR', driver: 'WHOLESALER DELIVERY · where does it go?' };
  function inspVerdict() {
    const i = cur.insp, passed = i.ok >= 2;
    if (passed) { const b = Math.round(60 * (1 + S.up.counsel * 0.1) * franchiseMult()); S.cash += b; S.earned += b; S.rep = Math.min(100, S.rep + 5); S.inspOK = (S.inspOK || 0) + 1; SFX.play('streak'); return '<p class="gift"><b>Inspection passed (' + i.ok + '/' + i.of + ').</b> The inspector leaves a glowing report. +' + money(b) + ' and reputation +5.</p>'; }
    const fine = Math.min(S.cash, 60); S.cash -= fine; S.rep = Math.max(0, S.rep - 5);
    return '<p class="gift sad"><b>Citation issued (' + i.ok + '/' + i.of + ').</b> You need 2 of 3. ' + (fine ? 'Fine: ' + money(fine) + ', ' : '') + 'reputation -5. The law and safety questions will come back in your mix.</p>';
  }
  function evAfter(ok) {
    if (cur.evt === 'driver') {
      if (ok) { pwAdd('hint', 1); return '<p class="gift"><b>Delivery stored correctly.</b> Dale leaves you a free hint pill.</p>'; }
      const loss = Math.min(S.cash, 40); S.cash -= loss; return '<p class="gift sad"><b>Spoiled stock.</b> ' + (loss ? 'You lose ' + money(loss) + ' of product. ' : '') + 'Check the label and the DEA schedule next time.</p>';
    }
    return '';
  }
  /* continue an inspection with the next question, same inspector */
  function inspContinue() {
    const prev = cur, q = evQuestion('inspector', prev.insp), opts = shuffle([q.a, ...q.w].map((t, i) => ({ t, ok: i === 0 })));
    cur = Object.assign({}, prev, { q: q, wasMissed: S.missed.indexOf(q.k) >= 0, opts: opts, t0: Date.now(), done: false, hint: false, picked: undefined, ok: undefined, resHTML: '', pausedAt: 0, num: Math.floor(Math.random() * 90000) + 1000, flavor: pick(EV_FLAVOR.inspector), interrupt: null });
    cur.insp = { n: prev.insp.n + 1, of: prev.insp.of, ok: prev.insp.ok, used: prev.insp.used.concat([q.k]) };
    view = 'q'; SFX.play('bell'); renderPanel();
  }
  function fcPetRow() {
    const have = S.awards.pets.indexOf('fish') >= 0;
    return '<div class="awp ' + (have ? 'on' : '') + '"><span aria-hidden="true">' + FC_PET.emoji + '</span><div><b>' + FC_PET.name + '</b><small>' + (have ? 'Swimming in its tank by the left wall.' : fcPetProgress() + '/' + FC_PET.n + ' flashcard kinds with a medal') + '</small><span class="awbar pbar"><i style="width:' + (have ? 100 : Math.round(100 * fcPetProgress() / FC_PET.n)) + '%"></i></span></div></div>';
  }

  /* inspector and driver wait behind the counter. Click them to start; the patient at the counter waits (frozen) until you are done. */
  let visitSaved = null;
  function visitArrive(kind) {
    toast(kind === 'inspector' ? 'The health inspector is waiting behind the counter. Click them!' : 'A delivery driver is waiting behind the counter. Click them!');
    SFX.play(kind === 'inspector' ? 'siren' : 'thud');
  }
  function visitClick() {
    if (!World.ok || !World.visitorInfo) return;
    const v = World.visitorInfo(); if (!v) return;
    if (v.state !== 'wait') { toast(v.state === 'in' ? 'They are still walking in.' : 'They are leaving.'); return; }
    if (cur && cur.visit) return;
    if (view !== 'q' || !cur) { toast('Finish what you are doing first, then click them.'); return; }
    if (cur.elder && cur.elderStage < 2) { toast('Finish saying hello to the patient first.'); return; }
    visitSaved = cur;
    if (!cur.done && !cur.empty && !cur.pausedAt) cur.pausedAt = Date.now();
    endInterrupt();
    const q = evQuestion(v.kind), opts = shuffle([q.a, ...q.w].map((t, i) => ({ t, ok: i === 0 })));
    cur = { q: q, wasMissed: S.missed.indexOf(q.k) >= 0, opts: opts, t0: Date.now(), done: false, hint: false, karen: false, sweaty: false, elder: false, elderStage: 2, ask: '', caller: false, name: pick(EV_NAME[v.kind]), flavor: pick(EV_FLAVOR[v.kind]), seed: v.seed, num: S.served + 1, picked: -1, ok: false, resHTML: '', interrupt: null, evt: v.kind, insp: v.kind === 'inspector' ? { n: 1, of: 3, ok: 0, used: [q.k] } : null, review: false, visit: true };
    SFX.play('bell'); qExpand(); renderPanel();
  }
  function endVisit() {
    if (World.ok) { if (cur && cur.hero) World.himFinish(); else if (World.visitorLeave) World.visitorLeave(); }
    const s = visitSaved; visitSaved = null;
    if (s) { cur = s; resumeTimers(); view = 'q'; renderPanel(); } else newCard();
  }


  /* ---------------- Andy (heart failure event character) ---------------- */
  let forceHim = false, himPending = false;
  const BLESS_MS = 120000, BLESS_MULT = 1.5; // placeholder blessing: money x1.5 for 2 minutes
  const blessOn = () => Date.now() < (S.blessUntil || 0);
  const blessMult = () => blessOn() ? BLESS_MULT : 1;
  const HIM_LINES = ['*lands in a cloud of dust* Heart failure emergency!', 'Citizens! I need one quick pharmacology answer!', 'Never fear, Andy is here. One question!'];
  const himQs = () => BANK.filter(x => x.c === 'HIM');
  const himAllMastered = () => { const a = himQs(); return a.length > 0 && a.every(x => (S.mastery[x.k] || {}).box >= 2); };
  function himPick() {
    const all = himQs(); if (!all.length) return null;
    let pool = all.filter(x => ((S.mastery[x.k] || {}).box || 0) < 2); if (!pool.length) pool = all;
    if (pool.length > 1) pool = pool.filter(x => x.k !== lastKey);
    return pick(pool);
  }
  // his questions are mastered: the panel closes, he says goodbye and a golden light carries him up
  function himFarewell(dev) {
    if (!dev) { S.himDone = true; save(); }
    if (!(World.ok && World.himAscend && World.himAtCounter && World.himAtCounter())) { toast('Andy’s work here is done. He will pass over in the clouds now and then.'); return; }
    view = 'him'; renderPanel();
    setTimeout(() => { World.himAscend(() => { newCard(); }); }, 1100);
  }
  const himOk = () => !!S.himDone && !focusOn() && !labOn() && !learning() && view === 'q' && !document.querySelector('.vdlg');
  function onHimSpawn() { toast('✨ An angel is passing over the pharmacy. Click him!'); SFX.play('streak'); }
  function himAngelOk() {
    if (focusOn() || labOn()) return false;
    if (view !== 'q' || !cur || cur.empty) { toast('Finish what you are doing first, then click him.'); return false; }
    if (cur.elder && cur.elderStage < 2) { toast('Finish saying hello to the patient first.'); return false; }
    if (cur.visit) return false;
    return true;
  }
  // he has landed behind the dust: hand him the counter and ask a question
  function himLand() {
    if (view !== 'q' || !cur || cur.visit) return false;
    const q = himPick(); if (!q) return false;
    visitSaved = cur; if (!cur.done && !cur.empty && !cur.pausedAt) cur.pausedAt = Date.now();
    endInterrupt();
    const opts = shuffle([q.a, ...q.w].map((t, i) => ({ t, ok: i === 0 })));
    cur = { q: q, wasMissed: S.missed.indexOf(q.k) >= 0, opts: opts, t0: Date.now(), done: false, hint: false, karen: false, sweaty: false, elder: false, elderStage: 2, ask: '', caller: false, name: 'Andy', flavor: pick(HIM_LINES), seed: 4242, num: S.served + 1, picked: -1, ok: false, resHTML: '', interrupt: null, evt: null, insp: null, review: false, visit: true, hero: true };
    SFX.play('thud'); qExpand(); renderPanel(); return true;
  }
  let blessEl = null, blessTimer = null;
  function blessTick() {
    const left = (S.blessUntil || 0) - Date.now();
    if (left <= 0) { clearInterval(blessTimer); blessTimer = null; if (blessEl) { blessEl.remove(); blessEl = null; } toast('Andy’s blessing fades.'); return; }
    const s = Math.ceil(left / 1000);
    if (blessEl) blessEl.textContent = '✨ Andy’s blessing ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' · money x' + BLESS_MULT.toFixed(2);
  }
  function blessStart(fresh) {
    if (fresh !== false) { S.blessUntil = Date.now() + BLESS_MS; save(); }
    if (!blessEl) { blessEl = document.createElement('div'); blessEl.className = 'buffpill bless'; blessEl.setAttribute('role', 'status'); document.body.appendChild(blessEl); }
    clearInterval(blessTimer); blessTimer = setInterval(blessTick, 500); blessTick();
  }
  function onHimBless() { blessStart(true); SFX.play('streak'); toast('✨ Blessed! Money earned x' + BLESS_MULT.toFixed(1) + ' for ' + Math.round(BLESS_MS / 60000) + ' minutes.'); }

  /* ---------------- compounding pharmacy ---------------- */
  const LAB_FLAVOR = {
    comp: ['A prescriber called in a custom compound.', 'The hospital needs this batch made before noon.', 'No commercial product exists, so we make it here.', 'Check the math before anything touches the hood.', 'A pediatric order that needs a special strength.'],
    exam: ['Exam review: work the problem exactly as the key does.', 'Final review: a problem from the old exams.', 'Show the set-up first, then the number.', 'Check units before you pick an answer.'],
    ph331: ['Pharmaceutics lab: work out the pH or tonicity.', 'The compounding tech needs this solution checked.', 'Show the set-up first, then the number.', 'Use the Henderson-Hasselbalch or the tonicity formula.'],
    pk: ['The ICU wants a dosing recommendation.', 'A pharmacokinetic consult just came in.', 'Level is back. What should we change?', 'The team wants to know when it will reach steady state.', 'Pharmacy rounds: show your work.']
  };
  const LAB_NAMES = ['Dr. Kim (oncology)', 'ICU pharmacist', 'Peds nurse Ana', 'Dr. Okoye', 'Hospital pharmacy', 'NICU team', 'Dr. Larsen', 'Clinic RN Mo'];
  const LAB_KINDS = ['comp', 'pk', 'exam', 'ph331'];
  /* comp and pk are on unless switched off; the exam math is opt-in */
  const labKindOn = (x) => { const k = S.labK || {}; return (x === 'exam' || x === 'ph331') ? k[x] === true : k[x] !== false; };
  const labKinds = () => { const a = LAB_KINDS.filter(labKindOn); return a.length ? a : ['comp', 'pk']; };
  const LABCALC = { expr: '', notes: '', ans: 0, out: '', open: true };
  function labResult() {
    const src = LABCALC.expr.trim();
    if (!src) return '';
    try { const v = labEval(src, LABCALC.ans); LABCALC.val = v; return '= ' + fmtS(v) + (Math.abs(v) < 1e-3 || Math.abs(v) >= 1e7 ? '' : ''); }
    catch (e) { LABCALC.val = null; return 'keep typing…'; }
  }
  function labCard() {
    let q = genLab(labKinds(), S.set.diffs);
    for (let i = 0; i < 6 && cur && cur.q && cur.q.q === q.q; i++) q = genLab(labKinds(), S.set.diffs);
    view = 'q';
    const opts = (q.xp ? x => x : shuffle)([q.a, ...q.w].map((t, i) => ({ t, ok: i === 0 })));
    cur = { q, lab: q.lab, xs: q.xp ? { i: 0, hist: [], miss: 0, tries: 0, rev: 0, draft: [], fb: '' } : null, wasMissed: false, opts, t0: Date.now(), done: false, hint: false, karen: false, sweaty: false, elder: false, elderStage: 2, ask: '', caller: false,
      name: pick(LAB_NAMES), flavor: pick(LAB_FLAVOR[q.lab]), seed: Math.floor(Math.random() * 100000), num: S.served + 1, picked: -1, ok: false, resHTML: '', interrupt: null, evt: null, insp: null, review: false };
    LABCALC.expr = ''; LABCALC.notes = ''; LABCALC.out = '';
    if (EQ.open && q.exam) EQ.sheet = eqSheetFor();
    renderPanel(); eqRender();
  }
  /* ---- exam problems (kin.js, q.xp): one card per problem, typed numbers, one part open at a time ---- */
  function xpHTML() {
    const q = cur.q, x = q.xp, st = cur.xs, n = x.parts.length;
    const fmtV = (p) => p.a.map(fmtS).join(' to ') + (p.u ? ' ' + p.u : '');
    const done = st.hist.map((h, k) => { const p = x.parts[k];
      return `<details class="xpdone ${h.rev ? 'rev' : ''}"><summary><span class="xpk">${h.rev ? '&#128065;' : '&#10003;'} Part ${k + 1}</span><span class="xpl">${esc(p.label)}</span><b class="xpa">${esc(fmtV(p))}</b></summary><p class="xpask">${esc(p.ask)}</p><p class="xpe">${esc(p.e)}</p></details>`; }).join('');
    let cu = '';
    if (st.i < n) {
      const p = x.parts[st.i], two = p.a.length === 2;
      const inp = (k, ph) => `<input id="xpin${k}" class="field xpnum" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph}" aria-label="${ph}" data-k="${k}" value="${esc(st.draft[k] || '')}">`;
      cu = `<div class="xpcur"><p class="xpask"><b>Part ${st.i + 1} of ${n}</b> ${esc(p.ask)}</p>
        <div class="xpin">${two ? inp(0, 'from') + '<span class="xpto">to</span>' + inp(1, 'to') : inp(0, 'your answer')}${p.u ? `<span class="xpu">${esc(p.u)}</span>` : ''}<button type="button" class="btn go" data-act="xp-go">Check</button></div>
        <p class="xpfb" aria-live="polite">${esc(st.fb)}</p>
        ${st.miss >= 2 ? '<button type="button" class="mini" data-act="xp-show">Show me this answer (counts as a miss)</button>' : ''}
        <p class="xpleft">${n - st.i - 1 ? (n - st.i - 1) + ' more part' + (n - st.i - 1 > 1 ? 's' : '') + ' after this one. Finished parts fold up and keep their answers.' : 'Last part.'}</p></div>`;
    }
    const fig = x.img ? `<figure class="xpfig ${st.big ? 'big' : ''}"><button type="button" class="xpzoom" data-act="xp-zoom" aria-label="Enlarge or shrink the graph"><img src="${x.img}" alt="Figure from the exam"></button><figcaption>Figure from the exam. Tap it to ${st.big ? 'shrink' : 'enlarge'}.</figcaption></figure>` : '';
    return `<div class="xpbox">${fig}${done}${cu}</div>`;
  }
  function xpNums(s) { return String(s || '').replace(/,/g, '').match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []; }
  function xpAdvance(rev) {
    const st = cur.xs, n = cur.q.xp.parts.length;
    st.hist.push({ rev: !!rev, tries: st.miss + (rev ? 0 : 1) }); if (rev) st.rev++;
    st.i++; st.miss = 0; st.draft = []; st.fb = '';
    if (st.i >= n) { cur.tPick = Date.now(); answer(st.rev ? 1 : 0); return; }
    renderPanel();
    const f = $('#xpin0'); if (f) f.focus({ preventScroll: true });
  }
  function xpGo() {
    if (!cur || !cur.xs || cur.done) return;
    const st = cur.xs, p = cur.q.xp.parts[st.i]; if (!p) return;
    const vals = p.a.map((_, k) => { const el = $('#xpin' + k); st.draft[k] = el ? el.value : st.draft[k]; return xpNums(st.draft[k])[0]; });
    if (vals.some(v => v === undefined)) { st.fb = p.a.length === 2 ? 'Type both numbers.' : 'Type a number first.'; renderPanel(); return; }
    const ok = vals.every((v, k) => { const a = p.a[k], d = Math.abs(Number(v) - a); return d <= Math.max(0.05 * Math.abs(a), 1e-9); });
    if (ok) { SFX.play('ok'); xpAdvance(false); return; }
    st.miss++; st.tries++; SFX.play('bad');
    const r = Number(vals[0]) / p.a[0], near = (f) => Math.abs(r / f - 1) < 0.06;
    st.fb = (near(60) || near(1 / 60) || near(1000) || near(1 / 1000)) ? 'Close, but check your units (hours vs minutes, L vs mL).' : st.miss >= 2 ? 'Still not it. Re-check the set-up on your scratchpad.' : 'Not quite. Check the set-up and the equation sheet, then try again.';
    renderPanel(); const f = $('#xpin0'); if (f) f.focus({ preventScroll: true });
  }
  function xpShow() { if (!cur || !cur.xs || cur.done || cur.xs.miss < 2) return; xpAdvance(true); }
  function xpMissHTML(q) { return '<p><b>Answers:</b> ' + esc(q.xp.parts.map((p, i) => (i + 1) + ') ' + p.a.map(fmtS).join(' to ') + (p.u ? ' ' + p.u : '')).join('   ')) + '</p>'; }
  /* ---- exam equation sheets: open on the right side of the screen in the lab ---- */
  const EQ = { open: false, sheet: 1, big: false };
  const eqSheetFor = () => { const m = cur && cur.q && /Exam (\d)/.exec(cur.q.exam || ''); return m ? +m[1] : EQ.sheet; };
  function eqRender() {
    let el = $('#eqpane');
    const show = EQ.open && labOn() && typeof EQSHEETS !== 'undefined';
    document.body.classList.toggle('eqopen', !!show);
    if (!show) { if (el) el.hidden = true; return; }
    if (!el) { el = document.createElement('aside'); el.id = 'eqpane'; el.className = 'eqpane'; el.setAttribute('aria-label', 'Exam equation sheet'); document.body.appendChild(el); }
    const keep = el.querySelector('.eqbody'), top = keep ? keep.scrollTop : 0;
    el.hidden = false;
    el.innerHTML = `<div class="eqhead"><b>Equation sheet</b><div class="eqtabs" role="tablist">${[1, 2, 3].map(n => `<button type="button" role="tab" class="eqtab" data-act="eq-sheet" data-v="${n}" aria-selected="${EQ.sheet === n}">Exam ${n}</button>`).join('')}</div><button type="button" class="eqz" data-act="eq-zoom" aria-pressed="${EQ.big}">${EQ.big ? 'Fit' : 'Zoom'}</button><button type="button" class="eqx" data-act="eq-toggle" aria-label="Close equation sheet">&times;</button></div><div class="eqbody" tabindex="0"><img class="eqimg${EQ.big ? ' big' : ''}" alt="Equations handed out with Exam ${EQ.sheet}" src="${EQSHEETS[EQ.sheet]}"></div>`;
    const b = el.querySelector('.eqbody'); if (b) b.scrollTop = top;
  }
  function eqAct(a, v) {
    if (a === 'eq-toggle') { EQ.open = !EQ.open; if (EQ.open) EQ.sheet = eqSheetFor(); }
    else if (a === 'eq-sheet') EQ.sheet = +v || 1;
    else if (a === 'eq-zoom') EQ.big = !EQ.big;
    eqRender();
    const bt = document.querySelector('.eqbtn'); if (bt) bt.setAttribute('aria-pressed', String(EQ.open));
  }
  /* ---- lab posters: the Multiple oral dosing simulator (embedded page) and the target saturation animation ---- */
  const POST = { open: null, dose: 'low', raf: 0, last: 0, t: 0, hold: 0, paused: false, dots: [], seed: 1 };
  const POST_URL = 'https://lynn2baie.github.io/Multiple-Oral-Dosing/';
  const SAT = { T: 20, N: 10, Km: 6, Vm: 4, ke: 0.05, C0: { low: 3, high: 60 } };
  const satCurve = (c0) => { const a = [c0], dt = 0.05; let c = c0; for (let t = 0; t < SAT.T; t += dt) { c = Math.max(0.02, c - dt * (SAT.Vm * c / (SAT.Km + c) + SAT.ke * c)); a.push(c); } return a; };
  const SATC = { low: satCurve(SAT.C0.low), high: satCurve(SAT.C0.high) };
  const satAt = (k, t) => { const a = SATC[k], f = Math.min(a.length - 1, Math.max(0, t / 0.05)), i = Math.floor(f); return a[i] + ((a[Math.min(a.length - 1, i + 1)] - a[i]) * (f - i)); };
  function postStop() { if (POST.raf) cancelAnimationFrame(POST.raf); POST.raf = 0; }
  function postRender() {
    let el = $('#postpane');
    const show = POST.open && labOn();
    document.body.classList.toggle('postopen', !!show);
    if (!show) { if (el) { el.hidden = true; el.innerHTML = ''; } postStop(); return; }
    if (!el) { el = document.createElement('aside'); el.id = 'postpane'; el.className = 'eqpane postpane'; el.setAttribute('aria-label', 'Lab poster'); document.body.appendChild(el); }
    el.hidden = false; postStop();
    if (POST.open === 'dosing') {
      el.innerHTML = `<div class="eqhead"><b>Multiple oral dosing</b><a class="eqz postlink" href="${POST_URL}" target="_blank" rel="noopener noreferrer">Open in new tab</a><button type="button" class="eqx" data-act="post-close" aria-label="Close poster">&times;</button></div><div class="postbody"><iframe class="postframe" src="${POST_URL}" title="Multiple oral dosing simulator" referrerpolicy="no-referrer" allow="fullscreen" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe></div><div class="postfoot">If the simulator does not show here, use Open in new tab.</div>`;
    } else {
      const lo = POST.dose === 'low';
      el.innerHTML = `<div class="eqhead"><b>Target saturation: low vs high concentration</b><div class="eqtabs" role="tablist"><button type="button" role="tab" class="eqtab" data-act="post-dose" data-v="low" aria-selected="${lo}">Low</button><button type="button" role="tab" class="eqtab" data-act="post-dose" data-v="high" aria-selected="${!lo}">High</button></div><button type="button" class="eqz" data-act="post-replay">Replay</button><button type="button" class="eqz" data-act="post-pause" aria-pressed="${POST.paused}">${POST.paused ? 'Play' : 'Pause'}</button><button type="button" class="eqx" data-act="post-close" aria-label="Close poster">&times;</button></div><div class="postbody satbody"><canvas id="satcv" class="satcv" width="960" height="540" role="img" aria-label="Animation: drug molecules binding to a limited number of targets on a cell, with a concentration over time graph and an effect versus concentration graph"></canvas><div class="satnote" aria-live="polite"><b id="satro"></b><p id="satmsg">${lo
        ? '<b>Low concentration.</b> There are plenty of free targets, so almost every drug molecule finds one and is pulled out of the blood quickly. The more drug you add, the more effect you get, in a nearly straight line. Because the targets do so much of the clearing, the curve falls fast.'
        : '<b>High concentration.</b> Every target is busy (saturated). The extra drug has nowhere to bind, so the targets can only clear a fixed amount per minute, and the blood level falls slowly at first. The effect is already at its ceiling, so more drug adds side effects, not benefit.'}</p></div></div>`;
      POST.t = 0; POST.hold = 0; POST.dots = []; POST.seed = 7; POST.last = 0;
      const step = (ms) => { if (!POST.open || POST.open !== 'sat' || !labOn()) { POST.raf = 0; return; } const dt = POST.last ? Math.min(0.1, (ms - POST.last) / 1000) : 0; POST.last = ms; satFrame(dt); POST.raf = requestAnimationFrame(step); };
      POST.raf = requestAnimationFrame(step);
    }
  }
  function satFrame(dt) {
    const cv = $('#satcv'); if (!cv) return; const c = cv.getContext('2d'); if (!c) return;
    const k = POST.dose, lo = k === 'low', W = 960, H = 540;
    if (!POST.paused) { if (POST.hold > 0) { POST.hold -= dt; if (POST.hold <= 0) { POST.t = 0; POST.dots = []; } } else { POST.t += dt; if (POST.t >= (lo ? 9 : SAT.T)) { POST.t = lo ? 9 : SAT.T; POST.hold = 1.6; } } }
    const C = satAt(k, POST.t), f = C / (SAT.Km + C), nB = Math.round(SAT.N * f), nF = Math.max(0, Math.round(C));
    const rnd = () => { POST.seed = (POST.seed * 16807) % 2147483647; return POST.seed / 2147483647; };
    const dots = POST.dots, X0 = 40, X1 = 520, Y0 = 92, Y1 = 300, TY = 322;
    const tx = (i) => 66 + i * 48.5;
    while (dots.filter(d => !d.dy).length < nF) dots.push({ x: X0 + rnd() * (X1 - X0), y: Y0 + rnd() * (Y1 - Y0), vx: (rnd() - 0.5) * 60, vy: (rnd() - 0.5) * 60, dy: 0 });
    let live = dots.filter(d => !d.dy);
    while (live.length > nF) { const d = live.pop(); d.dy = 0.001; d.ti = Math.floor(rnd() * SAT.N); d.sx = d.x; d.sy = d.y; }
    if (!POST.paused) dots.forEach(d => {
      if (d.dy) { d.dy += dt * 1.6; const u = Math.min(1, d.dy); if (u < 0.5) { const e = u * 2; d.x = d.sx + (tx(d.ti) - d.sx) * e; d.y = d.sy + (TY - 10 - d.sy) * e; } else { d.x = tx(d.ti); d.y = TY - 10 + (u - 0.5) * 2 * 90; } return; }
      d.vx += (rnd() - 0.5) * 220 * dt; d.vy += (rnd() - 0.5) * 220 * dt; const sp = Math.hypot(d.vx, d.vy); if (sp > 70) { d.vx *= 70 / sp; d.vy *= 70 / sp; }
      d.x += d.vx * dt; d.y += d.vy * dt; if (d.x < X0) { d.x = X0; d.vx = Math.abs(d.vx); } if (d.x > X1) { d.x = X1; d.vx = -Math.abs(d.vx); } if (d.y < Y0) { d.y = Y0; d.vy = Math.abs(d.vy); } if (d.y > Y1) { d.y = Y1; d.vy = -Math.abs(d.vy); }
    });
    POST.dots = dots.filter(d => !d.dy || d.dy < 1);
    c.clearRect(0, 0, W, H); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
    c.textBaseline = 'alphabetic';
    const lab = (t, x, y, sz, col, al, bg) => { c.font = '700 ' + sz + 'px system-ui, sans-serif'; c.textAlign = al || 'left'; if (bg) { const w = c.measureText(t).width; c.fillStyle = 'rgba(255,255,255,.88)'; c.fillRect(al === 'right' ? x - w - 3 : x - 3, y - sz, w + 6, sz + 5); } c.fillStyle = col || '#10292C'; c.fillText(t, x, y); };
    // blood and cell
    c.fillStyle = '#FBE4E0'; c.fillRect(20, 70, 520, 250); lab('Blood', 30, 90, 15, '#B3433A');
    c.fillStyle = '#E3F1F6'; c.fillRect(20, 346, 520, 150); lab('Inside the cell', 30, 370, 15, '#0E6B7F');
    c.fillStyle = '#9CC9D8'; c.fillRect(20, 322, 520, 24); c.strokeStyle = '#0E6B7F'; c.lineWidth = 2; c.strokeRect(20, 322, 520, 24);
    // targets
    for (let i = 0; i < SAT.N; i++) {
      const x = tx(i), full = i < nB;
      c.fillStyle = full ? '#3C6FD0' : '#FFFFFF'; c.strokeStyle = '#1D3F8F'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 17, TY - 22); c.lineTo(x - 17, TY - 6); c.quadraticCurveTo(x, TY + 8, x + 17, TY - 6); c.lineTo(x + 17, TY - 22); c.lineTo(x + 9, TY - 22); c.lineTo(x + 9, TY - 8); c.quadraticCurveTo(x, TY + 0, x - 9, TY - 8); c.lineTo(x - 9, TY - 22); c.closePath(); c.fill(); c.stroke();
      if (full) { c.fillStyle = '#E26A4A'; c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.arc(x, TY - 14, 9, 0, Math.PI * 2); c.fill(); c.stroke(); }
    }
    // drug dots
    POST.dots.forEach(d => { c.globalAlpha = d.dy ? Math.max(0, 1 - Math.max(0, d.dy - 0.5) * 2) : 1; c.fillStyle = '#E26A4A'; c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.arc(d.x, d.y, 8, 0, Math.PI * 2); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(d.x - 2.5, d.y - 2.5, 2.6, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; });
    // scene captions
    lab('Drug molecule', 56, 530, 14, '#E26A4A'); c.fillStyle = '#E26A4A'; c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.arc(40, 525, 8, 0, Math.PI * 2); c.fill(); c.stroke();
    lab('Bound drug is taken into the cell and destroyed', 530, 530, 14, '#0E6B7F', 'right');
    lab(lo ? 'LOW concentration' : 'HIGH concentration', 280, 50, 24, lo ? '#2B8F5A' : '#E26A4A', 'center');
    lab('Targets full: ' + nB + ' of ' + SAT.N + '   (' + Math.round(f * 100) + '% of the maximum effect)', 280, 66, 14, '#10292C', 'center');
    // plot 1: plasma concentration over time (log scale)
    const px = 610, py = 70, pw = 320, ph = 170, ly = (v) => py + ph - (Math.log10(Math.max(0.2, v)) + 0.7) / 2.6 * ph, lx = (t) => px + t / SAT.T * pw;
    lab('Drug in the blood over time', px, py - 20, 15); lab('(log scale)', px + pw, py - 20, 12, '#5B6B70', 'right');
    c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + ph); c.lineTo(px + pw, py + ph); c.stroke();
    c.strokeStyle = '#E3EAED'; c.lineWidth = 1; [0.3, 1, 3, 10, 30].forEach(v => { c.beginPath(); c.moveTo(px, ly(v)); c.lineTo(px + pw, ly(v)); c.stroke(); });
    ['low', 'high'].forEach(kk => { const a = SATC[kk], on = kk === k; c.strokeStyle = kk === 'low' ? '#2B8F5A' : '#E26A4A'; c.globalAlpha = on ? 1 : 0.28; c.lineWidth = on ? 4 : 3; c.beginPath(); for (let i = 0; i < a.length; i += 2) { const t = i * 0.05; if (on && t > POST.t) break; if (i === 0) c.moveTo(lx(t), ly(a[i])); else c.lineTo(lx(t), ly(a[i])); } c.stroke(); c.globalAlpha = 1; });
    c.fillStyle = lo ? '#2B8F5A' : '#E26A4A'; c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.arc(lx(POST.t), ly(C), 7, 0, Math.PI * 2); c.fill(); c.stroke();
    lab('Time', px + pw, py + ph + 18, 13, '#5B6B70', 'right');
    lab('Low: straight, steep fall', px + 8, py + ph - 8, 13, '#2B8F5A', 'left', 1); lab('High: slow at first, then it bends and drops', px + pw - 4, py + 40, 13, '#E26A4A', 'right', 1);
    // plot 2: effect vs concentration
    const qx = 610, qy = 310, qw = 320, qh = 160, CM = 70, ex = (v) => qx + v / CM * qw, ey = (v) => qy + qh - v * qh;
    lab('Effect vs drug concentration', qx, qy - 20, 15);
    c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx, qy + qh); c.lineTo(qx + qw, qy + qh); c.stroke();
    c.setLineDash([6, 6]); c.strokeStyle = '#9AA7AC'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex(0), ey(0)); c.lineTo(ex(SAT.Km), ey(1)); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#3C6FD0'; c.lineWidth = 4; c.beginPath(); for (let v = 0; v <= CM; v += 1) { const e = v / (SAT.Km + v); if (v === 0) c.moveTo(ex(v), ey(e)); else c.lineTo(ex(v), ey(e)); } c.stroke();
    c.strokeStyle = '#E26A4A'; c.setLineDash([4, 5]); c.lineWidth = 2; c.beginPath(); c.moveTo(qx, ey(1)); c.lineTo(qx + qw, ey(1)); c.stroke(); c.setLineDash([]);
    lab('maximum effect', qx + qw - 4, ey(1) - 6, 12, '#E26A4A', 'right'); lab('Concentration', qx + qw, qy + qh + 18, 13, '#5B6B70', 'right'); lab('Effect', qx - 6, qy + 4, 13, '#5B6B70', 'right');
    lab('Low: effect climbs with dose', ex(0) + 8, qy + qh - 10, 13, '#2B8F5A', 'left', 1); lab('High: flat, no extra effect', qx + qw - 4, ey(1) + 34, 13, '#E26A4A', 'right', 1);
    c.fillStyle = lo ? '#2B8F5A' : '#E26A4A'; c.strokeStyle = '#10292C'; c.lineWidth = 2; c.beginPath(); c.arc(ex(Math.min(CM, C)), ey(f), 8, 0, Math.PI * 2); c.fill(); c.stroke();
    const ro = $('#satro'); if (ro) { const t = (lo ? 'Low' : 'High') + ' concentration: ' + nB + ' of ' + SAT.N + ' targets full, ' + Math.round(f * 100) + '% of maximum effect'; if (ro.textContent !== t) ro.textContent = t; }
  }
  function postOpen(id) { EQ.open = false; eqRender(); POST.open = id; POST.paused = false; postRender(); }
  function postAct(a, v) {
    if (a === 'post-close') POST.open = null;
    else if (a === 'post-dose') { POST.dose = v === 'high' ? 'high' : 'low'; }
    else if (a === 'post-replay') { POST.t = 0; POST.hold = 0; POST.dots = []; return; }
    else if (a === 'post-pause') POST.paused = !POST.paused;
    postRender();
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && POST.open) { POST.open = null; postRender(); return; } if (e.key === 'Escape' && EQ.open) { EQ.open = false; eqRender(); const bt = document.querySelector('.eqbtn'); if (bt) bt.setAttribute('aria-pressed', 'false'); } });
  const PH_SHEET = '<details class="phsheet"><summary>Formula sheet (PHAR 331)</summary><ul class="note"><li>Strong acid: pH = -log C. Strong base: pOH = -log C, pH = 14 - pOH.</li><li>Weak acid: pH = 1/2 pKa - 1/2 log C. Salt of a weak base: same, with the pKa of the conjugate acid.</li><li>Salt of a weak acid: pH = 7 + 1/2 pKa + 1/2 log C.</li><li>Henderson-Hasselbalch: pH = pKa + log [A-]/[HA].</li><li>Acid: % ionized = 100 / (1 + 10^(pKa - pH)). Base: % ionized = 100 / (1 + 10^(pH - pKa)).</li><li>Osmolarity (mOsm/L) = (g/L / MW) x particles x 1000. Isotonic = about 285 to 310 mOsm/L.</li><li>mEq = mg x valence / MW. NaCl needed = 0.9 g per 100 mL minus (E x grams of drug).</li></ul></details>';
  function labToolsHTML() {
    if (!cur || !cur.lab) return '';
    const btn = (v, t) => `<button type="button" class="lbtn" data-act="lab-ins" data-v="${esc(v)}">${t}</button>`;
    const kc = (k, t) => `<button type="button" class="chip" data-act="labk" data-v="${k}" aria-pressed="${labKindOn(k)}">${t}</button>`;
    return `<div class="labpick"><b>Math to practice</b><div class="chips">${kc('comp', 'Compounding')}${kc('pk', 'Kinetics')}${kc('exam', 'PK exam problems')}${kc('ph331', 'Pharmaceutics math')}</div></div>` + (cur.lab === 'ph331' ? PH_SHEET : '<div class="eqrow"><button type="button" class="lbtn eqbtn" data-act="eq-toggle" aria-pressed="${EQ.open}">&#128196; Equation sheet <small>(Exams 1 to 3)</small></button></div>') + `<details class="labtools" ${LABCALC.open || cur.q.xp ? 'open' : ''}><summary>${cur.q.xp ? 'Scratchpad' : 'Bench calculator &amp; scratchpad'} <small>no timer, take your time</small></summary>
      <div class="labcalc"><div class="lrow" ${cur.q.xp ? 'hidden' : ''}><input id="labexpr" class="field" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. 100*e^(-0.1*8)" aria-label="Calculator expression" value="${esc(LABCALC.expr)}"><output id="labout" class="lout" aria-live="polite">${esc(labResult())}</output></div>
        <div class="lkeys" ${cur.q.xp ? 'hidden' : ''}>${btn('ln(', 'ln')}${btn('log(', 'log')}${btn('exp(', 'e^x')}${btn('sqrt(', '√')}${btn('^', 'x^y')}${btn('(', '(')}${btn(')', ')')}${btn('/', '÷')}${btn('*', '×')}${btn('ans', 'ans')}${btn('0.693', '0.693')}<button type="button" class="lbtn" data-act="lab-ans">= store</button><button type="button" class="lbtn" data-act="lab-clr">clear</button></div>
        <textarea id="labnotes" class="field" rows="3" placeholder="Scratchpad: write your set-up here (not graded)." aria-label="Scratchpad">${esc(LABCALC.notes)}</textarea></div></details>`;
  }
  function labTick() { const o = $('#labout'); if (o) o.textContent = labResult(); }
  function syncLab() {
    const on = !!S.lab, l = $('#lablab'), b = $('#labbtn');
    if (l) l.textContent = on ? 'Back to the pharmacy' : 'Switch to compounding';
    if (b) b.setAttribute('aria-pressed', String(on));
    document.body.classList.toggle('lab', on);
  }
  function toggleLab() {
    clearTasks();
    S.lab = !S.lab; save();
    if (!S.lab) { EQ.open = false; eqRender(); POST.open = null; postRender(); }
    if (World.ok && World.setLab) World.setLab(S.lab);
    syncLab(); SFX.play('bell');
    toast(S.lab ? 'Welcome to the compounding pharmacy. No timer. Tap the equipment to play with it.' : 'Back at your pharmacy.');
    document.body.classList.remove('drawer');
    newCard();
  }
  document.addEventListener('input', (e) => {
    const t = e.target; if (!t || !t.id) return;
    if (t.id === 'labexpr') { LABCALC.expr = t.value; labTick(); }
    else if (t.id === 'labnotes') LABCALC.notes = t.value;
    else if (t.classList && t.classList.contains('xpnum') && cur && cur.xs) cur.xs.draft[+t.dataset.k] = t.value;
  });
  document.addEventListener('keydown', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('xpnum') && e.key === 'Enter') { e.preventDefault(); xpGo(); return; }
    if (e.target && e.target.id === 'labexpr' && e.key === 'Enter') { e.preventDefault(); labTick(); if (LABCALC.val != null) LABCALC.ans = LABCALC.val; }
  });
  document.addEventListener('toggle', (e) => { if (e.target && e.target.classList && e.target.classList.contains('labtools')) LABCALC.open = e.target.open; }, true);

  /* ---------------- secret capsules ---------------- */
  const CAPS = [
    { n: 'Ruby capsule', e: '🔴', p: 'Grapefruit juice blocks CYP3A4 in the gut wall, so drugs like simvastatin and felodipine reach higher levels.' },
    { n: 'Sapphire capsule', e: '🔵', p: 'Steady state takes about 4 to 5 half-lives, no matter how big the dose is.' },
    { n: 'Emerald capsule', e: '🟢', p: 'Do not crush extended-release or enteric-coated tablets. It dumps the whole dose at once or destroys the coating.' },
    { n: 'Amber capsule', e: '🟠', p: 'Vitamin K reverses warfarin slowly. 4-factor PCC reverses it fast when bleeding is serious.' },
    { n: 'Violet capsule', e: '🟣', p: 'Narrow therapeutic index drugs need level monitoring: digoxin, lithium, phenytoin, warfarin, vancomycin.' }
  ];
  const CAPC = ['#E04F3A', '#3E72D9', '#2FAE66', '#F2A516', '#8A63C9'];
  const capSvg = (i, s) => '<svg viewBox="0 0 40 40" width="' + (s || 26) + '" height="' + (s || 26) + '" aria-hidden="true"><g transform="rotate(-40 20 20)"><rect x="4" y="12" width="32" height="16" rx="8" fill="#fff" stroke="#1d2b2e" stroke-width="2.2"/><path d="M20 12H12a8 8 0 0 0 0 16h8z" fill="' + CAPC[i % 5] + '" stroke="#1d2b2e" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 16.5h6" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g></svg>';
  const capsLeft = () => CAPS.map((c, i) => i).filter(i => !(S.caps || []).includes(i));
  const capsuleOk = () => !focusOn() && !labOn() && capsLeft().length > 0 && !learning() && view === 'q';
  function onCapsule(src) {
    const left = capsLeft(); if (!left.length) return;
    const id = pick(left); S.caps = (S.caps || []).concat([id]);
    const n = S.caps.length, bonus = 40 * n * Math.max(1, 1 + S.up.shelf * 0.25), c = CAPS[id];
    S.cash += bonus; S.earned += bonus;
    let sub = c.p + ' (+' + money(bonus) + ')';
    if (n === CAPS.length) { pwAdd('hint', 3); S.cash += 500; S.earned += 500; sub += ' All five found: +' + money(500) + ' and 3 hint pills!'; }
    save(); SFX.play('unlock');
    showUnlock({ emoji: capSvg(id, 54), title: 'Secret capsule ' + n + ' of ' + CAPS.length + ' (' + (src === 'plant' ? 'from the plant' : 'from the sky') + ')', sub });
    renderStats(); if (view === 'awards') renderPanel();
  }
  /* ---------------- lost pills: vial, tablet buff, capsule cosmetics ---------------- */
  /* gear helpers (the item table is GEAR in gear.js) */
  const COSM_SLOTS = ['face', 'eyes', 'hat', 'neck', 'coat', 'hands', 'extra', 'cyber'];
  const gearById = id => GEAR_BY[id] || null;
  const gearHave = id => { const g = gearById(id); if (!g) return false;
    if (g.src === 'start') return true; if (g.src === 'rank') return (S.acc || 0) >= g.rank; if (g.src === 'shop') return ((S.store || {}).own || []).indexOf(id) >= 0;
    if (g.slot === 'pet') return ((S.awards || {}).pets || []).indexOf(g.kind) >= 0; return (S.cosm || []).indexOf(id) >= 0; };
  const gearOn = id => { const g = gearById(id); if (!g || !gearHave(id)) return false; if (g.slot === 'pet') return true; if (g.slot === 'hair') return S.me.hair === g.hv; return ((S.cosmOn || {})[g.slot]) === id; };
  const gearSrcText = g => g.src === 'start' ? 'Everyone starts with it' : g.src === 'shop' ? 'Shop, ' + money(shopPx(g.price)) : g.src === 'rank' ? 'Rank: ' + RANKS[g.rank][1] : g.src === 'award' ? 'Mastery award (see Awards)' : RAR[g.r].n + ' capsule';
  const buffText2 = b => { b = b || {}; const o = []; if (b.pay) o.push('+' + Math.round(b.pay * 100) + '% pay'); if (b.tech) o.push('+' + Math.round(b.tech * 100) + '% tech tips'); if (b.time) o.push('+' + b.time + ' s on the timer'); if (b.rep) o.push('+' + b.rep + ' reputation per fill'); if (b.pills) o.push('+' + Math.round(b.pills * 100) + '% lost pills'); if (b.streak) o.push('+' + b.streak + ' streak cap'); return o.join(', '); };
  /* total bonus from everything equipped plus every pet you own */
  function gearBuff() {
    const t = { pay: 0, tech: 0, time: 0, rep: 0, pills: 0, streak: 0 };
    GEAR.forEach(g => { if (gearOn(g.id)) Object.keys(g.buff || {}).forEach(k => { t[k] += g.buff[k]; }); });
    const qb = S.qbuff || {}; Object.keys(qb).forEach(k => { if (k in t) t[k] += qb[k]; });
    return t;
  }
  /* what the 3D pharmacist wears: rank gear travels as accOn (world.js draws it by rank number), the rest as cosm by slot */
  function cosmSpec() { const on = S.cosmOn || {}, o = {}; COSM_SLOTS.forEach(k => { o[k] = ''; }); Object.keys(on).forEach(k => { const id = on[k], g = id && gearHave(id) ? gearById(id) : null; if (g && g.slot === k && g.src !== 'rank' && g.slot !== 'pet' && g.slot !== 'hair') o[g.slot] = id; }); return o; }
  function accOnList() { const out = []; GEAR.forEach(g => { if (g.src === 'rank' && gearOn(g.id)) out.push(g.rank); }); return out; }
  /* older saves: rank gear used to be always on (minus S.accOff); put each unlocked piece into its slot once */
  function gearMigrate() {
    if (S.gearV >= 1) return; S.gearV = 1; S.cosmOn = S.cosmOn || {}; const off = S.accOff || [];
    GEAR.forEach(g => { if (g.src === 'rank' && (S.acc || 0) >= g.rank && off.indexOf(g.rank) < 0 && !S.cosmOn[g.slot]) S.cosmOn[g.slot] = g.id; });
    if (S.cosmOn.extra === 'bowtie') { if (!S.cosmOn.neck) S.cosmOn.neck = 'bowtie'; delete S.cosmOn.extra; } // bow tie moved to the neck slot
    delete S.accOff;
  }
  /* capsule rarity: rolled when the pill is picked up, so the vial can show it */
  function rollRarity(boost) { let r = Math.random() * 100; const keys = ['legendary', 'epic', 'rare', 'common']; for (const k of keys) { const w = RAR[k].w * (k === 'common' ? 1 : 1 + (boost || 0)); if (r < w) return k; r -= w; } return 'common'; }
  const capsulePool = (r) => GEAR.filter(g => g.src === 'capsule' && g.r === r && !gearHave(g.id));
  function capsulePick(r) { const order = { common: ['common', 'rare', 'epic', 'legendary'], rare: ['rare', 'common', 'epic', 'legendary'], epic: ['epic', 'rare', 'legendary', 'common'], legendary: ['legendary', 'epic', 'rare', 'common'] }[r] || ['common']; for (const k of order) { const pool = capsulePool(k); if (pool.length) return pick(pool); } return null; }
  function gearGrant(g, equip) {
    if (g.slot === 'pet') { S.awards.pets = S.awards.pets || []; if (S.awards.pets.indexOf(g.kind) < 0) S.awards.pets.push(g.kind); try { World.setAwards(worldAwards()); World.unlockPet(g.kind); } catch (e) { /* ignore */ } return; }
    S.cosm = S.cosm || []; if (S.cosm.indexOf(g.id) < 0) S.cosm.push(g.id);
    if (equip) { S.cosmOn = S.cosmOn || {}; if (g.slot === 'hair') S.me.hair = g.hv; else S.cosmOn[g.slot] = g.id; }
  }
  const PNAME = { '#F4F4F0': 'white', '#F2A516': 'orange', '#E04F3A': 'red', '#4C7BD9': 'blue', '#2FAE66': 'green', '#F29BC1': 'pink', '#8A63C9': 'purple', '#7FD6E8': 'sky blue', '#F6E27A': 'yellow' };
  const PSHAPE = { disc: 'round tablet', oval: 'oval tablet', caplet: 'caplet tablet', sq: 'square tablet', two: 'two-tone capsule', band: 'banded capsule', gel: 'softgel capsule' };
  function pillName(p) { const c = PNAME[p.c] || 'colorful'; return (p.k === 'c' && p.s !== 'gel' && p.c2 && p.c2 !== p.c ? c + ' and ' + (PNAME[p.c2] || 'white') + ' ' : c + ' ') + (PSHAPE[p.s] || (p.k === 't' ? 'tablet' : 'capsule')); }
  function pillSvg(p, s) {
    const ink = '#1d2b2e', st = 'stroke="' + ink + '" stroke-width="2"', c = p.c, c2 = p.c2 || p.c; let b;
    if (p.k === 't') {
      if (p.s === 'disc') b = '<circle cx="20" cy="20" r="13" fill="' + c + '" ' + st + '/><path d="M9 20h22" stroke="' + ink + '" stroke-width="1.6" opacity=".45"/>';
      else if (p.s === 'oval') b = '<ellipse cx="20" cy="20" rx="16" ry="10" fill="' + c + '" ' + st + ' transform="rotate(-30 20 20)"/>';
      else if (p.s === 'caplet') b = '<g transform="rotate(-30 20 20)"><rect x="4" y="13" width="32" height="14" rx="7" fill="' + c + '" ' + st + '/><path d="M20 13v14" stroke="' + ink + '" stroke-width="1.6" opacity=".45"/></g>';
      else b = '<rect x="8" y="8" width="24" height="24" rx="5" fill="' + c + '" ' + st + ' transform="rotate(-15 20 20)"/>';
    } else if (p.s === 'gel') b = '<ellipse cx="20" cy="20" rx="16" ry="10" fill="' + c + '" ' + st + ' transform="rotate(-35 20 20)"/><ellipse cx="14" cy="15" rx="4" ry="2" fill="#fff" opacity=".7" transform="rotate(-35 14 15)"/>';
    else b = '<g transform="rotate(-40 20 20)"><rect x="4" y="12" width="32" height="16" rx="8" fill="' + c2 + '"/><path d="M20 12H12a8 8 0 0 0 0 16h8z" fill="' + c + '"/>' + (p.s === 'band' ? '<rect x="16" y="12" width="8" height="16" fill="#F4F4F0"/>' : '') + '<rect x="4" y="12" width="32" height="16" rx="8" fill="none" ' + st + '/></g>';
    return '<svg viewBox="0 0 40 40" width="' + (s || 34) + '" height="' + (s || 34) + '" aria-hidden="true">' + b + '</svg>';
  }
  const vialBtnSvg = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8M9 3v3M15 3v3M7 6h10v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M7 11h10"/></svg>';
  function vialSync() {
    const b = $('#vialbtn'); if (!b) return; const n = (S.vial || []).length, c = b.querySelector('.vcount');
    if (c) { c.textContent = n; c.hidden = !n; }
    b.setAttribute('aria-label', 'Lost pills vial, ' + n + (n === 1 ? ' pill' : ' pills'));
  }
  const pillOk = () => !focusOn() && !labOn() && !learning() && view === 'q' && !document.querySelector('.vdlg');
  function onPill(sp) {
    S.vial = S.vial || []; const ent = { k: sp.k, c: sp.c, c2: sp.c2 || '', s: sp.s }; if (sp.k === 'c') ent.r = sp.r || rollRarity(); S.vial.push(ent); if (S.vial.length > 24) S.vial.shift();
    S.pillN = (S.pillN || 0) + 1; save(); vialSync(); SFX.play('ok');
    toast('Added to the lost pills vial: ' + pillName(sp) + (sp.k === 'c' && ent.r !== 'common' ? ' (it shimmers, a ' + RAR[ent.r].n.toLowerCase() + ' capsule).' : '.'));
  }
  /* tablet buff */
  const BUFF_MS = 90000; let buffUntil = 0, buffSlips = 0, buffTimer = null, buffEl = null;
  const buffOn = () => Date.now() < buffUntil;
  const buffPay = () => (buffOn() ? 2 : 1) * blessMult() * (1 + (uniBuff().pay || 0) + gearBuff().pay);
  function buffKeep() { if (buffOn() && buffSlips > 0) { buffSlips--; return true; } return false; }
  function buffTick() {
    const left = buffUntil - Date.now();
    if (left <= 0) { endBuff(); return; }
    if (buffEl) buffEl.textContent = '⚡ Tablet buff ' + Math.ceil(left / 1000) + 's · money ×2 · streak bonus ×3' + (buffSlips ? ' · ' + buffSlips + ' free slip' + (buffSlips > 1 ? 's' : '') : '');
  }
  function endBuff() {
    clearInterval(buffTimer); buffTimer = null; buffUntil = 0; buffSlips = 0;
    document.body.classList.remove('trip'); try { World.setBuff(false); } catch (e) { /* ignore */ }
    if (buffEl) { buffEl.remove(); buffEl = null; }
    toast('The tablet wears off. Back to normal.');
  }
  function tabletTake() {
    buffUntil = Date.now() + BUFF_MS; buffSlips = 2;
    { const n = Date.now(); S.tabLog = (S.tabLog || []).filter(t => n - t < 600000); S.tabLog.push(n); if (S.tabLog.length >= 3) achGrant('tablets'); }
    if (!document.querySelector('.tripfx')) { const f = document.createElement('div'); f.className = 'tripfx'; f.setAttribute('aria-hidden', 'true'); document.body.appendChild(f); }
    document.body.classList.add('trip');
    if (!buffEl) { buffEl = document.createElement('div'); buffEl.className = 'buffpill'; buffEl.setAttribute('role', 'status'); document.body.appendChild(buffEl); }
    try { World.setBuff(true); } catch (e) { /* ignore */ }
    SFX.play('streak'); toast('⚡ You feel energized and sharp! Your pharmacist is buzzing.');
    clearInterval(buffTimer); buffTimer = setInterval(buffTick, 250); buffTick();
  }
  /* the vial window */
  let vdlg = null, vOpenAt = 0, vSel = -1, vBack = null;
  function vdlgClose() {
    if (!vdlg) return; vdlg.remove(); vdlg = null; document.removeEventListener('keydown', vdlgKey, true);
    if (cur && !cur.done && !cur.empty && vOpenAt) cur.t0 += Date.now() - vOpenAt; vOpenAt = 0;
    if (vBack && vBack.focus) try { vBack.focus(); } catch (e) { /* ignore */ }
  }
  function vdlgKey(e) { if (e.key === 'Escape' && vdlg) { e.stopPropagation(); vdlgClose(); } }
  function openVial() {
    if (vdlg) return; vBack = document.activeElement; vOpenAt = Date.now(); vSel = -1;
    vdlg = document.createElement('div'); vdlg.className = 'tour vdlg'; document.body.appendChild(vdlg);
    document.addEventListener('keydown', vdlgKey, true);
    vdlg.addEventListener('click', ev => {
      const t = ev.target.closest('button'); if (!t) { if (ev.target === vdlg) vdlgClose(); return; }
      if (t.dataset.close !== undefined) { vdlgClose(); return; }
      if (t.dataset.i !== undefined) { vSel = +t.dataset.i; vdraw(); const nb = vdlg && vdlg.querySelector('[data-take]'); if (nb) nb.focus(); return; }
      if (t.dataset.take !== undefined) {
        const p = (S.vial || [])[vSel]; if (!p) return; S.vial.splice(vSel, 1); save(); vialSync(); vdlgClose();
        if (p.k === 't') tabletTake(p); else capsuleOpen(p); return;
      }
    });
    vdraw(); const f = vdlg.querySelector('button'); if (f) f.focus();
  }
  function vdraw() {
    if (!vdlg) return; const v = S.vial || [], sel = v[vSel];
    vdlg.innerHTML = '<div class="tourcard vcard" role="dialog" aria-modal="true" aria-labelledby="vtitle"><h3 id="vtitle">Lost pills vial</h3>' +
      (v.length ? '<p>Pills that popped out of bottles around the pharmacy. Pick one to take.</p><div class="vgrid">' + v.map((p, i) => '<button type="button" class="vpill' + (p.k === 'c' && p.r && p.r !== 'common' ? ' rar-' + p.r : '') + '" data-i="' + i + '" aria-pressed="' + (i === vSel) + '" aria-label="' + esc(pillName(p)) + (p.r && p.r !== 'common' ? ', ' + RAR[p.r].n.toLowerCase() : '') + '">' + pillSvg(p, 40) + '</button>').join('') + '</div>' : '<p>Empty. Watch the shelves and other spots around the pharmacy for pills that pop out, then tap them to collect.</p>') +
      (sel ? '<p class="vdesc"><b>' + esc(pillName(sel)) + '.</b> ' + (sel.k === 't' ? 'Tablets are rare and strong. For 90 seconds the screen warps and your pharmacist feels sharp: money ×2, streak bonus ×3, and two free slips that keep your streak.' : (sel.r && sel.r !== 'common' ? 'This one shimmers: a <b>' + RAR[sel.r].n.toLowerCase() + '</b> capsule. ' : '') + 'Capsules pop open to reveal gear for your pharmacist (hats, glasses, coats, things to hold) or, if you are lucky, a new pet. Rarer capsules hold rarer gear with bigger bonuses.') + '</p>' : '') +
      '<div class="tourbtns">' + (sel ? '<button type="button" class="btn go" data-take>Take it</button>' : '') + '<button type="button" class="btn" data-close>Close</button></div></div>';
  }
  /* capsule reveal */
  function capsuleOpen(p) {
    const tier = p.r || rollRarity(), res = capsulePick(tier), rr = res ? res.r : tier;
    vOpenAt = Date.now(); vBack = document.activeElement;
    const el = document.createElement('div'); el.className = 'tour vdlg capdlg rar-' + rr; document.body.appendChild(el); vdlg = el;
    document.addEventListener('keydown', vdlgKey, true);
    const c1 = p.c, c2 = p.c2 || p.c, st = 'stroke="#1d2b2e" stroke-width="2.4"';
    el.innerHTML = '<div class="tourcard vcard" role="dialog" aria-modal="true" aria-labelledby="ctitle"><div class="rarband">' + RAR[rr].n + ' capsule</div><h3 id="ctitle">The capsule is opening...</h3><div class="capstage"><svg viewBox="0 0 120 60" class="capbig" aria-hidden="true"><g class="chalf l"><path d="M60 14H30a16 16 0 0 0 0 32h30z" fill="' + c1 + '" ' + st + '/></g><g class="chalf r"><path d="M60 14h30a16 16 0 0 1 0 32H60z" fill="' + c2 + '" ' + st + '/></g></svg><div class="reel" id="creel" aria-hidden="true"></div></div><p class="rname" id="cname">&nbsp;</p><div id="cprev" class="capprevwrap"></div><div class="tourbtns"><button type="button" class="btn go" id="cdone" data-close disabled>Nice</button></div></div>';
    el.addEventListener('click', ev => { const t = ev.target.closest('button'); if (t && t.dataset.close !== undefined && !t.disabled) vdlgClose(); });
    const reel = el.querySelector('#creel'), nm = el.querySelector('#cname'), title = el.querySelector('#ctitle'), done = el.querySelector('#cdone');
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spin = GEAR.filter(g => g.src === 'capsule'), icons = {};
    spin.forEach(g => { icons[g.id] = g.slot !== 'pet' && World.ok && World.cosmIcon ? World.cosmIcon(g.slot, g.id) : null; });
    const showIt = (g) => { const u = icons[g.id]; reel.innerHTML = u ? '<img alt="" src="' + u + '">' : '<span class="capemo">' + g.e + '</span>'; reel.className = 'reel rar-' + g.r + (reel.classList.contains('land') ? ' land' : ''); };
    let ticks = reduce ? 4 : 22, i = 0, last = -1; const t0 = reduce ? 200 : 900;
    setTimeout(() => { el.querySelector('.capstage').classList.add('open'); SFX.play('unlock'); step(); }, t0);
    function step() {
      if (!vdlg || vdlg !== el) return;
      i++; let k; do { k = Math.floor(Math.random() * spin.length); } while (k === last && spin.length > 1); last = k;
      const fin = i >= ticks; const it = fin ? (res || spin[k]) : spin[k];
      showIt(it); reel.classList.toggle('land', fin);
      if (!fin) { setTimeout(step, 70 + Math.pow(i / ticks, 2.4) * 380); return; }
      let msg = '';
      if (res) {
        gearGrant(res, true);
        const bt = buffText2(res.buff), found = GEAR.filter(g => g.src === 'capsule' && gearHave(g.id)).length, all = GEAR.filter(g => g.src === 'capsule').length;
        msg = (res.slot === 'pet' ? res.name + ' joins the pharmacy! Find it on the floor. Drag it anywhere you like.' : 'New ' + SLOT_NAME[res.slot].toLowerCase() + ': ' + res.name + '. It is on your pharmacist now (change it any time in Character).') + (bt ? ' Bonus: ' + bt + '.' : '') + ' ' + found + '/' + all + ' capsule finds.';
        if (found === all) { S.cash += 1000; S.earned += 1000; pwAdd('hint', 3); msg += ' Every capsule item found: +' + money(1000) + ' and 3 hint pills!'; }
      } else { const b = Math.round({ common: 250, rare: 600, epic: 1500, legendary: 4000 }[tier] * franchiseMult()); S.cash += b; S.earned += b; msg = 'You already found everything a capsule can hold, so this one held ' + money(b) + ' instead.'; }
      save(); try { World.setPharmacist(meSpec()); } catch (e) { /* ignore */ }
      title.textContent = res ? (rr === 'legendary' ? 'Legendary! ' : rr === 'epic' ? 'Epic find: ' : rr === 'rare' ? 'Rare find: ' : 'Unlocked: ') + res.name : 'Cash capsule'; nm.textContent = msg; done.disabled = false; done.focus(); SFX.play(rr === 'legendary' || rr === 'epic' ? 'streak' : 'unlock'); renderStats();
      if (res && res.slot !== 'pet' && World.ok && World.pharmPortrait) { const u = World.pharmPortrait(meSpec()); if (u) el.querySelector('#cprev').innerHTML = '<img class="mepv-img capprev" alt="Your pharmacist wearing the new item" src="' + u + '">'; }
      if (view === 'create') renderPanel();
    }
  }
  /* ---------------- seasonal events ---------------- */
  const HOLS = {
    halloween: { name: 'Halloween', emoji: '\uD83C\uDF83', start: [10, 24], end: [10, 31], deco: ['Pumpkins on the counter', 'Jack-o-lantern', 'Witch cauldron', 'Friendly ghost', 'Bat swarm', 'Spider web', 'Witch hat', 'Candy bowl'], intro: 'Halloween week! The pharmacy glows orange. Answer questions to unlock decorations, and watch for costumed patients.' },
    christmas: { name: 'Christmas', emoji: '\uD83C\uDF84', start: [12, 18], end: [12, 25], deco: ['Christmas tree', 'Gifts under the tree', 'Counter gift', 'Present pile', 'Wreath', 'Candy canes', 'Snowman', 'Giant gift stack'], intro: 'Christmas week! Snow is falling. Answer questions to put more gifts under the tree.' }
  };
  Object.assign(HOLS, {
    valentines: { name: "Valentine's", emoji: '\uD83D\uDC9D', start: [2, 8], end: [2, 14], deco: ['Roses on the counter', 'Heart balloons', 'Teddy bear', 'Box of chocolates', 'Love letters', 'Heart gift boxes', 'Rose planter', 'Balloons on the back wall'], intro: "Valentine's week! Hearts are in the air. Answer questions to put more decorations up." }
  });
  const DECO_EVERY = 4;
  let devHol = null; // dev: cycle the holiday without changing the date (the test page cannot take ?holiday=)
  function devHolNext() { const ks = [null].concat(Object.keys(HOLS)); devHol = ks[(ks.indexOf(devHol) + 1) % ks.length]; holSync(); return devHol; } // shows all 8 decorations without touching the save
  function holNow() {
    let q = devHol; try { q = q || new URLSearchParams(location.search).get('holiday'); } catch (e) { /* no params */ }
    if (q) return HOLS[q] ? q : null;
    const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    for (const k in HOLS) { const h = HOLS[k]; if (m === h.start[0] && day >= h.start[1] && day <= h.end[1]) return k; }
    return null;
  }
  const holProg = (k) => { S.hol = S.hol && typeof S.hol === 'object' ? S.hol : {}; return S.hol[k] || 0; };
  const holCount = () => { const k = holNow(); return k ? (k === devHol ? 8 : Math.min(8, 1 + Math.floor(holProg(k) / DECO_EVERY))) : 0; };
  let holCur = undefined;
  function holSync() {
    const k = holNow(); if (k === holCur || !World.ok || !World.setHoliday) return;
    holCur = k; World.setHoliday(k, holCount());
    if (k && k !== devHol && !S['holSeen' + k + new Date().getFullYear()]) { S['holSeen' + k + new Date().getFullYear()] = 1; save(); setTimeout(() => toast(HOLS[k].emoji + ' ' + HOLS[k].intro), 1500); }
  }
  function holCorrect() {
    const k = holNow(); if (!k || !HOLS[k]) return;
    const before = holCount(); S.hol[k] = holProg(k) + 1; const after = holCount();
    if (after > before && World.ok && World.setHoliday) {
      World.setHoliday(k, after);
      showUnlock({ emoji: HOLS[k].emoji, title: HOLS[k].deco[after - 1], sub: HOLS[k].name + ' decoration ' + after + ' of 8 unlocked', target: null });
    }
  }
  function seasonHTML() {
    return '<div class="grp"><b>Seasonal events</b>' + Object.keys(HOLS).map(k => { const h = HOLS[k], n = Math.min(8, 1 + Math.floor(holProg(k) / DECO_EVERY)), seen = holProg(k) > 0;
      return '<p class="note"><b>' + h.emoji + ' ' + h.name + '</b> (the week before ' + h.name + '): ' + (seen ? n + '/8 decorations unlocked.' : 'answer questions that week to unlock 8 decorations.') + (holNow() === k ? ' <b>Happening now.</b>' : '') + '</p>'; }).join('') + '</div>';
  }
  function capsHTML() {
    const have = S.caps || [];
    return '<div class="grp capsrow"><b>Secret capsules ' + have.length + '/' + CAPS.length + '</b><div class="capdots">' + CAPS.map((c, i) => '<span class="capdot ' + (have.includes(i) ? 'on' : '') + '" title="' + (have.includes(i) ? esc(c.n) : 'Not found yet') + '">' + (have.includes(i) ? capSvg(i, 24) : '?') + '</span>').join('') + '</div>' +
      (have.length ? '<ul class="note capnotes">' + have.map(i => '<li><b>' + esc(CAPS[i].n) + ':</b> ' + esc(CAPS[i].p) + '</li>').join('') + '</ul>' : '<p class="note">Watch the sky at cloud height, and the plant by the counseling room. One will show up now and then. Tap it!</p>') + '</div>';
  }

  /* ---------------- synapse lab ---------------- */
  const SYN_CATS = [['epi', 'Epilepsy targets'], ['ad', 'Antidepressants + NMDA'], ['cbd', 'CBD pathways']];
  const SYN_SITES = {
    kcnq: { n: 'KCNQ (Kv7) K⁺ channel', c: ['epi'], i: 'Neuronal K⁺ channel that carries the M-current. Opening it lets K⁺ leave, which hyperpolarizes the neuron and makes it harder to fire.' },
    nav: { n: 'Voltage-gated Na⁺ channel', c: ['epi'], i: 'Fires the action potential down the axon. Fast, repetitive firing is what many seizures need.' },
    cavt: { n: 'T-type Ca²⁺ channel', c: ['epi'], i: 'Low-threshold channel that drives the 3 Hz thalamic rhythm of absence seizures.' },
    vgcc: { n: 'Voltage-gated Ca²⁺ channel (P/Q, N)', c: ['epi', 'cbd'], i: 'Ca²⁺ entry here triggers vesicles to fuse and release transmitter.' },
    a2d: { n: 'α2δ subunit of the Ca²⁺ channel', c: ['epi'], i: 'Auxiliary subunit that helps channels reach the membrane. Gabapentinoids bind it and cut Ca²⁺-driven release.' },
    gat1: { n: 'GAT-1 (GABA transporter)', c: ['epi'], i: 'Takes GABA back up from the cleft, ending its signal.' },
    gabat: { n: 'GABA transaminase (GABA-T)', c: ['epi'], i: 'Enzyme that breaks GABA down inside the neuron and glia.' },
    sv2a: { n: 'SV2A (synaptic vesicle protein 2A)', c: ['epi'], i: 'Vesicle protein that helps vesicles get ready for release.' },
    gabaa: { n: 'GABA-A receptor (Cl⁻ channel)', c: ['epi', 'cbd'], i: 'Ligand-gated Cl⁻ channel. More Cl⁻ in makes the neuron less likely to fire.' },
    ampa: { n: 'AMPA receptor', c: ['epi'], i: 'Fast glutamate-gated Na⁺ channel that carries most excitatory current.' },
    sert: { n: 'SERT (serotonin transporter)', c: ['ad'], i: 'Pumps serotonin back into the presynaptic neuron.' },
    net: { n: 'NET (norepinephrine transporter)', c: ['ad'], i: 'Pumps norepinephrine back into the presynaptic neuron.' },
    dat: { n: 'DAT (dopamine transporter)', c: ['ad'], i: 'Pumps dopamine back into the presynaptic neuron.' },
    mao: { n: 'MAO (monoamine oxidase, on mitochondria)', c: ['ad'], i: 'Breaks down serotonin, norepinephrine and dopamine inside the terminal.' },
    a2auto: { n: 'α2 autoreceptor (presynaptic)', c: ['ad'], i: 'Feedback brake: norepinephrine here reduces further NE release.' },
    ht2a: { n: '5-HT2A receptor (postsynaptic)', c: ['ad'], i: 'Excitatory Gq receptor linked to anxiety, insomnia and sexual side effects.' },
    ht1a: { n: '5-HT1A receptor', c: ['ad', 'cbd'], i: 'Gi receptor. Activation calms firing and is linked to anxiolytic effects.' },
    nmda: { n: 'NMDA receptor (postsynaptic)', c: ['ad', 'epi'], i: 'Glutamate-gated Ca²⁺ channel, blocked by Mg²⁺ at rest. Ketamine plugs the pore.' },
    cb1: { n: 'CB1 receptor (presynaptic, Gi/o)', c: ['cbd'], i: 'Retrograde endocannabinoids (2-AG, anandamide) bind here and reduce transmitter release.' },
    faah: { n: 'FAAH (breaks down anandamide)', c: ['cbd'], i: 'Postsynaptic enzyme that clears anandamide.' },
    magl: { n: 'MAGL (breaks down 2-AG)', c: ['cbd'], i: 'Presynaptic enzyme that clears 2-AG.' },
    dagl: { n: 'DAGL (makes 2-AG)', c: ['cbd'], i: 'Postsynaptic enzyme that makes 2-AG on demand. It travels backward across the cleft to CB1.' },
    trpv1: { n: 'TRPV1 channel', c: ['cbd'], i: 'Ion channel for heat and capsaicin. Also modulated by cannabinoids.' },
    gpr55: { n: 'GPR55 receptor', c: ['cbd'], i: 'Orphan GPCR that can increase excitability. CBD is thought to block it.' },
    ent1: { n: 'ENT1 (adenosine transporter)', c: ['cbd'], i: 'Clears adenosine from the cleft. Less uptake means more adenosine, which is calming.' }
  };
  const SD = (cat, name, ctx, act, sites, note) => ({ cat, name, ctx, act, sites, note });
  const SM = (cat, name, ctx, rows, note) => { const acts = {}, lab = {}; rows.forEach(r => { acts[r[0]] = r[1]; lab[r[0]] = r[2]; }); return { cat, name, ctx, act: null, acts, lab, sites: Object.keys(acts), note, multi: true }; };
  const SYN_DRUGS = [
    SM('epi', 'Vigabatrin', 'set the arrow for its target', [['gabat', 'inh', 'GABA degradation (GABA-T)']], 'Irreversible GABA-T inhibitor, so less GABA is broken down and levels rise. Watch for visual field loss.'),
    SM('epi', 'Felbamate', 'set the arrow for each target', [['nav', 'inh', 'Na⁺ channels'], ['gabaa', 'act', 'GABA-A receptors'], ['nmda', 'inh', 'NMDA receptors']], 'Multiple targets: blocks Na⁺ channels, enhances GABA-A, and blocks NMDA receptors. Reserved for refractory cases because of aplastic anemia and liver failure risk.'),
    SM('epi', 'Valproate', 'set the arrow for each target', [['gabat', 'act', 'GABA turnover (GABA-T)'], ['nav', 'inh', 'Na⁺ channels'], ['nmda', 'inh', 'NMDA receptors']], 'Broad spectrum: blocks Na⁺ channels, raises GABA turnover and levels (it inhibits GABA-T), and dampens NMDA-mediated excitation. (It also blocks T-type Ca²⁺ channels, which helps in absence seizures.)'),
    SM('epi', 'Topiramate', 'set the arrow for each target', [['nav', 'inh', 'Na⁺ channels'], ['ampa', 'inh', 'AMPA / kainate receptors'], ['gabaa', 'act', 'GABA-A receptors']], 'Multiple targets: blocks Na⁺ channels, antagonizes AMPA receptors, and enhances GABA-A. It also weakly inhibits carbonic anhydrase.'),
    SD('epi', 'Phenytoin', '', 'inh', ['nav'], 'Blocks Na⁺ channels in the inactivated state, so fast repetitive firing stops.'),
    SD('epi', 'Carbamazepine', '', 'inh', ['nav'], 'Use-dependent Na⁺ channel block.'),
    SD('epi', 'Lamotrigine', '', 'inh', ['nav'], 'Na⁺ channel block, which also reduces glutamate release.'),
    SD('epi', 'Oxcarbazepine', 'prodrug of the active MHD metabolite', 'inh', ['nav'], 'Use-dependent Na⁺ channel block, a keto analog of carbamazepine.'),
    SD('epi', 'Eslicarbazepine', '', 'inh', ['nav'], 'Prodrug of the same active metabolite as oxcarbazepine. Blocks Na⁺ channels, favoring the inactivated state.'),
    SD('epi', 'Lacosamide', '', 'inh', ['nav'], 'Enhances slow inactivation of Na⁺ channels.'),
    SD('epi', 'Ethosuximide', 'absence seizures', 'inh', ['cavt'], 'Blocks T-type Ca²⁺ channels in thalamic neurons.'),
    SD('epi', 'Gabapentin', '', 'inh', ['a2d'], 'Binds the α2δ subunit and lowers Ca²⁺-dependent release. It does not act on GABA receptors.'),
    SD('epi', 'Pregabalin', '', 'inh', ['a2d'], 'Same target as gabapentin, with better absorption.'),
    SD('epi', 'Retigabine (ezogabine)', '', 'act', ['kcnq'], 'Opens KCNQ2-5 (Kv7) K⁺ channels, which stabilizes the resting membrane. Withdrawn for retinal and skin discoloration.'),
    SD('epi', 'Tiagabine', '', 'inh', ['gat1'], 'Blocks GABA reuptake through GAT-1, so more GABA stays in the cleft.'),
    SD('epi', 'Perampanel', '', 'inh', ['ampa'], 'Non-competitive AMPA receptor antagonist.'),
    SD('epi', 'Levetiracetam', '', 'inh', ['sv2a'], 'Binds SV2A and reduces neurotransmitter release.'),
    SD('epi', 'Benzodiazepines', 'e.g. diazepam, clonazepam, lorazepam', 'act', ['gabaa'], 'Positive allosteric modulators: they increase how often the GABA-A Cl⁻ channel opens (barbiturates lengthen the opening instead).'),
    SD('epi', 'Phenobarbital', '', 'act', ['gabaa'], 'Barbiturate: lengthens GABA-A channel opening time.'),
    SD('ad', 'Fluoxetine', 'SSRI', 'inh', ['sert'], 'Blocks serotonin reuptake. Long half-life, with an active metabolite.'),
    SD('ad', 'Sertraline', 'SSRI', 'inh', ['sert'], 'Blocks serotonin reuptake.'),
    SD('ad', 'Escitalopram', 'SSRI', 'inh', ['sert'], 'The S-enantiomer of citalopram, very selective for SERT.'),
    SD('ad', 'Venlafaxine', 'SNRI', 'inh', ['sert', 'net'], 'Blocks SERT at low doses and NET at higher doses.'),
    SD('ad', 'Duloxetine', 'SNRI', 'inh', ['sert', 'net'], 'Dual reuptake block. Also used for neuropathic pain.'),
    SD('ad', 'Atomoxetine', 'ADHD, non-stimulant', 'inh', ['net'], 'Selective norepinephrine reuptake inhibitor.'),
    SD('ad', 'Nortriptyline', 'TCA', 'inh', ['net', 'sert'], 'Secondary-amine TCA that favors NET.'),
    SD('ad', 'Amitriptyline', 'TCA', 'inh', ['sert', 'net'], 'Tertiary-amine TCA that blocks SERT and NET.'),
    SD('ad', 'Bupropion', 'NDRI', 'inh', ['dat', 'net'], 'Blocks dopamine and norepinephrine reuptake.'),
    SD('ad', 'Phenelzine', 'MAOI', 'inh', ['mao'], 'Irreversible MAO inhibitor. Needs a tyramine-restricted diet.'),
    SD('ad', 'Tranylcypromine', 'MAOI', 'inh', ['mao'], 'Irreversible MAO inhibitor. Hypertensive crisis risk with tyramine.'),
    SD('ad', 'Mirtazapine', '', 'inh', ['a2auto'], 'Blocks α2 autoreceptors, which releases the brake on NE and 5-HT release.'),
    SD('ad', 'Trazodone', '', 'inh', ['ht2a'], 'Blocks 5-HT2A. Often used at low doses for sleep.'),
    SD('ad', 'Buspirone', 'anxiety', 'act', ['ht1a'], 'Partial agonist at 5-HT1A.'),
    SD('ad', 'Ketamine', 'rapid-acting', 'inh', ['nmda'], 'Non-competitive NMDA pore blocker.'),
    SD('ad', 'Esketamine (Spravato)', 'nasal spray', 'inh', ['nmda'], 'The S-enantiomer of ketamine, an NMDA antagonist.'),
    SD('ad', 'Memantine', 'Alzheimer disease', 'inh', ['nmda'], 'Low-affinity uncompetitive NMDA channel blocker.'),
    SD('ad', 'Dextromethorphan', 'in Auvelity with bupropion', 'inh', ['nmda'], 'NMDA antagonist (also a sigma-1 agonist).'),
    SD('cbd', 'Dronabinol (THC)', '', 'act', ['cb1'], 'CB1 agonist.'),
    SD('cbd', 'Nabilone', '', 'act', ['cb1'], 'Synthetic THC analog, a CB1 agonist.'),
    SD('cbd', 'Rimonabant', 'withdrawn', 'inh', ['cb1'], 'CB1 inverse agonist, withdrawn for depression and suicidality.'),
    SD('cbd', 'Cannabidiol', 'negative allosteric modulator', 'inh', ['cb1'], 'CBD weakly modulates CB1 and lowers THC effects.'),
    SD('cbd', 'Cannabidiol', 'raises adenosine levels', 'inh', ['ent1'], 'Blocks ENT1, so adenosine builds up in the cleft.'),
    SD('cbd', 'Cannabidiol', 'raises anandamide', 'inh', ['faah'], 'Slows anandamide breakdown by FAAH (and its transport).'),
    SD('cbd', 'Cannabidiol', 'calming effect, serotonin pathway', 'act', ['ht1a'], 'Agonist activity at 5-HT1A is linked to anxiolytic effects.'),
    SD('cbd', 'Cannabidiol', 'heat and pain channel', 'act', ['trpv1'], 'CBD activates, then desensitizes, TRPV1.'),
    SD('cbd', 'Cannabidiol', 'orphan receptor linked to excitability', 'inh', ['gpr55'], 'CBD is a GPR55 antagonist.'),
    SD('cbd', 'Cannabidiol', 'also enhances inhibition (with clobazam)', 'act', ['gabaa'], 'Positive allosteric modulation of GABA-A.'),
    SD('cbd', 'Capsaicin', 'chili pepper', 'act', ['trpv1'], 'TRPV1 agonist, which gives heat and then desensitization.'),
    SD('cbd', 'URB597', 'experimental', 'inh', ['faah'], 'FAAH inhibitor that raises anandamide.'),
    SD('cbd', 'JZL184', 'experimental', 'inh', ['magl'], 'MAGL inhibitor that raises 2-AG.')
  ];
  const SYN = { cat: 'epi', labels: true, q: null, last: '', sel: null, gaba: null };
  function synSitesFor(cat) { return Object.keys(SYN_SITES).filter(id => SYN_SITES[id].c.indexOf(cat) >= 0); }
  function synNewQ() {
    const pool = SYN_DRUGS.filter(d => d.cat === SYN.cat && (d.name + d.ctx) !== SYN.last), d = pick(pool.length ? pool : SYN_DRUGS.filter(x => x.cat === SYN.cat));
    SYN.last = d.name + d.ctx;
    const others = shuffle(synSitesFor(SYN.cat).filter(id => d.sites.indexOf(id) < 0)).slice(0, 3);
    SYN.q = { d, act: null, site: null, done: false, picks: [], opts: d.multi ? shuffle(synSitesFor(SYN.cat)) : shuffle([d.sites[0]].concat(others)), stage: d.multi ? 'dir' : null, dirs: {} };
    if (World.ok && World.synHighlight) World.synHighlight(d.multi ? d.sites.slice() : null);
    if (World.ok && World.synDrug) World.synDrug({ name: d.name, act: d.act, acts: d.acts, sites: d.sites });
  }
  function synSet() {
    if (World.ok && World.synCat) { World.synCat(SYN.cat); World.synLabels(SYN.labels); if (World.synInfo) { const m = {}; Object.keys(SYN_SITES).forEach(k => { m[k] = { n: SYN_SITES[k].n, i: SYN_SITES[k].i }; }); World.synInfo(m); } }
  }
  function clearTasks() {
    if (fp && fp.on && !fp.done) { fp.done = true; fpExit(); }
    if (phone) { if (phone.ringing) { phone.ringing = false; if (World.ok) World.phoneRing(false); updatePhoneBtn(); } if (phone.open || phone.call) { phone.open = false; phone.call = null; scheduleNext(100, 80); } phone.pending = false; }
    if (rush.on) { rush.on = false; if (World.ok) World.setRush(false); rushBadge(); }
    visitSaved = null; if (World.ok && World.visitorLeave) World.visitorLeave();
  }
  function synEnter() {
    if (view === 'syn') return;
    clearTasks(); document.body.classList.remove('drawer');
    openView('syn');
    if (World.ok && !focusOn() && World.setSyn) World.setSyn(true);
    if (!SYN.q) synNewQ();
    synSet(); renderPanel(); SFX.play('bell');
  }
  function synExit() { gabaStop(); if (World.ok && World.synOn && World.synOn()) World.setSyn(false); }
  function onSynSite(id) {
    const q = SYN.q;
    if (q && !q.done && !q.d.multi && synSitesFor(SYN.cat).indexOf(id) >= 0) { if (!q.act) { SYN.sel = id; if (World.ok) World.synHighlight([id]); toast('Choose inhibitor or activator first, then tap the site.'); if (view === 'syn') renderPanel(); return; } return synAnswerSite(id); }
    SYN.sel = id; if (World.ok) World.synHighlight([id]); if (view === 'syn') renderPanel();
  }
  function synPick(id) {
    const q = SYN.q; if (!q || q.done) return; const i = q.picks.indexOf(id); if (i >= 0) q.picks.splice(i, 1); else q.picks.push(id);
    if (World.ok) World.synHighlight(q.picks.length ? q.picks.slice() : null); renderPanel();
  }
  function synFinish() {
    const q = SYN.q; q.done = true; q.stage = null;
    S.synN = (S.synN || 0) + 1;
    if (q.ok) { S.synOK = (S.synOK || 0) + 1; S.synStreak = (S.synStreak || 0) + 1; q.pay = Math.round(14 * 2 * (1 + 0.25 * S.up.shelf) * (1 + Math.min(S.synStreak, 10) * 0.05) * franchiseMult()); S.cash += q.pay; S.earned += q.pay; SFX.play('ok'); SFX.play('coin'); } else { S.synStreak = 0; SFX.play('bad'); }
    save(); if (World.ok) { World.synHighlight(q.d.sites); if (World.synReveal) World.synReveal(); } renderStats(); renderPanel();
  }
  function synSubmit() {
    const q = SYN.q; if (!q || q.done || !q.d.multi || q.stage) return;
    if (!q.picks.length) { toast('Select every site it acts on first, then submit.'); return; }
    q.right = q.picks.filter(x => q.d.sites.indexOf(x) >= 0); q.extra = q.picks.filter(x => q.d.sites.indexOf(x) < 0); q.miss = q.d.sites.filter(x => q.picks.indexOf(x) < 0);
    q.sitesOK = !q.extra.length && !q.miss.length; q.actOK = q.siteOK = q.sitesOK;
    if (q.sitesOK) { q.stage = 'dir'; q.dirs = {}; SFX.play('ok'); if (World.ok) World.synHighlight(q.d.sites.slice()); toast('Sites correct. Now set each one: is it turned up or down by the drug?'); renderPanel(); return; }
    q.ok = false; synFinish();
  }
  function synDir(id) {
    const q = SYN.q; if (!q || q.done || q.stage !== 'dir' || q.d.sites.indexOf(id) < 0) return;
    q.dirs[id] = q.dirs[id] === 'up' ? 'down' : 'up'; renderPanel();
  }
  function synDirSubmit() {
    const q = SYN.q; if (!q || q.done || q.stage !== 'dir') return;
    if (q.d.sites.some(id => !q.dirs[id])) { toast('Tap each arrow to set up or down first.'); return; }
    q.dirOK = q.d.sites.filter(id => q.dirs[id] === (q.d.acts[id] === 'inh' ? 'down' : 'up'));
    q.ok = q.dirOK.length === q.d.sites.length; synFinish();
  }
  function synAnswerAct(v) { const q = SYN.q; if (!q || q.done) return; q.act = v; renderPanel(); }
  function synAnswerSite(id) {
    const q = SYN.q; if (!q || !q.act || q.done) return;
    q.site = id; q.done = true; q.actOK = q.act === q.d.act; q.siteOK = q.d.sites.indexOf(id) >= 0; q.ok = q.actOK && q.siteOK;
    S.synN = (S.synN || 0) + 1;
    if (q.ok) { S.synOK = (S.synOK || 0) + 1; S.synStreak = (S.synStreak || 0) + 1; q.pay = Math.round(14 * (1 + 0.25 * S.up.shelf) * (1 + Math.min(S.synStreak, 10) * 0.05) * franchiseMult()); S.cash += q.pay; S.earned += q.pay; SFX.play('ok'); SFX.play('coin'); } else { S.synStreak = 0; SFX.play('bad'); }
    save(); if (World.ok) { World.synHighlight(q.d.sites); if (World.synReveal) World.synReveal(); } renderStats(); renderPanel();
  }

  /* ---- GABA-A demo: hyperpolarizing IPSP vs shunting inhibition (voltage trace in the panel, Cl- channel in the 3D synapse) ---- */
  const GB = { t0: 0, timer: null, mode: null, last3d: null }, GB_LEN = 9, GB_REST = -70, GB_ECL = -75, GB_THR = -55;
  const gbEpsp = (t, t0, A) => { const x = t - t0; return x <= 0 ? 0 : A * 1.87 * (Math.exp(-x / 0.5) - Math.exp(-x / 0.1)); };
  function gbV(t, mode) {
    // GABA-A channels are open from 3 s to 7 s; a test EPSP arrives at 1 s (control) and at 5 s (during GABA)
    let base = GB_REST;
    if (mode === 'ipsp') { const d = GB_ECL - GB_REST; if (t >= 3 && t < 7) base += d * (1 - Math.exp(-(t - 3) / 0.25)); else if (t >= 7) base += d * (1 - Math.exp(-4 / 0.25)) * Math.exp(-(t - 7) / 0.3); }
    return base + gbEpsp(t, 1, 14) + gbEpsp(t, 5, mode === 'shunt' ? 5 : 14);
  }
  function gbDraw() {
    const cv = document.getElementById('gabacv'); if (!cv || !SYN.gaba) return;
    const W = cv.width, H = cv.height, c = cv.getContext('2d'), mode = SYN.gaba, t = ((performance.now() - GB.t0) / 1000) % GB_LEN;
    const css = getComputedStyle(document.documentElement), ink = css.getPropertyValue('--ink').trim() || '#123', mut = css.getPropertyValue('--muted').trim() || '#678';
    const X = s => 44 + s / GB_LEN * (W - 56), Y = v => 14 + (-52 - v) / 28 * (H - 34);
    c.clearRect(0, 0, W, H); c.font = '11px ui-monospace, monospace'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(95,224,138,.18)'; c.fillRect(X(3), 8, X(7) - X(3), H - 22); c.fillStyle = mut; c.fillText('GABA-A open', X(3) + 4, 16);
    [[GB_THR, 'threshold −55', '#E04F3A', 1], [GB_REST, 'rest −70', mut, 0], [GB_ECL, 'E(Cl⁻) −75', '#2BB673', 0]].forEach(l => { const y = Y(l[0]); c.strokeStyle = l[2]; c.lineWidth = 1; c.setLineDash(l[3] ? [5, 4] : [2, 4]); c.beginPath(); c.moveTo(40, y); c.lineTo(W - 8, y); c.stroke(); c.setLineDash([]); c.fillStyle = l[2]; c.textAlign = 'left'; c.fillText(String(l[0]), 2, y); });
    c.strokeStyle = ink; c.lineWidth = 2.4; c.beginPath(); for (let s = 0; s <= t; s += 0.03) { const x = X(s), y = Y(gbV(s, mode)); if (s === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
    c.fillStyle = ink; c.beginPath(); c.arc(X(t), Y(gbV(t, mode)), 4, 0, 7); c.fill();
    c.fillStyle = mut; c.textAlign = 'center'; c.fillText('EPSP (control)', X(1.4), H - 6); c.fillText('same EPSP, GABA open', X(5.4), H - 6);
    const want = t >= 3 && t < 7 ? mode : null; if (GB.last3d !== want) { GB.last3d = want; if (World.ok && World.synGaba) World.synGaba(want); }
    const rd = document.getElementById('gabard'); if (rd) { const p1 = Math.round(gbV(1.2, mode) * 10) / 10, p2 = Math.round(gbV(5.2, mode) * 10) / 10; rd.textContent = mode === 'ipsp' ? 'Baseline falls toward −75 mV, so the same EPSP peaks at about ' + Math.round(gbV(5.2, 'ipsp')) + ' mV instead of ' + Math.round(p1) + ' mV: farther from threshold.' : 'Baseline stays at −70 mV, but conductance is up, so the EPSP is only ' + Math.round(gbV(5.2, 'shunt') + 70) + ' mV instead of ' + Math.round(gbV(1.2, 'shunt') + 70) + ' mV.'; }
  }
  function gabaStop() { if (GB.timer) { clearInterval(GB.timer); GB.timer = null; } SYN.gaba = null; GB.last3d = null; if (World.ok && World.synGaba) { World.synGaba(null); if (World.synHighlight) World.synHighlight(null); } }
  function gabaStart(m) {
    if (!m || SYN.gaba === m) return gabaStop();
    SYN.gaba = m; GB.t0 = performance.now(); GB.last3d = undefined;
    if (SYN.cat !== 'epi' && SYN.cat !== 'cbd') { SYN.cat = 'epi'; SYN.q = null; synNewQ(); synSet(); }
    if (World.ok && World.synHighlight) World.synHighlight(['gabaa']);
    if (!GB.timer) GB.timer = setInterval(() => { if (view !== 'syn' || !SYN.gaba) { gabaStop(); return; } gbDraw(); }, 33);
  }
  function gabaHTML() {
    const m = SYN.gaba, b = (k, t) => `<button type="button" class="chip" data-act="syn-gaba" data-v="${k}" aria-pressed="${m === k}">${t}</button>`;
    return `<div class="syncard gabacard"><div class="synq"><b>GABA-A: two ways to inhibit</b></div><p class="note">Watch the voltage trace and the Cl⁻ channel on the postsynaptic spine at the same time.</p><div class="chips">${b('ipsp', 'Hyperpolarizing IPSP')}${b('shunt', 'Shunting inhibition')}</div>${m ? `<canvas id="gabacv" width="420" height="190" style="width:100%;max-width:520px;height:auto" role="img" aria-label="Membrane potential over time with an EPSP before and during GABA-A opening"></canvas><p class="note" id="gabard"></p><p class="note">${m === 'ipsp' ? 'Cl⁻ flows in toward E(Cl⁻) near −75 mV, so the membrane moves away from threshold.' : 'No net Cl⁻ transport is needed. The open channel is a short circuit: conductance rises, resistance falls, and an EPSP gets smaller.'}</p>` : ''}</div>`;
  }
  function synHTML() {
    const q = SYN.q || (synNewQ(), SYN.q), cat = SYN.cat;
    const tabs = SYN_CATS.map(c => `<button type="button" class="chip" data-act="syn-cat" data-v="${c[0]}" aria-pressed="${cat === c[0]}">${c[1]}</button>`).join('');
    const lab = `<button type="button" class="chip" data-act="syn-labels" aria-pressed="${SYN.labels}">Labels ${SYN.labels ? 'on' : 'off'}</button>`;
    const actB = '<div class="syntoggle" role="group" aria-label="Does it inhibit or activate?">' + [['inh', 'Inhibitor / blocker'], ['act', 'Activator / agonist']].map(a => { let c = ''; if (q.done) { if (a[0] === q.d.act) c = 'ok'; else if (a[0] === q.act) c = 'bad'; } else if (a[0] === q.act) c = 'sel'; return `<button type="button" class="${c}" data-act="syn-act" data-v="${a[0]}" aria-pressed="${a[0] === q.act}" ${q.done ? 'disabled' : ''}>${a[1]}</button>`; }).join('') + '</div>';
    const in3d = !!(World.ok && World.synOn && World.synOn());
    const multi = !!q.d.multi;
    const dirB = multi && q.stage === 'dir' && !q.done ? '<div class="syndirs"><p class="note">Tap each arrow to cycle it: ▲ = the drug turns this target up (enhances / activates), ▼ = turns it down (blocks / inhibits).</p>' + q.d.sites.map(id => { const v = q.dirs[id]; return `<div class="syndir"><span>${esc(q.d.lab[id] || SYN_SITES[id].n)}</span><button type="button" class="dirbtn ${v || ''}" data-act="syn-dir" data-v="${id}" aria-label="${esc(q.d.lab[id])}: ${v || 'not set'}">${v === 'up' ? '▲ up' : v === 'down' ? '▼ down' : '? tap'}</button></div>`; }).join('') + '<div><button class="btn go" type="button" data-act="syn-dirsubmit">Submit</button></div></div>' : '';
    const siteB = multi && q.stage === 'dir' ? dirB : multi && !q.done ? '<div class="opts syn-opts">' + (in3d ? '' : q.opts.map(id => `<button type="button" class="opt${q.picks.indexOf(id) >= 0 ? ' sel' : ''}" data-act="syn-site" data-v="${id}" aria-pressed="${q.picks.indexOf(id) >= 0}"><span>${esc(SYN_SITES[id].n)}</span></button>`).join('')) + '</div><div><button class="btn go" type="button" data-act="syn-submit">Submit (' + q.picks.length + ' selected)</button></div>' : !in3d && !q.done ? '<div class="opts syn-opts">' + q.opts.map((id, i) => `<button type="button" class="opt" data-act="syn-site" data-v="${id}"><kbd>${'ABCD'[i]}</kbd><span>${esc(SYN_SITES[id].n)}</span></button>`).join('') + '</div>' : '';
    const mres = q.done && multi ? `<div class="result ${q.ok ? 'good' : 'fail'}"><h3>${q.ok ? 'Correct!' : 'Not quite.'}</h3><p><b>${esc(q.d.name)}</b>: ${Object.keys(q.d.acts).map(k => (q.d.acts[k] === 'inh' ? 'turns down ' : 'turns up ') + '<b>' + esc(q.d.lab[k]) + '</b>').join('; ')}.</p>${!q.ok ? '<p class="why">Check: ' + esc(q.d.sites.filter(k => q.dirs[k] !== (q.d.acts[k] === 'inh' ? 'down' : 'up')).map(k => q.d.lab[k] + ' should be ' + (q.d.acts[k] === 'inh' ? 'down' : 'up')).join('; ')) + '.</p>' : ''}${q.miss && q.miss.length ? '<p class="why">Missed: ' + esc(q.miss.map(k => SYN_SITES[k].n).join(', ')) + '.</p>' : ''}${q.extra && q.extra.length ? '<p class="why">Not a target: ' + esc(q.extra.map(k => SYN_SITES[k].n).join(', ')) + '.</p>' : ''}<p class="why">${esc(q.d.note)}</p>${q.ok ? '<div class="pay"><span class="big">+' + money(q.pay) + '</span><span>streak ' + S.synStreak + '</span></div>' : ''}<div><button class="btn go" type="button" data-act="syn-next">Next drug</button></div></div>` : '';
    const res = q.done && multi ? mres : q.done ? `<div class="result ${q.ok ? 'good' : 'fail'}"><h3>${q.ok ? 'Correct!' : q.actOK ? 'Right action, wrong site.' : q.siteOK ? 'Right site, wrong action.' : 'Not quite.'}</h3><p><b>${esc(q.d.name)}</b> ${q.d.act === 'inh' ? 'inhibits / blocks' : 'activates / enhances'} <b>${esc(SYN_SITES[q.d.sites[0]].n)}</b>${q.d.sites.length > 1 ? ' (also ' + esc(q.d.sites.slice(1).map(s => SYN_SITES[s].n).join(', ')) + ')' : ''}.</p><p class="why">${esc(q.d.note)}</p>${q.ok ? '<div class="pay"><span class="big">+' + money(q.pay) + '</span><span>streak ' + S.synStreak + '</span></div>' : ''}<div><button class="btn go" type="button" data-act="syn-next">Next drug</button></div></div>` : '';
    const guide = synSitesFor(cat).map(id => `<li class="${SYN.sel === id ? 'sel' : ''}"><button type="button" class="linkbtn" data-act="syn-info" data-v="${id}"><b>${esc(SYN_SITES[id].n)}</b></button>${SYN.sel === id ? '<br><span>' + esc(SYN_SITES[id].i) + '</span>' : ''}</li>`).join('');
    return `<div class="pane syn"><div class="synhead"><h3>Synapse lab</h3><span class="note">${S.synN ? 'Solved ' + (S.synOK || 0) + ' of ' + S.synN : 'Tap the glowing parts of the synapse, or play the drug quiz.'}</span></div>
      <div class="chips">${tabs}${lab}</div>
      <div class="syncard"><div class="synq"><b>${esc(q.d.name)}</b>${q.d.ctx ? '<small> (' + esc(q.d.ctx) + ')</small>' : ''}</div>
        ${multi ? '' : actB}${q.done ? '' : '<p class="note">' + (multi ? (q.stage ? '' : in3d ? 'Tap EVERY site it acts on in the 3D view (tap again to undo), then submit.' : 'Select EVERY site it acts on, then submit.') : in3d ? 'Then tap the site of action in the 3D view.' : 'Then choose the site of action.') + '</p>'}${siteB}${res}</div>
      ${gabaHTML()}
      <details class="grp"><summary><b>Site guide</b> <small>tap a name to see what it does</small></summary><ul class="synguide">${guide}</ul></details>
      <div class="btnrow"><button type="button" class="btn go" data-act="back">Back to the pharmacy</button></div></div>`;
  }

/* ---- chip badges and hidden achievements (badges) ---- */
const ACH = [
  { id: 'night', e: '🌙', n: 'Burning the Midnight Oil', d: 'It is past 11 PM and you are still filling prescriptions for patients who do not exist. The System is not judging. The System is taking notes.' },
  { id: 'dawn', e: '🐓', n: 'Rooster Protocol', d: 'It is between 4 and 5 in the morning. Either you woke up early or you never went to bed. The System will not ask which.' },
  { id: 'marathon', e: '⏳', n: 'Two Hours Well Spent (Probably)', d: 'Two hours of actual play time. Please drink some water. This is not a suggestion, it is a liability disclaimer.' },
  { id: 'block', e: '🚧', n: 'Fire Marshal Nightmare', d: 'You blocked the entrance with your own decorations. The patients can see the pharmacy. The pharmacy cannot be reached. Bold design choice.' },
  { id: 'throw', e: '🥎', n: 'Pets Are Not Projectiles', d: 'You picked up a pet, flung it, and let go. The pet has filed a complaint. The System filed it where it files everything.' },
  { id: 'counterpet', e: '🐾', n: 'Health Code Violation', d: 'There is an animal on the pharmacy counter. The System can neither confirm nor deny that this is allowed.' },
  { id: 'kill1', e: '☠️', n: 'Wrong Bottle, Wrong Day', d: 'A patient went down after you picked the wrong bottle. Cause of death: your confidence. The System has marked it as a learning opportunity.' },
  { id: 'kill5', e: '⚰️', n: 'Repeat Offender', d: 'Five patients have fallen to your bottle choices. The System has started referring to you as a statistic generator.' },
  { id: 'kill15', e: '🪦', n: 'Angel of Something', d: 'Fifteen. The police know your first name. The chalk outline company sends you a holiday card.' },
  { id: 'streak25', e: '🔥', n: 'Suspiciously Competent', d: 'Twenty-five correct answers in a row. The System checked for cheating and was disappointed to find none.' },
  { id: 'miss10', e: '🧱', n: 'Participation Trophy', d: 'Ten wrong answers in a row. Impressive in its own way. The System had to double check that the odds allowed it.' },
  { id: 'karen5', e: '💅', n: 'Manager Slayer', d: 'Five Karens answered correctly and sent home without the manager. Somewhere, a strongly worded email is being drafted about you.' },
  { id: 'karen3L', e: '📉', n: 'The Customer Is Always Right', d: 'Three Karens have won. The System has sent her a fruit basket and you a form to fill out.' },
  { id: 'jim5', e: '💦', n: 'Dry Cleaning Not Included', d: 'Five Jittery Jims talked down from the ledge. Their sweat is now your problem. The floor is also your problem.' },
  { id: 'sepsis', e: '\uD83E\uDDA0', n: 'Sepsis, Now With Extra Bacteria', d: 'You put five wrong microbes on one patient. He was already unwell. He is now a petri dish with opinions. The System has notified his family, who were not surprised.' },
  { id: 'microbes', e: '\uD83E\uDDEB', n: 'Microbes Are Living Creatures Too', d: 'One hundred correct matches of bugs and the drugs that end them. Each of those bugs had a name, a family and a modest biofilm. The System admires your efficiency and is a little worried about it.' },
  { id: 'tablets', e: '\uD83D\uDC8A', n: 'Occupational Hazard', d: 'Three tablets in ten minutes, on shift. The System is not a doctor, but even it can count. Please sit down.' },
  { id: 'daydream', e: '\u2601\uFE0F', n: 'Elsewhere, Mentally', d: 'Five minutes with no input. The patients waited. The System waited. You were somewhere nicer, presumably. Welcome back.' },
  { id: 'bgcar', e: '\uD83D\uDE95', n: 'Honk If You Exist', d: 'You poked a stranger\'s car and it honked. The driver has no idea who you are, and neither does the System.' },
  { id: 'bgped', e: '\uD83D\uDC4B', n: 'Making Friends the Hard Way', d: 'You waved at a stranger on the sidewalk. They waved back. This is the most social interaction ever recorded in this pharmacy.' },
  { id: 'bgcloud', e: '\uD83C\uDF25\uFE0F', n: 'Cloud Poker', d: 'You poked a cloud and it puffed. Nobody asked the cloud.' },
  { id: 'bghyd', e: '\uD83D\uDE92', n: 'Hydrant Enthusiast', d: 'You opened a fire hydrant. This is, strictly speaking, not allowed. The System saw nothing.' },
  { id: 'bgall', e: '\uD83C\uDFD8\uFE0F', n: 'The Whole Neighborhood', d: 'You found every hidden thing outside: the car, the stranger, the cloud and the hydrant. The System is concerned by how much time you spend looking out the window.' },
  { id: 'bin15', e: '🗑️', n: 'Garbage Enthusiast', d: 'You have poked the trash can fifteen times. It is not a button. It is, however, thoroughly poked.' }
];
const ACH_BY = {}; ACH.forEach(a => { ACH_BY[a.id] = a; });
function achGrant(id) {
  const a = ACH_BY[id]; if (!a) return;
  S.ach = S.ach || {}; if (S.ach[id]) return;
  S.ach[id] = Date.now();
  const pay = evtPay(3); S.cash += pay; S.earned += pay; save(); try { renderStats(); } catch (e) { /* stats */ }
  showUnlock({ emoji: a.e, title: 'Achievement: ' + a.n, sub: a.d + ' Reward: ' + money(pay) + '.', land: () => { if (view === 'awards') renderPanel(); } });
}
let achAt = 0;
function achTick() {
  const n = Date.now(); if (n - achAt < 2000) return; achAt = n;
  if (!S.set || S.tutDone === false) return;
  const h = new Date().getHours();
  if (h >= 23 || h < 4) achGrant('night');
  if (h === 4) achGrant('dawn');
  /* counters are measured from the first time this version ran (S.achBase), so old saves are not paid for history */
  if (!S.achBase) S.achBase = { play: S.playSec || 0, best: S.best || 0, miss: S.missBest || 0, kw: S.karenWin || 0, kl: S.karenLoss || 0, jw: S.jimWin || 0, k: S.kills || 0, bin: S.binClicks || 0, mic: S.micOK || 0 };
  const B0 = S.achBase;
  if ((S.playSec || 0) - B0.play >= 7200) achGrant('marathon');
  if ((S.best || 0) >= 25 && (S.best || 0) > B0.best) achGrant('streak25');
  if ((S.missBest || 0) >= 10 && (S.missBest || 0) > B0.miss) achGrant('miss10');
  if ((S.karenWin || 0) - B0.kw >= 5) achGrant('karen5');
  if ((S.karenLoss || 0) - B0.kl >= 3) achGrant('karen3L');
  if ((S.jimWin || 0) - B0.jw >= 5) achGrant('jim5');
  const k = (S.kills || 0) - B0.k; if (k >= 1) achGrant('kill1'); if (k >= 5) achGrant('kill5'); if (k >= 15) achGrant('kill15');
  if ((S.binClicks || 0) - B0.bin >= 15) achGrant('bin15');
  if ((S.micOK || 0) - B0.mic >= 100) achGrant('microbes');
  questTick(null);
  if (!(S.ach || {}).block && World.ok && World.doorBlocked && World.doorBlocked()) achGrant('block');
}
const CHIP_LINES = [
  'Every question in this chip is now mastered. Well done.',
  'You know this topic inside and out. Great work.',
  'Another chip complete. Your patients are in good hands.',
  'That took real effort, and it shows. Congratulations!',
  'This topic is officially yours. Nicely done.',
  'Mastery earned through steady practice. Be proud of it.',
  'A whole chip mastered. That is a real milestone.',
  'You put in the study time and it paid off. Congratulations!',
  'Solid knowledge, solid badge. Keep it going.',
  'Top marks on this one. Take a moment to enjoy it.',
  'Fully mastered. You should feel good about this one.',
  'One more topic you can count on. Great job.'
], CHIP_EMO = ['🎖️', '🏅', '📜', '🧪', '💊', '🧠', '📚', '🔬'];
const chipHash = (c) => { let h = 0; for (let i = 0; i < c.length; i++) h = (h * 31 + c.charCodeAt(i)) >>> 0; return h; };
const chipEmoji = (c) => CHIP_EMO[chipHash(c) % CHIP_EMO.length];
const chipLine = (c) => CHIP_LINES[chipHash(c + 'x') % CHIP_LINES.length];
/* one pass over the bank: per chip, how many questions are mastered; a chip is mastered at 90% (the gold tier) */
function chipStats() {
  const st = {};
  BANK.forEach(q => { if (!catTotals[q.c] || q.c === 'CALC') return; const o = st[q.c] || (st[q.c] = { done: 0, total: catTotals[q.c] }); const m = S.mastery[q.k]; if (m && m.box >= 2) o.done++; });
  return st;
}
const chipNeed = (total) => Math.max(1, Math.ceil(total * 0.9));
function chipCheck(silent) {
  S.awards.chipB = S.awards.chipB || null;
  const first = !S.awards.chipB; if (first) S.awards.chipB = [];
  const st = chipStats(), have = S.awards.chipB, fresh = [];
  CATS.forEach(c => { const id = c[0], o = st[id]; if (!o || o.total < 5 || have.indexOf(id) >= 0) return; if (o.done >= chipNeed(o.total)) { have.push(id); fresh.push(id); } });
  if (!fresh.length) { if (first) save(); return; }
  save();
  if (silent || first) return;
  fresh.forEach(id => showUnlock({ emoji: chipEmoji(id), title: 'Chip mastered: ' + (CHIP[id] || CATNAME[id]), sub: chipLine(id), land: () => { if (view === 'awards') renderPanel(); } }));
}
function achHTML() {
  const st = chipStats(), have = S.awards.chipB || [], ids = CATS.map(c => c[0]).filter(id => st[id] && st[id].total >= 5);
  const done = ids.filter(id => have.indexOf(id) >= 0), todo = ids.filter(id => have.indexOf(id) < 0);
  const chips = done.map(id => `<div class="achrow on"><span aria-hidden="true">${chipEmoji(id)}</span><div><b>${esc(CHIP[id] || CATNAME[id])}</b><small>${esc(chipLine(id))}</small></div></div>`).join('') +
    todo.map(id => { const o = st[id]; return `<div class="achrow"><span aria-hidden="true">🔒</span><div><b>${esc(CHIP[id] || CATNAME[id])}</b><small>${o.done}/${chipNeed(o.total)} mastered</small></div></div>`; }).join('');
  const got = ACH.filter(a => (S.ach || {})[a.id]);
  const hid = got.map(a => `<div class="achrow on"><span aria-hidden="true">${a.e}</span><div><b>${esc(a.n)}</b><small>${esc(a.d)}</small></div></div>`).join('');
  return `<details class="crs" data-ach><summary>🎖️ Chip badges ${done.length}/${ids.length}</summary><div class="achlist">${chips}</div></details>` +
    `<div class="grp"><b>Hidden achievements ${got.length}/${ACH.length}</b><div class="achlist">${hid || '<small class="awnote">None found yet. The System has not decided whether to tell you where to look.</small>'}</div></div>`;
}

/* background mini interactions (tap a car, a stranger, a cloud or the hydrant) and the daydream check */
const BG_SAY = { car: ['BEEP BEEP!', 'HONK!', 'Beep!'], ped: ['Hi there!', 'Nice shop!', 'Is it open?', 'Hello!'], cloud: ['Poof!', 'Puff!', 'Hey!'], hyd: ['SPLASH!', 'Psssh!'] };
const BG_ACH = { car: 'bgcar', ped: 'bgped', cloud: 'bgcloud', hyd: 'bghyd' };
function bgFound(k, x, y) {
  S.bg = S.bg || {}; S.bg[k] = (S.bg[k] || 0) + 1;
  const a = BG_SAY[k] || ['!'], el = document.createElement('div'); el.className = 'bgpop'; el.textContent = a[Math.floor(Math.random() * a.length)];
  el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.appendChild(el); setTimeout(() => el.remove(), 1100);
  try { SFX.play('ok'); } catch (e2) { /* sound */ }
  save();
  if (BG_ACH[k]) achGrant(BG_ACH[k]);
  if (S.bg.car && S.bg.ped && S.bg.cloud && S.bg.hyd) achGrant('bgall');
}
let lastInput = Date.now();
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { const n = Date.now(); if (n - lastInput >= 300000 && S && S.set) achGrant('daydream'); lastInput = n; }, { passive: true, capture: true }));
