# Page Spread — worked local interaction fixture

## Scenario

Show a short local document in single-page or double-page reading layout with actual sequential navigation.

## Expected fixture behavior

Fixture: double→1,2 while companion1; next3,4 then5 and next disabled; replace literal <img> clamps1; empty page0; disabled single switch ignored; reconnect single succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native layout and step controls, textual page positions and page contents. Boundary navigation disabled, empty valid. Read actual visiblePages instead of inferring from layout widths; disabled blocks user layout/navigation.
4. Exercise the documented boundary: Page strings are literal not HTML or document parsing. Double mode may show one final page, not missing data. Host supplies pagination; replacing pages does not fetch external documents.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-spread/demo.html)
