# Border Insets — worked local interaction fixture

## Scenario

Adjust four independent print-mat edge margins in percentages and inspect the remaining visible area. This is a local composition tool, not print-production or image-cropping export.

## Expected fixture behavior

Fixture initially64 both. Left20→56%, companion64. Set top30,right15→39% silently. Left36 throws/remains20. Disabled edit ignored; Reset→64. Reconnect bottom25→52 and third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Four labeled native range inputs, visible edge values and area text; Reset button for defaults. Art scene merely displays the result; keep status independent and controls focusable, responsive layout.
4. Exercise the documented boundary: Do not calculate area by subtracting sum of all margins; horizontal and vertical residuals multiply. Invalid>35 rejects entire partial update. Defaults10 each give64%, not60%. No physical print compensation implied.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/border-insets/demo.html)
