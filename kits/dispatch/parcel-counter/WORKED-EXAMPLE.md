# Parcel Counter — worked local interaction fixture

## Scenario

Maintain a fictional dispatch quantity on a caller-defined integer grid; show a bounded illustrated stack without hiding true count.

## Expected fixture behavior

Fixture: add3→4, companion3; form30 renders24 boxes +6; configuration2–10/step2/count8 silent; add10 disables increment; count9 rejects; disabled reset ignored; reconnect reset→2.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled numeric form and native step/reset controls support keyboard/touch; step controls disabled at bounds. Explicit count and remainder accompany illustration; disabled blocks changes.
4. Exercise the documented boundary: Do not infer quantity from drawn boxes; above24 use output and remainder. Off-grid count rejects rather than rounds; configuration must include valid min/max/count/step. No parcel shipping/inventory operation outside local state.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-counter/demo.html)
