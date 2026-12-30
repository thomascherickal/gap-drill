# Gap Drill

Spaced-repetition flashcards for the skills a job asks for and you are still building. Free, private and offline.

**Use it:** https://thomascherickal.github.io/gap-drill/

![Gap Drill on a desktop screen](./docs/screenshots/desktop.webp)

## What it does

Lists your skill gaps in priority order, gives each a deck, and runs a ten-minute review with a fixed, predictable schedule. Eight starter decks and CSV import are included.

## Run it

```bash
npm start
```

## Test it

```bash
npm install
```

```bash
npm test
```

`npm test` checks file length, runs unit and integration tests with 100% coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each. `python3 tests/check-decks.py` runs the claims behind the Python and SQL cards.

## Privacy

Everything stays in your browser. No accounts, analytics, cookies or AI, and no network requests except for the app's own files.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
