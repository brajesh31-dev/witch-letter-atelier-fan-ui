# Color Harmony — worked local interaction fixture

## Scenario

Use a local palette study for complementary, analogous and triadic schemes with numeric hue relationships and contrast-aware ink for each generated swatch. Results are deterministic software color geometry, not a full accessibility certification.

## Expected fixture behavior

Fixture initial15→15,195 complementary. Native hue350 then triadic→350,110,230 while companion15; colors valid hex and contrast≥4.5. Assign analogous→320,350,20 silently; hue360 throws; disabled ignored and reconnect hue20 yields one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native hue range and mode select; each swatch reports hue/hex/contrast and readable ink, not color alone. Keep controls separate from decorative swatch layout; no remote palette generation.
4. Exercise the documented boundary: Hue360 setter rejects because accepted integer interval ends359; use0 deliberately. Different modes yield two or three colors, not arbitrary palettes. Pairwise contrast of generated ink does not certify other UI elements.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/color-harmony/demo.html)
