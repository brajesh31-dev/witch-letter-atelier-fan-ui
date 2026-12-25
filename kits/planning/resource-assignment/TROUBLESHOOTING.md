# Resource Assignment — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a resource option becomes disabled, check its assigned count versus capacity. Assignments cannot overfill or reference nonexistent task/resource. Configuration replacement resets all assignments to avoid stale references; persist genuine host records separately.

## Reproduce with the public contract

`configuration` resources max30 unique capacity1–100, tasks max100 unique IDs; replacement clears assignments. `assignments` task→resource rows, max one resource per task, validated atomically; readonly resources/tasks/loads. Unassign frees capacity. `disabled`; `wla-resource-change` {taskId,resourceId,previous,assignments,loads}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-resource-assignment` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/resource-assignment/demo.html)
