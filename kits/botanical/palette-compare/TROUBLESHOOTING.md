# Palette Compare — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Don't interpret one opaque color-pair ratio as whole-app WCAG compliance, nor accept CSS gradients/alpha/raw URL as a color. Swap should preserve contrast; if ratio unexpectedly becomes1, inspect whether both effective colors are identical.

## Reproduce with the public contract

`foreground` and `background` accept six-digit hex, invalid values normalized to defaults. `ratio` readonly relative luminance contrast 1–21 calculated from linearized sRGB. `disabled` gates native pickers/swap; user emits `wla-palette-change` with colors, ratio, previous pair; direct assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-palette-compare` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/palette-compare/demo.html)
