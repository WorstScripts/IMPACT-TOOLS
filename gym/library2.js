// The big exercise list, part two. See library.js for how the lines work.

// ======== SHOULDERS ========
lib({ group: 'Shoulders', gear: 'Barbell', main: 'Shoulders', also: 'Triceps, Upper chest', steps: ['', 'Press straight up until your arms are straight.', 'Lower it slowly back to your shoulders.'], avoid: "Don't lean back to push the weight up." }, `
Seated barbell press | Sit with your back flat and hold the bar at your shoulders. | pose=seatohp:bar; aka=military
Push press | Hold the bar at your shoulders with soft knees. | pose=press; also=Triceps, Quads; do=Dip your knees a little, then drive the bar up./Lower it slowly back to your shoulders.; no=Don't turn the dip into a deep squat.
Behind-the-neck press | Rest the bar on your upper back. | hard; no=Skip this one if your shoulders are stiff or sore.
Z press | Sit on the floor with your legs straight out. | hard; also=Triceps, Abs
Bradford press | Hold a light bar at the front of your shoulders. | hard; do=Press it just over your head and lower it behind./Press it back over to the front.; no=Keep it light.; aka=rocky
Smith machine shoulder press | Sit under the bar with your back flat. | gear=Smith machine; pose=seatohp:bar
Machine shoulder press | Sit with your back flat and the handles at your shoulders. | gear=Machine; pose=machohp
Plate-loaded shoulder press | Sit with your back flat and the handles at your shoulders. | gear=Machine; pose=machohp; aka=hammer strength iso-lateral
Seated dumbbell press | Sit with your back flat and the dumbbells at your shoulders. | gear=Dumbbells; pose=seatohp
One-arm dumbbell press | Stand tall with one dumbbell at your shoulder. | gear=Dumbbells; pose=press:db; both; also=Triceps, Side abs
Alternating dumbbell press | Stand tall with a dumbbell at each shoulder. | gear=Dumbbells; do=Press one arm up./Lower it, then press the other.; aka=see-saw
Arnold press | Hold the dumbbells in front of your shoulders, palms facing you. | gear=Dumbbells; pose=seatohp; do=Turn your palms forward as you press up./Turn them back as you lower.
Dumbbell push press | Hold the dumbbells at your shoulders with soft knees. | gear=Dumbbells; pose=press:db; also=Triceps, Quads; do=Dip your knees a little, then drive the weights up./Lower them slowly back to your shoulders.
Kettlebell press | Rest the kettlebell on your forearm at your shoulder. | gear=Kettlebell; pose=press:kb; both
Bottoms-up kettlebell press | Hold the kettlebell upside down at your shoulder. | gear=Kettlebell; hard; both; also=Forearms, Triceps; no=Start very light and keep it away from your head.
Landmine press | Hold the end of the bar at your shoulder. | gear=Landmine; both; also=Upper chest, Triceps; do=Press it up and forward./Lower it slowly back to your shoulder.; aka=jammer
Cable shoulder press | Set two low cables and hold the handles at your shoulders. | gear=Cable
Band shoulder press | Stand on the band and hold the ends at your shoulders. | gear=Band; pose=press:
Log press | Roll the log up to your chest. | gear=Other; hard; also=Triceps, Quads; aka=strongman; do=Press it overhead until your arms are straight./Lower it to your chest, then the floor.
Pike push-up | Put your hands on the floor with your hips high. | gear=Bodyweight; do=Lower the top of your head toward the floor./Push back up.; no=Don't let your hips drop.
Elevated pike push-up | Put your feet on a bench and your hips high above your hands. | gear=Bodyweight; hard; do=Lower the top of your head toward the floor./Push back up.; no=Don't let your hips drop.
Handstand push-up | Kick up into a handstand against a wall. | gear=Bodyweight; hard; do=Lower until your head nearly touches the floor./Push back up until your arms are straight.; no=Put something soft under your head.
Handstand hold | Kick up into a handstand against a wall. | gear=Bodyweight; hard; time; also=Abs, Triceps; do=Push the floor away and squeeze your stomach./Keep breathing.; no=
Wall walk | Lie face down with your feet against a wall. | gear=Bodyweight; hard; also=Abs, Chest; do=Walk your feet up and your hands toward the wall./Walk back down slowly.; no=Come down before you are too tired.
Handstand walk | Kick up into a handstand. | gear=Bodyweight; hard; time; also=Abs, Triceps; do=Lean a little and take small steps with your hands./Tuck and roll or step down to finish.; no=Practise on something soft.
Frog stand | Squat down, put your hands flat and your knees on your elbows. | gear=Bodyweight; time; also=Abs, Triceps; do=Lean forward until your feet leave the floor./Hold still and look ahead of your hands.; no=; aka=crow pose planche
Planche lean | Start in a push-up position with your hands turned out. | gear=Bodyweight; hard; time; also=Chest, Abs; do=Lean forward with straight arms./Hold still.; no=Stop if your wrists hurt.
Planche hold | Put your hands on the floor or on bars. | gear=Bodyweight; hard; time; also=Chest, Abs; do=Lean forward until your feet lift, knees tucked or legs straight./Hold still with straight arms.; no=Master the tucked one first.; aka=tuck
`);
lib({ group: 'Shoulders', gear: 'Dumbbells', main: 'Side shoulders', also: '', steps: ['', 'Raise your arms out to the sides until they reach shoulder height.', 'Lower them slowly.'], avoid: "Don't swing or shrug the weight up." }, `
Seated lateral raise | Sit tall on the end of a bench with a dumbbell in each hand.
One-arm lateral raise | Hold on to something and stand tall with one dumbbell. | both
Leaning lateral raise | Hold a post and lean away from it with one dumbbell. | both
Lying lateral raise | Lie on your side on a bench with one dumbbell. | both; do=Raise your arm until it points up halfway./Lower it slowly.
Partial lateral raise | Stand tall with dumbbells that are a little too heavy. | do=Raise them only halfway./Lower them slowly.; aka=power partials
Cable lateral raise | Stand side-on to a low cable and hold it with your far hand. | gear=Cable; both
Machine lateral raise | Sit with your arms against the pads. | gear=Machine; aka=plate-loaded
Band lateral raise | Stand on the band and hold the ends. | gear=Band
Lu raise | Stand tall with a light weight in each hand. | do=Raise your arms out and all the way above your head./Lower them slowly.; also=Traps
Scaption raise | Stand tall with your thumbs pointing up. | do=Raise your arms up and a little to the front, like a Y./Lower them slowly.; main=Shoulders; aka=y raise
Iron cross raise | Hold light dumbbells straight out in front. | do=Open your arms out to the sides at the same height./Bring them back together slowly.; main=Shoulders; hard
`);
lib({ group: 'Shoulders', gear: 'Dumbbells', main: 'Front shoulders', also: 'Upper chest', steps: ['', 'Raise your arms in front until they reach shoulder height.', 'Lower them slowly.'], avoid: "Don't swing your body.", o: { pose: 'frontraise' } }, `
Dumbbell front raise | Stand tall with a dumbbell in each hand.
Barbell front raise | Stand tall with a light bar in front of your thighs. | gear=Barbell; pose=frontraise:bar
Plate front raise | Hold a plate by its sides in front of your thighs. | gear=Other; pose=frontraise:bar
Cable front raise | Face away from a low cable with the handle between your legs. | gear=Cable; pose=
Band front raise | Stand on the band and hold the ends in front of you. | gear=Band; pose=frontraise:
Incline front raise | Lie back on a bench set to about 45 degrees. | pose=
Front hold | Hold a weight straight out in front of you. | time; do=Keep your arms at shoulder height./Keep breathing.; aka=crucifix
`);
lib({ group: 'Shoulders', gear: 'Dumbbells', main: 'Rear shoulders', also: 'Upper back', steps: ['', 'Open your arms out to the sides, elbows a little bent.', 'Let them come back slowly.'], avoid: "Don't jerk your body to lift them." }, `
Seated rear delt fly | Sit and lean forward until your chest is near your knees.
Chest-supported rear delt fly | Lie face down on a bench set to about 30 degrees. | aka=incline reverse
Lying rear delt raise | Lie on your side on a bench with one dumbbell. | both
Rear delt machine | Sit facing the pad with your arms straight out on the handles. | gear=Machine; aka=reverse pec deck fly
Cable rear delt fly | Cross two high cables and hold one in each hand. | gear=Cable; aka=reverse
Band pull-apart | Hold a band straight out in front of you. | gear=Band; do=Pull it apart until it touches your chest./Let it come back slowly.; no=Don't shrug your shoulders.; aka=beginner
Band face pull | Fix a band at face height and hold both ends. | gear=Band; do=Pull it toward your face and spread your hands apart./Let it go back slowly.; no=Don't lean back.
Suspended rear delt fly | Hold the straps and lean back with straight arms. | gear=Rings; do=Open your arms to pull yourself up./Lower yourself slowly.; aka=trx reverse; hard
Rear delt row | Bend at the hips with a flat back and hold two dumbbells. | pose=rowdb; do=Pull your elbows up and wide./Lower them slowly.
Barbell rear delt row | Bend at the hips and hold the bar with a wide grip. | gear=Barbell; pose=row; do=Pull it to your chest with your elbows wide./Lower it slowly.
Cable rear delt row | Set a cable at chest height and hold a rope. | gear=Cable; do=Pull to your neck with your elbows high and wide./Let it go back slowly.
Prone Y raise | Lie face down on the floor or a bench with light weights. | also=Traps; do=Raise your arms up like the letter Y./Lower them slowly.
Prone T raise | Lie face down on the floor or a bench with light weights. | do=Raise your arms out like the letter T./Lower them slowly.
`);
lib({ group: 'Shoulders', gear: 'Barbell', main: 'Side shoulders, Traps', also: 'Biceps', steps: ['', 'Pull it up close to your body, elbows high.', 'Lower it slowly.'], avoid: "Stop at chest height, or your shoulders may hurt.", o: { pose: 'upright' } }, `
Barbell upright row | Stand tall and grip the bar about shoulder width.
Dumbbell upright row | Stand tall with the dumbbells in front of your thighs. | gear=Dumbbells; pose=upright:db
Cable upright row | Stand close to a low cable and hold a bar or rope. | gear=Cable; pose=upright:grip
Smith machine upright row | Stand close to the bar and unhook it. | gear=Smith machine
Band upright row | Stand on the band and hold the ends. | gear=Band; pose=upright:
Kettlebell high pull | Stand wide over a kettlebell. | gear=Kettlebell; pose=; also=Glutes, Quads; do=Stand up fast and pull it to your chest, elbows high./Lower it back between your legs.; aka=sumo deadlift high pull
Barbell high pull | Hold the bar just above your knees. | hard; pose=upright; also=Glutes, Quads; do=Jump your hips forward and pull the bar to your chest./Lower it with control.
`);
lib({ group: 'Shoulders', gear: 'Cable', main: 'Rotator cuff', also: '', steps: ['', 'Turn your forearm outward without moving your elbow.', 'Let it come back slowly.'], avoid: 'Keep it light. These are small muscles.', o: { both: 1 } }, `
Cable external rotation | Stand side-on with your elbow at your side, bent to a right angle.
Cable internal rotation | Stand side-on with your elbow at your side, bent to a right angle. | do=Turn your forearm in toward your belly./Let it go back slowly.
Band external rotation | Hold a band with your elbow at your side, bent to a right angle. | gear=Band
Band internal rotation | Fix a band beside you and keep your elbow at your side. | gear=Band; do=Turn your forearm in toward your belly./Let it go back slowly.
Lying external rotation | Lie on your side with your top elbow on your ribs. | gear=Dumbbells; do=Turn the dumbbell up toward the ceiling./Lower it slowly.
Lying internal rotation | Lie on your side and hold the dumbbell in your bottom hand. | gear=Dumbbells; do=Turn the dumbbell up toward your belly./Lower it slowly.
Cuban press | Stand tall with light dumbbells. | gear=Dumbbells; hard; both=; also=Shoulders, Traps; do=Pull your elbows up, turn your hands up, then press./Go back the same way.
Kettlebell halo | Hold a kettlebell upside down in front of your face. | gear=Kettlebell; both=; main=Shoulders; also=Abs; do=Circle it slowly around your head./Circle back the other way.; no=Go slowly and mind your head.
Scapular push-up | Start in a push-up position with straight arms. | gear=Bodyweight; both=; main=Serratus; also=Chest; do=Let your chest sink between your shoulders./Push the floor away to round your upper back.; no=Don't bend your elbows.; aka=scap
Wall slide | Stand with your back and arms flat on a wall. | gear=Bodyweight; both=; main=Upper back; also=Shoulders; do=Slide your arms up as high as you can./Slide them back down.; no=Don't let your lower back leave the wall.; aka=angel beginner
Dumbbell around the world | Lie on a bench with light dumbbells by your hips. | gear=Dumbbells; both=; main=Shoulders, Chest; do=Circle your arms out and above your head./Circle back the same way.
`);
lib({ group: 'Shoulders', gear: 'Bodyweight', main: 'Neck', also: '', steps: ['', 'Push gently and hold.', 'Relax slowly.'], avoid: 'Go gently and stop if anything hurts.' }, `
Neck hold front and back | Put your hand on your forehead, then on the back of your head. | time; aka=isometric
Neck hold sides | Put your hand on the side of your head. | time; both; aka=isometric
Chin tuck | Sit or stand tall. | do=Pull your chin straight back./Relax slowly.; aka=posture
Plate neck curl | Lie on your back on a bench with a light plate on your forehead. | gear=Other; do=Curl your chin to your chest./Lower slowly.; aka=flexion
Plate neck extension | Lie face down on a bench with a light plate on the back of your head. | gear=Other; do=Lift your head until it's level./Lower slowly.
Neck harness extension | Sit and lean forward with the harness on your head. | gear=Other; do=Lift your head./Lower it slowly.
Neck machine | Sit with your head against the pad. | gear=Machine; do=Push the pad slowly./Let it come back slowly.; aka=4-way
`);

