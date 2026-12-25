# Palette Compare — worked local interaction fixture

## Scenario

Use in a design-token experiment to evaluate opaque ink and paper colors before selecting them elsewhere. The live sample can deliberately be low contrast, while the numerical calculation remains independently readable.

## Expected fixture behavior

Fixture black on white ratio21; swap keeps21 while companion foreground #332c27. Invalid foreground url(fake) normalizes #332c27; set both #888888 →1 without event. Disabled swap unchanged, reconnect then native picker input emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native color inputs, explicit labels and numerical ratio communicate independently of color. Swap button is keyboard operable; title/default slots and sample/ratio/picker/swap parts permit theming. Reduced-motion does not change ratio.
4. Exercise the documented boundary: Don't interpret one opaque color-pair ratio as whole-app WCAG compliance, nor accept CSS gradients/alpha/raw URL as a color. Swap should preserve contrast; if ratio unexpectedly becomes1, inspect whether both effective colors are identical.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/palette-compare/demo.html)
