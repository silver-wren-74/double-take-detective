# Double Take Detective — 6 scenes, 60 hidden differences, hints, timer, streaks & stars

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/silver-wren-74/double-take-detective/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/silver-wren-74/double-take-detective/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference detective game. Two near-identical hand-drawn pictures
sit side by side; ten things differ. Click either picture to ring a find in
gold on both panels, watch the big **LEFT** counter fall, and close all six
cases before the clock drains.

## The six cases

1. **Harbor Morning** — gulls, crates, one suspicious fish sign (150s)
2. **Bakery Window** — croissants and awning clues (140s)
3. **Night Market** — lanterns everywhere, perfect cover (130s)
4. **The Greenhouse** — sixty leaves, ten lies (120s)
5. **Train Platform** — the 9:15 to Elsewhere waits for no one (110s)
6. **Snowy Village** — every footprint a clue (100s)

Each case hides the same ten kinds of lie — a recoloured sky orb, a vanished
cloud, a sign with one wrong glyph, changed lit windows, a fruit count, a hat
swap, a missing crate, one wrong flag, an extra bird, a flower row — dressed
in that scene's own props. Later cases shrink the click radius, bring the
colour swaps closer, cut the clock and ration the hints.

## How it plays

- Click either panel (or move the magnifier with arrows/WASD, Enter to mark)
- Found differences get a gold ring and check badge on **both** panels
- Streak multiplier up to x5; wrong click −4s with a red X and a shake
- `H` hint: pulsing ring near an unfound difference, −10s, limited per case
- Draining timer bar, tick under 10s, star rating per case, case-file map
- Original WebAudio bleeps: find arpeggio, wrong buzz, hint chime, fanfare
- `P` pause · `M` mute · `C` case map · `1`–`6` jump to a case

Every scene is painted from vector shapes at runtime — no images, no
libraries, no network. Open `game/index.html`, or run `node serve.ts` and
visit http://localhost:8080. `node main.ts` hands the entry in (copies
`game/` + `screenshots/` to the output directory and writes `dossier.json`).

## Layout

- `game/src/differences.js` — the ten difference slots and six scene definitions
- `game/src/scenes.js` — the hand-drawn canvas scene painters
- `game/src/state.js` — cases, clock, scoring, hints, stars
- `game/src/render.js` — panels, markers, HUD, title/map/win screens
- `game/src/input.js` — mouse, touch and keyboard, magnifier glide
- `game/src/audio.js` — original WebAudio sound effects
- `game/src/shots.js` — deterministic screenshot states
- `game/src/main.js` — boot and game loop

MIT licensed; see `LICENSE`.
