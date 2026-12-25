# Workroom Checklist — worked local interaction fixture

## Scenario

Model a local fictional workflow checklist whose actual task dependency graph determines which work may be completed, with cascading reopen behavior.

## Expected fixture behavior

Fixture: fold/file initially blocked; complete draft→fold→file→index gives4 and companion0; reopen draft leaves index, blocked fold/file and changedIds draft,fold,file; cyclic tasks and completed file alone reject preserving old state; disabled reset ignored; reconnect reset clears sixth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled task checkboxes disable blocked incomplete tasks, with visible prerequisite explanations; reset available. Keyboard activation on enabled controls, disabled host blocks actions; independent instance state. Read actual changedIds and blocked list rather than relying on checkbox decoration.
4. Exercise the documented boundary: This is local dependency logic, not workflow automation or external project task completion. Reopening can change several IDs; persist actual completed set atomically. Cycles, unknown prerequisites or incomplete programmatic closures reject, leaving previous state intact.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
