# Signature Field — worked local interaction fixture

## Scenario

Draw entirely fictional ornamental flourishes or add supplied decorative motifs, not a real person's signature or authentication credential. Host owns any further use of local stroke geometry.

## Expected fixture behavior

Fixture add Wave and Leaf→2 strokes, companion0; undo→1. Simulated pointer down/move/up on SVG produces bounded second stroke with action draw. NaN coordinate assignment rejected. Disabled clear ignored; reconnect clear→0 and one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Decorative SVG drawing surface with accessible motif buttons as keyboard alternative, Undo/Clear with boundary state and visible count. Don't require drawing dexterity for meaningful interaction; no real signature demanded.
4. Exercise the documented boundary: Reject NaN/out-of-range points and too many strokes; normalized coordinates are not CSS pixel values. Pointer interaction may rely on gesture, use motif buttons instead if needed. No handwriting recognition/identity verification.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/signature-field/demo.html)
