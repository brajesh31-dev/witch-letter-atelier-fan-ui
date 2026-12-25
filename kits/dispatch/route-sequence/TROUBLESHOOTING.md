# Route Sequence — troubleshooting and scope boundaries

## Distinguish expected state from a defect

When a boundary arrow is disabled, move in the other valid direction. For a rejected replacement check duplicate or empty IDs. Do not persist array order by mutating getter output; assign validated input or listen to user change event.

## Reproduce with the public contract

`stops` cloned array of unique nonempty string ids and display labels; invalid/duplicate IDs throw atomically. `disabled` prevents user moves. Native up/down move emits composed `wla-route-change` containing movedId, previous order, new order and zero-based from/to indices; assigning array silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-route-sequence` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-sequence/demo.html)
