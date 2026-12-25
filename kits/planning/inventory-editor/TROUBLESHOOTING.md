# Inventory Editor — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Different native edit vs property assignment: an over-bound field clamps; caller rows with quantity out of range throw. For no event after a programmatic replacement synchronize the host separately; unsafe-looking labels render literal text.

## Reproduce with the public contract

`items` cloned unique nonempty IDs, labels, integer min/max/quantity within0–1000000 and own bounds. Invalid assignment throws atomically. `total` readonly sum; native edits clamp integers, invalid/empty restore previous. `disabled` gates edits. `wla-inventory-change` {id,previous,quantity,total}, setter silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-inventory-editor` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/inventory-editor/demo.html)
