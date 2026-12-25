# Stencil Mirror — worked local interaction fixture

## Scenario

Experiment with horizontal and vertical mirroring of bounded original line motifs without changing the stored design.

## Expected fixture behavior

Fixture: x changes x only, companion off; y additionally changes y while original unchanged; point201 rejects; replace [10,20]→[190,80] with both active; disabled reset ignored; reconnect reset both false.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native axis/reset controls and visible motif state; changes are independent, disabled blocks adjustment. Color alone is not used to infer geometry; use transformed data for programmatic inspection.
4. Exercise the documented boundary: Normalize caller coordinates into declared viewport; out-of-bounds rejected. Mirroring is not arbitrary rotation or bitmap editing. Replacing lines respects active axes silently; inspect transformed rather than altering source points.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/stencil-mirror/demo.html)
