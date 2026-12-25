# Pattern Tile Picker — worked local interaction fixture

## Scenario

Choose an original geometric stationery pattern with live preview from caller-configured choices.

## Expected fixture behavior

Fixture: choose dots, companion grid; replacement x weave/y disabled chooses x and literal label; selecting y rejects; disable blocks z; reconnect choosing z grid succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native radios provide normal keyboard/touch behavior and explicit labels. Pattern preview uses geometric styles but selected ID is authoritative. Disabled per-tile and entire component supported.
4. Exercise the documented boundary: Use declared pattern names only; no uploaded/custom images. If selection changes silently after tile replacement, examine enabled list; no enabled tile means no selection. Literal labels safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pattern-tile-picker/demo.html)
