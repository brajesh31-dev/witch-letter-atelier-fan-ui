# Destination Matrix — worked local interaction fixture

## Scenario

Choose an allowed fictional destination and route combination from a caller-supplied grid rather than independently selecting potentially incompatible options.

## Expected fixture behavior

Fixture: garden/paper disabled; choose archive/paper while companion null; invalid pair assignment rejects preserving paper; clear null; replace literal <img>/<script> axes and set x/r silently yields literal scene; disabled clear ignored; reconnect clear succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native table with row/column headings, keyboard-scrollable region for larger data, actual invalid-pair buttons disabled; clear and selected text provide nonvisual context. Entire disabled blocks interaction, per-instance selection isolated.
4. Exercise the documented boundary: Matrix only declares caller-owned permitted combinations; no real navigation, routing, booking or capacity check. Use IDs not labels, validate selections after updating allowed pairs. Malformed/disallowed assignment leaves old state intact; literal labels safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
