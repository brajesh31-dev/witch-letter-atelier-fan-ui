# Reading Ruler — worked local interaction fixture

## Scenario

Provide a local current line marker in a fictional text preview; previous/next and direct range movement show an exact one-based reading position without changing the text itself.

## Expected fixture behavior

Fixture first position1 with Prev disabled, companion3. Next→2, aria-current second line, event action next. Range4→line4. Replace with One and literal '<img>'→position2 max, Next disabled. Disabled Prev no-op; reconnect Prev→1 one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native range, previous/next boundary disabled; aria-current marks one line, explicit status position/total and visible highlight. Title slot and paper/position/status parts; reduced motion removes transitions, literal content not HTML.
4. Exercise the documented boundary: Position indexing starts at1, not zero. If a replacement list is shorter, current position can clamp; don't assume unchanged location across content changes. The control marks a line, not measuring real reading speed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-ruler/demo.html)
