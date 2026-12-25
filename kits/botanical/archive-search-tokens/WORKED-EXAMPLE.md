# Archive Search Tokens — worked local interaction fixture

## Scenario

Build a local archive filter with independently removable terms; useful for searchable herbarium labels without a remote search backend.

## Expected fixture behavior

Fixture: Green→fern,mint; paper narrows to fern; GREEN duplicate no event; removing paper restores two and focuses input; replace title containing green and literal <img>, no markup; disabled suppresses add; reconnect and clear.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled search input, native remove/clear buttons; focus returns to search field after chip removal. Disabled blocks changes; each instance retains independent filter state.
4. Exercise the documented boundary: Token duplicates are ignored; check normalized strings and AND rather than OR semantics when results disappear. Replacement items recalculate matching silently. Full title is matched, not merely preview; literal user text is safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-search-tokens/demo.html)
