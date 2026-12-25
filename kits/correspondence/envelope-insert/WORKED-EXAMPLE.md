# Envelope Insert — worked local interaction fixture

## Scenario

Select a subset of fictional envelope inserts against a fixed total capacity. A note, leaf or seal uses abstract thickness units; this is a local constrained selection model, not a packing quality or shipping guarantee.

## Expected fixture behavior

Fixture note+leaf→used5, remaining0, seal disabled, companion0. Remove note→used3, seal available, focus note. Programmatically select all three rejects atomically. Replace with literal x units1 clears used silently; disabled x ignored; reconnect x→used1 and one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Named native action buttons stay accessible; unavailable additions disable if remaining capacity insufficient, existing selections can be removed. Focus restored to exact action button after rerender, visible used/remaining text supplements envelope illustration.
4. Exercise the documented boundary: If a free-looking item cannot be added, compare its units to remaining; selected list cannot overfill. Changing items resets selection intentionally, and lowering capacity below current use rejects. Keep actual physical fit assessment outside this model.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-insert/demo.html)
