// Everything you log, kept on this phone. Weights are stored in kg and shown in the unit you picked.
const KEY = 'impact-gym';
const it = (ex, sets, reps) => ({ ex, sets, reps });
const START = () => ({
  v: 1, unit: 'kg', rest: 90, goal: 4, sound: true, clank: true, awake: true, next: 0, log: [], live: null, custom: {},
  routines: [
    { name: 'Push day', items: [it('bench', 4, 8), it('press', 3, 8), it('incline', 3, 10), it('pushdown', 3, 12), it('pushup', 2, 15)] },
    { name: 'Pull day', items: [it('row', 4, 8), it('pulldown', 3, 10), it('rdl', 3, 8), it('curl', 3, 12), it('hammer', 2, 12)] },
    { name: 'Leg day', items: [it('squat', 4, 8), it('lunge', 3, 10), it('legcurl', 3, 12), it('calf', 4, 12), it('plank', 3, 45)] }
  ]
});

// Accept only data this app can use, so a damaged or unrelated backup can't break it
function clean(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.routines) || !Array.isArray(d.log)) return null;
  const s = START(), num = (v, lo, hi, or) => Number.isFinite(+v) && v !== null && v !== '' ? Math.min(hi, Math.max(lo, +v)) : or, str = (v, or) => String(v == null || v === '' ? or : v).slice(0, 40);
  const custom = {}; for (const [k, c] of Object.entries(d.custom && typeof d.custom === 'object' ? d.custom : {})) if (/^my\d+$/.test(k) && c) custom[k] = { name: str(c.name, 'My exercise'), group: GROUPS.includes(c.group) ? c.group : 'Arms', gear: GEARS.includes(c.gear) ? c.gear : 'Machine', time: c.time ? 1 : 0, gone: c.gone ? 1 : 0 };
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k), ok = k => (own(EX, k) && !EX[k].mine) || own(custom, k), set = a => { const r = [num(a && a[0], 0, 1000, 0), Math.round(num(a && a[1], 1, 36000, 1))], l = num(a && a[2], 0, 100, 0); if (l) r.push(l); return r; }, sets = a => (Array.isArray(a) ? a : []).slice(0, 30).map(set);
  const items = a => (Array.isArray(a) ? a : []).filter(x => x && ok(x.ex)).slice(0, 40);
  const out = { ...s, custom, unit: d.unit === 'lbs' ? 'lbs' : 'kg', rest: num(d.rest, 15, 600, 90), goal: Math.round(num(d.goal, 1, 7, 4)), sound: d.sound !== false, clank: d.clank !== false, awake: d.awake !== false };
  out.routines = d.routines.filter(r => r && r.items).slice(0, 30).map(r => ({ name: str(r.name, 'Workout'), items: items(r.items).map(x => ({ ex: x.ex, sets: Math.round(num(x.sets, 1, 12, 3)), reps: Math.round(num(x.reps, 1, 36000, 10)) })) }));
  out.next = out.routines.length ? Math.round(num(d.next, 0, 999, 0)) % out.routines.length : 0;
  out.log = d.log.filter(w => w && Number.isFinite(+w.start)).map(w => ({ start: +w.start, end: num(w.end, +w.start, +w.start + 864e5, +w.start), name: str(w.name, 'Workout'), items: items(w.items).map(x => ({ ex: x.ex, sets: sets(x.sets) })).filter(x => x.sets.length) })).filter(w => w.items.length).sort((a, b) => a.start - b.start);
  const l = d.live; if (l && Number.isFinite(+l.start)) { const li = items(l.items).map(x => ({ ex: x.ex, plan: Math.round(num(x.plan, 1, 30, 3)), kg: num(x.kg, 0, 1000, 0), reps: Math.round(num(x.reps, 1, 36000, 10)), lv: num(x.lv, 0, 100, 0), t0: num(x.t0, 0, 1e15, 0), sets: sets(x.sets) })); out.live = { start: +l.start, name: str(l.name, 'Workout'), from: Number.isInteger(l.from) ? l.from : -1, items: li, cur: Math.round(num(l.cur, 0, Math.max(0, li.length - 1), 0)), rest: num(l.rest, 0, 1e15, 0), len: num(l.len, 1, 3600, 90) }; }
  return out;
}

let D, broken = false;
function load() { let raw = null; try { raw = (window.Android && Android.kept()) || localStorage.getItem(KEY); D = raw ? clean(JSON.parse(raw)) : START(); } catch (e) { D = null; } if (!D) { broken = true; try { localStorage.setItem(KEY + '-damaged', raw || ''); } catch (e) { } D = START(); } syncCustom(); }
// The Android app also writes its own file right away, because web storage reaches the disk a few seconds late
function save() { try { const raw = JSON.stringify(D); if (window.Android) { if (!Android.keep(raw)) throw 0; } else localStorage.setItem(KEY, raw); return true; } catch (e) { if (window.toast) toast("Couldn't save. Your phone's storage may be full."); return false; } }

