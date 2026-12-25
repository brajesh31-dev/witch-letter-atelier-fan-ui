# Sortable Dispatch Table — worked local interaction fixture

## Scenario

Inspect fictional dispatch records in an actual semantic table with stable sorting by destination, calendar date or numeric parcel count.

## Expected fixture behavior

Fixture: select parcels→b,a,c ascending with aria-sort and companion date; click again→a,c,b descending stable; literal <img> row silent; Feb30 rejected retaining x; disabled date ignored; reconnect date selects.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native table headers have keyboard-operable buttons; only active column carries aria-sort. Text data and explicit order communicate sorting beyond icons. Disabled prevents header changes, independent instances, visible focus/reduced motion.
4. Exercise the documented boundary: Numeric parcel sort differs from string sort; stable ties retain input order. Impossible calendar dates reject atomically; caller must normalize dates and units. Order is a view, not altered source shipment data or actual delivery operation.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/sortable-dispatch-table/demo.html)
