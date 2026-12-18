// One definition per exercise, referenced by the weekly schedule.
// Labels are translation keys; workout prescriptions stay independent of language.
const ex = (name, muscle, equipment, cue) => ({name, muscle, equipment, cue});
export const exercises = {
  'barbell-hip-thrust': ex('Barbell hip thrust','Glutes','Full-length barbell, pad, stable bench','Upper back supported on bench. Feet planted, chin slightly tucked. Drive hips upward and squeeze glutes without arching the lower back. Start with bodyweight if the empty bar is too heavy.'),
  'dumbbell-romanian-deadlift': ex('Dumbbell Romanian deadlift','Glutes · Hamstrings','Two dumbbells','Slight knee bend. Push hips backward, keep dumbbells close to legs and stop before the back rounds. Stand tall without leaning backward.'),
  'bulgarian-split-squat': ex('Bulgarian split squat','Glutes · Quadriceps','Stable flat bench','Rear foot supported on bench, front heel planted. Lower under control with a slight forward torso lean and knee tracking over toes. Use support for balance if needed.'),
  'seated-leg-curl': ex('Seated leg curl','Hamstrings','Seated leg curl machine','Align knees with machine pivot. Keep hips against seat and curl the pad down under control. Return slowly.'),
  'seated-hip-abduction': ex('Seated hip abduction','Outer hips · Glutes','Hip abduction machine','Keep pelvis stable against the seat. Open knees, pause briefly, then return slowly without banging the stack.'),
  'seated-cable-row': ex('Seated cable row','Back · Posture','Cable row with neutral-grip handle','Keep torso stable and chest tall. Pull elbows back, squeeze shoulder blades gently and return slowly.'),
  'lat-pulldown': ex('Lat pulldown','Back','Lat pulldown machine','Grip slightly wider than shoulders. Pull the bar toward upper chest; avoid swinging or pulling behind neck.'),
  'machine-chest-press': ex('Machine chest press','Chest · Triceps','Chest press machine','Adjust seat so handles align with mid-chest. Keep back supported and wrists straight. Press smoothly.'),
  'cable-face-pull': ex('Cable face pull','Rear shoulders · Upper back','Cable with rope attachment','Set rope around eye level. Pull toward face, elbows out, without shrugging or rocking.'),
  'dead-bug': ex('Dead bug','Core','Exercise mat','Lie on back, arms and knees raised. Extend opposite arm and leg without arching lower back. Alternate sides.'),
  'forearm-plank': ex('Forearm plank','Core','Exercise mat','Elbows beneath shoulders. Keep body in a straight line, brace gently, breathe normally. Stop before form deteriorates.'),
  'smith-machine-squat': ex('Smith machine squat','Glutes · Quadriceps','Smith machine','Set safeties before lifting. Knees track over toes, feet planted. Lower only as far as comfortable, keeping control.'),
  'leg-press': ex('Leg press','Quadriceps · Glutes','Leg press machine','Keep full feet on platform. Lower only until just before pelvis lifts off seat. Do not force knee lockout.'),
  'leg-extension': ex('Leg extension','Quadriceps','Leg extension machine','Align knees with the pivot. Extend knees smoothly, pause, then lower slowly without swinging.'),
  'cable-glute-kickback': ex('Cable glute kickback','Glutes','Low cable, ankle cuff','Hold stable support. Extend one leg backward from the hip, without rotating pelvis or arching lower back.'),
  'standing-calf-raise': ex('Standing calf raise','Calves','Stable support, optional step','Raise heels while keeping weight through balls of feet. Pause, lower slowly. Use support for balance.'),
  'dumbbell-lateral-raise': ex('Dumbbell lateral raise','Shoulders','Two dumbbells','Keep elbows slightly bent and raise arms to about shoulder height. Do not swing or shrug.'),
  'cable-pallof-press': ex('Cable Pallof press','Core · Stability','Cable with single handle','Stand sideways to cable. Press both hands straight ahead without letting torso rotate. Repeat both sides.'),
  'reverse-crunch': ex('Reverse crunch','Core','Exercise mat','Bring bent knees toward torso and curl pelvis upward slowly. Do not use momentum.'),
  'treadmill-walking': ex('Treadmill walking','Warm-up · Cardio','Treadmill','Walk at a comfortable conversational pace. Use a stable, controlled stride.'),
  'incline-treadmill-walking': ex('Incline treadmill walking','Cardio','Treadmill','Start at 3% incline and a comfortable pace. Increase only if you can still talk easily.'),
  'bodyweight-squat': ex('Bodyweight squat','Warm-up','None','Feet planted, knees tracking toes. Sit down and stand up under control.'),
  'glute-bridge': ex('Glute bridge','Glutes · Warm-up','Exercise mat','Lie on back with knees bent. Lift hips by squeezing glutes, not arching back.'),
  'shoulder-circles': ex('Shoulder circles','Warm-up','None','Circle shoulders gently forward and backward. Keep neck relaxed.'),
  'hip-flexor-stretch': ex('Hip flexor stretch','Mobility','Exercise mat','Half-kneel with support if needed. Gently tuck pelvis and shift forward until a mild stretch; switch sides.'),
  'hamstring-stretch': ex('Hamstring stretch','Mobility','None','Hinge gently at hips with one leg extended. Keep back comfortable and avoid bouncing; switch sides.'),
  'glute-stretch': ex('Glute stretch','Mobility','Exercise mat','Sit with one knee bent and gently draw it toward the torso until a mild stretch; switch sides.')
};
// Sets are full-program working sets; warm-up and duration items do not reduce in weeks 1–2.
const lift = (id, sets, reps, weight, setRest, nextRest, extra='') => ({id,sets,reps,weight,setRest,nextRest,extra,type:'lift'});
const timed = (id, reps, extra='') => ({id,sets:null,reps,weight:'—',setRest:null,nextRest:null,extra,type:'timed'});
const warm = (id,reps) => ({...timed(id,reps),type:'warmup'});
export const days = [
  {key:'monday', short:'Mon', name:'Monday', title:'Glutes & hamstrings', duration:'55–60 min', focus:'Glute size, projection and posterior thighs', warmup:[warm('treadmill-walking','4 min'),warm('bodyweight-squat','10 reps'),warm('glute-bridge','15 reps')], items:[
    lift('barbell-hip-thrust',3,'10–12','Bodyweight → empty bar',120,90,'Use the actual empty bar weight (often 15–20 kg) only if comfortable.'),
    lift('dumbbell-romanian-deadlift',2,'10–12','5 kg / hand',120,90),
    lift('bulgarian-split-squat',2,'8–10 / leg','Bodyweight',120,90,'Rest after both legs.'),
    lift('seated-leg-curl',3,'12–15','10–15 kg',75,60),
    lift('seated-hip-abduction',2,'15–20','10–20 kg',60,60),
  ],cooldown:'3–5 min easy walking and gentle mobility.'},
  {key:'tuesday',short:'Tue',name:'Tuesday',title:'Upper body & core',duration:'45–55 min',focus:'Balanced strength, posture and core stability',warmup:[warm('treadmill-walking','4 min'),warm('shoulder-circles','1 min')],items:[
    lift('seated-cable-row',3,'12','10–15 kg',90,60),
    lift('lat-pulldown',2,'12','15–20 kg',90,60),
    lift('machine-chest-press',2,'12','5–10 kg',90,60),
    lift('cable-face-pull',2,'15','5 kg',60,60),
    lift('dead-bug',3,'8–10 / side','Bodyweight',45,45),
    lift('forearm-plank',3,'20–30 sec','Bodyweight',45,60),
  ],cooldown:'3–5 min gentle shoulder and full-body mobility.'},
  {key:'wednesday',short:'Wed',name:'Wednesday',title:'Active recovery',duration:'30 min',focus:'Recover and prepare for Thursday',warmup:[],items:[
    timed('treadmill-walking','20 min','Comfortable walking, indoors or outdoors.'),
    timed('hip-flexor-stretch','2 min','Approximately 1 min per side, in gentle intervals.'),
    timed('hamstring-stretch','2 min','Approximately 1 min per side, in gentle intervals.'),
    timed('glute-stretch','2 min','Approximately 1 min per side, in gentle intervals.'),
    timed('shoulder-circles','4 min','Includes general comfortable mobility.')
  ],cooldown:''},
  {key:'thursday',short:'Thu',name:'Thursday',title:'Glutes & thighs',duration:'55–60 min',focus:'Fuller thighs, glute growth and lower body strength',warmup:[warm('treadmill-walking','4 min'),warm('bodyweight-squat','10 reps')],items:[
    lift('smith-machine-squat',3,'10–12','Unloaded machine',120,90),
    lift('leg-press',2,'12','Minimum resistance',120,90),
    lift('barbell-hip-thrust',2,'12–15','Bodyweight → empty bar',120,90,'Use a lighter load than Monday if needed.'),
    lift('leg-extension',2,'12–15','10–15 kg',75,60),
    lift('cable-glute-kickback',2,'12–15 / leg','2.5–5 kg',60,60,'Rest after both legs.'),
    lift('standing-calf-raise',2,'15–20','Bodyweight',60,60),
  ],cooldown:'3–5 min easy walking and gentle mobility.'},
  {key:'friday',short:'Fri',name:'Friday',title:'Outer hips, upper body & core',duration:'50–60 min',focus:'Outer hips, balanced posture and core stability',warmup:[warm('treadmill-walking','4 min'),warm('shoulder-circles','1 min')],items:[
    lift('seated-hip-abduction',2,'15–20','10–20 kg',60,60,'Skip if glutes are still significantly fatigued from Thursday.'),
    lift('seated-cable-row',2,'12','10–15 kg',90,60),
    lift('machine-chest-press',2,'12','5–10 kg',90,60),
    lift('dumbbell-lateral-raise',2,'12–15','2 kg / hand',60,60),
    lift('cable-pallof-press',2,'10–12 / side','2.5–5 kg',60,60),
    lift('reverse-crunch',3,'12','Bodyweight',45,60),
    timed('incline-treadmill-walking','10–15 min','3–6% incline, 3.5–4.5 km/h if comfortable.')
  ],cooldown:'3–5 min of relaxed walking and mobility.'},
  {key:'saturday',short:'Sat',name:'Saturday',title:'Walking & mobility',duration:'30–45 min',focus:'Gentle movement and recovery',warmup:[],items:[
    timed('treadmill-walking','25–40 min','Outdoor walking is equally suitable.'),
    timed('hip-flexor-stretch','2 min','Gentle intervals, both sides.'),
    timed('hamstring-stretch','2 min','Gentle intervals, both sides.'),
    timed('glute-stretch','1 min','Gentle intervals, both sides.')
  ],cooldown:''},
  {key:'sunday',short:'Sun',name:'Sunday',title:'Complete rest',duration:'Rest day',focus:'Recover and rebuild',warmup:[],items:[],cooldown:'Normal daily activities. No structured workout required.'}
];
