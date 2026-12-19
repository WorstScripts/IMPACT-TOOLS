// The moving exercise figure. Side view, facing right, in metres. Each exercise gives a few body positions;
// knees and elbows are worked out from real limb lengths, so feet and hands stay where they should.
const L = { shin: .43, thigh: .44, torso: .5, arm: .3, fore: .27 };
const mix = (a, b, t) => a + (b - a) * t, pt = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
const ease = t => t * t * (3 - 2 * t);
function joint(a, c, l1, l2, side) {
  let dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 1e-6; const ux = dx / d, uy = dy / d; d = Math.min(d, l1 + l2 - .002);
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return { mid: [a[0] + ux * x - uy * h * side, a[1] + uy * x + ux * h * side], end: [a[0] + ux * d, a[1] + uy * d] };
}
const lean = (hip, deg) => { const r = deg * Math.PI / 180; return [hip[0] + L.torso * Math.sin(r), hip[1] + L.torso * Math.cos(r)]; };

// t: 0 = start of the lift, 1 = the far end of it
const EX = {
  bench: {
    name: 'Bench press', group: 'Chest', gear: 'Barbell', main: ['Chest'], also: ['Triceps', 'Front shoulders'], on: { chest: 1, tri: .55, delt: .55 }, view: [-1, .85, 0, 1.36], still: .75, load: 60,
    pose: t => { const hip = [.06, .53], sh = [-.44, .53]; return { hip, sh, ankle: [.5, .08], hand: pt([-.43, 1.08], [-.33, .69], t), head: [-.65, .56], prop: 'bar', pads: [[[-.72, .39], [.14, .39]]], legs: [[-.6, .35], [.04, .35]] }; },
    reps: [[2, 0, 1, 1, 'Lower it slowly', 'Breathe in'], [.3, 1, 1, 1, 'Touch your chest', ''], [1.1, 1, 0, 2, 'Press it up', 'Breathe out'], [.5, 0, 0, 0, 'Arms straight', '']],
    steps: ['Lie down with your eyes under the bar and both feet flat.', 'Lower the bar to the middle of your chest.', 'Press up until your arms are straight.'], avoid: "Don't bounce the bar off your chest."
  },
  squat: {
    name: 'Squat', group: 'Legs', gear: 'Barbell', main: ['Quads', 'Glutes'], also: ['Hamstrings', 'Lower back'], on: { quad: 1, glute: 1, ham: .45, low: .4 }, view: [-.85, .85, 0, 1.82], still: .85, load: 80,
    pose: t => { const hip = pt([-.01, .948], [-.3, .48], t), sh = lean(hip, mix(6, 42, t)), bar = [sh[0] - .07, sh[1] + .05]; return { hip, sh, ankle: [0, .08], hand: bar, elbow: 1, prop: 'bar', up: .5 * t }; },
    reps: [[1.9, 0, 1, 1, 'Sit back and down', 'Breathe in'], [.25, 1, 1, 1, 'Thighs level', ''], [1.1, 1, 0, 2, 'Push the floor away', 'Breathe out'], [.5, 0, 0, 0, 'Stand tall', '']],
    steps: ['Rest the bar on your upper back, feet shoulder width apart.', 'Sit back and down until your thighs are level.', 'Push through your whole foot to stand up.'], avoid: "Don't let your heels lift or your knees fall inward."
  },
  deadlift: {
    name: 'Deadlift', group: 'Back', gear: 'Barbell', main: ['Glutes', 'Hamstrings'], also: ['Lower back', 'Upper back'], on: { glute: 1, ham: 1, low: .7, back: .45 }, view: [-.85, .85, 0, 1.82], still: .12, load: 100,
    pose: t => { const hip = pt([-.34, .56], [0, .948], t), sh = lean(hip, mix(60, 1, t)); return { hip, sh, ankle: [0, .08], hand: [mix(.13, .1, t), sh[1] - .56], prop: 'bar', up: .5 * (1 - t) }; },
    reps: [[.5, 0, 0, 0, 'Back flat, arms straight', 'Breathe in'], [1.3, 0, 1, 1, 'Push the floor away', ''], [.4, 1, 1, 1, 'Stand tall', 'Breathe out'], [1.8, 1, 0, 2, 'Hips back, lower it', '']],
    steps: ['Stand with the bar over the middle of your feet. Grip it with a flat back.', 'Push the floor away and keep the bar close to your legs.', 'Push your hips back and lower it the same way.'], avoid: "Don't round your back or jerk the bar up."
  },
  press: {
    name: 'Overhead press', group: 'Shoulders', gear: 'Barbell', main: ['Shoulders'], also: ['Triceps', 'Upper chest'], on: { delt: 1, tri: .6, chest: .3 }, view: [-.9, .9, 0, 2.24], still: .55, load: 40,
    pose: t => { const hip = [0, .948], sh = lean(hip, mix(-4, 1, t)); return { hip, sh, ankle: [0, .08], hand: pt([.15, 1.46], [.02, 1.98], t), head: [sh[0] + mix(0, .02, t), sh[1] + .2], prop: 'bar' }; },
    reps: [[.5, 0, 0, 0, 'Bar at your shoulders', 'Breathe in'], [1.2, 0, 1, 1, 'Press it overhead', 'Breathe out'], [.4, 1, 1, 1, 'Arms straight', ''], [1.8, 1, 0, 2, 'Lower it slowly', 'Breathe in']],
    steps: ['Hold the bar at your shoulders and tighten your stomach.', 'Press straight up until your arms are straight.', 'Lower it back to your shoulders.'], avoid: "Don't lean back to push the bar up."
  },
  curl: {
    name: 'Biceps curl', group: 'Arms', gear: 'Dumbbells', main: ['Biceps'], also: ['Forearms'], on: { bi: 1, fore: .5 }, view: [-.8, .8, 0, 1.82], still: .6, load: 12,
    pose: t => { const hip = [0, .948], sh = lean(hip, 1), a = mix(-84, 58, t) * Math.PI / 180, el = [sh[0] + .02, sh[1] - L.arm]; return { hip, sh, ankle: [0, .08], el, hand: [el[0] + L.fore * Math.cos(a), el[1] + L.fore * Math.sin(a)], prop: 'db' }; },
    reps: [[1, 0, 1, 1, 'Curl it up', 'Breathe out'], [.35, 1, 1, 1, 'Squeeze', ''], [1.9, 1, 0, 2, 'Lower it slowly', 'Breathe in'], [.3, 0, 0, 0, 'Arms long', '']],
    steps: ['Stand tall with your elbows by your sides.', 'Curl the weight up without moving your elbows.', 'Lower it slowly until your arms are straight.'], avoid: "Don't swing your body to lift it."
  },
  pullup: {
    name: 'Pull-up', group: 'Back', gear: 'Bodyweight', main: ['Lats'], also: ['Biceps', 'Upper back'], on: { back: 1, bi: .6, fore: .35 }, view: [-.9, .9, .1, 2.42], still: .8, load: 0,
    pose: t => { const sh = [mix(0, -.1, t), mix(1.72, 2.15, t)], hip = [sh[0] + mix(0, .1, t), sh[1] - mix(.5, .49, t)]; return { hip, sh, ankle: [hip[0] - .2, hip[1] - .74], hand: [0, 2.28], head: [sh[0] + .06, sh[1] + .2], prop: 'fixed', hang: 1 }; },
    reps: [[1.2, 0, 1, 1, 'Pull your elbows down', 'Breathe out'], [.35, 1, 1, 1, 'Chin over the bar', ''], [2, 1, 0, 2, 'Lower all the way', 'Breathe in'], [.4, 0, 0, 0, 'Hang with straight arms', '']],
    steps: ['Hang from the bar with straight arms.', 'Pull your elbows down until your chin passes the bar.', 'Lower yourself slowly, all the way.'], avoid: "Don't kick your legs to get up."
  },
  pushup: {
    name: 'Push-up', group: 'Chest', gear: 'Bodyweight', main: ['Chest'], also: ['Triceps', 'Front shoulders', 'Abs'], on: { chest: 1, tri: .6, delt: .5, abs: .4 }, view: [-1.1, 1.1, 0, 1.2], still: .55, load: 0,
    pose: t => { const an = [-.8, .13], y = mix(.62, .25, t) - an[1], len = L.shin + L.thigh + L.torso - .001, x = Math.sqrt(len * len - y * y), sh = [an[0] + x, an[1] + y], f = (L.shin + L.thigh - .001) / len; return { hip: pt(an, sh, f), sh, ankle: an, hand: [.54, .05], head: [sh[0] + .2, sh[1] + .04], prop: '', toes: 1 }; },
    reps: [[1.8, 0, 1, 1, 'Lower your chest', 'Breathe in'], [.3, 1, 1, 1, 'Just off the floor', ''], [1, 1, 0, 2, 'Push the floor away', 'Breathe out'], [.4, 0, 0, 0, 'Arms straight', '']],
    steps: ['Put your hands under your shoulders, body in one straight line.', 'Lower your chest until it nearly touches the floor.', 'Push back up in one piece.'], avoid: "Don't let your hips sag."
  }
};
for (const k in EX) EX[k].total = EX[k].reps.reduce((s, r) => s + r[0], 0);

