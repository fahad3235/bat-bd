# Test results — bat-bd (run #634, 2026-12-14 15:00 slot)

Run locally before publishing, 2026-12-14.

## Unit tests — `node tests/run-tests.js`

27/27 passed. Covers: 6 sourced facts; 31 vs 35 shown separately;
12 unique species; exactly 3 fruit bats; EN/বাংলা/scientific search;
diet filters (fruit=3, insect=8); identify picks flying fox / bamboo
bat / false vampire from clues; sap verdicts (raw=danger even if also
boiled, bitten=danger, boiled=good, none=warn); sighting validation
(empty place, future date, impossible 2026-02-30, count 0/5001
rejected, 5000 accepted); quiz 8 questions, perfect=8, empty=0;
Bengali digits; HTML escaping.

## Headless-Chrome smoke — `node tests/smoke.mjs`

34/34 passed (17 checks × 1280px and 390px, raw CDP, `file://`):
title, 6 tabs, 6 fact cards, "31" fact present, no horizontal
overflow, 12 species, search "flying fox"=1, identify → Indian Flying
Fox, raw-sap checker shows STOP, empty-place sighting rejected,
sighting added, 24 quiz options, quiz score 1/8, Bangla toggle
(বাদুড় কেন গুরুত্বপূর্ণ), Bengali digits (৩১), 0 page errors,
0 http(s) network requests.

Repair cycles: 0. No app bugs found.
