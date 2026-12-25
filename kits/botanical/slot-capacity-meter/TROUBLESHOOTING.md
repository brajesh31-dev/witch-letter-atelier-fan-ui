# Slot Capacity Meter — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Capacity0 is valid for empty slots but not an allocation. Do not infer quantity from meter proportions; totals provide numeric values. Caller retains actual storage records externally; no real inventory reservation, external service or misleading animation-only updates.

## Reproduce with the public contract

slots≤40 unique ID,label, integer capacity0–1000, occupied0–capacity; invalid replacement rejects atomically. totals copied capacity,occupied,remaining; Allocate/Remove genuine bounded actions emit wla-slot-capacity-change id,previous,occupied,capacity,remaining,totals; programmatic assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-slot-capacity-meter` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
