# Shelf Arrangement — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Capacity zero valid only if no books assigned; invalid shelf IDs/over-capacity reject whole layout. Transfer is deterministic next available shelf rather than arbitrary destination. Caller owns durable catalogue/order; no actual lending or storage operations.

## Reproduce with the public contract

layout≤8 unique shelves capacity integer0–100, ≤100 unique books assigned to existing shelves. Invalid or over-capacity data rejects atomically; shelfCounts read-only. Up/down reorder within shelf; transfer to next spare-capacity shelf in caller order, wrapping and appending. User emits wla-shelf-arrangement-change action,id,previous,layout,shelfCounts copied; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-shelf-arrangement` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
