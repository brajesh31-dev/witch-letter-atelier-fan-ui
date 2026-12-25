# Route Map — worked local interaction fixture

## Scenario

Inspect direct relationships among supplied fictional route nodes. Selecting a node highlights only edges immediately incident to that node; this is a graph explorer, not shortest-path navigation or travel directions.

## Expected fixture behavior

Fixture select arch in list→neighbors desk,gate and2 active lines, companion null. Click desk dot→arch only,1 active line. Invalid x–y edge with missing y throws preserving original graph; replace literal x singleton silently. Disabled ignored; reconnect select x gives one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Map node buttons and full-name list synchronize so pointer graphic is optional; visible active edges, selected labels and neighbor summary convey same state textually. Keyboard-native list access, preserve focus/disabled semantics and literal labels.
4. Exercise the documented boundary: When neighbor list is empty, selected node may have no direct edges; no transitive routes are inferred. Reject edges to missing IDs, duplicates or self-loops. Normalized positions are illustration coordinates, not geographic locations.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html)
