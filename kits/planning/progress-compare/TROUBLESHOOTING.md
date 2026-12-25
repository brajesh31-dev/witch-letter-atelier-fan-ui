# Progress Compare — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Raw and normalized measures may disagree; percentage points are not relative percentage change. Invalid completed>total rejects atomic assignment. Caller owns measurement definitions and source data; no synchronization.

## Reproduce with the public contract

values atomic pair label, completed integer0–total, total1–1000000; mode percentage/raw; result aPercent,bPercent,pointDelta=B%−A%,rawDelta=B completed−A completed. User mode/swap emits wla-progress-compare-change previous,values,mode,result,action.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-progress-compare` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/progress-compare/demo.html)
