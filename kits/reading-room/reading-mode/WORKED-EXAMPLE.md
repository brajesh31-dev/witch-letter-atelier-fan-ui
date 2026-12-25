# Reading Mode — worked local interaction fixture

## Scenario

Preview a caller-supplied reading excerpt in light, sepia, night or system-following mode without changing surrounding application theme.

## Expected fixture behavior

Fixture: choose night→resolved night and ratio>7, companion light; set sepia silently ratio>7; literal <img> sample; system matches actual matchMedia preference; disabled night ignored; reconnect light second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native mutually exclusive mode controls, visible sample and computed contrast text. System follows actual environment preference for the component only. Disabled blocks user mode changes; retain application/browser zoom and focus. Contrast is stated palette calculation, not broad accessibility certification.
4. Exercise the documented boundary: Requested system mode differs from resolved light/night and may change with environment. Explicit mode assignment is silent, while actual system preference change is a distinct action. No remote styling or global theme mutation; literal text safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
