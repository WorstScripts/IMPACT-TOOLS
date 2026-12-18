// Impact - Gym: the screens and what every button does.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ICON = { home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', work: '<path d="M2 12h20M6 7v10M3.5 9.5v5M18 7v10M20.5 9.5v5"/>', moves: '<circle cx="12" cy="4.500" r="2.200"/><path d="M4 10h16M12 10v5l-4 6M12 15l4 6"/>', prog: '<path d="M4 20V5M4 20h16M7.5 15l4-5 3.5 3 5-7"/>', set: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>' };
const TABS = [['home', 'Home'], ['work', 'Workout'], ['moves', 'Exercises'], ['prog', 'Progress'], ['set', 'Settings']];
let cur = '', guide = 'squat', guideBack = 'moves', speed = 1, paused = false, gt = 0, group = 'All', query = '', chartEx = '', editing = -1, draft = null, picking = null, sheetDo = null, toastT, shown = [], shownFor = '', lastBeat = 0;
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const day = t => new Date(t).toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short' });
const many = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const L_ = () => D.live, item = () => D.live && D.live.items[D.live.cur];

// ---- small helpers ----
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2600); }
function bump(id) { const e = $(id); if (e) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } }
function sheet(html, fn, wide) { sheetDo = fn || null; const s = $('#sheet'); s.innerHTML = `<div class="box ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; s.classList.add('on'); const f = s.querySelector('[autofocus]'); if (f) f.focus(); }
function closeSheet() { $('#sheet').classList.remove('on'); sheetDo = null; }
const ask = (title, text, yes, fn) => sheet(`<h1>${title}</h1><p class="sub">${text}</p><div class="foot"><button class="btn" data-a="close">Cancel</button><button class="go" data-a="yes">${yes}</button></div>`, fn);

// ---- home ----
function nextRoutine() { return D.routines[D.next] || null; }
function home() {
  const l = L_(), r = nextRoutine(), wk = thisWeek(), days = new Set(wk.map(w => (new Date(w.start).getDay() + 6) % 7)), now = (new Date().getDay() + 6) % 7;
  const list = l ? l.items.map(x => [x.sets.length + ' of ' + x.plan, x.ex]) : r ? r.items.map(x => [x.sets + ' × ' + x.reps, x.ex]) : [], more = list.length > 5 ? list.length - 4 : 0;
  const fig = (list.find(x => EX[x[1]].pose) || [0, 'bench'])[1];
  const bests = [...new Set(D.log.flatMap(w => w.items.map(x => x.ex)))].map(k => { const h = history_(k), t = h.reduce((b, q) => better(q.top, b) ? q.top : b, null); return { k, t, up: t[0] - h[0].top[0], n: h.length }; }).sort((a, b) => b.n - a.n || b.t[0] - a.t[0]).slice(0, 3);
  $('#home').innerHTML = `<div class="today box"><canvas data-fig="${fig}"></canvas><div class="t"><h1>${esc(l ? l.name : r ? r.name : 'No routines yet')}</h1><p class="sub">${l ? 'In progress' : r ? many(r.items.length, 'exercise') : 'Make one, or start an empty workout.'}</p>
    <ul>${list.slice(0, more ? 4 : 5).map(x => `<li><b class="n">${x[0]}</b><span>${esc(EX[x[1]].name)}</span></li>`).join('')}${more ? `<li class="sub">and ${more} more</li>` : ''}</ul></div>
    <div class="acts">${l ? '<button class="go" data-go="work">Continue workout</button>' : r && r.items.length ? '<button class="go" data-a="start">Start workout</button>' : ''}${l ? '' : '<button class="btn tall" data-go="work">Choose another</button>'}</div></div>
    <div class="side"><div class="box"><h2>${wk.length} of ${many(D.goal, 'workout')} this week</h2>${weekBar(wk.length)}<div class="days">${'MTWTFSS'.split('').map((d, i) => `<span class="${days.has(i) ? 'd' : ''} ${i === now ? 'now' : ''}">${d}</span>`).join('')}</div></div>
    <div class="box"><h2>Your best lifts</h2>${bests.map(b => `<div class="lift"><span>${esc(EX[b.k].name)}</span><span><b class="n">${b.t[0] ? show(b.t[0]) + ' ' + D.unit : b.t[1] + (EX[b.k].time ? ' s' : ' reps')}</b>${b.up > .01 ? `<i>+${show(b.up)}</i>` : ''}</span></div>`).join('') || '<p class="sub" style="margin-top:10px">Finish your first workout and your best sets show up here.</p>'}</div></div>`;
}
let weekSeen = -1;
function weekBar(n) { const c = Math.min(n, 7), fresh = weekSeen >= 0 && n > weekSeen, w = c > 5 ? 10 : 15; weekSeen = n; const a = [...Array(c).keys()], one = (i, l) => `<span class="pl ${fresh && i === c - 1 ? 'new' : ''}" style="--from:${l ? -60 : 60}px;height:${62 - i * 6}px;width:${w}px"></span>`; return `<div class="bb week"><span>${a.slice().reverse().map(i => one(i, 1)).join('')}</span><span class="grip"></span><span>${a.map(i => one(i, 0)).join('')}</span></div>`; }

// ---- starting and logging a workout ----
function begin(r, from) {
  D.live = { start: Date.now(), name: r ? r.name : 'Workout', from, cur: 0, rest: 0, len: D.rest, items: (r ? r.items : []).map(x => newItem(x.ex, x.sets, x.reps)) };
  save(); wake(); go('work');
}
function newItem(ex, plan = 3, reps = EX[ex].time ? 45 : 10) { const p = lastSets(ex); return { ex, plan, reps, kg: p ? topSet(p)[0] : firstKg(ex), sets: [] }; }
const SIZE = [100, 84, 70, 54, 44, 35];
function split(kg) { const P = D.unit === 'lbs' ? [45, 35, 25, 10, 5, 2.5] : [20, 15, 10, 5, 2.5, 1.25], out = []; let s = Math.max(0, (kg - barKg()) / 2 / (D.unit === 'lbs' ? LB : 1)); P.forEach((p, i) => { while (s >= p - .02) { out.push([p, i]); s -= p; } }); return { out, left: s > .05 }; }
function plates(x) {
  const k = x.ex; if (EX[k].gear !== 'Barbell') { shown = []; const p = lastSets(k), b = bestOf(k); return `<div class="past"><div><span class="sub">Last time</span><b class="n">${p ? p.slice(0, 5).map(s => setText(k, s)).join(', ') : 'Not done yet'}</b></div>${b ? `<div><span class="sub">Best</span><b class="n">${setText(k, b)}</b></div>` : ''}</div>`; }
  const { out, left } = split(x.kg), old = shownFor === k ? shown : []; shown = out.map(p => p[0]); shownFor = k; const w = out.length > 6 ? 18 : out.length > 5 ? 26 : 32, few = out.slice(0, 11);
  return `<div class="bb plates"><span class="collar"></span>${few.map(([v, i], n) => `<span class="pl ${old[n] === v ? '' : 'new'}" style="height:${SIZE[i]}px;width:${Math.min(w, i > 2 ? 28 : 32)}px;font-size:${w < 20 ? 10 : v === 1.25 ? 11 : 14}px">${v}</span>`).join('')}<span class="hint">${x.kg < barKg() - .01 ? 'Lighter than the bar' : left ? 'Closest plates' : out.length ? 'Each side' : 'Empty bar'}</span></div>`;
}
function work() {
  const e = $('#work'), l = L_();
  if (!l) {
    e.innerHTML = `<header><h1>Pick a workout</h1><button class="btn right" data-a="empty">Start empty workout</button></header><div class="cards">${D.routines.map((r, i) => `<div class="box rt"><h1>${esc(r.name)}</h1><ul>${r.items.slice(0, 5).map(x => `<li>${esc(EX[x.ex].name)}</li>`).join('')}${r.items.length > 5 ? `<li>and ${r.items.length - 5} more</li>` : ''}${r.items.length ? '' : '<li>No exercises yet</li>'}</ul><div class="row"><button class="go" data-a="begin" data-i="${i}" ${r.items.length ? '' : 'disabled'}>Start</button><button class="btn tall" data-a="edit" data-i="${i}">Edit</button></div></div>`).join('')}<button class="box rt plus" data-a="newr"><b>+</b>New routine</button></div>`; return;
  }
  const x = item();
  if (!x) { e.innerHTML = `<header><h1>${esc(l.name)}</h1><span class="n" id="clock"></span><button class="btn" data-a="end">End workout</button></header><div class="blank"><p>Add your first exercise.</p><button class="go" data-a="pickx">Add exercise</button></div>`; return; }
  const k = x.ex, t = EX[k].time, n = x.sets.length, ed = editing >= 0 && editing < n ? editing : -1, rows = Math.max(x.plan, n), v = ed >= 0 ? x.edit : x;
  const allDone = l.items.every(q => q.sets.length >= q.plan);
  e.innerHTML = `<header><button class="btn sq" data-a="prev" ${l.cur ? '' : 'disabled'} aria-label="Previous exercise">‹</button><button class="name" data-a="jump"><h1>${esc(EX[k].name)}</h1><span class="sub">Exercise ${l.cur + 1} of ${l.items.length}</span></button><button class="btn sq" data-a="nextx" ${l.cur < l.items.length - 1 ? '' : 'disabled'} aria-label="Next exercise">›</button><button class="btn" data-a="pickx">Add</button><span class="n" id="clock"></span><button class="btn" data-a="end">End workout</button></header>
    <div class="fig box">${EX[k].pose ? `<canvas data-fig="${k}" data-cue="wcue"></canvas><div class="cue" id="wcue"><b></b><span></span></div>` : `<ol class="txt">${EX[k].steps.map(s => `<li>${esc(s)}</li>`).join('') || '<li>Your own exercise</li>'}</ol>`}${EX[k].mine ? '' : `<button class="btn how" data-a="guide" data-k="${k}">How to do it</button>`}</div>
    <div class="mid box">${plates({ ex: k, kg: v.kg })}
      <div class="step"><button data-a="kg" data-d="-1" aria-label="Less weight">−</button><button class="val" data-a="pad" data-f="kg"><strong id="kg">${show(v.kg)}</strong><small>${D.unit}${EX[k].gear === 'Barbell' ? ', bar included' : EX[k].gear === 'Dumbbells' ? ', each dumbbell' : EX[k].gear === 'Bodyweight' ? ' added' : ''}</small></button><button data-a="kg" data-d="1" aria-label="More weight">+</button></div>
      <div class="step"><button data-a="reps" data-d="-1" aria-label="${t ? 'Less time' : 'Fewer reps'}">−</button><button class="val" data-a="pad" data-f="reps"><strong id="reps">${v.reps}</strong><small>${t ? 'seconds' : 'reps'}</small></button><button data-a="reps" data-d="1" aria-label="${t ? 'More time' : 'More reps'}">+</button></div></div>
    <div class="sets"><div class="rows">${[...Array(rows).keys()].map(i => { const s = x.sets[i], now = ed < 0 ? i === n : i === ed; return `<button class="set ${s ? 'done' : ''} ${now ? 'now spin' : ''}" data-a="${s ? 'sel' : 'none'}" data-i="${i}"><span class="tick">${s ? '✓' : i + 1}</span><span>Set ${i + 1}</span><span class="n">${s && i !== ed ? setText(k, s) : now ? setText(k, [v.kg, v.reps]) : ''}</span></button>`; }).join('')}<button class="set add" data-a="more">+ Add a set</button></div>
      ${ed >= 0 ? `<div class="two"><button class="btn tall" data-a="delset">Delete</button><button class="go" data-a="saveset">Save set</button></div>` : n < x.plan ? `<button class="go" data-a="finish">Finish set ${n + 1}</button>` : `<button class="go" data-a="${allDone ? 'end' : 'nexto'}">${allDone ? 'End workout' : 'Next exercise'}</button>`}</div>`;
  const now = e.querySelector('.set.now'); if (now) now.scrollIntoView({ block: 'nearest' });
}
const target = () => { const x = item(); return editing >= 0 ? x.edit : x; };
function change(f, d) { const x = target(), k = item().ex; if (f === 'kg') { const s = stepKg(k); x.kg = Math.max(0, Math.min(1000, Math.round((x.kg + d * s) * 1e6) / 1e6)); } else x.reps = Math.max(1, Math.min(3600, x.reps + d * (EX[k].time ? 5 : 1))); save(); work(); bump('#' + f); }
function finishSet() {
  const l = L_(), x = item(), s = [x.kg, x.reps], all = [bestOf(x.ex), ...l.items.filter(q => q.ex === x.ex).flatMap(q => q.sets)].filter(Boolean), old = topSet(all); x.sets.push(s);
  const record = bestOf(x.ex) && better(s, old);
  if (l.items.every(q => q.sets.length >= q.plan)) { save(); work(); if (record) toast('New best: ' + setText(x.ex, s)); else toast('All sets done'); return; }
  if (x.sets.length >= x.plan) { const n = l.items.findIndex((q, i) => i > l.cur && q.sets.length < q.plan); l.cur = n >= 0 ? n : l.items.findIndex(q => q.sets.length < q.plan); }
  l.len = D.rest; l.rest = Date.now() + D.rest * 1000; save(); work(); openRest(); if (record) toast('New best: ' + setText(x.ex, s));
}
function openRest() { const x = item(); $('#next').textContent = setText(x.ex, [x.kg, x.reps]); $('#nextof').textContent = `${EX[x.ex].name}, set ${x.sets.length + 1} of ${Math.max(x.plan, x.sets.length + 1)}`; $('#rest').classList.add('on'); }
function stopRest(done) { if (D.live) { D.live.rest = 0; save(); } $('#rest').classList.remove('on'); if (done) { if (D.sound) beep(); if (navigator.vibrate) navigator.vibrate([250, 120, 250]); toast('Rest is over. Next set!'); } }
function endWorkout() {
  const l = L_(), done = l.items.reduce((s, x) => s + x.sets.length, 0), left = l.items.reduce((s, x) => s + Math.max(0, x.plan - x.sets.length), 0);
  if (!done) return ask('Leave this workout?', 'You have no finished sets, so nothing will be saved.', 'Leave', () => { D.live = null; save(); sleepOk(); go('home'); });
  ask('End workout?', left ? `${many(done, 'set')} will be saved. ${many(left, 'planned set')} not done.` : `All ${done} sets are done. Nice work.`, 'Save workout', () => {
    D.log.push({ start: l.start, end: Date.now(), name: l.name, items: l.items.filter(x => x.sets.length).map(x => ({ ex: x.ex, sets: x.sets })) }); D.log.sort((a, b) => a.start - b.start);
    if (l.from >= 0 && D.routines.length) D.next = (l.from + 1) % D.routines.length; D.live = null; const ok = save(); sleepOk(); go('home'); if (ok) toast('Workout saved');
  });
}

// ---- number pad ----
function pad(f) { const k = item().ex, unit = f === 'kg' ? D.unit : EX[k].time ? 'seconds' : 'reps'; let v = ''; sheet(`<div class="pad"><div class="shown"><strong class="n" id="typed">${f === 'kg' ? show(target().kg) : target().reps}</strong><span class="sub">${unit}</span><button class="btn" data-a="close">Cancel</button><button class="go" data-a="yes">Set</button></div><div class="keys">${'123456789'.split('').map(n => `<button data-a="key" data-n="${n}">${n}</button>`).join('')}<button data-a="key" data-n="." ${f === 'kg' ? '' : 'disabled'}>.</button><button data-a="key" data-n="0">0</button><button data-a="key" data-n="x" aria-label="Delete digit">⌫</button></div></div>`, () => { const n = parseFloat(v); if (v !== '' && Number.isFinite(n)) { const x = target(); if (f === 'kg') x.kg = Math.min(1000, toKg(n)); else x.reps = Math.max(1, Math.min(3600, Math.round(n))); save(); } work(); }, 1);
  padKey = n => { v = n === 'x' ? v.slice(0, -1) : n === '.' && v.includes('.') ? v : (v + n).slice(0, 6); $('#typed').textContent = v || '0'; }; }
let padKey = () => { };

// ---- exercises ----
function found() { const q = query.trim().toLowerCase(); return Object.keys(EX).filter(k => !EX[k].gone && (group === 'All' || (group === 'Mine' ? EX[k].mine : EX[k].group === group)) && (EX[k].name + ' ' + EX[k].main.join(' ') + ' ' + EX[k].gear).toLowerCase().includes(q)).sort((a, b) => !!EX[b].pose - !!EX[a].pose); }
function cards() { $('#list').innerHTML = found().map(k => `<button class="mv box" data-a="${picking ? 'take' : 'guide'}" data-k="${k}">${EX[k].pose ? `<canvas data-still="${k}"></canvas>` : `<p class="sub">${esc(EX[k].steps[0] || 'Your own exercise')}</p>`}<div><h2>${esc(EX[k].name)}</h2><span class="sub">${EX[k].gear}</span></div></button>`).join('') + `<button class="mv box plus" data-a="newx"><b>+</b>Your own exercise</button>`; drawStill(); }
function moves() {
  $('#moves').innerHTML = `<div class="top">${picking ? '<button class="btn" data-a="nopick">Cancel</button>' : ''}<div class="pills">${['All', ...GROUPS, ...(Object.values(D.custom).some(c => !c.gone) ? ['Mine'] : [])].map(g => `<button class="pill ${g === group ? 'on spin' : ''}" data-a="group" data-g="${g}">${g}</button>`).join('')}</div><input id="q" type="search" placeholder="${picking ? 'Pick one to add' : 'Search'}" aria-label="Search exercises" value="${esc(query)}" autocomplete="off"></div><div id="list"></div>`; cards();
}
function newExercise() { sheet(`<h1>Your own exercise</h1><input id="xn" maxlength="40" placeholder="Name" aria-label="Name" autofocus autocomplete="off"><div class="picks" id="xg">${GROUPS.map((g, i) => `<button class="pill ${i ? '' : 'on'}" data-a="one">${g}</button>`).join('')}</div><div class="picks" id="xe">${GEARS.map((g, i) => `<button class="pill ${i ? '' : 'on'}" data-a="one">${g}</button>`).join('')}</div><div class="foot"><button class="btn" data-a="close">Cancel</button><button class="go" data-a="yes">Save exercise</button></div>`, () => {
  const n = $('#xn').value.trim(); if (!n) { $('#xn').focus(); $('#xn').placeholder = 'Type a name first'; return true; } const k = 'my' + Date.now(); D.custom[k] = { name: n, group: $('#xg .on').textContent, gear: $('#xe .on').textContent, time: 0 }; syncCustom(); save(); if (picking) take(k); else { group = 'Mine'; query = ''; moves(); } }, 1); }
function take(k) { const p = picking; picking = null; if (p === 'live') { D.live.items.push(newItem(k)); D.live.cur = D.live.items.length - 1; editing = -1; save(); go('work'); } else { draft.items.push(it(k, 3, EX[k].time ? 45 : 10)); go('edit'); } }
function openGuide(k, back) { guide = k; guideBack = back; gt = 0; paused = false; speed = 1; go('guide'); }
function guidePage() {
  const e = EX[guide], h = history_(guide);
  $('#guide').innerHTML = `<div class="fig box"><button class="btn" data-a="back">Back</button>${e.pose ? '<button class="btn slow" data-a="slow">Slow motion</button><button class="btn pause" data-a="pause">Pause</button><canvas id="gfig"></canvas><div class="cue" id="gcue"><b></b><span></span></div>' : `<p class="soon sub">${e.mine ? 'Your own exercise' : 'No moving guide for this one yet. Follow the steps on the right.'}</p>`}</div>
    <div class="r"><h1>${esc(e.name)}</h1><p class="m">Works your <b>${e.main.join(' and ').toLowerCase()}</b>.${e.also.length ? ' Also ' + e.also.join(', ').toLowerCase() + '.' : ''}</p><div class="sc"><ol id="gsteps">${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${e.avoid ? `<p class="av">${esc(e.avoid)}</p>` : ''}${h.length ? `<p class="m">Your best: <b>${setText(guide, bestOf(guide))}</b></p>` : ''}</div>${e.mine ? '<button class="btn" data-a="delx">Delete exercise</button>' : ''}${guideBack === 'work' ? '' : `<button class="go" data-a="addx">${D.live ? 'Add to this workout' : 'Add to a routine'}</button>`}</div>`;
}

// ---- routine editor ----
function openEdit(i) { draft = i < 0 ? { i, name: '', items: [] } : { i, ...JSON.parse(JSON.stringify(D.routines[i])) }; go('edit'); }
function edit() {
  $('#edit').innerHTML = `<header><button class="btn" data-a="canceledit">Cancel</button><input id="rn" maxlength="40" placeholder="Routine name" aria-label="Routine name" value="${esc(draft.name)}" autocomplete="off">${draft.i >= 0 ? '<button class="btn" data-a="delr">Delete</button>' : ''}<button class="go" data-a="saver">Save routine</button></header>
    <div class="elist">${draft.items.map((x, i) => `<div class="box er"><span class="nm">${esc(EX[x.ex].name)}</span><span class="mini"><button data-a="es" data-i="${i}" data-d="-1" aria-label="Fewer sets">−</button><b class="n">${x.sets}</b><button data-a="es" data-i="${i}" data-d="1" aria-label="More sets">+</button><small>sets</small></span><span class="mini"><button data-a="er" data-i="${i}" data-d="-1" aria-label="Fewer">−</button><b class="n">${x.reps}</b><button data-a="er" data-i="${i}" data-d="1" aria-label="More">+</button><small>${EX[x.ex].time ? 'secs' : 'reps'}</small></span><button class="btn sq" data-a="eu" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Move up">↑</button><button class="btn sq" data-a="ex" data-i="${i}" aria-label="Remove">✕</button></div>`).join('')}<button class="box er plus" data-a="picke"><b>+</b>Add exercise</button></div>`;
}

// ---- progress ----
function prog() {
  const ks = [...new Set(D.log.slice().reverse().flatMap(w => w.items.map(x => x.ex)))]; if (!ks.includes(chartEx)) chartEx = ks[0] || '';
  if (!chartEx) { $('#prog').innerHTML = '<div class="blank"><p>Your lifts and past workouts show up here after your first workout.</p><button class="go" data-go="work">Pick a workout</button></div>'; return; }
  const all = history_(chartEx), h = all.slice(-8), f = h.some(q => q.top[0]) ? 0 : 1, val = q => q.top[f], lo = Math.min(...h.map(val)), hi = Math.max(...h.map(val)), W = 520, X = i => h.length === 1 ? W / 2 : 28 + i * (W - 56) / (h.length - 1), Y = v => hi === lo ? 110 : 168 - (v - lo) / (hi - lo) * 116, p = h.map((q, i) => X(i) + ',' + Y(val(q))).join(' '), b = bestOf(chartEx), bi = h.reduce((m, q, i) => m < 0 || val(q) > val(h[m]) ? i : m, -1), t = EX[chartEx].time, lab = v => f ? v : show(v), gain = b[f] - all[0].top[f];
  $('#prog').innerHTML = `<div class="top"><div class="pills">${ks.map(k => `<button class="pill ${k === chartEx ? 'on spin' : ''}" data-a="chart" data-k="${k}">${esc(EX[k].name)}</button>`).join('')}</div></div>
    <div class="chart box"><div class="big">${f ? b[1] + (t ? ' s' : ' reps') : show(b[0]) + ' ' + D.unit}</div><p class="sub">Your best${gain > .01 ? `, up ${f ? gain : show(gain) + ' ' + D.unit} since you started` : ' so far'}</p><svg viewBox="0 0 ${W} 216"><defs><linearGradient id="f" x2="0" y2="1"><stop stop-color="#e3bd6c" stop-opacity=".28"/><stop offset="1" stop-color="#e3bd6c" stop-opacity="0"/></linearGradient></defs>${h.length > 1 ? `<polygon points="${X(0)},184 ${p} ${X(h.length - 1)},184" fill="url(#f)"/><polyline id="line" points="${p}" fill="none" stroke="#e3bd6c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<line x1="8" x2="${W - 8}" y1="184" y2="184" stroke="#3d3b37"/>${h.map((q, i) => `<circle cx="${X(i)}" cy="${Y(val(q))}" r="5" fill="#161616" stroke="#e3bd6c" stroke-width="2.500"/><text x="${X(i)}" y="205" fill="#bab5aa" font-size="13" text-anchor="middle">${new Date(q.at).toLocaleDateString('en', { day: 'numeric', month: 'short' })}</text>${i === bi ? `<image href="crown.png" x="${X(i) - 20}" y="${Y(val(q)) - 44}" width="40" height="40"/>` : `<text x="${X(i)}" y="${Y(val(q)) - 13}" fill="#fff" font-size="15" text-anchor="middle">${lab(val(q))}</text>`}`).join('')}</svg></div>
    <div class="hist">${D.log.map((w, i) => `<button class="box hw" data-a="past" data-i="${i}"><b>${esc(w.name)}</b><span class="sub">${day(w.start)}, ${many(w.items.reduce((s, x) => s + x.sets.length, 0), 'set')}</span></button>`).reverse().slice(0, 100).join('')}</div>`;
}
function past(i) { const w = D.log[i]; sheet(`<h1>${esc(w.name)}</h1><p class="sub">${day(w.start)}, ${Math.max(1, Math.round((w.end - w.start) / 60000))} min</p><div class="lines">${w.items.map(x => `<div><b>${esc(EX[x.ex].name)}</b><span class="n">${x.sets.map(s => setText(x.ex, s)).join(', ')}</span></div>`).join('')}</div><div class="foot"><button class="btn" data-a="delw" data-i="${i}">Delete</button><button class="go" data-a="close">Done</button></div>`, null, 1); }

// ---- settings ----
function settings() {
  const row = (t, s, c) => `<div class="box sr"><div><b>${t}</b><span class="sub">${s}</span></div>${c}</div>`, tog = (k, on) => `<button class="tog ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${({ sound: 'Rest sound', awake: 'Keep screen on', clank: 'Opening sound' })[k]}" data-a="tog" data-k="${k}"><i></i></button>`, st = (a, v) => `<span class="mini"><button data-a="${a}" data-d="-1" aria-label="Less">−</button><b class="n">${v}</b><button data-a="${a}" data-d="1" aria-label="More">+</button></span>`;
  $('#set').innerHTML = `<header><h1>Settings</h1></header><div class="srs">${row('Weight unit', 'Your past weights convert too', `<span class="mini"><button class="pill ${D.unit === 'kg' ? 'on' : ''}" data-a="unit" data-u="kg">kg</button><button class="pill ${D.unit === 'lbs' ? 'on' : ''}" data-a="unit" data-u="lbs">lbs</button></span>`)}${row('Rest time', 'Starts after each set', st('resttime', clock(D.rest)))}${row('Weekly goal', 'Workouts per week', st('goal', D.goal))}${row('Rest sound', 'Beeps when rest is over', tog('sound', D.sound))}${row('Opening sound', 'Steel plates hitting the bar', `<span class="mini"><button class="btn" data-a="replay">Play</button>${tog('clank', D.clank)}</span>`)}${row('Keep screen on', 'While you work out', tog('awake', D.awake))}${row('Backup', D.log.length ? many(D.log.length, 'workout') + ' saved on this phone' : 'Nothing to back up yet', '<span class="mini"><button class="btn" data-a="export">Save file</button><button class="btn" data-a="import">Restore</button></span>')}${installable ? row('Install the app', 'Full screen and sideways', '<button class="go small" data-a="install">Install</button>') : ''}${row('Erase everything', "This can't be undone", '<button class="btn" data-a="erase">Erase</button>')}</div><input type="file" id="file" accept=".json,application/json" hidden>`;
}
async function exportFile() { const name = 'impact-gym-backup-' + new Date().toISOString().slice(0, 10) + '.json', a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D)], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Saved to your Downloads'); }
async function importFile(f) { let d = null; try { d = clean(JSON.parse(await f.text())); } catch (e) { } if (!d) return toast("That file isn't an Impact - Gym backup"); ask('Restore this backup?', `It has ${many(d.log.length, 'workout')}. It replaces everything in the app now.`, 'Restore', () => { D = d; syncCustom(); save(); go('home'); toast('Backup restored'); }); }

// ---- phone things ----
let installable = null, lock = null, audio = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installable = e; if (cur === 'set') settings(); }); addEventListener('appinstalled', () => { installable = null; if (cur === 'set') settings(); });
async function wake() { if (!D.awake || !D.live || lock || !navigator.wakeLock || document.hidden) return; try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => lock = null); } catch (e) { } }
function sleepOk() { if (lock) lock.release(); }
function beep() { if (!audio) return; const t = audio.currentTime; [0, .22, .44].forEach((d, i) => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.4, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .18); o.connect(g).connect(audio.destination); o.start(t + d); o.stop(t + d + .2); }); }
document.addEventListener('visibilitychange', wake);

