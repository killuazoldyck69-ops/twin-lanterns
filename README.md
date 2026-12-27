# twin-lanterns

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saffattestnet/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/saffattestnet/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Twin Lanterns** is a complete spot-the-difference game that runs
offline in a desktop browser from its own static files. Six hand-painted
twin pictures — Harbor Dawn, Mushroom Hollow, Lantern Night Market,
Alpine Express, Coral Reef and Clockwork Castle Fair — hide 51
differences between them: a lighthouse lamp gone dark, a cat that
slipped away, a turtle missing a shell spot, a clock telling a new
time. Click either picture to mark a difference; found ones ring in
teal with a check on both twins at once, and the counter always shows
how many still hide.

Each level runs against the clock. Fast, clean spotting builds a
streak multiplier, wrong clicks cost five seconds and break the
streak, and three hints per level pulse a golden ring around a hidden
difference for a small score fee. A toggleable magnifier lens zooms
into fine detail, finishing a level earns up to three stars plus a
time bonus (and a perfect bonus for no mistakes or hints), and
completing a level unlocks the next. Keyboard play is built in:
arrows move a shared crosshair, Enter marks, H hints, M magnifier.
Synthesized WebAudio chimes reward every find; confetti celebrates
every cleared picture.

No libraries, no network requests, no image files — every scene is
original canvas painting in plain HTML, CSS and ES modules under
`game/`, split by job: `data.js` (levels and difference circles),
`art.js` (the six twin paintings), `audio.js` (synth sound) and
`main.js` (controller, markers, magnifier, confetti).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` through any static file server. To build the
make.fun hand-in dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3kn0y4p4&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

## Screenshots

| Harbor Dawn | Lantern Night Market |
| --- | --- |
| ![Harbor Dawn twin pictures mid-game](screenshots/1-harbor.jpg) | ![Lantern Night Market twin pictures mid-game](screenshots/2-market.jpg) |

More: [Coral Reef](screenshots/3-reef.jpg) · [Clockwork Castle Fair](screenshots/4-castle.jpg)
(screenshot files predate the polish pass below; gameplay layout is unchanged).

## Polish pass (2026-12-27)

Rules, scoring, timers, hints and all 51 differences are unchanged —
this pass is feedback, feel and accessibility only, still fully
offline with no assets or network calls at runtime:

- **Every interaction answers back.** Hovering a picture shows a soft
  ring where you're looking, mirrored as a dashed ghost ring on the
  twin so you can compare the exact same spot; pressing shrinks the
  ring and the panel. Finds burst sparks on *both* twins, expand a
  celebration ring, pop the score/remaining/streak HUD boxes and float
  a scaling `+points`. Misses ripple red, shake (motion permitting)
  and bump the clock; re-clicking a found spot gets its own gentle
  "already marked" ripple and double-blip instead of silence.
- **Hint spotlight.** A hint now dims the picture outside the hinted
  neighbourhood, bursts gold sparks and whooshes in.
- **Richer synth sound** (`audio.js`): master gain → compressor with a
  feedback-delay hall, generated-noise whooshes/sparkles, finds climb
  a pentatonic ladder with your streak, low-time ticks in the last
  10 seconds, magnifier whoosh, win arpeggio over a warm chord.
  `S` toggles sound.
- **Painting finish** (`art.js`): lanterns cast halos and show paper
  ribs; every scene gets an identical seeded print finish (vignette,
  top light, paper grain, frame edge) on both twins, so it can never
  create or hide a difference.
- **HUD clarity:** animated progress bar (with `aria-valuenow`) beside
  the found-dots, streak box glows when hot, level chips shine on
  hover and announce locked/current state.
- **Accessibility & touch:** focus-visible rings, keyboard-focusable
  canvases with live labels, `aria-live` messages, dialog semantics
  with focus moved to the next-level button, Space also marks,
  pointer events unify mouse/pen/touch (drag to aim the magnifier),
  `prefers-reduced-motion` stills shake/confetti/particles/drift,
  `prefers-contrast` support, and a tighter small-screen layout.
- **GitHub Pages:** root `index.html` is a polished redirect into
  `game/` (meta refresh + script + a Play button fallback), so the
  repo root can be served directly while the make.fun structure
  (`main.ts`, `serve.ts`, `vendor/`, `.makefun/`) stays untouched.
