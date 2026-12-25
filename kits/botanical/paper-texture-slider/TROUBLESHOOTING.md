# Paper Texture Slider — troubleshooting and scope boundaries

## Distinguish expected state from a defect

This is decorative CSS sample, not paper strength, printing or real texture measurement. Values snap to increments of5, so read normalized intensity. No external textures or requests. Host stores chosen intensity if needed.

## Reproduce with the public contract

intensity finite, clamped0–100 and rounded to step5; malformed attributes fall back30. Native range and reset update actual preview; reset emits only when state changes. wla-texture-change detail previous,intensity; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-paper-texture-slider` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-texture-slider/demo.html)
