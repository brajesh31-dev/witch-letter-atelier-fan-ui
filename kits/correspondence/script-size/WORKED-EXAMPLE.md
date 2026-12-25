# Script Size — worked local interaction fixture

## Scenario

Adjust local lettering preview readability with native range, step buttons and reproducible reset to caller's initial font size.

## Expected fixture behavior

Fixture: increment18→19px, companion18; configuration14–20 size20 initial16 disables increase silently; text <img> literal; size21 rejects; disabled reset ignored; reconnect reset16.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled range and native step/reset buttons with disabled boundaries; live lettering size reflected in actual preview style. Host must also preserve browser zoom and wrapping; component disabled blocks user changes.
4. Exercise the documented boundary: This controls only component preview text, not document-wide zoom or typography system. Out-of-range size rejects rather than clamps; valid configuration required atomically. Markup-like text is literal.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/script-size/demo.html)
