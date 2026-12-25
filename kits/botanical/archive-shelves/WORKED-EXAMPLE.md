# Archive Shelves — worked local interaction fixture

## Scenario

Use a category-filtered local folio shelf for a fictional archive. It presents a true union of selected categories rather than requiring records to have every selected category.

## Expected fixture behavior

Fixture Leaves→2 vs untouched4; also Flowers→3 and filters Leaves,Flowers. Clear restores4. Replace with literal-looking title/category; empty items shows no matching. Reconnect after one Paper record, check Paper→one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native category checkboxes and Clear, live result count and semantic folio list; no matching message distinct from active empty filter. Text labels render safely, decoration does not convey category alone.
4. Exercise the documented boundary: If zero filters shows more results, that's the defined all-category state. Invalid/nonexistent filters aren't preserved after replacement. Supply actual categories and unique IDs; no external search is performed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-shelves/demo.html)
