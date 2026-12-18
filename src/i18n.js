// UI copy lives here. Add a lo dictionary with identical keys, then add the Lao
// translations of days and exercises. English remains the documented fallback.
const messages = {
  en: {
    appName:'The Hourglass', routine:'Weekly routine', profile:'Your training plan',
    schedule:'Training week', currentDay:'Today', beginner:'Weeks 1–2', full:'Week 3+',
    beginnerNote:'Start with 2 working sets per resistance exercise. Keep 3 good repetitions in reserve.',
    fullNote:'Use the full plan only when recovery is good. Keep 1–3 good repetitions in reserve.',
    warmup:'Warm-up', workout:'Exercises', cooldown:'Cooldown', sets:'Sets', reps:'Reps / time',
    weight:'Starting weight', rest:'Rest between sets', transition:'Rest before next exercise',
    demo:'View demonstration', technique:'Technique', equipment:'Equipment', draft:'Draft illustration · confirm form with a trainer.',
    completed:'Complete', markComplete:'Mark complete', undo:'Undo completion', completedCount:'completed',
    trainingDay:'Training day', recoveryDay:'Recovery day', restDay:'Rest day', restTimer:'Rest timer',
    startRest:'Start rest', stopRest:'Stop timer', resetDay:'Reset day', tapGif:'Tap an exercise image to see the GIF and technique.',
    noExercise:'Rest day', restMessage:'No structured workout today. Normal daily activities are fine.',
    note:'Starting loads are trial weights. Use the lowest comfortable setting and reduce the load if technique breaks down.',
    notMedical:'General training plan for a healthy adult. Adjust for pain, injuries or medical restrictions.',
    close:'Close', noRest:'As needed', notApplicable:'—'
  },
  lo: {} // Intentionally not exposed until reviewed by a Lao speaker.
};
let locale='en';
export function t(key){return messages[locale]?.[key] ?? messages.en[key] ?? key;}
export function setLocale(next){locale=messages[next]?next:'en';document.documentElement.lang=locale;}
