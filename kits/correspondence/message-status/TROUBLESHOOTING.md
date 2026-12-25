# Message Status — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not attach a change listener expecting a component event; update current from host state yourself. No message sending/tracking or evidence of real delivery. Disabled property is not a pause mechanism for application-driven state.

## Reproduce with the public contract

stages≤100 unique IDs with label/note; current ID/null. progress read-only complete/current/total; null means zero completed. Unknown ID rejected, replacement can clear old current. Render-only, no user mutation, no component custom events.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-message-status` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/message-status/demo.html)
