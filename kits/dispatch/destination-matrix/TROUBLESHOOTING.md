# Destination Matrix — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Matrix only declares caller-owned permitted combinations; no real navigation, routing, booking or capacity check. Use IDs not labels, validate selections after updating allowed pairs. Malformed/disallowed assignment leaves old state intact; literal labels safe-rendered.

## Reproduce with the public contract

matrix up to20 destinations and5 routes each stable unique ID, up to100 unique allowed pairs. selected copied {destination,route} or null; disallowed pair rejects atomically. User choose/clear emits wla-destination-change with copied previous,selected; programmatic changes silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-destination-matrix` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
