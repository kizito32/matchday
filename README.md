# MATCHDAY

[![CI](https://github.com/Kizito32/matchday/actions/workflows/ci.yml/badge.svg)](https://github.com/Kizito32/matchday/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A scroll-driven playground about football and gaming. Built for fun, as a design experiment: bold type, big motion, a page that changes colour as you move through it, and a few things to play with.

**Live:** https://kizito32.github.io/matchday/

![Hero](docs/screenshots/hero.png)

## What is in it

| Section | What you can do |
|---|---|
| **Loading screen** | A fake squad-loading counter, then a curtain opens. Choose *Press start* (sound on) or *Continue silent*. |
| **Hero** | Oversized name that rises letter by letter, a parallax shirt number, a marquee ticker. |
| **Tactics board** | A 4-3-3 pitch whose lines draw themselves as you scroll. Each player is a tool I use. Hover, tap or tab to a player to read what they do. |
| **Penalty shootout** | Five kicks. Pick a corner, the keeper dives. Whistle, crowd roar and a scoreboard. |
| **Player One** | A game-style character sheet: level, XP bar, stats, and a trophy cabinet of achievements. |
| **Full time** | A scoreboard and links, with a marquee running the other way. |

Hidden extras: achievements unlock as you play (press start, inspect a player, score a penalty, score five from five, reach the end), and there is a classic cheat code. The page palette changes with each section, and a match clock in the top bar runs from 00' to 90' as you scroll.

| Tactics board | Penalty shootout |
|---|---|
| ![Tactics board](docs/screenshots/tactics.png) | ![Penalty shootout](docs/screenshots/penalty.png) |

| Player One | Full time |
|---|---|
| ![Player One](docs/screenshots/player-one.png) | ![Full time](docs/screenshots/full-time.png) |

### On a phone

| Hero | Tactics | Penalty |
|---|---|---|
| ![Mobile hero](docs/screenshots/mobile-hero.png) | ![Mobile tactics](docs/screenshots/mobile-tactics.png) | ![Mobile penalty](docs/screenshots/mobile-penalty.png) |

## How it is built

- **React 19 + TypeScript + Vite** for the app and build.
- **Motion** (`motion/react`) for entrance animation, scroll-linked values and springs. The pitch lines use `pathLength` driven by scroll progress.
- **Lenis** for smooth scrolling. It is skipped when the visitor prefers reduced motion.
- **Web Audio API** for every sound: the penalty whistle, the crowd roar, the keeper thud and the achievement chime are made from oscillators and filtered noise. There are no audio files.
- **Plain CSS** with custom properties. A small `IntersectionObserver` swaps the theme variables as each section reaches the middle of the screen, and the body background transitions between them.
- **Fonts** (self-hosted via Fontsource, all SIL Open Font Licence): Big Shoulders Display, Bricolage Grotesque and JetBrains Mono.

Sound is **off until the visitor chooses it**, because browsers block audio before a user gesture. *Press start* on the loading screen, or the **Sound** button in the top bar, turns it on.

### Accessibility notes

- Players, penalty zones and buttons are real controls with labels and are reachable by keyboard.
- The hero heading has an accessible name, and the animated letters are hidden from assistive technology.
- `prefers-reduced-motion` disables the marquee, grain, glitch effect and smooth scrolling, and tells Motion to reduce animation.
- The custom cursor only appears for fine pointers, and the native cursor is never hidden.

## Customising

Everything you are likely to change lives in [`src/data.ts`](src/data.ts):

- `PLAYERS`: the eleven players on the board, their position and what they say.
- `ACHIEVEMENTS`: career trophies (start unlocked) and secret ones (unlocked by playing).
- `ATTRS`: the self-rated stat bars. These are for fun, change them freely.
- `LINKS` and `MARQUEE`: footer links and the ticker words.

Colours are CSS variables at the top of [`src/styles.css`](src/styles.css).

## Run it

You need Node 20.19 or later (or 22.12+).

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check and production build into dist/
npm run preview    # serve dist/ on http://127.0.0.1:4173
```

## Tests and CI

End-to-end tests use Playwright against the production build, on a desktop and a phone-sized Chromium:

```bash
npx playwright install chromium
npm test
```

They check that the page loads without console errors, that pressing start unlocks an achievement, that the tactics board responds to focus, that a full five-kick shootout reaches full time, that the cheat code works and that reaching the footer raises the level. A separate spec takes the screenshots used in this README.

GitHub Actions ([`ci.yml`](.github/workflows/ci.yml)) installs from the lockfile, type-checks, builds, runs the tests on desktop and mobile, uploads the screenshots, and deploys `dist/` to GitHub Pages on every push to `main`.

## Project layout

```
src/
  App.tsx            page shell, wiring, cheat code
  state.tsx          sound toggle, achievements and toast (React context)
  audio.ts           Web Audio effects
  hooks.ts           smooth scroll, theme-per-section, cheat code
  data.ts            content you can edit
  components/        Loader, Cursor, Hud (top bar and toast)
  sections/          Hero, Tactics, Penalty, PlayerOne, FullTime
  styles.css         all styling
tests/               Playwright specs and the screenshot spec
```

## Credit and licence

The energy of this page was inspired by sites such as [landonorris.com](https://landonorris.com): big type, colour that changes as you scroll, and personality. No code, copy, images or other assets were taken from it, and this page is not affiliated with anyone it resembles.

Code is released under the [MIT licence](LICENSE). The fonts keep their own SIL Open Font Licence.
