# Sounita Workout Plan

Run with Node.js 18 or later. No npm dependencies are required.

```sh
npm test
npm start
```

Open http://localhost:4173. Choose a day and tap an exercise to see the animation, rest timers and completion control. Sunday is a rest day. Lao is the default. The language selection and weekly completions stay in the browser. New users see the beginner set counts. Existing full-plan selections are preserved.

The interface does not use personal profiles. Keep profile.local.js out of Git. GitHub Pages publishes the root of main automatically on every push. The live site is https://maxontorres.github.io/bsounita-workout-site/

## Illustrations

The three original detailed demonstrations are retained. Treadmill walking uses a static PNG. The other 23 use a joint-based avatar renderer with scripts/avatar-rig.png. These are stylized illustrations. Automated checks cannot certify exercise technique.

With Python and Pillow installed, run the following from the repository root. Regeneration is optional.

```sh
python3 scripts/generate_gifs.py
python3 scripts/check_motion.py
python3 scripts/check_images.py
```
