# Task Priority — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Level is a caller-defined ordinal, not an absolute deadline or automated prioritization. Out-of-range assignment rejects; replacement can clamp silently. No external schedule mutation, host owns persistence.

## Reproduce with the public contract

levels2–10 label/note records; level1-based and priority read-only includes level; replacement clamps existing level. Native slider or step controls change level, reset to ceil midpoint. User emits wla-priority-change previous,level,priority.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-task-priority` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/task-priority/demo.html)