// Where the rep is right now: how far through the lift, and which cue to show
function repAt(ex, sec) {
  if (ex.loop) { const n = Math.floor(sec / (ex.loop > 2 ? ex.loop / ex.cues.length : 3)); return { t: sec / ex.loop % 1, step: ex.cardio ? -1 : 1, cue: ex.cues[n % ex.cues.length], breath: '', work: 1 }; }
  let s = sec % ex.total;
  for (const r of ex.reps) { if (s < r[0]) return { t: mix(r[1], r[2], ease(s / r[0])), step: r[3], cue: r[4], breath: r[5], work: r[2] !== r[1] ? 1 : .7 }; s -= r[0]; }
  return { t: ex.reps[0][1], step: ex.reps[0][3], cue: ex.reps[0][4], breath: '', work: 1 };
}

function drawFigure(cv, ex, t, work = 1) {
  const dpr = Math.min(3, window.devicePixelRatio || 1) * (window.stageScale || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  const W = Math.round(w * dpr), H = Math.round(h * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), [x0, x1, y0, y1] = ex.view, S = Math.min(W / (x1 - x0), H / (y1 - y0 + .1)), ox = W / 2 - (x0 + x1) / 2 * S, oy = H - (H - (y1 - y0 + .1) * S) / 2 - .06 * S + y0 * S;
  const P = p => [ox + p[0] * S, oy - p[1] * S];
  g.clearRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round';
  const p = ex.pose(t), leg = p.knee ? { mid: p.knee, end: p.ankle } : joint(p.hip, p.ankle, L.thigh, L.shin, 1), leg2 = p.ankle2 ? joint(p.hip, p.ankle2, L.thigh, L.shin, 1) : leg, arm = p.el ? { mid: p.el, end: p.hand } : joint(p.sh, p.hand, L.arm, L.fore, p.elbow || -1), knee = leg.mid, an = leg.end, el = arm.mid, hand = arm.end, arm2 = p.hand2 ? (p.el2 ? { mid: p.el2, end: p.hand2 } : joint(p.sh, p.hand2, L.arm, L.fore, p.elbow || -1)) : arm;
  const tx = (p.sh[0] - p.hip[0]) / L.torso, ty = (p.sh[1] - p.hip[1]) / L.torso; let hd = p.head; if (!hd) { const u = p.up || 0, a = tx * (1 - u), b = ty * (1 - u) + u, n = Math.hypot(a, b); hd = [p.sh[0] + .2 * a / n + .02, p.sh[1] + .2 * b / n]; }

  const limb = (a, b, r1, r2, c) => { // a tapered limb: the outline around two circles
    const A = P(a), B = P(b), q = Math.atan2(B[1] - A[1], B[0] - A[0]), d = Math.hypot(B[0] - A[0], B[1] - A[1]), k = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) * S / (d || 1))));
    g.beginPath(); g.arc(A[0], A[1], r1 * S, q + k, q - k + Math.PI * 2); g.arc(B[0], B[1], r2 * S, q - k, q + k); g.closePath();
    if (c === body) { const n = Math.max(r1, r2) * S, nx = -Math.sin(q) * n, ny = Math.cos(q) * n, f = nx * .6 + ny > 0 ? 1 : -1, m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], l = g.createLinearGradient(m[0] - nx * f, m[1] - ny * f, m[0] + nx * f, m[1] + ny * f); l.addColorStop(0, '#969085'); l.addColorStop(.35, '#67625a'); l.addColorStop(1, '#3b3833'); c = l; } // lit from the top left
    g.fillStyle = c; g.fill();
  };
  const dot = (a, r, c) => { const A = P(a); g.beginPath(); g.arc(A[0], A[1], r * S, 0, 7); if (c === edge) { const l = g.createRadialGradient(A[0] - r * S * .4, A[1] - r * S * .45, 0, A[0], A[1], r * S * 1.1); l.addColorStop(0, '#b3ad9f'); l.addColorStop(1, '#4e4a43'); c = l; } g.fillStyle = c; g.fill(); };
  const muscle = (a, b, side, wide, from, to, key) => { // a gold belly along one side of a limb; brighter when it works harder
    const v = ex.on[key]; if (!v) return; const d = [b[0] - a[0], b[1] - a[1]], n = Math.hypot(...d), nx = -d[1] / n * side, ny = d[0] / n * side;
    const at = (f, o) => P([a[0] + d[0] * f + nx * o, a[1] + d[1] * f + ny * o]), m = (from + to) / 2, s = at(from, wide * .12), e = at(to, wide * .12), c1 = at(mix(from, m, .45), wide * 1.25), c2 = at(mix(to, m, .45), wide * 1.2), b1 = at(m, -wide * .12);
    g.save(); g.globalAlpha = .3 + .7 * v; g.shadowColor = 'rgba(240,190,90,' + v * work * .75 + ')'; g.shadowBlur = .09 * S; const f = g.createLinearGradient(...at(m, wide), ...at(m, -wide * .2)); f.addColorStop(0, '#ffe9b4'); f.addColorStop(.45, '#e3bd6c'); f.addColorStop(1, '#8d6c34');
    g.fillStyle = f; g.beginPath(); g.moveTo(...s); g.bezierCurveTo(...c1, ...c2, ...e); g.quadraticCurveTo(...b1, ...s); g.fill(); g.restore();
  };
  const far = q => [q[0] + .05, q[1] + .018], body = '#57534c', shade = '#2b2926', edge = '#6a655c';
  const aim = (a, d, c) => limb(a, ang(a, .17, d), .038, .023, c);
  const foot = (a, c) => p.foot != null ? aim(a, p.foot, c) : p.toes ? limb(a, [a[0] + .03, a[1] - .1], .036, .026, c) : p.tip ? limb(a, [a[0] + .16 - (a[1] - .08) * .3, .032], .04, .024, c) : p.point ? limb(a, [a[0] + (a[1] - knee[1]) * -.3 + .02, a[1] + (a[0] - knee[0]) * .3], .038, .022, c) : p.hang ? limb(a, [a[0] + .03, a[1] - .14], .036, .022, c) : (limb([a[0] - .05, a[1] - .045], [a[0] + .17, a[1] - .055], .036, .022, c), dot([a[0], a[1] - .015], .042, c));

  // floor and bench
  if (!p.hang) { const f = g.createLinearGradient(0, 0, W, 0); f.addColorStop(0, 'transparent'); f.addColorStop(.5, 'rgba(227,189,108,.5)'); f.addColorStop(1, 'transparent'); g.strokeStyle = f; g.lineWidth = .009 * S; g.beginPath(); g.moveTo(0, P([0, 0])[1]); g.lineTo(W, P([0, 0])[1]); g.stroke(); }
  for (const l of p.legs || []) limb(l, [l[0], .02], .016, .016, '#26231f');
  for (const q of p.pads || []) limb(q[0], q[1], q[2] || .035, q[2] || .035, '#3a352d');
  if (p.post) { limb([p.post, .02], [p.post, 2.08], .018, .018, '#26231f'); limb([p.post, 2.08], [p.cable[0], 2.08], .018, .018, '#26231f'); }
  for (const c of p.rings || []) { const C = P(c); g.fillStyle = '#1b1916'; g.strokeStyle = '#5d5138'; g.lineWidth = .02 * S; g.beginPath(); g.arc(C[0], C[1], c[2] * S, 0, 7); g.fill(); g.stroke(); dot(c, .025, '#5d5138'); }
  for (const l of p.lines || []) { g.strokeStyle = '#a58a55'; g.lineWidth = .016 * S; g.beginPath(); g.moveTo(...P(l[0])); g.lineTo(...P(l[1])); g.stroke(); }
  if (p.cable) { const A = P(p.cable), B = P(hand); g.strokeStyle = '#a58a55'; g.lineWidth = .009 * S; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); dot(p.cable, .035, '#5a5040'); }

  // far side
  limb(far(p.hip), far(leg2.mid), .085, .055, shade); limb(far(leg2.mid), far(leg2.end), .055, .036, shade); p.ankle2 ? (p.foot2 != null ? aim(far(leg2.end), p.foot2, shade) : limb(far(leg2.end), [p.ankle2[0] + .14, .035], .036, .024, shade)) : foot(far(an), shade); limb(far(p.sh), far(arm2.mid), .055, .04, shade); limb(far(arm2.mid), far(arm2.end), .042, .026, shade);

  // body
  limb(p.hip, knee, .092, .058, body); limb(knee, an, .058, .038, body); foot(an, edge);
  const chest = pt(p.hip, p.sh, .72), waist = pt(p.hip, p.sh, .3); limb(p.hip, waist, .095, .085, body); limb(waist, chest, .085, .118, body); limb(chest, p.sh, .118, .075, body);
  limb(p.sh, hd, .048, .05, body); dot(hd, .092, edge);
  muscle(p.hip, p.sh, 1, .085, .02, .42, 'low'); muscle(p.hip, p.sh, 1, .125, .38, .98, 'back'); muscle(p.hip, p.sh, -1, .085, .1, .5, 'abs'); muscle(p.hip, p.sh, -1, .13, .56, 1, 'chest');
  muscle(p.hip, knee, 1, .1, .08, .95, 'quad'); muscle(p.hip, knee, -1, .09, .2, .95, 'ham'); muscle(p.hip, knee, -1, .125, -.2, .34, 'glute'); muscle(knee, an, -1, .075, .04, .66, 'calf');
  if (p.roller) { const d = [an[0] - knee[0], an[1] - knee[1]], n = Math.hypot(...d), o = p.roller; dot([an[0] - d[1] / n * .075 * o[0] - d[0] * .1, an[1] + d[0] / n * .075 * o[0] - d[1] * .1], .042, '#8d6c34'); }

  const plate = (c, r, a) => { const C = P(c); g.save(); g.globalAlpha = a; g.fillStyle = '#12110f'; g.beginPath(); g.arc(C[0], C[1], r * S, 0, 7); g.fill(); g.restore(); g.strokeStyle = '#e3bd6c'; g.lineWidth = .014 * S; g.beginPath(); g.arc(C[0], C[1], r * S, 0, 7); g.stroke(); g.globalAlpha = .45; g.lineWidth = .008 * S; g.beginPath(); g.arc(C[0], C[1], r * .7 * S, 0, 7); g.stroke(); g.globalAlpha = 1; };
  if (p.prop === 'fixed') { limb([-.62, 2.3], [.62, 2.3], .012, .012, '#4a443a'); dot(hand, .024, '#e3bd6c'); }
  if (p.prop === 'bar') plate(hand, .215, .4);

  // near arm on top
  limb(p.sh, el, .062, .044, body); limb(el, hand, .046, .028, body); dot(hand, .034, edge);
  muscle(p.sh, el, 1, .07, .22, .98, 'bi'); muscle(p.sh, el, -1, .07, .18, .95, 'tri'); muscle(el, hand, 1, .05, .05, .7, 'fore');
  if (ex.on.delt) { const D = P(p.sh), v = ex.on.delt; g.save(); g.globalAlpha = .35 + .65 * v; g.shadowColor = 'rgba(240,190,90,' + v * work * .75 + ')'; g.shadowBlur = .09 * S; const f = g.createRadialGradient(D[0] - .02 * S, D[1] - .02 * S, 0, D[0], D[1], .07 * S); f.addColorStop(0, '#ffe9b4'); f.addColorStop(.5, '#e3bd6c'); f.addColorStop(1, '#8d6c34'); g.fillStyle = f; g.beginPath(); g.arc(D[0], D[1], .068 * S, 0, 7); g.fill(); g.restore(); }
  if (p.prop === 'bar') dot(hand, .02, '#ffe9b4');
  if (p.prop === 'grip') dot(hand, .03, '#e3bd6c');
  if (p.prop === 'kb') { const a = Math.atan2(hand[1] - p.sh[1], hand[0] - p.sh[0]), c = [hand[0] + Math.cos(a) * .13, hand[1] + Math.sin(a) * .13]; limb(hand, c, .028, .05, '#b99a58'); dot(c, .085, '#e3bd6c'); }
  if (p.prop === 'db') { plate(hand, .085, 1); dot(hand, .03, '#e3bd6c'); }
  if (p.cable) limb([hand[0] - .03, hand[1] + .012], [hand[0] + .05, hand[1] - .012], .014, .014, '#e3bd6c');
  if (p.prop === 'bell') { const a = Math.atan2(hand[1] - el[1], hand[0] - el[0]) + Math.PI / 2, o = [Math.cos(a) * .09, Math.sin(a) * .09], A = [hand[0] - o[0], hand[1] - o[1]], B = [hand[0] + o[0], hand[1] + o[1]]; limb(A, B, .013, .013, '#b99a58'); for (const q of [A, B]) limb([q[0] - o[0] * .25, q[1] - o[1] * .25], [q[0] + o[0] * .25, q[1] + o[1] * .25], .052, .052, '#e3bd6c'); }
}
