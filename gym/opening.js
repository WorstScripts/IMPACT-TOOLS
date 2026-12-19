// The opening: iron plates slide onto a racked bar, knock chalk dust loose, and the bar is lifted off.
// Seen a little from the right, so every plate shows its right-hand face.
const opening = (() => {
  const YAW = .36, SHOULDER = 178, TIP = 318, LIFT = 2.3, END = 4.1;
  // size, thickness, when it hits
  const SET = [{ r: 100, w: 30, at: .85, kg: '20' }, { r: 84, w: 24, at: 1.4, kg: '15' }, { r: 66, w: 19, at: 1.88, kg: '10' }];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a), near = x => 1 + .09 * x / TIP;
  const make = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
  let art = null, plates = [], dust = [], raf = 0, t0 = 0, prev = 0, sounds = null, muted = false, sharp = 2, seen = [];

  // ---- the pictures, drawn once ----
  function face(p) {
    return make(420, 420, (g, S) => {
      const c = S / 2, R = c - 2, disc = (r, f) => { g.beginPath(); g.arc(c, c, r * R, 0, 7); g.fillStyle = f; g.fill(); };
      const turned = (hi, mid, lo) => { const k = g.createConicGradient(-.35, c, c);[[0, mid], [.1, lo], [.3, lo], [.46, mid], [.56, lo], [.68, mid], [.76, hi], [.84, mid], [1, mid]].forEach(s => k.addColorStop(...s)); return k; };
      const lit = (top, low) => { const k = g.createLinearGradient(0, 0, S * .2, S); k.addColorStop(0, top); k.addColorStop(1, low); return k; };
      disc(1, turned('#a5a29b', '#55534f', '#262523')); // worn bare edge
      disc(.955, lit('#0c0c0c', '#4a4845')); disc(.94, lit('#3d3b39', '#191817')); // raised lip
      disc(.8, lit('#0a0a0a', '#54514d')); disc(.785, lit('#1d1c1b', '#2c2a28')); // sunken middle
      disc(.4, lit('#5b5854', '#0d0d0c')); disc(.385, lit('#393735', '#1c1b1a')); // hub
      disc(.2, turned('#d9d4c8', '#85817a', '#3b3936')); disc(.135, '#050505');
      // cast lettering, painted gold once and rubbed since
      const word = (s, r, mid, size, flip) => { g.font = `bold ${size}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = [...s].map(x => g.measureText(x).width + size * .16), all = w.reduce((a, b) => a + b, 0); let a = mid - (flip ? -1 : 1) * all / 2 / r; [...s].forEach((ch, i) => { const d = (flip ? -1 : 1) * w[i] / r; a += d / 2; g.save(); g.translate(c + Math.cos(a) * r, c + Math.sin(a) * r); g.rotate(a + (flip ? -1 : 1) * Math.PI / 2);[['#000b', 2.5], ['#fff0c855', -1.5], ['#b08a45', 0]].forEach(([f, o]) => { g.fillStyle = f; g.fillText(ch, o * .5, o); }); g.restore(); a += d / 2; }); };
      word('IMPACT', R * .6, -Math.PI / 2, 60); word(p.kg + ' KG', R * .6, Math.PI / 2, 54, 1);
      g.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() < .5 ? `rgba(0,0,0,${rnd(.04, .22)})` : `rgba(255,246,225,${rnd(.02, .1)})`; const s = rnd(1, 2.8); g.fillRect(rnd(0, S), rnd(0, S), s, s); } // rough casting
      for (let i = 0; i < 46; i++) { const a = rnd(0, 6.3), r = R * rnd(.8, .99), l = rnd(.02, .16); g.strokeStyle = `rgba(225,218,203,${rnd(.08, .4)})`; g.lineWidth = rnd(.6, 2); g.beginPath(); g.arc(c, c, r, a, a + l); g.stroke(); } // scuffs
      const k = g.createRadialGradient(c * .8, c * .35, 0, c, c, S * .62); k.addColorStop(0, 'rgba(255,240,208,.2)'); k.addColorStop(.5, 'rgba(0,0,0,0)'); k.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = k; g.fillRect(0, 0, S, S);
    });
  }
  const STEEL = [[0, '#2a2927'], [.14, '#98958d'], [.26, '#f7f3e8'], [.36, '#aaa69d'], [.58, '#45433f'], [.8, '#1b1a19'], [.93, '#55524c'], [1, '#191817']];
  const strip = knurl => make(64, 64, (g, w, h) => { const k = g.createLinearGradient(0, 0, 0, h); STEEL.forEach(s => k.addColorStop(...s)); g.fillStyle = k; g.fillRect(0, 0, w, h); if (knurl) for (let i = -64; i < 64; i += 8) for (const d of [1, -1]) { g.strokeStyle = d > 0 ? '#0007' : '#fff2'; g.lineWidth = 2; g.beginPath(); g.moveTo(i + (d < 0 ? 64 : 0), 0); g.lineTo(i + (d > 0 ? 64 : 0), 64); g.stroke(); } });
  // A clump of dust: many soft dots, so it has an uneven edge like the real thing
  const puff = () => make(128, 128, g => { for (let i = 0; i < 46; i++) { const a = rnd(0, 6.3), d = Math.sqrt(Math.random()) * 40, r = rnd(7, 23), x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, k = g.createRadialGradient(x, y, 0, x, y, r), v = Math.round(rnd(165, 226)); k.addColorStop(0, `rgba(${v},${v - 4},${v - 13},${rnd(.08, .2)})`); k.addColorStop(1, `rgba(${v},${v - 4},${v - 13},0)`); g.fillStyle = k; g.fillRect(0, 0, 128, 128); } });

  // ---- the sounds: struck iron plus the ring of the bar ----
  function prepare(ctx) {
    const room = ctx.createConvolver(), n = Math.floor(ctx.sampleRate * .9), ir = ctx.createBuffer(2, n, ctx.sampleRate); // a hard-walled room
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += (rnd(-1, 1) - l) * .45; d[i] = l * Math.pow(1 - i / n, 3.4); } } room.buffer = ir;
    const wet = ctx.createGain(), out = ctx.createDynamicsCompressor(); wet.gain.value = .22; room.connect(wet).connect(out); out.connect(ctx.destination);
    sounds = { ctx, room, out, hit: [], rack: null }; const mine = sounds, get = (n, put) => fetch(`clank-${n}.wav`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(put).catch(() => { });
    SET.forEach((p, i) => get(p.kg, b => mine.hit[i] = b)); get('rack', b => mine.rack = b);
  }
  function play(b, side, vol) { if (muted || !b || !sounds || sounds.ctx.state !== 'running') return; const s = sounds.ctx.createBufferSource(), g = sounds.ctx.createGain(), p = sounds.ctx.createStereoPanner(); s.buffer = b; s.playbackRate.value = rnd(.985, 1.015); g.gain.value = vol; p.pan.value = side * .45; s.connect(g).connect(p); p.connect(sounds.out); p.connect(sounds.room); s.start(); }

  // ---- movement ----
  function reset() { dust = []; plates = []; SET.forEach((p, i) => { const inside = SET.slice(0, i).reduce((s, q) => s + q.w + 1.5, 0); for (const side of [1, -1]) plates.push({ ...p, i, side, at: p.at + (side < 0 ? .06 : 0), rest: SHOULDER + 9 + inside, hit: false }); }); }
  function kick(p, x, y) {
    const n = 15 + p.r / 8; for (let i = 0; i < n; i++) { const a = rnd(0, 6.3), v = rnd(30, 150), rim = Math.random() < .6 ? p.r * rnd(.75, 1) : rnd(8, 26); dust.push({ x: x + Math.cos(a) * rim * YAW, y: y + Math.sin(a) * rim, vx: Math.cos(a) * v * .6 - p.side * rnd(10, 70), vy: Math.sin(a) * v * .55 - 8, s: rnd(16, 34), grow: rnd(38, 92), age: 0, life: rnd(.7, 1.7), a: rnd(.22, .55), img: art.puffs[i % 4], rot: rnd(0, 6.3), spin: rnd(-.7, .7) }); }
    for (let i = 0; i < 16; i++) { const a = rnd(0, 6.3); dust.push({ speck: 1, x: x + Math.cos(a) * p.r * YAW, y: y + Math.sin(a) * p.r, vx: rnd(-90, 90), vy: rnd(-120, 10), s: rnd(.5, 1.3), age: 0, life: rnd(.4, 1), a: rnd(.3, .7) }); }
  }
  const ring = (t, at, f, len) => t < at ? 0 : Math.sin((t - at) * f) * Math.exp(-(t - at) / len);

  function draw(g, W, H, t, dt) {
    const cx = W / 2, up = clamp((t - LIFT) / .72), ease = up * up * (3 - 2 * up), y0 = H * .5 + 6 - ease * (H * .5 - 108) + plates.reduce((s, p) => s + ring(t, p.at, 88, .07) * p.r / 48, 0);
    const bend = -ring(t, LIFT + .02, 13, .3) * 7 + (t > LIFT ? 2.5 : 0), Y = x => y0 + bend * (x / TIP) ** 2, X = x => cx + x, light = 1, lamp = clamp(t / .35) * (t > .1 && t < .16 ? .45 : 1);
    g.clearRect(0, 0, W, H); g.globalAlpha = light;
    const glow = g.createRadialGradient(cx, -H * .15, 0, cx, H * .25, H * 1.15); glow.addColorStop(0, '#4a4234'); glow.addColorStop(.4, '#211e19'); glow.addColorStop(1, '#0b0b0b'); g.fillStyle = glow; g.fillRect(0, 0, W, H);
    // the rack stays behind and falls into the dark as the bar leaves
    g.globalAlpha = light * (1 - ease * .8); const yr = H * .5 + 6;
    for (const s of [-1, 1]) { const x = X(s * 138), k = g.createLinearGradient(x - 17, 0, x + 17, 0);[[0, '#0d0d0d'], [.2, '#34322e'], [.62, '#1d1c1a'], [.64, '#100f0f'], [1, '#080808']].forEach(q => k.addColorStop(...q)); g.fillStyle = k; g.fillRect(x - 17, 0, 34, H); g.fillStyle = '#040404'; for (let y = 14; y < H; y += 34) { g.beginPath(); g.ellipse(x - 5, y, 3.6, 4.8, 0, 0, 7); g.fill(); } g.fillStyle = '#3f3c36'; g.fillRect(x - 15, yr + 7, 33, 7); g.fillRect(x + 12, yr - 11, 6, 19); g.fillStyle = '#8b6d38'; g.fillRect(x - 13, yr + 5.5, 25, 2.5); }
    g.globalAlpha = light;
    const bar = (a, b) => { for (let x = a; x < b;) { const s = Math.abs(x + .01) >= SHOULDER, e = Math.min(b, x + 6, x < -SHOULDER ? -SHOULDER : x < SHOULDER ? SHOULDER : b), h = (s ? 25 : 13) * near(x), kn = !s && Math.abs(x) > 34 && Math.abs(x) < 164; g.drawImage(kn ? art.knurl : art.steel, kn ? ((x % 24) + 24) % 24 : 8, 0, Math.max(1, (e - x) * 1.3), 64, X(x), Y(x) - h / 2, e - x + .6, h); x = e; } };
    const disc = (x0, x1, r, img) => { const a = r * near(x0), b = r * near(x1), y = Y((x0 + x1) / 2), k = g.createLinearGradient(0, y - r, 0, y + r);[[0, '#cbc6ba'], [.05, '#77736b'], [.2, '#34322f'], [.55, '#171615'], [.9, '#0b0b0b'], [1, '#2b2926']].forEach(s => k.addColorStop(...s)); g.beginPath(); g.ellipse(X(x0), y, a * YAW, a, 0, Math.PI / 2, Math.PI * 1.5); g.ellipse(X(x1), y, b * YAW, b, 0, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fillStyle = k; g.fill(); if (r > 40) { g.strokeStyle = '#0009'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(X(x0 + (x1 - x0) * .5), y, (a + b) / 2 * YAW, (a + b) / 2, 0, Math.PI / 2, Math.PI * 1.5); g.stroke(); } g.drawImage(img, X(x1) - b * YAW, y - b, b * 2 * YAW, b * 2); };
    // everything from far (left) to near (right), with the bar threaded through
    const parts = [-1, 1].map(s => ({ x0: s * (SHOULDER + (s < 0 ? 9 : 0)), w: 9, r: 23, img: art.collar }));
    for (const p of plates) { const go = clamp((t - p.at + .5) / .5); if (go <= 0) continue; const off = (1 - go * go) * 300 + (t > p.at ? Math.abs(ring(t, p.at, 42, .05)) * 5 : 0), d = p.rest + off; parts.push({ x0: p.side > 0 ? d : -d - p.w, w: p.w, r: p.r, img: art.faces[p.i], fade: clamp(go * 3) }); if (t >= p.at && !p.hit) { p.hit = true; if (t - p.at < .25) { kick(p, X(p.side * p.rest), y0); play(sounds && sounds.hit[p.i], p.side, p.side > 0 ? .8 : .6); } } }
    parts.sort((a, b) => a.x0 - b.x0); let from = -TIP;
    for (const p of parts) { if (p.x0 > from) { bar(from, Math.min(TIP, p.x0)); } g.globalAlpha = light * (p.fade ?? 1); disc(p.x0, p.x0 + p.w, p.r, p.img); g.globalAlpha = light; from = Math.max(from, p.x0 + p.w); }
    if (from < TIP) bar(from, TIP); const tip = 12.5 * near(TIP); g.drawImage(art.cap, X(TIP) - tip * YAW, Y(TIP) - tip, tip * 2 * YAW, tip * 2);
    // chalk dust in the light
    for (const d of dust) { d.age += dt; const q = d.age / d.life; if (q >= 1) continue; const drag = Math.exp(-dt * (d.speck ? 1.2 : 3.4)); d.vx *= drag; d.vy = d.vy * drag + (d.speck ? 190 : -13) * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.speck) { g.globalAlpha = d.a * (1 - q); g.fillStyle = '#e9e3d4'; g.fillRect(d.x, d.y, d.s, d.s); continue; } d.s += d.grow * dt * (1 - q * .6); d.rot += d.spin * dt; g.globalAlpha = d.a * Math.min(1, d.age / .05) * (1 - q) ** 1.6 * light; g.save(); g.translate(d.x, d.y); g.rotate(d.rot); g.drawImage(d.img, -d.s, -d.s, d.s * 2, d.s * 2); g.restore(); }
    dust = dust.filter(d => d.age < d.life); g.globalAlpha = 1;
    const v = g.createRadialGradient(cx, H * .45, H * .4, cx, H * .5, W * .62); v.addColorStop(0, 'rgba(11,11,11,0)'); v.addColorStop(1, 'rgba(11,11,11,.92)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    if (lamp < 1) { g.fillStyle = `rgba(11,11,11,${1 - lamp})`; g.fillRect(0, 0, W, H); } // the light comes on
  }

  const el = () => document.querySelector('#open');
  function stop() { cancelAnimationFrame(raf); raf = 0; el().className = ''; }
  function size() { const c = el().querySelector('canvas'), k = Math.min(sharp, (window.stageScale || 1) * (devicePixelRatio || 1)), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); } const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return [g, w, h]; }
  function tick(now) {
    if (!t0) { t0 = prev = now; } const dt = Math.min(.05, (now - prev) / 1000), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, t = calm ? LIFT + 3 : (now - t0) / 1000; prev = now;
    if (dt && seen.length < 9 && seen.push(dt) === 9 && seen.slice(3).sort()[3] > .024) sharp = 1; // a slower phone gets a lighter picture instead of a choppy one
    if (!calm && t > LIFT && !tick.up) { tick.up = true; play(sounds && sounds.rack, 0, .7); }
    draw(...size(), t, dt); if (t > LIFT + .25) el().classList.add('lit'); const left = calm ? (now - t0) / 1000 - 1.2 : t - END; if (left > 0) el().classList.add('out'); if (left > .4) return stop(); raf = requestAnimationFrame(tick);
  }
  function run(ctx, quiet) {
    cancelAnimationFrame(raf); if (!art) art = { faces: SET.map(face), steel: strip(0), knurl: strip(1), puffs: [puff(), puff(), puff(), puff()], collar: make(64, 64, g => { const k = g.createConicGradient(-.3, 32, 32);[[0, '#77736b'], [.3, '#2c2a28'], [.5, '#6b675f'], [.76, '#e8e2d3'], [1, '#77736b']].forEach(s => k.addColorStop(...s)); g.fillStyle = k; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); }), cap: make(64, 64, g => { g.fillStyle = '#a19c91'; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); g.fillStyle = '#2b2926'; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.fill(); g.fillStyle = '#8b6d38'; g.beginPath(); g.arc(32, 32, 9, 0, 7); g.fill(); }) };
    muted = !!quiet; if (ctx && !muted && (!sounds || sounds.ctx !== ctx)) prepare(ctx); reset(); t0 = 0; tick.up = false; el().className = 'run'; raf = requestAnimationFrame(tick);
  }
  // Draw one exact moment, for checking how it looks
  function at(sec) { run(null, true); cancelAnimationFrame(raf); raf = 0; const a = size(); for (let t = 0; t <= sec; t += 1 / 60) draw(...a, t, 1 / 60); el().classList.toggle('lit', sec > LIFT + .25); }
  return { run, stop, at, SET, get loaded() { return sounds ? sounds.hit.filter(Boolean).length + !!sounds.rack : 0; }, get on() { return el().classList.contains('run'); } };
})();
