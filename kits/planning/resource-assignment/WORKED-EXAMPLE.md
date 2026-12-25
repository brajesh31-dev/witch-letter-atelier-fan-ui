# Resource Assignment — worked local interaction fixture

## Scenario

Assign fictional local tasks to caller-defined resource trays under strict capacity and inspect loads. This demonstrates a constrained assignment, not staff scheduling or external task allocation.

## Expected fixture behavior

Fixture draft+fold→ink load2, companion0 and file option ink disabled. Attempt file→ink rejected; file→paper load1. Unassign draft→ink1 and option reenabled. Atomic overcapacity assignment rejects; replace literal config silently. Reconnect y→x emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Each task has named native select; full resources disabled for new assignments; text capacity/loading summary. Explicit empty choice unassigns, not hidden drag-only action. Preserve readable option status and keyboard access after rerender.
4. Exercise the documented boundary: If a resource option becomes disabled, check its assigned count versus capacity. Assignments cannot overfill or reference nonexistent task/resource. Configuration replacement resets all assignments to avoid stale references; persist genuine host records separately.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/resource-assignment/demo.html)
