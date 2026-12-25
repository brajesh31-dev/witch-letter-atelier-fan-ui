# Weight Bands — worked local interaction fixture

## Scenario

Classify a supplied integer weight in fictional parcel bands, showing inclusive thresholds and an explicit overflow rather than guessing a shipping cost. Use in local data classification demonstrations.

## Expected fixture behavior

Fixture default250 leaf, edit251→letter while companion leaf; 5001→null overflow. Edit−1 preserves5001 and aria-invalid=true. Replace bands with literal x max10000→x silently. Disabled100 blocked; reconnect100 produces third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled number input, semantic band list and selected/overflow status text. aria-invalid on rejected input. Selected mark supplementary, no color-only signal. Preserve focus and explicit threshold labels.
4. Exercise the documented boundary: Thresholds are inclusive upper bounds; equality belongs to its band, next gram may move to next. Overflow null is expected if above final max, not missing data. Negative/noninteger input rejected; no actual pricing.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/weight-bands/demo.html)
