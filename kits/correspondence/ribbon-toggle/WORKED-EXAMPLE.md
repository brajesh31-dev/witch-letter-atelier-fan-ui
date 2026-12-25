# Ribbon Toggle — worked local interaction fixture

## Scenario

Bind or unbind a fictional stationery bundle through a small binary ribbon control, synchronized to actual state rather than decorative animation.

## Expected fixture behavior

Fixture: activate first switch→bound true and aria-checked true while companion false; set bound false silently and remove bound geometry; label <img> renders literal; disabled click ignored; disconnect/reconnect then activation produces second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native button switch supports keyboard activation and pointer/touch. aria-checked communicates both states; descriptive label and visible focus remain available. Disabled blocks user activation, independent instances retain own state.
4. Exercise the documented boundary: Boolean attributes are presence-based: remove bound rather than set bound='false' to turn off. The visual bundle is not an external document action. Use property/attribute and event contract, not animation class as host state. No remote services.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ribbon-toggle/demo.html)
