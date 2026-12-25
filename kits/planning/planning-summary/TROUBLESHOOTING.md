# Planning Summary — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Choosing Done does not complete tasks. Treat visible as a view, counts as complete-data totals; host owns persistence and task mutation. Replacement recomputes silently.

## Reproduce with the public contract

tasks ≤500 unique IDs with label and todo/doing/done; filter all/todo/doing/done. counts always aggregate complete data; visible is filtered list. User filter emits wla-summary-filter-change previous,filter,counts,visible IDs.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-planning-summary` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/planning-summary/demo.html)
