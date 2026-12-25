# Appointment Choice — troubleshooting and scope boundaries

## Distinguish expected state from a defect

No actual booking or timezone/calendar service; caller must supply day and timezone context. Conflicts refer to available alternatives only, not external attendees or busy times. Data updates/assignments silent.

## Reproduce with the public contract

options≤100 unique IDs, label,start/end increasing integer minutes0–1440,available. selected ID/null; choice/conflicts read-only. Strict overlap max(start)<min(end), adjacency not overlap. User choose/clear emits wla-appointment-change previous,selected,choice,conflicts.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-appointment-choice` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/appointment-choice/demo.html)
