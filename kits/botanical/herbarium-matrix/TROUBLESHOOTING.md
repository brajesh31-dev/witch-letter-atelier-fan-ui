# Herbarium Matrix — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If selected pair vanishes after axis change or blocking, read effective selection null. Blocked coordinate remains visibly unavailable. Use IDs for data, not display labels; validate each axis independently.

## Reproduce with the public contract

`rows/columns` each1–12 cloned unique ID/label records, `blocked` coordinate pairs, `selection` cloned pair/null silently validated. Axis or block updates clear invalid selection. `disabled`; user `wla-matrix-change` {previous,selection}. No external data.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-herbarium-matrix` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-matrix/demo.html)
