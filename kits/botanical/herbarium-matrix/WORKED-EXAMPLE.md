# Herbarium Matrix — worked local interaction fixture

## Scenario

Choose one coordinate in a configurable two-axis catalog matrix, such as motif and print surface. Selection is a real pair of supplied row/column IDs, not just a visual highlight.

## Expected fixture behavior

Fixture default6 buttons. Select f,c→first pair, second null. Block f,c clears silently and disables it; click ignored. Replace rows with literal x label→3 buttons. Disabled x,p ignored; reconnect x,s→selection column s with single event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Semantic table with row/column headers and intersection buttons named by both axes; aria-pressed, visible checkmark/status, disabled blocks. Scrollable table on narrow screens; title/default slots and matrix/status parts. No color-only selection.
4. Exercise the documented boundary: If selected pair vanishes after axis change or blocking, read effective selection null. Blocked coordinate remains visibly unavailable. Use IDs for data, not display labels; validate each axis independently.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-matrix/demo.html)
