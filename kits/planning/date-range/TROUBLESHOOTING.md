# Date Range — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If days null, check both inputs are valid and start≤end. Do not parse date using local DST-sensitive elapsed hours; supply normalized calendar values. A long range may exceed visible squares but status remains exact.

## Reproduce with the public contract

`start`/`end` normalized ISO YYYY-MM-DD or empty; impossible date resolves empty. `days` readonly inclusive UTC-based calendar count, null if incomplete/reversed. `disabled` gates controls. User emits `wla-date-range-change` with start,end,days,valid,previous pair; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-date-range` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/date-range/demo.html)