// ======== ARMS ========
lib({ group: 'Arms', gear: 'Barbell', main: 'Biceps', also: 'Forearms', steps: ['', 'Curl the weight up without moving your elbows.', 'Lower it slowly until your arms are straight.'], avoid: "Don't swing your body to lift it." }, `
Barbell curl | Stand tall and grip the bar about shoulder width. | pose=curl:bar
Wide-grip barbell curl | Stand tall and grip the bar wider than your shoulders. | pose=curl:bar
Close-grip barbell curl | Stand tall and grip the bar with your hands close together. | pose=curl:bar
EZ bar curl | Stand tall and hold the bent parts of the bar. | gear=EZ bar; pose=curl:bar
Drag curl | Stand tall with the bar against your thighs. | do=Drag the bar up your body, elbows going back./Lower it slowly along your body.; no=Don't let the bar drift away from you.
Cheat curl | Stand tall with a bar that is a little too heavy. | hard; do=Use a small swing to get it up./Lower it as slowly as you can.; no=Keep your back straight. The slow way down is the point.
Reverse curl | Stand tall with your palms facing down. | pose=curl:bar; main=Forearms; also=Biceps
Reverse dumbbell curl | Stand tall with your palms facing down. | gear=Dumbbells; pose=curl; main=Forearms; also=Biceps
Dumbbell reverse preacher curl | Rest your upper arms on the pad, palms facing down. | gear=Dumbbells; pose=preacher:db; main=Forearms; also=Biceps
EZ bar preacher curl | Rest the back of your upper arms on the pad. | gear=EZ bar; pose=preacher
Dumbbell preacher curl | Rest the back of one upper arm on the pad. | gear=Dumbbells; pose=preacher:db; both
Hammer preacher curl | Rest one upper arm on the pad, thumb pointing up. | gear=Dumbbells; pose=preacher:bell; both; main=Biceps, Forearms; also=
Machine preacher curl | Sit down and rest your upper arms on the pad. | gear=Machine; pose=preacher:grip
Machine biceps curl | Sit down and line your elbows up with the turning point. | gear=Machine; pose=preacher:grip
Cable preacher curl | Put a preacher bench in front of a low cable. | gear=Cable; pose=preacher:grip
Alternating dumbbell curl | Stand tall with a dumbbell in each hand. | gear=Dumbbells; do=Curl one arm up, turning your palm up./Lower it, then curl the other.
Seated dumbbell curl | Sit tall on the end of a bench. | gear=Dumbbells; pose=curlseat
Incline dumbbell curl | Lie back on a bench set to about 60 degrees, arms hanging. | gear=Dumbbells; pose=curlseat
Incline hammer curl | Lie back on a bench set to about 60 degrees, thumbs forward. | gear=Dumbbells; pose=curlseat:bell; main=Biceps, Forearms; also=
Spider curl | Lie with your chest on a bench set to about 45 degrees, arms hanging. | gear=Dumbbells; aka=prone incline
Concentration curl | Sit and rest your elbow on the inside of your thigh. | gear=Dumbbells; both
Cross-body hammer curl | Stand tall with a dumbbell in each hand, thumbs forward. | gear=Dumbbells; main=Biceps, Forearms; also=; do=Curl one up toward your other shoulder./Lower it, then switch.
Zottman curl | Stand tall with your palms facing up. | gear=Dumbbells; pose=curl; main=Biceps, Forearms; also=; do=Curl up, then turn your palms down at the top./Lower them slowly with your palms down.
Kettlebell curl | Hold the kettlebell by the sides of its handle. | gear=Kettlebell; pose=curl:kb
Cable curl | Stand facing a low cable and hold the bar. | gear=Cable; pose=curl:grip
Rope hammer curl | Stand facing a low cable and hold the rope, thumbs up. | gear=Cable; pose=curl:grip; main=Biceps, Forearms; also=
One-arm cable curl | Stand facing a low cable and hold one handle. | gear=Cable; pose=curl:grip; both
Behind-the-back cable curl | Face away from a low cable with your arm behind you. | gear=Cable; both; aka=bayesian
High cable curl | Stand between two high cables with your arms out to the sides. | gear=Cable; do=Curl your hands toward your ears./Let them go back slowly.; aka=crossover overhead
Lying cable curl | Lie on your back facing a low cable. | gear=Cable
Band curl | Stand on the band and hold the ends. | gear=Band; pose=curl:
Bodyweight curl | Hold the rings or straps, palms up, and lean back. | gear=Rings; do=Curl your body up to your hands./Lower yourself slowly.; aka=trx suspended pelican; no=Don't let your elbows drop.
21s curl | Stand tall with a light bar. | pose=curl:bar; do=Do 7 half reps at the bottom, then 7 at the top./Finish with 7 full reps.; aka=twenty ones
Plate curl | Hold a plate by its sides. | gear=Other; pose=curl:bar
`);
lib({ group: 'Arms', gear: 'Dumbbells', main: 'Triceps', also: '', steps: ['', 'Lower the weight by bending only your elbows.', 'Straighten your arms again.'], avoid: "Don't let your elbows move or flare out." }, `
EZ bar skull crusher | Lie down and hold the bar above your shoulders. | gear=EZ bar; pose=skull:bar; aka=lying triceps extension
Barbell skull crusher | Lie down and hold the bar above your shoulders. | gear=Barbell; pose=skull:bar; aka=lying triceps extension
Incline skull crusher | Lie back on a bench set to about 30 degrees. | gear=EZ bar
Decline skull crusher | Lie on a bench that slopes down. | gear=EZ bar
Smith machine skull crusher | Lie under the bar with it above your forehead. | gear=Smith machine; pose=skull:bar
Cable lying triceps extension | Lie on your back with a low cable behind your head. | gear=Cable
Band skull crusher | Lie down with a band fixed low behind your head. | gear=Band
Tate press | Lie down with the dumbbells above your chest, elbows out. | do=Bend your elbows until the dumbbells touch your chest./Straighten your arms again.; no=
JM press | Lie down and hold the bar above your upper chest. | gear=Barbell; hard; do=Lower it toward your chin, bending your elbows forward./Push back up.; no=Start light.
Rolling triceps extension | Lie on your back with the dumbbells above you. | do=Lower them by your shoulders, then roll your elbows back./Roll forward and straighten your arms.
Close-grip dumbbell press | Lie down and hold the dumbbells close together above you. | pose=bench:db; also=Chest; do=Lower them with your elbows close to your body./Press up until your arms are straight.; no=
Smith machine close-grip press | Lie under the bar and grip it about shoulder width. | gear=Smith machine; pose=bench; also=Chest; do=Lower it with your elbows close to your body./Press up until your arms are straight.; no=Don't grip so close that your wrists bend.
Overhead dumbbell extension | Hold one dumbbell above your head with both hands. | pose=ohext; aka=french press
One-arm overhead extension | Hold one dumbbell above your head. | pose=ohext; both
Seated overhead extension | Sit tall and hold one dumbbell above your head. | aka=french press
Overhead barbell extension | Hold the bar above your head with a narrow grip. | gear=Barbell; pose=ohext:bar; aka=french press
EZ bar overhead extension | Hold the bar above your head. | gear=EZ bar; pose=ohext:bar; aka=french press
Kettlebell overhead extension | Hold the kettlebell by its handle above your head. | gear=Kettlebell; pose=ohext:kb
Cable overhead extension | Face away from the cable and hold the rope behind your head. | gear=Cable; pose=ohext:grip; do=Straighten your arms up and forward./Bend your elbows slowly.; aka=rope
Band overhead extension | Stand on the band and hold it behind your head. | gear=Band; pose=ohext:; do=Straighten your arms above your head./Bend your elbows slowly.
Machine triceps extension | Sit down with your elbows on the pad. | gear=Machine; do=Push down until your arms are straight./Let the handles come back slowly.; aka=press
`);
lib({ group: 'Arms', gear: 'Cable', main: 'Triceps', also: '', steps: ['', 'Push down until your arms are straight.', 'Let the handle rise slowly without moving your elbows.'], avoid: "Don't lean your body weight onto it.", o: { pose: 'pushdown' } }, `
Rope pushdown | Hold the rope with your elbows by your sides. | do=Push down and spread the rope apart./Let it rise slowly without moving your elbows.
V-bar pushdown | Hold the angled bar with your elbows by your sides.
Reverse-grip pushdown | Hold the bar with your palms facing up.
One-arm pushdown | Hold one handle with your elbow by your side. | both
Band pushdown | Fix a band high above you and hold it, elbows by your sides. | gear=Band
Cross-body cable extension | Reach across your body for a high cable. | pose=; both; do=Pull down and out until your arm is straight./Let it go back slowly.; no=Don't move your upper arm.
Dumbbell kickback | Bend at the hips with your elbows high by your sides. | gear=Dumbbells; pose=trikick; do=Straighten your arms back./Bend them slowly.; no=Don't let your elbows drop.
Cable kickback | Bend at the hips facing a low cable, elbow high. | pose=trikick:grip; both; do=Straighten your arm back./Bend it slowly.; no=Don't let your elbow drop.; aka=triceps
Band kickback | Stand on a band, bend at the hips and hold your elbows high. | gear=Band; pose=trikick:; do=Straighten your arms back./Bend them slowly.; no=Don't let your elbows drop.; aka=triceps
Bench dip | Put your hands on a bench behind you and your feet out in front. | gear=Bodyweight; pose=benchdip; also=Chest, Front shoulders; do=Lower until your elbows bend to a right angle./Push back up.; no=Don't go lower than your shoulders allow.; aka=beginner
Weighted bench dip | Sit between two benches with a plate on your lap. | gear=Bodyweight; pose=benchdip; also=Chest, Front shoulders; hard; do=Lower until your elbows bend to a right angle./Push back up.; no=Have a helper put the plate on.
Dip machine | Sit down and hold the handles by your sides. | gear=Machine; pose=seatdip; also=Chest; do=Push down until your arms are straight./Let them rise slowly.; no=Don't shrug your shoulders up.; aka=seated
Triceps push-up on bar | Put your hands on a bar or bench with your body straight. | gear=Bodyweight; pose=; do=Bend your elbows until your head goes under the bar./Push back until your arms are straight.; no=Don't let your hips sag.; aka=bodyweight skull crusher extension
Suspended triceps extension | Hold the straps in front of your face and lean forward. | gear=Rings; pose=; do=Bend your elbows until your hands are by your head./Push back until your arms are straight.; no=Don't let your hips sag.; aka=trx
`);
lib({ group: 'Arms', gear: 'Dumbbells', main: 'Forearms', also: '', steps: ['', 'Curl your wrists up.', 'Lower them slowly.'], avoid: "Keep it light and don't lift your arms." }, `
Dumbbell wrist curl | Rest your forearms on your thighs or a bench, palms up.
Barbell wrist curl | Rest your forearms on your thighs or a bench, palms up. | gear=Barbell
Behind-the-back wrist curl | Stand tall with the bar behind your legs. | gear=Barbell
Cable wrist curl | Kneel with your forearms on a bench in front of a low cable. | gear=Cable
Dumbbell wrist extension | Rest your forearms on your thighs or a bench, palms down. | do=Lift the back of your hands up./Lower them slowly.; aka=reverse wrist curl
Barbell wrist extension | Rest your forearms on your thighs or a bench, palms down. | gear=Barbell; do=Lift the back of your hands up./Lower them slowly.; aka=reverse wrist curl
Wrist rotation | Hold a dumbbell or hammer with your forearm on a bench. | both; do=Turn your palm up./Turn it down slowly.; aka=pronation supination
Wrist roller | Hold the roller out in front of you. | gear=Other; do=Roll the weight up by turning your wrists./Roll it back down slowly.; no=
Finger curl | Let the bar roll down to your fingertips. | gear=Barbell; do=Close your fingers and make a fist./Open them slowly.; no=
Hand gripper | Hold the gripper in one hand. | gear=Other; both; do=Squeeze it closed./Open it slowly.; no=
Plate pinch | Hold two plates together with just your fingers. | gear=Other; time; do=Stand tall and keep them from slipping./Put them down before they fall.; no=Keep your toes out of the way.
Dead hang | Hang from a bar with straight arms. | gear=Bodyweight; time; pose=deadhang; also=Lats; do=Hold on with your shoulders pulled down a little./Keep breathing.; no=; aka=bar hang
One-arm hang | Hang from a bar with one hand. | gear=Bodyweight; time; both; hard; also=Lats; do=Hold on and stay still./Keep breathing.; no=
Towel hang | Hang from a towel looped over a bar. | gear=Bodyweight; time; hard; also=Lats; do=Hold on and stay still./Keep breathing.; no=
Fingertip push-up | Start in a push-up position on your fingertips. | gear=Bodyweight; hard; also=Chest, Triceps; do=Lower your chest to the floor./Push back up.; no=Do it on your knees first.
`);

