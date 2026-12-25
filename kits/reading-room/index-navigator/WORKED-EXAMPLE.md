# Index Navigator — worked local interaction fixture

## Scenario

Generate an alphabetized local reading index with actual jump-to-heading behavior rather than external links.

## Expected fixture behavior

Fixture: Z disabled,F enabled; F focuses h3 and returns fern,fold while companion null; # returns other; Éclair and <img> group E,#; disable blocks E; reconnect E succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native alphabet buttons jump scroll and place focus on actual group heading; heading focus provides location after activation. Empty groups disabled and # supports nonletter titles.
4. Exercise the documented boundary: Accented initial É normalizes to E, nonletter initial goes to #. Entries are not fetched or linked externally; preserve stable IDs and inspect groups after replacement. Literal titles are safe text.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/index-navigator/demo.html)
