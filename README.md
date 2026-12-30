# Gap Drill

Spaced-repetition flashcards for the skills a job asks for and you are still building. Free, private and offline.

**Use it:** https://thomascherickal.github.io/gap-drill/

![Gap Drill on a desktop screen](./docs/screenshots/desktop.webp)

## What it is

Gap Drill is a companion to [RECRUITED](https://thomascherickal.com/recruited), Chapter 1, where you count which skills repeat across twenty job postings, and to the skills round in Chapter 8. List each gap, record how many postings asked for it and how well you know it, then drill for ten minutes with spaced-repetition flashcards.

## Features

- My Gaps, ordered by how often a skill is asked for and how weak you are at it.
- One Start button: due cards first, then up to 10 new ones a day (adjustable 0 to 30).
- A soft stop at ten minutes, with a two-minute extension.
- Again, Hard, Good and Easy show when each card returns. Space reveals, 1 to 4 rate, U undoes.
- Overdue cards are capped at 60 a day after a break. No streaks.
- Eight starter decks of 15 cards, editable and restorable, plus CSV import with a preview.
- A Progress tab: days practised, recall per gap, cards due in the next 14 days.

## Privacy and offline

Gaps and cards stay in your browser (IndexedDB). There is no sign-in, analytics or cookies. After the first visit the app works offline through a service worker. Export a JSON backup and import it on another device.

## Themes and sample data

Six themes: Dark, Light, Playful, Professional (the default), Artistic and Techno. The Sample Data tab adds example gaps, decks, cards and ratings so you can explore, and removes them again.

## Optional AI assistant

A side panel can explain or fix errors and answer questions. It works only with your own OpenRouter API key, never a subscription, and once used talks only to openrouter.ai. The key stays on your device and is never put in a backup.

## Install

| Where | How |
| --- | --- |
| Chrome or Edge | Choose Install app |
| Android browser | Menu, then Install app |
| iPhone or iPad | Safari, Share, then Add to Home Screen |

## Tech stack, run and test

Plain JavaScript modules with no build step, IndexedDB storage and a service worker. Needs Node 20 or later.

```bash
npm install
npm start
npm test
```

`npm test` checks file length, runs vitest unit tests with coverage, then Playwright browser tests. `npm run mutate` plants faults in the rules and checks a test fails for each. `python3 tests/check-decks.py` runs the claims behind the Python and SQL cards.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
