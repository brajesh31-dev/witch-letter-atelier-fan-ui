# Dispatch Filter — troubleshooting and scope boundaries

## Distinguish expected state from a defect

OR differs from multi-term AND: selecting ready and held broadens view. Empty filter is all, not empty; changing record data may produce no matches. No dispatch workflow mutation or remote status tracking.

## Reproduce with the public contract

records≤500 unique IDs,label,status ready/held/sent/draft. filters array of declared statuses, read-only matchedRecords = OR status selection, empty filter shows all. User toggle/clear emits wla-dispatch-filter-change previous,filters,matchedIds,changed. Input copied, not mutated.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-dispatch-filter` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-filter/demo.html)
