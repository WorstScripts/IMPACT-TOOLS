// The big exercise list. Each lib() call is a family that shares steps; each line in it is one exercise:
//   Name | first step | options
// Options: pose=name[:prop], gear=, main=, also=, do=step 2/step 3, no=what to avoid, aka=other names, time, both (do both sides), hard
// The name becomes the key saved in people's workouts, so don't rename an exercise once it's published. Add "key=" with the old key if you must.
const MUSCLE = { Chest: 'chest', 'Upper chest': 'chest', 'Lower chest': 'chest', Shoulders: 'delt', 'Front shoulders': 'delt', 'Side shoulders': 'delt', 'Rear shoulders': 'delt', Triceps: 'tri', Biceps: 'bi', Forearms: 'fore', Lats: 'back', 'Upper back': 'back', Traps: 'back', 'Lower back': 'low', Abs: 'abs', 'Lower abs': 'abs', 'Side abs': 'abs', Quads: 'quad', Hamstrings: 'ham', Glutes: 'glute', Calves: 'calf' };
const keyOf = n => n.toLowerCase().replace(/[^a-z0-9]/g, '');
function lib(f, rows) {
  for (const line of rows.trim().split('\n')) {
    const [name, first, opts] = line.split('|').map(s => s.trim()), o = { ...f.o }; for (const q of (opts || '').split(';').map(s => s.trim()).filter(Boolean)) { const i = q.indexOf('='); if (i < 0) o[q] = 1; else o[q.slice(0, i)] = q.slice(i + 1); }
    const list = s => s ? s.split(',').map(q => q.trim()) : [], main = list(o.main || f.main), also = list(o.also != null ? o.also : f.also), move = o.do ? o.do.split('/') : f.steps.slice(1), k = o.key || keyOf(name);
    const e = { name, group: o.group || f.group, gear: o.gear || f.gear, main, also, steps: [first || f.steps[0], ...move], avoid: o.no != null ? o.no : f.avoid };
    if (o.both) e.steps[e.steps.length - 1] += ' Do both sides.'; for (const q of ['time', 'hard', 'cardio', 'dist', 'metres', 'dial', 'aka']) if (o[q]) e[q] = o[q]; if (e.cardio) e.time = 1;
    if (o.pose) { const [p, prop] = o.pose.split(':'), b = POSE[p] || EX[p]; if (!b || !b.pose) throw Error('No figure called ' + p); e.view = b.view; e.still = b.still; e.reps = b.reps; e.loop = b.loop; e.cues = b.cues; e.pose = prop == null ? b.pose : t => ({ ...b.pose(t), prop }); e.on = {}; also.forEach(m => { if (MUSCLE[m]) e.on[MUSCLE[m]] = .45; }); main.forEach(m => { if (MUSCLE[m]) e.on[MUSCLE[m]] = 1; }); }
    if (EX[k]) throw Error('Two exercises called ' + name); EX[k] = e;
  }
}
// Other names people search for
for (const [k, a] of Object.entries({ rdl: 'rdl', press: 'ohp military strict shoulder', bench: 'chest press flat', squat: 'back squat', deadlift: 'conventional', crunch: 'abs', legraise: 'abs toes', pushup: 'press up', plank: 'abs core', calf: 'heel raise', curl: 'bicep', pulldown: 'lat', row: 'bent over', thrust: 'glute bridge', fly: 'crossover', facepull: 'rope' })) if (EX[k]) EX[k].aka = a;
// Give some of the first forty their moving figure
for (const [k, p] of Object.entries({ frontsquat: 'frontsq', legpress: 'legpress', bulgarian: 'bulg', shrug: 'shrug', cablerow: 'cablerow', dbrow: 'dbrow', preacher: 'preacher', crunch: 'crunch', legraise: 'hangraise' })) { const e = EX[k]; Object.assign(e, { ...POSE[p], on: {} }); e.also.forEach(m => { if (MUSCLE[m]) e.on[MUSCLE[m]] = .45; }); e.main.forEach(m => { if (MUSCLE[m]) e.on[MUSCLE[m]] = 1; }); }