// ---- moving around ----
const PAGES = { home, work, moves, guide: guidePage, prog, set: settings, edit };
function go(id) { if (id !== 'moves' && id !== 'edit') picking = null; closeSheet(); cur = id; editing = -1; PAGES[id](); $$('.page').forEach(p => p.classList.toggle('on', p.id === id)); const t = id === 'guide' ? (guideBack === 'work' ? 'work' : 'moves') : id === 'edit' || (id === 'moves' && picking) ? 'work' : id; $$('nav button').forEach(b => { const on = b.dataset.go === t; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); if (on) $('#mark').style.top = b.offsetTop + 'px'; }); }
// The phone's back button closes what is open first, then goes Home, then leaves
addEventListener('popstate', () => { if ($('#sheet').classList.contains('on')) closeSheet(); else if ($('#rest').classList.contains('on')) stopRest(); else if (cur === 'guide') go(guideBack); else if (cur === 'edit' || picking) { const p = picking; picking = null; go(p === 'edit' ? 'edit' : 'work'); } else if (cur !== 'home') go('home'); else { history.back(); return; } history.pushState(1, ''); });

const ACT = {
  close: closeSheet, yes: () => { const f = sheetDo; if (f && f() === true) return; if (sheetDo === f) closeSheet(); }, key: d => padKey(d.n), none: () => { },
  start: () => begin(nextRoutine(), D.next), begin: d => begin(D.routines[+d.i], +d.i), empty: () => begin(null, -1), edit: d => openEdit(+d.i), newr: () => openEdit(-1),
  prev: () => { D.live.cur--; editing = -1; save(); work(); }, nextx: () => { D.live.cur++; editing = -1; save(); work(); }, nexto: () => { const l = L_(), n = l.items.findIndex((q, i) => i > l.cur && q.sets.length < q.plan); l.cur = n >= 0 ? n : l.items.findIndex(q => q.sets.length < q.plan); save(); work(); },
  jump: () => sheet(`<h1>${esc(L_().name)}</h1><div class="lines">${L_().items.map((x, i) => `<div><button class="jump ${i === L_().cur ? 'on' : ''}" data-a="to" data-i="${i}">${esc(EX[x.ex].name)}</button><span class="n">${x.sets.length} of ${x.plan}</span><button class="btn sq" data-a="drop" data-i="${i}" aria-label="Remove">✕</button></div>`).join('')}</div><div class="foot"><button class="go" data-a="close">Done</button></div>`, null, 1),
  to: d => { D.live.cur = +d.i; editing = -1; save(); closeSheet(); work(); }, drop: d => { const l = L_(), i = +d.i, go_ = () => { l.items.splice(i, 1); if (l.cur > i || l.cur >= l.items.length) l.cur = Math.max(0, l.cur - 1); editing = -1; save(); work(); closeSheet(); }; l.items[i].sets.length ? ask('Remove this exercise?', many(l.items[i].sets.length, 'finished set') + ' will be lost.', 'Remove', go_) : go_(); },
  pickx: () => { picking = 'live'; group = 'All'; query = ''; go('moves'); }, picke: () => { draft.name = $('#rn').value; picking = 'edit'; group = 'All'; query = ''; go('moves'); }, nopick: () => { const p = picking; picking = null; go(p === 'live' ? 'work' : 'edit'); }, take: d => take(d.k),
  kg: d => change('kg', +d.d), reps: d => change('reps', +d.d), pad: d => pad(d.f), finish: finishSet, end: endWorkout, more: () => { const x = item(); x.plan = Math.min(30, Math.max(x.plan, x.sets.length) + 1); save(); work(); },
  sel: d => { const i = +d.i, x = item(); if (editing === i) editing = -1; else { editing = i; x.edit = { kg: x.sets[i][0], reps: x.sets[i][1] }; } work(); }, saveset: () => { const x = item(); x.sets[editing] = [x.edit.kg, x.edit.reps]; editing = -1; save(); work(); }, delset: () => { item().sets.splice(editing, 1); editing = -1; save(); work(); },
  t: d => { const l = L_(); if (!l) return; l.rest = Math.max(Date.now() + 500, l.rest + d.n * 1000); l.len = Math.max(l.len, (l.rest - Date.now()) / 1000); save(); }, skip: () => stopRest(),
  group: d => { group = d.g; moves(); }, newx: newExercise, one: (d, b) => { [...b.parentNode.children].forEach(c => c.classList.toggle('on', c === b)); }, guide: d => openGuide(d.k, cur), back: () => go(guideBack), slow: (d, b) => { speed = speed === 1 ? .4 : 1; b.textContent = speed === 1 ? 'Slow motion' : 'Normal speed'; }, pause: (d, b) => { paused = !paused; b.textContent = paused ? 'Play' : 'Pause'; },
  addx: () => { if (D.live) { picking = 'live'; take(guide); toast(EX[guide].name + ' added'); } else sheet(`<h1>Add to which routine?</h1><div class="picks">${D.routines.map((r, i) => `<button class="btn tall" data-a="toR" data-i="${i}">${esc(r.name)}</button>`).join('') || '<p class="sub">Make a routine first, in Workout.</p>'}</div><div class="foot"><button class="btn" data-a="close">Cancel</button></div>`); },
  toR: d => { const r = D.routines[+d.i]; r.items.push(it(guide, 3, EX[guide].time ? 45 : 10)); save(); closeSheet(); toast(`Added to ${r.name}`); }, delx: () => ask('Delete this exercise?', 'Workouts you already saved keep it.', 'Delete', () => { const used = D.log.some(w => w.items.some(x => x.ex === guide)) || (D.live && D.live.items.some(x => x.ex === guide)); if (used) D.custom[guide].gone = 1; else delete D.custom[guide]; D.routines.forEach(r => r.items = r.items.filter(x => x.ex !== guide)); syncCustom(); group = 'All'; save(); go('moves'); }),
  es: d => { const x = draft.items[+d.i]; x.sets = Math.max(1, Math.min(12, x.sets + +d.d)); keepName(); }, er: d => { const x = draft.items[+d.i]; x.reps = Math.max(1, Math.min(3600, x.reps + d.d * (EX[x.ex].time ? 5 : 1))); keepName(); }, eu: d => { const i = +d.i, a = draft.items;[a[i - 1], a[i]] = [a[i], a[i - 1]]; keepName(); }, ex: d => { draft.items.splice(+d.i, 1); keepName(); },
  canceledit: () => go('work'), saver: () => { const n = $('#rn').value.trim(); if (!n) { $('#rn').focus(); return toast('Give the routine a name first'); } const r = { name: n, items: draft.items }; if (draft.i < 0) D.routines.push(r); else D.routines[draft.i] = r; save(); go('work'); toast('Routine saved'); }, delr: () => ask('Delete this routine?', 'Workouts you already saved stay in Progress.', 'Delete', () => { D.routines.splice(draft.i, 1); if (D.next > draft.i) D.next--; if (D.next >= D.routines.length) D.next = 0; save(); go('work'); }),
  chart: d => { chartEx = d.k; prog(); }, past: d => past(+d.i), delw: d => ask('Delete this workout?', "This can't be undone.", 'Delete', () => { D.log.splice(+d.i, 1); weekSeen = -1; save(); prog(); }),
  unit: d => { D.unit = d.u; if (D.live) D.live.items.forEach(x => { if (!x.sets.length && !lastSets(x.ex)) x.kg = firstKg(x.ex); }); save(); settings(); }, resttime: d => { D.rest = Math.max(15, Math.min(600, D.rest + d.d * 15)); save(); settings(); }, goal: d => { D.goal = Math.max(1, Math.min(7, D.goal + +d.d)); save(); settings(); }, tog: d => { D[d.k] = !D[d.k]; save(); settings(); D.awake ? wake() : sleepOk(); },
  replay: () => opening.run(audio, !D.clank), export: exportFile, import: () => $('#file').click(), erase: () => ask('Erase everything?', 'All your workouts, routines and settings will be gone. Save a backup first if you might want them.', 'Erase', () => { D = START(); syncCustom(); weekSeen = -1; save(); go('home'); }), install: async () => { if (installable) { installable.prompt(); await installable.userChoice; installable = null; settings(); } }
};
function keepName() { draft.name = $('#rn').value; const y = $('.elist').scrollTop; edit(); $('.elist').scrollTop = y; }
document.addEventListener('click', e => {
  if (!audio && window.AudioContext) audio = new AudioContext(); else if (audio && audio.state === 'suspended') audio.resume();
  if (e.target.closest('#open')) return opening.stop(); if (e.target.id === 'sheet') return closeSheet();
  const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.go) go(b.dataset.go); else if (b.dataset.a) ACT[b.dataset.a](b.dataset, b);
});
document.addEventListener('input', e => { if (e.target.id === 'q') { query = e.target.value; cards(); } });
document.addEventListener('change', e => { if (e.target.id === 'file' && e.target.files[0]) { importFile(e.target.files[0]); e.target.value = ''; } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); if (e.key === 'Escape') closeSheet(); });
// Holding + or − keeps changing the number
let holdT = 0; const stopHold = () => { clearTimeout(holdT); holdT = 0; };
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-a=kg],[data-a=reps]'); if (!b) return; const { a, d } = b.dataset; let n = 0; const rep = () => { change(a, +d); holdT = setTimeout(rep, ++n > 12 ? 45 : 110); }; holdT = setTimeout(rep, 450); });
['pointerup', 'pointercancel', 'blur'].forEach(x => addEventListener(x, stopHold)); document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); });

