# Batch Selector — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Selected weight is not a shipping quote or carrier limit. Reducing limit can silently prune selection, so read selected after assignment. Held records reject atomic assignment even if below cap. Host owns any real dispatch flow or persistence.

## Reproduce with the public contract

parcels≤100 unique ID,label, grams integer0–1000000,available. limit rounded/clamped0–100; selected unique available IDs only within limit; Select eligible fills caller order; manual checkboxes select other eligible choices. Lower limit drops later source-order selections silently. totalGrams exact sum; user emits wla-batch-selector-change action,previous,selected,totalGrams,limit.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-batch-selector` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
