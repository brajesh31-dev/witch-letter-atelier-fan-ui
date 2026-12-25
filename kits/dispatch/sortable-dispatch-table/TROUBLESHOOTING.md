# Sortable Dispatch Table — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Numeric parcel sort differs from string sort; stable ties retain input order. Impossible calendar dates reject atomically; caller must normalize dates and units. Order is a view, not altered source shipment data or actual delivery operation.

## Reproduce with the public contract

rows≤200 unique IDs, literal destination, valid ISO calendar date, integer parcels0–9999; sort {key:destination/date/parcels,direction:ascending/descending}; orderedRows read-only copies stable ties. User header action emits wla-dispatch-sort previous,current sort descriptors,orderedIds; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-sortable-dispatch-table` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/sortable-dispatch-table/demo.html)
