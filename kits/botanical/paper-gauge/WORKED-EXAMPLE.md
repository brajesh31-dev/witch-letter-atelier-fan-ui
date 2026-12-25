# Paper Gauge — worked local interaction fixture

## Scenario

Choose an allowable fictional paper-weight band with paired endpoints on a single gram-per-square-meter scale.

## Expected fixture behavior

Fixture: span120→minimum100 span100; min250 clamps200/span0; max260 span60; invalid crossed assignment rejected; set20–80 limits/30–40 silently span10; disabled ignored; reconnect maximum70 span40.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native range controls permit keyboard/touch; displayed endpoints and span communicate values beyond color. Disabled blocks movement; instances hold independent ranges.
4. Exercise the documented boundary: A collapsed span of zero is valid, not failure. Programmatic crossed endpoints reject atomically rather than automatically sort; native moves clamp. Caller defines appropriate physical paper choices; not procurement guidance.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-gauge/demo.html)
