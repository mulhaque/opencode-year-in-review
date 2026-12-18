# The Lamplit Workshop

An OpenCode year-in-review template: a static front-end with an original SVG/CSS/WebGL art direction. A guided journey through four rooms (The Furnace, The Workbench, The Library, The Clock) ends with seven WebGL tarot cards in a collection spread.

Live demo: https://mulhaque.github.io/opencode-year-in-review/

This folder is a reference prototype, not a multi-tenant service. It has no build step, no backend, and no analytics.

![The Lamplit Workshop cover](screenshots/cover.png)

![The workshop overview](screenshots/overview.png)

![The tarot spread](screenshots/collection.png)

Screenshots show the template running on the synthetic demo data included here.

## Run it

1. Generate or drop `data.js` next to `index.html`.
2. Open `index.html` directly in a modern browser.

With `data.js` present, the page works from `file://`. The `data.js` in this folder is synthetic demo data for a fictional runner; it is not a real user's ledger.

Direct scene links for review:

- `?scene=ledger`
- `?scene=arrival`
- `?scene=room&r=0&p=0`
- `?scene=pack&card=0`
- `?scene=collection`

## Generate data from OpenCode

```bash
node tools/extract.mjs --db /path/to/opencode.db
node tools/extract.mjs --db /path/to/opencode.db --out ./data.js --stats ./stats.json --tz Europe/London
```

Node 22 or newer is required because the extractor uses the built-in `node:sqlite` module.

Flags:

- `--db <path>`: path to the OpenCode SQLite database. Defaults to `$OPENCODE_DB` or `~/.local/share/opencode/opencode.db`.
- `--out <path>`: output `data.js` path. Defaults to `data.js` in this folder.
- `--stats <path>`: optional pretty-printed JSON copy of the aggregate data.
- `--tz <IANA timezone>`: timezone used for day and hour buckets. Defaults to the system timezone.

The extractor reads only the OpenCode SQLite database in read-only mode. It runs entirely locally and writes aggregate counts only: no prompts, no message text, no file contents, no secrets. Review `tools/extract.mjs` before running it against your own database.

## Data contract

`data.js` assigns one object to `window.WORKSHOP_DATA`:

- `generatedAt`: ISO timestamp for the extraction.
- `dateRange`: `{ from, to, fromDay, toDay }`.
- `sessions`, `modelCount`, `dirs`, `messages`, `userMessages`, `assistantMessages`: aggregate counts.
- `tokens`: `{ input, output, reasoning, cacheRead, cacheWrite, totalProcessed, cost }`.
- `activeDays`, `longestStreak`, `longestStreakRange`: `{ fromDay, toDay }` for the longest unbroken run. Legacy data without `longestStreakRange` falls back to deriving the range from `days`.
- `dayRange`: `{ days }`.
- `peakTokensDay`: `{ day, tokens, msgs }`; `peakMsgsDay`: `{ day, msgs }`.
- `byHour`: 24 message counts indexed by local hour.
- `models`: up to 12 entries of `{ id, provider, msgs, tokens, output, input, cache, reasoning }`.
- `providers`, `providerCount`.
- `tools`: up to 18 `[name, count]` pairs sorted descending; `toolCalls` is the total across all tools.
- `days`: `{ day, tokens, msgs, input, output, cache, reasoning }` entries sorted by day.

The extractor emits OpenCode data only; there are no personal dashboard fields.

## Files

- `index.html`: shell, HUD, and stylesheet/script load order.
- `styles.css`: layout, typography, transitions, scene animations, card spread.
- `art-v2.js`, `art-refined.js`: original SVG room and overview art.
- `chosen-pages.js`: data-driven close-up page illustrations.
- `scenes.js`: animated scenes, schematics, and plate icons.
- `cards.js`: tarot definitions, generated card art, Canvas frame typography, WebGL shader and tilt engine.
- `app.js`: data binding, rooms, flow, transitions, keyboard, ambient dust.
- `data.js`: aggregate data (synthetic demo data when supplied).
- `tools/extract.mjs`: OpenCode database extractor.
- `screenshots/`: preview images rendered from the synthetic demo data.

## Notes

- Every displayed number, date range, busiest hour, top model, and top tool is computed from `window.WORKSHOP_DATA`.
- This is a static reference template. Per-user isolation, authentication, and upload handling are out of scope.
- No license file is bundled with this folder.
