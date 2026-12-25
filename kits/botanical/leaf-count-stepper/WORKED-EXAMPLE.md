# Leaf Count Stepper — worked local interaction fixture

## Scenario

Adjust a local decorative leaf motif count with an exact visual correspondence between numeric state and original vector leaf paths.

## Expected fixture behavior

Fixture: increment6→7 and exactly7 paths, companion6; set max24/count24 silently and increase disabled; lower max3 clamps count/path count3; disabled decrement ignored; reconnect decrement→2 second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native decrement/increment buttons support keyboard/touch and disable at boundaries or when host disabled. Visible numeric state identifies count independently of artistic motif and animation; separate instances retain independent counts.
4. Exercise the documented boundary: Maximum is intentionally bounded to24, not an unlimited collection counter. Lowering maximum clamps count, so save old preference externally if needed. No inventory or botanical measurement; caller uses normalized count rather than inferring from artwork.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
