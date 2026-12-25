# Atelier Budget — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Use cents in programmatic rows (not dollars or arbitrary float). Native amount 0.001 rejects; don't round invalid extra precision silently. Keep real financial records outside this fictional control.

## Reproduce with the public contract

`expenses` accepts cloned max50 unique IDs, nonempty title, integer cents1–100000000. `totalCents` sums exact integer cents; native amount accepts positive units max2 decimal places. `disabled`; composed `wla-budget-change` {action,id,previous,expenses,totalCents}; programmatic data silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-atelier-budget` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/atelier-budget/demo.html)
