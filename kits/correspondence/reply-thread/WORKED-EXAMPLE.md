# Reply Thread — worked local interaction fixture

## Scenario

Explore a nested fictional correspondence tree, preserving a reader's exploration when a higher branch is collapsed.

## Expected fixture behavior

Fixture: roots2; root expand→root,reply,other; reply expand includes nested; collapse root hides branch retaining reply ID; replacement with literal sender clears expansion; disabled prevents x expansion; reconnect toggles.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native branch toggle buttons expose expandable reply areas; collapsed branch is hidden. Use semantic sender/text labels; disabled prevents toggling, not reading. Individual instances expand independently.
4. Exercise the documented boundary: Do not use real sending or mailbox synchronization; large trees must fit limits. A visible branch may not include descendants even if descendant expansion is retained, because ancestor visibility governs rendering.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/reply-thread/demo.html)
