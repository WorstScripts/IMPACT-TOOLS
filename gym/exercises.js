// More exercises on top of the first seven in figure.js. Ones without a "pose" only have written steps for now.

// A rep that starts by lowering (bench, squat) or by lifting (curl, row)
const lowerFirst = (a, b, c, d) => [[1.9, 0, 1, 1, a, 'Breathe in'], [.3, 1, 1, 1, b, ''], [1.1, 1, 0, 2, c, 'Breathe out'], [.5, 0, 0, 0, d, '']];
const liftFirst = (a, b, c, d) => [[1.1, 0, 1, 1, a, 'Breathe out'], [.4, 1, 1, 1, b, ''], [1.9, 1, 0, 2, c, 'Breathe in'], [.4, 0, 0, 0, d, '']];
const ang = (p, len, deg) => [p[0] + len * Math.cos(deg * Math.PI / 180), p[1] + len * Math.sin(deg * Math.PI / 180)];
const like = (k, o) => { const b = EX[k], p = o.prop; return { ...b, ...o, pose: t => ({ ...b.pose(t), ...(p ? { prop: p } : {}) }) }; };

Object.assign(EX, {
  dbbench: like('bench', { name: 'Dumbbell bench press', gear: 'Dumbbells', prop: 'db', steps: ['Lie down with a dumbbell in each hand above your chest.', 'Lower them to the sides of your chest.', 'Press up until your arms are straight.'], avoid: "Don't let the dumbbells drift toward your face." }),
  incline: {
    name: 'Incline dumbbell press', group: 'Chest', gear: 'Dumbbells', main: ['Upper chest'], also: ['Front shoulders', 'Triceps'], on: { chest: 1, delt: .7, tri: .5 }, view: [-1, .85, 0, 1.6], still: .7,
    pose: t => ({ hip: [.05, .5], sh: [-.36, .787], ankle: [.5, .08], hand: pt([-.35, 1.335], [-.2, .87], t), head: [-.52, .91], prop: 'db', pads: [[[-.04, .37], [-.6, .75]], [[-.04, .36], [.2, .36]]], legs: [[-.4, .56], [.12, .33]] }),
    reps: lowerFirst('Lower them slowly', 'Beside your chest', 'Press them up', 'Arms straight'), steps: ['Set the bench to about 30 degrees and hold the dumbbells above you.', 'Lower them to the sides of your upper chest.', 'Press up until your arms are straight.'], avoid: "Don't set the bench too steep, or your shoulders take over."
  },
  closegrip: like('bench', { name: 'Close-grip bench press', group: 'Arms', main: ['Triceps'], also: ['Chest', 'Front shoulders'], on: { tri: 1, chest: .5, delt: .45 }, steps: ['Lie down and grip the bar about shoulder width.', 'Lower it to your lower chest with your elbows close to your body.', 'Press up until your arms are straight.'], avoid: "Don't grip so close that your wrists bend." }),
  dips: {
    name: 'Dips', group: 'Chest', gear: 'Bodyweight', main: ['Chest', 'Triceps'], also: ['Front shoulders'], on: { chest: .9, tri: 1, delt: .5 }, view: [-.9, .9, .1, 2.1], still: .8,
    pose: t => { const sh = pt([0, 1.66], [.1, 1.34], t), hip = [sh[0] - mix(.03, .2, t), sh[1] - mix(.499, .458, t)]; return { hip, sh, ankle: [hip[0] - .27, hip[1] - .7], hand: [.02, 1.1], up: .5, pads: [[[-.4, 1.06], [.4, 1.06], .016]], legs: [[-.36, 1.05], [.36, 1.05]], hang: 1 }; },
    reps: lowerFirst('Lower yourself slowly', 'Elbows at a right angle', 'Push yourself up', 'Arms straight'), steps: ['Hold yourself up on the bars with straight arms.', 'Lean forward a little and lower until your elbows bend to a right angle.', 'Push back up until your arms are straight.'], avoid: "Don't drop lower than your shoulders are comfortable with."
  },
  skull: {
    name: 'Skull crusher', group: 'Arms', gear: 'Dumbbells', main: ['Triceps'], also: ['Forearms'], on: { tri: 1, fore: .3 }, view: [-1, .85, 0, 1.36], still: .7,
    pose: t => { const el = [-.47, .828]; return { ...EX.bench.pose(0), el, hand: ang(el, L.fore, mix(88, 200, t)), prop: 'db' }; },
    reps: lowerFirst('Bend only your elbows', 'Beside your head', 'Straighten your arms', 'Arms straight'), steps: ['Lie down and hold the weights above your shoulders.', 'Keep your upper arms still and lower the weights beside your head.', 'Straighten your arms again.'], avoid: "Don't let your elbows move or flare out."
  },
  pushdown: {
    name: 'Triceps pushdown', group: 'Arms', gear: 'Cable', main: ['Triceps'], also: ['Forearms'], on: { tri: 1, fore: .25 }, view: [-.85, .85, 0, 2.15], still: .9,
    pose: t => { const hip = [-.03, .946], sh = lean(hip, 9), el = [sh[0], sh[1] - L.arm]; return { hip, sh, ankle: [0, .08], el, hand: ang(el, L.fore, mix(52, -78, t)), cable: [.42, 2.05], post: .5 }; },
    reps: liftFirst('Push it down', 'Arms straight', 'Let it rise slowly', 'Elbows stay still'), steps: ['Stand at the cable with your elbows by your sides.', 'Push down until your arms are straight.', 'Let the handle rise slowly without moving your elbows.'], avoid: "Don't lean your body weight onto it."
  },
  goblet: {
    name: 'Goblet squat', group: 'Legs', gear: 'Dumbbells', main: ['Quads', 'Glutes'], also: ['Abs'], on: { quad: 1, glute: .85, abs: .35 }, view: [-.85, .85, 0, 1.82], still: .85,
    pose: t => { const hip = pt([-.01, .948], [-.27, .47], t), sh = lean(hip, mix(3, 27, t)); return { hip, sh, ankle: [0, .08], hand: [sh[0] + .21, sh[1] - .1], prop: 'bell', up: .5 * t }; },
    reps: lowerFirst('Sit down between your hips', 'Thighs level', 'Push the floor away', 'Stand tall'), steps: ['Hold one dumbbell upright against your chest.', 'Sit down until your thighs are level, chest up.', 'Push through your whole foot to stand up.'], avoid: "Don't let the dumbbell pull you forward."
  },
  lunge: {
    name: 'Lunge', group: 'Legs', gear: 'Dumbbells', main: ['Quads', 'Glutes'], also: ['Hamstrings'], on: { quad: 1, glute: .9, ham: .4 }, view: [-.95, .95, 0, 1.75], still: .9,
    pose: t => { const hip = pt([-.06, .86], [-.06, .52], t), sh = lean(hip, 4); return { hip, sh, ankle: [.28, .08], ankle2: [-.5, .15], hand: [sh[0] + .02, sh[1] - .565], prop: 'bell' }; },
    reps: lowerFirst('Lower straight down', 'Back knee near the floor', 'Push through the front foot', 'Stand tall'), steps: ['Take a long step forward and keep your chest up.', 'Lower until your back knee almost touches the floor.', 'Push through your front foot to come up. Do both legs.'], avoid: "Don't let your front knee fall inward."
  },
  legext: {
    name: 'Leg extension', group: 'Legs', gear: 'Machine', main: ['Quads'], also: [], on: { quad: 1 }, view: [-.95, .95, 0, 1.5], still: .85,
    pose: t => { const hip = [-.12, .6], knee = [.32, .6], an = ang(knee, L.shin, mix(-97, -8, t)); return { hip, sh: lean(hip, -14), knee, ankle: an, hand: [-.06, .54], elbow: -1, pads: [[[-.28, .46], [.22, .46]], [[-.3, .52], [-.43, 1.05]]], legs: [[-.2, .43], [.14, .43]], roller: [1, .07], point: 1 }; },
    reps: liftFirst('Straighten your legs', 'Squeeze', 'Lower it slowly', 'Knees bent'), steps: ['Sit with your back on the pad and the roller above your feet.', 'Straighten your legs.', 'Lower the weight slowly.'], avoid: "Don't swing the weight up."
  },
  legcurl: {
    name: 'Seated leg curl', group: 'Legs', gear: 'Machine', main: ['Hamstrings'], also: [], on: { ham: 1 }, view: [-.95, .95, 0, 1.5], still: .7,
    pose: t => { const hip = [-.12, .6], knee = [.32, .6], an = ang(knee, L.shin, mix(-8, -108, t)); return { hip, sh: lean(hip, -14), knee, ankle: an, hand: [-.06, .54], pads: [[[-.28, .46], [.18, .46]], [[-.3, .52], [-.43, 1.05]]], legs: [[-.2, .43], [.1, .43]], roller: [-1, .07], point: 1 }; },
    reps: liftFirst('Pull your heels back', 'Squeeze', 'Let it rise slowly', 'Legs almost straight'), steps: ['Sit with your back on the pad and the roller behind your ankles.', 'Pull your heels back under you.', 'Let your legs straighten slowly.'], avoid: "Don't lift your hips off the seat."
  },
  thrust: {
    name: 'Hip thrust', group: 'Legs', gear: 'Barbell', main: ['Glutes'], also: ['Hamstrings'], on: { glute: 1, ham: .5 }, view: [-1, .85, 0, 1.2], still: .95,
    pose: t => { const sh = [-.42, .5], a = mix(-33, 0, t), hip = ang(sh, L.torso, a); return { hip, sh, ankle: [.47, .08], hand: [hip[0] - .03, hip[1] + .14], head: [-.6, mix(.6, .54, t)], prop: 'bar', pads: [[[-.74, .35], [-.46, .35]]], legs: [[-.7, .32], [-.5, .32]] }; },
    reps: liftFirst('Push your hips up', 'Squeeze, body level', 'Lower slowly', 'Hips down'), steps: ['Rest your upper back on a bench with the bar over your hips.', 'Push through your heels until your body is level.', 'Lower your hips slowly.'], avoid: "Don't arch your lower back at the top."
  },
  calf: {
    name: 'Calf raise', group: 'Legs', gear: 'Dumbbells', main: ['Calves'], also: [], on: { calf: 1 }, view: [-.85, .85, 0, 1.85], still: .9,
    pose: t => { const u = mix(0, .1, t), hip = [.02 * t, .948 + u], sh = lean(hip, 1); return { hip, sh, ankle: [.02 * t, .08 + u], hand: [sh[0] + .02, sh[1] - .565], prop: 'bell', tip: 1 }; },
    reps: liftFirst('Rise onto your toes', 'Pause at the top', 'Lower slowly', 'Heels down'), steps: ['Stand tall with a dumbbell in each hand.', 'Rise as high as you can onto your toes.', 'Lower your heels slowly.'], avoid: "Don't bounce."
  },
  rdl: {
    name: 'Romanian deadlift', group: 'Back', gear: 'Barbell', main: ['Hamstrings', 'Glutes'], also: ['Lower back'], on: { ham: 1, glute: .9, low: .6 }, view: [-.85, .85, 0, 1.82], still: .8,
    pose: t => { const hip = pt([0, .948], [-.24, .88], t), sh = lean(hip, mix(1, 72, t)); return { hip, sh, ankle: [0, .08], hand: [.11, sh[1] - .55], prop: 'bar', up: .35 * t }; },
    reps: lowerFirst('Push your hips back', 'Feel the stretch', 'Drive your hips forward', 'Stand tall'), steps: ['Stand tall with the bar against your thighs, knees soft.', 'Push your hips back and slide the bar down your legs.', 'Drive your hips forward to stand up.'], avoid: "Don't round your back or turn it into a squat."
  },
  row: {
    name: 'Barbell row', group: 'Back', gear: 'Barbell', main: ['Upper back', 'Lats'], also: ['Biceps', 'Lower back'], on: { back: 1, bi: .5, low: .4 }, view: [-.85, .85, 0, 1.65], still: .85,
    pose: t => { const hip = [-.24, .86], sh = lean(hip, 62); return { hip, sh, ankle: [0, .08], hand: pt([.18, .535], [.02, .85], t), prop: 'bar', up: .3 }; },
    reps: liftFirst('Pull it to your belly', 'Squeeze your back', 'Lower it slowly', 'Arms long'), steps: ['Bend at the hips with a flat back and let the bar hang.', 'Pull the bar to your belly, elbows going back.', 'Lower it until your arms are straight.'], avoid: "Don't stand up as you pull."
  },
  chinup: like('pullup', { name: 'Chin-up', main: ['Lats', 'Biceps'], also: ['Upper back'], on: { back: .9, bi: 1, fore: .35 }, steps: ['Hang from the bar with your palms facing you.', 'Pull your elbows down until your chin passes the bar.', 'Lower yourself slowly, all the way.'] }),
  pulldown: {
    name: 'Lat pulldown', group: 'Back', gear: 'Cable', main: ['Lats'], also: ['Biceps', 'Upper back'], on: { back: 1, bi: .55, fore: .25 }, view: [-.9, .9, 0, 2.15], still: .8,
    pose: t => { const hip = [0, .56], sh = lean(hip, mix(-5, -13, t)); return { hip, sh, ankle: [.36, .08], hand: pt([.12, 1.58], [.1, 1.14], t), cable: [.12, 2.08], post: .62, pads: [[[-.18, .43], [.18, .43]]], legs: [[0, .4]] }; },
    reps: liftFirst('Pull your elbows down', 'Bar at your upper chest', 'Let it rise slowly', 'Arms long'), steps: ['Sit with your thighs under the pads and hold the bar wide.', 'Pull it to your upper chest, elbows going down.', 'Let it rise until your arms are straight.'], avoid: "Don't lean far back or pull behind your neck."
  },
  dbpress: like('press', { name: 'Dumbbell shoulder press', gear: 'Dumbbells', prop: 'db', steps: ['Hold the dumbbells at your shoulders and tighten your stomach.', 'Press straight up until your arms are straight.', 'Lower them back to your shoulders.'], avoid: "Don't lean back to push them up." }),
  hammer: like('curl', { name: 'Hammer curl', main: ['Biceps', 'Forearms'], also: [], prop: 'bell', on: { bi: .85, fore: 1 }, steps: ['Stand tall with your palms facing each other.', 'Curl the weights up without turning your hands.', 'Lower them slowly until your arms are straight.'] }),
  plank: {
    name: 'Plank', group: 'Abs', gear: 'Bodyweight', time: 1, main: ['Abs'], also: ['Shoulders'], on: { abs: 1, delt: .35 }, view: [-1.1, 1.1, 0, 1.2], still: 0,
    pose: t => { const an = [-.8, .13], len = L.shin + L.thigh + L.torso - .001, y = .222 + .006 * t, sh = [an[0] + Math.sqrt(len * len - y * y), an[1] + y]; return { hip: pt(an, sh, (L.shin + L.thigh - .001) / len), sh, ankle: an, el: [sh[0], .05], hand: [sh[0] + .27, .045], head: [sh[0] + .2, sh[1] + .03], toes: 1 }; },
    reps: [[2, 0, 1, 1, 'Hold still', 'Breathe in'], [2, 1, 0, 2, 'Stay straight', 'Breathe out']], steps: ['Rest on your forearms and toes, elbows under your shoulders.', 'Tighten your stomach and glutes.', 'Keep one straight line and keep breathing.'], avoid: "Don't let your hips sag or rise."
  },

  // ---- written steps only for now ----
  frontsquat: { name: 'Front squat', group: 'Legs', gear: 'Barbell', main: ['Quads'], also: ['Glutes', 'Abs'], steps: ['Rest the bar on the front of your shoulders, elbows high.', 'Squat down and keep your chest up.', 'Push through your whole foot to stand up.'], avoid: "Don't let your elbows drop." },
  legpress: { name: 'Leg press', group: 'Legs', gear: 'Machine', main: ['Quads', 'Glutes'], also: ['Hamstrings'], steps: ['Sit down with your feet shoulder width apart on the plate.', 'Lower it until your knees bend to a right angle.', 'Push back up without locking your knees hard.'], avoid: "Don't let your lower back lift off the seat." },
  bulgarian: { name: 'Bulgarian split squat', group: 'Legs', gear: 'Dumbbells', main: ['Quads', 'Glutes'], also: ['Hamstrings'], steps: ['Stand in front of a bench and rest one foot on it behind you.', 'Lower straight down until your front thigh is level.', 'Push through your front foot to come up. Do both legs.'], avoid: "Don't push off with your back foot." },
  lateral: { name: 'Lateral raise', group: 'Shoulders', gear: 'Dumbbells', main: ['Side shoulders'], also: [], steps: ['Stand tall with a dumbbell in each hand.', 'Raise your arms to the sides until they reach shoulder height.', 'Lower them slowly.'], avoid: "Don't swing or shrug the weight up." },
  reardelt: { name: 'Rear delt fly', group: 'Shoulders', gear: 'Dumbbells', main: ['Rear shoulders'], also: ['Upper back'], steps: ['Bend forward at the hips with your back flat.', 'Raise your arms out to the sides, elbows a little bent.', 'Lower them slowly.'], avoid: "Don't jerk your body to lift them." },
  facepull: { name: 'Face pull', group: 'Shoulders', gear: 'Cable', main: ['Rear shoulders'], also: ['Upper back'], steps: ['Set the cable at face height and hold the rope.', 'Pull it toward your face and spread your hands apart.', 'Let it go back slowly.'], avoid: "Don't lean back to move more weight." },
  shrug: { name: 'Shrug', group: 'Back', gear: 'Dumbbells', main: ['Traps'], also: ['Forearms'], steps: ['Stand tall with a dumbbell in each hand.', 'Lift your shoulders straight up toward your ears.', 'Lower them slowly.'], avoid: "Don't roll your shoulders." },
  fly: { name: 'Cable fly', group: 'Chest', gear: 'Cable', main: ['Chest'], also: ['Front shoulders'], steps: ['Stand between the cables with your arms open and elbows a little bent.', 'Bring your hands together in front of your chest.', 'Open your arms slowly until you feel a stretch.'], avoid: "Don't turn it into a press by bending your elbows more." },
  cablerow: { name: 'Seated cable row', group: 'Back', gear: 'Cable', main: ['Upper back', 'Lats'], also: ['Biceps'], steps: ['Sit tall with your knees a little bent and arms straight.', 'Pull the handle to your belly, elbows going back.', 'Let your arms straighten slowly.'], avoid: "Don't rock back and forth." },
  dbrow: { name: 'One-arm dumbbell row', group: 'Back', gear: 'Dumbbells', main: ['Lats', 'Upper back'], also: ['Biceps'], steps: ['Put one hand and knee on a bench, back flat.', 'Pull the dumbbell toward your hip.', 'Lower it until your arm is straight. Do both sides.'], avoid: "Don't twist your body to lift it." },
  preacher: { name: 'Preacher curl', group: 'Arms', gear: 'Barbell', main: ['Biceps'], also: ['Forearms'], steps: ['Rest the back of your upper arms on the pad.', 'Curl the weight up.', 'Lower it slowly until your arms are almost straight.'], avoid: "Don't drop the weight at the bottom." },
  crunch: { name: 'Crunch', group: 'Abs', gear: 'Bodyweight', main: ['Abs'], also: [], steps: ['Lie on your back with your knees bent.', 'Curl your shoulders off the floor.', 'Lower them slowly.'], avoid: "Don't pull on your neck." },
  legraise: { name: 'Hanging leg raise', group: 'Abs', gear: 'Bodyweight', main: ['Lower abs'], also: ['Hips'], steps: ['Hang from a bar with straight arms.', 'Raise your legs until they are level with your hips.', 'Lower them slowly.'], avoid: "Don't swing. Bend your knees if it's too hard." },
  twist: { name: 'Russian twist', group: 'Abs', gear: 'Bodyweight', main: ['Side abs'], also: ['Abs'], steps: ['Sit with your knees bent and lean back a little.', 'Turn your upper body to one side.', 'Turn to the other side. Both sides count as one rep.'], avoid: "Don't move only your arms." }
});
for (const k in EX) if (EX[k].reps) EX[k].total = EX[k].reps.reduce((s, r) => s + r[0], 0);
