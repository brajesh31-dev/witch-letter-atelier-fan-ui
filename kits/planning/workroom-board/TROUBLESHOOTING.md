# Workroom Board — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Unknown status, duplicate or missing ID is caller error; validate before changing board. If status change was assigned programmatically, listeners are not notified as though user action occurred. Do not use local board as proof of actual task completion elsewhere.

## Reproduce with the public contract

`tasks` cloned unique IDs, title, status waiting/active/done; invalid data throws before replacement. `disabled` blocks user moves. `wla-workroom-change` composed detail includes cloned task, previous, status; programmatic replacement silent. Host adapts statuses to its own domain.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-workroom-board` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workroom-board/demo.html)