// ======== ABS ========
lib({ group: 'Abs', gear: 'Bodyweight', main: 'Abs', also: '', steps: ['', 'Curl your shoulders up.', 'Lower them slowly.'], avoid: "Don't pull on your neck." }, `
Bicycle crunch | Lie on your back with your hands by your head and legs up. | also=Side abs; do=Bring one elbow to the opposite knee./Switch sides like you are cycling.; aka=air bike
Reverse crunch | Lie on your back with your knees bent above your hips. | main=Lower abs; do=Curl your hips off the floor./Lower them slowly.; no=Don't swing your legs.
Legs-up crunch | Lie on your back with your legs straight up. | aka=vertical toe touch
Long-arm crunch | Lie on your back with your arms straight above your head.
Oblique crunch | Lie on your side with your knees bent. | main=Side abs; both
Cross-body crunch | Lie on your back with your knees bent. | also=Side abs; do=Curl up and turn one elbow to the opposite knee./Lower slowly and switch sides.
Heel touch | Lie on your back with your knees bent and shoulders a little up. | main=Side abs; also=Abs; do=Reach down and touch one heel./Reach for the other.; aka=penguin
Weighted crunch | Hold a plate on your chest. | pose=crunch
Decline crunch | Hook your feet on a bench that slopes down.
Exercise ball crunch | Lie with your lower back on the ball. | gear=Ball
Cable crunch | Kneel below a high cable and hold the rope by your head. | gear=Cable; do=Curl your elbows down to your thighs./Come back up slowly.; no=Don't pull with your arms.; aka=rope
Standing cable crunch | Stand facing away from a high cable with the rope by your head. | gear=Cable; do=Curl your ribs down to your hips./Come back up slowly.; no=Don't pull with your arms.
Crunch machine | Sit down and hold the handles. | gear=Machine; do=Curl forward with your stomach./Go back slowly.; no=Don't pull with your arms.; aka=ab
Sit-up | Lie on your back with your knees bent. | pose=situp; also=Hips; do=Sit all the way up./Roll back down slowly.
Decline sit-up | Hook your feet on a bench that slopes down. | also=Hips; do=Sit all the way up./Roll back down slowly.
Weighted sit-up | Hold a plate on your chest with your knees bent. | pose=situp; also=Hips; do=Sit all the way up./Roll back down slowly.
Butterfly sit-up | Lie on your back with the soles of your feet together. | also=Hips; do=Sit up and touch your feet./Roll back down slowly.; aka=abmat crossfit
GHD sit-up | Sit on the GHD machine with your feet hooked in. | gear=Machine; hard; also=Hips; do=Lean back until your hands reach toward the floor./Straighten your legs fast to sit up.; no=Start with a few and only lean back halfway.
V-up | Lie flat with your arms above your head. | hard; also=Hips; do=Lift your arms and straight legs until they meet./Lower slowly.; aka=jackknife
Tuck-up | Lie flat with your arms above your head. | also=Hips; do=Sit up and pull your knees to your chest./Stretch back out slowly.
Single-leg V-up | Lie flat with your arms above your head. | do=Lift one leg and reach for your foot./Lower slowly and switch.
Seated knee tuck | Sit on a bench and lean back, legs out. | do=Pull your knees to your chest./Stretch your legs out slowly.; aka=leg pull-in; no=
Flutter kick | Lie on your back with your legs just off the floor. | time; main=Lower abs; do=Kick your feet up and down in small moves./Keep your lower back on the floor.; no=
Scissor kick | Lie on your back with your legs just off the floor. | time; main=Lower abs; do=Cross your feet over and under each other./Keep your lower back on the floor.; no=
Lying leg raise | Lie on your back with straight legs, hands by your sides. | pose=legraiselie; main=Lower abs; also=Hips; do=Raise your legs until they point up./Lower them slowly, without touching the floor.; no=Don't let your lower back lift off the floor.
Bench leg raise | Lie on a bench and hold on behind your head. | main=Lower abs; also=Hips; do=Raise your legs until they point up./Lower them slowly.; no=Don't let your lower back lift.
Dragon flag | Lie on a bench and hold on tight behind your head. | hard; do=Lift your whole body straight up onto your shoulders./Lower it slowly as one straight piece.; no=Bend your knees if your back arches.
Toe touch | Lie on your back with your legs straight up. | do=Reach up and touch your toes./Lower slowly.
Dead bug | Lie on your back with your arms and knees up. | do=Lower one arm and the opposite leg./Come back and switch sides.; no=Don't let your lower back lift off the floor.; aka=beginner
Stomach vacuum | Breathe all the way out. | time; do=Pull your belly button in toward your back./Hold, then relax and breathe.; no=
`);
lib({ group: 'Abs', gear: 'Bodyweight', main: 'Lower abs', also: 'Hips, Forearms', steps: ['', 'Raise your legs.', 'Lower them slowly.'], avoid: "Don't swing." }, `
Hanging knee raise | Hang from a bar with straight arms. | pose=hangknee; do=Pull your knees up to your hips or higher./Lower them slowly.; aka=beginner
Toes to bar | Hang from a bar with straight arms. | hard; do=Lift your feet until they touch the bar./Lower them slowly.; aka=crossfit
Knees to elbows | Hang from a bar with straight arms. | hard; do=Pull your knees up until they touch your elbows./Lower them slowly.
Hanging oblique raise | Hang from a bar with straight arms. | main=Side abs; do=Pull your knees up to one side./Lower them slowly and switch sides.
Hanging windshield wiper | Hang and lift your straight legs to the bar. | hard; main=Side abs; do=Turn your legs to one side./Turn them to the other side slowly.
Captain's chair knee raise | Rest your forearms on the pads with your back flat. | gear=Machine; also=Hips; do=Pull your knees up./Lower them slowly.; aka=parallel bar vertical
Captain's chair leg raise | Rest your forearms on the pads with your back flat. | gear=Machine; also=Hips; do=Raise straight legs until they are level./Lower them slowly.; aka=parallel bar vertical
L-sit | Sit between two bars or blocks and push yourself up. | hard; time; also=Triceps, Hips; do=Hold your legs straight out in front./Keep your shoulders down and breathe.; no=Start with your knees bent.
V-sit hold | Sit and lean back with your legs up, like a V. | time; also=Hips; main=Abs; do=Hold still with your chest up./Keep breathing.; no=; aka=boat pose
`);
lib({ group: 'Abs', gear: 'Bodyweight', main: 'Abs', also: 'Shoulders', steps: ['', 'Hold your body in one straight line.', 'Keep breathing.'], avoid: "Don't let your hips sag or rise.", o: { time: 1 } }, `
High plank | Put your hands under your shoulders with straight arms.
Knee plank | Rest on your forearms and knees. | aka=beginner
Weighted plank | Have a helper put a plate on your back. | pose=plank; hard
RKC plank | Set up like a normal plank. | pose=plank; do=Squeeze your whole body as hard as you can./Take short breaths.; aka=hard style
Side plank | Lie on your side and rest on one forearm. | both; main=Side abs; do=Lift your hips until your body is straight./Keep breathing.; no=Don't let your hips drop.
Knee side plank | Lie on your side and rest on one forearm and your knees. | both; main=Side abs; do=Lift your hips./Keep breathing.; no=Don't let your hips drop.; aka=beginner
Side plank dip | Start in a side plank. | both; main=Side abs; time=; do=Lower your hips toward the floor./Lift them back up.
Reverse plank | Sit with your hands behind you and legs straight. | main=Lower back, Glutes; do=Lift your hips until your body is straight./Keep breathing.; no=Don't let your hips drop.
Hollow hold | Lie on your back. | also=; do=Lift your shoulders and legs just off the floor./Keep your lower back pressed down.; no=Bend your knees if your back lifts.
Hollow rock | Lie in a hollow hold, arms above your head. | also=; hard; do=Rock forward and back without changing shape./Keep your lower back round.; no=
Bear plank hold | Start on your hands and knees. | also=Shoulders, Quads; do=Lift your knees just off the floor./Keep your back flat and breathe.; no=; aka=hover
Plank shoulder tap | Start in a high plank. | time=; do=Tap your shoulder with the opposite hand./Switch hands and keep your hips still.; no=Don't rock side to side.
Plank jack | Start in a high plank. | do=Jump your feet apart./Jump them back together.; no=
Plank up-down | Start in a forearm plank. | time=; also=Shoulders, Triceps; do=Push up onto one hand, then the other./Go back down one arm at a time.; aka=commando
Plank leg lift | Start in a plank. | time=; also=Glutes; do=Lift one straight leg./Lower it and lift the other.
Plank hip dip | Start in a forearm plank. | time=; main=Side abs; do=Turn your hips to one side until they nearly touch the floor./Turn to the other side.; no=
Plank pull-through | Start in a high plank with a weight beside you. | gear=Kettlebell; time=; do=Reach under and pull the weight to the other side./Switch hands.; no=Don't let your hips twist.
Body saw | Start in a forearm plank with your feet on sliders. | gear=Other; time=; hard; do=Push your body back a little./Pull it forward again.
Suspended knee tuck | Put your feet in the straps in a push-up position. | gear=Rings; time=; do=Pull your knees to your chest./Stretch them back out.; aka=trx
Suspended pike | Put your feet in the straps in a push-up position. | gear=Rings; time=; hard; do=Lift your hips high with straight legs./Lower back to a straight line.; aka=trx
Exercise ball pull-in | Put your shins on a ball in a push-up position. | gear=Ball; time=; do=Pull your knees to your chest./Roll the ball back out.; aka=knee tuck
Exercise ball pike | Put your shins on a ball in a push-up position. | gear=Ball; time=; hard; do=Lift your hips high with straight legs./Roll back to a straight line.
Stir the pot | Rest your forearms on an exercise ball in a plank. | gear=Ball; hard; do=Make small circles with your elbows./Circle the other way.
Mountain climber | Start in a push-up position. | pose=climber; do=Run your knees to your chest one at a time./Keep your hips low.; no=Don't bounce your hips.; also=Shoulders, Hips
Cross-body mountain climber | Start in a push-up position. | main=Side abs, Abs; do=Bring one knee to the opposite elbow./Switch legs quickly.; no=
`);
lib({ group: 'Abs', gear: 'Other', main: 'Abs', also: 'Lats, Shoulders', steps: ['', 'Roll forward slowly with your back a little round.', 'Pull yourself back with your stomach.'], avoid: "Don't let your lower back sag." }, `
Ab wheel rollout | Kneel and hold the wheel under your shoulders. | pose=rollout; aka=roller
Standing ab wheel rollout | Stand and put the wheel on the floor in front of your feet. | hard
Barbell rollout | Kneel behind a bar with round plates on it. | gear=Barbell; pose=rollout; aka=ab
Exercise ball rollout | Kneel with your forearms on the ball. | gear=Ball; aka=beginner
Suspended fallout | Hold the straps and lean forward with straight arms. | gear=Rings; do=Let your arms go forward slowly./Pull them back with your stomach.; aka=trx
`);
lib({ group: 'Abs', gear: 'Cable', main: 'Side abs', also: 'Abs', steps: ['', 'Turn and pull the handle across your body.', 'Let it go back slowly.'], avoid: "Turn your whole upper body, not just your arms." }, `
High to low wood chop | Stand side-on to a high cable and hold it with both hands. | both; do=Pull it down across your body to your far knee./Let it go back slowly.; aka=woodchopper
Low to high wood chop | Stand side-on to a low cable and hold it with both hands. | both; do=Pull it up across your body above your far shoulder./Let it go back slowly.; aka=woodchopper lift
Cable twist | Stand side-on to a cable at chest height. | both; aka=russian horizontal chop
Band wood chop | Fix a band high beside you and hold it with both hands. | gear=Band; both; do=Pull it down across your body to your far knee./Let it go back slowly.
Pallof press | Stand side-on to a cable and hold it at your chest. | both; do=Push it straight out and don't let it turn you./Bring it back to your chest.; no=Keep your hips facing forward.; aka=anti-rotation
Band Pallof press | Fix a band beside you and hold it at your chest. | gear=Band; both; do=Push it straight out and don't let it turn you./Bring it back to your chest.; no=Keep your hips facing forward.; aka=anti-rotation
Landmine twist | Hold the end of the bar up with both hands. | gear=Landmine; do=Swing it down to one hip in an arc./Swing it over to the other hip.; aka=180 rainbow rotation
Torso rotation machine | Sit down with the pads against your chest or back. | gear=Machine; both; do=Turn slowly to one side./Come back slowly.; no=Don't use your arms or go fast.; aka=rotary twist
Dumbbell side bend | Stand tall with one dumbbell by your side. | gear=Dumbbells; both; do=Bend down to the side of the weight./Come back up tall.; no=Don't lean forward.
Cable side bend | Stand side-on to a low cable. | both; do=Bend toward the cable./Come back up tall.; no=Don't lean forward.
Side bend on back extension bench | Put your hip on the pad, side-on. | gear=Bodyweight; both; do=Bend down to the side./Come back up until you are straight.
Weighted Russian twist | Sit and lean back with a plate or ball in your hands. | gear=Ball; do=Turn to one side./Turn to the other side. Both sides count as one rep.
Lying windshield wiper | Lie on your back with your legs up and arms out. | gear=Bodyweight; do=Lower your legs to one side./Bring them over to the other side.; no=Bend your knees if it's too hard.
Standing side crunch | Stand with your hands by your head. | gear=Bodyweight; both; do=Bring your knee up to your elbow at the side./Lower it slowly.; no=; aka=beginner oblique
Kettlebell windmill | Hold a kettlebell above your head and turn your feet out. | gear=Kettlebell; both; hard; also=Shoulders, Hamstrings; do=Push your hip out and reach down to your foot./Stand back up, eyes on the kettlebell.; no=Learn it with no weight first.
Suitcase carry | Stand tall with one heavy weight at your side. | gear=Dumbbells; both; time; pose=carry; also=Forearms, Abs; do=Walk slowly and don't lean./Put it down and switch sides.; no=
`);

