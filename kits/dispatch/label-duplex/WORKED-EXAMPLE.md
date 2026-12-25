# Label Duplex — worked local interaction fixture

## Scenario

Preview front and reverse sides of a fictional shipping label or stationery insert without printing or dispatching anything.

## Expected fixture behavior

Fixture: reverse shows Return note, companion remains front; replace with literal <img>/<script> no markup; malformed reverse rejected preserving New front; disabled front switch ignored; reconnect front switch succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native side buttons expose aria-pressed and literal live preview. Keyboard activation and touch are available through native elements, disabled blocks side switches.
4. Exercise the documented boundary: A missing text field on either face rejects whole assignment, preserving earlier data. HTML-like strings are literal. No actual printer or shipping integration; caller handles physical layout/export separately.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-duplex/demo.html)
