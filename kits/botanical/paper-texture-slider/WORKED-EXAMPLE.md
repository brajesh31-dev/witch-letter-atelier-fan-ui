# Paper Texture Slider — worked local interaction fixture

## Scenario

Adjust an original cream-paper CSS cross-grain preview for a fictional stationery design, keeping decorative intensity explicit rather than simulating material properties.

## Expected fixture behavior

Fixture: range75→grain0.75, companion30, previous30; set91→90 silently; disabled input20 ignored; reconnect reset→30 with second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native range with percentage text exposes actual value to assistive technology; focus visible, reset button keyboard-operable, reduced motion supported. Disabled blocks user adjustment and instances independent. Skin with --wla-ink/--wla-paper and title slot.
4. Exercise the documented boundary: This is decorative CSS sample, not paper strength, printing or real texture measurement. Values snap to increments of5, so read normalized intensity. No external textures or requests. Host stores chosen intensity if needed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-texture-slider/demo.html)