// ======== WHOLE BODY ========
lib({ group: 'Full body', gear: 'Barbell', main: 'Glutes, Quads', also: 'Traps, Shoulders, Hamstrings', steps: ['', 'Stand up fast and pull.', 'Lower it with control.'], avoid: 'Learn it with an empty bar first.' }, `
Power clean | Stand with the bar over your feet and a flat back. | hard; pose=clean; do=Stand up fast and catch the bar on your shoulders./Lower it with control.; aka=olympic
Clean | Stand with the bar over your feet and a flat back. | hard; do=Stand up fast, then drop under the bar into a squat./Stand up with it, then lower it.; aka=squat olympic
Hang clean | Stand with the bar at your thighs. | hard; do=Dip, then jump and catch the bar on your shoulders./Lower it back to your thighs.; aka=olympic power
Clean and jerk | Stand with the bar over your feet and a flat back. | hard; main=Glutes, Quads, Shoulders; do=Pull it to your shoulders, then drive it overhead./Lower it with control.; aka=olympic
Clean and press | Stand with the bar over your feet and a flat back. | hard; main=Glutes, Quads, Shoulders; do=Pull it to your shoulders, then press it overhead./Lower it with control.
Push jerk | Hold the bar at the front of your shoulders. | hard; main=Shoulders, Quads; do=Dip and drive, then drop under with straight arms./Stand up tall, then lower it.; aka=power
Split jerk | Hold the bar at the front of your shoulders. | hard; main=Shoulders, Quads; do=Dip and drive, then land with one foot forward and one back./Bring your feet together, then lower it.; aka=olympic
Power snatch | Stand with a very wide grip and a flat back. | hard; pose=snatch; main=Glutes, Shoulders; do=Stand up fast and pull the bar overhead in one go./Lower it with control.; aka=olympic
Snatch | Stand with a very wide grip and a flat back. | hard; main=Glutes, Shoulders; do=Pull the bar up and drop under it into a squat./Stand up with it overhead, then lower it.; aka=squat olympic; key=snatchlift
Hang snatch | Stand with a very wide grip and the bar at your hips. | hard; main=Glutes, Shoulders; do=Dip, then jump and catch the bar overhead./Lower it back to your hips.; aka=olympic power
Snatch balance | Stand with the bar on your upper back and a wide grip. | hard; main=Shoulders, Quads; do=Drop into a squat as you push the bar overhead./Stand up with it overhead.
Clean pull | Stand with the bar over your feet and a flat back. | hard; main=Glutes, Traps; do=Stand up fast and shrug at the top, arms straight./Lower it with control.; aka=snatch
Muscle clean | Stand with the bar at your thighs. | hard; do=Pull it up and turn it onto your shoulders with straight legs./Lower it with control.; aka=snatch
Thruster | Hold the bar at the front of your shoulders. | pose=thruster; main=Quads, Shoulders; also=Glutes, Triceps; do=Squat, then stand up and press it overhead in one go./Lower it to your shoulders and go again.; no=Don't let your elbows drop in the squat.; aka=crossfit
Dumbbell thruster | Hold the dumbbells at your shoulders. | gear=Dumbbells; pose=thruster:db; main=Quads, Shoulders; also=Glutes, Triceps; do=Squat, then stand up and press overhead in one go./Lower to your shoulders and go again.; no=
Kettlebell thruster | Rest a kettlebell on each forearm at your shoulders. | gear=Kettlebell; pose=thruster:kb; main=Quads, Shoulders; also=Glutes, Triceps; do=Squat, then stand up and press overhead in one go./Lower to your shoulders and go again.; no=
Dumbbell clean | Stand with a dumbbell beside each leg. | gear=Dumbbells; pose=clean:db; do=Stand up fast and catch them at your shoulders./Lower them with control.; no=
Dumbbell snatch | Put one dumbbell on the floor between your feet. | gear=Dumbbells; both; pose=snatch:db; main=Glutes, Shoulders; do=Stand up fast and pull it overhead in one go./Lower it with control.; no=
Devil's press | Put your hands on two dumbbells on the floor. | gear=Dumbbells; hard; main=Shoulders, Glutes; also=Chest, Abs; do=Do a burpee, then swing both dumbbells overhead./Lower them to the floor and go again.; no=
Man maker | Put your hands on two dumbbells on the floor. | gear=Dumbbells; hard; main=Chest, Shoulders, Quads; also=Upper back, Abs; do=Push up, row each arm, then jump your feet in./Stand up and press overhead.; no=
Dumbbell curl to press | Stand tall with a dumbbell in each hand. | gear=Dumbbells; main=Biceps, Shoulders; also=Triceps; do=Curl them up, then press overhead./Lower the same way.; no=
Squat to press machine | Stand under the handles at your shoulders. | gear=Machine; pose=thruster:grip; main=Quads, Shoulders; also=Glutes; do=Squat, then stand up and press./Lower with control.; no=; aka=jammer viking
`);
lib({ group: 'Full body', gear: 'Kettlebell', main: 'Glutes, Hamstrings', also: 'Lower back, Shoulders', steps: ['Stand with the kettlebell a step in front of you.', 'Snap your hips forward to swing it up.', 'Let it swing back between your legs.'], avoid: "Don't squat it up or lift with your arms." }, `
Kettlebell swing | Stand with the kettlebell a step in front of you. | pose=swing; aka=russian
One-arm kettlebell swing | Stand with the kettlebell a step in front of you. | pose=swing; both
American kettlebell swing | Stand with the kettlebell a step in front of you. | hard; do=Snap your hips forward and swing it overhead./Let it swing back between your legs.
Kettlebell clean | Stand with the kettlebell a step in front of you. | both; do=Swing it back, then pull it up to rest on your forearm./Let it swing back down.; no=Keep it close so it doesn't bang your arm.
Kettlebell snatch | Stand with the kettlebell a step in front of you. | both; hard; main=Glutes, Shoulders; do=Swing it back, then pull it overhead in one go./Let it swing back down.; no=Learn swings and cleans first.
Kettlebell clean and press | Stand with the kettlebell a step in front of you. | both; main=Glutes, Shoulders; do=Clean it to your shoulder, then press it overhead./Lower it the same way.; no=; aka=jerk
Turkish get-up | Lie down with a kettlebell held straight up in one hand. | both; hard; main=Shoulders, Abs; also=Glutes, Quads; do=Roll up, kneel, then stand, arm straight the whole time./Go back down the same way.; no=Learn it with no weight first.; aka=tgu
Kettlebell figure eight | Stand wide in a half squat. | main=Abs, Forearms; also=Glutes; do=Pass it between your legs in a figure eight./Switch direction halfway.; no=Don't round your back.
Dumbbell swing | Hold one dumbbell with both hands. | gear=Dumbbells; pose=swing:db
`);
lib({ group: 'Full body', gear: 'Other', main: 'Forearms, Traps', also: 'Abs, Glutes', steps: ['', 'Walk with short, quick steps.', 'Put it down before your grip gives out.'], avoid: "Don't lean or round your back.", o: { time: 1 } }, `
Farmer's walk | Stand tall with a heavy weight in each hand. | gear=Dumbbells; pose=carry; aka=carry
Overhead carry | Hold a weight above your head with straight arms. | gear=Dumbbells; main=Shoulders, Abs; also=Traps; aka=waiter walk
Front rack carry | Rest the weights on the front of your shoulders. | gear=Kettlebell; main=Abs, Upper back; also=Quads
Trap bar carry | Stand in the trap bar and lift it. | gear=Trap bar; pose=carry
Yoke walk | Get under the yoke with it on your upper back. | hard; main=Quads, Abs; also=Upper back, Glutes; aka=strongman
Sandbag carry | Hug a sandbag against your chest. | main=Abs, Upper back; also=Glutes, Biceps; aka=bear hug
Sled push | Hold the posts and lean in with straight arms. | gear=Sled; pose=sled; main=Quads, Glutes; also=Calves, Shoulders; do=Drive with your legs in strong steps./Keep the sled moving.; no=Don't let your hips rise above your shoulders.; aka=prowler
Sled drag | Put the belt or straps around you and face away from the sled. | gear=Sled; main=Glutes, Hamstrings; also=Calves; do=Lean forward and walk./Keep the strap tight.
Backward sled drag | Hold the straps and face the sled. | gear=Sled; main=Quads; also=Calves; do=Walk backward with small steps./Stay low with your chest up.; aka=knees
Sled rope pull | Stand in front of the sled with a long rope. | gear=Sled; main=Upper back, Biceps; also=Forearms, Abs; do=Pull the rope in hand over hand./Walk it back out.; aka=row
Battle ropes | Hold the rope ends and bend your knees. | pose=battle; main=Shoulders, Forearms; also=Abs; do=Whip your arms up and down, one after the other./Stay low and keep breathing.; no=Don't stand up straight.; aka=battling waves
Battle rope slam | Hold the rope ends and stand tall. | main=Shoulders, Abs; also=Lats; do=Lift both arms, then slam the ropes down./Go straight into the next one.; no=
`);
lib({ group: 'Full body', gear: 'Other', main: 'Glutes, Quads', also: 'Upper back, Lower back', steps: ['', 'Lift it with your legs.', 'Lower or drop it safely.'], avoid: "Don't round your back." }, `
Tire flip | Squat down with your chest on the tire and your hands under it. | hard; do=Drive up with your legs and push it over./Walk around to it and go again.; no=Don't lift with your arms. Push with your legs.; aka=strongman tyre
Atlas stone lift | Stand over the stone and wrap your arms under it. | hard; do=Lift it to your lap, then stand and load it./Let it down safely.; aka=strongman
Sandbag over shoulder | Stand over the sandbag and hug it. | hard; do=Stand up fast and throw it over your shoulder./Turn around and go again.; aka=strongman load
Sandbag clean | Stand over the sandbag and grab its handles or sides. | do=Stand up fast and catch it on your chest./Lower it with control.
Sledgehammer slam | Stand side-on to a big tire with the hammer. | main=Abs, Shoulders; also=Lats, Forearms; both; do=Swing it over and hit the tire./Let it bounce and slide your hand back up.; no=Wear shoes and check the space around you.; aka=tire hit
Medicine ball slam | Stand tall and lift the ball above your head. | gear=Ball; main=Abs, Lats; also=Shoulders; do=Slam it down as hard as you can./Squat to pick it up and go again.; no=Use a ball that doesn't bounce.
Rotational medicine ball throw | Stand side-on to a wall with the ball at your hip. | gear=Ball; both; main=Side abs; also=Shoulders, Glutes; do=Turn your hips and throw it at the wall./Catch it and go again.; no=
Overhead medicine ball throw | Stand with your back to open space and the ball between your legs. | gear=Ball; main=Glutes, Shoulders; do=Swing up and throw it behind you./Walk over and go again.; no=Check nobody is behind you.; aka=backward scoop
Wall ball | Stand facing a wall with the ball at your chest. | gear=Ball; main=Quads, Shoulders; also=Glutes; do=Squat, then stand up and throw it high at the wall./Catch it and go straight into the next squat.; no=; aka=crossfit
`);
lib({ group: 'Full body', gear: 'Bodyweight', main: 'Quads, Chest, Shoulders', also: 'Abs, Calves', steps: ['', 'Move fast but stay in control.', 'Keep breathing.'], avoid: "Don't let your hips sag." }, `
Burpee | Stand tall. | pose=burpee; do=Squat, jump your feet back and lower your chest./Push up, jump your feet in, then jump up.
Half burpee | Stand tall. | do=Squat, put your hands down and jump your feet back./Jump your feet in and stand up.; aka=squat thrust beginner
Burpee broad jump | Stand tall with space in front of you. | hard; do=Do a burpee./Jump forward instead of up, then go again.
Burpee pull-up | Stand under a bar you can jump to. | hard; main=Lats, Chest, Quads; do=Do a burpee and jump up to the bar./Do a pull-up, then drop down.
Burpee box jump | Stand in front of a box. | hard; gear=Other; do=Do a burpee./Jump onto the box, then step down.
Bear crawl | Start on your hands and feet with your knees just off the floor. | time; main=Shoulders, Abs, Quads; also=; do=Walk forward, opposite hand and foot together./Keep your back flat.
Crab walk | Sit, put your hands behind you and lift your hips. | time; main=Triceps, Glutes; also=Shoulders, Abs; do=Walk on your hands and feet./Keep your hips up.; no=
Inchworm | Stand tall and put your hands on the floor. | main=Abs, Shoulders; also=Hamstrings; do=Walk your hands out to a push-up position./Walk your feet up to your hands.
Duck walk | Squat down low with your chest up. | time; main=Quads, Glutes; also=; do=Walk forward without standing up./Stay low.; no=Skip this one if your knees hurt.
Sit-through | Start on your hands and knees with your knees just up. | main=Abs, Shoulders; also=; do=Kick one leg through under your body and sit./Come back and switch sides.; no=
Prisoner get-up | Lie on your back with your hands behind your head. | hard; main=Quads, Abs; also=Glutes; do=Stand up without using your hands./Lie back down the same way.; no=
Human flag | Hold a solid pole with one hand high and one hand low. | hard; time; both; main=Side abs, Shoulders, Lats; also=; do=Push and pull until your body is level./Hold still.; no=Tuck your knees in to learn it.
`);

