# Task Priority — worked local interaction fixture

## Scenario

Select a fictional task urgency on a caller-defined ordinal scale; preserve readable label and note rather than relying on number/color alone.

## Expected fixture behavior

Fixture: increase3→4 High, companion3 and4 marks; slider5 disables increase; replace2 levels clamps2 with literal note; level3 rejected; disabled decrease ignored; reconnect reset→1.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native slider provides keyboard/touch interaction, step buttons boundary-aware, contextual ticket text indicates current level. Disabled freezes user changes, distinct instance states.
4. Exercise the documented boundary: Level is a caller-defined ordinal, not an absolute deadline or automated prioritization. Out-of-range assignment rejects; replacement can clamp silently. No external schedule mutation, host owns persistence.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/task-priority/demo.html)
