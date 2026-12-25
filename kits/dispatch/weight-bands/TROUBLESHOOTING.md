# Weight Bands — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Thresholds are inclusive upper bounds; equality belongs to its band, next gram may move to next. Overflow null is expected if above final max, not missing data. Negative/noninteger input rejected; no actual pricing.

## Reproduce with the public contract

`bands`1–50 unique IDs, labels, strictly ascending nonnegative integer max; `weight` integer grams0–1000000; readonly `band` first max≥weight or null. `disabled`; user `wla-weight-change` {previous,weight,band}; invalid field input preserves commit, setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-weight-bands` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/weight-bands/demo.html)
