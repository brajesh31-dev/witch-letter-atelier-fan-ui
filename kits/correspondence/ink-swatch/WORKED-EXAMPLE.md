# Ink Swatch — worked local interaction fixture

## Scenario

Compare stationery ink against a specified paper background, and use computed contrast for an informed design choice.

## Expected fixture behavior

Fixture: initial ink passes; sage fails while companion remains ink; paper black raises ratio silently; white on black=21 and literal <img> preview; url(x) rejected; reconnect selecting black gives ratio1.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native swatch buttons; output contains explicit threshold text; low-contrast preview is intentionally labeled while status remains readable. Screen reader context should include ink label and threshold.
4. Exercise the documented boundary: Reject unsupported CSS expressions or malformed hex. Contrast calculation is for the supplied colors, not a comprehensive WCAG audit of a page, image or font. Do not assume all swatches pass; inspect result.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ink-swatch/demo.html)
