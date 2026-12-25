# Stationery Grid — worked local interaction fixture

## Scenario

Use a finite multi-selection of caller-supplied fictional stationery options, with explicit Select all and Clear all. Availability and selection are separate so disabled materials stay visible but excluded.

## Expected fixture behavior

Fixture toggle linen and rose: first selection two, second empty. Replace with available a and disabled b, unsafe-looking label normalized as text. Select all→a only, Clear→empty. Disabled checkbox no-op; reconnect and select a once gives one composed event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native checkbox labels and batch buttons; visible count and checked state, color only decoration. Select all/clear disabled when no eligible action. Title/default slots and panel/grid/status parts support customization without touching internal DOM.
4. Exercise the documented boundary: If selected IDs disappear after new data, check whether those items were removed or disabled. Invalid tone becomes neutral #f5e5c8; label is literal. Select all intentionally excludes disabled values, not necessarily all cards shown.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stationery-grid/demo.html)
