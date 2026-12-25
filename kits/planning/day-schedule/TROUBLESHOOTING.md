# Day Schedule — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Invalid reversed/equal intervals reject rather than wrap midnight. For true overnight schedules split into separately intended calendar days outside this component. Don't treat summed duration as nonoverlap coverage.

## Reproduce with the public contract

`blocks` accepts cloned max30 uniquely identified nonempty titles, HH:MM same-day start<end. Getter sorted by start. `totalMinutes` sums durations, `overlapPairs` counts half-open intersecting pairs (touching ends do not overlap). `disabled`; user `wla-schedule-change` {action,id,previous,blocks,totalMinutes,overlapPairs}; setter silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-day-schedule` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/day-schedule/demo.html)
