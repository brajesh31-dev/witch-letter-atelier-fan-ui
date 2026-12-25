# Archive Index — worked local interaction fixture

## Scenario

Embed a small textual motif catalog in stationery/editorial tooling. Filtering is separate from selection so an existing motif can remain chosen even when its result disappears temporarily.

## Expected fixture behavior

Fixture: four default motifs, companion fern. Enter rose in first search: one result vs four companion. Select Rose border: event previous empty; then query not present: zero visible choices but value remains rose. Replace with custom unsafe-looking text and invalid color, verify literal text and #9a8d6b fallback.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native search field and labeled radio options provide direct keyboard interaction. Count and selected state remain text; color is supplementary. Title/filter/result/choices/status parts permit skin customization while preserving information when filtered or reduced motion is on.
4. Exercise the documented boundary: An empty search result is not necessarily empty selection. Check `query` and clear if needed before changing `items`. Non-hex colors are normalized; labels and descriptions render as text, so never expect markup or fetched image data.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-index/demo.html)
