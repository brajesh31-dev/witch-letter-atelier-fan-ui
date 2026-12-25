# Inventory Editor — worked local interaction fixture

## Scenario

Use a semantic local inventory table for bounded fictional stock quantities. It supports per-item capacity and exact totals without updating external inventory or accepting invalid caller data partially.

## Expected fixture behavior

Fixture initial21 each. Paper40→total49 while companion21; wax100 clamps20→63; ribbon−3 clamps0→60. Invalid row quantity8 min2 max3 throws; replace with x=2 silently. Disabled edit no-op; reconnect then x=3→total3 and one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native number controls and semantic table headers; limits and totals as text, decorative capacity meters duplicate information. Title/default slots, panel/table/status parts, responsive table horizontal scroll as needed.
4. Exercise the documented boundary: Different native edit vs property assignment: an over-bound field clamps; caller rows with quantity out of range throw. For no event after a programmatic replacement synchronize the host separately; unsafe-looking labels render literal text.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/inventory-editor/demo.html)