// ---- every frame ----
function cue(id, r) { const e = $('#' + id); if (e && e.dataset.k !== r.cue) { e.dataset.k = r.cue; e.children[0].textContent = r.cue; e.children[1].textContent = r.breath; } }
function drawStill() { $$('canvas[data-still]').forEach(c => drawFigure(c, EX[c.dataset.still], EX[c.dataset.still].still)); }
let last = 0;
function frame(now) {
  requestAnimationFrame(frame); if (opening.on) { last = now; return; } const dt = Math.min(.1, (now - last) / 1000); last = now; if (!paused) gt += dt * speed; const l = D.live;
  if (l && l.rest) { const s = (l.rest - Date.now()) / 1000; if (s <= 0) { const late = s < -5; stopRest(!late); } else { if (!$('#rest').classList.contains('on') && cur === 'work' && item()) openRest(); $('#sec').textContent = clock(Math.ceil(s)); $('#arc').style.strokeDashoffset = 942.5 * (1 - Math.min(1, s / l.len)); if ($('#rest').classList.contains('on')) return; } }
  if (cur === 'guide' && EX[guide].pose) { const r = repAt(EX[guide], gt); drawFigure($('#gfig'), EX[guide], r.t, r.work); cue('gcue', r); [...$('#gsteps').children].forEach((q, i) => q.classList.toggle('on', i === r.step)); }
  $$('.page.on canvas[data-fig]').forEach(c => { const x = EX[c.dataset.fig], r = repAt(x, now / 1000); drawFigure(c, x, r.t, r.work); if (c.dataset.cue) cue(c.dataset.cue, r); });
  const c = cur === 'work' && l && $('#clock'); if (c) { const s = (Date.now() - l.start) / 1000, t = s < 3600 ? clock(s) : Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0'); if (c.textContent !== t) c.textContent = t; }
}
// One layout, 408 tall, stretched to the width of the phone
function fit() { const w = innerWidth, h = innerHeight, k = Math.min(h / 408, w / 780); window.stageScale = Math.max(1, k); const s = $('#app').style; s.width = w / k + 'px'; s.height = Math.min(h / k, 460) + 'px'; s.transform = `scale(${k})`; s.top = Math.max(0, (h - Math.min(h / k, 460) * k) / 2) + 'px'; $('#turn').classList.toggle('on', h > w); if (cur === 'moves') drawStill(); }

TABS.forEach(([id, n]) => $('nav').insertAdjacentHTML('beforeend', `<button data-go="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>${n}</button>`));
load(); addEventListener('resize', fit); fit(); go(D.live ? 'work' : 'home'); history.pushState(1, ''); wake(); requestAnimationFrame(frame);
if (!D.live) { if (D.clank && window.AudioContext) audio = new AudioContext(); opening.run(audio, !D.clank); } if (broken) toast('Your saved data was damaged, so the app started fresh');
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
if (navigator.serviceWorker && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
