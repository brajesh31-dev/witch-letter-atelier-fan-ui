# Passage Checklist — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Completed means caller-local checkbox state, not proof of comprehension. Optional done count should not be merged into required progress; handle zero required as explicit empty rather than divide by zero. Caller supplies authorized literal excerpts and durable tracking externally; no document fetching.

## Reproduce with the public contract

passages≤100 unique ID,title,text,required boolean; completed unique known IDs; summary required,requiredDone,optional,optionalDone. Native progress required-only, effective max1 when no required items and aria-valuetext 0 of 0 required. User check/reset emits wla-passage-checklist-change action,id,previous,completed,summary; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-passage-checklist` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
