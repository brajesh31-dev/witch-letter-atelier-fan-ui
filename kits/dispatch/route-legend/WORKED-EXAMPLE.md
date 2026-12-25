# Route Legend — worked local interaction fixture

## Scenario

Overlay independent fictional delivery paths on a bounded diagram and toggle each line without changing route geometry.

## Expected fixture behavior

Fixture: hide paper then leaves→archive, companion3; set visible paper silently, invalid color red rejected with existing3 layers; replace literal <img> layer→visible x; disabled ignored; reconnect toggle becomes empty.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled checkboxes independently control layers; visible text labels distinguish colors. SVG lines reflect state; disabled blocks toggling. Supply descriptive caller labels and do not treat color as sole cue.
4. Exercise the documented boundary: No navigation or route generation service. Invalid CSS colors or out-of-bounds points reject; provide normalized coordinates, not geospatial latitude/longitude. Reapply preferred visibility after replacement if desired.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-legend/demo.html)