// ======== CHEST ========
lib({ group: 'Chest', gear: 'Barbell', main: 'Chest', also: 'Triceps, Front shoulders', steps: ['', 'Lower the weight slowly to your chest.', 'Press up until your arms are straight.'], avoid: "Don't bounce the weight off your chest." }, `
Incline bench press | Set the bench to about 30 degrees and hold the bar above your upper chest. | pose=inclinebar; main=Upper chest
Decline bench press | Hook your feet on a bench that slopes down and hold the bar above your lower chest. | main=Lower chest
Wide-grip bench press | Lie down and grip the bar wider than usual. | pose=bench; no=Don't go so wide that your shoulders hurt.
Pause bench press | Set up like a normal bench press. | pose=bench; do=Lower the bar and hold it still on your chest for two seconds./Press up until your arms are straight.
Pin press | Set the safety pins at chest height and rest the bar on them. | pose=bench; do=Press up until your arms are straight./Lower it and let it stop fully on the pins.
Board press | Have a helper hold a board on your chest. | hard; main=Triceps; also=Chest, Front shoulders; do=Lower the bar until it touches the board./Press up until your arms are straight.
Bench press with bands | Loop a band from the floor to each end of the bar. | pose=bench; hard; aka=chains
Feet-up bench press | Lie down with your feet off the floor and your knees bent. | no=Use less weight than normal. It's harder to balance.
Barbell floor press | Lie on the floor with your knees bent and hold the bar above your chest. | pose=floorpress:bar; main=Chest, Triceps; also=Front shoulders; do=Lower until your upper arms touch the floor./Press up until your arms are straight.
Smith machine bench press | Lie down with the bar over the middle of your chest and turn it to unhook it. | gear=Smith machine; pose=bench
Smith machine incline press | Set the bench to about 30 degrees under the bar. | gear=Smith machine; pose=inclinebar; main=Upper chest
Smith machine decline press | Lie on a bench that slopes down under the bar. | gear=Smith machine; main=Lower chest
Reverse-grip bench press | Grip the bar with your palms facing your head and wrap your thumbs around it. | hard; main=Upper chest, Triceps; also=Front shoulders
Decline dumbbell press | Hook your feet on a bench that slopes down and hold the dumbbells above you. | gear=Dumbbells; main=Lower chest
Neutral-grip dumbbell press | Lie down with your palms facing each other. | gear=Dumbbells; pose=bench:db; aka=hammer press
One-arm dumbbell bench press | Lie down with one dumbbell and keep your body from tipping. | gear=Dumbbells; pose=bench:db; both; also=Triceps, Abs
Dumbbell floor press | Lie on the floor with your knees bent and a dumbbell in each hand. | gear=Dumbbells; pose=floorpress; do=Lower until your upper arms touch the floor./Press up until your arms are straight.
Dumbbell squeeze press | Lie down and push two dumbbells together above your chest. | gear=Dumbbells; pose=bench:db; do=Keep squeezing them together as you lower them./Press up, still squeezing.
Kettlebell floor press | Lie on the floor with a kettlebell in each hand, resting on your forearms. | gear=Kettlebell; pose=floorpress; do=Lower until your upper arms touch the floor./Press up until your arms are straight.
`);
lib({ group: 'Chest', gear: 'Machine', main: 'Chest', also: 'Triceps, Front shoulders', steps: ['', 'Press forward until your arms are almost straight.', 'Let the handles come back slowly.'], avoid: "Don't let the weights slam down.", o: { pose: 'seatpress' } }, `
Machine chest press | Set the seat so the handles are level with the middle of your chest.
Incline machine chest press | Set the seat so the handles are level with your upper chest. | main=Upper chest
Decline machine chest press | Set the seat so the handles are level with your lower chest. | main=Lower chest
Plate-loaded chest press | Put the same plates on both sides and sit with your back flat. | aka=hammer strength iso-lateral
Wide machine chest press | Sit with your back flat and hold the wide handles. | aka=hammer strength iso-lateral wide chest
One-arm machine chest press | Sit with your back flat and hold one handle. | both
`);
lib({ group: 'Chest', gear: 'Cable', main: 'Chest', also: 'Triceps, Front shoulders', steps: ['', 'Press forward until your arms are almost straight.', 'Let your hands come back slowly.'], avoid: "Don't let the cables pull you backward." }, `
Cable chest press | Set both cables at chest height and stand with one foot forward.
Seated cable chest press | Sit on a bench between the cables with a handle in each hand.
Incline cable press | Set the cables low and the bench to about 30 degrees. | main=Upper chest
One-arm cable press | Set one cable at chest height and stand with one foot forward. | both; also=Triceps, Abs
Band chest press | Wrap a band behind your back or around a post at chest height. | gear=Band
Svend press | Squeeze a plate flat between your palms at chest height. | gear=Other; also=Front shoulders; do=Push it straight out, squeezing hard./Bring it back to your chest slowly.; no=Don't let your shoulders creep up.; aka=plate press
`);
lib({ group: 'Chest', gear: 'Cable', main: 'Chest', also: 'Front shoulders', steps: ['', 'Bring your hands together in a wide hugging motion.', 'Open your arms slowly until you feel a stretch.'], avoid: "Don't bend your elbows more to turn it into a press." }, `
High cable fly | Set the cables above your head and lean forward a little. | main=Lower chest; aka=cable crossover
Low cable fly | Set the cables near the floor. | main=Upper chest; do=Bring your hands up and together in front of your chin./Lower them slowly until you feel a stretch.; aka=crossover
One-arm cable fly | Set one cable at chest height and stand sideways to it. | both
Lying cable fly | Lie on a flat bench between two low cables.
Incline cable fly | Lie on a bench set to about 30 degrees between two low cables. | main=Upper chest
Pec deck | Sit with your back flat and your arms on the pads or handles. | gear=Machine; aka=butterfly machine fly; no=Don't let the arms go so far back that your shoulders hurt.
Dumbbell fly | Lie down with the dumbbells above you and your elbows a little bent. | gear=Dumbbells
Incline dumbbell fly | Set the bench to about 30 degrees, dumbbells above you. | gear=Dumbbells; main=Upper chest
Decline dumbbell fly | Lie on a bench that slopes down, dumbbells above you. | gear=Dumbbells; main=Lower chest
Dumbbell floor fly | Lie on the floor with the dumbbells above you and your elbows a little bent. | gear=Dumbbells; do=Open your arms until your upper arms touch the floor./Bring your hands back together.
Band fly | Fix a band behind you at chest height and hold both ends. | gear=Band
Suspended fly | Hold the rings or straps and lean forward with straight arms. | gear=Rings; hard; also=Abs, Front shoulders; do=Open your arms slowly while your body stays straight./Squeeze your chest to come back.; aka=trx ring fly
Dumbbell pullover | Lie down and hold one dumbbell above your chest with both hands. | gear=Dumbbells; pose=pullover; also=Lats, Triceps; do=Lower it behind your head with your elbows a little bent./Pull it back above your chest.; no=Don't let your lower back arch off the bench.
Barbell pullover | Lie down and hold a light bar above your chest. | gear=Barbell; pose=pullover:bar; also=Lats, Triceps; do=Lower it behind your head with your elbows a little bent./Pull it back above your chest.; no=Start light. Your shoulders need time to get used to this.
`);
lib({ group: 'Chest', gear: 'Bodyweight', main: 'Chest', also: 'Triceps, Front shoulders, Abs', steps: ['', 'Lower your chest until it nearly touches the floor.', 'Push back up in one piece.'], avoid: "Don't let your hips sag." }, `
Knee push-up | Put your knees on the floor and your hands under your shoulders. | aka=beginner
Wall push-up | Stand at arm's length from a wall with your hands on it. | aka=beginner; do=Bend your elbows until your face is near the wall./Push back until your arms are straight.
Incline push-up | Put your hands on a bench or step, body straight. | pose=inclinepush; main=Lower chest; do=Lower your chest to the edge of the bench./Push back up in one piece.; aka=beginner
Decline push-up | Put your feet on a bench and your hands on the floor. | pose=declinepush; main=Upper chest
Wide push-up | Put your hands wider than your shoulders. | pose=pushup
Close-grip push-up | Put your hands close together under your chest. | pose=pushup; main=Triceps; also=Chest, Front shoulders
Diamond push-up | Put your hands together so your thumbs and first fingers make a diamond. | pose=pushup; main=Triceps; also=Chest, Front shoulders; hard
Spiderman push-up | Start in a push-up position. | do=As you go down, bring one knee to your elbow./Push up and bring the foot back. Switch legs each time.; also=Triceps, Side abs
Archer push-up | Put your hands very wide. | hard; do=Lower toward one hand while the other arm stays straight./Push back to the middle. Switch sides each time.
Typewriter push-up | Put your hands very wide and lower to one side. | hard; do=Stay low and slide your chest across to the other hand./Slide back. Push up when you are done.
One-arm push-up | Spread your feet wide and put one hand under your chest. | hard; both; pose=pushup
Clap push-up | Start in a push-up position. | hard; do=Lower down, then push up so hard that your hands leave the floor./Clap, then land with soft elbows.; aka=plyo explosive
Hindu push-up | Start with your hips high and your arms and legs straight. | do=Swoop your chest down and forward until you look up./Push your hips back up to the start.; also=Shoulders, Triceps, Lower back; aka=dive bomber
Push-up with rotation | Start in a push-up position. | do=Do a push-up, then turn and reach one arm to the ceiling./Come back down and turn to the other side next time.; aka=t push-up; also=Side abs, Shoulders
Deficit push-up | Put each hand on a block, plate or dumbbell. | pose=pushup; do=Lower your chest below your hands for a bigger stretch./Push back up in one piece.
Ring push-up | Set the rings low and hold them under your shoulders. | gear=Rings; hard; do=Lower until your hands are beside your chest./Push up and turn your hands out a little.; aka=trx suspended
Weighted push-up | Have a helper put a plate on your upper back, or wear a weight vest. | pose=pushup; aka=vest
Band push-up | Wrap a band across your upper back and hold the ends under your hands. | gear=Band; pose=pushup
Exercise ball push-up | Put your shins or feet on an exercise ball. | gear=Ball; hard
Medicine ball push-up | Put one hand on a medicine ball and one on the floor. | gear=Ball; both
Isometric push-up hold | Lower halfway into a push-up. | time; do=Hold still with your body straight./Keep breathing.
Assisted dip | Kneel on the pad of the machine and hold the bars. | gear=Machine; pose=dips; main=Chest, Triceps; also=Front shoulders; do=Lower until your elbows bend to a right angle./Push up until your arms are straight.; no=More weight on this machine makes it easier, not harder.
Weighted dip | Hang a plate from a belt, then hold yourself up on the bars. | pose=dips; main=Chest, Triceps; also=Front shoulders; hard; do=Lower until your elbows bend to a right angle./Push up until your arms are straight.; no=Get strong at normal dips first.
Ring dip | Hold yourself up on two rings with straight arms. | gear=Rings; hard; pose=dips; main=Chest, Triceps; do=Keep the rings close and lower slowly./Push up until your arms are straight.; no=Make sure you can hold the top still first.
Medicine ball chest pass | Stand facing a wall and hold the ball at your chest. | gear=Ball; also=Triceps, Front shoulders; do=Throw it hard straight at the wall./Catch it and go again.; no=Check nobody can walk into the way.
`);

