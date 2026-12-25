# Parcel Compare — worked local interaction fixture

## Scenario

Compare two fictional packages in the same dimensions/weight units and inspect which is larger without a shipping lookup.

## Expected fixture behavior

Fixture: 1000 vs4500 cm³ yields +3500; swap gives −3500 and −330 g, companion unchanged; replace 24 vs8→−16 silently with literal label; zero dimension rejected; reconnect swap→+16.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native Swap button; read actual signed numbers and labels rather than graphical size alone. Disabled blocks swap, independent instances unchanged.
4. Exercise the documented boundary: Negative delta means B smaller than A, not invalid input. Zero dimension rejects full update; convert units before assignment. Actual shipping charges, volumetric billing and carrier limits are outside scope.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-compare/demo.html)
