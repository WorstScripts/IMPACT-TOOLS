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
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k), ok = k => (own(EX, k) && !EX[k].mine) || own(custom, k), set = a => [num(a && a[0], 0, 1000, 0), Math.round(num(a && a[1], 1, 3600, 1))], sets = a => (Array.isArray(a) ? a : []).slice(0, 30).map(set);
  const items = a => (Array.isArray(a) ? a : []).filter(x => x && ok(x.ex)).slice(0, 40);
  const out = { ...s, custom, unit: d.unit === 'lbs' ? 'lbs' : 'kg', rest: num(d.rest, 15, 600, 90), goal: Math.round(num(d.goal, 1, 7, 4)), sound: d.sound !== false, clank: d.clank !== false, awake: d.awake !== false };
  out.routines = d.routines.filter(r => r && r.items).slice(0, 30).map(r => ({ name: str(r.name, 'Workout'), items: items(r.items).map(x => ({ ex: x.ex, sets: Math.round(num(x.sets, 1, 12, 3)), reps: Math.round(num(x.reps, 1, 3600, 10)) })) }));
  out.next = out.routines.length ? Math.round(num(d.next, 0, 999, 0)) % out.routines.length : 0;
  out.log = d.log.filter(w => w && Number.isFinite(+w.start)).map(w => ({ start: +w.start, end: num(w.end, +w.start, +w.start + 864e5, +w.start), name: str(w.name, 'Workout'), items: items(w.items).map(x => ({ ex: x.ex, sets: sets(x.sets) })).filter(x => x.sets.length) })).filter(w => w.items.length).sort((a, b) => a.start - b.start);
  const l = d.live; if (l && Number.isFinite(+l.start)) { const li = items(l.items).map(x => ({ ex: x.ex, plan: Math.round(num(x.plan, 1, 30, 3)), kg: num(x.kg, 0, 1000, 0), reps: Math.round(num(x.reps, 1, 3600, 10)), sets: sets(x.sets) })); out.live = { start: +l.start, name: str(l.name, 'Workout'), from: Number.isInteger(l.from) ? l.from : -1, items: li, cur: Math.round(num(l.cur, 0, Math.max(0, li.length - 1), 0)), rest: num(l.rest, 0, 1e15, 0), len: num(l.len, 1, 3600, 90) }; }
  return out;
}

let D, broken = false;
function load() { let raw = null; try { raw = localStorage.getItem(KEY); D = raw ? clean(JSON.parse(raw)) : START(); } catch (e) { D = null; } if (!D) { broken = true; try { localStorage.setItem(KEY + '-damaged', raw || ''); } catch (e) { } D = START(); } syncCustom(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { if (window.toast) toast("Couldn't save. Your phone's storage may be full."); return false; } }

const GROUPS = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Abs'], GEARS = ['Barbell', 'Dumbbells', 'Machine', 'Cable', 'Bodyweight'];
function syncCustom() { for (const k in EX) if (/^my\d+$/.test(k)) delete EX[k]; for (const k in D.custom) EX[k] = { ...D.custom[k], main: [D.custom[k].group], also: [], steps: [], mine: 1 }; }

// ---- units ----
const LB = .45359237;
const show = kg => { const v = D.unit === 'lbs' ? kg / LB : kg; return String(Math.round(v * 100) / 100 % 1 ? (Math.abs(v * 2 - Math.round(v * 2)) < .03 ? Math.round(v * 2) / 2 : Math.round(v * 100) / 100) : Math.round(v)); };
const toKg = v => D.unit === 'lbs' ? v * LB : v;
const stepKg = k => toKg(D.unit === 'lbs' ? 5 : EX[k].gear === 'Dumbbells' || EX[k].gear === 'Bodyweight' ? 1 : 2.5);
const barKg = () => toKg(D.unit === 'lbs' ? 45 : 20);
const firstKg = k => ({ Barbell: barKg(), Dumbbells: toKg(D.unit === 'lbs' ? 10 : 5), Machine: toKg(D.unit === 'lbs' ? 20 : 10), Cable: toKg(D.unit === 'lbs' ? 20 : 10), Bodyweight: 0 })[EX[k].gear];
const setText = (k, s) => EX[k].time ? (s[0] ? show(s[0]) + ' ' + D.unit + ', ' : '') + s[1] + ' s' : s[0] ? show(s[0]) + ' × ' + s[1] : s[1] + ' reps';

// ---- what you did before ----
const lastSets = k => { for (let i = D.log.length - 1; i >= 0; i--) { const x = D.log[i].items.find(q => q.ex === k); if (x) return x.sets; } return null; };
const better = (a, b) => !b || a[0] > b[0] + 1e-6 || (Math.abs(a[0] - b[0]) < 1e-6 && a[1] > b[1]);
const topSet = sets => sets.reduce((b, s) => better(s, b) ? s : b, null);
const history_ = k => D.log.map(w => { const s = w.items.filter(q => q.ex === k).flatMap(q => q.sets); return s.length ? { at: w.start, top: topSet(s) } : null; }).filter(Boolean);
const bestOf = k => history_(k).reduce((b, h) => better(h.top, b) ? h.top : b, null);
function weekStart(t = Date.now()) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); }
const thisWeek = () => D.log.filter(w => w.start >= weekStart());
