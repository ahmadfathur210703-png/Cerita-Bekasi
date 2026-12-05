# KUROGANE — production notes

- Style: VOYNANN CINÉSTORY 3D, portrait 1080×1920 @ 60, music + SFX only (no narrator).
- No VO: `public/audio/kurogane.wav` is a 36 s silent clock track; `stories/kurogane/words.json` holds silent cue
  markers (fajar, derek, … h1–h8, akhir) used only for timing. Captions are off.
- Data generators: `node stories/kurogane/gen-world.mjs` (world `tetsuya` + objects in `assets/objects/`) and
  `node stories/kurogane/gen-story.mjs` (story.json). Then `node scripts/make.mjs stories/kurogane/story.json --final`.
- This cloud machine has no GPU (software GL): ≈6 s per 1080×1920 frame, final ≈4 h. On a Mac with Apple Silicon it is minutes.
- Remotion's Chrome download is blocked here: the pre-installed headless shell is linked into
  `node_modules/.remotion/chrome-headless-shell/linux64/` with a VERSION file.
- Limits handled: crowd on the bleachers = still seated stand-in figures + 2 acting students; the long tied-back hair
  rendered as a helmet shape, so Ren has messy hair; no scarf/scar parts in the rig (white collar trim instead);
  the new board "rises" by a cut (objects can only move down); dust burst removed (spheres looked like balloons).
