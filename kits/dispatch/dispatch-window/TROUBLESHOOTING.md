# Dispatch Window — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If selection disappears, check the ID exists and remains available after slot replacement. Do not infer chronological ordering or reserve a real departure from text labels; this is local data. Distinct instances must receive their own state updates.

## Reproduce with the public contract

Assign `slots` [{id,label,time,available}] before `value`; unique nonempty IDs, omitted availability defaults true. `value` is a valid available ID or empty; replacement data clears missing selection. `disabled` prevents user activation. User emits `wla-dispatch-change` {value,previous,slot}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-dispatch-window` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-window/demo.html)