// ======== CARDIO ========
const EASY = ['Warm up gently for five minutes.', 'Keep a pace you can hold.', 'Slow down for the last few minutes.'];
lib({ group: 'Cardio', gear: 'Machine', main: 'Heart and lungs', also: 'Quads, Calves', steps: ['', EASY[1], EASY[2]], avoid: '', o: { cardio: 1, dist: 1 } }, `
Treadmill run | Clip on the safety key and start at a walk. | pose=treadrun; dial=incline; also=Quads, Hamstrings, Calves; do=Speed up to a pace where you can still say a few words./Slow to a walk for the last few minutes.; no=Don't hold the rails while you run.; aka=jog running
Treadmill walk | Clip on the safety key and stand tall. | pose=treadwalk; dial=incline; do=Walk fast enough to feel warm./Slow down for the last few minutes.; no=Don't hold the rails the whole time.; aka=beginner
Incline treadmill walk | Clip on the safety key and start flat. | pose=treadhill; dial=incline; also=Glutes, Calves, Hamstrings; do=Raise the incline until it feels hard but steady./Bring it back down for the last few minutes.; no=Don't hang on the rails. Lower the incline instead.; aka=12-3-30 uphill hill
Treadmill intervals | Clip on the safety key and warm up at a jog. | pose=treadrun; dial=incline; also=Quads, Hamstrings, Calves; do=Run fast for 30 to 60 seconds, then walk until you recover./Repeat, then walk to cool down.; aka=hiit sprint
Treadmill backward walk | Turn around slowly and hold the rails. | dial=incline; also=Quads, Calves; do=Take small steps at a very slow speed./Stop the belt before you turn around.; no=Keep the speed very low.; aka=retro knees
Curved treadmill | Step onto the curve and start walking. | pose=treadrun; also=Glutes, Hamstrings, Calves; do=Step farther forward to go faster./Move back on the curve to slow down.; aka=manual assault runner
Exercise bike | Set the seat so your leg is almost straight at the bottom. | pose=bike; dial=level; aka=stationary upright cycling
Spin bike | Set the seat at hip height and the handlebars a little higher. | pose=bike; dial=level; also=Quads, Glutes, Calves; no=Don't pedal with no resistance at all.; aka=indoor cycling class
Recumbent bike | Set the seat so your knee stays a little bent. | pose=recumbent; dial=level; aka=beginner
Air bike | Set the seat at hip height and hold the moving handles. | pose=airbike; also=Quads, Shoulders, Upper back; do=Push and pull with your arms as you pedal./The harder you go, the harder it gets.; aka=assault fan airdyne
Elliptical | Step on and hold the moving handles. | pose=elliptical; dial=level; also=Quads, Glutes, Shoulders; do=Push and pull the handles as you stride./Keep your feet flat on the pedals.; no=Don't lean on the handles.; aka=cross trainer
Arc trainer | Step on and hold the handles. | pose=elliptical; dial=level; also=Glutes, Quads, Hamstrings
Rowing machine | Strap your feet in and hold the handle with straight arms. | pose=rower; metres; dial=level; main=Heart and lungs, Upper back, Quads; also=Glutes, Biceps; do=Push with your legs, lean back, then pull to your ribs./Straighten your arms, lean forward, then bend your knees.; no=Don't pull with your arms first or round your back.; aka=rower erg concept2
Ski machine | Stand tall and hold the handles above your head. | pose=skierg; metres; dial=level; main=Heart and lungs, Lats, Abs; also=Triceps; do=Pull down hard and fold at your hips./Stand back up and reach high.; aka=skierg ski erg
Stair climber | Step on and stand tall. | pose=stairs; dist=; dial=level; also=Glutes, Quads, Calves; do=Put your whole foot on each step./Slow down for the last few minutes.; no=Don't lean on the rails.; aka=stairmaster stepmill
Stepper machine | Put your feet on the pedals and stand tall. | dist=; dial=level; also=Glutes, Quads, Calves; do=Take medium steps without hitting the bottom./Slow down for the last few minutes.; no=Don't lean on the rails.
Ladder climber | Put on the belt or hold the rungs. | dist=; dial=level; also=Quads, Shoulders, Upper back; do=Climb with opposite hand and foot./Slow down for the last few minutes.; aka=jacobs ladder versaclimber climbmill
Arm bike | Sit tall with your elbows a little bent. | dist=; dial=level; also=Shoulders, Biceps, Triceps; do=Turn the pedals smoothly with your arms./Switch direction halfway.; aka=arm ergometer upper body ube hand cycle
Slide board | Put on the shoe covers and stand at one end. | gear=Other; dist=; also=Outer hips, Quads, Glutes; do=Push off sideways and glide to the other end./Stay low and swing your arms.; aka=skating lateral
Swim bench | Lie face down and hold the paddles. | dist=; also=Lats, Triceps
`);
lib({ group: 'Cardio', gear: 'Bodyweight', main: 'Heart and lungs', also: 'Quads, Calves', steps: ['', EASY[1], EASY[2]], avoid: '', o: { cardio: 1, dist: 1 } }, `
Walking | Wear comfy shoes and stand tall. | pose=walk; do=Walk fast enough to feel warm./Let your arms swing.; aka=outdoor beginner
Power walking | Stand tall with your elbows bent. | pose=walk; do=Take quick steps and pump your arms./Slow down for the last few minutes.; aka=brisk race
Running | Walk for five minutes to warm up. | pose=run; also=Quads, Hamstrings, Calves; do=Run at a pace where you can still say a few words./Walk for a few minutes at the end.; no=Don't add too much distance at once.; aka=outdoor
Jogging | Walk for five minutes to warm up. | pose=run; also=Quads, Hamstrings, Calves; do=Jog slowly enough that you can talk./Walk for a few minutes at the end.; aka=beginner easy
Run and walk | Walk for five minutes to warm up. | pose=run; also=Quads, Hamstrings, Calves; do=Jog for one minute, then walk for two./Repeat, and jog a bit longer each week.; aka=couch to 5k beginner
Sprints | Warm up well for ten minutes. | pose=run; metres; also=Hamstrings, Glutes, Calves; do=Run as fast as you can for 10 to 30 seconds./Walk back and rest fully before the next one.; no=Don't sprint with cold muscles.
Hill sprints | Find a hill and warm up well. | metres; hard; also=Glutes, Hamstrings, Calves; do=Run up fast for 10 to 20 seconds./Walk back down to rest.
Interval run | Warm up with an easy jog. | pose=run; also=Quads, Hamstrings, Calves; do=Run fast for one to three minutes, then jog slowly./Repeat, then walk to cool down.; aka=hiit track fartlek
Trail run | Wear shoes with good grip. | also=Quads, Calves, Glutes; do=Take short steps and watch the ground./Walk up the steep parts if you need to.
Hiking | Wear good shoes and take water. | pose=walk; also=Glutes, Quads, Calves; do=Keep an easy pace you can hold for hours./Take short steps downhill.
Rucking | Put some weight in a backpack and tighten the straps. | also=Glutes, Traps, Abs; do=Walk tall at a steady pace./Add weight slowly over the weeks.; no=Don't run with a heavy pack.; aka=backpack weighted walk
Nordic walking | Hold a pole in each hand. | gear=Other; also=Upper back, Triceps, Quads; do=Push back with the pole as the opposite foot steps./Keep your arms long.; aka=poles
Stair climbing | Find some stairs and stand tall. | dist=; pose=stairs; also=Glutes, Quads, Calves; do=Put your whole foot on each step./Walk down slowly and hold the rail.; aka=running steps
Cycling | Set the seat so your leg is almost straight at the bottom. | gear=Other; pose=bike; aka=bicycle road outdoor
Mountain biking | Check your brakes and wear a helmet. | gear=Other; also=Quads, Glutes, Forearms; do=Stay loose and stand up on rough ground./Look where you want to go.; aka=mtb bmx
Swimming freestyle | Push off with your body long and flat. | pose=swim; metres; main=Heart and lungs, Lats, Shoulders; also=Triceps, Abs; do=Reach forward and pull back under you./Turn your head to the side to breathe.; aka=front crawl laps
Swimming breaststroke | Push off with your arms straight in front. | metres; main=Heart and lungs, Chest; also=Shoulders, Inner thighs; do=Pull your hands apart and kick like a frog./Glide before the next stroke.
Swimming backstroke | Push off on your back with your hips up. | metres; main=Heart and lungs, Lats; also=Shoulders, Abs; do=Reach back one arm at a time and kick./Keep your head still.
Swimming butterfly | Push off with both arms in front. | metres; hard; main=Heart and lungs, Shoulders, Lats; also=Abs, Chest; do=Swing both arms forward together and kick twice./Let the wave move through your body.
Kickboard swimming | Hold the board with straight arms. | gear=Other; metres; also=Quads, Glutes, Abs; do=Kick from your hips with small, quick kicks./Keep your face near the water.
Water jogging | Stand in deep water with a float belt. | dist=; also=Quads, Hamstrings; do=Run on the spot without touching the bottom./Pump your arms.; aka=aqua pool running
Water aerobics | Stand in water up to your chest. | dist=; also=Shoulders, Quads; aka=aqua class
Treading water | Float upright in deep water. | dist=; also=Shoulders, Quads; do=Move your hands side to side and kick gently./Keep your head up and breathe.; no=Stay near the edge if you are new to it.
`);
lib({ group: 'Cardio', gear: 'Bodyweight', main: 'Heart and lungs', also: 'Calves, Quads', steps: ['', 'Keep a steady rhythm.', 'Land softly and keep breathing.'], avoid: "Don't land with stiff legs.", o: { time: 1 } }, `
Jump rope | Hold the handles at hip height, elbows close. | gear=Other; pose=rope; also=Calves, Shoulders; do=Make small hops and turn the rope with your wrists./Land on your toes.; no=Don't jump higher than you need to.; aka=skipping rope single under
Double unders | Start with normal jump rope hops. | gear=Other; hard; pose=rope; also=Calves, Shoulders; do=Jump a bit higher and spin the rope twice./Land softly and go again.; aka=crossfit skipping
High-knee jump rope | Hold the handles at hip height. | gear=Other; do=Run on the spot over the rope with high knees./Stay on your toes.; aka=skipping
Jumping jacks | Stand with your feet together and arms down. | also=Calves, Shoulders; do=Jump your feet apart and swing your arms up./Jump back together.; aka=star beginner
Seal jacks | Stand with your arms straight out in front. | also=Calves, Chest; do=Jump your feet apart and open your arms wide./Jump back and clap in front.
Step jacks | Stand with your feet together and arms down. | do=Step one foot out and swing your arms up./Step back and switch sides.; no=; aka=low impact beginner
High knees | Stand tall. | pose=highknees; also=Hips, Calves, Abs; do=Run on the spot and lift your knees to hip height./Stay on your toes and pump your arms.
Butt kicks | Stand tall. | also=Hamstrings, Calves; do=Run on the spot and kick your heels to your glutes./Stay light on your toes.
Running on the spot | Stand tall. | pose=highknees; do=Run lightly on the spot./Pump your arms.; aka=in place beginner
March on the spot | Stand tall. | pose=kneedrive; do=Lift one knee, then the other./Swing your arms.; no=; aka=in place beginner low impact
Skater jumps | Stand on one leg. | also=Outer hips, Glutes, Quads; do=Jump sideways onto your other leg./Swing your arms and go back.; aka=speed
Toe taps | Stand in front of a step or ball. | do=Tap it with one foot, then the other./Speed up when you are ready.; no=
Fast feet | Stand with your knees bent and feet wide. | do=Run on the spot with tiny, very fast steps./Stay low.; aka=quick
Skipping | Stand tall with some space in front of you. | do=Hop on one leg as you lift the other knee./Switch legs and swing your arms.; aka=power a-skip
Ladder drill | Put an agility ladder on the floor. | gear=Other; do=Step quickly in and out of the boxes./Stay on your toes and look ahead.; no=; aka=agility
Shuttle run | Put two markers about ten metres apart. | do=Sprint to one, touch the floor and sprint back./Stay low when you turn.; aka=suicides pro agility cone
Side shuffle | Bend your knees and stay low. | also=Outer hips, Quads; do=Slide sideways with quick steps./Go back the other way.; no=Don't cross your feet.; aka=lateral
Carioca | Stand side-on with space beside you. | also=Outer hips, Calves; do=Step across in front, then across behind./Go back the other way.; no=; aka=grapevine
Shadow boxing | Stand with one foot forward and your hands up. | pose=box; also=Shoulders, Abs; do=Throw punches and keep moving your feet./Bring your hands back to your face.; no=Don't lock your elbows.
Heavy bag | Put on gloves and stand an arm's length from the bag. | gear=Other; pose=box; also=Shoulders, Abs; do=Punch straight and turn your hips./Bring your hands back to your face.; no=Don't punch without wraps or gloves.; aka=boxing punching
Speed bag | Stand with the bag at mouth height. | gear=Other; also=Shoulders, Forearms; do=Hit it lightly in small circles./Let it bounce three times between hits.; no=
Step aerobics | Stand in front of a low step. | gear=Other; also=Quads, Glutes, Calves; do=Step up and down to the beat./Put your whole foot on the step.; no=
Mini trampoline | Stand in the middle with soft knees. | gear=Other; do=Bounce or jog with small moves./Keep your stomach tight.; no=; aka=rebounder
Hula hoop | Hold the hoop at your waist. | gear=Other; also=Abs, Hips; do=Spin it and move your hips front to back./Keep your chest up.; no=
Trampoline | Stand in the middle with your arms free. | gear=Other; also=Calves, Quads, Abs; do=Jump and stay over the middle./Bend your knees to stop.; no=One person at a time.
`);
lib({ group: 'Cardio', gear: 'Bodyweight', main: 'Heart and lungs', also: '', steps: EASY, avoid: '', o: { cardio: 1 } }, `
HIIT workout | Pick a few moves and warm up for five minutes. | do=Go hard for 20 to 40 seconds, then rest for about the same./Repeat, then slow down at the end.; aka=tabata intervals
Circuit training | Pick five to eight exercises. | do=Do one after the other with little rest./Rest, then go around again.; aka=crossfit wod metcon boot camp
Boxing class | Bring gloves and water. | also=Shoulders, Abs; do=Keep your hands up and your feet moving./Breathe out on every punch.; aka=kickboxing sparring
Martial arts | Warm up your hips and shoulders. | also=Glutes, Abs; do=Work on clean moves before speed./Stretch at the end.; aka=karate judo taekwondo bjj muay thai mma
Wrestling | Warm up your neck, hips and shoulders. | also=Upper back, Abs; aka=grappling
Dance | Put on music you like. | also=Calves, Abs; do=Keep moving the whole song./Have fun with it.; aka=zumba hip hop salsa class aerobics
Aerobics | Put on shoes and music. | also=Calves, Quads; aka=class cardio
Yoga flow | Put down a mat. | also=Shoulders, Abs; do=Move from pose to pose with your breath./Rest on your back at the end.; aka=vinyasa hatha power sun salutation
Pilates | Put down a mat. | main=Abs; also=Glutes, Lower back; do=Move slowly and keep your stomach tight./Breathe out on the hard part.; aka=reformer hundred
Barre | Stand by a bar or chair. | main=Glutes, Quads, Calves; do=Use small, slow moves./Keep your chest up.; aka=ballet
Tai chi | Stand tall with soft knees. | main=Balance; also=Quads; do=Move slowly from one pose to the next./Breathe deeply.; aka=qigong
Basketball | Warm up and lace your shoes tight. | also=Quads, Calves; aka=sport
Football | Warm up with an easy jog. | also=Quads, Hamstrings, Calves; aka=soccer futsal sport
American football | Warm up with an easy jog. | also=Quads, Glutes; aka=flag touch rugby sport
Volleyball | Warm up your shoulders and legs. | also=Quads, Shoulders; aka=beach sport
Badminton | Warm up your shoulders and legs. | also=Shoulders, Quads, Calves; aka=sport racket
Tennis | Warm up your shoulders and legs. | also=Shoulders, Quads, Forearms; aka=sport racket padel
Pickleball | Warm up your shoulders and legs. | also=Shoulders, Quads; aka=sport racket
Table tennis | Warm up your wrists and shoulders. | also=Forearms, Shoulders; aka=ping pong sport
Squash | Warm up your shoulders and legs. | also=Quads, Glutes, Shoulders; aka=racquetball sport; key=squashsport
Baseball | Warm up your shoulders and legs. | also=Shoulders, Abs; aka=softball cricket sport
Hockey | Warm up with an easy jog or skate. | also=Quads, Glutes; aka=field ice floorball lacrosse sport
Handball | Warm up your shoulders and legs. | also=Shoulders, Quads; aka=sport
Frisbee | Warm up with an easy jog. | also=Quads, Shoulders; aka=ultimate sport
Golf | Warm up your back and shoulders. | also=Abs, Shoulders; aka=sport walking; dist
Rock climbing | Check your gear and warm up your fingers. | main=Forearms, Lats; also=Biceps, Abs; do=Push with your legs and keep your arms long./Rest between hard climbs.; aka=bouldering
Inline skating | Put on a helmet and pads. | gear=Other; dist; also=Glutes, Outer hips, Quads; aka=rollerblading roller
Ice skating | Lace your skates tight. | gear=Other; dist; also=Glutes, Outer hips, Quads
Skateboarding | Put on a helmet. | gear=Other; also=Quads, Calves; aka=longboard
Cross-country skiing | Dress in layers and start slowly. | gear=Other; dist; also=Glutes, Lats, Triceps; aka=nordic
Skiing | Check your boots and warm up your legs. | gear=Other; also=Quads, Glutes; aka=downhill alpine
Snowboarding | Check your boots and warm up your legs. | gear=Other; also=Quads, Calves
Snowshoeing | Dress in layers and start slowly. | gear=Other; dist; also=Glutes, Quads
Surfing | Warm up your shoulders. | gear=Other; also=Shoulders, Lats, Abs; aka=bodyboard windsurfing kitesurfing
Paddle boarding | Wear a life vest or leash. | gear=Other; dist; also=Abs, Shoulders, Lats; aka=sup stand up
Kayaking | Wear a life vest. | gear=Other; dist; main=Heart and lungs, Upper back; also=Shoulders, Abs; aka=canoe paddling
Outdoor rowing | Wear a life vest. | gear=Other; metres; dist; main=Heart and lungs, Upper back, Quads; also=Biceps; aka=crew boat
Water polo | Warm up your shoulders. | also=Shoulders, Quads; aka=sport pool
Gymnastics | Warm up your wrists and shoulders. | also=Abs, Shoulders; aka=tumbling cheerleading
Parkour | Warm up and check every landing spot. | also=Quads, Calves, Shoulders; aka=freerunning
Horse riding | Put on a helmet. | gear=Other; also=Inner thighs, Abs; aka=horseback
Yard work | Wear gloves and bend with your legs. | gear=Other; also=Lower back, Shoulders; aka=gardening shoveling housework
`);

