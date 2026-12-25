# Envelope Sizer — worked local interaction fixture

## Scenario

Compare a flat rectangular document with nominal envelope sizes, useful as a local geometry study. The output describes straight or rotated fit including a chosen per-edge gap, not a physical purchase or mailing guarantee.

## Expected fixture behavior

Fixture default straight fits. Set width150,height100→rotated while companion width100; clearance8→no fit silently. Select c5→fits and event. Disabled native change ignored; width999 clamps500; reconnect and edit width100 returns fit.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Each numeric field and size select has a clear label. Status explicitly says fit/orientation, independent of proportional decorative drawing. Keep focus and number ranges available; scene/envelope/sheet/result parts are ornamental.
4. Exercise the documented boundary: If apparently fitting dimensions fail, clearance is counted on both sides of each axis. Orientation may rotate automatically to fit. Values outside1–500 clamp; there is no folding/thickness allowance or physical production advice.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-sizer/demo.html)