// ======== BACK ========
lib({ group: 'Back', gear: 'Barbell', main: 'Upper back, Lats', also: 'Biceps, Lower back', steps: ['', 'Pull the weight toward your belly, elbows going back.', 'Lower it until your arms are straight.'], avoid: "Don't stand up or jerk as you pull." }, `
Pendlay row | Bend over until your back is level, with the bar on the floor. | pose=row; do=Pull it fast to your lower chest./Put it back on the floor every time.
Underhand barbell row | Bend at the hips and grip the bar with your palms facing forward. | pose=row; main=Lats, Biceps; also=Upper back, Lower back; aka=yates reverse grip
Seal row | Lie face down on a high bench with the weight hanging under it. | also=Biceps; aka=bench pull
T-bar row | Stand over the bar with a flat back and hold the handle. | gear=Landmine; pose=row; aka=long bar
Chest-supported T-bar row | Lie with your chest on the pad and hold the handles. | gear=Machine; also=Biceps; aka=lying
Meadows row | Stand side-on to a landmine bar and grip its end with one hand. | gear=Landmine; both; main=Lats
Smith machine row | Bend at the hips with a flat back over the bar. | gear=Smith machine; pose=row
Dumbbell bent-over row | Bend at the hips with a flat back and let the dumbbells hang. | gear=Dumbbells; pose=rowdb
Chest-supported dumbbell row | Lie face down on a bench set to about 30 degrees. | gear=Dumbbells; also=Biceps; aka=incline prone
Kroc row | Put one hand on a bench and hold a heavy dumbbell. | gear=Dumbbells; pose=dbrow; both; hard; also=Biceps, Forearms; no=This one allows a little swing, but keep your back flat.
Renegade row | Start in a push-up position with your hands on two dumbbells. | gear=Dumbbells; also=Abs, Biceps; do=Pull one dumbbell to your hip without turning your body./Lower it and switch arms.; no=Don't let your hips twist.
Kettlebell row | Bend at the hips with a flat back and a kettlebell in each hand. | gear=Kettlebell; pose=rowdb
Gorilla row | Stand wide over two kettlebells with a flat back. | gear=Kettlebell; do=Pull one up while you push the other into the floor./Put it down and switch.
Band row | Fix a band in front of you at chest height, or loop it around your feet. | gear=Band; pose=cablerow; also=Biceps
Inverted row | Hang under a bar at waist height with your body straight. | gear=Bodyweight; pose=inverted; also=Biceps, Abs; do=Pull your chest up to the bar./Lower yourself until your arms are straight.; no=Don't let your hips drop.; aka=australian pull-up bodyweight
Ring row | Hold the rings or straps and lean back with a straight body. | gear=Rings; pose=inverted; also=Biceps, Abs; do=Pull your chest up to your hands./Lower yourself until your arms are straight.; no=Don't let your hips drop.; aka=trx suspended
Towel row | Loop a towel around a solid post and lean back. | gear=Bodyweight; also=Biceps, Forearms; do=Pull your chest to your hands./Let your arms straighten slowly.; no=Check the post can't move.
`);
lib({ group: 'Back', gear: 'Cable', main: 'Upper back, Lats', also: 'Biceps', steps: ['', 'Pull to your belly, elbows going back.', 'Let your arms straighten slowly.'], avoid: "Don't rock back and forth." }, `
Wide-grip cable row | Sit tall and hold a wide bar. | pose=cablerow; main=Upper back
Underhand cable row | Sit tall and hold the bar with your palms up. | pose=cablerow; main=Lats, Biceps; also=Upper back
One-arm cable row | Sit or stand tall and hold one handle. | pose=cablerow; both
Standing cable row | Stand with your knees soft and the cable at waist height.
High cable row | Set the cable above your head and kneel or sit facing it. | do=Pull your elbows down and back./Let your arms go up slowly.; main=Lats
Machine row | Sit with your chest on the pad and hold the handles. | gear=Machine; pose=seatrow; aka=seated
Plate-loaded low row | Sit with your chest on the pad and hold the low handles. | gear=Machine; pose=seatrow; aka=hammer strength iso-lateral
Plate-loaded high row | Sit with your chest on the pad and reach up for the handles. | gear=Machine; do=Pull your elbows down and back./Let your arms go up slowly.; main=Lats; aka=hammer strength iso-lateral
One-arm machine row | Sit with your chest on the pad and hold one handle. | gear=Machine; pose=seatrow; both
`);
lib({ group: 'Back', gear: 'Cable', main: 'Lats', also: 'Biceps, Upper back', steps: ['', 'Pull your elbows down until your hands reach your upper chest.', 'Let the bar rise until your arms are straight.'], avoid: "Don't lean far back or pull behind your neck.", o: { pose: 'pulldown' } }, `
Close-grip pulldown | Sit with your thighs under the pads and hold the narrow handle. | aka=v-bar
Underhand pulldown | Hold the bar at shoulder width with your palms facing you. | main=Lats, Biceps; also=Upper back; aka=reverse supinated
Neutral-grip pulldown | Hold a bar that lets your palms face each other.
One-arm pulldown | Sit tall and hold one handle above you. | both
Machine pulldown | Sit with your thighs under the pads and hold the handles. | gear=Machine; aka=plate-loaded hammer strength front lat
Band pulldown | Fix a band high above you and kneel under it. | gear=Band
`);
lib({ group: 'Back', gear: 'Cable', main: 'Lats', also: 'Triceps, Abs', steps: ['', 'Pull your hands down to your thighs with straight arms.', 'Let your arms rise slowly.'], avoid: "Don't bend your elbows to help." }, `
Straight-arm pulldown | Stand facing a high cable and lean forward a little. | pose=straightarm
Rope straight-arm pulldown | Hold a rope on a high cable and lean forward a little. | pose=straightarm
Band straight-arm pulldown | Fix a band high above you and step back. | gear=Band; pose=straightarm
Machine pullover | Sit down and put your elbows or hands on the pads. | gear=Machine; do=Push the bar down in front of you to your hips./Let it go back over your head slowly.; also=Chest; aka=nautilus
`);
lib({ group: 'Back', gear: 'Bodyweight', main: 'Lats', also: 'Biceps, Upper back', steps: ['', 'Pull your elbows down until your chin passes the bar.', 'Lower yourself slowly, all the way.'], avoid: "Don't kick your legs to get up." }, `
Assisted pull-up | Kneel on the pad of the machine and hold the bar. | gear=Machine; pose=pullup; no=More weight on this machine makes it easier, not harder.; aka=beginner chin
Band-assisted pull-up | Loop a band over the bar and put a foot or knee in it. | gear=Band; pose=pullup; aka=beginner
Negative pull-up | Step or jump up so your chin is over the bar. | pose=pullup; do=Hold it there for a moment./Lower yourself as slowly as you can.; aka=beginner eccentric
Wide-grip pull-up | Hang with your hands wider than your shoulders. | pose=pullup
Close-grip pull-up | Hang with your hands close together. | pose=pullup
Neutral-grip pull-up | Hang from handles with your palms facing each other. | pose=pullup; aka=hammer v-bar
Weighted pull-up | Hang a plate from a belt around your waist. | pose=pullup; hard
Weighted chin-up | Hang a plate from a belt and grip with your palms facing you. | pose=pullup; hard; main=Lats, Biceps; also=Upper back
Chest-to-bar pull-up | Hang from the bar with straight arms. | pose=pullup; hard; do=Pull hard until your chest touches the bar./Lower yourself slowly, all the way.
L-sit pull-up | Hang and lift your straight legs until they are level. | hard; also=Biceps, Abs
Archer pull-up | Hang with a very wide grip. | hard; do=Pull up toward one hand while the other arm stays straight./Lower slowly and switch sides.
Typewriter pull-up | Pull up with a wide grip until your chin is over the bar. | hard; do=Stay up and slide across to one hand, then the other./Lower yourself slowly.
Commando pull-up | Stand side-on to the bar and grip it with one hand in front of the other. | do=Pull up and bring your head to one side of the bar./Lower slowly and go to the other side next time.
Towel pull-up | Hang two towels over the bar and hold them. | also=Forearms, Biceps; hard
One-arm chin-up | Hang from one arm with your palm facing you. | hard; both; main=Lats, Biceps; also=Forearms, Abs; no=Work up to this over months. It's hard on the elbows.
Ring pull-up | Hang from two rings with straight arms. | gear=Rings; do=Pull up and let your hands turn toward you./Lower yourself slowly, all the way.
Kipping pull-up | Hang and swing your body from a hollow to an arched shape. | hard; also=Biceps, Abs; do=Use the swing to drive your hips and pull up./Push away from the bar and go into the next swing.; no=Get five strict pull-ups first.; aka=crossfit butterfly
Muscle-up | Hang from the bar with a firm grip. | hard; main=Lats, Triceps; also=Chest, Biceps; do=Pull hard to your chest, then roll over the bar./Push up until your arms are straight, then lower slowly.
Ring muscle-up | Hang from the rings with your wrists turned over them. | gear=Rings; hard; main=Lats, Triceps; also=Chest, Biceps; do=Pull the rings to your chest, then roll your shoulders over them./Push up until your arms are straight, then lower slowly.
Scapular pull-up | Hang from the bar with straight arms. | main=Upper back; also=Lats; do=Pull your shoulders down without bending your elbows./Let them rise slowly.; aka=scap beginner
Rope climb | Hold the rope high and wrap it around one foot. | gear=Other; hard; also=Biceps, Forearms; do=Pull up, lift your knees and clamp the rope with your feet./Come down hand under hand.; no=Don't slide down. Rope burns hurt.
Skin the cat | Hang from a bar or rings and pull your knees to your chest. | gear=Rings; hard; also=Shoulders, Abs; do=Roll backward until your feet point at the floor behind you./Pull yourself back the same way.; no=Go slowly and only as far as your shoulders allow.
Front lever hold | Hang from a bar with straight arms. | hard; time; also=Abs, Upper back; do=Lift your straight body until it's level, face up./Hold still. Bend your knees to make it easier.; aka=tuck
Back lever hold | Hang from rings or a bar and roll backward until you face the floor. | hard; time; also=Shoulders, Abs; do=Make your body straight and level./Hold still. Bend your knees to make it easier.; aka=tuck
`);
lib({ group: 'Back', gear: 'Barbell', main: 'Glutes, Hamstrings', also: 'Lower back, Upper back', steps: ['', 'Push the floor away and stand up tall.', 'Push your hips back and lower it the same way.'], avoid: "Don't round your back or jerk the bar up.", o: { pose: 'deadlift' } }, `
Sumo deadlift | Stand very wide with your toes out and grip the bar between your legs. | main=Glutes, Quads; also=Hamstrings, Lower back
Trap bar deadlift | Stand in the middle of the bar and hold both handles. | gear=Trap bar; main=Glutes, Quads; also=Hamstrings, Upper back; aka=hex bar
Deficit deadlift | Stand on a plate or low block with the bar over your feet. | hard
Rack pull | Set the bar on pins just below your knees. | main=Lower back, Glutes; also=Traps, Hamstrings; aka=block pull; pose=
Snatch-grip deadlift | Grip the bar very wide with a flat back. | hard; main=Upper back, Hamstrings; also=Glutes, Lower back
Pause deadlift | Set up like a normal deadlift. | do=Lift the bar just off the floor and hold for two seconds./Stand up tall, then lower it the same way.
Deadlift with bands | Loop bands over the bar and stand on them. | hard; aka=chains
Axle deadlift | Grip the thick bar with a flat back. | also=Forearms, Lower back; aka=fat bar strongman
Smith machine deadlift | Stand with the bar close to your shins and unhook it. | gear=Smith machine
Dumbbell deadlift | Hold a dumbbell in each hand beside your legs, back flat. | gear=Dumbbells; pose=deadlift:bell
Kettlebell deadlift | Stand over a kettlebell with a flat back and grip it with both hands. | gear=Kettlebell; pose=deadlift:kb; aka=beginner
Cable deadlift | Hold a bar on a low cable and stand facing it. | gear=Cable; pose=
Band deadlift | Stand on a band and hold the ends with a flat back. | gear=Band; pose=
Jefferson deadlift | Stand over the bar with one foot on each side of it. | hard; pose=; both; main=Quads, Glutes
One-arm deadlift | Stand beside the bar and grip the middle with one hand. | hard; pose=; both; also=Side abs, Forearms; aka=suitcase
Plate-loaded deadlift machine | Stand between the handles with a flat back. | gear=Machine; pose=deadlift:grip; aka=leverage
`);
lib({ group: 'Back', gear: 'Barbell', main: 'Hamstrings, Glutes', also: 'Lower back', steps: ['', 'Push your hips back with a flat back until you feel a stretch.', 'Drive your hips forward to stand up.'], avoid: "Don't round your back." }, `
Stiff-leg deadlift | Hold the bar with your legs almost straight. | pose=rdl
Deficit Romanian deadlift | Stand on a low block with the bar against your thighs. | pose=rdl; hard
Dumbbell Romanian deadlift | Hold a dumbbell in front of each thigh, knees soft. | gear=Dumbbells; pose=rdldb; aka=rdl stiff leg
Single-leg Romanian deadlift | Stand on one leg with a dumbbell in your hand. | gear=Dumbbells; both; aka=rdl kettlebell; do=Lean forward while your other leg goes straight back./Come back up until you stand tall.
B-stance Romanian deadlift | Put most of your weight on one leg, the other foot just behind it. | gear=Dumbbells; pose=rdldb; both; aka=rdl kickstand
Smith machine Romanian deadlift | Stand with the bar against your thighs, knees soft. | gear=Smith machine; pose=rdl; aka=rdl
Good morning | Rest the bar on your upper back, knees soft. | pose=goodmorning; main=Hamstrings, Lower back; also=Glutes
Seated good morning | Sit on a bench with the bar on your upper back and your legs wide. | main=Lower back; also=Hamstrings; do=Lean forward from your hips with a flat back./Sit back up tall.
Band good morning | Stand on a band and loop the other end behind your neck. | gear=Band; pose=goodmorning:
Cable pull-through | Face away from a low cable with the rope between your legs. | gear=Cable; main=Glutes, Hamstrings; do=Bend at your hips and let the rope go back./Drive your hips forward until you stand tall.
Band pull-through | Fix a band low behind you and hold it between your legs. | gear=Band; main=Glutes, Hamstrings; do=Bend at your hips and let the band pull back./Drive your hips forward until you stand tall.
Jefferson curl | Stand on a box and hold a very light weight. | gear=Dumbbells; main=Lower back, Hamstrings; also=; hard; do=Roll down slowly, one part of your back at a time./Roll back up the same way.; no=This one rounds the back on purpose. Use almost no weight.
`);
lib({ group: 'Back', gear: 'Bodyweight', main: 'Lower back', also: 'Glutes, Hamstrings', steps: ['', 'Lift until your body is in a straight line.', 'Lower slowly.'], avoid: "Don't swing or bend backward at the top." }, `
Back extension | Put your hips on the pad and hook your feet in. | pose=backext; aka=hyperextension roman chair 45 degree
Weighted back extension | Hold a plate to your chest with your hips on the pad. | pose=backext
Machine back extension | Sit with the pad against your upper back. | gear=Machine; also=Glutes; do=Push back until you are leaning back a little./Come forward slowly.
Floor back extension | Lie face down with your hands by your head. | pose=superman; do=Lift your chest off the floor./Lower it slowly.; also=Glutes
Superman | Lie face down with your arms stretched out in front. | pose=superman; do=Lift your arms, chest and legs off the floor./Lower them slowly.; also=Glutes, Upper back
Superman hold | Lie face down with your arms stretched out in front. | pose=superman; time; do=Lift your arms, chest and legs and hold./Keep breathing.; also=Glutes, Upper back
Exercise ball back extension | Lie with your belly on the ball and your feet against a wall. | gear=Ball
Reverse hyperextension | Lie face down on the machine or a high bench with your legs hanging. | gear=Machine; main=Glutes, Lower back; also=Hamstrings; do=Lift your legs until they are level with your body./Lower them slowly.
GHD hip extension | Put your hips just past the pad and hook your feet in. | gear=Machine; main=Glutes, Hamstrings; also=Lower back
Bird dog | Start on your hands and knees. | pose=birddog; also=Abs, Glutes; do=Reach one arm forward and the opposite leg back./Come back and switch sides.; no=Don't let your hips tip.; aka=beginner
`);
lib({ group: 'Back', gear: 'Barbell', main: 'Traps', also: 'Forearms', steps: ['', 'Lift your shoulders straight up toward your ears.', 'Lower them slowly.'], avoid: "Don't roll your shoulders.", o: { pose: 'shrug' } }, `
Barbell shrug | Stand tall with the bar in front of your thighs. | pose=shrug:bar
Behind-the-back shrug | Stand tall with the bar behind your thighs. | pose=
Trap bar shrug | Stand tall in the middle of the trap bar. | gear=Trap bar; aka=hex
Smith machine shrug | Stand tall with the bar in front of your thighs. | gear=Smith machine; pose=shrug:bar
Machine shrug | Stand or sit and hold the handles with straight arms. | gear=Machine; pose=shrug:grip
Cable shrug | Hold a bar on a low cable with straight arms. | gear=Cable; pose=
Kettlebell shrug | Stand tall with a kettlebell in each hand. | gear=Kettlebell; pose=shrug:kb
Overhead shrug | Hold a bar above your head with straight arms. | pose=; also=Shoulders
Prone incline shrug | Lie face down on a bench set to about 45 degrees. | gear=Dumbbells; pose=; main=Upper back; do=Squeeze your shoulder blades together./Let them spread slowly.
`);