// ======== STRETCHES AND MOBILITY ========
lib({ group: 'Stretch', gear: 'Bodyweight', main: 'Hamstrings', also: '', steps: ['', 'Move into it slowly until you feel a gentle stretch.', 'Hold still and breathe.'], avoid: "Don't bounce or push into pain.", o: { time: 1 } }, `
Standing toe touch | Stand with your feet together and knees soft. | pose=toetouch; also=Calves, Lower back; do=Bend forward and let your arms hang./Hold still and breathe.; aka=forward fold
Seated toe reach | Sit with your legs straight in front. | pose=seatreach; also=Calves, Lower back; do=Reach for your toes with a long back./Hold still and breathe.; aka=forward fold hamstring
Lying hamstring stretch | Lie on your back with a band or towel around one foot. | both; do=Pull your straight leg up./Hold still and breathe.
One-leg hamstring stretch | Put one heel on a low step. | both; do=Lean forward with a flat back./Hold still and breathe.
Straddle stretch | Sit with your legs wide apart. | also=Inner thighs; do=Walk your hands forward./Hold still and breathe.; aka=pancake splits
Front splits | Kneel with one foot far in front. | hard; both; also=Hips; do=Slide the front heel forward slowly./Hold on to something and breathe.
Standing quad stretch | Stand on one leg and hold your other foot behind you. | both; main=Quads; do=Pull your heel toward your glutes./Keep your knees together and breathe.
Lying quad stretch | Lie on your side and hold your top foot behind you. | both; main=Quads; do=Pull your heel toward your glutes./Hold still and breathe.
Couch stretch | Kneel with one shin up against a wall or couch. | both; hard; main=Quads, Hips; do=Lift your chest up slowly./Hold still and breathe.
Hip flexor stretch | Kneel on one knee with the other foot in front. | both; pose=lowlunge; main=Hips; also=Quads; do=Push your hips forward and squeeze your glutes./Hold still and breathe.; aka=low lunge
Butterfly stretch | Sit with the soles of your feet together. | main=Inner thighs; do=Let your knees fall out to the sides./Hold still and breathe.; aka=groin
Frog stretch | Start on your hands and knees with your knees wide. | main=Inner thighs; also=Hips; do=Push your hips back toward your heels./Hold still and breathe.; aka=groin
Side lunge stretch | Stand wide and bend one knee. | both; main=Inner thighs; do=Lean over the bent knee, other leg straight./Hold still and breathe.; aka=groin adductor
Deep squat hold | Stand with your feet a little wider than your shoulders. | main=Hips; also=Calves; do=Sit all the way down with your heels flat./Push your knees out with your elbows.; aka=garland prying
Pigeon stretch | Start on your hands and knees and bring one shin in front. | both; main=Glutes; also=Hips; do=Slide your other leg back and lower your hips./Hold still and breathe.
Figure four stretch | Lie on your back and cross one ankle over the other knee. | both; main=Glutes; do=Pull your bottom leg toward you./Hold still and breathe.; aka=piriformis
Knee to chest | Lie on your back. | both; main=Glutes; also=Lower back; do=Hug one knee to your chest./Hold still and breathe.
90/90 stretch | Sit with both knees bent to right angles, one in front, one behind. | both; main=Hips, Glutes; do=Lean forward over your front shin./Hold still and breathe.; aka=ninety
Outer hip stretch | Stand and cross one foot behind the other. | both; main=Outer hips; do=Lean away from the back leg./Hold still and breathe.; aka=it band
Wall calf stretch | Put your hands on a wall and step one foot back. | both; main=Calves; do=Push your back heel down, knee straight./Hold still and breathe.
Bent-knee calf stretch | Put your hands on a wall and step one foot back. | both; main=Calves; do=Bend both knees with your heel down./Hold still and breathe.; aka=soleus achilles
Shin stretch | Kneel and sit on your heels with your toes flat. | main=Shins; do=Lean back a little./Hold still and breathe.; aka=tibialis
Downward dog | Put your hands and feet on the floor. | pose=downdog; main=Hamstrings, Calves; also=Shoulders; do=Push your hips up and back./Press your heels down and breathe.; aka=yoga
Cobra stretch | Lie face down with your hands under your shoulders. | pose=cobra; main=Abs; also=Lower back; do=Push your chest up and keep your hips down./Hold still and breathe.; aka=yoga upward dog press-up
Child's pose | Kneel and sit back on your heels. | pose=child; main=Lower back, Lats; do=Reach your arms forward and rest your head down./Hold still and breathe.; aka=yoga
Cat cow | Start on your hands and knees. | main=Lower back; also=Abs; do=Round your back up like a cat./Then let your belly sink and look up.; aka=yoga
Lying twist | Lie on your back with your arms out. | both; main=Lower back, Glutes; do=Drop one knee across your body./Keep your shoulders down and breathe.; aka=spinal
Seated twist | Sit with one leg crossed over the other. | both; main=Lower back, Glutes; do=Turn toward your top knee./Sit tall and breathe.; aka=spinal
Thread the needle | Start on your hands and knees. | both; main=Upper back; also=Rear shoulders; do=Slide one arm under your chest and rest on your shoulder./Hold still and breathe.
Open book | Lie on your side with your knees bent and arms in front. | both; main=Upper back; also=Chest; do=Open your top arm over to the other side./Follow your hand with your eyes.
Standing side stretch | Stand tall with one arm up. | both; main=Side abs, Lats; do=Lean over to the other side./Hold still and breathe.
Lat stretch | Hold a post or bar with straight arms. | main=Lats; do=Sit your hips back./Hold still and breathe.
Doorway chest stretch | Put your forearm on a door frame. | both; main=Chest; also=Front shoulders; do=Step forward and turn away a little./Hold still and breathe.; aka=corner pec
Hands-behind-back stretch | Join your hands behind your back. | main=Chest; also=Front shoulders, Biceps; do=Straighten your arms and lift them./Hold still and breathe.
Cross-body shoulder stretch | Bring one arm across your chest. | both; main=Rear shoulders; do=Pull it closer with your other arm./Hold still and breathe.
Sleeper stretch | Lie on your side with your bottom elbow bent. | both; main=Rotator cuff; do=Gently push that hand toward the floor./Hold still and breathe.; no=Be very gentle.
Shoulder pass-through | Hold a stick or band with a wide grip. | gear=Other; time=; main=Shoulders; also=Chest; do=Lift it over your head and behind you./Bring it back to the front.; no=Use a wider grip if it's tight.; aka=dislocate
Arm circles | Hold your arms out to the sides. | main=Shoulders; do=Make small circles, then bigger ones./Circle the other way.; no=; aka=warm up
Overhead triceps stretch | Put one hand behind your head, elbow up. | both; main=Triceps; do=Gently pull your elbow with the other hand./Hold still and breathe.
Biceps wall stretch | Put your palm on a wall behind you. | both; main=Biceps; also=Chest; do=Turn your body away slowly./Hold still and breathe.
Wrist stretch | Hold one arm straight out in front. | both; main=Forearms; do=Gently pull your fingers back, then down./Hold still and breathe.
Wrist circles | Put your hands together or make fists. | main=Forearms; do=Turn your wrists in circles./Circle the other way.; no=; aka=warm up
Neck side stretch | Sit or stand tall. | both; main=Neck; do=Lower your ear toward your shoulder./Hold still and breathe.; no=Don't pull hard on your head.
Chin to chest stretch | Sit or stand tall. | main=Neck; do=Lower your chin slowly to your chest./Hold still and breathe.; no=Don't pull hard on your head.
World's greatest stretch | Take a big step into a low lunge. | both; main=Hips, Hamstrings; also=Upper back; do=Put one hand down and turn the other arm up./Come back and switch sides.; aka=mobility warm up
Hip circles | Stand tall with your hands on your hips. | main=Hips; do=Make big circles with your hips or knee./Circle the other way.; no=; aka=warm up
Leg swings | Hold on to something and stand on one leg. | both; main=Hips, Hamstrings; do=Swing your other leg forward and back./Let it get a bit higher each time.; no=Stay relaxed, don't kick.; aka=warm up
Ankle circles | Lift one foot off the floor. | both; main=Calves; do=Turn your ankle in circles./Circle the other way.; no=; aka=warm up
Ankle rocks | Kneel with one foot flat in front of you. | both; main=Calves; do=Push your knee forward over your toes./Keep your heel down.; aka=mobility dorsiflexion
Pelvic tilt | Lie on your back with your knees bent. | time=; main=Abs, Lower back; do=Press your lower back into the floor./Relax slowly.; no=; aka=beginner
Deep breathing | Lie on your back with a hand on your belly. | main=Breathing; do=Breathe in through your nose so your belly rises./Breathe out slowly.; no=; aka=cool down relax
`);
lib({ group: 'Stretch', gear: 'Other', main: 'Quads', also: '', steps: ['', 'Roll slowly up and down.', 'Stop on sore spots and breathe.'], avoid: "Don't roll right over a joint or your lower back.", o: { time: 1, aka: 'foam rolling release massage' } }, `
Foam roll quads | Lie face down with the roller under your thighs.
Foam roll hamstrings | Sit with the roller under the back of your thighs. | main=Hamstrings
Foam roll calves | Sit with the roller under your calves. | main=Calves
Foam roll glutes | Sit on the roller and lean to one side. | main=Glutes; both
Foam roll outer thighs | Lie on your side with the roller under your thigh. | main=Outer hips; both
Foam roll inner thighs | Lie face down with one thigh over the roller. | main=Inner thighs; both
Foam roll upper back | Lie with the roller under your upper back. | main=Upper back
Foam roll lats | Lie on your side with the roller under your armpit. | main=Lats; both
Ball foot roll | Stand with a small ball under one foot. | main=Feet; both
Ball chest release | Put a small ball between your chest and a wall. | main=Chest; both
`);
