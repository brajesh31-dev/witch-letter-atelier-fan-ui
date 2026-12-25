# Timeline Range — worked local interaction fixture

## Scenario

Use as a bounded numeric interval picker for fictional dispatch lengths or coordinate segments. Both endpoints are editable, but the component always maintains a coherent noncrossing interval.

## Expected fixture behavior

Fixture initial spans60 and30. First start40→span40, companion start30; end10 clamps to40→span0. Program start99 clamped silently; max25→both25. Disabled no event; reconnect then end65 gives one native event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Individually labeled native range inputs preserve arrow navigation, visible exact endpoint/span status. Decorative band markers duplicate state; reduced-motion suppresses transitions. Keep start/end visually and semantically distinct.
4. Exercise the documented boundary: If a handle stops moving, it may have reached the other endpoint rather than being broken. Tightening max/min can collapse both endpoints; set effective bounds before choosing values. Units are fictional, not time-of-day or reservation.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/timeline-range/demo.html)
