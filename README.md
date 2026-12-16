# Second Glance — 16 scenes · 1,008 details · 5–10 differences · 8 kinds of change · 4 modes

[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/axeomi1/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/axeomi1/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Every painting that leaves the Mirror Atelier is copied by the
apprentice **Pip** — who cannot resist changing a few small things.
A cat loses its stripes. A sign rewrites itself. A lantern turns
pink. You are the inspector: click every difference between the
original and Pip's copy before your combo cools.

My entry for the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## The inspection

- **Twin panels, one truth** — both pictures render from the same
  scene data; the right panel carries Pip's mutations. Click either
  side: found differences get a numbered green ring on **both**
  panels, progress dots fill in, and the big red counter always
  shows how many are left to find.
- **8 kinds of change** — vanish, appear, recolor, move, resize,
  rotate, flip, and relabel (signs, boat names and book spines
  change their words). Every find is announced: *"The boat changed
  its words!"*
- **Combo & score** — finds within 8 seconds chain a multiplier
  (up to ×10 with banner fireworks); wrong clicks cost points,
  break the combo and shake the board.
- **Hints** — a golden pulsing ring with a bouncing arrow, limited
  per difficulty, −75 pts each. Stars reward accuracy, speed and
  unaided clears; 12 inspector badges track eagle eyes and
  marathon hunters.

## Modes

- **Campaign** — 16 paintings in order (Harbor Dawn to Grand
  Parade), unlock as you clear, 3 stars each, 48 in all.
- **Blitz** — 90 seconds across as many paintings as you can
  clear; finds bank +3s, clears +12s, misses and hints spend time.
- **Seeded Hunt** — today's seed, or type your own code: five
  paintings, every difference identical for anyone with the code.
- **Endless** — three lives, a fresh painting every round, and
  difficulty that climbs until Pip wins.

Three difficulty tiers (Casual / Sharp / Eagle Eye) set 5–10
differences per hunt, hint counts and score multipliers. Progress,
stars, badges and best scores persist in localStorage. Keyboard:
**H** hint, **M** mute, **Esc** menu, **1–4** pick a mode.
Sound is synthesized with WebAudio — no audio files.

## How it's built

Static files, no build step, no network: open `game/index.html`
in a desktop browser and play. Sixteen procedural scene builders
(`game/src/data/scenes-*.js`) compose 1,008 painted details from
~50 canvas painters (`game/src/fx/painters-*.js`); the difference
engine (`game/src/sim/diffs.js`) mutates a seeded selection with
spacing rules so every hunt is fair. `main.ts` hands the game in:
it copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

Serve locally with `node serve.ts`, then open
http://localhost:8080. Screenshot states are deterministic:
`?shot=cover|hint|levels|results&seed=7`.