const GROUPS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Abs', 'Full body', 'Cardio', 'Stretch'], GEARS = ['Bodyweight', 'Barbell', 'Dumbbells', 'Kettlebell', 'Machine', 'Cable', 'Smith machine', 'Band', 'EZ bar', 'Trap bar', 'Landmine', 'Rings', 'Ball', 'Sled', 'Other'];
function syncCustom() { for (const k in EX) if (/^my\d+$/.test(k)) delete EX[k]; for (const k in D.custom) { const c = D.custom[k], g = c.group; EX[k] = { ...c, main: [g === 'Cardio' ? 'Heart and lungs' : g === 'Full body' || g === 'Stretch' ? 'Whole body' : g], also: [], steps: [], mine: 1, ...(g === 'Cardio' ? { cardio: 1, dist: 1, time: 1 } : g === 'Stretch' ? { time: 1 } : {}) }; } }

// ---- units ----
const LB = .45359237;
const show = kg => { const v = D.unit === 'lbs' ? kg / LB : kg; return String(Math.round(v * 100) / 100 % 1 ? (Math.abs(v * 2 - Math.round(v * 2)) < .03 ? Math.round(v * 2) / 2 : Math.round(v * 100) / 100) : Math.round(v)); };
const toKg = v => D.unit === 'lbs' ? v * LB : v;
const stepKg = k => EX[k].cardio ? (EX[k].metres || D.unit === 'kg' ? .1 : MILE / 10) : toKg(D.unit === 'lbs' ? 5 : ['Dumbbells', 'Bodyweight', 'Rings', 'Ball', 'Band', 'Other'].includes(EX[k].gear) ? 1 : EX[k].gear === 'Kettlebell' ? 2 : 2.5);
const barKg = () => toKg(D.unit === 'lbs' ? 45 : 20);
const FIRST = { Dumbbells: [5, 10], Kettlebell: [8, 20], Machine: [10, 20], Cable: [10, 20], 'Smith machine': [10, 20], 'EZ bar': [10, 25], 'Trap bar': [25, 55], Landmine: [20, 45], Sled: [20, 45] };
const firstKg = k => EX[k].cardio || EX[k].group === 'Stretch' ? 0 : EX[k].gear === 'Barbell' ? barKg() : toKg((FIRST[EX[k].gear] || [0, 0])[D.unit === 'lbs' ? 1 : 0]);
// Cardio keeps its distance (always in km) where other exercises keep the weight, and its time in seconds
const MILE = 1.609344, clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const distUnit = k => EX[k].metres ? 'm' : D.unit === 'lbs' ? 'mi' : 'km';
const val = (k, v) => !EX[k].cardio ? show(v) : String(EX[k].metres ? Math.round(v * 1000) : Math.round((D.unit === 'lbs' ? v / MILE : v) * 100) / 100);
const unVal = (k, v) => !EX[k].cardio ? toKg(v) : EX[k].metres ? v / 1000 : D.unit === 'lbs' ? v * MILE : v;
const dialText = (k, v) => EX[k].dial === 'incline' ? v + '% incline' : 'level ' + v;
const isRun = k => EX[k].time && (EX[k].cardio || EX[k].group === 'Stretch');
const planOf = k => EX[k].cardio ? [1, 1200] : EX[k].group === 'Stretch' ? [2, 30] : EX[k].time ? [3, 45] : [3, 10];
// The one number that sums up a set: its weight or distance if it has one, else its reps or time
const amount = (k, s) => s[0] ? val(k, s[0]) + ' ' + (EX[k].cardio ? distUnit(k) : D.unit) : EX[k].cardio ? clock(s[1]) + ' min' : s[1] + (EX[k].time ? ' s' : ' reps');
const setText = (k, s, full) => EX[k].cardio ? (s[0] ? val(k, s[0]) + ' ' + distUnit(k) + ', ' : '') + clock(s[1]) + (s[0] ? '' : ' min') + (full && s[2] && EX[k].dial ? ', ' + dialText(k, s[2]) : '') : EX[k].time ? (s[0] ? show(s[0]) + ' ' + D.unit + ', ' : '') + s[1] + ' s' : s[0] ? show(s[0]) + ' × ' + s[1] : s[1] + ' reps';

// ---- what you did before ----
const lastSets = k => { for (let i = D.log.length - 1; i >= 0; i--) { const x = D.log[i].items.find(q => q.ex === k); if (x) return x.sets; } return null; };
const better = (a, b, k) => !b || a[0] > b[0] + 1e-6 || (Math.abs(a[0] - b[0]) < 1e-6 && (EX[k].cardio && a[0] ? a[1] < b[1] : a[1] > b[1])); // the same distance in less time is better
const topSet = (sets, k) => sets.reduce((b, s) => better(s, b, k) ? s : b, null);
const history_ = k => D.log.map(w => { const s = w.items.filter(q => q.ex === k).flatMap(q => q.sets); return s.length ? { at: w.start, top: topSet(s, k) } : null; }).filter(Boolean);
const bestOf = k => history_(k).reduce((b, h) => better(h.top, b, k) ? h.top : b, null);
function weekStart(t = Date.now()) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); }
const thisWeek = () => D.log.filter(w => w.start >= weekStart());
