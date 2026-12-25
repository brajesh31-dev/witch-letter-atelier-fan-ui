# Progress Compare — worked local interaction fixture

## Scenario

Compare two fictional completion measures with different totals, distinguishing percentage-point difference from raw completed count.

## Expected fixture behavior

Fixture: 80% vs60%→−20 points but raw+4; raw mode companion percentage; swap−4/+20; replace A1/3 B0/4 literal label silently; invalid2/1 rejects; disabled mode ignored; reconnect percentage.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native mode and swap controls; textual amount/sign convey difference even if bar lengths are similar. Disabled freezes user actions, independent mode per instance.
4. Exercise the documented boundary: Raw and normalized measures may disagree; percentage points are not relative percentage change. Invalid completed>total rejects atomic assignment. Caller owns measurement definitions and source data; no synchronization.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/progress-compare/demo.html)
