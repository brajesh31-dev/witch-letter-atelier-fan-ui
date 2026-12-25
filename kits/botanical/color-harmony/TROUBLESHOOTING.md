# Color Harmony — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Hue360 setter rejects because accepted integer interval ends359; use0 deliberately. Different modes yield two or three colors, not arbitrary palettes. Pairwise contrast of generated ink does not certify other UI elements.

## Reproduce with the public contract

`hue` integer0–359, mode complementary offsets0/180, analogous −30/0/30, triadic0/120/240, modular wrap. Readonly `colors` hue/hex/ink/contrast; HSL sat62%, light50%, rounded sRGB, ink selected by relative luminance. Disabled; `wla-harmony-change` {previous,hue,mode,colors}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-color-harmony` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/color-harmony/demo.html)
