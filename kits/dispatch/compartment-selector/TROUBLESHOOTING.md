# Compartment Selector — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If an assignment clears, check both availability and current capacity threshold; a data refresh is not a user event. No real locker assignment or reservation, and capacity units must be defined by caller.

## Reproduce with the public contract

items up to 100 unique Compartment records (id,label,capacity,available); required and capacity integer 1–1000; selected ID or null. Changed items/required clear ineligible selection silently. User select/clear emits wla-compartment-change previous,selected,required,compartment.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-compartment-selector` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/compartment-selector/demo.html)
