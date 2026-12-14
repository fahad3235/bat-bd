# Bat BD — বাদুড় | Bats of Bangladesh

Factory run #634 (2026-12-14, 15:00 slot). An offline, bilingual
(English/বাংলা) field guide to the bats of Bangladesh. No build step, no
network requests, no accounts — open `index.html` and watch at dusk.

## Why

Bats are roughly a quarter of Bangladesh's mammals, yet most people only
meet them as a shape over the street light — or, in winter, as the reason
raw date-palm sap is dangerous. Bat BD explains both sides honestly:
fruit bats pollinate and plant trees, insect bats patrol fields, and raw
khejur rosh must never be drunk.

## Features

- **Guide** — 6 source-labelled fact cards. Checklist counts differ by
  year and are shown separately, never merged: 31 species confirmed
  (Ul Hasan & Kingston 2022 systematic review, 8 families) vs 35 listed
  by IUCN Bangladesh (≈51% Data Deficient). Only 3 fruit-bat species;
  flying-fox wingspan 1.2–1.5 m; Indian pipistrelle ≈4.5 cm, described
  by Banglapedia as Bangladesh's smallest mammal; ~80% of known
  flying-fox roosts estimated lost by 2001 (labelled an old estimate).
- **Species** — 12 searchable species (English / বাংলা / scientific
  name), diet filter (fruit / insects / insects + small prey),
  favourites persisted in `localStorage`. Older scientific names shown
  alongside current ones (e.g. *Pteropus medius*, older *P. giganteus*).
- **Identify** — size + roost + face/ears clues rank likely matches
  /10, with an explicit "guide, not a certain ID" disclaimer.
- **Sap Safety** — interactive Nipah-awareness checker: raw sap/tari →
  STOP; bitten fruit → discard; boiled sap/gur → safe route. Standing
  WHO/IEDCR rules listed, including the 15-minute soap wash + same-day
  hospital rule for any bat bite/scratch. Awareness only, not medical
  advice.
- **Sightings** — private on-device log (place required, future and
  impossible dates rejected, count 1–5000), JSON export, strict import,
  typed-`DELETE` erase.
- **Quiz** — 8 bilingual questions drawn only from the verified facts,
  explanations, persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, 390px
  mobile layout, zero network requests.

## Stack

Plain HTML/CSS/JavaScript. No dependencies, no build step.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```sh
# just open the file
open index.html        # or double-click it
# optional local server
python3 -m http.server 8000
```

## Testing

```sh
node tests/run-tests.js   # 27 unit tests (pure logic)
node tests/smoke.mjs      # 34 headless-Chrome checks @1280px + @390px
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no API keys. All state lives in
the browser's `localStorage` on the user's device.

## Deployment

Static site — GitHub Pages (main branch, root) or any static host.

## Limitations

- 12 of the 31+ confirmed species are profiled; small-bat identification
  from sight alone is genuinely hard and the app says so.
- Checklist totals (31 confirmed vs 35 listed) reflect different
  sources/years and are presented separately.
- Sap-safety content is general awareness based on WHO/IEDCR guidance,
  not personal medical advice; guidance can change.
- No photos or range maps; no rare-roost locations are published.

## Status

PUBLISHED_AND_VERIFIED target — see the factory ledger for the recorded
repo, commit and live-site verification for run #634.