// ======== LEGS ========
lib({ group: 'Legs', gear: 'Barbell', main: 'Quads, Glutes', also: 'Hamstrings, Lower back', steps: ['', 'Sit down until your thighs are level.', 'Push through your whole foot to stand up.'], avoid: "Don't let your heels lift or your knees fall inward.", o: { pose: 'squat' } }, `
Low-bar squat | Rest the bar a little lower, across the back of your shoulders. | aka=powerlifting
Pause squat | Set up like a normal squat. | do=Sit down and hold still at the bottom for two seconds./Push through your whole foot to stand up.
Box squat | Stand in front of a box or bench with the bar on your back. | do=Sit back until you touch the box, without relaxing./Push through your whole foot to stand up.
Pin squat | Set the safety pins at the height of your deepest squat. | hard; do=Lower until the bar rests on the pins./Push up from a dead stop.
Squat with bands | Loop bands from the floor to each end of the bar. | hard; aka=chains
Narrow squat | Stand with your feet close together. | main=Quads; also=Glutes
Wide squat | Stand wide with your toes turned out. | main=Glutes, Quads; also=Inner thighs; aka=sumo
Safety bar squat | Rest the padded bar on your shoulders and hold the handles. | pose=frontsq:bar; aka=ssb
Zercher squat | Hold the bar in the bend of your elbows. | hard; pose=; also=Abs, Upper back
Overhead squat | Hold the bar above your head with a wide grip. | hard; pose=; also=Shoulders, Abs; no=Start with an empty bar or a stick.
Zombie squat | Rest the bar on the front of your shoulders with your arms straight out. | hard; pose=; main=Quads; also=Glutes, Abs; aka=frankenstein
Jefferson squat | Stand over the bar with one foot on each side of it. | hard; pose=
Barbell hack squat | Hold the bar behind your legs with a flat back. | hard; pose=; main=Quads; do=Push through your whole foot to stand up./Lower the bar back down behind you.
Half squat | Rest the bar on your upper back. | pose=; do=Sit down only halfway./Push through your whole foot to stand up.
Anderson squat | Set the bar on pins at the bottom of your squat and get under it. | hard; do=Push up from a dead stop./Lower it back onto the pins.
Barbell jump squat | Rest a light bar on your upper back and hold it tight. | hard; pose=; aka=weighted; do=Dip down, then jump up./Land softly and go again.; no=Keep it light. Speed matters, not weight.
Barbell sissy squat | Hold on to something and rise onto your toes. | hard; pose=; main=Quads; also=; do=Lean back and bend your knees forward./Push back up with your thighs.; no=Skip this one if your knees hurt.
Smith machine squat | Stand with the bar on your upper back and your feet a little forward. | gear=Smith machine; pose=squat
Smith machine front squat | Rest the bar on the front of your shoulders. | gear=Smith machine; pose=frontsq; main=Quads; also=Glutes
Landmine squat | Hold the end of the bar against your chest with both hands. | gear=Landmine; pose=goblet:; aka=goblet
Landmine hack squat | Turn around and lean your back against the end of the bar. | gear=Landmine; pose=; main=Quads; also=Glutes
`);
lib({ group: 'Legs', gear: 'Bodyweight', main: 'Quads, Glutes', also: 'Hamstrings', steps: ['', 'Sit down until your thighs are level.', 'Push through your whole foot to stand up.'], avoid: "Don't let your heels lift or your knees fall inward." }, `
Bodyweight squat | Stand with your feet shoulder width apart and reach your arms forward. | pose=airsq; aka=air squat beginner
Chair squat | Stand in front of a chair. | pose=airsq; do=Sit back until you just touch the chair./Stand up without using your hands.; aka=sit to stand beginner
Prisoner squat | Put your hands behind your head and keep your chest up. | also=Upper back, Hamstrings
Sumo squat | Stand wide with your toes turned out. | also=Inner thighs; aka=plie
Jump squat | Stand with your feet shoulder width apart. | pose=jumpsq; also=Calves; do=Dip down, then jump as high as you can./Land softly and go again.; no=Don't land with stiff legs.
Squat pulse | Sit down into a squat. | do=Move up and down just a few centimetres./Stay low the whole time.
Wall sit | Lean your back on a wall and slide down until your thighs are level. | time; pose=wallsit; main=Quads; also=Glutes; do=Hold still with your back flat./Keep breathing.; no=Don't push on your legs with your hands.
Pistol squat | Stand on one leg with the other straight out in front. | hard; both; also=Hamstrings, Abs; do=Sit all the way down on one leg./Push through your heel to stand up.; aka=single leg
Assisted pistol squat | Hold a post or straps and stand on one leg. | both; do=Sit down slowly on one leg./Stand up, using your arms as little as you can.; aka=beginner
Box pistol squat | Stand on one leg in front of a bench. | both; do=Sit down slowly on one leg until you touch the bench./Stand up on the same leg.; aka=single leg
Shrimp squat | Stand on one leg and hold your other foot behind you. | hard; both; do=Lower until your back knee touches the floor./Push through your heel to stand up.
Sissy squat | Hold on to something and rise onto your toes. | hard; main=Quads; also=; do=Lean back and bend your knees forward./Push back up with your thighs.; no=Skip this one if your knees hurt.
Cossack squat | Stand very wide. | also=Inner thighs; do=Sit down over one leg while the other stays straight./Push back up and go to the other side.; aka=side
Reverse nordic | Kneel with your body straight and your toes flat. | hard; main=Quads; also=Abs; do=Lean back slowly without bending at the hips./Pull yourself back up with your thighs.; no=Only go as far as your knees feel fine.
Dumbbell squat | Stand with a dumbbell in each hand by your sides. | gear=Dumbbells; pose=dbsq
Dumbbell front squat | Rest the dumbbells on the front of your shoulders. | gear=Dumbbells; pose=frontsq:db; main=Quads; also=Glutes, Abs
Dumbbell sumo squat | Stand wide and hold one dumbbell between your legs. | gear=Dumbbells; main=Glutes, Quads; also=Inner thighs; aka=plie
Heel-elevated goblet squat | Put your heels on a plate and hold a dumbbell at your chest. | gear=Dumbbells; pose=goblet; main=Quads; also=Glutes; aka=cyclist
Kettlebell goblet squat | Hold the kettlebell by the sides of its handle at your chest. | gear=Kettlebell; pose=goblet:kb; also=Abs
Kettlebell front squat | Rest a kettlebell on each forearm at your shoulders. | gear=Kettlebell; pose=frontsq:kb; also=Abs
Kettlebell sumo squat | Stand wide and hold a kettlebell between your legs. | gear=Kettlebell; main=Glutes, Quads; also=Inner thighs
Band squat | Stand on a band and hold the ends at your shoulders. | gear=Band; pose=frontsq:
Suspended squat | Hold the straps and lean back a little. | gear=Rings; pose=airsq; aka=trx beginner
Exercise ball wall squat | Put an exercise ball between your lower back and a wall. | gear=Ball; pose=airsq; aka=beginner
`);
lib({ group: 'Legs', gear: 'Machine', main: 'Quads, Glutes', also: 'Hamstrings', steps: ['', 'Lower the weight until your knees bend to a right angle.', 'Push back up without locking your knees hard.'], avoid: "Don't let your lower back lift off the pad." }, `
Hack squat | Put your back on the pad and your shoulders under the pads. | pose=hack; main=Quads; also=Glutes
Narrow hack squat | Put your feet close together on the plate. | pose=hack; main=Quads; also=Glutes
Reverse hack squat | Face the machine with your chest on the pad. | main=Glutes, Quads; also=Hamstrings
Pendulum squat | Put your back on the pad and your shoulders under the pads. | pose=hack; main=Quads; also=Glutes
V-squat | Put your shoulders under the pads and stand on the plate. | pose=hack; aka=super squat
Belt squat | Put the belt around your hips and stand tall. | pose=airsq; do=Sit down until your thighs are level./Push through your whole foot to stand up.
Plate-loaded squat machine | Stand between the handles with a flat back. | pose=dbsq:grip; aka=leverage multi squat
Seated leg press | Sit with your back flat and your feet on the plate in front of you. | aka=horizontal
Vertical leg press | Lie on your back under the plate with your feet on it. | hard
One-leg leg press | Put one foot in the middle of the plate. | pose=legpress; both; aka=single
Narrow leg press | Put your feet close together low on the plate. | pose=legpress; main=Quads; also=Glutes
Wide leg press | Put your feet wide and high on the plate. | pose=legpress; main=Glutes, Hamstrings; also=Quads, Inner thighs
`);
lib({ group: 'Legs', gear: 'Dumbbells', main: 'Quads, Glutes', also: 'Hamstrings', steps: ['', 'Lower until your back knee almost touches the floor.', 'Push through your front foot to come up.'], avoid: "Don't let your front knee fall inward." }, `
Bodyweight lunge | Take a long step forward with your hands on your hips. | gear=Bodyweight; pose=split; both; aka=beginner
Reverse lunge | Stand tall, then take a long step back. | pose=lunge; both; aka=rear
Bodyweight reverse lunge | Stand tall, then take a long step back. | gear=Bodyweight; pose=split; both; aka=beginner
Walking lunge | Stand tall with a dumbbell in each hand. | pose=lunge; do=Step forward and lower until your back knee almost touches the floor./Push up and step straight into the next one.
Bodyweight walking lunge | Stand tall with your hands on your hips. | gear=Bodyweight; pose=split; do=Step forward and lower until your back knee almost touches the floor./Push up and step straight into the next one.
Barbell lunge | Rest the bar on your upper back and take a long step forward. | gear=Barbell; pose=splitbar; both
Barbell reverse lunge | Rest the bar on your upper back and take a long step back. | gear=Barbell; pose=splitbar; both
Barbell walking lunge | Rest the bar on your upper back. | gear=Barbell; pose=splitbar; do=Step forward and lower until your back knee almost touches the floor./Push up and step straight into the next one.
Front-rack lunge | Rest the bar on the front of your shoulders. | gear=Barbell; hard; both; also=Abs
Overhead lunge | Hold a weight above your head with straight arms. | hard; both; also=Shoulders, Abs
Smith machine lunge | Stand with the bar on your back and one foot far in front. | gear=Smith machine; pose=splitbar; both
Split squat | Stand with one foot far in front of the other. | pose=lunge; both
Barbell split squat | Rest the bar on your back with one foot far in front of the other. | gear=Barbell; pose=splitbar; both
Barbell Bulgarian split squat | Rest the bar on your back and one foot on a bench behind you. | gear=Barbell; pose=bulg:; both; hard; do=Lower straight down until your front thigh is level./Push through your front foot to come up.
Bodyweight Bulgarian split squat | Rest one foot on a bench behind you. | gear=Bodyweight; pose=bulg:; both; do=Lower straight down until your front thigh is level./Push through your front foot to come up.
Smith machine Bulgarian split squat | Stand with the bar on your back and one foot on a bench behind you. | gear=Smith machine; pose=bulg:; both; do=Lower straight down until your front thigh is level./Push through your front foot to come up.
ATG split squat | Put your front foot on a low step. | gear=Bodyweight; hard; both; do=Push your knee forward over your toes until your thigh covers your calf./Push back up slowly.; no=Only go as deep as your knee feels fine.
Side lunge | Stand tall with a dumbbell in each hand. | also=Inner thighs; do=Take a wide step to the side and sit down over that leg./Push back to the middle.; both; aka=lateral
Curtsy lunge | Stand tall with a dumbbell in each hand. | main=Glutes, Quads; also=Inner thighs; both; do=Step one foot back and across behind the other, then lower./Push back up to the middle.
Jumping lunge | Start at the bottom of a lunge. | gear=Bodyweight; hard; also=Calves; do=Jump up and switch legs in the air./Land softly in the next lunge.; aka=split jump scissor
Step-up | Stand in front of a box with a dumbbell in each hand. | pose=stepup; both; do=Step up and stand tall on the box./Step down slowly.; no=Don't push off with your back foot.
Bodyweight step-up | Stand in front of a box or a stair. | gear=Bodyweight; pose=stepup:; both; do=Step up and stand tall on the box./Step down slowly.; aka=beginner
Barbell step-up | Stand in front of a box with the bar on your back. | gear=Barbell; hard; both; do=Step up and stand tall on the box./Step down slowly.
Side step-up | Stand beside a box with one foot on it. | gear=Bodyweight; both; do=Push up until you stand on the box./Step down slowly.; aka=lateral
Step-down | Stand on a box with one foot hanging off the edge. | gear=Bodyweight; both; main=Quads; also=Glutes; do=Lower slowly until that heel taps the floor./Push back up with the leg on the box.; aka=poliquin peterson
Step-up with knee raise | Stand in front of a box. | gear=Bodyweight; both; do=Step up and lift your other knee high./Step down slowly.
`);
lib({ group: 'Legs', gear: 'Machine', main: 'Hamstrings', also: 'Calves', steps: ['', 'Pull your heels toward you.', 'Let your legs straighten slowly.'], avoid: "Don't lift your hips to help." }, `
Lying leg curl | Lie face down with the roller above your heels. | pose=legcurllying; aka=prone
Standing leg curl | Stand with your thigh on the pad and one heel under the roller. | both
Kneeling leg curl | Kneel with one leg on the pad and the roller on your ankle. | both
One-leg seated leg curl | Sit with one leg on the roller. | pose=legcurl; both
Dumbbell leg curl | Lie face down on a bench and hold a dumbbell between your feet. | gear=Dumbbells; pose=legcurllying; no=Have a helper place the dumbbell.
Cable leg curl | Strap a low cable to your ankle and hold on to something. | gear=Cable; both
Band leg curl | Loop a band around your ankle and fix it in front of you. | gear=Band; both
Exercise ball leg curl | Lie on your back with your heels on the ball and your hips up. | gear=Ball; also=Glutes; do=Roll the ball toward you./Roll it away slowly, hips still up.; no=Don't let your hips drop.
Slider leg curl | Lie on your back with your heels on sliders or towels, hips up. | gear=Other; also=Glutes; do=Pull your heels toward you./Slide them away slowly, hips still up.; no=Don't let your hips drop.; aka=towel
Suspended leg curl | Lie on your back with your heels in the straps, hips up. | gear=Rings; also=Glutes; do=Pull your heels toward you./Let them go away slowly, hips still up.; no=Don't let your hips drop.; aka=trx
Nordic curl | Kneel with your feet held down and your body straight. | gear=Bodyweight; hard; also=Glutes; do=Lean forward as slowly as you can./Catch yourself with your hands and push back up.; no=Start with just a few. You will be sore.; aka=natural ham raise
Assisted nordic curl | Kneel on the machine with your feet held down. | also=Glutes; do=Lean forward slowly with a straight body./Pull yourself back up.
Glute-ham raise | Put your thighs on the pad and hook your feet in. | also=Glutes, Lower back; hard; do=Lower until your body is level./Pull yourself up with the back of your legs.; aka=ghd ghr
One-leg leg extension | Sit with your back on the pad and one leg under the roller. | pose=legext; both; main=Quads; also=; do=Straighten your leg./Lower the weight slowly.; no=Don't swing the weight up.
Cable leg extension | Strap a low cable behind you to your ankle. | gear=Cable; both; main=Quads; also=; do=Straighten your leg in front of you./Bend it back slowly.; no=Don't swing your leg.
Band leg extension | Sit on a chair with a band from your ankle to the chair leg. | gear=Band; both; main=Quads; also=; do=Straighten your leg./Bend it back slowly.; no=Don't swing your leg.; aka=terminal knee
Spanish squat | Put a strong band behind both knees and step back until it's tight. | gear=Band; main=Quads; also=Glutes; do=Sit straight down with your body upright./Stand back up.; no=Check the band is fixed to something solid.
`);
lib({ group: 'Legs', gear: 'Bodyweight', main: 'Glutes', also: 'Hamstrings', steps: ['', 'Push your hips up and squeeze.', 'Lower slowly.'], avoid: "Don't arch your lower back at the top." }, `
Glute bridge | Lie on your back with your knees bent and feet flat. | pose=bridge; aka=butt lift beginner
One-leg glute bridge | Lie on your back with one foot flat and the other leg up. | both; aka=single
Barbell glute bridge | Lie on your back with the bar over your hips. | gear=Barbell; pose=bridge; aka=floor
Glute bridge hold | Lie on your back with your knees bent and feet flat. | time; pose=bridge; do=Push your hips up and hold./Keep squeezing and breathing.
Marching glute bridge | Lie on your back, feet flat, and push your hips up. | do=Lift one knee toward your chest./Put it down and lift the other, hips still up.
Frog pump | Lie on your back with the soles of your feet together. | aka=butterfly bridge
Banded glute bridge | Put a band above your knees and lie with your feet flat. | gear=Band; pose=bridge; do=Push your hips up and press your knees out./Lower slowly.
Bodyweight hip thrust | Rest your upper back on a bench with your feet flat. | pose=thrust:; aka=beginner
One-leg hip thrust | Rest your upper back on a bench and lift one foot. | both
Dumbbell hip thrust | Rest your upper back on a bench with a dumbbell on your hips. | gear=Dumbbells; pose=thrust:db
Smith machine hip thrust | Rest your upper back on a bench with the bar over your hips. | gear=Smith machine; pose=thrust
Hip thrust machine | Sit in the machine and put the belt or pad over your hips. | gear=Machine; pose=thrust:; aka=glute drive
B-stance hip thrust | Rest your back on a bench and put most of your weight on one foot. | gear=Barbell; pose=thrust; both
Exercise ball hip bridge | Lie with your upper back on the ball and your feet flat. | gear=Ball
Donkey kick | Start on your hands and knees. | both; do=Push one heel up to the ceiling with your knee bent./Lower it slowly.; aka=kickback quadruped
Fire hydrant | Start on your hands and knees. | both; main=Glutes, Outer hips; also=; do=Lift one bent knee out to the side./Lower it slowly.; no=Don't lean away from the leg you lift.
Clamshell | Lie on your side with your knees bent and feet together. | both; main=Outer hips, Glutes; also=; do=Open your top knee like a clam./Close it slowly.; no=Don't roll your hips back.; aka=band
Side-lying leg raise | Lie on your side with straight legs. | both; main=Outer hips; also=Glutes; do=Lift your top leg./Lower it slowly.; no=Don't roll your hips back.; aka=abduction
Inner thigh raise | Lie on your side with your top leg crossed over in front. | both; main=Inner thighs; also=; do=Lift your bottom leg./Lower it slowly.; no=; aka=adduction
Standing glute kickback | Hold on to something and stand tall. | pose=kickbackleg; both; do=Push one straight leg back./Bring it back slowly.
Cable glute kickback | Strap a low cable to your ankle and hold the machine. | gear=Cable; pose=kickbackleg; both; do=Push your leg back./Bring it back slowly.
Band glute kickback | Put a band around your ankles and hold on to something. | gear=Band; pose=kickbackleg; both; do=Push one leg back./Bring it back slowly.
Glute kickback machine | Lean on the pad with one foot on the plate. | gear=Machine; pose=kickbackleg; both; do=Push the plate back until your leg is almost straight./Let it come back slowly.; aka=rear kick
Hip abduction machine | Sit with the pads on the outside of your knees. | gear=Machine; main=Outer hips, Glutes; also=; do=Push your knees apart./Let them come together slowly.; no=Don't let the weights slam.; aka=abductor outer thigh
Hip adduction machine | Sit with the pads on the inside of your knees. | gear=Machine; main=Inner thighs; also=; do=Squeeze your knees together./Let them open slowly.; no=Don't start wider than is comfortable.; aka=adductor inner thigh
Cable hip abduction | Stand side-on to a low cable strapped to your far ankle. | gear=Cable; both; main=Outer hips; also=Glutes; do=Lift that leg out to the side./Bring it back slowly.; no=Don't lean to the side.
Cable hip adduction | Stand side-on to a low cable strapped to your near ankle. | gear=Cable; both; main=Inner thighs; also=; do=Pull that leg across in front of you./Let it go back slowly.; no=Don't lean to the side.
Band side walk | Put a band around your legs and bend your knees a little. | gear=Band; main=Outer hips, Glutes; also=Quads; do=Take small steps to one side./Step back the other way.; no=Keep the band tight the whole time.; aka=lateral monster
Monster walk | Put a band around your ankles and bend your knees a little. | gear=Band; main=Outer hips, Glutes; also=Quads; do=Walk forward with wide steps./Walk back the same way.; no=Keep the band tight the whole time.
Seated band abduction | Sit on a bench with a band above your knees. | gear=Band; main=Outer hips, Glutes; also=; do=Push your knees apart./Let them come together slowly.; no=
Copenhagen plank | Lie on your side with your top foot on a bench. | both; time; hard; main=Inner thighs; also=Side abs; do=Lift your hips and hold your body straight./Keep breathing.; no=Start with your knee on the bench if it's too hard.
Standing knee raise | Stand tall on one leg. | both; pose=kneedrive; main=Hips; also=Abs; do=Lift your knee to hip height./Lower it slowly.; no=Don't lean back.; aka=hip flexor
Cable hip flexion | Strap a low cable behind you to your ankle. | gear=Cable; pose=kneedrive; both; main=Hips; also=Abs; do=Lift your knee to hip height./Lower it slowly.; no=Don't lean back.; aka=hip flexor band
`);
lib({ group: 'Legs', gear: 'Machine', main: 'Calves', also: '', steps: ['', 'Rise as high as you can onto your toes.', 'Lower your heels slowly until you feel a stretch.'], avoid: "Don't bounce." }, `
Standing calf raise machine | Put your shoulders under the pads and your toes on the step. | pose=calf:
Seated calf raise | Sit with the pad on your knees and your toes on the step. | pose=calfseat
Leg press calf raise | Put just your toes on the bottom edge of the plate, legs almost straight. | do=Push the plate away with your toes./Let your toes come back slowly.; no=Keep the safety stops in.
Donkey calf raise | Bend at the hips with the pad on your lower back. | aka=rotary
Bodyweight calf raise | Stand tall and hold on to something for balance. | gear=Bodyweight; pose=calf:; aka=heel raise beginner
One-leg calf raise | Stand on one foot on the edge of a step. | gear=Bodyweight; both; aka=single
Barbell calf raise | Stand tall with the bar on your upper back. | gear=Barbell
Seated barbell calf raise | Sit on a bench with the bar across your knees. | gear=Barbell; pose=calfseat
Seated dumbbell calf raise | Sit on a bench with a dumbbell on each knee. | gear=Dumbbells; pose=calfseat
Smith machine calf raise | Stand on a block with the bar on your upper back. | gear=Smith machine
Band calf raise | Sit with your leg straight and a band around your foot. | gear=Band; both; do=Push your toes away./Let them come back slowly.
Calf raise hold | Rise onto your toes. | gear=Bodyweight; time; do=Hold still as high as you can./Keep breathing.
Pogo jump | Stand tall with your knees almost straight. | gear=Bodyweight; do=Bounce off your toes with quick, small jumps./Land on your toes and go right away.; no=Stop if your shins hurt.
Tibialis raise | Lean your back on a wall with your feet a step in front. | gear=Bodyweight; main=Shins; do=Lift your toes as high as you can./Lower them slowly.; no=; aka=shin
Tibialis machine raise | Sit down and hook your toes under the pad. | main=Shins; do=Pull your toes toward you./Lower them slowly.; aka=dorsiflexion shin tib bar
Kettlebell tibialis raise | Sit on a bench and hang a kettlebell from your toes. | gear=Kettlebell; both; main=Shins; do=Pull your toes up./Lower them slowly.; aka=shin
Heel walk | Stand on your heels with your toes up. | gear=Bodyweight; time; main=Shins; do=Walk with small steps./Keep your toes off the floor.; no=; aka=shin
`);
lib({ group: 'Legs', gear: 'Bodyweight', main: 'Quads, Glutes', also: 'Calves, Hamstrings', steps: ['', 'Bend your knees, then jump.', 'Land softly with bent knees.'], avoid: "Don't land with stiff legs." }, `
Box jump | Stand in front of a box you can easily reach. | gear=Other; pose=boxjump; do=Jump onto the box and land softly./Step back down one foot at a time.; no=Don't jump down. It's hard on your legs.; aka=plyo
Depth jump | Stand on a low box. | gear=Other; hard; do=Step off, land, and jump up right away./Land softly, then step back on the box.; aka=plyo
Broad jump | Stand with your feet shoulder width apart. | do=Swing your arms and jump as far forward as you can./Land softly, then walk back.; aka=standing long jump
Tuck jump | Stand tall with soft knees. | hard; do=Jump and pull your knees to your chest./Land softly and go again.; also=Calves, Abs
Star jump | Squat down a little. | do=Jump up and spread your arms and legs like a star./Land softly with your feet together.
Lateral bound | Stand on one leg. | do=Jump sideways onto your other leg./Hold it for a moment, then jump back.; also=Outer hips, Calves; aka=skater hops
Single-leg hop | Stand on one leg with a soft knee. | both; do=Hop forward./Land softly on the same leg and go again.
Hurdle hop | Set up a row of low cones or hurdles. | gear=Other; hard; do=Jump over each one with both feet./Land softly and go straight into the next.; aka=cone plyo
Side-to-side hop | Stand beside a line on the floor with your feet together. | also=Calves; do=Hop over the line and back./Stay light and quick.; aka=lateral cone
Frog jump | Squat down low with your hands near the floor. | do=Jump forward./Land softly back in the low squat.
Kneeling jump | Kneel on something soft with your toes flat. | hard; do=Swing your arms and jump onto your feet./Kneel back down slowly.
Seated box jump | Sit on a bench in front of a box. | gear=Other; hard; do=Swing your arms and jump from sitting onto the box./Step back down.
Bounding | Run forward with long, high steps. | hard; do=Push off hard and float in each step./Land under your hips.
`);
