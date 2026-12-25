# Index Navigator — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Accented initial É normalizes to E, nonletter initial goes to #. Entries are not fetched or linked externally; preserve stable IDs and inspect groups after replacement. Literal titles are safe text.

## Reproduce with the public contract

entries ≤500 unique {id,title}; groups read-only A–Z by initial after NFKD mark removal, otherwise #. selected letter/null. User jump emits wla-index-jump previous,selected,record IDs; only nonempty groups enabled.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-index-navigator` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/index-navigator/demo.html)
